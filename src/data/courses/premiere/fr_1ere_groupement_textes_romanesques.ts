import type { CurriculumChapter } from '../../../lib/curriculum/types';

// Leçon reprise de ecole-ci.org — « Étude d’un groupement de textes romanesques » (format v2 : mini-leçons de 5 à 8 étapes).
// Source : https://lyc.ecole-ci.org/course/view.php?id=1869
export const FR_1ERE_EOI_L11_GROUPEMENT_TEXTES_ROMANESQUES: CurriculumChapter = {
  "id": "premiere_a1_francais_eoi_l11_groupement_textes_romanesques",
  "subjectId": "francais",
  "gradeLevel": "premiere_a1",
  "alsoForGrades": [
    "premiere_a2",
    "premiere_c"
  ],
  "order": 11,
  "title": "Leçon 11 : Étude d’un groupement de textes romanesques",
  "summary": "Attirés par des œuvres d’écrivains de la même époque traitant une thématique commune, les élèves retiennent quatre ou six passages pour constituer un groupement de textes et s’organisent pour connaître le genre romanesque et les sous-genres romanesques, puis introduire l’étude du groupement, en construire le sens et en faire le bilan.",
  "contentVersion": 2,
  "source": "https://lyc.ecole-ci.org/course/view.php?id=1869",
  "points": [
    {
      "id": "premiere_a1_francais_eoi_l11_groupement_textes_romanesques_p01",
      "order": 1,
      "title": "Le genre romanesque : définition et groupement de textes",
      "summary": "Définir le roman, genre d’imagination en prose, et comprendre ce qu’est un groupement de textes romanesques.",
      "conceptExplanation": "Un groupement de textes (GT) réunit quatre ou six passages d’œuvres différentes, d’écrivains de la même époque, dans lesquelles une thématique littéraire commune est traitée. L’étude du groupement demande de connaître le genre romanesque et les sous-genres romanesques, ensuite d’introduire l’étude du GT, d’en construire le sens et d’en faire le bilan.\nLe roman est un genre d’imagination en prose qui présente des faits, des êtres, des lieux et des temps donnés. Le roman imite aussi la réalité : il apporte des témoignages sur les réalités de la société de l’écrivain. Il s’est épanoui aux XIe et XIIe siècles ; il devient un outil de réflexion, de connaissance et d’enseignement.\nLe roman se construit à partir de plusieurs éléments fondamentaux : le personnage, l’espace, le temps et les modes de narration.",
      "keyRule": "Roman égale imagination en prose qui imite la réalité ; un GT réunit 4 à 6 passages autour d’un thème commun.",
      "formulas": [],
      "workedExample": {
        "title": "Constituer un groupement de textes",
        "statement": "Des élèves retiennent des passages d’œuvres de la même époque traitant une même thématique. Combien de passages composent leur groupement, selon la situation de la leçon ?",
        "methodSteps": [
          "Les œuvres sont d’écrivains de la même époque.",
          "Une thématique littéraire commune y est traitée.",
          "Le nombre retenu par la leçon : quatre ou six passages de ces différentes œuvres."
        ],
        "conclusion": "Quatre ou six passages, même époque, thème commun : c’est la composition du GT."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "definition",
          "stepTitle": "Définition du roman",
          "stepTheme": "Définition du roman",
          "stepBadge": "Définition du roman",
          "paragraphText": "• Roman : genre d’imagination en prose qui présente des faits, des êtres, des lieux et des temps donnés.\nIl se distingue donc du poème en vers et du texte de théâtre dialogué.",
          "exercise": {
            "id": "premiere_a1_francais_eoi_l11_groupement_textes_romanesques_p01_q1",
            "type": "mcq",
            "prompt": "Comment définit-on le roman, en tant que genre littéraire ?",
            "options": [
              "Un genre théâtral en vers",
              "Un genre d’imagination en prose présentant des faits, des êtres, des lieux et des temps",
              "Un document administratif",
              "Un recueil de proverbes"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Imagination et prose : ce sont les deux traits de la définition du roman."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "propriete",
          "stepTitle": "Le roman imite la réalité",
          "stepTheme": "Le roman imite la réalité",
          "stepBadge": "Le roman imite la réalité",
          "paragraphText": "Propriété : le roman imite aussi la réalité.\nIl apporte des témoignages sur les réalités de la société de l’écrivain, tout en restant une œuvre d’imagination.",
          "exercise": {
            "id": "premiere_a1_francais_eoi_l11_groupement_textes_romanesques_p01_q2",
            "type": "mcq",
            "prompt": "Selon la leçon, le roman apporte :",
            "options": [
              "Des preuves judiciaires",
              "Des témoignages sur les réalités de la société de l’écrivain",
              "Des recettes de cuisine",
              "Des règles de grammaire"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Imiter la réalité et témoigner de la société de l’écrivain : fonction du roman selon la leçon."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "propriete",
          "stepTitle": "Un outil de réflexion et de connaissance",
          "stepTheme": "Un outil de réflexion et de connaissance",
          "stepBadge": "Un outil de réflexion et de connaissance",
          "paragraphText": "Propriété : le roman s’est épanoui aux XIe et XIIe siècles.\nIl devient un outil de réflexion, de connaissance et d’enseignement.",
          "exercise": {
            "id": "premiere_a1_francais_eoi_l11_groupement_textes_romanesques_p01_q3",
            "type": "mcq",
            "prompt": "Le roman est devenu, selon la leçon, un outil :",
            "options": [
              "De mesure du temps",
              "De réflexion, de connaissance et d’enseignement",
              "De calcul commercial",
              "De correspondance administrative"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Le roman est devenu un outil de réflexion, de connaissance et d’enseignement."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "piege",
          "stepTitle": "Confondre roman et réalité vécue",
          "stepTheme": "Confondre roman et réalité vécue",
          "stepBadge": "Confondre roman et réalité vécue",
          "paragraphText": "Piège : lire le roman comme un reportage exact des faits.\nLe roman imite la réalité, mais il reste un genre d’imagination : ses faits et ses êtres sont présentés par l’invention du romancier.",
          "exercise": {
            "id": "premiere_a1_francais_eoi_l11_groupement_textes_romanesques_p01_q4",
            "type": "mcq",
            "prompt": "Lire un roman comme un reportage exact serait une erreur car :",
            "options": [
              "Les romans sont toujours très courts",
              "Le roman est un genre d’imagination qui imite la réalité sans être la réalité",
              "Les romanciers ne connaissent pas leur société",
              "Les personnages portent toujours de vrais noms"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Imitation n’est pas identité : le roman témoigne de la réalité à travers l’imagination."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "exemple",
          "stepTitle": "Les éléments fondamentaux du roman",
          "stepTheme": "Les éléments fondamentaux du roman",
          "stepBadge": "Les éléments fondamentaux du roman",
          "paragraphText": "Exemple de plan de la séance : le roman se construit à partir de plusieurs éléments fondamentaux.\n• Le personnage\n• L’espace\n• Le temps\n• Les modes de narration",
          "exercise": {
            "id": "premiere_a1_francais_eoi_l11_groupement_textes_romanesques_p01_q5",
            "type": "mcq",
            "prompt": "Parmi ces éléments, lequel est un élément fondamental du roman selon la séance ?",
            "options": [
              "Le personnage",
              "La rime riche",
              "Le rideau de scène",
              "Le refrain chanté"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Personnage, espace, temps et modes de narration : les éléments étudiés dans la séance."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier le genre romanesque",
          "stepTheme": "Retenir : relier le genre romanesque",
          "stepBadge": "Retenir : relier le genre romanesque",
          "paragraphText": "Le roman invente, mais il imite la réalité.\nAvant de continuer, vérifie que tu sais relier chaque élément à ce qui lui correspond, de tête.",
          "exercise": {
            "id": "premiere_a1_francais_eoi_l11_groupement_textes_romanesques_p01_relier",
            "type": "match",
            "prompt": "Le genre romanesque et le groupement de textes : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "Roman",
                "right": "Genre d'imagination en prose"
              },
              {
                "left": "Groupement de textes",
                "right": "4 à 6 passages sur un thème commun"
              },
              {
                "left": "Roman et réalité",
                "right": "Il l'imite sans la reproduire"
              },
              {
                "left": "Éléments fondamentaux du roman",
                "right": "Personnage, espace, temps, narration"
              }
            ],
            "explanation": "Le roman est un genre d'imagination en prose ; il imite la réalité et témoigne de la société de l'écrivain, sans être un reportage. Un groupement de textes réunit 4 à 6 passages autour d'un thème. On étudie le personnage, l'espace, le temps et la narration."
          }
        }
      ],
      "exercises": [
        {
          "id": "premiere_a1_francais_eoi_l11_groupement_textes_romanesques_p01_q1",
          "type": "mcq",
          "prompt": "Comment définit-on le roman, en tant que genre littéraire ?",
          "options": [
            "Un genre théâtral en vers",
            "Un genre d’imagination en prose présentant des faits, des êtres, des lieux et des temps",
            "Un document administratif",
            "Un recueil de proverbes"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Imagination et prose : ce sont les deux traits de la définition du roman."
        },
        {
          "id": "premiere_a1_francais_eoi_l11_groupement_textes_romanesques_p01_q2",
          "type": "mcq",
          "prompt": "Selon la leçon, le roman apporte :",
          "options": [
            "Des preuves judiciaires",
            "Des témoignages sur les réalités de la société de l’écrivain",
            "Des recettes de cuisine",
            "Des règles de grammaire"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Imiter la réalité et témoigner de la société de l’écrivain : fonction du roman selon la leçon."
        },
        {
          "id": "premiere_a1_francais_eoi_l11_groupement_textes_romanesques_p01_q3",
          "type": "mcq",
          "prompt": "Le roman est devenu, selon la leçon, un outil :",
          "options": [
            "De mesure du temps",
            "De réflexion, de connaissance et d’enseignement",
            "De calcul commercial",
            "De correspondance administrative"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Le roman est devenu un outil de réflexion, de connaissance et d’enseignement."
        },
        {
          "id": "premiere_a1_francais_eoi_l11_groupement_textes_romanesques_p01_q4",
          "type": "mcq",
          "prompt": "Lire un roman comme un reportage exact serait une erreur car :",
          "options": [
            "Les romans sont toujours très courts",
            "Le roman est un genre d’imagination qui imite la réalité sans être la réalité",
            "Les romanciers ne connaissent pas leur société",
            "Les personnages portent toujours de vrais noms"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Imitation n’est pas identité : le roman témoigne de la réalité à travers l’imagination."
        },
        {
          "id": "premiere_a1_francais_eoi_l11_groupement_textes_romanesques_p01_q5",
          "type": "mcq",
          "prompt": "Parmi ces éléments, lequel est un élément fondamental du roman selon la séance ?",
          "options": [
            "Le personnage",
            "La rime riche",
            "Le rideau de scène",
            "Le refrain chanté"
          ],
          "correctAnswerIndex": 0,
          "explanation": "Personnage, espace, temps et modes de narration : les éléments étudiés dans la séance."
        },
        {
          "id": "premiere_a1_francais_eoi_l11_groupement_textes_romanesques_p01_relier",
          "type": "match",
          "prompt": "Le genre romanesque et le groupement de textes : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "Roman",
              "right": "Genre d'imagination en prose"
            },
            {
              "left": "Groupement de textes",
              "right": "4 à 6 passages sur un thème commun"
            },
            {
              "left": "Roman et réalité",
              "right": "Il l'imite sans la reproduire"
            },
            {
              "left": "Éléments fondamentaux du roman",
              "right": "Personnage, espace, temps, narration"
            }
          ],
          "explanation": "Le roman est un genre d'imagination en prose ; il imite la réalité et témoigne de la société de l'écrivain, sans être un reportage. Un groupement de textes réunit 4 à 6 passages autour d'un thème. On étudie le personnage, l'espace, le temps et la narration."
        }
      ]
    },
    {
      "id": "premiere_a1_francais_eoi_l11_groupement_textes_romanesques_p02",
      "order": 2,
      "title": "Le personnage dans un roman",
      "summary": "Personnage principal, secondaires et comparses : des êtres de papier qui orientent l’intrigue.",
      "conceptExplanation": "Le personnage est un élément essentiel de la narration. Il y a le personnage principal, les personnages secondaires et les personnages comparses. Le ou les personnages sont des êtres de papier, des êtres fictifs qui proviennent de l’esprit créatif du romancier ; ils n’ont aucune identité dans la vie réelle. Ils orientent l’intrigue et lui donnent un sens par leurs actions. Grâce aux procédés du portrait, le romancier fait croire que le personnage est une véritable personne.\nExemples de la leçon : Ibrahima Bakayoko dans Les Bouts de bois de Dieu de Sembène Ousmane ; Toto Ama Fleury dans Pour le bonheur des miens de Macaire Etty.\nCependant, le personnage peut être réel lorsque l’auteur raconte sa propre vie — le personnage du roman autobiographique L’Enfant noir de Camara Laye — et l’on trouve aussi des personnages réels dans les romans historiques, comme Soundjata ou l’épopée mandingue de D. T. Niane.",
      "keyRule": "Personnage égale être de papier créé par le romancier, sauf autobiographie et roman historique où il peut être réel.",
      "formulas": [],
      "workedExample": {
        "title": "Être de papier ou personnage réel",
        "statement": "Classe ces personnages selon la leçon : Ibrahima Bakayoko des Bouts de bois de Dieu, et le personnage de L’Enfant noir de Camara Laye.",
        "methodSteps": [
          "Ibrahima Bakayoko : personnage de fiction créé par Sembène Ousmane, un être de papier.",
          "L’Enfant noir : Camara Laye raconte sa propre vie, le personnage peut donc être réel.",
          "Critère de tri : l’auteur invente-t-il, ou raconte-t-il une vie réelle ?"
        ],
        "conclusion": "Le statut du personnage dépend du type de roman : fiction inventée ou vie réelle racontée."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "definition",
          "stepTitle": "Des êtres de papier",
          "stepTheme": "Des êtres de papier",
          "stepBadge": "Des êtres de papier",
          "paragraphText": "• Personnage romanesque : être de papier, être fictif provenant de l’esprit créatif du romancier.\nIl n’a aucune identité dans la vie réelle.",
          "exercise": {
            "id": "premiere_a1_francais_eoi_l11_groupement_textes_romanesques_p02_q1",
            "type": "mcq",
            "prompt": "Selon la leçon, les personnages de roman sont d’abord :",
            "options": [
              "Des personnes filmées par l’auteur",
              "Des êtres de papier, fictifs, sans identité dans la vie réelle",
              "Toujours les membres de la famille du romancier",
              "Des personnages historiques uniquement"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Êtres de papier : la formule de la leçon pour le personnage fictif."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "propriete",
          "stepTitle": "Principal, secondaires, comparses",
          "stepTheme": "Principal, secondaires, comparses",
          "stepBadge": "Principal, secondaires, comparses",
          "paragraphText": "Propriété : la narration distingue trois niveaux de personnages.\n• Le personnage principal\n• Les personnages secondaires\n• Les personnages comparses",
          "exercise": {
            "id": "premiere_a1_francais_eoi_l11_groupement_textes_romanesques_p02_q2",
            "type": "mcq",
            "prompt": "La leçon distingue dans un roman :",
            "options": [
              "Les héros, les dieux et les monstres",
              "Le personnage principal, les personnages secondaires et les personnages comparses",
              "Les auteurs et les lecteurs",
              "Les narrateurs externes seulement"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Trois catégories de personnages structurent la narration."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "propriete",
          "stepTitle": "Orienter l’intrigue par les actions",
          "stepTheme": "Orienter l’intrigue par les actions",
          "stepBadge": "Orienter l’intrigue par les actions",
          "paragraphText": "Propriété : les personnages orientent l’intrigue et lui donnent un sens par leurs actions.\nGrâce aux procédés du portrait, le romancier fait croire que le personnage est une véritable personne.",
          "exercise": {
            "id": "premiere_a1_francais_eoi_l11_groupement_textes_romanesques_p02_q3",
            "type": "mcq",
            "prompt": "Les personnages donnent un sens à l’intrigue par :",
            "options": [
              "Leurs actions",
              "Leur absence du récit",
              "La couverture du livre",
              "Le nombre de chapitres"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Actions des personnages et procédés du portrait : les deux leviers cités par la leçon."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "piege",
          "stepTitle": "Croire tout personnage forcément fictif",
          "stepTheme": "Croire tout personnage forcément fictif",
          "stepBadge": "Croire tout personnage forcément fictif",
          "paragraphText": "Piège : affirmer qu’aucun personnage de roman ne peut être réel.\nLa leçon prévoit deux exceptions : le roman autobiographique, où l’auteur raconte sa propre vie, et le roman historique, qui accueille des personnages réels.",
          "exercise": {
            "id": "premiere_a1_francais_eoi_l11_groupement_textes_romanesques_p02_q4",
            "type": "mcq",
            "prompt": "Dans quel cas le personnage peut-il être réel, selon la leçon ?",
            "options": [
              "Dans un roman de science-fiction",
              "Quand l’auteur raconte sa propre vie, comme dans L’Enfant noir de Camara Laye",
              "Quand le roman est très long",
              "Quand le personnage parle à la troisième personne"
            ],
            "correctAnswerIndex": 1,
            "explanation": "L’autobiographie est l’exception explicitement donnée par la séance."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "exemple",
          "stepTitle": "Ibrahima Bakayoko et Toto Ama Fleury",
          "stepTheme": "Ibrahima Bakayoko et Toto Ama Fleury",
          "stepBadge": "Ibrahima Bakayoko et Toto Ama Fleury",
          "paragraphText": "Exemple : la leçon illustre le personnage fictif par deux noms.\nIbrahima Bakayoko, dans Les Bouts de bois de Dieu de Sembène Ousmane ; Toto Ama Fleury, dans Pour le bonheur des miens de Macaire Etty.",
          "exercise": {
            "id": "premiere_a1_francais_eoi_l11_groupement_textes_romanesques_p02_q5",
            "type": "mcq",
            "prompt": "Ibrahima Bakayoko est un personnage de :",
            "options": [
              "L’Enfant noir de Camara Laye",
              "Soundjata ou l’épopée mandingue de Niane",
              "Les Bouts de bois de Dieu de Sembène Ousmane",
              "Pour le bonheur des miens de Macaire Etty"
            ],
            "correctAnswerIndex": 2,
            "explanation": "C’est le premier exemple de personnage donné par la leçon."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier les personnages de roman",
          "stepTheme": "Retenir : relier les personnages de roman",
          "stepBadge": "Retenir : relier les personnages de roman",
          "paragraphText": "Un personnage de roman est d'abord un être de papier.\nAvant de continuer, vérifie que tu sais relier chaque élément à ce qui lui correspond, de tête.",
          "exercise": {
            "id": "premiere_a1_francais_eoi_l11_groupement_textes_romanesques_p02_relier",
            "type": "match",
            "prompt": "Le personnage dans un roman : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "Personnage romanesque",
                "right": "Être de papier, fictif"
              },
              {
                "left": "Comparses",
                "right": "Personnages les moins importants"
              },
              {
                "left": "Ibrahima Bakayoko",
                "right": "Les Bouts de bois de Dieu"
              },
              {
                "left": "Toto Ama Fleury",
                "right": "Pour le bonheur des miens"
              }
            ],
            "explanation": "Le personnage est un être de papier, né de l'imagination du romancier ; il oriente l'intrigue par ses actions. On distingue personnage principal, personnages secondaires et comparses. Exemples : Ibrahima Bakayoko (Sembène Ousmane), Toto Ama Fleury (Macaire Etty). Exceptions : autobiographie et roman historique."
          }
        }
      ],
      "exercises": [
        {
          "id": "premiere_a1_francais_eoi_l11_groupement_textes_romanesques_p02_q1",
          "type": "mcq",
          "prompt": "Selon la leçon, les personnages de roman sont d’abord :",
          "options": [
            "Des personnes filmées par l’auteur",
            "Des êtres de papier, fictifs, sans identité dans la vie réelle",
            "Toujours les membres de la famille du romancier",
            "Des personnages historiques uniquement"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Êtres de papier : la formule de la leçon pour le personnage fictif."
        },
        {
          "id": "premiere_a1_francais_eoi_l11_groupement_textes_romanesques_p02_q2",
          "type": "mcq",
          "prompt": "La leçon distingue dans un roman :",
          "options": [
            "Les héros, les dieux et les monstres",
            "Le personnage principal, les personnages secondaires et les personnages comparses",
            "Les auteurs et les lecteurs",
            "Les narrateurs externes seulement"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Trois catégories de personnages structurent la narration."
        },
        {
          "id": "premiere_a1_francais_eoi_l11_groupement_textes_romanesques_p02_q3",
          "type": "mcq",
          "prompt": "Les personnages donnent un sens à l’intrigue par :",
          "options": [
            "Leurs actions",
            "Leur absence du récit",
            "La couverture du livre",
            "Le nombre de chapitres"
          ],
          "correctAnswerIndex": 0,
          "explanation": "Actions des personnages et procédés du portrait : les deux leviers cités par la leçon."
        },
        {
          "id": "premiere_a1_francais_eoi_l11_groupement_textes_romanesques_p02_q4",
          "type": "mcq",
          "prompt": "Dans quel cas le personnage peut-il être réel, selon la leçon ?",
          "options": [
            "Dans un roman de science-fiction",
            "Quand l’auteur raconte sa propre vie, comme dans L’Enfant noir de Camara Laye",
            "Quand le roman est très long",
            "Quand le personnage parle à la troisième personne"
          ],
          "correctAnswerIndex": 1,
          "explanation": "L’autobiographie est l’exception explicitement donnée par la séance."
        },
        {
          "id": "premiere_a1_francais_eoi_l11_groupement_textes_romanesques_p02_q5",
          "type": "mcq",
          "prompt": "Ibrahima Bakayoko est un personnage de :",
          "options": [
            "L’Enfant noir de Camara Laye",
            "Soundjata ou l’épopée mandingue de Niane",
            "Les Bouts de bois de Dieu de Sembène Ousmane",
            "Pour le bonheur des miens de Macaire Etty"
          ],
          "correctAnswerIndex": 2,
          "explanation": "C’est le premier exemple de personnage donné par la leçon."
        },
        {
          "id": "premiere_a1_francais_eoi_l11_groupement_textes_romanesques_p02_relier",
          "type": "match",
          "prompt": "Le personnage dans un roman : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "Personnage romanesque",
              "right": "Être de papier, fictif"
            },
            {
              "left": "Comparses",
              "right": "Personnages les moins importants"
            },
            {
              "left": "Ibrahima Bakayoko",
              "right": "Les Bouts de bois de Dieu"
            },
            {
              "left": "Toto Ama Fleury",
              "right": "Pour le bonheur des miens"
            }
          ],
          "explanation": "Le personnage est un être de papier, né de l'imagination du romancier ; il oriente l'intrigue par ses actions. On distingue personnage principal, personnages secondaires et comparses. Exemples : Ibrahima Bakayoko (Sembène Ousmane), Toto Ama Fleury (Macaire Etty). Exceptions : autobiographie et roman historique."
        }
      ]
    },
    {
      "id": "premiere_a1_francais_eoi_l11_groupement_textes_romanesques_p03",
      "order": 3,
      "title": "L’espace et le temps dans un roman",
      "summary": "Un espace fictif ou réel qui donne l’illusion du réel, et un temps malléable ancré par des indicateurs temporels.",
      "conceptExplanation": "L’espace romanesque est l’univers imaginaire, fictif où évoluent les personnages. Le romancier peut décrire ces espaces fictifs pour ancrer le récit dans le réel et donner l’illusion du réel. Exemple : Gbagbokaha dans Pour le bonheur des miens de Macaire Etty. Certains romans évoquent des espaces réels, comme Thiès dans Les Bouts de bois de Dieu de Sembène Ousmane.\nLe temps romanesque est malléable, réversible, raccourci. Mais les indicateurs temporels permettent d’ancrer le récit dans le réel. Exemple : la grève des cheminots a duré un mois dans le roman Les Bouts de bois de Dieu, au lieu de trois mois.\nExemple : dans un texte de Tierno Monénembo où Samba marche longuement, les indices qui rendent réels les faits fictifs sont les indicateurs spatio-temporels : « avant le chant du coq », « vers l’est », « des monts », « des pentes », « sept jours », « sept nuits », « sous le soleil », « dans la bourrasque ».",
      "keyRule": "Espace fictif décrit pour l’illusion du réel ; temps malléable mais ancré par les indicateurs temporels.",
      "formulas": [],
      "workedExample": {
        "title": "Les indices de réel chez Monénembo",
        "statement": "Dans un texte de Tierno Monénembo, Samba marche « avant le chant du coq », « vers l’est », pendant « sept jours » et « sept nuits », « sous le soleil » et « dans la bourrasque ». Quels indices rendent réels ces faits fictifs ?",
        "methodSteps": [
          "Relever les marques de lieu : vers l’est, des monts, des pentes, des fleuves.",
          "Relever les marques de temps : avant le chant du coq, sept jours, sept nuits, sous le soleil, dans la bourrasque.",
          "Conclusion : ce sont les indicateurs spatio-temporels qui rendent réels les faits fictifs."
        ],
        "conclusion": "Espace et temps précis donnent au récit fictif l’illusion du réel."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "definition",
          "stepTitle": "L’espace romanesque",
          "stepTheme": "L’espace romanesque",
          "stepBadge": "L’espace romanesque",
          "paragraphText": "• Espace romanesque : univers imaginaire, fictif où évoluent les personnages.\nLe romancier le décrit pour ancrer le récit dans le réel et donner l’illusion du réel.",
          "exercise": {
            "id": "premiere_a1_francais_eoi_l11_groupement_textes_romanesques_p03_q1",
            "type": "mcq",
            "prompt": "L’espace romanesque est défini comme :",
            "options": [
              "La salle où le lecteur lit",
              "L’univers imaginaire et fictif où évoluent les personnages",
              "Uniquement des lieux réels photographiés",
              "Le bureau du romancier"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Univers fictif des personnages : définition de la séance."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "propriete",
          "stepTitle": "Des espaces aussi réels",
          "stepTheme": "Des espaces aussi réels",
          "stepBadge": "Des espaces aussi réels",
          "paragraphText": "Propriété : certains romans évoquent des espaces réels.\nExemple de la leçon : Thiès, dans Les Bouts de bois de Dieu de Sembène Ousmane, alors que Gbagbokaha, chez Macaire Etty, illustre l’espace fictif décrit.",
          "exercise": {
            "id": "premiere_a1_francais_eoi_l11_groupement_textes_romanesques_p03_q2",
            "type": "mcq",
            "prompt": "Thiès, dans Les Bouts de bois de Dieu, illustre selon la leçon :",
            "options": [
              "Un espace fictif inventé de toutes pièces",
              "Un espace réel évoqué par un roman",
              "Un indicateur temporel",
              "Un mode de narration"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Thiès est l’exemple d’espace réel ; Gbagbokaha est l’exemple d’espace fictif."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "definition",
          "stepTitle": "Un temps malléable",
          "stepTheme": "Un temps malléable",
          "stepBadge": "Un temps malléable",
          "paragraphText": "• Temps romanesque : temps malléable, réversible, raccourci.\nLe romancier peut donc compresser ou dilater la durée des faits qu’il raconte.",
          "exercise": {
            "id": "premiere_a1_francais_eoi_l11_groupement_textes_romanesques_p03_q3",
            "type": "mcq",
            "prompt": "Comment caractérise-t-on le temps romanesque, que le romancier peut compresser ou dilater ?",
            "options": [
              "Fixe et mesuré au chronomètre",
              "Malléable, réversible, raccourci",
              "Toujours égal au temps de lecture",
              "Inexistant dans le roman"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Malléable, réversible, raccourci : les trois adjectifs de la leçon."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "piege",
          "stepTitle": "Confondre durée romanesque et durée réelle",
          "stepTheme": "Confondre durée romanesque et durée réelle",
          "stepBadge": "Confondre durée romanesque et durée réelle",
          "paragraphText": "Piège : prendre la durée racontée pour la durée historique exacte.\nExemple : la grève des cheminots dure un mois dans Les Bouts de bois de Dieu, au lieu de trois mois dans la réalité.",
          "exercise": {
            "id": "premiere_a1_francais_eoi_l11_groupement_textes_romanesques_p03_q4",
            "type": "mcq",
            "prompt": "L’exemple de la grève montre que le roman peut :",
            "options": [
              "Allonger toujours les durées réelles",
              "Raccourcir la durée : un mois dans le roman au lieu de trois mois",
              "Supprimer tout indicateur temporel",
              "Dater chaque journée exactement"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Le temps romanesque raccourcit ici la durée réelle de la grève."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "exemple",
          "stepTitle": "Les indicateurs spatio-temporels",
          "stepTheme": "Les indicateurs spatio-temporels",
          "stepBadge": "Les indicateurs spatio-temporels",
          "paragraphText": "Exemple : chez Tierno Monénembo, on relève « avant le chant du coq », « vers l’est », « sept jours », « sept nuits ».\nCes indicateurs temporels et spatiaux permettent d’ancrer le récit dans le réel, malgré la malléabilité du temps romanesque.",
          "exercise": {
            "id": "premiere_a1_francais_eoi_l11_groupement_textes_romanesques_p03_q5",
            "type": "mcq",
            "prompt": "Dans un texte de Tierno Monénembo, Samba marche « avant le chant du coq », « vers l’est », pendant « sept jours » et « sept nuits ». Ces indicateurs temporels servent à :",
            "options": [
              "Supprimer l’illusion du réel",
              "Ancrer le récit dans le réel",
              "Remplacer les personnages",
              "Indiquer les chapitres"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Des repères précis de moment, de durée et de lieu donnent au lecteur l’impression que les faits ont vraiment eu lieu : ils ancrent le récit dans le réel."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier l'espace et le temps romanesques",
          "stepTheme": "Retenir : relier l'espace et le temps romanesques",
          "stepBadge": "Retenir : relier l'espace et le temps romanesques",
          "paragraphText": "Le romancier peut allonger ou raccourcir le temps.\nAvant de continuer, vérifie que tu sais relier chaque élément à ce qui lui correspond, de tête.",
          "exercise": {
            "id": "premiere_a1_francais_eoi_l11_groupement_textes_romanesques_p03_relier",
            "type": "match",
            "prompt": "L'espace et le temps dans un roman : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "Espace romanesque",
                "right": "Univers fictif des personnages"
              },
              {
                "left": "Thiès",
                "right": "Espace réel des Bouts de bois de Dieu"
              },
              {
                "left": "Temps romanesque",
                "right": "Malléable : compressé ou dilaté"
              },
              {
                "left": "« avant le chant du coq »",
                "right": "Indicateur temporel"
              }
            ],
            "explanation": "L'espace romanesque est un univers fictif décrit pour créer l'illusion du réel, parfois un lieu réel comme Thiès. Le temps est malléable : le romancier compresse ou dilate la durée. Des indicateurs comme « avant le chant du coq » ou « vers l'est » ancrent le récit."
          }
        }
      ],
      "exercises": [
        {
          "id": "premiere_a1_francais_eoi_l11_groupement_textes_romanesques_p03_q1",
          "type": "mcq",
          "prompt": "L’espace romanesque est défini comme :",
          "options": [
            "La salle où le lecteur lit",
            "L’univers imaginaire et fictif où évoluent les personnages",
            "Uniquement des lieux réels photographiés",
            "Le bureau du romancier"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Univers fictif des personnages : définition de la séance."
        },
        {
          "id": "premiere_a1_francais_eoi_l11_groupement_textes_romanesques_p03_q2",
          "type": "mcq",
          "prompt": "Thiès, dans Les Bouts de bois de Dieu, illustre selon la leçon :",
          "options": [
            "Un espace fictif inventé de toutes pièces",
            "Un espace réel évoqué par un roman",
            "Un indicateur temporel",
            "Un mode de narration"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Thiès est l’exemple d’espace réel ; Gbagbokaha est l’exemple d’espace fictif."
        },
        {
          "id": "premiere_a1_francais_eoi_l11_groupement_textes_romanesques_p03_q3",
          "type": "mcq",
          "prompt": "Comment caractérise-t-on le temps romanesque, que le romancier peut compresser ou dilater ?",
          "options": [
            "Fixe et mesuré au chronomètre",
            "Malléable, réversible, raccourci",
            "Toujours égal au temps de lecture",
            "Inexistant dans le roman"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Malléable, réversible, raccourci : les trois adjectifs de la leçon."
        },
        {
          "id": "premiere_a1_francais_eoi_l11_groupement_textes_romanesques_p03_q4",
          "type": "mcq",
          "prompt": "L’exemple de la grève montre que le roman peut :",
          "options": [
            "Allonger toujours les durées réelles",
            "Raccourcir la durée : un mois dans le roman au lieu de trois mois",
            "Supprimer tout indicateur temporel",
            "Dater chaque journée exactement"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Le temps romanesque raccourcit ici la durée réelle de la grève."
        },
        {
          "id": "premiere_a1_francais_eoi_l11_groupement_textes_romanesques_p03_q5",
          "type": "mcq",
          "prompt": "Dans un texte de Tierno Monénembo, Samba marche « avant le chant du coq », « vers l’est », pendant « sept jours » et « sept nuits ». Ces indicateurs temporels servent à :",
          "options": [
            "Supprimer l’illusion du réel",
            "Ancrer le récit dans le réel",
            "Remplacer les personnages",
            "Indiquer les chapitres"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Des repères précis de moment, de durée et de lieu donnent au lecteur l’impression que les faits ont vraiment eu lieu : ils ancrent le récit dans le réel."
        },
        {
          "id": "premiere_a1_francais_eoi_l11_groupement_textes_romanesques_p03_relier",
          "type": "match",
          "prompt": "L'espace et le temps dans un roman : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "Espace romanesque",
              "right": "Univers fictif des personnages"
            },
            {
              "left": "Thiès",
              "right": "Espace réel des Bouts de bois de Dieu"
            },
            {
              "left": "Temps romanesque",
              "right": "Malléable : compressé ou dilaté"
            },
            {
              "left": "« avant le chant du coq »",
              "right": "Indicateur temporel"
            }
          ],
          "explanation": "L'espace romanesque est un univers fictif décrit pour créer l'illusion du réel, parfois un lieu réel comme Thiès. Le temps est malléable : le romancier compresse ou dilate la durée. Des indicateurs comme « avant le chant du coq » ou « vers l'est » ancrent le récit."
        }
      ]
    },
    {
      "id": "premiere_a1_francais_eoi_l11_groupement_textes_romanesques_p04",
      "order": 4,
      "title": "Les modes de narration et la focalisation",
      "summary": "Distinguer narrateur et auteur, puis reconnaître les focalisations zéro, interne et externe.",
      "conceptExplanation": "Les modes de narration sont la manière dont les faits sont racontés, c’est-à-dire la position que prend le narrateur pour raconter son histoire. Le narrateur est un être fictif qui se différencie de l’auteur, personne réelle qui a écrit le livre. Pour analyser la position du narrateur, on se sert de la focalisation. Le narrateur peut adopter trois positions dans le récit.\nSi le narrateur sait tout et voit tout de l’action, et que sa position est supérieure à celle de ses personnages, la focalisation est dite zéro. Si le narrateur a la même vision, les mêmes sensations et les mêmes sentiments que son personnage, sa position est égale à celle de son personnage : on parle de focalisation interne. Si le narrateur est extérieur à l’action, en position de témoin neutre, on parle de focalisation externe.\nExemple : dans un texte de Tierno Monénembo, le narrateur suit la marche de Samba et connaît ses pensées : il a une position de focalisation zéro, de supériorité par rapport à son personnage, car il voit tout et sait tout du parcours et des pensées de Samba.",
      "keyRule": "Focalisation zéro : le narrateur sait tout ; interne : il voit comme le personnage ; externe : il reste témoin neutre.",
      "formulas": [],
      "workedExample": {
        "title": "La focalisation du texte de Monénembo",
        "statement": "Dans un texte de Tierno Monénembo, le narrateur décrit la marche de Samba et connaît ses pensées sereines de jeune circoncis. Quelle est la position du narrateur ?",
        "methodSteps": [
          "Le narrateur voit tout du parcours : monts, pentes, fleuves, sept jours et sept nuits.",
          "Il sait aussi tout de l’intérieur du personnage : ses pensées et sa confiance.",
          "Position supérieure à celle du personnage : focalisation zéro."
        ],
        "conclusion": "Savoir tout de l’action et des pensées définit la focalisation zéro."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "definition",
          "stepTitle": "Narrateur et auteur",
          "stepTheme": "Narrateur et auteur",
          "stepBadge": "Narrateur et auteur",
          "paragraphText": "• Narrateur : être fictif qui raconte l’histoire.\nIl se différencie de l’auteur, personne réelle qui a écrit le livre.",
          "exercise": {
            "id": "premiere_a1_francais_eoi_l11_groupement_textes_romanesques_p04_q1",
            "type": "mcq",
            "prompt": "Le narrateur se distingue de l’auteur car :",
            "options": [
              "L’auteur est fictif et le narrateur réel",
              "Le narrateur est un être fictif, l’auteur est la personne réelle qui a écrit le livre",
              "Ils portent toujours le même nom",
              "Le narrateur écrit à la place de l’auteur"
            ],
            "correctAnswerIndex": 1,
            "explanation": "C’est la distinction posée par la séance avant l’étude de la focalisation."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "definition",
          "stepTitle": "La focalisation zéro",
          "stepTheme": "La focalisation zéro",
          "stepBadge": "La focalisation zéro",
          "paragraphText": "• Focalisation zéro : le narrateur sait tout et voit tout de l’action.\nSa position est supérieure à celle de ses personnages.",
          "exercise": {
            "id": "premiere_a1_francais_eoi_l11_groupement_textes_romanesques_p04_q2",
            "type": "mcq",
            "prompt": "La focalisation est dite zéro quand le narrateur :",
            "options": [
              "Ne sait rien de l’action",
              "Voit uniquement ce qu’un témoin voit",
              "Sait tout et voit tout, en position supérieure à ses personnages",
              "Est un personnage secondaire"
            ],
            "correctAnswerIndex": 2,
            "explanation": "Supériorité et omniscience du narrateur : critères de la focalisation zéro."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "definition",
          "stepTitle": "Focalisation interne et externe",
          "stepTheme": "Focalisation interne et externe",
          "stepBadge": "Focalisation interne et externe",
          "paragraphText": "• Focalisation interne : le narrateur a la même vision, les mêmes sensations et les mêmes sentiments que son personnage ; sa position est égale.\n• Focalisation externe : le narrateur est extérieur à l’action, en position de témoin neutre.",
          "exercise": {
            "id": "premiere_a1_francais_eoi_l11_groupement_textes_romanesques_p04_q3",
            "type": "mcq",
            "prompt": "Dans la focalisation interne, la position du narrateur est :",
            "options": [
              "Supérieure à celle du personnage",
              "Égale à celle de son personnage, dont il partage vision et sentiments",
              "Extérieure, en témoin neutre",
              "Celle de l’auteur réel"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Égalité de vision et de sentiments avec le personnage : focalisation interne."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "piege",
          "stepTitle": "Confondre externe et zéro",
          "stepTheme": "Confondre externe et zéro",
          "stepBadge": "Confondre externe et zéro",
          "paragraphText": "Piège : appeler zéro toute narration à la troisième personne.\nCe qui décide, c’est le savoir du narrateur : tout savoir relève du zéro ; rester témoin neutre, sans entrer dans les pensées, relève de l’externe.",
          "exercise": {
            "id": "premiere_a1_francais_eoi_l11_groupement_textes_romanesques_p04_q4",
            "type": "mcq",
            "prompt": "Un narrateur extérieur à l’action, en témoin neutre, relève de la focalisation :",
            "options": [
              "Zéro",
              "Interne",
              "Externe",
              "Autobiographique"
            ],
            "correctAnswerIndex": 2,
            "explanation": "Témoin neutre et extérieur : c’est la définition de la focalisation externe."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "exemple",
          "stepTitle": "Le parcours de Samba",
          "stepTheme": "Le parcours de Samba",
          "stepBadge": "Le parcours de Samba",
          "paragraphText": "Exemple : chez Tierno Monénembo, le narrateur suit Samba partout et connaît ses pensées sereines liées à sa circoncision.\nIl sait tout de son personnage : c’est une focalisation zéro, position de supériorité du narrateur.",
          "exercise": {
            "id": "premiere_a1_francais_eoi_l11_groupement_textes_romanesques_p04_q5",
            "type": "mcq",
            "prompt": "Dans le texte de Monénembo, le narrateur connaît les pensées de Samba, ce qui prouve :",
            "options": [
              "Une focalisation externe de témoin neutre",
              "Une focalisation zéro : il voit tout et sait tout de son personnage",
              "Une focalisation interne limitée aux sensations",
              "L’absence de narrateur"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Connaître les pensées du personnage dépasse le rôle de témoin neutre : le narrateur sait tout, c’est la focalisation zéro."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier narrateur et focalisation dans le roman",
          "stepTheme": "Retenir : relier narrateur et focalisation dans le roman",
          "stepBadge": "Retenir : relier narrateur et focalisation dans le roman",
          "paragraphText": "Le narrateur n'est pas l'auteur.\nAvant de continuer, vérifie que tu sais relier chaque élément à ce qui lui correspond, de tête.",
          "exercise": {
            "id": "premiere_a1_francais_eoi_l11_groupement_textes_romanesques_p04_relier",
            "type": "match",
            "prompt": "Les modes de narration dans un roman : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "Narrateur",
                "right": "Être fictif qui raconte"
              },
              {
                "left": "Auteur",
                "right": "Personne réelle qui écrit"
              },
              {
                "left": "Focalisation zéro",
                "right": "Le narrateur sait et voit tout"
              },
              {
                "left": "Focalisation interne",
                "right": "Mêmes sensations que le personnage"
              }
            ],
            "explanation": "Le narrateur est un être fictif ; l'auteur, une personne réelle. En focalisation zéro, le narrateur sait tout ; en interne, il partage la vision et les sentiments d'un personnage ; en externe, il reste un témoin neutre. Ce qui compte, c'est ce que sait le narrateur, pas la personne grammaticale."
          }
        }
      ],
      "exercises": [
        {
          "id": "premiere_a1_francais_eoi_l11_groupement_textes_romanesques_p04_q1",
          "type": "mcq",
          "prompt": "Le narrateur se distingue de l’auteur car :",
          "options": [
            "L’auteur est fictif et le narrateur réel",
            "Le narrateur est un être fictif, l’auteur est la personne réelle qui a écrit le livre",
            "Ils portent toujours le même nom",
            "Le narrateur écrit à la place de l’auteur"
          ],
          "correctAnswerIndex": 1,
          "explanation": "C’est la distinction posée par la séance avant l’étude de la focalisation."
        },
        {
          "id": "premiere_a1_francais_eoi_l11_groupement_textes_romanesques_p04_q2",
          "type": "mcq",
          "prompt": "La focalisation est dite zéro quand le narrateur :",
          "options": [
            "Ne sait rien de l’action",
            "Voit uniquement ce qu’un témoin voit",
            "Sait tout et voit tout, en position supérieure à ses personnages",
            "Est un personnage secondaire"
          ],
          "correctAnswerIndex": 2,
          "explanation": "Supériorité et omniscience du narrateur : critères de la focalisation zéro."
        },
        {
          "id": "premiere_a1_francais_eoi_l11_groupement_textes_romanesques_p04_q3",
          "type": "mcq",
          "prompt": "Dans la focalisation interne, la position du narrateur est :",
          "options": [
            "Supérieure à celle du personnage",
            "Égale à celle de son personnage, dont il partage vision et sentiments",
            "Extérieure, en témoin neutre",
            "Celle de l’auteur réel"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Égalité de vision et de sentiments avec le personnage : focalisation interne."
        },
        {
          "id": "premiere_a1_francais_eoi_l11_groupement_textes_romanesques_p04_q4",
          "type": "mcq",
          "prompt": "Un narrateur extérieur à l’action, en témoin neutre, relève de la focalisation :",
          "options": [
            "Zéro",
            "Interne",
            "Externe",
            "Autobiographique"
          ],
          "correctAnswerIndex": 2,
          "explanation": "Témoin neutre et extérieur : c’est la définition de la focalisation externe."
        },
        {
          "id": "premiere_a1_francais_eoi_l11_groupement_textes_romanesques_p04_q5",
          "type": "mcq",
          "prompt": "Dans le texte de Monénembo, le narrateur connaît les pensées de Samba, ce qui prouve :",
          "options": [
            "Une focalisation externe de témoin neutre",
            "Une focalisation zéro : il voit tout et sait tout de son personnage",
            "Une focalisation interne limitée aux sensations",
            "L’absence de narrateur"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Connaître les pensées du personnage dépasse le rôle de témoin neutre : le narrateur sait tout, c’est la focalisation zéro."
        },
        {
          "id": "premiere_a1_francais_eoi_l11_groupement_textes_romanesques_p04_relier",
          "type": "match",
          "prompt": "Les modes de narration dans un roman : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "Narrateur",
              "right": "Être fictif qui raconte"
            },
            {
              "left": "Auteur",
              "right": "Personne réelle qui écrit"
            },
            {
              "left": "Focalisation zéro",
              "right": "Le narrateur sait et voit tout"
            },
            {
              "left": "Focalisation interne",
              "right": "Mêmes sensations que le personnage"
            }
          ],
          "explanation": "Le narrateur est un être fictif ; l'auteur, une personne réelle. En focalisation zéro, le narrateur sait tout ; en interne, il partage la vision et les sentiments d'un personnage ; en externe, il reste un témoin neutre. Ce qui compte, c'est ce que sait le narrateur, pas la personne grammaticale."
        }
      ]
    },
    {
      "id": "premiere_a1_francais_eoi_l11_groupement_textes_romanesques_p05",
      "order": 5,
      "title": "Le roman historique et le roman autobiographique",
      "summary": "Deux sous-genres : emprunter son sujet au passé historique, ou retracer la vie de l’auteur ou d’une personne réelle.",
      "conceptExplanation": "Dans la deuxième moitié du XVIIe siècle, on voit apparaître un nouveau type de roman d’un style réaliste : le roman historique. Ces romans empruntent leur sujet au passé historique. Exemple : La Princesse de Clèves de Madame de Lafayette. Le roman historique africain ressuscite les exploits des hommes du passé, le passé glorieux d’un peuple à travers ses héros. Exemples : Soundjata Kéita ou l’épopée mandingue de Djibril Tamsir Niane ; Le Crépuscule des temps anciens de Nazi Boni.\nLe roman autobiographique retrace la vie individuelle de l’auteur ou d’une personne réelle. Exemple : L’Enfant noir de Camara Laye. Il peut aussi relever de la fiction, à travers un personnage fictif qui raconte sa vie individuelle à la première personne. Exemples : L’Étranger d’Albert Camus ; Pour le bonheur des miens de Macaire Etty.\nExemple : un extrait de Oui mon Commandant ! d’Amadou Hampâté Bâ (« Je ne devais jamais rencontrer Wangrin… nous retournâmes ensemble à Ouagadougou. ») relève du roman autobiographique, caractérisé par une narration à la première personne marquée par les pronoms « je » et « nous ».",
      "keyRule": "Historique égale sujet emprunté au passé ; autobiographique égale vie de l’auteur retracée, souvent à la première personne.",
      "formulas": [],
      "workedExample": {
        "title": "Reconnaître l’autobiographique chez Hampâté Bâ",
        "statement": "Extrait de Oui mon Commandant ! d’Amadou Hampâté Bâ : « Je ne devais jamais rencontrer Wangrin… nous retournâmes ensemble à Ouagadougou. » À quel sous-genre romanesque rattacher ce texte, et grâce à quel indice ?",
        "methodSteps": [
          "Le narrateur parle de sa propre vie et de son séjour en Haute-Volta.",
          "La narration est à la première personne : pronoms « je » et « nous ».",
          "Conclusion : extrait d’un roman autobiographique."
        ],
        "conclusion": "Vie de l’auteur racontée à la première personne : signature du roman autobiographique."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "definition",
          "stepTitle": "Le roman historique",
          "stepTheme": "Le roman historique",
          "stepBadge": "Le roman historique",
          "paragraphText": "• Roman historique : type de roman, apparu dans la deuxième moitié du XVIIe siècle, qui emprunte son sujet au passé historique.\nSon style est réaliste, selon la séance.",
          "exercise": {
            "id": "premiere_a1_francais_eoi_l11_groupement_textes_romanesques_p05_q1",
            "type": "mcq",
            "prompt": "Le roman historique se définit par :",
            "options": [
              "Un sujet emprunté au passé historique",
              "Une intrigue située dans le futur",
              "L’absence totale de personnages",
              "Un récit à la première personne obligatoire"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Sujet pris au passé historique : c’est le critère du sous-genre."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "propriete",
          "stepTitle": "Le passé glorieux d’un peuple",
          "stepTheme": "Le passé glorieux d’un peuple",
          "stepBadge": "Le passé glorieux d’un peuple",
          "paragraphText": "Propriété : le roman historique africain ressuscite les exploits des hommes du passé.\nIl fait revivre le passé glorieux d’un peuple à travers ses héros.",
          "exercise": {
            "id": "premiere_a1_francais_eoi_l11_groupement_textes_romanesques_p05_q2",
            "type": "mcq",
            "prompt": "Le roman historique africain a pour trait, selon la séance, de :",
            "options": [
              "Raconter la vie quotidienne de l’auteur enfant",
              "Ressusciter les exploits des hommes du passé et le passé glorieux d’un peuple",
              "Supprimer tous les héros",
              "Se situer dans les années 1950 en Occident"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Exploits passés et héros d’un peuple : la marque du roman historique africain donnée par la leçon."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "exemple",
          "stepTitle": "La Princesse de Clèves et Soundjata",
          "stepTheme": "La Princesse de Clèves et Soundjata",
          "stepBadge": "La Princesse de Clèves et Soundjata",
          "paragraphText": "Exemples de romans historiques cités : La Princesse de Clèves de Madame de Lafayette.\nPour l’Afrique : Soundjata Kéita ou l’épopée mandingue de Djibril Tamsir Niane, et Le Crépuscule des temps anciens de Nazi Boni.",
          "exercise": {
            "id": "premiere_a1_francais_eoi_l11_groupement_textes_romanesques_p05_q3",
            "type": "mcq",
            "prompt": "La Princesse de Clèves de Madame de Lafayette est citée comme exemple de :",
            "options": [
              "Nouveau roman",
              "Roman d’analyse des mœurs",
              "Roman historique",
              "Roman autobiographique"
            ],
            "correctAnswerIndex": 2,
            "explanation": "La Princesse de Clèves est l’exemple occidental de roman historique ; Soundjata et Le Crépuscule des temps anciens en sont des exemples africains."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "definition",
          "stepTitle": "Le roman autobiographique",
          "stepTheme": "Le roman autobiographique",
          "stepBadge": "Le roman autobiographique",
          "paragraphText": "• Roman autobiographique : roman qui retrace la vie individuelle de l’auteur ou d’une personne réelle.\nExemple de référence de la leçon : L’Enfant noir de Camara Laye.",
          "exercise": {
            "id": "premiere_a1_francais_eoi_l11_groupement_textes_romanesques_p05_q4",
            "type": "mcq",
            "prompt": "Le roman autobiographique retrace :",
            "options": [
              "La vie d’un peuple entier sans personnages",
              "La vie individuelle de l’auteur ou d’une personne réelle",
              "Uniquement des batailles historiques",
              "La vie d’un personnage anonyme sans nom"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Vie individuelle de l’auteur ou d’une personne réelle : définition de la séance."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "piege",
          "stepTitle": "Autobiographie et fiction à la première personne",
          "stepTheme": "Autobiographie et fiction à la première personne",
          "stepBadge": "Autobiographie et fiction à la première personne",
          "paragraphText": "Piège : croire que toute narration en « je » est une autobiographie réelle.\nLa leçon précise que le roman autobiographique peut relever de la fiction, à travers un personnage fictif qui raconte sa vie à la première personne, comme dans les exemples cités, L’Étranger d’Albert Camus et Pour le bonheur des miens de Macaire Etty.",
          "exercise": {
            "id": "premiere_a1_francais_eoi_l11_groupement_textes_romanesques_p05_q5",
            "type": "mcq",
            "prompt": "Selon la leçon, le roman autobiographique peut aussi relever de la fiction quand :",
            "options": [
              "L’auteur raconte la vie d’un roi du passé",
              "Un personnage fictif raconte sa vie individuelle à la première personne",
              "Le narrateur est un témoin neutre",
              "Le roman n’a aucun personnage"
            ],
            "correctAnswerIndex": 1,
            "explanation": "La première personne fictive est le cas prévu par la séance pour ce sous-genre."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier roman historique et autobiographique",
          "stepTheme": "Retenir : relier roman historique et autobiographique",
          "stepBadge": "Retenir : relier roman historique et autobiographique",
          "paragraphText": "Un « je » ne suffit pas à faire une autobiographie.\nAvant de continuer, vérifie que tu sais relier chaque élément à ce qui lui correspond, de tête.",
          "exercise": {
            "id": "premiere_a1_francais_eoi_l11_groupement_textes_romanesques_p05_relier",
            "type": "match",
            "prompt": "Le roman historique et le roman autobiographique : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "Roman historique",
                "right": "Sujet emprunté au passé"
              },
              {
                "left": "Roman autobiographique",
                "right": "Retrace la vie de l'auteur"
              },
              {
                "left": "Soundjata ou l'épopée mandingue",
                "right": "Djibril Tamsir Niane"
              },
              {
                "left": "L'Enfant noir",
                "right": "Camara Laye"
              }
            ],
            "explanation": "Le roman historique emprunte son sujet au passé : La Princesse de Clèves, Soundjata ou l'épopée mandingue de Djibril Tamsir Niane. Le roman autobiographique retrace la vie de l'auteur, souvent à la première personne, comme L'Enfant noir de Camara Laye."
          }
        }
      ],
      "exercises": [
        {
          "id": "premiere_a1_francais_eoi_l11_groupement_textes_romanesques_p05_q1",
          "type": "mcq",
          "prompt": "Le roman historique se définit par :",
          "options": [
            "Un sujet emprunté au passé historique",
            "Une intrigue située dans le futur",
            "L’absence totale de personnages",
            "Un récit à la première personne obligatoire"
          ],
          "correctAnswerIndex": 0,
          "explanation": "Sujet pris au passé historique : c’est le critère du sous-genre."
        },
        {
          "id": "premiere_a1_francais_eoi_l11_groupement_textes_romanesques_p05_q2",
          "type": "mcq",
          "prompt": "Le roman historique africain a pour trait, selon la séance, de :",
          "options": [
            "Raconter la vie quotidienne de l’auteur enfant",
            "Ressusciter les exploits des hommes du passé et le passé glorieux d’un peuple",
            "Supprimer tous les héros",
            "Se situer dans les années 1950 en Occident"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Exploits passés et héros d’un peuple : la marque du roman historique africain donnée par la leçon."
        },
        {
          "id": "premiere_a1_francais_eoi_l11_groupement_textes_romanesques_p05_q3",
          "type": "mcq",
          "prompt": "La Princesse de Clèves de Madame de Lafayette est citée comme exemple de :",
          "options": [
            "Nouveau roman",
            "Roman d’analyse des mœurs",
            "Roman historique",
            "Roman autobiographique"
          ],
          "correctAnswerIndex": 2,
          "explanation": "La Princesse de Clèves est l’exemple occidental de roman historique ; Soundjata et Le Crépuscule des temps anciens en sont des exemples africains."
        },
        {
          "id": "premiere_a1_francais_eoi_l11_groupement_textes_romanesques_p05_q4",
          "type": "mcq",
          "prompt": "Le roman autobiographique retrace :",
          "options": [
            "La vie d’un peuple entier sans personnages",
            "La vie individuelle de l’auteur ou d’une personne réelle",
            "Uniquement des batailles historiques",
            "La vie d’un personnage anonyme sans nom"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Vie individuelle de l’auteur ou d’une personne réelle : définition de la séance."
        },
        {
          "id": "premiere_a1_francais_eoi_l11_groupement_textes_romanesques_p05_q5",
          "type": "mcq",
          "prompt": "Selon la leçon, le roman autobiographique peut aussi relever de la fiction quand :",
          "options": [
            "L’auteur raconte la vie d’un roi du passé",
            "Un personnage fictif raconte sa vie individuelle à la première personne",
            "Le narrateur est un témoin neutre",
            "Le roman n’a aucun personnage"
          ],
          "correctAnswerIndex": 1,
          "explanation": "La première personne fictive est le cas prévu par la séance pour ce sous-genre."
        },
        {
          "id": "premiere_a1_francais_eoi_l11_groupement_textes_romanesques_p05_relier",
          "type": "match",
          "prompt": "Le roman historique et le roman autobiographique : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "Roman historique",
              "right": "Sujet emprunté au passé"
            },
            {
              "left": "Roman autobiographique",
              "right": "Retrace la vie de l'auteur"
            },
            {
              "left": "Soundjata ou l'épopée mandingue",
              "right": "Djibril Tamsir Niane"
            },
            {
              "left": "L'Enfant noir",
              "right": "Camara Laye"
            }
          ],
          "explanation": "Le roman historique emprunte son sujet au passé : La Princesse de Clèves, Soundjata ou l'épopée mandingue de Djibril Tamsir Niane. Le roman autobiographique retrace la vie de l'auteur, souvent à la première personne, comme L'Enfant noir de Camara Laye."
        }
      ]
    },
    {
      "id": "premiere_a1_francais_eoi_l11_groupement_textes_romanesques_p06",
      "order": 6,
      "title": "Le roman d’analyse : psychologique et des mœurs",
      "summary": "Analyser l’état d’âme des personnages, ou décrire les modes de vie et comportements d’une société.",
      "conceptExplanation": "Le roman d’analyse fait deux sortes d’analyses.\nLe roman d’analyse psychologique met l’accent sur la description de l’état d’âme, les passions, les motivations, les conflits psychologiques de ses personnages : le roman explore la personnalité des personnages. Exemples : L’Aventure ambiguë de Cheikh Hamidou Kane ; Pour le bonheur des miens de Macaire Etty.\nLe roman d’analyse des mœurs s’attache à décrire les modes de vie d’une société, les comportements des hommes d’une société. Exemples : Rebelle de Fatou Kéita ; Le Glas de l’infortune de Regina Yaou.",
      "keyRule": "Analyse psychologique égale intérieur des personnages ; analyse des mœurs égale comportements d’une société.",
      "formulas": [],
      "workedExample": {
        "title": "Trier deux romans d’analyse",
        "statement": "Un roman explore les conflits psychologiques de son héros ; un autre décrit les comportements d’une société. Classe chacun selon la séance.",
        "methodSteps": [
          "Conflits psychologiques, état d’âme, motivations : roman d’analyse psychologique.",
          "Modes de vie et comportements d’une société : roman d’analyse des mœurs.",
          "Les deux relèvent du même sous-genre général : le roman d’analyse."
        ],
        "conclusion": "L’objet de l’analyse — âme du personnage ou mœurs de la société — distingue les deux branches."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "definition",
          "stepTitle": "Le roman d’analyse psychologique",
          "stepTheme": "Le roman d’analyse psychologique",
          "stepBadge": "Le roman d’analyse psychologique",
          "paragraphText": "• Roman d’analyse psychologique : il met l’accent sur la description de l’état d’âme, les passions, les motivations et les conflits psychologiques des personnages.\nLe roman y explore la personnalité des personnages.",
          "exercise": {
            "id": "premiere_a1_francais_eoi_l11_groupement_textes_romanesques_p06_q1",
            "type": "mcq",
            "prompt": "Le roman d’analyse psychologique explore d’abord :",
            "options": [
              "Les batailles du passé",
              "L’état d’âme, les passions et les conflits psychologiques des personnages",
              "Les modes de vie d’une société entière",
              "Les règles du nouveau roman"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Intériorité des personnages : définition de la première branche du roman d’analyse."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "definition",
          "stepTitle": "Le roman d’analyse des mœurs",
          "stepTheme": "Le roman d’analyse des mœurs",
          "stepBadge": "Le roman d’analyse des mœurs",
          "paragraphText": "• Roman d’analyse des mœurs : il s’attache à décrire les modes de vie d’une société.\nIl décrit aussi les comportements des hommes de cette société.",
          "exercise": {
            "id": "premiere_a1_francais_eoi_l11_groupement_textes_romanesques_p06_q2",
            "type": "mcq",
            "prompt": "Le roman d’analyse des mœurs s’attache à décrire :",
            "options": [
              "Uniquement les pensées secrètes d’un héros",
              "Les modes de vie et les comportements des hommes d’une société",
              "Les exploits des héros du passé",
              "La vie de l’auteur à la première personne"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Société et comportements : l’objet de la seconde branche du roman d’analyse."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "exemple",
          "stepTitle": "L’Aventure ambiguë et Rebelle",
          "stepTheme": "L’Aventure ambiguë et Rebelle",
          "stepBadge": "L’Aventure ambiguë et Rebelle",
          "paragraphText": "Exemples de la séance : L’Aventure ambiguë de Cheikh Hamidou Kane illustre l’analyse psychologique.\nRebelle de Fatou Kéita et Le Glas de l’infortune de Regina Yaou illustrent l’analyse des mœurs.",
          "exercise": {
            "id": "premiere_a1_francais_eoi_l11_groupement_textes_romanesques_p06_q3",
            "type": "mcq",
            "prompt": "Rebelle de Fatou Kéita est cité comme exemple de :",
            "options": [
              "Roman historique",
              "Nouveau roman",
              "Roman autobiographique",
              "Roman d’analyse des mœurs"
            ],
            "correctAnswerIndex": 3,
            "explanation": "Rebelle figure dans la liste des romans d’analyse des mœurs de la séance."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "piege",
          "stepTitle": "Confondre les deux analyses",
          "stepTheme": "Confondre les deux analyses",
          "stepBadge": "Confondre les deux analyses",
          "paragraphText": "Piège : ranger tout roman d’analyse dans le psychologique.\nSi le centre du roman est une société et ses comportements, il s’agit de l’analyse des mœurs, même si des personnages y agissent.",
          "exercise": {
            "id": "premiere_a1_francais_eoi_l11_groupement_textes_romanesques_p06_q4",
            "type": "mcq",
            "prompt": "Un roman centré sur les modes de vie d’une société relève :",
            "options": [
              "De l’analyse psychologique",
              "De l’analyse des mœurs",
              "Du roman historique",
              "Du nouveau roman"
            ],
            "correctAnswerIndex": 1,
            "explanation": "L’objet décide de la branche : société et mœurs, ou âme du personnage."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "propriete",
          "stepTitle": "Deux branches, un même sous-genre",
          "stepTheme": "Deux branches, un même sous-genre",
          "stepBadge": "Deux branches, un même sous-genre",
          "paragraphText": "Propriété : le roman d’analyse fait deux sortes d’analyses, psychologique et des mœurs.\nCe sont les deux branches d’un même sous-genre romanesque.",
          "exercise": {
            "id": "premiere_a1_francais_eoi_l11_groupement_textes_romanesques_p06_q5",
            "type": "mcq",
            "prompt": "Le roman d’analyse comprend exactement :",
            "options": [
              "Trois branches : historique, psychologique, mœurs",
              "Une seule branche indifférenciée",
              "Deux branches : l’analyse psychologique et l’analyse des mœurs",
              "Quatre branches saisonnières"
            ],
            "correctAnswerIndex": 2,
            "explanation": "Deux sortes d’analyses : l’analyse psychologique et l’analyse des mœurs."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier les romans d'analyse",
          "stepTheme": "Retenir : relier les romans d'analyse",
          "stepBadge": "Retenir : relier les romans d'analyse",
          "paragraphText": "L'un regarde l'intérieur des personnages, l'autre la société.\nAvant de continuer, vérifie que tu sais relier chaque élément à ce qui lui correspond, de tête.",
          "exercise": {
            "id": "premiere_a1_francais_eoi_l11_groupement_textes_romanesques_p06_relier",
            "type": "match",
            "prompt": "Le roman d'analyse psychologique et le roman d'analyse des mœurs : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "Analyse psychologique",
                "right": "État d'âme et passions des personnages"
              },
              {
                "left": "Analyse des mœurs",
                "right": "Modes de vie d'une société"
              },
              {
                "left": "L'Aventure ambiguë",
                "right": "Exemple d'analyse psychologique"
              },
              {
                "left": "Rebelle de Fatou Kéita",
                "right": "Exemple d'analyse des mœurs"
              }
            ],
            "explanation": "Le roman d'analyse a deux branches : psychologique (états d'âme, passions, motivations des personnages), illustrée par L'Aventure ambiguë ; et des mœurs (modes de vie et comportements d'une société), illustrée par Rebelle de Fatou Kéita ou Le Glas de l'infortune de Regina Yaou."
          }
        }
      ],
      "exercises": [
        {
          "id": "premiere_a1_francais_eoi_l11_groupement_textes_romanesques_p06_q1",
          "type": "mcq",
          "prompt": "Le roman d’analyse psychologique explore d’abord :",
          "options": [
            "Les batailles du passé",
            "L’état d’âme, les passions et les conflits psychologiques des personnages",
            "Les modes de vie d’une société entière",
            "Les règles du nouveau roman"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Intériorité des personnages : définition de la première branche du roman d’analyse."
        },
        {
          "id": "premiere_a1_francais_eoi_l11_groupement_textes_romanesques_p06_q2",
          "type": "mcq",
          "prompt": "Le roman d’analyse des mœurs s’attache à décrire :",
          "options": [
            "Uniquement les pensées secrètes d’un héros",
            "Les modes de vie et les comportements des hommes d’une société",
            "Les exploits des héros du passé",
            "La vie de l’auteur à la première personne"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Société et comportements : l’objet de la seconde branche du roman d’analyse."
        },
        {
          "id": "premiere_a1_francais_eoi_l11_groupement_textes_romanesques_p06_q3",
          "type": "mcq",
          "prompt": "Rebelle de Fatou Kéita est cité comme exemple de :",
          "options": [
            "Roman historique",
            "Nouveau roman",
            "Roman autobiographique",
            "Roman d’analyse des mœurs"
          ],
          "correctAnswerIndex": 3,
          "explanation": "Rebelle figure dans la liste des romans d’analyse des mœurs de la séance."
        },
        {
          "id": "premiere_a1_francais_eoi_l11_groupement_textes_romanesques_p06_q4",
          "type": "mcq",
          "prompt": "Un roman centré sur les modes de vie d’une société relève :",
          "options": [
            "De l’analyse psychologique",
            "De l’analyse des mœurs",
            "Du roman historique",
            "Du nouveau roman"
          ],
          "correctAnswerIndex": 1,
          "explanation": "L’objet décide de la branche : société et mœurs, ou âme du personnage."
        },
        {
          "id": "premiere_a1_francais_eoi_l11_groupement_textes_romanesques_p06_q5",
          "type": "mcq",
          "prompt": "Le roman d’analyse comprend exactement :",
          "options": [
            "Trois branches : historique, psychologique, mœurs",
            "Une seule branche indifférenciée",
            "Deux branches : l’analyse psychologique et l’analyse des mœurs",
            "Quatre branches saisonnières"
          ],
          "correctAnswerIndex": 2,
          "explanation": "Deux sortes d’analyses : l’analyse psychologique et l’analyse des mœurs."
        },
        {
          "id": "premiere_a1_francais_eoi_l11_groupement_textes_romanesques_p06_relier",
          "type": "match",
          "prompt": "Le roman d'analyse psychologique et le roman d'analyse des mœurs : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "Analyse psychologique",
              "right": "État d'âme et passions des personnages"
            },
            {
              "left": "Analyse des mœurs",
              "right": "Modes de vie d'une société"
            },
            {
              "left": "L'Aventure ambiguë",
              "right": "Exemple d'analyse psychologique"
            },
            {
              "left": "Rebelle de Fatou Kéita",
              "right": "Exemple d'analyse des mœurs"
            }
          ],
          "explanation": "Le roman d'analyse a deux branches : psychologique (états d'âme, passions, motivations des personnages), illustrée par L'Aventure ambiguë ; et des mœurs (modes de vie et comportements d'une société), illustrée par Rebelle de Fatou Kéita ou Le Glas de l'infortune de Regina Yaou."
        }
      ]
    },
    {
      "id": "premiere_a1_francais_eoi_l11_groupement_textes_romanesques_p07",
      "order": 7,
      "title": "Le nouveau roman",
      "summary": "Remise en cause du roman traditionnel : personnages anonymes, action limitée, ordre temporel bouleversé, primat du travail de l’écriture.",
      "conceptExplanation": "Le nouveau roman est né dans les années 1950-1960 en Occident, avec notamment la remise en cause du roman traditionnel et de la notion de héros, de l’omniscience de l’écrivain, de la cohérence psychologique des personnages et de la vraisemblance. Ce qui compte pour les écrivains du nouveau roman, c’est le travail de l’écriture : leurs personnages sont anonymes, sans caractère prononcé, sans apparence physique, souvent même sans nom ; les thèmes sont banals, l’action est limitée à des événements sans importance, l’ordre temporel est bouleversé.\nExemples : La Jalousie et Les Gommes d’Alain Robbe-Grillet ; La Modification de Michel Butor.\nLe nouveau roman africain, pour sa part, est une libération de l’art qui s’appuie sur l’oralité de la tradition orale. Exemples : Le Temps de Tamango et Le Cavalier et son ombre de Boubacar Boris Diop. Exemple : un extrait de La Modification se reconnaît comme nouveau roman : le narrateur invite le lecteur, par le pronom « vous », à être témoin de l’action, et les personnages sont sans caractères prononcés et anonymes.",
      "keyRule": "Nouveau roman égale écriture d’abord : héros remis en cause, personnages anonymes, temps bouleversé.",
      "formulas": [],
      "workedExample": {
        "title": "Reconnaître La Modification comme nouveau roman",
        "statement": "Dans un extrait de La Modification de Michel Butor, le texte décrit un trajet, s’adresse au lecteur par « vous », et les personnages ne sont ni nommés ni caractérisés. Pourquoi peut-on parler de nouveau roman ?",
        "methodSteps": [
          "Le narrateur invite le lecteur à être témoin de l’action, à voir ce qu’il voit, par l’emploi du pronom « vous ».",
          "Les personnages sont sans caractères prononcés et sont anonymes.",
          "Ces traits correspondent à la remise en cause du roman traditionnel décrite dans la séance."
        ],
        "conclusion": "Personnages anonymes et lecteur rendu témoin par le « vous » : ce sont les marques du nouveau roman."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "definition",
          "stepTitle": "Naissance et remise en cause",
          "stepTheme": "Naissance et remise en cause",
          "stepBadge": "Naissance et remise en cause",
          "paragraphText": "• Nouveau roman : né dans les années 1950-1960 en Occident.\nIl remet en cause le roman traditionnel et la notion de héros, l’omniscience de l’écrivain, la cohérence psychologique des personnages et la vraisemblance.",
          "exercise": {
            "id": "premiere_a1_francais_eoi_l11_groupement_textes_romanesques_p07_q1",
            "type": "mcq",
            "prompt": "Le nouveau roman est né :",
            "options": [
              "Aux XIe et XIIe siècles",
              "Dans la deuxième moitié du XVIIe siècle",
              "Dans les années 1950-1960 en Occident",
              "En Afrique dans les années 2000"
            ],
            "correctAnswerIndex": 2,
            "explanation": "Le nouveau roman naît en Occident dans les années 1950-1960."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "propriete",
          "stepTitle": "Le travail de l’écriture d’abord",
          "stepTheme": "Le travail de l’écriture d’abord",
          "stepBadge": "Le travail de l’écriture d’abord",
          "paragraphText": "Propriété : ce qui compte pour les écrivains du nouveau roman, c’est le travail de l’écriture.\nLeurs personnages sont anonymes, sans caractère prononcé, sans apparence physique, souvent même sans nom.",
          "exercise": {
            "id": "premiere_a1_francais_eoi_l11_groupement_textes_romanesques_p07_q2",
            "type": "mcq",
            "prompt": "Pour les écrivains du nouveau roman, ce qui compte avant tout est :",
            "options": [
              "La gloire des héros",
              "Le travail de l’écriture",
              "L’exactitude historique",
              "La morale de la société"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Primat de l’écriture : le principe énoncé par la séance."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "propriete",
          "stepTitle": "Thèmes banals et temps bouleversé",
          "stepTheme": "Thèmes banals et temps bouleversé",
          "stepBadge": "Thèmes banals et temps bouleversé",
          "paragraphText": "Propriété : dans le nouveau roman, les thèmes sont banals et l’action est limitée à des événements sans importance.\nL’ordre temporel y est bouleversé.",
          "exercise": {
            "id": "premiere_a1_francais_eoi_l11_groupement_textes_romanesques_p07_q3",
            "type": "mcq",
            "prompt": "Quel trait appartient au nouveau roman selon la séance ?",
            "options": [
              "Une action héroïque continue",
              "Des événements sans importance et un ordre temporel bouleversé",
              "Un narrateur omniscient traditionnel",
              "Des personnages au caractère très prononcé"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Banalité des thèmes, action limitée, temps bouleversé : trois traits listés par la leçon."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "piege",
          "stepTitle": "Chercher un héros traditionnel",
          "stepTheme": "Chercher un héros traditionnel",
          "stepBadge": "Chercher un héros traditionnel",
          "paragraphText": "Piège : analyser un nouveau roman comme un roman traditionnel, en cherchant un héros cohérent et omniscient.\nLe sous-genre remet précisément en cause la notion de héros et l’omniscience de l’écrivain.",
          "exercise": {
            "id": "premiere_a1_francais_eoi_l11_groupement_textes_romanesques_p07_q4",
            "type": "mcq",
            "prompt": "Analyser un nouveau roman en cherchant un héros traditionnel est un contresens car :",
            "options": [
              "Les nouveaux romans sont toujours très courts",
              "Le nouveau roman remet en cause la notion même de héros",
              "Les personnages y portent toujours des noms historiques",
              "L’action y est toujours héroïque"
            ],
            "correctAnswerIndex": 1,
            "explanation": "La remise en cause du héros est au principe du sous-genre."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "exemple",
          "stepTitle": "Le nouveau roman africain et l’oralité",
          "stepTheme": "Le nouveau roman africain et l’oralité",
          "stepBadge": "Le nouveau roman africain et l’oralité",
          "paragraphText": "Exemple : le nouveau roman africain est une libération de l’art qui s’appuie sur l’oralité de la tradition orale.\nLa leçon cite Le Temps de Tamango et Le Cavalier et son ombre de Boubacar Boris Diop.",
          "exercise": {
            "id": "premiere_a1_francais_eoi_l11_groupement_textes_romanesques_p07_q5",
            "type": "mcq",
            "prompt": "Le nouveau roman africain s’appuie, selon la séance, sur :",
            "options": [
              "La tradition écrite latine uniquement",
              "L’oralité de la tradition orale",
              "Les règles du théâtre classique",
              "La poésie en vers réguliers"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Libération de l’art appuyée sur l’oralité : la définition africaine du sous-genre."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier le nouveau roman",
          "stepTheme": "Retenir : relier le nouveau roman",
          "stepBadge": "Retenir : relier le nouveau roman",
          "paragraphText": "Dans le nouveau roman, l'écriture passe avant l'histoire.\nAvant de continuer, vérifie que tu sais relier chaque élément à ce qui lui correspond, de tête.",
          "exercise": {
            "id": "premiere_a1_francais_eoi_l11_groupement_textes_romanesques_p07_relier",
            "type": "match",
            "prompt": "Le nouveau roman : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "Naissance du nouveau roman",
                "right": "Années 1950-1960, en Occident"
              },
              {
                "left": "Personnages du nouveau roman",
                "right": "Souvent anonymes"
              },
              {
                "left": "Nouveau roman africain",
                "right": "S'appuie sur l'oralité"
              },
              {
                "left": "Le Cavalier et son ombre",
                "right": "Boubacar Boris Diop"
              }
            ],
            "explanation": "Né dans les années 1950-1960, le nouveau roman remet en cause le héros et le roman traditionnel : personnages anonymes, thèmes banals, ordre du temps bouleversé, priorité à l'écriture. Le nouveau roman africain s'appuie sur l'oralité, comme Le Cavalier et son ombre de Boubacar Boris Diop."
          }
        }
      ],
      "exercises": [
        {
          "id": "premiere_a1_francais_eoi_l11_groupement_textes_romanesques_p07_q1",
          "type": "mcq",
          "prompt": "Le nouveau roman est né :",
          "options": [
            "Aux XIe et XIIe siècles",
            "Dans la deuxième moitié du XVIIe siècle",
            "Dans les années 1950-1960 en Occident",
            "En Afrique dans les années 2000"
          ],
          "correctAnswerIndex": 2,
          "explanation": "Le nouveau roman naît en Occident dans les années 1950-1960."
        },
        {
          "id": "premiere_a1_francais_eoi_l11_groupement_textes_romanesques_p07_q2",
          "type": "mcq",
          "prompt": "Pour les écrivains du nouveau roman, ce qui compte avant tout est :",
          "options": [
            "La gloire des héros",
            "Le travail de l’écriture",
            "L’exactitude historique",
            "La morale de la société"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Primat de l’écriture : le principe énoncé par la séance."
        },
        {
          "id": "premiere_a1_francais_eoi_l11_groupement_textes_romanesques_p07_q3",
          "type": "mcq",
          "prompt": "Quel trait appartient au nouveau roman selon la séance ?",
          "options": [
            "Une action héroïque continue",
            "Des événements sans importance et un ordre temporel bouleversé",
            "Un narrateur omniscient traditionnel",
            "Des personnages au caractère très prononcé"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Banalité des thèmes, action limitée, temps bouleversé : trois traits listés par la leçon."
        },
        {
          "id": "premiere_a1_francais_eoi_l11_groupement_textes_romanesques_p07_q4",
          "type": "mcq",
          "prompt": "Analyser un nouveau roman en cherchant un héros traditionnel est un contresens car :",
          "options": [
            "Les nouveaux romans sont toujours très courts",
            "Le nouveau roman remet en cause la notion même de héros",
            "Les personnages y portent toujours des noms historiques",
            "L’action y est toujours héroïque"
          ],
          "correctAnswerIndex": 1,
          "explanation": "La remise en cause du héros est au principe du sous-genre."
        },
        {
          "id": "premiere_a1_francais_eoi_l11_groupement_textes_romanesques_p07_q5",
          "type": "mcq",
          "prompt": "Le nouveau roman africain s’appuie, selon la séance, sur :",
          "options": [
            "La tradition écrite latine uniquement",
            "L’oralité de la tradition orale",
            "Les règles du théâtre classique",
            "La poésie en vers réguliers"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Libération de l’art appuyée sur l’oralité : la définition africaine du sous-genre."
        },
        {
          "id": "premiere_a1_francais_eoi_l11_groupement_textes_romanesques_p07_relier",
          "type": "match",
          "prompt": "Le nouveau roman : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "Naissance du nouveau roman",
              "right": "Années 1950-1960, en Occident"
            },
            {
              "left": "Personnages du nouveau roman",
              "right": "Souvent anonymes"
            },
            {
              "left": "Nouveau roman africain",
              "right": "S'appuie sur l'oralité"
            },
            {
              "left": "Le Cavalier et son ombre",
              "right": "Boubacar Boris Diop"
            }
          ],
          "explanation": "Né dans les années 1950-1960, le nouveau roman remet en cause le héros et le roman traditionnel : personnages anonymes, thèmes banals, ordre du temps bouleversé, priorité à l'écriture. Le nouveau roman africain s'appuie sur l'oralité, comme Le Cavalier et son ombre de Boubacar Boris Diop."
        }
      ]
    }
  ]
};
