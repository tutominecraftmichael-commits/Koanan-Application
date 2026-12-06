import type { CurriculumChapter } from '../../../lib/curriculum/types';

// Leçon reprise de ecole-ci.org — « Leçon 12 : L’absorption des nutriments » (format v2 : mini-leçons de 5 à 8 étapes).
// Source : https://lyc.ecole-ci.org/course/view.php?id=2796
export const SVT_1ERE_D_L12_ABSORPTION: CurriculumChapter = {
  "id": "premiere_d_svt_l12_absorption_nutriments",
  "subjectId": "svt",
  "gradeLevel": "premiere_d",
  "alsoForGrades": [],
  "order": 12,
  "title": "Leçon 12 : L’absorption des nutriments",
  "summary": "Les nutriments passent dans le sang au niveau des villosités intestinales, par la voie sanguine ou la voie lymphatique, selon des mécanismes de transports passifs, osmose et dialyse, ou de transport actif.",
  "contentVersion": 2,
  "source": "https://lyc.ecole-ci.org/course/view.php?id=2796",
  "points": [
    {
      "id": "premiere_d_svt_l12_absorption_nutriments_p01",
      "order": 1,
      "title": "La villosité intestinale, lieu de l’absorption",
      "summary": "Décrire la structure d’une villosité intestinale et expliquer pourquoi elle favorise le passage des nutriments dans les vaisseaux.",
      "conceptExplanation": "On observe le schéma d’une villosité intestinale : on y voit des vaisseaux sanguins, artériole et veinule, un chylifère central, et une couche de cellules épithéliales formant un doigt de gant recouvrant les deux types de vaisseaux.\nDans la villosité intestinale, il y a une grande zone de contact entre les cellules épithéliales intestinales et les vaisseaux sanguins et lymphatiques.\nLes vaisseaux sanguins et les vaisseaux lymphatiques sont très étroitement collés les uns aux autres.\nLa contiguïté entre les vaisseaux sanguins et les vaisseaux lymphatiques montre que les nutriments issus de la digestion passent dans ces vaisseaux.\nLa paroi de l’intestin, qui présente un grand nombre de villosités et de microvillosités, constitue une surface d’échanges très étendue entre le chyle intestinal et le sang.",
      "keyRule": "La villosité met en contact étroit l’épithélium intestinal, les capillaires sanguins et le chylifère central.",
      "formulas": [],
      "workedExample": {
        "title": "Annoter le schéma d’une villosité intestinale",
        "statement": "Dans une villosité intestinale, identifie les structures qui reçoivent les nutriments et celle qui les sépare du contenu intestinal.",
        "methodSteps": [
          "Les vaisseaux sanguins, artériole et veinule, reçoivent une partie des nutriments.",
          "Le chylifère central, vaisseau lymphatique, reçoit l’autre partie des nutriments.",
          "La couche de cellules épithéliales, en forme de doigt de gant, recouvre les deux types de vaisseaux et sépare le contenu intestinal de ces vaisseaux."
        ],
        "conclusion": "Ce sont les éléments observés sur le schéma de la villosité dans la leçon."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "definition",
          "stepTitle": "Les éléments d’une villosité intestinale",
          "stepTheme": "Les éléments d’une villosité intestinale",
          "stepBadge": "Les éléments d’une villosité intestinale",
          "paragraphText": "• Villosité intestinale : structure de la paroi de l’intestin contenant des vaisseaux sanguins et un chylifère central, recouverte de cellules épithéliales.\nL’observation distingue l’artériole, la veinule et le chylifère central.",
          "exercise": {
            "id": "premiere_d_svt_l12_absorption_nutriments_p01_q1",
            "type": "mcq",
            "prompt": "Dans une villosité intestinale, on observe :",
            "options": [
              "Des vaisseaux sanguins et un chylifère central, sous une couche de cellules épithéliales",
              "Uniquement des vaisseaux sanguins",
              "Uniquement un chylifère central",
              "Des glandes digestives uniquement"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Une villosité contient une artériole et une veinule (vaisseaux sanguins) et un chylifère central (vaisseau lymphatique)."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "propriete",
          "stepTitle": "Une couche épithéliale en doigt de gant",
          "stepTheme": "Une couche épithéliale en doigt de gant",
          "stepBadge": "Une couche épithéliale en doigt de gant",
          "paragraphText": "Les vaisseaux de la villosité sont recouverts par une couche de cellules épithéliales formant un doigt de gant.\nC’est cette couche que les nutriments doivent traverser pour passer dans les vaisseaux.",
          "exercise": {
            "id": "premiere_d_svt_l12_absorption_nutriments_p01_q2",
            "type": "mcq",
            "prompt": "La couche de cellules épithéliales de la villosité forme :",
            "options": [
              "Un tube fermé sans contact avec les vaisseaux",
              "Une couche musculaire épaisse",
              "Un doigt de gant recouvrant les deux types de vaisseaux",
              "Un dépôt de nutriments"
            ],
            "correctAnswerIndex": 2,
            "explanation": "C’est la description donnée dans les résultats de l’observation."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "propriete",
          "stepTitle": "Une grande zone de contact",
          "stepTheme": "Une grande zone de contact",
          "stepBadge": "Une grande zone de contact",
          "paragraphText": "Dans la villosité intestinale, il y a une grande zone de contact entre les cellules épithéliales intestinales et les vaisseaux sanguins et lymphatiques.\nLes vaisseaux sanguins et lymphatiques sont très étroitement collés les uns aux autres.",
          "exercise": {
            "id": "premiere_d_svt_l12_absorption_nutriments_p01_q3",
            "type": "mcq",
            "prompt": "Dans la villosité, les cellules épithéliales et les vaisseaux présentent :",
            "options": [
              "Une zone de contact très réduite",
              "Une grande zone de contact",
              "Aucun contact",
              "Un contact seulement après la digestion complète"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Les cellules épithéliales sont collées aux vaisseaux sanguins et lymphatiques : la zone de contact est très grande."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "methode",
          "stepTitle": "De la contiguïté au passage des nutriments",
          "stepTheme": "De la contiguïté au passage des nutriments",
          "stepBadge": "De la contiguïté au passage des nutriments",
          "paragraphText": "La contiguïté entre les vaisseaux sanguins et les vaisseaux lymphatiques montre que les nutriments issus de la digestion passent dans ces vaisseaux.\nC’est le raisonnement qui conduit à identifier les voies d’absorption.",
          "exercise": {
            "id": "premiere_d_svt_l12_absorption_nutriments_p01_q4",
            "type": "mcq",
            "prompt": "La contiguïté des vaisseaux dans la villosité indique que les nutriments :",
            "options": [
              "Restent définitivement dans l’intestin",
              "Sont détruits par l’épithélium",
              "Retournent dans l’estomac",
              "Passent dans les vaisseaux sanguins et lymphatiques"
            ],
            "correctAnswerIndex": 3,
            "explanation": "Les vaisseaux étant collés aux cellules épithéliales, les nutriments passent de ces cellules dans les vaisseaux."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "propriete",
          "stepTitle": "Une surface d’échanges très étendue",
          "stepTheme": "Une surface d’échanges très étendue",
          "stepBadge": "Une surface d’échanges très étendue",
          "paragraphText": "La paroi de l’intestin présente un grand nombre de villosités et de microvillosités.\nElle constitue ainsi une surface d’échanges très étendue entre le chyle intestinal et le sang.",
          "exercise": {
            "id": "premiere_d_svt_l12_absorption_nutriments_p01_q5",
            "type": "mcq",
            "prompt": "Les villosités et microvillosités de la paroi intestinale constituent :",
            "options": [
              "Une barrière totalement imperméable",
              "Une surface de stockage des aliments",
              "Une surface d’échanges très étendue entre le chyle et le sang",
              "Une zone sans vaisseaux"
            ],
            "correctAnswerIndex": 2,
            "explanation": "C’est la conclusion tirée dans l’interprétation de la partie II de la leçon."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "piege",
          "stepTitle": "Le chylifère central est un vaisseau lymphatique",
          "stepTheme": "Le chylifère central est un vaisseau lymphatique",
          "stepBadge": "Le chylifère central est un vaisseau lymphatique",
          "paragraphText": "Piège : la villosité contient deux types de vaisseaux, et le chylifère central n’est pas un vaisseau sanguin.\nC’est le vaisseau lymphatique de la villosité, entouré par les capillaires sanguins.",
          "exercise": {
            "id": "premiere_d_svt_l12_absorption_nutriments_p01_q6",
            "type": "mcq",
            "prompt": "Le chylifère central de la villosité est :",
            "options": [
              "Un vaisseau lymphatique",
              "Une artériole",
              "Une veinule",
              "Une cellule épithéliale"
            ],
            "correctAnswerIndex": 0,
            "explanation": "La leçon distingue les vaisseaux sanguins, artériole et veinule, et le chylifère central, voie lymphatique."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier la villosité intestinale",
          "stepTheme": "Retenir : relier la villosité intestinale",
          "stepBadge": "Retenir : relier la villosité intestinale",
          "paragraphText": "L'intestin multiplie les replis pour absorber davantage.\nAvant de continuer, vérifie que tu sais relier chaque élément à ce qui lui correspond, de tête.",
          "exercise": {
            "id": "premiere_d_svt_l12_absorption_nutriments_p01_relier",
            "type": "match",
            "prompt": "La villosité intestinale, lieu de l'absorption : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "Villosité intestinale",
                "right": "Repli de la paroi de l'intestin"
              },
              {
                "left": "Chylifère central",
                "right": "Vaisseau lymphatique de la villosité"
              },
              {
                "left": "Cellules épithéliales",
                "right": "Couche en doigt de gant"
              },
              {
                "left": "Villosités et microvillosités",
                "right": "Surface d'échanges très étendue"
              }
            ],
            "explanation": "Chaque villosité contient des capillaires sanguins et un chylifère central, qui est un vaisseau lymphatique, le tout recouvert d'une couche de cellules épithéliales en doigt de gant. Les nombreuses villosités et microvillosités forment une très grande surface de contact par où passent les nutriments."
          }
        }
      ],
      "exercises": [
        {
          "id": "premiere_d_svt_l12_absorption_nutriments_p01_q1",
          "type": "mcq",
          "prompt": "Dans une villosité intestinale, on observe :",
          "options": [
            "Des vaisseaux sanguins et un chylifère central, sous une couche de cellules épithéliales",
            "Uniquement des vaisseaux sanguins",
            "Uniquement un chylifère central",
            "Des glandes digestives uniquement"
          ],
          "correctAnswerIndex": 0,
          "explanation": "Une villosité contient une artériole et une veinule (vaisseaux sanguins) et un chylifère central (vaisseau lymphatique)."
        },
        {
          "id": "premiere_d_svt_l12_absorption_nutriments_p01_q2",
          "type": "mcq",
          "prompt": "La couche de cellules épithéliales de la villosité forme :",
          "options": [
            "Un tube fermé sans contact avec les vaisseaux",
            "Une couche musculaire épaisse",
            "Un doigt de gant recouvrant les deux types de vaisseaux",
            "Un dépôt de nutriments"
          ],
          "correctAnswerIndex": 2,
          "explanation": "C’est la description donnée dans les résultats de l’observation."
        },
        {
          "id": "premiere_d_svt_l12_absorption_nutriments_p01_q3",
          "type": "mcq",
          "prompt": "Dans la villosité, les cellules épithéliales et les vaisseaux présentent :",
          "options": [
            "Une zone de contact très réduite",
            "Une grande zone de contact",
            "Aucun contact",
            "Un contact seulement après la digestion complète"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Les cellules épithéliales sont collées aux vaisseaux sanguins et lymphatiques : la zone de contact est très grande."
        },
        {
          "id": "premiere_d_svt_l12_absorption_nutriments_p01_q4",
          "type": "mcq",
          "prompt": "La contiguïté des vaisseaux dans la villosité indique que les nutriments :",
          "options": [
            "Restent définitivement dans l’intestin",
            "Sont détruits par l’épithélium",
            "Retournent dans l’estomac",
            "Passent dans les vaisseaux sanguins et lymphatiques"
          ],
          "correctAnswerIndex": 3,
          "explanation": "Les vaisseaux étant collés aux cellules épithéliales, les nutriments passent de ces cellules dans les vaisseaux."
        },
        {
          "id": "premiere_d_svt_l12_absorption_nutriments_p01_q5",
          "type": "mcq",
          "prompt": "Les villosités et microvillosités de la paroi intestinale constituent :",
          "options": [
            "Une barrière totalement imperméable",
            "Une surface de stockage des aliments",
            "Une surface d’échanges très étendue entre le chyle et le sang",
            "Une zone sans vaisseaux"
          ],
          "correctAnswerIndex": 2,
          "explanation": "C’est la conclusion tirée dans l’interprétation de la partie II de la leçon."
        },
        {
          "id": "premiere_d_svt_l12_absorption_nutriments_p01_q6",
          "type": "mcq",
          "prompt": "Le chylifère central de la villosité est :",
          "options": [
            "Un vaisseau lymphatique",
            "Une artériole",
            "Une veinule",
            "Une cellule épithéliale"
          ],
          "correctAnswerIndex": 0,
          "explanation": "La leçon distingue les vaisseaux sanguins, artériole et veinule, et le chylifère central, voie lymphatique."
        },
        {
          "id": "premiere_d_svt_l12_absorption_nutriments_p01_relier",
          "type": "match",
          "prompt": "La villosité intestinale, lieu de l'absorption : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "Villosité intestinale",
              "right": "Repli de la paroi de l'intestin"
            },
            {
              "left": "Chylifère central",
              "right": "Vaisseau lymphatique de la villosité"
            },
            {
              "left": "Cellules épithéliales",
              "right": "Couche en doigt de gant"
            },
            {
              "left": "Villosités et microvillosités",
              "right": "Surface d'échanges très étendue"
            }
          ],
          "explanation": "Chaque villosité contient des capillaires sanguins et un chylifère central, qui est un vaisseau lymphatique, le tout recouvert d'une couche de cellules épithéliales en doigt de gant. Les nombreuses villosités et microvillosités forment une très grande surface de contact par où passent les nutriments."
        }
      ]
    },
    {
      "id": "premiere_d_svt_l12_absorption_nutriments_p02",
      "order": 2,
      "title": "Les deux voies d’absorption : voie sanguine et voie lymphatique",
      "summary": "Attribuer chaque nutriment à sa voie d’absorption, sanguine ou lymphatique.",
      "conceptExplanation": "Les capillaires sanguins reçoivent l’eau, les sels minéraux, le glucose, les acides aminés et les vitamines hydrosolubles : c’est la voie sanguine.\nLes acides gras, le glycérol et les vitamines liposolubles passent dans le chylifère central : ils empruntent la voie lymphatique.\nLe passage des nutriments dans le sang se fait donc par des voies d’absorption, qui sont la voie sanguine et la voie lymphatique.\nLes oses, c’est-à-dire les sucres simples comme le glucose, suivent eux aussi la voie sanguine.\nLe critère de partage est la nature du nutriment : les nutriments solubles dans l’eau, dits hydrosolubles, suivent le sang, tandis que les graisses et les vitamines liposolubles suivent la lymphe.",
      "keyRule": "Voie sanguine pour l’eau, les sels minéraux, le glucose, les acides aminés et les vitamines hydrosolubles ; voie lymphatique pour les acides gras, le glycérol et les vitamines liposolubles.",
      "formulas": [],
      "workedExample": {
        "title": "Classer les nutriments selon leur voie d’absorption",
        "statement": "Classe les nutriments suivants selon leur voie : eau, glycérol, oses, vitamines hydrosolubles, vitamines liposolubles, acides aminés, acides gras, sels minéraux.",
        "methodSteps": [
          "Voie sanguine : eau, oses, vitamines hydrosolubles, acides aminés et sels minéraux.",
          "Voie lymphatique : glycérol, vitamines liposolubles et acides gras."
        ],
        "conclusion": "Voie sanguine : eau, oses, vitamines hydrosolubles, acides aminés, sels minéraux ; voie lymphatique : glycérol, vitamines liposolubles, acides gras."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "definition",
          "stepTitle": "La voie sanguine",
          "stepTheme": "La voie sanguine",
          "stepBadge": "La voie sanguine",
          "paragraphText": "• Voie sanguine : voie d’absorption par les capillaires sanguins de la villosité.\nElle reçoit l’eau, les sels minéraux, le glucose, les acides aminés et les vitamines hydrosolubles.",
          "exercise": {
            "id": "premiere_d_svt_l12_absorption_nutriments_p02_q1",
            "type": "mcq",
            "prompt": "Les capillaires sanguins de la villosité reçoivent :",
            "options": [
              "Les acides gras et le glycérol uniquement",
              "Les vitamines liposolubles uniquement",
              "Aucun nutriment",
              "L’eau, les sels minéraux, le glucose, les acides aminés et les vitamines hydrosolubles"
            ],
            "correctAnswerIndex": 3,
            "explanation": "C’est l’énumération de la voie sanguine donnée dans l’interprétation."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "definition",
          "stepTitle": "La voie lymphatique",
          "stepTheme": "La voie lymphatique",
          "stepBadge": "La voie lymphatique",
          "paragraphText": "• Voie lymphatique : voie d’absorption par le chylifère central de la villosité.\nElle reçoit les acides gras, le glycérol et les vitamines liposolubles.",
          "exercise": {
            "id": "premiere_d_svt_l12_absorption_nutriments_p02_q2",
            "type": "mcq",
            "prompt": "Le chylifère central reçoit :",
            "options": [
              "Le glucose et les acides aminés",
              "Les acides gras, le glycérol et les vitamines liposolubles",
              "L’eau et les sels minéraux uniquement",
              "Les vitamines hydrosolubles uniquement"
            ],
            "correctAnswerIndex": 1,
            "explanation": "C’est l’énumération de la voie lymphatique donnée dans l’interprétation."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "propriete",
          "stepTitle": "Hydrosoluble ou liposoluble : le critère des vitamines",
          "stepTheme": "Hydrosoluble ou liposoluble : le critère des vitamines",
          "stepBadge": "Hydrosoluble ou liposoluble : le critère des vitamines",
          "paragraphText": "Les vitamines hydrosolubles, solubles dans l’eau, passent dans les capillaires sanguins.\nLes vitamines liposolubles, solubles dans les graisses, passent dans le chylifère central avec les produits des lipides.",
          "exercise": {
            "id": "premiere_d_svt_l12_absorption_nutriments_p02_q3",
            "type": "mcq",
            "prompt": "Les vitamines liposolubles empruntent :",
            "options": [
              "La voie sanguine",
              "La voie lymphatique",
              "Aucune voie d’absorption",
              "La voie sanguine puis la lymphe obligatoirement"
            ],
            "correctAnswerIndex": 1,
            "explanation": "La leçon associe les vitamines liposolubles au chylifère central."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "exemple",
          "stepTitle": "Le glucose, un ose de la voie sanguine",
          "stepTheme": "Le glucose, un ose de la voie sanguine",
          "stepBadge": "Le glucose, un ose de la voie sanguine",
          "paragraphText": "Les oses sont les sucres simples issus de la digestion, comme le glucose.\nLe glucose est reçu par les capillaires sanguins : il suit donc la voie sanguine.",
          "exercise": {
            "id": "premiere_d_svt_l12_absorption_nutriments_p02_q4",
            "type": "mcq",
            "prompt": "Le glucose absorbé au niveau de l’intestin suit :",
            "options": [
              "La voie lymphatique",
              "Le chylifère central",
              "Aucune voie, il reste dans le chyle",
              "La voie sanguine"
            ],
            "correctAnswerIndex": 3,
            "explanation": "Le glucose fait partie des nutriments reçus par les capillaires sanguins."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "exemple",
          "stepTitle": "Les acides gras, produits des lipides, suivent la lymphe",
          "stepTheme": "Les acides gras, produits des lipides, suivent la lymphe",
          "stepBadge": "Les acides gras, produits des lipides, suivent la lymphe",
          "paragraphText": "Les acides gras proviennent de la digestion des lipides, comme le glycérol.\nComme lui, ils passent dans le chylifère central et empruntent la voie lymphatique.",
          "exercise": {
            "id": "premiere_d_svt_l12_absorption_nutriments_p02_q5",
            "type": "mcq",
            "prompt": "Les acides gras issus de la digestion des lipides passent dans :",
            "options": [
              "Le chylifère central",
              "Les capillaires sanguins directement",
              "L’artériole uniquement",
              "Les cellules épithéliales sans en sortir"
            ],
            "correctAnswerIndex": 0,
            "explanation": "C’est la voie des acides gras donnée dans l’interprétation de la partie I."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "piege",
          "stepTitle": "Deux voies, pas une seule",
          "stepTheme": "Deux voies, pas une seule",
          "stepBadge": "Deux voies, pas une seule",
          "paragraphText": "Piège : tous les nutriments ne passent pas directement dans le sang capillaire ; une partie emprunte d’abord la lymphe du chylifère central.\nLa conclusion de la partie I retient deux voies d’absorption : la voie sanguine et la voie lymphatique.",
          "exercise": {
            "id": "premiere_d_svt_l12_absorption_nutriments_p02_q6",
            "type": "mcq",
            "prompt": "Les voies d’absorption des nutriments sont :",
            "options": [
              "La voie sanguine uniquement",
              "La voie lymphatique uniquement",
              "La voie sanguine et la voie lymphatique",
              "La voie nerveuse et la voie sanguine"
            ],
            "correctAnswerIndex": 2,
            "explanation": "C’est la conclusion de la partie I de la leçon."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier les voies d'absorption",
          "stepTheme": "Retenir : relier les voies d'absorption",
          "stepBadge": "Retenir : relier les voies d'absorption",
          "paragraphText": "Tout dépend de la solubilité du nutriment dans l'eau.\nAvant de continuer, vérifie que tu sais relier chaque nutriment à sa voie, de tête.",
          "exercise": {
            "id": "premiere_d_svt_l12_absorption_nutriments_p02_relier",
            "type": "match",
            "prompt": "Voie sanguine ou voie lymphatique : relie chaque nutriment à la voie qu'il emprunte.",
            "pairs": [
              {
                "left": "Glucose",
                "right": "Capillaires sanguins"
              },
              {
                "left": "Acides gras et glycérol",
                "right": "Chylifère central"
              },
              {
                "left": "Vitamines hydrosolubles",
                "right": "Voie sanguine, comme l'eau"
              },
              {
                "left": "Vitamines liposolubles",
                "right": "Voie lymphatique, comme les lipides"
              }
            ],
            "explanation": "La voie sanguine (capillaires) reçoit l'eau, les sels minéraux, le glucose, les acides aminés et les vitamines hydrosolubles. La voie lymphatique (chylifère central) reçoit les acides gras, le glycérol et les vitamines liposolubles."
          }
        }
      ],
      "exercises": [
        {
          "id": "premiere_d_svt_l12_absorption_nutriments_p02_q1",
          "type": "mcq",
          "prompt": "Les capillaires sanguins de la villosité reçoivent :",
          "options": [
            "Les acides gras et le glycérol uniquement",
            "Les vitamines liposolubles uniquement",
            "Aucun nutriment",
            "L’eau, les sels minéraux, le glucose, les acides aminés et les vitamines hydrosolubles"
          ],
          "correctAnswerIndex": 3,
          "explanation": "C’est l’énumération de la voie sanguine donnée dans l’interprétation."
        },
        {
          "id": "premiere_d_svt_l12_absorption_nutriments_p02_q2",
          "type": "mcq",
          "prompt": "Le chylifère central reçoit :",
          "options": [
            "Le glucose et les acides aminés",
            "Les acides gras, le glycérol et les vitamines liposolubles",
            "L’eau et les sels minéraux uniquement",
            "Les vitamines hydrosolubles uniquement"
          ],
          "correctAnswerIndex": 1,
          "explanation": "C’est l’énumération de la voie lymphatique donnée dans l’interprétation."
        },
        {
          "id": "premiere_d_svt_l12_absorption_nutriments_p02_q3",
          "type": "mcq",
          "prompt": "Les vitamines liposolubles empruntent :",
          "options": [
            "La voie sanguine",
            "La voie lymphatique",
            "Aucune voie d’absorption",
            "La voie sanguine puis la lymphe obligatoirement"
          ],
          "correctAnswerIndex": 1,
          "explanation": "La leçon associe les vitamines liposolubles au chylifère central."
        },
        {
          "id": "premiere_d_svt_l12_absorption_nutriments_p02_q4",
          "type": "mcq",
          "prompt": "Le glucose absorbé au niveau de l’intestin suit :",
          "options": [
            "La voie lymphatique",
            "Le chylifère central",
            "Aucune voie, il reste dans le chyle",
            "La voie sanguine"
          ],
          "correctAnswerIndex": 3,
          "explanation": "Le glucose fait partie des nutriments reçus par les capillaires sanguins."
        },
        {
          "id": "premiere_d_svt_l12_absorption_nutriments_p02_q5",
          "type": "mcq",
          "prompt": "Les acides gras issus de la digestion des lipides passent dans :",
          "options": [
            "Le chylifère central",
            "Les capillaires sanguins directement",
            "L’artériole uniquement",
            "Les cellules épithéliales sans en sortir"
          ],
          "correctAnswerIndex": 0,
          "explanation": "C’est la voie des acides gras donnée dans l’interprétation de la partie I."
        },
        {
          "id": "premiere_d_svt_l12_absorption_nutriments_p02_q6",
          "type": "mcq",
          "prompt": "Les voies d’absorption des nutriments sont :",
          "options": [
            "La voie sanguine uniquement",
            "La voie lymphatique uniquement",
            "La voie sanguine et la voie lymphatique",
            "La voie nerveuse et la voie sanguine"
          ],
          "correctAnswerIndex": 2,
          "explanation": "C’est la conclusion de la partie I de la leçon."
        },
        {
          "id": "premiere_d_svt_l12_absorption_nutriments_p02_relier",
          "type": "match",
          "prompt": "Voie sanguine ou voie lymphatique : relie chaque nutriment à la voie qu'il emprunte.",
          "pairs": [
            {
              "left": "Glucose",
              "right": "Capillaires sanguins"
            },
            {
              "left": "Acides gras et glycérol",
              "right": "Chylifère central"
            },
            {
              "left": "Vitamines hydrosolubles",
              "right": "Voie sanguine, comme l'eau"
            },
            {
              "left": "Vitamines liposolubles",
              "right": "Voie lymphatique, comme les lipides"
            }
          ],
          "explanation": "La voie sanguine (capillaires) reçoit l'eau, les sels minéraux, le glucose, les acides aminés et les vitamines hydrosolubles. La voie lymphatique (chylifère central) reçoit les acides gras, le glycérol et les vitamines liposolubles."
        }
      ]
    },
    {
      "id": "premiere_d_svt_l12_absorption_nutriments_p03",
      "order": 3,
      "title": "Le transport passif : la dialyse du fructose",
      "summary": "Interpréter l’expérience des sacs intestinaux avec le fructose et définir le transport passif par dialyse.",
      "conceptExplanation": "On prépare, à partir d’anses intestinales de hamster, de petits sacs muqueux ligaturés aux deux extrémités, remplis de solutions de glucose ou de fructose, puis plongés dans un bain physiologique ; la solution interne correspond au contenu intestinal et le bain au milieu intérieur, c’est-à-dire le plasma sanguin et la lymphe.\nLe fructose traverse la paroi intestinale du compartiment où il est le plus concentré vers celui où il est moins concentré, et ceci avec la même vitesse dans les deux sens.\nCette traversée à la même vitesse s’explique par le fait que la paroi de l’intestin se comporte comme une membrane perméable.\nLe fructose traverse donc cette paroi par dialyse, qui est un transport passif.\nLa conclusion de la partie II retient que le passage des nutriments dans le sang se fait selon des mécanismes, soit par des transports passifs, osmose et dialyse, soit par transport actif.",
      "keyRule": "Le fructose traverse la paroi du plus concentré vers le moins concentré, à la même vitesse dans les deux sens : c’est la dialyse, transport passif.",
      "formulas": [],
      "workedExample": {
        "title": "Interpréter les vitesses de passage du fructose",
        "statement": "Dans l’expérience des sacs d’intestin de hamster, le fructose se déplace du bain vers la solution interne à une vitesse de 44 unités, et de la solution interne vers le bain à la même vitesse de 44 unités. Interprète ce résultat.",
        "methodSteps": [
          "Le fructose se déplace toujours du compartiment le plus concentré vers le moins concentré.",
          "La vitesse est identique dans les deux sens, ce qui montre que la paroi se comporte comme une membrane perméable ordinaire.",
          "Ce passage sans aide particulière est une dialyse, donc un transport passif."
        ],
        "conclusion": "C’est l’analyse et l’interprétation de l’expérience 1 pour le fructose."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "methode",
          "stepTitle": "Le dispositif des sacs intestinaux",
          "stepTheme": "Le dispositif des sacs intestinaux",
          "stepBadge": "Le dispositif des sacs intestinaux",
          "paragraphText": "On prépare de petits sacs muqueux à partir d’anses intestinales de hamster, ligaturés aux deux extrémités.\nIls sont remplis de solutions de sucre et plongés dans un bain physiologique oxygéné, et on analyse les deux liquides au bout d’une heure.",
          "exercise": {
            "id": "premiere_d_svt_l12_absorption_nutriments_p03_q1",
            "type": "mcq",
            "prompt": "Dans l’expérience, la solution interne du sac correspond :",
            "options": [
              "Au contenu intestinal composé d’aliments digérés",
              "Au plasma sanguin",
              "À la lymphe uniquement",
              "À de l’eau distillée"
            ],
            "correctAnswerIndex": 0,
            "explanation": "L’interprétation précise que la solution interne correspond au contenu intestinal et le bain au milieu intérieur."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "propriete",
          "stepTitle": "Le fructose va du plus concentré vers le moins concentré",
          "stepTheme": "Le fructose va du plus concentré vers le moins concentré",
          "stepBadge": "Le fructose va du plus concentré vers le moins concentré",
          "paragraphText": "Le fructose traverse la paroi intestinale du compartiment où il est le plus concentré vers celui où il est moins concentré.\nC’est le sens d’un déplacement passif, sans apport d’énergie par les cellules.",
          "exercise": {
            "id": "premiere_d_svt_l12_absorption_nutriments_p03_q2",
            "type": "mcq",
            "prompt": "Le fructose traverse la paroi intestinale :",
            "options": [
              "Du moins concentré vers le plus concentré",
              "Uniquement vers l’intérieur du sac",
              "Du plus concentré vers le moins concentré",
              "Sans tenir compte des concentrations"
            ],
            "correctAnswerIndex": 2,
            "explanation": "Le fructose passe du compartiment le plus concentré vers le moins concentré : c’est un transport passif."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "propriete",
          "stepTitle": "La même vitesse dans les deux sens",
          "stepTheme": "La même vitesse dans les deux sens",
          "stepBadge": "La même vitesse dans les deux sens",
          "paragraphText": "Le fructose se déplace du bain vers la solution interne et de la solution interne vers le bain avec la même vitesse.\nCette égalité des vitesses caractérise un comportement de membrane perméable ordinaire.",
          "exercise": {
            "id": "premiere_d_svt_l12_absorption_nutriments_p03_q3",
            "type": "mcq",
            "prompt": "La vitesse de passage du fructose à travers la paroi est :",
            "options": [
              "Vingt fois plus rapide dans un sens",
              "La même dans les deux sens",
              "Nulle dans un sens",
              "Variable selon l’oxygène présent"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Les mesures donnent la même vitesse de 44 unités dans les deux sens pour le fructose."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "definition",
          "stepTitle": "La dialyse, un transport passif",
          "stepTheme": "La dialyse, un transport passif",
          "stepBadge": "La dialyse, un transport passif",
          "paragraphText": "• Dialyse : passage d’une substance à travers une membrane perméable, du compartiment le plus concentré vers le moins concentré.\nC’est un transport passif, comme l’osmose citée dans la conclusion de la partie II.",
          "exercise": {
            "id": "premiere_d_svt_l12_absorption_nutriments_p03_q4",
            "type": "mcq",
            "prompt": "Le fructose traverse la paroi intestinale par :",
            "options": [
              "Transport actif",
              "Phagocytose",
              "Sécrétion biliaire",
              "Dialyse, qui est un transport passif"
            ],
            "correctAnswerIndex": 3,
            "explanation": "C’est l’interprétation donnée pour le passage du fructose."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "propriete",
          "stepTitle": "Une paroi qui se comporte comme une membrane perméable",
          "stepTheme": "Une paroi qui se comporte comme une membrane perméable",
          "stepBadge": "Une paroi qui se comporte comme une membrane perméable",
          "paragraphText": "La traversée du fructose à la même vitesse dans les deux sens s’explique par le fait que la paroi de l’intestin se comporte comme une membrane perméable.\nPour le fructose, aucun mécanisme cellulaire particulier n’est nécessaire.",
          "exercise": {
            "id": "premiere_d_svt_l12_absorption_nutriments_p03_q5",
            "type": "mcq",
            "prompt": "Pour le fructose, la paroi intestinale se comporte comme :",
            "options": [
              "Une membrane totalement imperméable",
              "Une pompe consommant de l’oxygène",
              "Une membrane perméable",
              "Une glande digestive"
            ],
            "correctAnswerIndex": 2,
            "explanation": "C’est la première phrase de l’interprétation de l’expérience 1."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "piege",
          "stepTitle": "Transport passif ne veut pas dire absence de passage",
          "stepTheme": "Transport passif ne veut pas dire absence de passage",
          "stepBadge": "Transport passif ne veut pas dire absence de passage",
          "paragraphText": "Piège : un transport passif laisse bien passer la substance, mais sans consommation d’énergie et dans le sens des concentrations.\nLes transports passifs se font par osmose et par dialyse, et non par évaporation.",
          "exercise": {
            "id": "premiere_d_svt_l12_absorption_nutriments_p03_q6",
            "type": "mcq",
            "prompt": "Le transport passif des nutriments se fait par :",
            "options": [
              "Osmose et dialyse",
              "Évaporation uniquement",
              "Transport actif déguisé",
              "Mastication"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Osmose et dialyse sont des transports passifs : ils suivent le sens des concentrations sans dépense d’énergie."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier la dialyse du fructose",
          "stepTheme": "Retenir : relier la dialyse du fructose",
          "stepBadge": "Retenir : relier la dialyse du fructose",
          "paragraphText": "Un transport passif suit simplement les concentrations.\nAvant de continuer, vérifie que tu sais relier chaque élément à ce qui lui correspond, de tête.",
          "exercise": {
            "id": "premiere_d_svt_l12_absorption_nutriments_p03_relier",
            "type": "match",
            "prompt": "Sacs intestinaux de hamster et fructose : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "Sens de passage du fructose",
                "right": "Du plus concentré vers le moins concentré"
              },
              {
                "left": "Vitesse du fructose",
                "right": "La même dans les deux sens"
              },
              {
                "left": "Dialyse",
                "right": "Transport passif à travers une membrane"
              },
              {
                "left": "Paroi intestinale ici",
                "right": "Se comporte comme une membrane perméable"
              }
            ],
            "explanation": "Le fructose traverse la paroi du compartiment le plus concentré vers le moins concentré, à la même vitesse dans les deux sens : la paroi se comporte comme une simple membrane perméable. C'est une dialyse, un transport passif, qui ne consomme pas d'énergie."
          }
        }
      ],
      "exercises": [
        {
          "id": "premiere_d_svt_l12_absorption_nutriments_p03_q1",
          "type": "mcq",
          "prompt": "Dans l’expérience, la solution interne du sac correspond :",
          "options": [
            "Au contenu intestinal composé d’aliments digérés",
            "Au plasma sanguin",
            "À la lymphe uniquement",
            "À de l’eau distillée"
          ],
          "correctAnswerIndex": 0,
          "explanation": "L’interprétation précise que la solution interne correspond au contenu intestinal et le bain au milieu intérieur."
        },
        {
          "id": "premiere_d_svt_l12_absorption_nutriments_p03_q2",
          "type": "mcq",
          "prompt": "Le fructose traverse la paroi intestinale :",
          "options": [
            "Du moins concentré vers le plus concentré",
            "Uniquement vers l’intérieur du sac",
            "Du plus concentré vers le moins concentré",
            "Sans tenir compte des concentrations"
          ],
          "correctAnswerIndex": 2,
          "explanation": "Le fructose passe du compartiment le plus concentré vers le moins concentré : c’est un transport passif."
        },
        {
          "id": "premiere_d_svt_l12_absorption_nutriments_p03_q3",
          "type": "mcq",
          "prompt": "La vitesse de passage du fructose à travers la paroi est :",
          "options": [
            "Vingt fois plus rapide dans un sens",
            "La même dans les deux sens",
            "Nulle dans un sens",
            "Variable selon l’oxygène présent"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Les mesures donnent la même vitesse de 44 unités dans les deux sens pour le fructose."
        },
        {
          "id": "premiere_d_svt_l12_absorption_nutriments_p03_q4",
          "type": "mcq",
          "prompt": "Le fructose traverse la paroi intestinale par :",
          "options": [
            "Transport actif",
            "Phagocytose",
            "Sécrétion biliaire",
            "Dialyse, qui est un transport passif"
          ],
          "correctAnswerIndex": 3,
          "explanation": "C’est l’interprétation donnée pour le passage du fructose."
        },
        {
          "id": "premiere_d_svt_l12_absorption_nutriments_p03_q5",
          "type": "mcq",
          "prompt": "Pour le fructose, la paroi intestinale se comporte comme :",
          "options": [
            "Une membrane totalement imperméable",
            "Une pompe consommant de l’oxygène",
            "Une membrane perméable",
            "Une glande digestive"
          ],
          "correctAnswerIndex": 2,
          "explanation": "C’est la première phrase de l’interprétation de l’expérience 1."
        },
        {
          "id": "premiere_d_svt_l12_absorption_nutriments_p03_q6",
          "type": "mcq",
          "prompt": "Le transport passif des nutriments se fait par :",
          "options": [
            "Osmose et dialyse",
            "Évaporation uniquement",
            "Transport actif déguisé",
            "Mastication"
          ],
          "correctAnswerIndex": 0,
          "explanation": "Osmose et dialyse sont des transports passifs : ils suivent le sens des concentrations sans dépense d’énergie."
        },
        {
          "id": "premiere_d_svt_l12_absorption_nutriments_p03_relier",
          "type": "match",
          "prompt": "Sacs intestinaux de hamster et fructose : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "Sens de passage du fructose",
              "right": "Du plus concentré vers le moins concentré"
            },
            {
              "left": "Vitesse du fructose",
              "right": "La même dans les deux sens"
            },
            {
              "left": "Dialyse",
              "right": "Transport passif à travers une membrane"
            },
            {
              "left": "Paroi intestinale ici",
              "right": "Se comporte comme une membrane perméable"
            }
          ],
          "explanation": "Le fructose traverse la paroi du compartiment le plus concentré vers le moins concentré, à la même vitesse dans les deux sens : la paroi se comporte comme une simple membrane perméable. C'est une dialyse, un transport passif, qui ne consomme pas d'énergie."
        }
      ]
    },
    {
      "id": "premiere_d_svt_l12_absorption_nutriments_p04",
      "order": 4,
      "title": "Le transport actif du glucose : un passage qui consomme de l’oxygène",
      "summary": "Interpréter les vitesses asymétriques du glucose et l’expérience avec ou sans oxygène pour définir le transport actif.",
      "conceptExplanation": "Le glucose traverse la paroi intestinale du compartiment où il est le plus concentré vers celui où il est moins concentré, mais pas avec la même vitesse : le passage est vingt fois plus rapide dans le sens de la solution interne vers le bain que dans le sens inverse.\nPourtant, le glucose et le fructose sont deux hexoses ayant la même masse molaire : leur traversée devrait se faire de la même manière, par dialyse, alors que ce n’est pas le cas ; les cellules de la paroi sont plus perméables au glucose dans le sens de l’absorption, et la seule dialyse ne suffit pas à expliquer ce passage.\nDans la deuxième expérience, en présence d’azote, les concentrations en glucose à l’intérieur et à l’extérieur des sacs restent identiques, alors qu’en présence d’oxygène, la concentration du bain devient supérieure à celle de la solution interne, ce qui traduit un passage de molécules de glucose de la solution interne vers le bain.\nCe passage ne se fait pas par dialyse, mais par un transport actif, qui nécessite la consommation d’oxygène pour produire l’énergie indispensable à ce mouvement de glucose.\nLes cellules de la paroi interne de l’intestin possèdent donc des protéines qui transportent les molécules de glucose de l’intérieur de l’intestin vers l’extérieur.",
      "keyRule": "Le glucose est transporté activement, grâce à des protéines transporteuses et à l’énergie produite avec l’oxygène.",
      "formulas": [],
      "workedExample": {
        "title": "Interpréter l’expérience des sacs en présence d’azote ou d’oxygène",
        "statement": "Deux sacs contiennent la même solution glucosée que le bain ; l’un est en présence d’azote, l’autre en présence d’oxygène. Au bout d’une heure, les concentrations restent égales dans le premier, alors que le bain du second devient plus concentré que la solution interne. Interprète.",
        "methodSteps": [
          "En présence d’azote, aucune diffusion nette n’est possible puisque les concentrations sont égales au départ, et aucun transport actif ne peut fonctionner sans oxygène.",
          "En présence d’oxygène, du glucose passe de la solution interne vers le bain, contre le seul effet de la dialyse.",
          "Ce passage exige de l’énergie produite grâce à la consommation d’oxygène : c’est un transport actif."
        ],
        "conclusion": "C’est l’analyse et l’interprétation de l’expérience 2, tableau 2."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "propriete",
          "stepTitle": "Une vitesse très différente selon le sens",
          "stepTheme": "Une vitesse très différente selon le sens",
          "stepBadge": "Une vitesse très différente selon le sens",
          "paragraphText": "Le glucose se déplace de la solution interne vers le bain beaucoup plus vite que dans le sens inverse.\nLes mesures donnent un passage vingt fois plus rapide (100 unités contre 5) dans le sens de l’absorption que dans le sens inverse.",
          "exercise": {
            "id": "premiere_d_svt_l12_absorption_nutriments_p04_q1",
            "type": "mcq",
            "prompt": "Pour le glucose, le passage de la solution interne vers le bain est, par rapport au sens inverse :",
            "options": [
              "Aussi rapide",
              "Vingt fois plus lent",
              "Totalement absent",
              "Vingt fois plus rapide"
            ],
            "correctAnswerIndex": 3,
            "explanation": "L’analyse compare les vitesses mesurées : 100 unités dans le sens de l’absorption, 5 unités dans le sens inverse."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "propriete",
          "stepTitle": "Deux hexoses de même masse molaire",
          "stepTheme": "Deux hexoses de même masse molaire",
          "stepBadge": "Deux hexoses de même masse molaire",
          "paragraphText": "Le glucose et le fructose sont deux hexoses ayant la même masse molaire.\nLeur traversée de la paroi devrait donc se faire de la même manière, par dialyse, si la paroi se comportait seulement comme une membrane perméable.",
          "exercise": {
            "id": "premiere_d_svt_l12_absorption_nutriments_p04_q2",
            "type": "mcq",
            "prompt": "Le glucose et le fructose ont en commun d’être :",
            "options": [
              "Deux acides aminés",
              "Deux hexoses de même masse molaire",
              "Deux vitamines liposolubles",
              "Deux sels minéraux"
            ],
            "correctAnswerIndex": 1,
            "explanation": "C’est le point de départ du raisonnement de l’interprétation sur le glucose."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "piege",
          "stepTitle": "La seule dialyse ne suffit pas pour le glucose",
          "stepTheme": "La seule dialyse ne suffit pas pour le glucose",
          "stepBadge": "La seule dialyse ne suffit pas pour le glucose",
          "paragraphText": "Piège : appliquer au glucose le même mécanisme qu’au fructose donne une prédiction contredite par les vitesses mesurées.\nLa leçon conclut que la seule dialyse ne suffit pas à expliquer le passage du glucose.",
          "exercise": {
            "id": "premiere_d_svt_l12_absorption_nutriments_p04_q3",
            "type": "mcq",
            "prompt": "Pour expliquer le passage du glucose, la seule dialyse :",
            "options": [
              "Suffit largement",
              "Ne suffit pas",
              "Est remplacée par l’osmose de l’eau uniquement",
              "Est interdite par la paroi"
            ],
            "correctAnswerIndex": 1,
            "explanation": "C’est la conclusion du raisonnement comparant glucose et fructose."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "exemple",
          "stepTitle": "Sans oxygène, pas de transport du glucose",
          "stepTheme": "Sans oxygène, pas de transport du glucose",
          "stepBadge": "Sans oxygène, pas de transport du glucose",
          "paragraphText": "En présence d’azote, les concentrations en glucose à l’intérieur et à l’extérieur des sacs restent identiques à leur valeur commune de départ.\nAucun passage net de glucose ne se produit dans ces conditions.",
          "exercise": {
            "id": "premiere_d_svt_l12_absorption_nutriments_p04_q4",
            "type": "mcq",
            "prompt": "En présence d’azote, les concentrations de glucose des deux côtés du sac :",
            "options": [
              "Deviennent très différentes",
              "S’annulent toutes les deux",
              "Doublent dans le bain",
              "Restent identiques"
            ],
            "correctAnswerIndex": 3,
            "explanation": "Sous azote, sans oxygène, les concentrations de glucose restent identiques des deux côtés : le transport actif s’arrête."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "definition",
          "stepTitle": "Le transport actif",
          "stepTheme": "Le transport actif",
          "stepBadge": "Le transport actif",
          "paragraphText": "• Transport actif : passage d’une substance à travers une membrane grâce à des protéines transporteuses, en consommant de l’énergie.\nPour le glucose, cette énergie est produite grâce à la consommation d’oxygène par les cellules de la paroi intestinale.",
          "exercise": {
            "id": "premiere_d_svt_l12_absorption_nutriments_p04_q5",
            "type": "mcq",
            "prompt": "Le transport actif du glucose nécessite :",
            "options": [
              "La consommation d’oxygène pour produire l’énergie indispensable",
              "Aucune énergie",
              "La présence d’azote à la place de l’oxygène",
              "La destruction des protéines de la paroi"
            ],
            "correctAnswerIndex": 0,
            "explanation": "C’est la définition dégagée de l’interprétation de l’expérience 2."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "propriete",
          "stepTitle": "Des protéines qui transportent le glucose",
          "stepTheme": "Des protéines qui transportent le glucose",
          "stepBadge": "Des protéines qui transportent le glucose",
          "paragraphText": "Les cellules de la paroi interne de l’intestin possèdent des protéines qui transportent les molécules de glucose.\nElles les font passer de l’intérieur de l’intestin vers l’extérieur, c’est-à-dire vers le milieu intérieur.",
          "exercise": {
            "id": "premiere_d_svt_l12_absorption_nutriments_p04_q6",
            "type": "mcq",
            "prompt": "Le transport du glucose de l’intérieur de l’intestin vers l’extérieur est assuré par :",
            "options": [
              "Les sels biliaires",
              "Le chylifère central seul",
              "Des protéines transporteuses des cellules de la paroi",
              "La simple évaporation de l’eau"
            ],
            "correctAnswerIndex": 2,
            "explanation": "C’est la conclusion de l’interprétation : des protéines transportent le glucose à travers la paroi."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier le transport actif du glucose",
          "stepTheme": "Retenir : relier le transport actif du glucose",
          "stepBadge": "Retenir : relier le transport actif du glucose",
          "paragraphText": "Deux sucres de même masse ne passent pas de la même façon.\nAvant de continuer, vérifie que tu sais relier chaque élément à ce qui lui correspond, de tête.",
          "exercise": {
            "id": "premiere_d_svt_l12_absorption_nutriments_p04_relier",
            "type": "match",
            "prompt": "Sacs intestinaux et glucose : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "Glucose et fructose",
                "right": "Deux hexoses de même masse molaire"
              },
              {
                "left": "Glucose dans les sacs, sous azote",
                "right": "Concentrations inchangées"
              },
              {
                "left": "Transport actif",
                "right": "Consomme de l'énergie"
              },
              {
                "left": "Protéines de la paroi intestinale",
                "right": "Font passer le glucose"
              }
            ],
            "explanation": "Le glucose passe de la solution interne vers le bain bien plus vite qu'en sens inverse : la dialyse n'explique pas ce résultat. Sans oxygène (sous azote), le glucose ne passe plus. Le glucose est donc transporté activement par des protéines transporteuses, avec l'énergie produite grâce à l'oxygène."
          }
        }
      ],
      "exercises": [
        {
          "id": "premiere_d_svt_l12_absorption_nutriments_p04_q1",
          "type": "mcq",
          "prompt": "Pour le glucose, le passage de la solution interne vers le bain est, par rapport au sens inverse :",
          "options": [
            "Aussi rapide",
            "Vingt fois plus lent",
            "Totalement absent",
            "Vingt fois plus rapide"
          ],
          "correctAnswerIndex": 3,
          "explanation": "L’analyse compare les vitesses mesurées : 100 unités dans le sens de l’absorption, 5 unités dans le sens inverse."
        },
        {
          "id": "premiere_d_svt_l12_absorption_nutriments_p04_q2",
          "type": "mcq",
          "prompt": "Le glucose et le fructose ont en commun d’être :",
          "options": [
            "Deux acides aminés",
            "Deux hexoses de même masse molaire",
            "Deux vitamines liposolubles",
            "Deux sels minéraux"
          ],
          "correctAnswerIndex": 1,
          "explanation": "C’est le point de départ du raisonnement de l’interprétation sur le glucose."
        },
        {
          "id": "premiere_d_svt_l12_absorption_nutriments_p04_q3",
          "type": "mcq",
          "prompt": "Pour expliquer le passage du glucose, la seule dialyse :",
          "options": [
            "Suffit largement",
            "Ne suffit pas",
            "Est remplacée par l’osmose de l’eau uniquement",
            "Est interdite par la paroi"
          ],
          "correctAnswerIndex": 1,
          "explanation": "C’est la conclusion du raisonnement comparant glucose et fructose."
        },
        {
          "id": "premiere_d_svt_l12_absorption_nutriments_p04_q4",
          "type": "mcq",
          "prompt": "En présence d’azote, les concentrations de glucose des deux côtés du sac :",
          "options": [
            "Deviennent très différentes",
            "S’annulent toutes les deux",
            "Doublent dans le bain",
            "Restent identiques"
          ],
          "correctAnswerIndex": 3,
          "explanation": "Sous azote, sans oxygène, les concentrations de glucose restent identiques des deux côtés : le transport actif s’arrête."
        },
        {
          "id": "premiere_d_svt_l12_absorption_nutriments_p04_q5",
          "type": "mcq",
          "prompt": "Le transport actif du glucose nécessite :",
          "options": [
            "La consommation d’oxygène pour produire l’énergie indispensable",
            "Aucune énergie",
            "La présence d’azote à la place de l’oxygène",
            "La destruction des protéines de la paroi"
          ],
          "correctAnswerIndex": 0,
          "explanation": "C’est la définition dégagée de l’interprétation de l’expérience 2."
        },
        {
          "id": "premiere_d_svt_l12_absorption_nutriments_p04_q6",
          "type": "mcq",
          "prompt": "Le transport du glucose de l’intérieur de l’intestin vers l’extérieur est assuré par :",
          "options": [
            "Les sels biliaires",
            "Le chylifère central seul",
            "Des protéines transporteuses des cellules de la paroi",
            "La simple évaporation de l’eau"
          ],
          "correctAnswerIndex": 2,
          "explanation": "C’est la conclusion de l’interprétation : des protéines transportent le glucose à travers la paroi."
        },
        {
          "id": "premiere_d_svt_l12_absorption_nutriments_p04_relier",
          "type": "match",
          "prompt": "Sacs intestinaux et glucose : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "Glucose et fructose",
              "right": "Deux hexoses de même masse molaire"
            },
            {
              "left": "Glucose dans les sacs, sous azote",
              "right": "Concentrations inchangées"
            },
            {
              "left": "Transport actif",
              "right": "Consomme de l'énergie"
            },
            {
              "left": "Protéines de la paroi intestinale",
              "right": "Font passer le glucose"
            }
          ],
          "explanation": "Le glucose passe de la solution interne vers le bain bien plus vite qu'en sens inverse : la dialyse n'explique pas ce résultat. Sans oxygène (sous azote), le glucose ne passe plus. Le glucose est donc transporté activement par des protéines transporteuses, avec l'énergie produite grâce à l'oxygène."
        }
      ]
    }
  ]
};
