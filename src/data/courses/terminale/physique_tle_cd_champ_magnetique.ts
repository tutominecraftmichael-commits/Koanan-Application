import type { CurriculumChapter } from '../../../lib/curriculum/types';

// Leçon reprise de ecole-ci.org — « Leçon 6 : Champ magnétique » (Terminale C/D ; format v2 : mini-leçons de 5 à 8 étapes).
// Source : https://lyc.ecole-ci.org/course/view.php?id=1322
export const PHYSIQUE_TLE_CD_L06_CHAMP_MAGNETIQUE: CurriculumChapter = {
  "id": "terminale_c_physique_l06_champ_magnetique",
  "subjectId": "physique_chimie",
  "gradeLevel": "terminale_c",
  "alsoForGrades": [
    "terminale_d"
  ],
  "order": 6,
  "title": "Leçon 6 : Champ magnétique",
  "summary": "Après la mise en évidence des interactions magnétiques, on définit le vecteur champ magnétique B et ses caractéristiques, les lignes de champ, puis le champ uniforme créé à l'intérieur d'un solénoïde : B = μ₀·n·I.",
  "contentVersion": 2,
  "source": "https://lyc.ecole-ci.org/course/view.php?id=1322",
  "points": [
    {
      "id": "terminale_c_physique_l06_champ_magnetique_p01",
      "order": 1,
      "title": "Mise en évidence des interactions magnétiques",
      "summary": "Pôles de même nom se repoussent, pôles de noms différents s'attirent — pour les aimants comme pour les bobines parcourues par un courant.",
      "conceptExplanation": "Les expériences montrent les interactions magnétiques : les pôles de même nom de deux aimants se repoussent, les pôles de noms différents s'attirent.\nLe même comportement s'observe avec des bobines parcourues par un courant électrique : les faces de même nom se repoussent, les faces de noms différents s'attirent.\nUne aiguille aimantée dévie lorsqu'elle est proche d'un aimant ou d'une bobine parcourue par un courant : les propriétés du lieu sont modifiées.\nConclusion : en présence d'un aimant ou d'une bobine parcourue par un courant, on dit qu'il règne un champ magnétique dans la région concernée.",
      "keyRule": "Même nom ⇒ répulsion ; noms différents ⇒ attraction — pour les pôles d'aimants comme pour les faces de bobines.",
      "formulas": [
        {
          "name": "Règle des interactions",
          "formula": "\\text{Même nom : répulsion ; noms différents : attraction}",
          "note": "Valable pour les pôles d'aimants et les faces de bobines parcourues par un courant."
        }
      ],
      "workedExample": {
        "title": "L'aiguille aimantée qui dévie",
        "statement": "Un élève observe qu'une aiguille aimantée dévie près d'un aimant ou d'une bobine parcourue par un courant électrique. Qu'en conclure ?",
        "methodSteps": [
          "L'aiguille aimantée est sensible aux interactions magnétiques : elle s'oriente selon le champ présent.",
          "Sa déviation révèle que l'aimant et la bobine parcourue par un courant modifient les propriétés de l'espace environnant.",
          "Aimants et courants sont donc deux sources de champ magnétique."
        ],
        "conclusion": "L'aiguille est soumise à une action magnétique : un aimant comme un courant modifie les propriétés de l'espace qui l'entoure. On dit qu'il y règne un champ magnétique."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "propriete",
          "stepTitle": "Deux pôles de même nom se repoussent",
          "stepTheme": "Deux pôles de même nom se repoussent",
          "stepBadge": "Deux pôles de même nom se repoussent",
          "paragraphText": "L'expérience est sans ambiguïté : deux pôles nord, ou deux pôles sud, se repoussent.\nC'est la même règle que pour les charges électriques de même signe.",
          "exercise": {
            "id": "terminale_c_physique_l06_champ_magnetique_p01_q1",
            "type": "mcq",
            "prompt": "Deux pôles de même nom de deux aimants :",
            "options": [
              "Se repoussent",
              "S'attirent",
              "N'interagissent pas",
              "Se neutralisent"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Deux pôles de même nom (deux nord ou deux sud) se repoussent."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "propriete",
          "stepTitle": "Deux pôles de noms différents s'attirent",
          "stepTheme": "Deux pôles de noms différents s'attirent",
          "stepBadge": "Deux pôles de noms différents s'attirent",
          "paragraphText": "Un pôle nord et un pôle sud se font face : les deux aimants s'attirent.\nC'est le comportement exploité par la boussole, dont l'aiguille est un petit aimant.",
          "exercise": {
            "id": "terminale_c_physique_l06_champ_magnetique_p01_q2",
            "type": "mcq",
            "prompt": "Un pôle nord et un pôle sud de deux aimants proches :",
            "options": [
              "Se repoussent",
              "S'attirent",
              "Se repoussent puis s'attirent",
              "N'ont aucun effet l'un sur l'autre"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Les pôles de noms différents (nord et sud) s'attirent."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "propriete",
          "stepTitle": "Les bobines se comportent comme des aimants",
          "stepTheme": "Les bobines se comportent comme des aimants",
          "stepBadge": "Les bobines se comportent comme des aimants",
          "paragraphText": "Une bobine parcourue par un courant possède deux faces qui jouent le rôle de pôles.\nLes faces de même nom de deux bobines se repoussent et les faces de noms différents s'attirent, exactement comme des aimants.",
          "exercise": {
            "id": "terminale_c_physique_l06_champ_magnetique_p01_q3",
            "type": "mcq",
            "prompt": "Deux bobines parcourues par un courant, présentées face à face par leurs faces de même nom :",
            "options": [
              "S'attirent toujours",
              "Ne se voient pas",
              "Se repoussent, comme deux pôles de même nom",
              "Créent un courant dans l'air"
            ],
            "correctAnswerIndex": 2,
            "explanation": "Une bobine parcourue par un courant agit comme un aimant : un courant crée donc un champ magnétique."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "definition",
          "stepTitle": "La conclusion : il règne un champ magnétique",
          "stepTheme": "La conclusion : il règne un champ magnétique",
          "stepBadge": "La conclusion : il règne un champ magnétique",
          "paragraphText": "La présence d'un aimant ou d'une bobine parcourue par un courant modifie les propriétés d'un lieu.\nOn dit qu'il règne un champ magnétique dans cette région de l'espace.",
          "exercise": {
            "id": "terminale_c_physique_l06_champ_magnetique_p01_q4",
            "type": "mcq",
            "prompt": "Autour d'un aimant ou d'une bobine parcourue par un courant, les propriétés de l'espace sont modifiées : on dit qu'il y règne :",
            "options": [
              "Un champ électrique",
              "Un champ de pesanteur",
              "Un vide absolu",
              "Un champ magnétique"
            ],
            "correctAnswerIndex": 3,
            "explanation": "Aimants et courants modifient l'espace qui les entoure : c'est ce qui définit un espace champ magnétique."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "propriete",
          "stepTitle": "L'aiguille aimantée : un détecteur de champ",
          "stepTheme": "L'aiguille aimantée : un détecteur de champ",
          "stepBadge": "L'aiguille aimantée : un détecteur de champ",
          "paragraphText": "Placée dans un champ magnétique, une aiguille aimantée libre dévie et s'oriente.\nElle réagit à un aimant comme à une bobine alimentée.",
          "exercise": {
            "id": "terminale_c_physique_l06_champ_magnetique_p01_q5",
            "type": "mcq",
            "prompt": "Un élève observe qu'une aiguille aimantée dévie. Elle dévie lorsqu'elle est proche :",
            "options": [
              "D'un aimant ou d'une bobine parcourue par un courant électrique",
              "D'un morceau de bois",
              "D'une règle en plastique frottée seulement",
              "D'un récipient d'eau"
            ],
            "correctAnswerIndex": 0,
            "explanation": "L'aiguille révèle la présence d'un champ magnétique, quelle que soit sa source (aimant ou courant)."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "piege",
          "stepTitle": "Une bobine non alimentée ne crée pas de champ",
          "stepTheme": "Une bobine non alimentée ne crée pas de champ",
          "stepBadge": "Une bobine non alimentée ne crée pas de champ",
          "paragraphText": "Piège : ce n'est pas la bobine elle-même, mais le courant qui la parcourt, qui crée le champ.\nSans courant, les faces de la bobine n'attirent ni ne repoussent rien : c'est le courant électrique qui est la source.",
          "exercise": {
            "id": "terminale_c_physique_l06_champ_magnetique_p01_q6",
            "type": "mcq",
            "prompt": "Une bobine crée un champ magnétique :",
            "options": [
              "En permanence, même sans courant",
              "Uniquement lorsqu'elle est parcourue par un courant électrique",
              "Uniquement si elle contient un noyau de fer",
              "Jamais : seuls les aimants en créent"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Une bobine ne crée de champ magnétique que si elle est parcourue par un courant électrique."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier les interactions magnétiques",
          "stepTheme": "Retenir : relier les interactions magnétiques",
          "stepBadge": "Retenir : relier les interactions magnétiques",
          "paragraphText": "Aimants et bobines obéissent aux mêmes règles d'attraction et de répulsion.\nAvant de continuer, vérifie que tu sais ce qui se passe dans chaque cas, de tête.",
          "exercise": {
            "id": "terminale_c_physique_l06_champ_magnetique_p01_relier",
            "type": "match",
            "prompt": "Interactions magnétiques : relie chaque situation à ce qui se passe.",
            "pairs": [
              {
                "left": "Deux pôles de même nom",
                "right": "Se repoussent"
              },
              {
                "left": "Deux pôles de noms différents",
                "right": "S'attirent"
              },
              {
                "left": "Bobine parcourue par un courant",
                "right": "Se comporte comme un aimant"
              },
              {
                "left": "Bobine sans courant",
                "right": "Ne crée aucun champ"
              }
            ],
            "explanation": "Même nom : répulsion ; noms différents : attraction. Une bobine parcourue par un courant a une face nord et une face sud comme un aimant ; c'est le courant qui crée le champ : sans courant, la bobine n'agit pas."
          }
        }
      ],
      "exercises": [
        {
          "id": "terminale_c_physique_l06_champ_magnetique_p01_q1",
          "type": "mcq",
          "prompt": "Deux pôles de même nom de deux aimants :",
          "options": [
            "Se repoussent",
            "S'attirent",
            "N'interagissent pas",
            "Se neutralisent"
          ],
          "correctAnswerIndex": 0,
          "explanation": "Deux pôles de même nom (deux nord ou deux sud) se repoussent."
        },
        {
          "id": "terminale_c_physique_l06_champ_magnetique_p01_q2",
          "type": "mcq",
          "prompt": "Un pôle nord et un pôle sud de deux aimants proches :",
          "options": [
            "Se repoussent",
            "S'attirent",
            "Se repoussent puis s'attirent",
            "N'ont aucun effet l'un sur l'autre"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Les pôles de noms différents (nord et sud) s'attirent."
        },
        {
          "id": "terminale_c_physique_l06_champ_magnetique_p01_q3",
          "type": "mcq",
          "prompt": "Deux bobines parcourues par un courant, présentées face à face par leurs faces de même nom :",
          "options": [
            "S'attirent toujours",
            "Ne se voient pas",
            "Se repoussent, comme deux pôles de même nom",
            "Créent un courant dans l'air"
          ],
          "correctAnswerIndex": 2,
          "explanation": "Une bobine parcourue par un courant agit comme un aimant : un courant crée donc un champ magnétique."
        },
        {
          "id": "terminale_c_physique_l06_champ_magnetique_p01_q4",
          "type": "mcq",
          "prompt": "Autour d'un aimant ou d'une bobine parcourue par un courant, les propriétés de l'espace sont modifiées : on dit qu'il y règne :",
          "options": [
            "Un champ électrique",
            "Un champ de pesanteur",
            "Un vide absolu",
            "Un champ magnétique"
          ],
          "correctAnswerIndex": 3,
          "explanation": "Aimants et courants modifient l'espace qui les entoure : c'est ce qui définit un espace champ magnétique."
        },
        {
          "id": "terminale_c_physique_l06_champ_magnetique_p01_q5",
          "type": "mcq",
          "prompt": "Un élève observe qu'une aiguille aimantée dévie. Elle dévie lorsqu'elle est proche :",
          "options": [
            "D'un aimant ou d'une bobine parcourue par un courant électrique",
            "D'un morceau de bois",
            "D'une règle en plastique frottée seulement",
            "D'un récipient d'eau"
          ],
          "correctAnswerIndex": 0,
          "explanation": "L'aiguille révèle la présence d'un champ magnétique, quelle que soit sa source (aimant ou courant)."
        },
        {
          "id": "terminale_c_physique_l06_champ_magnetique_p01_q6",
          "type": "mcq",
          "prompt": "Une bobine crée un champ magnétique :",
          "options": [
            "En permanence, même sans courant",
            "Uniquement lorsqu'elle est parcourue par un courant électrique",
            "Uniquement si elle contient un noyau de fer",
            "Jamais : seuls les aimants en créent"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Une bobine ne crée de champ magnétique que si elle est parcourue par un courant électrique."
        },
        {
          "id": "terminale_c_physique_l06_champ_magnetique_p01_relier",
          "type": "match",
          "prompt": "Interactions magnétiques : relie chaque situation à ce qui se passe.",
          "pairs": [
            {
              "left": "Deux pôles de même nom",
              "right": "Se repoussent"
            },
            {
              "left": "Deux pôles de noms différents",
              "right": "S'attirent"
            },
            {
              "left": "Bobine parcourue par un courant",
              "right": "Se comporte comme un aimant"
            },
            {
              "left": "Bobine sans courant",
              "right": "Ne crée aucun champ"
            }
          ],
          "explanation": "Même nom : répulsion ; noms différents : attraction. Une bobine parcourue par un courant a une face nord et une face sud comme un aimant ; c'est le courant qui crée le champ : sans courant, la bobine n'agit pas."
        }
      ]
    },
    {
      "id": "terminale_c_physique_l06_champ_magnetique_p02",
      "order": 2,
      "title": "L'espace champ magnétique et le vecteur B",
      "summary": "Le champ est caractérisé en tout point par le vecteur B : direction de l'aiguille aimantée, sens du sud vers le nord de l'aiguille, valeur en teslas.",
      "conceptExplanation": "Un espace champ magnétique est une région de l'espace dont les propriétés sont modifiées par la présence d'un aimant ou d'un conducteur parcouru par un courant électrique.\nLes sources de champ magnétique sont les aimants, les courants et la Terre.\nEn tout point de cet espace, le champ est caractérisé par un vecteur, le vecteur champ magnétique B : son point d'application est le point M considéré, sa direction est celle de l'axe d'une aiguille aimantée placée en M, et son sens va du pôle sud vers le pôle nord de cette aiguille.\nSa valeur se mesure en tesla (T), à l'aide d'un teslamètre.",
      "keyRule": "B au point M : direction de l'aiguille en M, sens sud → nord de l'aiguille, valeur en tesla (T).",
      "formulas": [
        {
          "name": "Unité du champ magnétique",
          "formula": "B \\text{ en tesla (T), mesuré au teslamètre}",
          "note": "Les champs de la leçon vont de 10⁻⁵ T (champ terrestre) à 10⁻² T (solénoïde)."
        }
      ],
      "workedExample": {
        "title": "Les caractéristiques de B en un point",
        "statement": "Une aiguille aimantée placée en un point M s'oriente horizontalement vers le nord géographique. Donne les caractéristiques du vecteur B en M.",
        "methodSteps": [
          "Point d'application : le point M.",
          "Direction : celle de l'axe de l'aiguille aimantée en M.",
          "Sens : du pôle sud vers le pôle nord de l'aiguille ; valeur : lue au teslamètre, en teslas."
        ],
        "conclusion": "Point d'application : M. Direction : celle de l'axe de l'aiguille, horizontale, nord-sud. Sens : du pôle sud vers le pôle nord de l'aiguille, donc vers le nord. Valeur : à mesurer en teslas au teslamètre."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "definition",
          "stepTitle": "L'espace champ magnétique",
          "stepTheme": "L'espace champ magnétique",
          "stepBadge": "L'espace champ magnétique",
          "paragraphText": "• Espace champ magnétique : région de l'espace dont les propriétés sont modifiées par la présence d'un aimant ou d'un conducteur parcouru par un courant électrique.\nC'est dans cette région qu'une aiguille aimantée est déviée.",
          "exercise": {
            "id": "terminale_c_physique_l06_champ_magnetique_p02_q1",
            "type": "mcq",
            "prompt": "Un espace champ magnétique est une région de l'espace :",
            "options": [
              "Dont les propriétés sont modifiées par un aimant ou un conducteur parcouru par un courant",
              "Totalement vide de matière",
              "Où la température est uniforme",
              "Traversée par la lumière uniquement"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Un espace champ magnétique est une région dont les propriétés sont modifiées par un aimant ou par un courant."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "propriete",
          "stepTitle": "Les sources de champ magnétique",
          "stepTheme": "Les sources de champ magnétique",
          "stepBadge": "Les sources de champ magnétique",
          "paragraphText": "Il existe trois sources de champ magnétique.\nLes aimants, les courants électriques, et la Terre elle-même, dont le champ oriente les boussoles.",
          "exercise": {
            "id": "terminale_c_physique_l06_champ_magnetique_p02_q2",
            "type": "mcq",
            "prompt": "Les sources de champ magnétique sont :",
            "options": [
              "Les charges électriques immobiles",
              "Les aimants, les courants et la Terre",
              "La lumière et la chaleur",
              "Les masses et la gravitation"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Les sources de champ magnétique sont les aimants, les courants électriques et la Terre ; une charge immobile ne crée pas de champ magnétique."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "propriete",
          "stepTitle": "La direction de B : celle de l'aiguille aimantée",
          "stepTheme": "La direction de B : celle de l'aiguille aimantée",
          "stepBadge": "La direction de B : celle de l'aiguille aimantée",
          "paragraphText": "La direction du vecteur B en un point M est celle de l'axe d'une aiguille aimantée placée en ce point.\nL'aiguille, libre de tourner, s'aligne spontanément sur cette direction.",
          "exercise": {
            "id": "terminale_c_physique_l06_champ_magnetique_p02_q3",
            "type": "mcq",
            "prompt": "La direction du vecteur champ magnétique en un point M est :",
            "options": [
              "Celle du fil conducteur le plus proche",
              "Toujours verticale",
              "Celle de l'axe d'une aiguille aimantée placée au point M",
              "Celle du rayon lumineux qui passe en M"
            ],
            "correctAnswerIndex": 2,
            "explanation": "La direction du champ en un point est celle de l'axe sud-nord d'une petite aiguille aimantée placée en ce point."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "propriete",
          "stepTitle": "Le sens de B : du sud vers le nord de l'aiguille",
          "stepTheme": "Le sens de B : du sud vers le nord de l'aiguille",
          "stepBadge": "Le sens de B : du sud vers le nord de l'aiguille",
          "paragraphText": "Le sens du vecteur B va du pôle sud vers le pôle nord de l'aiguille aimantée placée au point considéré.\nÀ l'intérieur d'un aimant, B va donc du sud vers le nord ; à l'extérieur, les lignes ressortent par le nord.",
          "exercise": {
            "id": "terminale_c_physique_l06_champ_magnetique_p02_q4",
            "type": "mcq",
            "prompt": "Le sens du vecteur champ magnétique est celui qui va :",
            "options": [
              "Du pôle nord vers le pôle sud de l'aiguille",
              "De l'est vers l'ouest",
              "Dans le sens du courant le plus proche",
              "Du pôle sud vers le pôle nord de l'aiguille aimantée"
            ],
            "correctAnswerIndex": 3,
            "explanation": "Le vecteur B⃗ va du pôle sud vers le pôle nord de l'aiguille aimantée placée au point considéré."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "propriete",
          "stepTitle": "La valeur de B : le tesla et le teslamètre",
          "stepTheme": "La valeur de B : le tesla et le teslamètre",
          "stepBadge": "La valeur de B : le tesla et le teslamètre",
          "paragraphText": "La valeur (ou norme) du champ magnétique se mesure en tesla, symbole T.\nL'appareil de mesure est le teslamètre, qui permet par exemple de relever B en fonction de I dans un solénoïde.",
          "exercise": {
            "id": "terminale_c_physique_l06_champ_magnetique_p02_q5",
            "type": "mcq",
            "prompt": "Le champ magnétique se mesure en tesla (T) à l'aide :",
            "options": [
              "D'un teslamètre",
              "D'un voltmètre",
              "D'un dynamomètre",
              "D'une boussole graduée en ampères"
            ],
            "correctAnswerIndex": 0,
            "explanation": "La valeur de B se mesure au teslamètre, en tesla (T)."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "piege",
          "stepTitle": "Le point d'application : tout point du champ",
          "stepTheme": "Le point d'application : tout point du champ",
          "stepBadge": "Le point d'application : tout point du champ",
          "paragraphText": "Piège : le vecteur B n'existe pas seulement au centre des dispositifs.\nSon point d'application peut être tout point M de l'espace où règne le champ : le champ est défini en tout point.",
          "exercise": {
            "id": "terminale_c_physique_l06_champ_magnetique_p02_q6",
            "type": "mcq",
            "prompt": "Le point d'application du vecteur champ magnétique B peut être :",
            "options": [
              "Uniquement le centre de l'aimant",
              "Tout point M de l'espace où règne le champ",
              "Uniquement la surface de la bobine",
              "Le pôle nord seulement"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Le champ magnétique est une grandeur définie en tout point de l'espace."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier les caractéristiques de B",
          "stepTheme": "Retenir : relier les caractéristiques de B",
          "stepBadge": "Retenir : relier les caractéristiques de B",
          "paragraphText": "Le vecteur champ magnétique se décrit comme tout vecteur : direction, sens, valeur.\nAvant de continuer, vérifie que tu sais comment on obtient chacune, de tête.",
          "exercise": {
            "id": "terminale_c_physique_l06_champ_magnetique_p02_relier",
            "type": "match",
            "prompt": "Vecteur champ magnétique B en un point M : relie chaque caractéristique à ce qui la donne.",
            "pairs": [
              {
                "left": "Direction de B en M",
                "right": "L'axe d'une aiguille aimantée placée en M"
              },
              {
                "left": "Sens de B",
                "right": "Du sud vers le nord de l'aiguille"
              },
              {
                "left": "Unité de B",
                "right": "Le tesla (T)"
              },
              {
                "left": "Appareil de mesure de B",
                "right": "Le teslamètre"
              }
            ],
            "explanation": "En M, B a la direction de l'axe de l'aiguille aimantée et va de son pôle sud vers son pôle nord. Sa valeur s'exprime en tesla (T) et se mesure au teslamètre."
          }
        }
      ],
      "exercises": [
        {
          "id": "terminale_c_physique_l06_champ_magnetique_p02_q1",
          "type": "mcq",
          "prompt": "Un espace champ magnétique est une région de l'espace :",
          "options": [
            "Dont les propriétés sont modifiées par un aimant ou un conducteur parcouru par un courant",
            "Totalement vide de matière",
            "Où la température est uniforme",
            "Traversée par la lumière uniquement"
          ],
          "correctAnswerIndex": 0,
          "explanation": "Un espace champ magnétique est une région dont les propriétés sont modifiées par un aimant ou par un courant."
        },
        {
          "id": "terminale_c_physique_l06_champ_magnetique_p02_q2",
          "type": "mcq",
          "prompt": "Les sources de champ magnétique sont :",
          "options": [
            "Les charges électriques immobiles",
            "Les aimants, les courants et la Terre",
            "La lumière et la chaleur",
            "Les masses et la gravitation"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Les sources de champ magnétique sont les aimants, les courants électriques et la Terre ; une charge immobile ne crée pas de champ magnétique."
        },
        {
          "id": "terminale_c_physique_l06_champ_magnetique_p02_q3",
          "type": "mcq",
          "prompt": "La direction du vecteur champ magnétique en un point M est :",
          "options": [
            "Celle du fil conducteur le plus proche",
            "Toujours verticale",
            "Celle de l'axe d'une aiguille aimantée placée au point M",
            "Celle du rayon lumineux qui passe en M"
          ],
          "correctAnswerIndex": 2,
          "explanation": "La direction du champ en un point est celle de l'axe sud-nord d'une petite aiguille aimantée placée en ce point."
        },
        {
          "id": "terminale_c_physique_l06_champ_magnetique_p02_q4",
          "type": "mcq",
          "prompt": "Le sens du vecteur champ magnétique est celui qui va :",
          "options": [
            "Du pôle nord vers le pôle sud de l'aiguille",
            "De l'est vers l'ouest",
            "Dans le sens du courant le plus proche",
            "Du pôle sud vers le pôle nord de l'aiguille aimantée"
          ],
          "correctAnswerIndex": 3,
          "explanation": "Le vecteur B⃗ va du pôle sud vers le pôle nord de l'aiguille aimantée placée au point considéré."
        },
        {
          "id": "terminale_c_physique_l06_champ_magnetique_p02_q5",
          "type": "mcq",
          "prompt": "Le champ magnétique se mesure en tesla (T) à l'aide :",
          "options": [
            "D'un teslamètre",
            "D'un voltmètre",
            "D'un dynamomètre",
            "D'une boussole graduée en ampères"
          ],
          "correctAnswerIndex": 0,
          "explanation": "La valeur de B se mesure au teslamètre, en tesla (T)."
        },
        {
          "id": "terminale_c_physique_l06_champ_magnetique_p02_q6",
          "type": "mcq",
          "prompt": "Le point d'application du vecteur champ magnétique B peut être :",
          "options": [
            "Uniquement le centre de l'aimant",
            "Tout point M de l'espace où règne le champ",
            "Uniquement la surface de la bobine",
            "Le pôle nord seulement"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Le champ magnétique est une grandeur définie en tout point de l'espace."
        },
        {
          "id": "terminale_c_physique_l06_champ_magnetique_p02_relier",
          "type": "match",
          "prompt": "Vecteur champ magnétique B en un point M : relie chaque caractéristique à ce qui la donne.",
          "pairs": [
            {
              "left": "Direction de B en M",
              "right": "L'axe d'une aiguille aimantée placée en M"
            },
            {
              "left": "Sens de B",
              "right": "Du sud vers le nord de l'aiguille"
            },
            {
              "left": "Unité de B",
              "right": "Le tesla (T)"
            },
            {
              "left": "Appareil de mesure de B",
              "right": "Le teslamètre"
            }
          ],
          "explanation": "En M, B a la direction de l'axe de l'aiguille aimantée et va de son pôle sud vers son pôle nord. Sa valeur s'exprime en tesla (T) et se mesure au teslamètre."
        }
      ]
    },
    {
      "id": "terminale_c_physique_l06_champ_magnetique_p03",
      "order": 3,
      "title": "Lignes de champ et spectres magnétiques",
      "summary": "Une ligne de champ est tangente en chaque point au vecteur B et orientée dans son sens ; leur ensemble forme le spectre magnétique.",
      "conceptExplanation": "Une ligne de champ est une courbe tangente, en chacun de ses points, au vecteur champ magnétique B, et orientée dans le même sens que B.\nUn spectre magnétique est l'ensemble des lignes de champ d'une source ; on connaît notamment ceux de l'aimant droit et de l'aimant en U.\nÀ l'extérieur d'un aimant, les lignes sortent par le pôle nord et rentrent par le pôle sud ; elles ne se coupent jamais.\nLe champ magnétique est une grandeur vectorielle — norme, direction et sens définis en tout point de l'espace — et sa présence se traduit notamment par la force de Lorentz sur les charges électriques en mouvement.",
      "keyRule": "Ligne de champ : tangente à B en tout point, orientée comme B ; lignes serrées = champ intense.",
      "formulas": [
        {
          "name": "Ligne de champ",
          "formula": "\\text{En tout point M de la ligne, } \\vec{B} \\text{ est tangent à la ligne et de même sens}",
          "note": "Le spectre est l'ensemble des lignes de champ d'une source."
        }
      ],
      "workedExample": {
        "title": "Lire un spectre d'aimant droit",
        "statement": "Sur le spectre d'un aimant droit, comment reconnaître le pôle nord et le sens du champ ?",
        "methodSteps": [
          "Les lignes de champ sortent de l'aimant par le pôle nord et y rentrent par le pôle sud.",
          "En un point quelconque, le vecteur B est tangent à la ligne qui y passe.",
          "L'orientation des lignes donne directement le sens de B."
        ],
        "conclusion": "À l'extérieur de l'aimant, les lignes de champ sortent par le pôle nord et rentrent par le pôle sud : le pôle nord est celui d'où partent les lignes, et le sens du champ est celui des flèches des lignes."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "definition",
          "stepTitle": "La définition d'une ligne de champ",
          "stepTheme": "La définition d'une ligne de champ",
          "stepBadge": "La définition d'une ligne de champ",
          "paragraphText": "• Ligne de champ : courbe tangente, en chacun de ses points, au vecteur champ magnétique B.\nElle est orientée dans le même sens que le vecteur B.",
          "exercise": {
            "id": "terminale_c_physique_l06_champ_magnetique_p03_q1",
            "type": "mcq",
            "prompt": "Une ligne de champ magnétique est une courbe :",
            "options": [
              "Perpendiculaire au vecteur B en tout point",
              "Qui relie les deux pôles en ligne droite",
              "Tangente en chacun de ses points au vecteur B et orientée dans le même sens que B",
              "Qui entoure les charges électriques immobiles"
            ],
            "correctAnswerIndex": 2,
            "explanation": "Une ligne de champ est tangente au vecteur B⃗ en chacun de ses points et orientée dans le sens de B⃗."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "definition",
          "stepTitle": "Le spectre magnétique",
          "stepTheme": "Le spectre magnétique",
          "stepBadge": "Le spectre magnétique",
          "paragraphText": "• Spectre magnétique : ensemble des lignes de champ d'une source donnée.\nOn connaît notamment les spectres de l'aimant droit et de l'aimant en U, que l'on visualise classiquement avec de la limaille de fer.",
          "exercise": {
            "id": "terminale_c_physique_l06_champ_magnetique_p03_q2",
            "type": "mcq",
            "prompt": "Un spectre magnétique est :",
            "options": [
              "L'ensemble des lignes de champ d'une source",
              "La liste des valeurs de B",
              "Un appareil de mesure",
              "Le graphique de B en fonction du temps"
            ],
            "correctAnswerIndex": 0,
            "explanation": "L'ensemble des lignes de champ d'une source forme son spectre magnétique."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "propriete",
          "stepTitle": "Le sens de parcours des lignes autour d'un aimant",
          "stepTheme": "Le sens de parcours des lignes autour d'un aimant",
          "stepBadge": "Le sens de parcours des lignes autour d'un aimant",
          "paragraphText": "À l'extérieur d'un aimant, les lignes de champ vont du pôle nord vers le pôle sud.\nÀ l'intérieur de l'aimant, elles reviennent du sud vers le nord : les lignes de champ sont des courbes fermées.",
          "exercise": {
            "id": "terminale_c_physique_l06_champ_magnetique_p03_q3",
            "type": "mcq",
            "prompt": "À l'extérieur d'un aimant, les lignes de champ sont orientées :",
            "options": [
              "Du pôle sud vers le pôle nord",
              "Du pôle nord vers le pôle sud",
              "Dans le sens horaire uniquement",
              "Elles n'ont pas d'orientation"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Elles sont orientées comme B, qui va du sud vers le nord à l'intérieur de l'aiguille ou de l'aimant, donc du nord vers le sud à l'extérieur."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "propriete",
          "stepTitle": "Deux lignes de champ ne se coupent jamais",
          "stepTheme": "Deux lignes de champ ne se coupent jamais",
          "stepBadge": "Deux lignes de champ ne se coupent jamais",
          "paragraphText": "En un point donné, le vecteur B est unique : il n'a qu'une direction et qu'un sens.\nDeux lignes de champ ne peuvent donc pas se croiser, sinon B aurait deux directions au point de croisement.",
          "exercise": {
            "id": "terminale_c_physique_l06_champ_magnetique_p03_q4",
            "type": "mcq",
            "prompt": "Deux lignes de champ magnétique peuvent-elles se couper ?",
            "options": [
              "Oui, aux pôles",
              "Oui, si le champ est intense",
              "Non, jamais : le vecteur B est unique en chaque point",
              "Oui, à l'intérieur du solénoïde"
            ],
            "correctAnswerIndex": 2,
            "explanation": "Au point de croisement, B devrait avoir deux directions différentes : impossible."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "propriete",
          "stepTitle": "Un champ vectoriel",
          "stepTheme": "Un champ vectoriel",
          "stepBadge": "Un champ vectoriel",
          "paragraphText": "Le champ magnétique est une grandeur ayant le caractère d'un champ vectoriel.\nEn chaque point, il est représenté par un vecteur.",
          "exercise": {
            "id": "terminale_c_physique_l06_champ_magnetique_p03_q5",
            "type": "mcq",
            "prompt": "Le champ magnétique est une grandeur vectorielle caractérisée par :",
            "options": [
              "Une norme seulement",
              "Une température et une pression",
              "Une masse et un volume",
              "Une norme, une direction et un sens, en tout point de l'espace"
            ],
            "correctAnswerIndex": 3,
            "explanation": "Le champ magnétique est un vecteur : il a, en tout point de l'espace, une norme, une direction et un sens."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "propriete",
          "stepTitle": "La force de Lorentz",
          "stepTheme": "La force de Lorentz",
          "stepBadge": "La force de Lorentz",
          "paragraphText": "La présence du champ magnétique se traduit par une force sur les charges électriques en mouvement : la force de Lorentz.",
          "exercise": {
            "id": "terminale_c_physique_l06_champ_magnetique_p03_q6",
            "type": "mcq",
            "prompt": "Le champ magnétique exerce la force de Lorentz sur :",
            "options": [
              "Les charges électriques en mouvement",
              "Les charges électriques immobiles",
              "Les masses au repos",
              "Les photons uniquement"
            ],
            "correctAnswerIndex": 0,
            "explanation": "La force de Lorentz n'agit que sur des charges en mouvement ; une charge immobile ne subit pas de force magnétique."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier les mots du spectre magnétique",
          "stepTheme": "Retenir : relier les mots du spectre magnétique",
          "stepBadge": "Retenir : relier les mots du spectre magnétique",
          "paragraphText": "Lignes de champ et spectres permettent de « voir » un champ magnétique.\nAvant de continuer, vérifie que tu sais relier chaque notion à sa propriété, de tête.",
          "exercise": {
            "id": "terminale_c_physique_l06_champ_magnetique_p03_relier",
            "type": "match",
            "prompt": "Lignes de champ : relie chaque notion à sa propriété.",
            "pairs": [
              {
                "left": "Ligne de champ",
                "right": "Tangente à B en chacun de ses points"
              },
              {
                "left": "Spectre magnétique",
                "right": "Ensemble des lignes de champ d'une source"
              },
              {
                "left": "À l'extérieur d'un aimant",
                "right": "Les lignes vont du nord vers le sud"
              },
              {
                "left": "Deux lignes de champ",
                "right": "Ne se coupent jamais"
              }
            ],
            "explanation": "Une ligne de champ est tangente à B et orientée comme lui ; le spectre est l'ensemble de ces lignes. Hors de l'aimant, elles vont du pôle nord vers le pôle sud. B étant unique en chaque point, deux lignes ne peuvent pas se croiser."
          }
        }
      ],
      "exercises": [
        {
          "id": "terminale_c_physique_l06_champ_magnetique_p03_q1",
          "type": "mcq",
          "prompt": "Une ligne de champ magnétique est une courbe :",
          "options": [
            "Perpendiculaire au vecteur B en tout point",
            "Qui relie les deux pôles en ligne droite",
            "Tangente en chacun de ses points au vecteur B et orientée dans le même sens que B",
            "Qui entoure les charges électriques immobiles"
          ],
          "correctAnswerIndex": 2,
          "explanation": "Une ligne de champ est tangente au vecteur B⃗ en chacun de ses points et orientée dans le sens de B⃗."
        },
        {
          "id": "terminale_c_physique_l06_champ_magnetique_p03_q2",
          "type": "mcq",
          "prompt": "Un spectre magnétique est :",
          "options": [
            "L'ensemble des lignes de champ d'une source",
            "La liste des valeurs de B",
            "Un appareil de mesure",
            "Le graphique de B en fonction du temps"
          ],
          "correctAnswerIndex": 0,
          "explanation": "L'ensemble des lignes de champ d'une source forme son spectre magnétique."
        },
        {
          "id": "terminale_c_physique_l06_champ_magnetique_p03_q3",
          "type": "mcq",
          "prompt": "À l'extérieur d'un aimant, les lignes de champ sont orientées :",
          "options": [
            "Du pôle sud vers le pôle nord",
            "Du pôle nord vers le pôle sud",
            "Dans le sens horaire uniquement",
            "Elles n'ont pas d'orientation"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Elles sont orientées comme B, qui va du sud vers le nord à l'intérieur de l'aiguille ou de l'aimant, donc du nord vers le sud à l'extérieur."
        },
        {
          "id": "terminale_c_physique_l06_champ_magnetique_p03_q4",
          "type": "mcq",
          "prompt": "Deux lignes de champ magnétique peuvent-elles se couper ?",
          "options": [
            "Oui, aux pôles",
            "Oui, si le champ est intense",
            "Non, jamais : le vecteur B est unique en chaque point",
            "Oui, à l'intérieur du solénoïde"
          ],
          "correctAnswerIndex": 2,
          "explanation": "Au point de croisement, B devrait avoir deux directions différentes : impossible."
        },
        {
          "id": "terminale_c_physique_l06_champ_magnetique_p03_q5",
          "type": "mcq",
          "prompt": "Le champ magnétique est une grandeur vectorielle caractérisée par :",
          "options": [
            "Une norme seulement",
            "Une température et une pression",
            "Une masse et un volume",
            "Une norme, une direction et un sens, en tout point de l'espace"
          ],
          "correctAnswerIndex": 3,
          "explanation": "Le champ magnétique est un vecteur : il a, en tout point de l'espace, une norme, une direction et un sens."
        },
        {
          "id": "terminale_c_physique_l06_champ_magnetique_p03_q6",
          "type": "mcq",
          "prompt": "Le champ magnétique exerce la force de Lorentz sur :",
          "options": [
            "Les charges électriques en mouvement",
            "Les charges électriques immobiles",
            "Les masses au repos",
            "Les photons uniquement"
          ],
          "correctAnswerIndex": 0,
          "explanation": "La force de Lorentz n'agit que sur des charges en mouvement ; une charge immobile ne subit pas de force magnétique."
        },
        {
          "id": "terminale_c_physique_l06_champ_magnetique_p03_relier",
          "type": "match",
          "prompt": "Lignes de champ : relie chaque notion à sa propriété.",
          "pairs": [
            {
              "left": "Ligne de champ",
              "right": "Tangente à B en chacun de ses points"
            },
            {
              "left": "Spectre magnétique",
              "right": "Ensemble des lignes de champ d'une source"
            },
            {
              "left": "À l'extérieur d'un aimant",
              "right": "Les lignes vont du nord vers le sud"
            },
            {
              "left": "Deux lignes de champ",
              "right": "Ne se coupent jamais"
            }
          ],
          "explanation": "Une ligne de champ est tangente à B et orientée comme lui ; le spectre est l'ensemble de ces lignes. Hors de l'aimant, elles vont du pôle nord vers le pôle sud. B étant unique en chaque point, deux lignes ne peuvent pas se croiser."
        }
      ]
    },
    {
      "id": "terminale_c_physique_l06_champ_magnetique_p04",
      "order": 4,
      "title": "Le solénoïde et son champ intérieur",
      "summary": "Dans un solénoïde long, le champ intérieur est uniforme, porté par l'axe ; son sens est donné par la règle du bonhomme d'Ampère.",
      "conceptExplanation": "Un solénoïde est une bobine dont la longueur L est au moins dix fois supérieure à son rayon (L ≥ 10·R).\nÀ l'intérieur d'un solénoïde infiniment long, le champ magnétique est uniforme : sa direction est celle de l'axe du solénoïde.\nSon sens est donné par la règle du bonhomme d'Ampère, ou par les règles de la main droite : le bonhomme, placé sur le fil de sorte que le courant entre par ses pieds et sorte par sa tête, tend le bras gauche dans le sens du vecteur champ.\nLes deux extrémités du solénoïde se comportent comme les pôles d'un aimant : la face par où sortent les lignes de champ est la face nord, l'autre est la face sud.",
      "keyRule": "Solénoïde : champ intérieur uniforme, direction = l'axe, sens = règle du bonhomme d'Ampère ; face de sortie des lignes = face nord.",
      "formulas": [
        {
          "name": "Condition de solénoïde",
          "formula": "L \\geq 10 \\times R",
          "note": "L longueur de la bobine, R son rayon : le solénoïde est dit long quand L est grand devant R."
        }
      ],
      "workedExample": {
        "title": "Nommer les faces d'un solénoïde",
        "statement": "Sur le schéma d'un solénoïde parcouru par un courant, comment identifier la face nord et la face sud ?",
        "methodSteps": [
          "On représente d'abord les lignes de champ à l'intérieur du solénoïde, parallèles à son axe.",
          "On oriente ces lignes avec la règle du bonhomme d'Ampère, selon le sens du courant.",
          "La face par laquelle les lignes sortent du solénoïde est la face nord ; celle par laquelle elles entrent est la face sud."
        ],
        "conclusion": "On détermine le sens de B⃗ à l'intérieur par la règle du bonhomme d'Ampère : la face par où sortent les lignes de champ est la face nord, celle par où elles entrent est la face sud."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "definition",
          "stepTitle": "La définition du solénoïde",
          "stepTheme": "La définition du solénoïde",
          "stepBadge": "La définition du solénoïde",
          "paragraphText": "• Solénoïde : bobine dont la longueur L est au moins dix fois supérieure à son rayon.\nC'est cette géométrie allongée qui garantit un champ intérieur sensiblement uniforme.",
          "exercise": {
            "id": "terminale_c_physique_l06_champ_magnetique_p04_q1",
            "type": "mcq",
            "prompt": "Un solénoïde est une bobine dont :",
            "options": [
              "La longueur est au moins 10 fois supérieure à son rayon",
              "Le rayon est 10 fois supérieur à la longueur",
              "Le nombre de spires est inférieur à 10",
              "La longueur est égale au diamètre"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Un solénoïde est une bobine dont la longueur est au moins dix fois son rayon (L ≥ 10·R)."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "propriete",
          "stepTitle": "Le champ intérieur est uniforme",
          "stepTheme": "Le champ intérieur est uniforme",
          "stepBadge": "Le champ intérieur est uniforme",
          "paragraphText": "À l'intérieur d'un solénoïde infiniment long, le champ magnétique est uniforme.\nSes lignes de champ y sont des droites parallèles à l'axe et régulièrement espacées.",
          "exercise": {
            "id": "terminale_c_physique_l06_champ_magnetique_p04_q2",
            "type": "mcq",
            "prompt": "À l'intérieur d'un long solénoïde parcouru par un courant, le champ magnétique est :",
            "options": [
              "Nul",
              "Uniforme",
              "Perpendiculaire à l'axe",
              "Maximal aux extrémités seulement"
            ],
            "correctAnswerIndex": 1,
            "explanation": "À l'intérieur d'un long solénoïde, B garde même direction, même sens et même valeur : le champ est uniforme."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "propriete",
          "stepTitle": "La direction : celle de l'axe",
          "stepTheme": "La direction : celle de l'axe",
          "stepBadge": "La direction : celle de l'axe",
          "paragraphText": "La direction du champ intérieur est celle de l'axe du solénoïde.\nUne aiguille aimantée placée au centre s'aligne donc sur cet axe.",
          "exercise": {
            "id": "terminale_c_physique_l06_champ_magnetique_p04_q3",
            "type": "mcq",
            "prompt": "À l'intérieur du solénoïde, la direction du vecteur B est :",
            "options": [
              "Celle des spires",
              "Radiale, vers l'extérieur",
              "Celle de l'axe du solénoïde",
              "Verticale dans tous les cas"
            ],
            "correctAnswerIndex": 2,
            "explanation": "Le champ intérieur a pour direction l'axe du solénoïde."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "methode",
          "stepTitle": "Le sens : la règle du bonhomme d'Ampère",
          "stepTheme": "Le sens : la règle du bonhomme d'Ampère",
          "stepBadge": "Le sens : la règle du bonhomme d'Ampère",
          "paragraphText": "Le bonhomme d'Ampère, placé sur le fil de sorte que le courant entre par ses pieds et sorte par sa tête, regarde vers l'intérieur du solénoïde.\nSon bras gauche tendu indique alors le sens du vecteur champ magnétique.",
          "exercise": {
            "id": "terminale_c_physique_l06_champ_magnetique_p04_q4",
            "type": "mcq",
            "prompt": "Dans la règle du bonhomme d'Ampère, le sens du vecteur champ est indiqué par :",
            "options": [
              "Le bras droit du bonhomme",
              "Ses pieds",
              "Sa tête",
              "Son bras gauche tendu, le courant entrant par ses pieds et sortant par sa tête"
            ],
            "correctAnswerIndex": 3,
            "explanation": "Le bonhomme d'Ampère, traversé par le courant des pieds vers la tête et regardant l'intérieur, tend le bras gauche dans le sens de B⃗ (on peut aussi utiliser la règle de la main droite)."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "propriete",
          "stepTitle": "Les faces nord et sud du solénoïde",
          "stepTheme": "Les faces nord et sud du solénoïde",
          "stepBadge": "Les faces nord et sud du solénoïde",
          "paragraphText": "Comme un aimant, le solénoïde possède une face nord et une face sud.\nLes lignes de champ sortent par la face nord et entrent par la face sud.",
          "exercise": {
            "id": "terminale_c_physique_l06_champ_magnetique_p04_q5",
            "type": "mcq",
            "prompt": "La face nord d'un solénoïde est celle :",
            "options": [
              "Par laquelle les lignes de champ sortent du solénoïde",
              "Par laquelle les lignes de champ entrent",
              "Qui est reliée à la borne négative",
              "Qui ne laisse passer aucune ligne"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Comme pour un aimant, les lignes de champ sortent par la face nord."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "piege",
          "stepTitle": "Inverser le courant inverse le champ",
          "stepTheme": "Inverser le courant inverse le champ",
          "stepBadge": "Inverser le courant inverse le champ",
          "paragraphText": "Piège : les faces nord et sud d'un solénoïde ne sont pas fixes comme celles d'un aimant permanent.\nSi l'on inverse le sens du courant, le bonhomme d'Ampère se retourne : le champ change de sens et les faces s'échangent.",
          "exercise": {
            "id": "terminale_c_physique_l06_champ_magnetique_p04_q6",
            "type": "mcq",
            "prompt": "Si l'on inverse le sens du courant dans un solénoïde :",
            "options": [
              "Le champ disparaît",
              "Le champ change de sens, et les faces nord et sud s'échangent",
              "La valeur du champ double",
              "Rien ne change"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Le sens de B est entièrement déterminé par celui du courant (règle du bonhomme d'Ampère)."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier les propriétés du solénoïde",
          "stepTheme": "Retenir : relier les propriétés du solénoïde",
          "stepBadge": "Retenir : relier les propriétés du solénoïde",
          "paragraphText": "Le solénoïde est la source de champ uniforme la plus utilisée au laboratoire.\nAvant de continuer, vérifie que tu connais ses propriétés, de tête.",
          "exercise": {
            "id": "terminale_c_physique_l06_champ_magnetique_p04_relier",
            "type": "match",
            "prompt": "Solénoïde parcouru par un courant : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "Solénoïde",
                "right": "Bobine de longueur L ≥ 10 R"
              },
              {
                "left": "Champ intérieur",
                "right": "Uniforme, parallèle à l'axe"
              },
              {
                "left": "Sens du champ intérieur",
                "right": "Règle du bonhomme d'Ampère"
              },
              {
                "left": "Face nord",
                "right": "Face par où sortent les lignes de champ"
              }
            ],
            "explanation": "Un solénoïde a une longueur au moins dix fois supérieure à son rayon ; son champ intérieur est uniforme et dirigé selon l'axe, avec un sens donné par le bonhomme d'Ampère. Les lignes sortent par la face nord et entrent par la face sud."
          }
        }
      ],
      "exercises": [
        {
          "id": "terminale_c_physique_l06_champ_magnetique_p04_q1",
          "type": "mcq",
          "prompt": "Un solénoïde est une bobine dont :",
          "options": [
            "La longueur est au moins 10 fois supérieure à son rayon",
            "Le rayon est 10 fois supérieur à la longueur",
            "Le nombre de spires est inférieur à 10",
            "La longueur est égale au diamètre"
          ],
          "correctAnswerIndex": 0,
          "explanation": "Un solénoïde est une bobine dont la longueur est au moins dix fois son rayon (L ≥ 10·R)."
        },
        {
          "id": "terminale_c_physique_l06_champ_magnetique_p04_q2",
          "type": "mcq",
          "prompt": "À l'intérieur d'un long solénoïde parcouru par un courant, le champ magnétique est :",
          "options": [
            "Nul",
            "Uniforme",
            "Perpendiculaire à l'axe",
            "Maximal aux extrémités seulement"
          ],
          "correctAnswerIndex": 1,
          "explanation": "À l'intérieur d'un long solénoïde, B garde même direction, même sens et même valeur : le champ est uniforme."
        },
        {
          "id": "terminale_c_physique_l06_champ_magnetique_p04_q3",
          "type": "mcq",
          "prompt": "À l'intérieur du solénoïde, la direction du vecteur B est :",
          "options": [
            "Celle des spires",
            "Radiale, vers l'extérieur",
            "Celle de l'axe du solénoïde",
            "Verticale dans tous les cas"
          ],
          "correctAnswerIndex": 2,
          "explanation": "Le champ intérieur a pour direction l'axe du solénoïde."
        },
        {
          "id": "terminale_c_physique_l06_champ_magnetique_p04_q4",
          "type": "mcq",
          "prompt": "Dans la règle du bonhomme d'Ampère, le sens du vecteur champ est indiqué par :",
          "options": [
            "Le bras droit du bonhomme",
            "Ses pieds",
            "Sa tête",
            "Son bras gauche tendu, le courant entrant par ses pieds et sortant par sa tête"
          ],
          "correctAnswerIndex": 3,
          "explanation": "Le bonhomme d'Ampère, traversé par le courant des pieds vers la tête et regardant l'intérieur, tend le bras gauche dans le sens de B⃗ (on peut aussi utiliser la règle de la main droite)."
        },
        {
          "id": "terminale_c_physique_l06_champ_magnetique_p04_q5",
          "type": "mcq",
          "prompt": "La face nord d'un solénoïde est celle :",
          "options": [
            "Par laquelle les lignes de champ sortent du solénoïde",
            "Par laquelle les lignes de champ entrent",
            "Qui est reliée à la borne négative",
            "Qui ne laisse passer aucune ligne"
          ],
          "correctAnswerIndex": 0,
          "explanation": "Comme pour un aimant, les lignes de champ sortent par la face nord."
        },
        {
          "id": "terminale_c_physique_l06_champ_magnetique_p04_q6",
          "type": "mcq",
          "prompt": "Si l'on inverse le sens du courant dans un solénoïde :",
          "options": [
            "Le champ disparaît",
            "Le champ change de sens, et les faces nord et sud s'échangent",
            "La valeur du champ double",
            "Rien ne change"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Le sens de B est entièrement déterminé par celui du courant (règle du bonhomme d'Ampère)."
        },
        {
          "id": "terminale_c_physique_l06_champ_magnetique_p04_relier",
          "type": "match",
          "prompt": "Solénoïde parcouru par un courant : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "Solénoïde",
              "right": "Bobine de longueur L ≥ 10 R"
            },
            {
              "left": "Champ intérieur",
              "right": "Uniforme, parallèle à l'axe"
            },
            {
              "left": "Sens du champ intérieur",
              "right": "Règle du bonhomme d'Ampère"
            },
            {
              "left": "Face nord",
              "right": "Face par où sortent les lignes de champ"
            }
          ],
          "explanation": "Un solénoïde a une longueur au moins dix fois supérieure à son rayon ; son champ intérieur est uniforme et dirigé selon l'axe, avec un sens donné par le bonhomme d'Ampère. Les lignes sortent par la face nord et entrent par la face sud."
        }
      ]
    },
    {
      "id": "terminale_c_physique_l06_champ_magnetique_p05",
      "order": 5,
      "title": "La valeur du champ dans un solénoïde : B = μ₀·n·I",
      "summary": "B = μ₀·(N/L)·I = μ₀·n·I, avec μ₀ = 4π × 10⁻⁷ SI : le champ est proportionnel à l'intensité et au nombre de spires par mètre.",
      "conceptExplanation": "La valeur du champ à l'intérieur d'un solénoïde est B = μ₀·(N/L)·I, où N est le nombre de spires, L la longueur et I l'intensité du courant.\nEn introduisant le nombre de spires par mètre n = N/L, on écrit plus simplement B = μ₀·n·I.\nLa constante μ₀ est la perméabilité du vide : μ₀ = 4π × 10⁻⁷ en unités SI.\nExemples : n = 1000 spires/m et I = 2,0 A donnent B = 2,5 × 10⁻³ T ; un champ de 12,0 mT sous 2,5 A correspond à n = 3819 spires/m, soit N = 3055 spires pour 80 cm, et doubler B (24 mT) exige de doubler le courant (I' = 5 A).",
      "keyRule": "B = μ₀·n·I : proportionnel à I et à n ; sans courant, pas de champ.",
      "formulas": [
        {
          "name": "Champ dans un solénoïde",
          "formula": "B = \\mu_0 \\frac{N}{L} I = \\mu_0 n I",
          "note": "μ₀ = 4π × 10⁻⁷ SI ; n = N/L en spires par mètre."
        }
      ],
      "workedExample": {
        "title": "Retrouver n, N puis I'",
        "statement": "Un solénoïde de longueur l = 80 cm, parcouru par I = 2,5 A, génère un champ B = 12,0 mT. Détermine n, puis N, puis l'intensité I' qui donnerait B = 24 mT.",
        "methodSteps": [
          "De B = μ₀·n·I, on tire n = 3819 spires/m.",
          "Le nombre total de spires est N = n·l = 3055 spires.",
          "B étant proportionnel à I, doubler B impose I' = 5 A."
        ],
        "conclusion": "n = B/(μ₀·I) = 12,0 × 10⁻³ / (4π × 10⁻⁷ × 2,5) ≈ 3819 spires/m ; N = n·l = 3819 × 0,80 ≈ 3055 spires ; B est proportionnel à I, donc pour 24 mT il faut I' = 2 × 2,5 = 5 A."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "propriete",
          "stepTitle": "La formule B = μ₀·n·I",
          "stepTheme": "La formule B = μ₀·n·I",
          "stepBadge": "La formule B = μ₀·n·I",
          "paragraphText": "La valeur du champ intérieur dépend de trois grandeurs : la perméabilité du vide, le nombre de spires par mètre et l'intensité.\nElle ne dépend ni du rayon du solénoïde, ni de la position à l'intérieur (champ uniforme).",
          "exercise": {
            "id": "terminale_c_physique_l06_champ_magnetique_p05_q1",
            "type": "mcq",
            "prompt": "La valeur du champ à l'intérieur d'un solénoïde est donnée par :",
            "options": [
              "$B = \\mu_0 n I$",
              "$B = \\mu_0 N L I$",
              "$B = n I/\\mu_0$",
              "$B = \\mu_0 n/I$"
            ],
            "correctAnswerIndex": 0,
            "explanation": "B = μ₀ n I, avec n le nombre de spires par mètre."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "propriete",
          "stepTitle": "La perméabilité du vide μ₀",
          "stepTheme": "La perméabilité du vide μ₀",
          "stepBadge": "La perméabilité du vide μ₀",
          "paragraphText": "La constante μ₀ vaut 4π × 10⁻⁷ en unités du Système International.\nC'est elle qui fixe l'échelle des champs créés par les courants dans le vide (ou dans l'air).",
          "exercise": {
            "id": "terminale_c_physique_l06_champ_magnetique_p05_q2",
            "type": "mcq",
            "prompt": "La perméabilité du vide vaut :",
            "options": [
              "μ₀ = 4π × 10⁷ SI",
              "μ₀ = 4π × 10⁻⁷ SI",
              "μ₀ = 1,6 × 10⁻¹⁹ SI",
              "μ₀ = 9 × 10⁹ SI"
            ],
            "correctAnswerIndex": 1,
            "explanation": "La perméabilité du vide vaut μ₀ = 4π × 10⁻⁷ SI."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "exemple",
          "stepTitle": "Un solénoïde de 1000 spires/m parcouru par 2 A",
          "stepTheme": "Un solénoïde de 1000 spires/m parcouru par 2 A",
          "stepBadge": "Un solénoïde de 1000 spires/m parcouru par 2 A",
          "paragraphText": "Exemple : pour un solénoïde de n = 1000 spires par mètre parcouru par I = 2,0 A, l'application de la formule donne un champ de l'ordre du millitesla.\nOn trouve B = μ₀·n·I = 4π × 10⁻⁷ × 1000 × 2 ≈ 2,5 × 10⁻³ T.",
          "exercise": {
            "id": "terminale_c_physique_l06_champ_magnetique_p05_q3",
            "type": "mcq",
            "prompt": "Le champ créé par un solénoïde de 1000 spires/m parcouru par 2,0 A vaut environ :",
            "options": [
              "2,5 T",
              "2,5 × 10⁻⁶ T",
              "2,5 × 10⁻³ T",
              "25 T"
            ],
            "correctAnswerIndex": 2,
            "explanation": "B = μ₀·n·I avec μ₀ = 4π × 10⁻⁷ : le résultat est de l'ordre de 2,5 mT."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "propriete",
          "stepTitle": "B est proportionnel à I",
          "stepTheme": "B est proportionnel à I",
          "stepBadge": "B est proportionnel à I",
          "paragraphText": "À solénoïde donné, n et μ₀ sont constants : B est donc proportionnel à l'intensité du courant.\nDoubler le courant double le champ : par exemple, passer de 12 mT à 24 mT exige de passer de 2,5 A à 5 A.",
          "exercise": {
            "id": "terminale_c_physique_l06_champ_magnetique_p05_q4",
            "type": "mcq",
            "prompt": "Pour doubler le champ dans un solénoïde donné, il faut :",
            "options": [
              "Doubler sa longueur",
              "Diviser le courant par deux",
              "Supprimer la moitié des spires",
              "Doubler l'intensité du courant"
            ],
            "correctAnswerIndex": 3,
            "explanation": "B = μ₀·n·I est proportionnel à I : pour doubler B, on double I."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "exemple",
          "stepTitle": "Le nombre de spires par mètre",
          "stepTheme": "Le nombre de spires par mètre",
          "stepBadge": "Le nombre de spires par mètre",
          "paragraphText": "Exemple : un solénoïde de 80 cm crée B = 12,0 mT sous I = 2,5 A ; on en déduit n = B/(μ₀·I) = 3819 spires/m.\nPour une longueur de 80 cm, cela représente un total de N = 3055 spires.",
          "exercise": {
            "id": "terminale_c_physique_l06_champ_magnetique_p05_q5",
            "type": "mcq",
            "prompt": "Un solénoïde parcouru par I = 2,5 A crée à l'intérieur un champ B = 12,0 mT (μ₀ = 4π × 10⁻⁷ SI). Son nombre de spires par mètre vaut environ :",
            "options": [
              "3819 spires/m",
              "1000 spires/m",
              "3055 spires/m",
              "1592 spires/m"
            ],
            "correctAnswerIndex": 0,
            "explanation": "n = B/(μ₀·I) = 0,012 / (4π × 10⁻⁷ × 2,5) ≈ 3819 spires/m."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "piege",
          "stepTitle": "Ne pas confondre n et N",
          "stepTheme": "Ne pas confondre n et N",
          "stepBadge": "Ne pas confondre n et N",
          "paragraphText": "Piège fréquent : N est le nombre total de spires, n le nombre de spires par mètre de longueur.\nIls sont reliés par n = N/L, et c'est n qui intervient dans B = μ₀·n·I ; oublier la division par L fausse le calcul d'un facteur L.",
          "exercise": {
            "id": "terminale_c_physique_l06_champ_magnetique_p05_q6",
            "type": "mcq",
            "prompt": "Le nombre de spires par mètre n d'un solénoïde de N spires et de longueur L est :",
            "options": [
              "n = N × L",
              "n = N/L",
              "n = L/N",
              "n = N − L"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Par définition, n = N/L (spires par mètre) ; inversement N = n·L."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier les termes de B = μ₀·n·I",
          "stepTheme": "Retenir : relier les termes de B = μ₀·n·I",
          "stepBadge": "Retenir : relier les termes de B = μ₀·n·I",
          "paragraphText": "La formule du champ dans un solénoïde contient trois grandeurs à bien distinguer.\nAvant de continuer, vérifie que tu sais ce que représente chaque symbole, de tête.",
          "exercise": {
            "id": "terminale_c_physique_l06_champ_magnetique_p05_relier",
            "type": "match",
            "prompt": "Champ dans un solénoïde, B = μ₀·n·I : relie chaque symbole à ce qu'il représente.",
            "pairs": [
              {
                "left": "B",
                "right": "Champ magnétique à l'intérieur (en T)"
              },
              {
                "left": "μ₀",
                "right": "Perméabilité du vide : 4π × 10⁻⁷ SI"
              },
              {
                "left": "n = N/L",
                "right": "Nombre de spires par mètre"
              },
              {
                "left": "N",
                "right": "Nombre total de spires"
              }
            ],
            "explanation": "B = μ₀·n·I donne le champ intérieur en tesla ; μ₀ = 4π × 10⁻⁷ SI ; n est le nombre de spires par mètre, à ne pas confondre avec N, le nombre total de spires : n = N/L."
          }
        }
      ],
      "exercises": [
        {
          "id": "terminale_c_physique_l06_champ_magnetique_p05_q1",
          "type": "mcq",
          "prompt": "La valeur du champ à l'intérieur d'un solénoïde est donnée par :",
          "options": [
            "$B = \\mu_0 n I$",
            "$B = \\mu_0 N L I$",
            "$B = n I/\\mu_0$",
            "$B = \\mu_0 n/I$"
          ],
          "correctAnswerIndex": 0,
          "explanation": "B = μ₀ n I, avec n le nombre de spires par mètre."
        },
        {
          "id": "terminale_c_physique_l06_champ_magnetique_p05_q2",
          "type": "mcq",
          "prompt": "La perméabilité du vide vaut :",
          "options": [
            "μ₀ = 4π × 10⁷ SI",
            "μ₀ = 4π × 10⁻⁷ SI",
            "μ₀ = 1,6 × 10⁻¹⁹ SI",
            "μ₀ = 9 × 10⁹ SI"
          ],
          "correctAnswerIndex": 1,
          "explanation": "La perméabilité du vide vaut μ₀ = 4π × 10⁻⁷ SI."
        },
        {
          "id": "terminale_c_physique_l06_champ_magnetique_p05_q3",
          "type": "mcq",
          "prompt": "Le champ créé par un solénoïde de 1000 spires/m parcouru par 2,0 A vaut environ :",
          "options": [
            "2,5 T",
            "2,5 × 10⁻⁶ T",
            "2,5 × 10⁻³ T",
            "25 T"
          ],
          "correctAnswerIndex": 2,
          "explanation": "B = μ₀·n·I avec μ₀ = 4π × 10⁻⁷ : le résultat est de l'ordre de 2,5 mT."
        },
        {
          "id": "terminale_c_physique_l06_champ_magnetique_p05_q4",
          "type": "mcq",
          "prompt": "Pour doubler le champ dans un solénoïde donné, il faut :",
          "options": [
            "Doubler sa longueur",
            "Diviser le courant par deux",
            "Supprimer la moitié des spires",
            "Doubler l'intensité du courant"
          ],
          "correctAnswerIndex": 3,
          "explanation": "B = μ₀·n·I est proportionnel à I : pour doubler B, on double I."
        },
        {
          "id": "terminale_c_physique_l06_champ_magnetique_p05_q5",
          "type": "mcq",
          "prompt": "Un solénoïde parcouru par I = 2,5 A crée à l'intérieur un champ B = 12,0 mT (μ₀ = 4π × 10⁻⁷ SI). Son nombre de spires par mètre vaut environ :",
          "options": [
            "3819 spires/m",
            "1000 spires/m",
            "3055 spires/m",
            "1592 spires/m"
          ],
          "correctAnswerIndex": 0,
          "explanation": "n = B/(μ₀·I) = 0,012 / (4π × 10⁻⁷ × 2,5) ≈ 3819 spires/m."
        },
        {
          "id": "terminale_c_physique_l06_champ_magnetique_p05_q6",
          "type": "mcq",
          "prompt": "Le nombre de spires par mètre n d'un solénoïde de N spires et de longueur L est :",
          "options": [
            "n = N × L",
            "n = N/L",
            "n = L/N",
            "n = N − L"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Par définition, n = N/L (spires par mètre) ; inversement N = n·L."
        },
        {
          "id": "terminale_c_physique_l06_champ_magnetique_p05_relier",
          "type": "match",
          "prompt": "Champ dans un solénoïde, B = μ₀·n·I : relie chaque symbole à ce qu'il représente.",
          "pairs": [
            {
              "left": "B",
              "right": "Champ magnétique à l'intérieur (en T)"
            },
            {
              "left": "μ₀",
              "right": "Perméabilité du vide : 4π × 10⁻⁷ SI"
            },
            {
              "left": "n = N/L",
              "right": "Nombre de spires par mètre"
            },
            {
              "left": "N",
              "right": "Nombre total de spires"
            }
          ],
          "explanation": "B = μ₀·n·I donne le champ intérieur en tesla ; μ₀ = 4π × 10⁻⁷ SI ; n est le nombre de spires par mètre, à ne pas confondre avec N, le nombre total de spires : n = N/L."
        }
      ]
    },
    {
      "id": "terminale_c_physique_l06_champ_magnetique_p06",
      "order": 6,
      "title": "Mesures et compositions de champs",
      "summary": "La courbe B = f(I) permet de déterminer n et N d'un solénoïde inconnu ; le champ terrestre se compose vectoriellement avec celui du solénoïde.",
      "conceptExplanation": "Exemple : on mesure B à l'intérieur d'un solénoïde pour plusieurs intensités : la courbe B = f(I) est une droite passant par l'origine, ce qui montre que B est proportionnel à I.\nLe coefficient de proportionnalité vaut k = 2 × 10⁻³ T/A ; par identification avec B = μ₀·n·I, on obtient n = 1592 spires/m, puis N = n·L = 637 spires pour L = 40 cm, soit environ 160 spires par couche pour un bobinage en 4 couches.\nAutre exemple : une aiguille placée au centre d'un solénoïde dévie de α = 30° sous l'effet combiné du champ du solénoïde et du champ magnétique terrestre Bh = 2 × 10⁻⁵ T, perpendiculaire à l'axe : le champ du solénoïde vaut B₀ = Bh·tan α = 1,15 × 10⁻⁵ T et le champ résultant 2,3 × 10⁻⁵ T.",
      "keyRule": "B = f(I) droite par l'origine ⇒ k = μ₀·n ; deux champs perpendiculaires se composent par Pythagore.",
      "formulas": [
        {
          "name": "Coefficient de proportionnalité",
          "formula": "k = \\mu_0 n \\quad \\text{donc} \\quad n = \\frac{k}{\\mu_0}",
          "note": "k est la pente de la droite B = f(I), en T/A."
        },
        {
          "name": "Composition avec le champ terrestre",
          "formula": "B_0 = B_h \\tan\\alpha \\quad ; \\quad B = \\sqrt{B_0^2 + B_h^2}",
          "note": "Cas où les deux champs sont perpendiculaires."
        }
      ],
      "workedExample": {
        "title": "Un solénoïde inconnu",
        "statement": "Un solénoïde de longueur L = 40 cm, bobiné en 4 couches, donne les mesures B = 1,00 mT pour I = 0,5 A, 2,00 mT pour 1 A, jusqu'à 5,95 mT pour 3 A. Détermine k, n, N et le nombre de spires par couche.",
        "methodSteps": [
          "La courbe B = f(I) est une droite par l'origine : B est proportionnel à I, de coefficient k = 2 × 10⁻³ T/A.",
          "Par identification avec μ₀·n, on trouve n = 1592 spires/m.",
          "N = n·L = 637 spires au total, soit environ 160 spires par couche."
        ],
        "conclusion": "Pente : k = B/I = 2,00 × 10⁻³ / 1 = 2 × 10⁻³ T/A. n = k/μ₀ = 2 × 10⁻³ / (4π × 10⁻⁷) ≈ 1592 spires/m. N = n·L = 1592 × 0,40 ≈ 637 spires, soit environ 637/4 ≈ 160 spires par couche."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "methode",
          "stepTitle": "La droite B = f(I) prouve la proportionnalité",
          "stepTheme": "La droite B = f(I) prouve la proportionnalité",
          "stepBadge": "La droite B = f(I) prouve la proportionnalité",
          "paragraphText": "Les points expérimentaux B = f(I) d'un solénoïde s'alignent sur une droite passant par l'origine.\nC'est la signature graphique d'une proportionnalité : B = k·I, avec k constant pour le solénoïde étudié.",
          "exercise": {
            "id": "terminale_c_physique_l06_champ_magnetique_p06_q1",
            "type": "mcq",
            "prompt": "La courbe B = f(I) d'un solénoïde est une droite passant par l'origine : cela montre que :",
            "options": [
              "B est proportionnel à I",
              "B est constant",
              "B diminue quand I augmente",
              "B est proportionnel au carré de I"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Une droite passant par l'origine traduit une proportionnalité : B = k·I."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "exemple",
          "stepTitle": "La situation : k, n et N",
          "stepTheme": "La situation : k, n et N",
          "stepBadge": "La situation : k, n et N",
          "paragraphText": "La pente de la droite vaut k = 2 × 10⁻³ T/A.\nL'identification k = μ₀·n donne n = 1592 spires/m, puis N = n·L = 637 spires pour L = 40 cm.",
          "exercise": {
            "id": "terminale_c_physique_l06_champ_magnetique_p06_q2",
            "type": "mcq",
            "prompt": "Un solénoïde de longueur L = 40 cm a une courbe B = f(I) de pente k = 2 × 10⁻³ T/A (μ₀ = 4π × 10⁻⁷ SI). Son nombre de spires par mètre et son nombre total de spires valent :",
            "options": [
              "n = 637 spires/m et N = 1592",
              "n = 1592 spires/m et N = 637",
              "n = 1000 spires/m et N = 400",
              "n = 3819 spires/m et N = 3055"
            ],
            "correctAnswerIndex": 1,
            "explanation": "n = k/μ₀ ≈ 1592 spires/m et N = n·L = 1592 × 0,4 ≈ 637 spires."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "exemple",
          "stepTitle": "Le nombre de spires par couche",
          "stepTheme": "Le nombre de spires par couche",
          "stepBadge": "Le nombre de spires par couche",
          "paragraphText": "Exemple : un bobinage de 637 spires est réparti sur quatre couches superposées.\nEn divisant le nombre total de spires par le nombre de couches, on obtient environ 160 spires par couche.",
          "exercise": {
            "id": "terminale_c_physique_l06_champ_magnetique_p06_q3",
            "type": "mcq",
            "prompt": "Un solénoïde compte 637 spires, bobinées en 4 couches identiques. Le nombre de spires par couche vaut environ :",
            "options": [
              "637 spires",
              "40 spires",
              "160 spires",
              "1592 spires"
            ],
            "correctAnswerIndex": 2,
            "explanation": "On répartit les 637 spires sur les 4 couches : 637 ÷ 4 ≈ 160 spires par couche."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "propriete",
          "stepTitle": "Sans courant, il reste le champ terrestre",
          "stepTheme": "Sans courant, il reste le champ terrestre",
          "stepBadge": "Sans courant, il reste le champ terrestre",
          "paragraphText": "Exemple : en l'absence de courant, une aiguille placée au centre d'un solénoïde indique la direction du seul champ présent.\nCe champ est le champ magnétique terrestre, de composante horizontale Bh = 2 × 10⁻⁵ T.",
          "exercise": {
            "id": "terminale_c_physique_l06_champ_magnetique_p06_q4",
            "type": "mcq",
            "prompt": "Une aiguille aimantée est placée au centre d'un solénoïde dans lequel ne passe aucun courant. Le champ qui l'oriente est :",
            "options": [
              "Le champ du solénoïde éteint",
              "Un champ nul",
              "Le champ électrique terrestre",
              "Le champ magnétique terrestre, Bh = 2 × 10⁻⁵ T"
            ],
            "correctAnswerIndex": 3,
            "explanation": "Sans courant, le solénoïde ne crée aucun champ : il ne reste que le champ magnétique terrestre (Bh ≈ 2 × 10⁻⁵ T)."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "propriete",
          "stepTitle": "La déviation de l'aiguille : une composition de champs",
          "stepTheme": "La déviation de l'aiguille : une composition de champs",
          "stepBadge": "La déviation de l'aiguille : une composition de champs",
          "paragraphText": "Quand le courant passe, l'aiguille s'aligne sur le champ résultant, somme vectorielle du champ terrestre et du champ du solénoïde.\nComme ils sont perpendiculaires, ils forment un triangle rectangle avec le champ résultant, d'où les relations en tan α et Pythagore.",
          "exercise": {
            "id": "terminale_c_physique_l06_champ_magnetique_p06_q5",
            "type": "mcq",
            "prompt": "Une aiguille placée au centre d'un solénoïde perpendiculaire au champ terrestre dévie quand on fait passer un courant. Elle dévie parce que :",
            "options": [
              "Le champ terrestre disparaît",
              "Le champ résultant, combinaison du champ terrestre et de celui du solénoïde, a changé de direction",
              "Le courant chauffe l'aiguille",
              "Le solénoïde devient un aimant permanent"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Le champ résultant est la somme vectorielle B⃗ = B⃗₀ + B⃗h : sa direction n'est plus celle du seul champ terrestre."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "exemple",
          "stepTitle": "Une aiguille déviée de 30°",
          "stepTheme": "Une aiguille déviée de 30°",
          "stepBadge": "Une aiguille déviée de 30°",
          "paragraphText": "Exemple : avec Bh = 2 × 10⁻⁵ T et une déviation de 30°, le champ du solénoïde vaut B₀ = Bh·tan α.\nOn obtient B₀ = 1,15 × 10⁻⁵ T, et un champ résultant de √(B₀² + Bh²) ≈ 2,3 × 10⁻⁵ T.",
          "exercise": {
            "id": "terminale_c_physique_l06_champ_magnetique_p06_q6",
            "type": "mcq",
            "prompt": "Au centre d'un solénoïde dont l'axe est perpendiculaire au champ terrestre (Bh = 2 × 10⁻⁵ T), une aiguille dévie de 30° quand le courant passe. Le champ créé par le solénoïde vaut environ :",
            "options": [
              "1,15 × 10⁻⁵ T",
              "2,3 × 10⁻⁵ T",
              "2 × 10⁻⁵ T",
              "1,57 × 10⁻² T"
            ],
            "correctAnswerIndex": 0,
            "explanation": "B₀ = Bh·tan(30°) = 1,15 × 10⁻⁵ T ; 2,3 × 10⁻⁵ T est le champ résultant, somme vectorielle des deux champs."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier mesures et compositions",
          "stepTheme": "Retenir : relier mesures et compositions",
          "stepBadge": "Retenir : relier mesures et compositions",
          "paragraphText": "Mesurer un champ ou composer deux champs : chaque résultat a sa formule.\nAvant de continuer, vérifie que tu sais à quoi correspond chacune, de tête.",
          "exercise": {
            "id": "terminale_c_physique_l06_champ_magnetique_p06_relier",
            "type": "match",
            "prompt": "Solénoïde et champ terrestre horizontal Bh : relie chaque écriture à ce qu'elle représente.",
            "pairs": [
              {
                "left": "Droite B = f(I) passant par l'origine",
                "right": "B est proportionnel à I"
              },
              {
                "left": "k = μ₀·n",
                "right": "La pente de la droite B = f(I)"
              },
              {
                "left": "B₀ = Bh·tan α",
                "right": "Le champ du solénoïde"
              },
              {
                "left": "√(B₀² + Bh²)",
                "right": "Le champ résultant"
              }
            ],
            "explanation": "Une droite passant par l'origine traduit B = k·I, et l'identification donne k = μ₀·n. Quand le champ du solénoïde B₀ est perpendiculaire à Bh, l'aiguille dévie de α : B₀ = Bh·tan α, et le champ résultant vaut √(B₀² + Bh²)."
          }
        }
      ],
      "exercises": [
        {
          "id": "terminale_c_physique_l06_champ_magnetique_p06_q1",
          "type": "mcq",
          "prompt": "La courbe B = f(I) d'un solénoïde est une droite passant par l'origine : cela montre que :",
          "options": [
            "B est proportionnel à I",
            "B est constant",
            "B diminue quand I augmente",
            "B est proportionnel au carré de I"
          ],
          "correctAnswerIndex": 0,
          "explanation": "Une droite passant par l'origine traduit une proportionnalité : B = k·I."
        },
        {
          "id": "terminale_c_physique_l06_champ_magnetique_p06_q2",
          "type": "mcq",
          "prompt": "Un solénoïde de longueur L = 40 cm a une courbe B = f(I) de pente k = 2 × 10⁻³ T/A (μ₀ = 4π × 10⁻⁷ SI). Son nombre de spires par mètre et son nombre total de spires valent :",
          "options": [
            "n = 637 spires/m et N = 1592",
            "n = 1592 spires/m et N = 637",
            "n = 1000 spires/m et N = 400",
            "n = 3819 spires/m et N = 3055"
          ],
          "correctAnswerIndex": 1,
          "explanation": "n = k/μ₀ ≈ 1592 spires/m et N = n·L = 1592 × 0,4 ≈ 637 spires."
        },
        {
          "id": "terminale_c_physique_l06_champ_magnetique_p06_q3",
          "type": "mcq",
          "prompt": "Un solénoïde compte 637 spires, bobinées en 4 couches identiques. Le nombre de spires par couche vaut environ :",
          "options": [
            "637 spires",
            "40 spires",
            "160 spires",
            "1592 spires"
          ],
          "correctAnswerIndex": 2,
          "explanation": "On répartit les 637 spires sur les 4 couches : 637 ÷ 4 ≈ 160 spires par couche."
        },
        {
          "id": "terminale_c_physique_l06_champ_magnetique_p06_q4",
          "type": "mcq",
          "prompt": "Une aiguille aimantée est placée au centre d'un solénoïde dans lequel ne passe aucun courant. Le champ qui l'oriente est :",
          "options": [
            "Le champ du solénoïde éteint",
            "Un champ nul",
            "Le champ électrique terrestre",
            "Le champ magnétique terrestre, Bh = 2 × 10⁻⁵ T"
          ],
          "correctAnswerIndex": 3,
          "explanation": "Sans courant, le solénoïde ne crée aucun champ : il ne reste que le champ magnétique terrestre (Bh ≈ 2 × 10⁻⁵ T)."
        },
        {
          "id": "terminale_c_physique_l06_champ_magnetique_p06_q5",
          "type": "mcq",
          "prompt": "Une aiguille placée au centre d'un solénoïde perpendiculaire au champ terrestre dévie quand on fait passer un courant. Elle dévie parce que :",
          "options": [
            "Le champ terrestre disparaît",
            "Le champ résultant, combinaison du champ terrestre et de celui du solénoïde, a changé de direction",
            "Le courant chauffe l'aiguille",
            "Le solénoïde devient un aimant permanent"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Le champ résultant est la somme vectorielle B⃗ = B⃗₀ + B⃗h : sa direction n'est plus celle du seul champ terrestre."
        },
        {
          "id": "terminale_c_physique_l06_champ_magnetique_p06_q6",
          "type": "mcq",
          "prompt": "Au centre d'un solénoïde dont l'axe est perpendiculaire au champ terrestre (Bh = 2 × 10⁻⁵ T), une aiguille dévie de 30° quand le courant passe. Le champ créé par le solénoïde vaut environ :",
          "options": [
            "1,15 × 10⁻⁵ T",
            "2,3 × 10⁻⁵ T",
            "2 × 10⁻⁵ T",
            "1,57 × 10⁻² T"
          ],
          "correctAnswerIndex": 0,
          "explanation": "B₀ = Bh·tan(30°) = 1,15 × 10⁻⁵ T ; 2,3 × 10⁻⁵ T est le champ résultant, somme vectorielle des deux champs."
        },
        {
          "id": "terminale_c_physique_l06_champ_magnetique_p06_relier",
          "type": "match",
          "prompt": "Solénoïde et champ terrestre horizontal Bh : relie chaque écriture à ce qu'elle représente.",
          "pairs": [
            {
              "left": "Droite B = f(I) passant par l'origine",
              "right": "B est proportionnel à I"
            },
            {
              "left": "k = μ₀·n",
              "right": "La pente de la droite B = f(I)"
            },
            {
              "left": "B₀ = Bh·tan α",
              "right": "Le champ du solénoïde"
            },
            {
              "left": "√(B₀² + Bh²)",
              "right": "Le champ résultant"
            }
          ],
          "explanation": "Une droite passant par l'origine traduit B = k·I, et l'identification donne k = μ₀·n. Quand le champ du solénoïde B₀ est perpendiculaire à Bh, l'aiguille dévie de α : B₀ = Bh·tan α, et le champ résultant vaut √(B₀² + Bh²)."
        }
      ]
    }
  ]
};
