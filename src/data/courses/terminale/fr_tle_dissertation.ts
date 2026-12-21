import type { CurriculumChapter } from '../../../lib/curriculum/types';

// Leçon reprise de ecole-ci.org — « La dissertation littéraire » (format v2 : mini-leçons de 5 à 8 étapes).
// Source : https://lyc.ecole-ci.org/course/view.php?id=3754
export const FR_TLE_EE_L01_DISSERTATION: CurriculumChapter = {
  "id": "terminale_a1_francais_ee_l01_dissertation_litteraire",
  "subjectId": "francais",
  "gradeLevel": "terminale_a1",
  "alsoForGrades": [
    "terminale_a2",
    "terminale_c",
    "terminale_d"
  ],
  "order": 1,
  "title": "Leçon 1 : La dissertation littéraire",
  "summary": "À partir de sujets sur la fonction de l'écrivain et sur le plaisir de lire, la leçon apprend à traiter une dissertation littéraire : analyser le sujet, rechercher les idées, élaborer un plan, puis rédiger le développement, l'introduction et la conclusion.",
  "contentVersion": 2,
  "source": "https://lyc.ecole-ci.org/course/view.php?id=3754",
  "points": [
    {
      "id": "terminale_a1_francais_ee_l01_dissertation_litteraire_p01",
      "order": 1,
      "title": "Analyser le sujet",
      "summary": "Distinguer l'information et la consigne, puis comprendre le sujet pour dégager sa problématique.",
      "conceptExplanation": "La dissertation littéraire est un sujet de réflexion qui porte sur un problème d'ordre littéraire touchant à la poésie, au théâtre, au roman.\nL'analyse du sujet consiste à distinguer, dans un premier temps, les différentes parties du sujet : l'information et la consigne. L'information est la partie du sujet qui contient le thème à développer et la thèse de l'auteur. La consigne est la tâche à accomplir : elle permet de choisir le type de plan à adopter dans le développement.\nPour comprendre le sujet, il faut déterminer le thème abordé à partir de l'analyse de l'information, identifier les mots ou expressions clés puis les expliquer en contexte, reformuler le sujet, et poser le problème que soulève le sujet, c'est-à-dire la problématique.\nDans le sujet de Le Clézio, tiré de L'extase matérielle de Jean Marie Le Clézio (1967), l'information est « l'écrivain est celui qui montre du doigt une parcelle du monde » : le thème est la fonction de l'écrivain, et la thèse est que l'écrivain montre du doigt une parcelle du monde.",
      "keyRule": "Avant toute recherche d'idées, distingue l'information et la consigne, explique les mots clés, reformule le sujet et pose la problématique.",
      "formulas": [],
      "workedExample": {
        "title": "Analyser un sujet sur l'univers poétique (Roland Barthes)",
        "statement": "Dans Le Degré zéro de l'écriture, Roland Barthes affirme : « L'univers poétique est rempli de tourments qui font des poètes des gens qui n'ont jamais souri. » Expliquez et discutez cette opinion. Relevez les composantes du sujet, le thème, la reformulation et la problématique.",
        "methodSteps": [
          "Composantes : l'information est l'univers poétique rempli de tourments qui font des poètes des gens qui n'ont jamais souri ; la consigne est « expliquez et discutez ».",
          "Thème abordé : la source de l'inspiration poétique.",
          "Reformulation de la thèse : le sujet semble confiner la poésie dans l'expression des sentiments douloureux qui fait du poète un être malheureux.",
          "Problématique : en quoi la souffrance fait-elle du poète un être malheureux ?",
          "Problématique, second aspect : la création poétique n'a-t-elle pas d'autres sources d'inspiration que la souffrance ?"
        ],
        "conclusion": "L'analyse complète donne le thème, la thèse reformulée et une problématique en deux questions, qui commande tout le devoir."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "definition",
          "stepTitle": "L'information du sujet",
          "stepTheme": "L'information du sujet",
          "stepBadge": "L'information du sujet",
          "paragraphText": "• Information : partie du sujet qui contient le thème à développer et la thèse de l'auteur.\nDans le sujet de Le Clézio, l'information est « l'écrivain est celui qui montre du doigt une parcelle du monde ».",
          "exercise": {
            "id": "terminale_a1_francais_ee_l01_dissertation_litteraire_p01_q1",
            "type": "fill_words",
            "prompt": "Dans un sujet de dissertation, l'information contient le thème à développer et la ___ de l'auteur.",
            "options": [
              "thèse",
              "biographie",
              "conclusion"
            ],
            "correctAnswerIndex": 0,
            "explanation": "La leçon définit l'information comme la partie du sujet qui contient le thème à développer et la thèse de l'auteur."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "definition",
          "stepTitle": "La consigne : expliquez et discutez",
          "stepTheme": "La consigne : expliquez et discutez",
          "stepBadge": "La consigne : expliquez et discutez",
          "paragraphText": "• Consigne : tâche à accomplir ; elle permet de choisir le type de plan à adopter dans le développement.\n« Expliquez » signifie étayer la thèse de l'auteur ; « discutez » signifie montrer les limites, les insuffisances de cette thèse.",
          "exercise": {
            "id": "terminale_a1_francais_ee_l01_dissertation_litteraire_p01_q2",
            "type": "fill_words",
            "prompt": "Dans la consigne « expliquez et discutez », discuter, c'est montrer les ___ de la thèse de l'auteur.",
            "options": [
              "limites",
              "exemples",
              "qualités"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Expliquer, c'est étayer la thèse ; discuter, c'est en montrer les limites et les insuffisances."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "methode",
          "stepTitle": "Expliquer les mots clés en contexte",
          "stepTheme": "Expliquer les mots clés en contexte",
          "stepBadge": "Expliquer les mots clés en contexte",
          "paragraphText": "Méthode : identifier les mots ou expressions clés du sujet, puis les expliquer en contexte.\nDans le sujet de Le Clézio (« l'écrivain est celui qui montre du doigt une parcelle du monde ») : l'écrivain est la personne qui écrit des œuvres littéraires ; montrer du doigt signifie présenter, exposer, dénoncer une situation ; une parcelle du monde désigne certains aspects, certaines réalités de la société.",
          "exercise": {
            "id": "terminale_a1_francais_ee_l01_dissertation_litteraire_p01_q3",
            "type": "true_false",
            "prompt": "Dans le sujet « L'écrivain est celui qui montre du doigt une parcelle du monde » (Jean Marie Le Clézio), « montrer du doigt » signifie présenter, exposer, dénoncer une situation.",
            "options": [
              "Vrai",
              "Faux"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Vrai : l'écrivain met à nu certaines réalités sociales."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "methode",
          "stepTitle": "Reformuler et poser la problématique",
          "stepTheme": "Reformuler et poser la problématique",
          "stepBadge": "Reformuler et poser la problématique",
          "paragraphText": "Méthode : après l'explication des mots clés, reformuler le sujet, puis poser le problème qu'il soulève.\nSujet 1 reformulé : le rôle de l'écrivain est de mettre à nu certaines réalités sociales. Problématique : quelle est la fonction de l'écrivain dans la société ? Est-ce son unique fonction ?",
          "exercise": {
            "id": "terminale_a1_francais_ee_l01_dissertation_litteraire_p01_q4",
            "type": "mcq",
            "prompt": "Sujet : « L'écrivain est celui qui montre du doigt une parcelle du monde » (Jean Marie Le Clézio, L'extase matérielle, 1967). Quelle est la bonne reformulation de ce sujet ?",
            "options": [
              "Le rôle de l'écrivain est de mettre à nu certaines réalités sociales",
              "Lire les romans procure du plaisir",
              "Le poète n'a jamais souri",
              "Le roman est une œuvre d'imagination en prose"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Après explication des mots clés — montrer du doigt : dénoncer ; parcelle du monde : certaines réalités de la société — le sujet se reformule ainsi."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "piege",
          "stepTitle": "Confondre information et consigne",
          "stepTheme": "Confondre information et consigne",
          "stepBadge": "Confondre information et consigne",
          "paragraphText": "Piège : prendre la citation de l'auteur pour la consigne, ou la consigne pour le thème.\nL'information porte le thème et la thèse ; la consigne dit le travail à faire, par exemple « expliquez et discutez ».",
          "exercise": {
            "id": "terminale_a1_francais_ee_l01_dissertation_litteraire_p01_q5",
            "type": "mcq",
            "prompt": "Sujet : « Lire les romans, c'est apprendre à se donner du plaisir » (Georges Sand). Expliquez et discutez cette affirmation. Laquelle de ces parties est la consigne ?",
            "options": [
              "« Lire les romans, c'est apprendre à se donner du plaisir »",
              "Le Roman, Édition du Seuil, 1971",
              "Le thème du plaisir de lire",
              "« Expliquez et discutez » cette affirmation"
            ],
            "correctAnswerIndex": 3,
            "explanation": "La consigne est la tâche à accomplir : expliquez et discutez. La citation de Georges Sand est l'information."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "exemple",
          "stepTitle": "Le sujet de Georges Sand analysé",
          "stepTheme": "Le sujet de Georges Sand analysé",
          "stepBadge": "Le sujet de Georges Sand analysé",
          "paragraphText": "Exemple d'application donné dans la leçon : pour le sujet de Georges Sand, l'information est « Lire les romans, c'est apprendre à se donner du plaisir ».\nLes mots clés y sont expliqués : le roman est une œuvre d'imagination constituée par un récit en prose d'une certaine longueur ; le plaisir est un sentiment, une sensation agréable, un divertissement. Problématique : en quoi la lecture d'un roman procure-t-elle du plaisir au lecteur ? Le roman n'a-t-il pas d'autres effets sur le lecteur ?",
          "exercise": {
            "id": "terminale_a1_francais_ee_l01_dissertation_litteraire_p01_q6",
            "type": "mcq",
            "prompt": "Dans le sujet « Lire les romans, c'est apprendre à se donner du plaisir » (Georges Sand), le mot « plaisir » s'explique comme :",
            "options": [
              "Une œuvre d'imagination en prose",
              "Un sentiment, une sensation agréable, un divertissement",
              "La fonction de l'écrivain",
              "Une parcelle du monde"
            ],
            "correctAnswerIndex": 1,
            "explanation": "En contexte, le plaisir est un sentiment, une sensation agréable, un divertissement : c'est ce que la lecture des romans procure selon Georges Sand."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier l'analyse du sujet",
          "stepTheme": "Retenir : relier l'analyse du sujet",
          "stepBadge": "Retenir : relier l'analyse du sujet",
          "paragraphText": "Avant de chercher des idées, on analyse le sujet.\nAvant de continuer, vérifie que tu sais relier chaque élément à ce qui lui correspond, de tête.",
          "exercise": {
            "id": "terminale_a1_francais_ee_l01_dissertation_litteraire_p01_relier",
            "type": "match",
            "prompt": "Analyser un sujet de dissertation littéraire : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "Information du sujet",
                "right": "Le thème et la thèse de l'auteur"
              },
              {
                "left": "Consigne du sujet",
                "right": "La tâche ; elle oriente le plan"
              },
              {
                "left": "Mots clés",
                "right": "Expliqués en contexte"
              },
              {
                "left": "Après l'explication des mots clés",
                "right": "Reformuler et poser la problématique"
              }
            ],
            "explanation": "L'information porte le thème et la thèse de l'auteur ; la consigne dit la tâche et permet de choisir le plan. On explique les mots clés en contexte, puis on reformule le sujet et on pose le problème qu'il soulève. Ne confonds pas la citation et la consigne."
          }
        }
      ],
      "exercises": [
        {
          "id": "terminale_a1_francais_ee_l01_dissertation_litteraire_p01_q1",
          "type": "fill_words",
          "prompt": "Dans un sujet de dissertation, l'information contient le thème à développer et la ___ de l'auteur.",
          "options": [
            "thèse",
            "biographie",
            "conclusion"
          ],
          "correctAnswerIndex": 0,
          "explanation": "La leçon définit l'information comme la partie du sujet qui contient le thème à développer et la thèse de l'auteur."
        },
        {
          "id": "terminale_a1_francais_ee_l01_dissertation_litteraire_p01_q2",
          "type": "fill_words",
          "prompt": "Dans la consigne « expliquez et discutez », discuter, c'est montrer les ___ de la thèse de l'auteur.",
          "options": [
            "limites",
            "exemples",
            "qualités"
          ],
          "correctAnswerIndex": 0,
          "explanation": "Expliquer, c'est étayer la thèse ; discuter, c'est en montrer les limites et les insuffisances."
        },
        {
          "id": "terminale_a1_francais_ee_l01_dissertation_litteraire_p01_q3",
          "type": "true_false",
          "prompt": "Dans le sujet « L'écrivain est celui qui montre du doigt une parcelle du monde » (Jean Marie Le Clézio), « montrer du doigt » signifie présenter, exposer, dénoncer une situation.",
          "options": [
            "Vrai",
            "Faux"
          ],
          "correctAnswerIndex": 0,
          "explanation": "Vrai : l'écrivain met à nu certaines réalités sociales."
        },
        {
          "id": "terminale_a1_francais_ee_l01_dissertation_litteraire_p01_q4",
          "type": "mcq",
          "prompt": "Sujet : « L'écrivain est celui qui montre du doigt une parcelle du monde » (Jean Marie Le Clézio, L'extase matérielle, 1967). Quelle est la bonne reformulation de ce sujet ?",
          "options": [
            "Le rôle de l'écrivain est de mettre à nu certaines réalités sociales",
            "Lire les romans procure du plaisir",
            "Le poète n'a jamais souri",
            "Le roman est une œuvre d'imagination en prose"
          ],
          "correctAnswerIndex": 0,
          "explanation": "Après explication des mots clés — montrer du doigt : dénoncer ; parcelle du monde : certaines réalités de la société — le sujet se reformule ainsi."
        },
        {
          "id": "terminale_a1_francais_ee_l01_dissertation_litteraire_p01_q5",
          "type": "mcq",
          "prompt": "Sujet : « Lire les romans, c'est apprendre à se donner du plaisir » (Georges Sand). Expliquez et discutez cette affirmation. Laquelle de ces parties est la consigne ?",
          "options": [
            "« Lire les romans, c'est apprendre à se donner du plaisir »",
            "Le Roman, Édition du Seuil, 1971",
            "Le thème du plaisir de lire",
            "« Expliquez et discutez » cette affirmation"
          ],
          "correctAnswerIndex": 3,
          "explanation": "La consigne est la tâche à accomplir : expliquez et discutez. La citation de Georges Sand est l'information."
        },
        {
          "id": "terminale_a1_francais_ee_l01_dissertation_litteraire_p01_q6",
          "type": "mcq",
          "prompt": "Dans le sujet « Lire les romans, c'est apprendre à se donner du plaisir » (Georges Sand), le mot « plaisir » s'explique comme :",
          "options": [
            "Une œuvre d'imagination en prose",
            "Un sentiment, une sensation agréable, un divertissement",
            "La fonction de l'écrivain",
            "Une parcelle du monde"
          ],
          "correctAnswerIndex": 1,
          "explanation": "En contexte, le plaisir est un sentiment, une sensation agréable, un divertissement : c'est ce que la lecture des romans procure selon Georges Sand."
        },
        {
          "id": "terminale_a1_francais_ee_l01_dissertation_litteraire_p01_relier",
          "type": "match",
          "prompt": "Analyser un sujet de dissertation littéraire : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "Information du sujet",
              "right": "Le thème et la thèse de l'auteur"
            },
            {
              "left": "Consigne du sujet",
              "right": "La tâche ; elle oriente le plan"
            },
            {
              "left": "Mots clés",
              "right": "Expliqués en contexte"
            },
            {
              "left": "Après l'explication des mots clés",
              "right": "Reformuler et poser la problématique"
            }
          ],
          "explanation": "L'information porte le thème et la thèse de l'auteur ; la consigne dit la tâche et permet de choisir le plan. On explique les mots clés en contexte, puis on reformule le sujet et on pose le problème qu'il soulève. Ne confonds pas la citation et la consigne."
        }
      ]
    },
    {
      "id": "terminale_a1_francais_ee_l01_dissertation_litteraire_p02",
      "order": 2,
      "title": "Rechercher les idées",
      "summary": "Trouver, pêle-mêle, les arguments et les exemples qui répondent au problème posé par le sujet.",
      "conceptExplanation": "La recherche des idées consiste à trouver des arguments pêle-mêle qui répondent au problème posé par le sujet. Cette étape se fait sans que les idées ne soient ordonnées.\nPour éviter de faire un hors-sujet, il faut se rappeler la thèse, la problématique du sujet et le champ de recherche des idées. En fonction de l'orientation — champ de recherche des exemples : roman, poésie, théâtre ou même la littérature — il faut se rappeler les œuvres lues ou étudiées qui traitent du problème relevé dans l'analyse du sujet.\nPour le sujet de Le Clézio, la leçon trouve notamment : l'écrivain expose des aspects néfastes des pratiques socio-culturelles (Rebelle de Fatou Keïta, dénonciation de l'excision) ; il est le défenseur des victimes de discriminations ou d'injustices sociales (Le vieux nègre et la médaille de Ferdinand Oyono, à travers Méka) ; il dénonce les abus des pouvoirs politiques (Les Châtiments de Victor Hugo) ; il dénonce les travers sociaux (Dom Juan de Molière et le libertinage des nobles).",
      "keyRule": "Cherche les idées pêle-mêle, mais garde toujours sous les yeux la thèse, la problématique et le champ de recherche pour éviter le hors-sujet.",
      "formulas": [],
      "workedExample": {
        "title": "Rechercher les idées du sujet de Barthes",
        "statement": "Pour le sujet de Roland Barthes (« L'univers poétique est rempli de tourments qui font des poètes des gens qui n'ont jamais souri »), rappelle le problème posé, puis recherche les idées liées à cette problématique.",
        "methodSteps": [
          "Le problème posé est celui de l'inspiration poétique.",
          "Côté souffrance : la souffrance causée par les situations difficiles de la vie.",
          "Côté souffrance : la souffrance causée par les angoisses existentielles.",
          "Côté souffrance : la souffrance causée par les guerres.",
          "Autres sources possibles : la beauté inspire le poète, l'amour inspire le poète, la nature est une source d'inspiration."
        ],
        "conclusion": "La recherche fournit, sans ordre, des idées des deux côtés de la problématique : la souffrance et les autres sources d'inspiration."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "definition",
          "stepTitle": "Des arguments pêle-mêle",
          "stepTheme": "Des arguments pêle-mêle",
          "stepBadge": "Des arguments pêle-mêle",
          "paragraphText": "• Recherche des idées : étape qui consiste à trouver des arguments pêle-mêle qui répondent au problème posé par le sujet.\nÀ ce stade, les idées ne sont pas encore ordonnées : l'ordre viendra avec l'élaboration du plan.",
          "exercise": {
            "id": "terminale_a1_francais_ee_l01_dissertation_litteraire_p02_q1",
            "type": "fill_words",
            "prompt": "La recherche des idées se fait d'abord ___, sans ordonner les arguments.",
            "options": [
              "pêle-mêle",
              "au propre",
              "par ordre"
            ],
            "correctAnswerIndex": 0,
            "explanation": "La leçon précise que cette étape se fait sans que les idées ne soient ordonnées."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "methode",
          "stepTitle": "Éviter le hors-sujet",
          "stepTheme": "Éviter le hors-sujet",
          "stepBadge": "Éviter le hors-sujet",
          "paragraphText": "Méthode : pour éviter de faire un hors-sujet, se rappeler trois repères pendant la recherche.\n• La thèse du sujet\n• La problématique du sujet\n• Le champ de recherche des idées",
          "exercise": {
            "id": "terminale_a1_francais_ee_l01_dissertation_litteraire_p02_q2",
            "type": "mcq",
            "prompt": "Pour éviter le hors-sujet pendant la recherche des idées, il faut se rappeler :",
            "options": [
              "Uniquement les œuvres préférées",
              "La thèse, la problématique et le champ de recherche des idées",
              "Le nombre de paragraphes à rédiger",
              "La conclusion du devoir"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Ce sont les trois repères indiqués par la leçon pour rester dans le sujet."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "propriete",
          "stepTitle": "Le champ de recherche des exemples",
          "stepTheme": "Le champ de recherche des exemples",
          "stepBadge": "Le champ de recherche des exemples",
          "paragraphText": "Le champ de recherche des exemples oriente le choix des œuvres : roman, poésie, théâtre ou même la littérature en général.\nIl faut alors se rappeler les œuvres lues ou étudiées qui traitent du problème relevé dans l'analyse du sujet.",
          "exercise": {
            "id": "terminale_a1_francais_ee_l01_dissertation_litteraire_p02_q3",
            "type": "fill_words",
            "prompt": "Les exemples se cherchent parmi les œuvres lues ou ___ qui traitent du problème du sujet.",
            "options": [
              "étudiées",
              "inventées",
              "interdites"
            ],
            "correctAnswerIndex": 0,
            "explanation": "La recherche s'appuie sur les œuvres lues ou étudiées qui traitent du problème relevé dans l'analyse."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "exemple",
          "stepTitle": "Dénoncer les injustices : Oyono",
          "stepTheme": "Dénoncer les injustices : Oyono",
          "stepBadge": "Dénoncer les injustices : Oyono",
          "paragraphText": "Exemple de la recherche pour le sujet de Le Clézio : l'écrivain est le défenseur des victimes de discriminations ou d'injustices sociales.\nIllustration : Le vieux nègre et la médaille de Ferdinand Oyono met à nu les injustices subies par les Noirs pendant la colonisation, à travers le personnage de Méka.",
          "exercise": {
            "id": "terminale_a1_francais_ee_l01_dissertation_litteraire_p02_q4",
            "type": "mcq",
            "prompt": "Pour expliquer l'affirmation de Le Clézio « L'écrivain est celui qui montre du doigt une parcelle du monde », on cite Le vieux nègre et la médaille de Ferdinand Oyono. Ce roman illustre :",
            "options": [
              "Le plaisir de lire un roman",
              "La défense des victimes de discriminations ou d'injustices sociales",
              "La recherche du beau",
              "Le divertissement du lecteur"
            ],
            "correctAnswerIndex": 1,
            "explanation": "L'œuvre d'Oyono met à nu, à travers Méka, les injustices subies par les Noirs pendant la colonisation."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "piege",
          "stepTitle": "Ordonner trop tôt ou partir hors champ",
          "stepTheme": "Ordonner trop tôt ou partir hors champ",
          "stepBadge": "Ordonner trop tôt ou partir hors champ",
          "paragraphText": "Piège : vouloir déjà classer et rédiger pendant la recherche, ou puiser des exemples hors du champ indiqué par le sujet.\nLa recherche livre des idées en vrac, dans le champ du sujet ; le classement est l'étape suivante, celle du plan.",
          "exercise": {
            "id": "terminale_a1_francais_ee_l01_dissertation_litteraire_p02_q5",
            "type": "true_false",
            "prompt": "Pendant la recherche des idées, chercher des exemples sans rapport avec le problème du sujet est une bonne habitude.",
            "options": [
              "Vrai",
              "Faux"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Faux : c'est une erreur qui mène au hors-sujet ; on garde en tête la thèse, la problématique et le champ de recherche."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "exemple",
          "stepTitle": "Rebelle et Dom Juan dans la recherche",
          "stepTheme": "Rebelle et Dom Juan dans la recherche",
          "stepBadge": "Rebelle et Dom Juan dans la recherche",
          "paragraphText": "Deux autres idées trouvées pour le sujet de Le Clézio : l'écrivain expose les aspects néfastes des pratiques socio-culturelles, comme l'excision dénoncée dans Rebelle de Fatou Keïta.\nIl dénonce aussi les travers sociaux : Dom Juan de Molière expose le libertinage dont font preuve les nobles de la société française du XVIIe siècle.",
          "exercise": {
            "id": "terminale_a1_francais_ee_l01_dissertation_litteraire_p02_q6",
            "type": "mcq",
            "prompt": "Pour expliquer l'affirmation de Le Clézio « L'écrivain est celui qui montre du doigt une parcelle du monde », on cite Rebelle de Fatou Keïta. Ce roman sert à illustrer :",
            "options": [
              "Le divertissement du lecteur",
              "L'expression de l'amour",
              "La beauté du style",
              "La dénonciation de l'excision, pratique culturelle odieuse"
            ],
            "correctAnswerIndex": 3,
            "explanation": "Rebelle illustre l'exposition des aspects néfastes des pratiques socio-culturelles : la dénonciation de l'excision des filles."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier la recherche des idées",
          "stepTheme": "Retenir : relier la recherche des idées",
          "stepBadge": "Retenir : relier la recherche des idées",
          "paragraphText": "On cherche librement, mais sans quitter le sujet.\nAvant de continuer, vérifie que tu sais relier chaque élément à ce qui lui correspond, de tête.",
          "exercise": {
            "id": "terminale_a1_francais_ee_l01_dissertation_litteraire_p02_relier",
            "type": "match",
            "prompt": "Rechercher les idées d'une dissertation : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "Recherche des idées",
                "right": "Arguments trouvés pêle-mêle"
              },
              {
                "left": "Repères contre le hors-sujet",
                "right": "Thèse, problématique, champ de recherche"
              },
              {
                "left": "Champ de recherche",
                "right": "Oriente le choix des œuvres"
              },
              {
                "left": "Classer et rédiger pendant la recherche",
                "right": "Trop tôt : c'est une erreur"
              }
            ],
            "explanation": "On trouve d'abord des arguments pêle-mêle. Pour éviter le hors-sujet, on garde sous les yeux la thèse, la problématique et le champ de recherche, qui dit dans quelles œuvres puiser (roman, poésie, théâtre…). Le classement viendra au moment du plan."
          }
        }
      ],
      "exercises": [
        {
          "id": "terminale_a1_francais_ee_l01_dissertation_litteraire_p02_q1",
          "type": "fill_words",
          "prompt": "La recherche des idées se fait d'abord ___, sans ordonner les arguments.",
          "options": [
            "pêle-mêle",
            "au propre",
            "par ordre"
          ],
          "correctAnswerIndex": 0,
          "explanation": "La leçon précise que cette étape se fait sans que les idées ne soient ordonnées."
        },
        {
          "id": "terminale_a1_francais_ee_l01_dissertation_litteraire_p02_q2",
          "type": "mcq",
          "prompt": "Pour éviter le hors-sujet pendant la recherche des idées, il faut se rappeler :",
          "options": [
            "Uniquement les œuvres préférées",
            "La thèse, la problématique et le champ de recherche des idées",
            "Le nombre de paragraphes à rédiger",
            "La conclusion du devoir"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Ce sont les trois repères indiqués par la leçon pour rester dans le sujet."
        },
        {
          "id": "terminale_a1_francais_ee_l01_dissertation_litteraire_p02_q3",
          "type": "fill_words",
          "prompt": "Les exemples se cherchent parmi les œuvres lues ou ___ qui traitent du problème du sujet.",
          "options": [
            "étudiées",
            "inventées",
            "interdites"
          ],
          "correctAnswerIndex": 0,
          "explanation": "La recherche s'appuie sur les œuvres lues ou étudiées qui traitent du problème relevé dans l'analyse."
        },
        {
          "id": "terminale_a1_francais_ee_l01_dissertation_litteraire_p02_q4",
          "type": "mcq",
          "prompt": "Pour expliquer l'affirmation de Le Clézio « L'écrivain est celui qui montre du doigt une parcelle du monde », on cite Le vieux nègre et la médaille de Ferdinand Oyono. Ce roman illustre :",
          "options": [
            "Le plaisir de lire un roman",
            "La défense des victimes de discriminations ou d'injustices sociales",
            "La recherche du beau",
            "Le divertissement du lecteur"
          ],
          "correctAnswerIndex": 1,
          "explanation": "L'œuvre d'Oyono met à nu, à travers Méka, les injustices subies par les Noirs pendant la colonisation."
        },
        {
          "id": "terminale_a1_francais_ee_l01_dissertation_litteraire_p02_q5",
          "type": "true_false",
          "prompt": "Pendant la recherche des idées, chercher des exemples sans rapport avec le problème du sujet est une bonne habitude.",
          "options": [
            "Vrai",
            "Faux"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Faux : c'est une erreur qui mène au hors-sujet ; on garde en tête la thèse, la problématique et le champ de recherche."
        },
        {
          "id": "terminale_a1_francais_ee_l01_dissertation_litteraire_p02_q6",
          "type": "mcq",
          "prompt": "Pour expliquer l'affirmation de Le Clézio « L'écrivain est celui qui montre du doigt une parcelle du monde », on cite Rebelle de Fatou Keïta. Ce roman sert à illustrer :",
          "options": [
            "Le divertissement du lecteur",
            "L'expression de l'amour",
            "La beauté du style",
            "La dénonciation de l'excision, pratique culturelle odieuse"
          ],
          "correctAnswerIndex": 3,
          "explanation": "Rebelle illustre l'exposition des aspects néfastes des pratiques socio-culturelles : la dénonciation de l'excision des filles."
        },
        {
          "id": "terminale_a1_francais_ee_l01_dissertation_litteraire_p02_relier",
          "type": "match",
          "prompt": "Rechercher les idées d'une dissertation : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "Recherche des idées",
              "right": "Arguments trouvés pêle-mêle"
            },
            {
              "left": "Repères contre le hors-sujet",
              "right": "Thèse, problématique, champ de recherche"
            },
            {
              "left": "Champ de recherche",
              "right": "Oriente le choix des œuvres"
            },
            {
              "left": "Classer et rédiger pendant la recherche",
              "right": "Trop tôt : c'est une erreur"
            }
          ],
          "explanation": "On trouve d'abord des arguments pêle-mêle. Pour éviter le hors-sujet, on garde sous les yeux la thèse, la problématique et le champ de recherche, qui dit dans quelles œuvres puiser (roman, poésie, théâtre…). Le classement viendra au moment du plan."
        }
      ]
    },
    {
      "id": "terminale_a1_francais_ee_l01_dissertation_litteraire_p03",
      "order": 3,
      "title": "Élaborer un plan",
      "summary": "Regrouper les idées convergentes, les hiérarchiser et choisir le plan imposé par la consigne.",
      "conceptExplanation": "Pour réussir l'élaboration du plan, il faut regrouper toutes les idées convergentes et trouver des titres correspondants. Il faut aussi hiérarchiser ces idées, c'est-à-dire les classer selon un ordre logique et d'importance.\nL'élaboration du plan est fonction du verbe de la consigne. En se référant à la consigne « expliquez et discutez », le plan qui s'impose est le plan dialectique. La thèse est la justification de la pensée de l'auteur ; l'antithèse présente les limites ou les insuffisances de la thèse.\nPour le sujet de Le Clézio, la thèse — le rôle de l'écrivain consiste à dénoncer certaines tares sociales — se déploie sur les plans politique (mauvaise gouvernance, abus du pouvoir), social (inégalités, injustices), culturel (pratiques culturelles néfastes, désorganisation de la structure culturelle locale) et dans la critique des mœurs. Après la transition — peut-on confiner l'écrivain dans l'unique fonction de dénonciateur ? — l'antithèse présente les autres rôles assignés à l'écrivain : expression des sentiments personnels, divertissement, recherche du beau et de l'esthétique.",
      "keyRule": "Regroupe les idées convergentes, hiérarchise-les, et laisse la consigne choisir le plan : « expliquez et discutez » impose le plan dialectique.",
      "formulas": [],
      "workedExample": {
        "title": "Élaborer le plan de la thèse du sujet de Barthes",
        "statement": "Élabore le plan détaillé de la thèse du sujet de Barthes : « L'univers poétique est rempli de tourments qui font des poètes des gens qui n'ont jamais souri. »",
        "methodSteps": [
          "Grande idée 1 : la souffrance causée par les situations difficiles de la vie — perte d'un être cher (Les Contemplations de Victor Hugo, qui pleure sa fille Léopoldine), amour malheureux (Les Nuits d'Alfred de Musset), amour impossible (Phèdre de Jean Racine).",
          "Grande idée 2 : la souffrance causée par les angoisses existentielles — fuite du temps (« Le Lac » de Lamartine), mal de vivre (le « Spleen » dans Les Fleurs du mal de Baudelaire).",
          "Grande idée 2, suite : la souffrance morale provoquée par les guerres (« Le Dormeur du Val » d'Arthur Rimbaud, guerre franco-prussienne de 1870)."
        ],
        "conclusion": "Les idées de la recherche, regroupées par convergence, forment un plan de thèse en deux grandes parties illustrées."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "definition",
          "stepTitle": "Regrouper et hiérarchiser",
          "stepTheme": "Regrouper et hiérarchiser",
          "stepBadge": "Regrouper et hiérarchiser",
          "paragraphText": "• Élaboration du plan : regrouper toutes les idées convergentes et trouver des titres correspondants.\nIl faut aussi hiérarchiser ces idées, c'est-à-dire les classer selon un ordre logique et d'importance.",
          "exercise": {
            "id": "terminale_a1_francais_ee_l01_dissertation_litteraire_p03_q1",
            "type": "mcq",
            "prompt": "Élaborer un plan consiste d'abord à :",
            "options": [
              "Rédiger les paragraphes dans l'ordre venu",
              "Regrouper les idées convergentes et les hiérarchiser selon un ordre logique et d'importance",
              "Écrire la conclusion du devoir",
              "Choisir les citations de l'introduction"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Ce sont les deux opérations définies par la leçon : regroupement des idées convergentes et hiérarchisation."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "methode",
          "stepTitle": "Le plan dépend de la consigne",
          "stepTheme": "Le plan dépend de la consigne",
          "stepBadge": "Le plan dépend de la consigne",
          "paragraphText": "Méthode : l'élaboration du plan est fonction du verbe de la consigne.\nAvec « expliquez et discutez », le plan qui s'impose est le plan dialectique, en thèse puis antithèse.",
          "exercise": {
            "id": "terminale_a1_francais_ee_l01_dissertation_litteraire_p03_q2",
            "type": "fill_words",
            "prompt": "Avec la consigne « expliquez et discutez », le plan qui s'impose est le plan ___.",
            "options": [
              "dialectique",
              "analytique",
              "thématique"
            ],
            "correctAnswerIndex": 0,
            "explanation": "La leçon rattache le plan dialectique à la consigne « expliquez et discutez » : expliquer relève de la thèse, discuter de l'antithèse."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "definition",
          "stepTitle": "Thèse et antithèse",
          "stepTheme": "Thèse et antithèse",
          "stepBadge": "Thèse et antithèse",
          "paragraphText": "• Thèse : justification de la pensée de l'auteur.\n• Antithèse : partie qui présente les limites ou les insuffisances de la thèse.\nDans le sujet de Le Clézio, la thèse soutient que l'écrivain dénonce des tares sociales ; l'antithèse présente ses autres rôles.",
          "exercise": {
            "id": "terminale_a1_francais_ee_l01_dissertation_litteraire_p03_q3",
            "type": "fill_words",
            "prompt": "Dans un plan dialectique, l'___ présente les limites ou les insuffisances de la thèse.",
            "options": [
              "antithèse",
              "introduction",
              "ouverture"
            ],
            "correctAnswerIndex": 0,
            "explanation": "La thèse justifie la pensée ; l'antithèse en présente les limites ou les insuffisances."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "piege",
          "stepTitle": "Un plan qui reste une liste d'idées",
          "stepTheme": "Un plan qui reste une liste d'idées",
          "stepBadge": "Un plan qui reste une liste d'idées",
          "paragraphText": "Piège : recopier la recherche pêle-mêle en guise de plan.\nSans regroupement par convergence, sans titres et sans hiérarchie, il n'y a pas de plan, seulement une liste désordonnée.",
          "exercise": {
            "id": "terminale_a1_francais_ee_l01_dissertation_litteraire_p03_q4",
            "type": "mcq",
            "prompt": "Quel défaut fait échouer l'élaboration du plan ?",
            "options": [
              "Donner des titres aux regroupements d'idées",
              "Classer les idées par ordre logique",
              "Garder les idées convergentes ensemble",
              "Recopier les idées pêle-mêle sans les regrouper ni les hiérarchiser"
            ],
            "correctAnswerIndex": 3,
            "explanation": "Un plan suppose des regroupements titrés et hiérarchisés ; la liste pêle-mêle est l'étape précédente, celle de la recherche."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "exemple",
          "stepTitle": "La thèse du sujet de Le Clézio : dénoncer",
          "stepTheme": "La thèse du sujet de Le Clézio : dénoncer",
          "stepBadge": "La thèse du sujet de Le Clézio : dénoncer",
          "paragraphText": "Exemple : la thèse du sujet de Le Clézio classe la dénonciation sur plusieurs plans.\n• Plan politique : mauvaise gouvernance (Tribaliques d'Henri Lopes), abus du pouvoir (Les Châtiments de Victor Hugo)\n• Plan social : inégalités (Ville cruelle d'Eza Boto), injustices (Le vieux nègre et la médaille)\n• Plan culturel : pratiques néfastes (Rebelle) et critique des mœurs (Dom Juan)",
          "exercise": {
            "id": "terminale_a1_francais_ee_l01_dissertation_litteraire_p03_q5",
            "type": "mcq",
            "prompt": "Pour montrer que l'écrivain « montre du doigt une parcelle du monde » (Le Clézio), le plan de la thèse classe la dénonciation sur plusieurs plans. Où ranger Tribaliques d'Henri Lopes ?",
            "options": [
              "Dans la recherche du beau",
              "Dans le divertissement",
              "Sur le plan politique, pour la mauvaise gouvernance",
              "Dans l'expression des sentiments personnels"
            ],
            "correctAnswerIndex": 2,
            "explanation": "Tribaliques dénonce détournements des deniers publics et corruption des dirigeants : c'est le plan politique de la thèse."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "exemple",
          "stepTitle": "L'antithèse du sujet de Le Clézio : d'autres rôles",
          "stepTheme": "L'antithèse du sujet de Le Clézio : d'autres rôles",
          "stepBadge": "L'antithèse du sujet de Le Clézio : d'autres rôles",
          "paragraphText": "Exemple : après la transition « peut-on confiner l'écrivain dans l'unique fonction de dénonciateur ? », l'antithèse présente les autres rôles de l'écrivain.\n• Expression des sentiments personnels : l'amour (Phèdre de Racine, « À une passante » de Baudelaire), la haine (Les Frasques d'Ebinto)\n• Divertissement : comique et humour (L'Avare de Molière), évasion et rêve (L'Île aux trésors de Stevenson)\n• Recherche du beau et de l'esthétique : le style, la beauté typographique (Calligrammes d'Apollinaire)",
          "exercise": {
            "id": "terminale_a1_francais_ee_l01_dissertation_litteraire_p03_q6",
            "type": "true_false",
            "prompt": "Dans une dissertation sur le rôle de l'écrivain, L'Île aux trésors de Stevenson peut illustrer l'évasion et le rêve, c'est-à-dire le rôle de divertissement de l'écrivain.",
            "options": [
              "Vrai",
              "Faux"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Vrai : ce roman d'aventures sert d'exemple dans l'antithèse : l'écrivain ne fait pas que dénoncer, il fait aussi rêver."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier le plan",
          "stepTheme": "Retenir : relier le plan",
          "stepBadge": "Retenir : relier le plan",
          "paragraphText": "Le plan regroupe, hiérarchise, et suit la consigne.\nAvant de continuer, vérifie que tu sais relier chaque élément à ce qui lui correspond, de tête.",
          "exercise": {
            "id": "terminale_a1_francais_ee_l01_dissertation_litteraire_p03_relier",
            "type": "match",
            "prompt": "Élaborer le plan d'une dissertation : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "« Expliquez et discutez »",
                "right": "Plan dialectique"
              },
              {
                "left": "Thèse",
                "right": "Justifie la pensée de l'auteur"
              },
              {
                "left": "Antithèse",
                "right": "Montre les limites de la thèse"
              },
              {
                "left": "Idées convergentes",
                "right": "Regroupées sous un même titre"
              }
            ],
            "explanation": "On regroupe les idées convergentes sous des titres et on les hiérarchise. Le verbe de la consigne choisit le plan : « expliquez et discutez » impose le plan dialectique. La thèse justifie la pensée de l'auteur ; l'antithèse en montre les limites."
          }
        }
      ],
      "exercises": [
        {
          "id": "terminale_a1_francais_ee_l01_dissertation_litteraire_p03_q1",
          "type": "mcq",
          "prompt": "Élaborer un plan consiste d'abord à :",
          "options": [
            "Rédiger les paragraphes dans l'ordre venu",
            "Regrouper les idées convergentes et les hiérarchiser selon un ordre logique et d'importance",
            "Écrire la conclusion du devoir",
            "Choisir les citations de l'introduction"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Ce sont les deux opérations définies par la leçon : regroupement des idées convergentes et hiérarchisation."
        },
        {
          "id": "terminale_a1_francais_ee_l01_dissertation_litteraire_p03_q2",
          "type": "fill_words",
          "prompt": "Avec la consigne « expliquez et discutez », le plan qui s'impose est le plan ___.",
          "options": [
            "dialectique",
            "analytique",
            "thématique"
          ],
          "correctAnswerIndex": 0,
          "explanation": "La leçon rattache le plan dialectique à la consigne « expliquez et discutez » : expliquer relève de la thèse, discuter de l'antithèse."
        },
        {
          "id": "terminale_a1_francais_ee_l01_dissertation_litteraire_p03_q3",
          "type": "fill_words",
          "prompt": "Dans un plan dialectique, l'___ présente les limites ou les insuffisances de la thèse.",
          "options": [
            "antithèse",
            "introduction",
            "ouverture"
          ],
          "correctAnswerIndex": 0,
          "explanation": "La thèse justifie la pensée ; l'antithèse en présente les limites ou les insuffisances."
        },
        {
          "id": "terminale_a1_francais_ee_l01_dissertation_litteraire_p03_q4",
          "type": "mcq",
          "prompt": "Quel défaut fait échouer l'élaboration du plan ?",
          "options": [
            "Donner des titres aux regroupements d'idées",
            "Classer les idées par ordre logique",
            "Garder les idées convergentes ensemble",
            "Recopier les idées pêle-mêle sans les regrouper ni les hiérarchiser"
          ],
          "correctAnswerIndex": 3,
          "explanation": "Un plan suppose des regroupements titrés et hiérarchisés ; la liste pêle-mêle est l'étape précédente, celle de la recherche."
        },
        {
          "id": "terminale_a1_francais_ee_l01_dissertation_litteraire_p03_q5",
          "type": "mcq",
          "prompt": "Pour montrer que l'écrivain « montre du doigt une parcelle du monde » (Le Clézio), le plan de la thèse classe la dénonciation sur plusieurs plans. Où ranger Tribaliques d'Henri Lopes ?",
          "options": [
            "Dans la recherche du beau",
            "Dans le divertissement",
            "Sur le plan politique, pour la mauvaise gouvernance",
            "Dans l'expression des sentiments personnels"
          ],
          "correctAnswerIndex": 2,
          "explanation": "Tribaliques dénonce détournements des deniers publics et corruption des dirigeants : c'est le plan politique de la thèse."
        },
        {
          "id": "terminale_a1_francais_ee_l01_dissertation_litteraire_p03_q6",
          "type": "true_false",
          "prompt": "Dans une dissertation sur le rôle de l'écrivain, L'Île aux trésors de Stevenson peut illustrer l'évasion et le rêve, c'est-à-dire le rôle de divertissement de l'écrivain.",
          "options": [
            "Vrai",
            "Faux"
          ],
          "correctAnswerIndex": 0,
          "explanation": "Vrai : ce roman d'aventures sert d'exemple dans l'antithèse : l'écrivain ne fait pas que dénoncer, il fait aussi rêver."
        },
        {
          "id": "terminale_a1_francais_ee_l01_dissertation_litteraire_p03_relier",
          "type": "match",
          "prompt": "Élaborer le plan d'une dissertation : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "« Expliquez et discutez »",
              "right": "Plan dialectique"
            },
            {
              "left": "Thèse",
              "right": "Justifie la pensée de l'auteur"
            },
            {
              "left": "Antithèse",
              "right": "Montre les limites de la thèse"
            },
            {
              "left": "Idées convergentes",
              "right": "Regroupées sous un même titre"
            }
          ],
          "explanation": "On regroupe les idées convergentes sous des titres et on les hiérarchise. Le verbe de la consigne choisit le plan : « expliquez et discutez » impose le plan dialectique. La thèse justifie la pensée de l'auteur ; l'antithèse en montre les limites."
        }
      ]
    },
    {
      "id": "terminale_a1_francais_ee_l01_dissertation_litteraire_p04",
      "order": 4,
      "title": "Rédiger le développement",
      "summary": "Rédiger chaque idée en paragraphe argumentatif selon un schéma rigoureux, avec des transitions.",
      "conceptExplanation": "La rédaction du développement demande beaucoup de rigueur. Chaque idée constitue une sous-partie du développement. Ce développement doit être présenté en paragraphes argumentatifs, et chaque paragraphe doit obéir au schéma suivant : présentation de l'idée directrice ; explication ou démonstration de l'idée directrice ; insertion et explication de l'exemple ; phrase conclusive et annonce de l'argument suivant.\nUne transition est nécessaire pour passer d'une grande partie du développement à une autre : elle consiste à résumer brièvement ce qui précède et à annoncer ce qui va suivre.\nLa rédaction collective de la leçon applique ce schéma au sujet de Le Clézio : au plan politique, la mauvaise gouvernance se reconnaît aux détournements des deniers publics et à la corruption (Tribaliques d'Henri Lopes, Les Voix dans le vent de Bernard Dadié et le roi Nahoubou 1er) ; au plan social, les inégalités sont évoquées dans Ville cruelle d'Eza Boto, avec le « tanga nord » d'une minorité de riches opposé au « tanga sud » d'une majorité pauvre, et les injustices frappent Méka dans Le vieux nègre et la médaille.",
      "keyRule": "Chaque paragraphe suit le même schéma : idée directrice, explication, exemple inséré et expliqué, phrase conclusive qui annonce la suite.",
      "formulas": [],
      "workedExample": {
        "title": "Rédiger le premier argument du sujet de Barthes",
        "statement": "En rappelant le schéma du paragraphe argumentatif, rédige le premier argument de la thèse de Barthes sur les tourments des poètes : le poète tire son inspiration des souffrances causées par les situations difficiles de la vie.",
        "methodSteps": [
          "Présentation de l'argument : le poète tire sa source d'inspiration de ses expériences de souffrances causées par des situations difficiles de la vie.",
          "Premier appui : la perte d'un être cher — Victor Hugo s'inspire de la disparition de sa fille dans « Demain dès l'aube », extrait des Contemplations, et exprime sa douleur.",
          "Deuxième appui : l'amour malheureux — Alfred de Musset évoque dans Les Nuits sa séparation d'avec sa bien-aimée.",
          "Troisième appui : l'amour impossible — dans Phèdre de Jean Racine, Phèdre éprouve un amour interdit pour Hippolyte, son beau-fils.",
          "Phrase conclusive : cette souffrance dont s'inspire le poète s'étend à d'autres aspects, ce qui annonce l'argument suivant."
        ],
        "conclusion": "Le paragraphe rédigé suit le schéma : idée présentée, exemples insérés et expliqués, conclusion qui enchaîne."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "definition",
          "stepTitle": "Le paragraphe argumentatif",
          "stepTheme": "Le paragraphe argumentatif",
          "stepBadge": "Le paragraphe argumentatif",
          "paragraphText": "• Paragraphe argumentatif : unité du développement construite autour d'une idée, qui constitue une sous-partie du développement.\nLe développement entier est présenté en paragraphes argumentatifs et demande beaucoup de rigueur.",
          "exercise": {
            "id": "terminale_a1_francais_ee_l01_dissertation_litteraire_p04_q1",
            "type": "mcq",
            "prompt": "Dans le développement, chaque idée constitue :",
            "options": [
              "Une phrase de l'introduction",
              "Une sous-partie du développement, traitée en paragraphe argumentatif",
              "Un centre d'intérêt du commentaire",
              "Une partie de la conclusion"
            ],
            "correctAnswerIndex": 1,
            "explanation": "La leçon pose que chaque idée constitue une sous-partie du développement, rédigée en paragraphe argumentatif."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "methode",
          "stepTitle": "Le schéma en quatre temps",
          "stepTheme": "Le schéma en quatre temps",
          "stepBadge": "Le schéma en quatre temps",
          "paragraphText": "Méthode : chaque paragraphe obéit au schéma suivant.\n• Présentation de l'idée directrice\n• Explication ou démonstration de l'idée directrice\n• Insertion et explication de l'exemple\n• Phrase conclusive et annonce de l'argument suivant",
          "exercise": {
            "id": "terminale_a1_francais_ee_l01_dissertation_litteraire_p04_q2",
            "type": "mcq",
            "prompt": "Quel est le troisième temps du schéma du paragraphe argumentatif ?",
            "options": [
              "La présentation de l'idée directrice",
              "La phrase conclusive",
              "L'insertion et l'explication de l'exemple",
              "L'annonce du plan"
            ],
            "correctAnswerIndex": 2,
            "explanation": "L'ordre du schéma est : présenter l'idée, l'expliquer ou la démontrer, insérer et expliquer l'exemple, conclure en annonçant la suite."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "methode",
          "stepTitle": "La transition entre grandes parties",
          "stepTheme": "La transition entre grandes parties",
          "stepBadge": "La transition entre grandes parties",
          "paragraphText": "Méthode : une transition est nécessaire pour passer d'une grande partie du développement à une autre.\nElle consiste à résumer brièvement ce qui précède et à annoncer ce qui va suivre.",
          "exercise": {
            "id": "terminale_a1_francais_ee_l01_dissertation_litteraire_p04_q3",
            "type": "fill_words",
            "prompt": "La transition résume brièvement ce qui précède et ___ ce qui va suivre.",
            "options": [
              "annonce",
              "efface",
              "répète"
            ],
            "correctAnswerIndex": 0,
            "explanation": "C'est la définition de la transition donnée par la leçon : résumé de ce qui précède, annonce de ce qui suit."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "exemple",
          "stepTitle": "Le paragraphe politique du sujet de Le Clézio",
          "stepTheme": "Le paragraphe politique du sujet de Le Clézio",
          "stepBadge": "Le paragraphe politique du sujet de Le Clézio",
          "paragraphText": "Exemple de rédaction collective : au plan politique, la mauvaise gouvernance se reconnaît par les détournements des deniers publics et la corruption.\nTribaliques d'Henri Lopes est l'expression d'un réquisitoire contre ces maux qui minent les sociétés africaines modernes ; Les Voix dans le vent de Bernard Dadié présente le roi Nahoubou 1er dans ses excès d'abus de pouvoir.",
          "exercise": {
            "id": "terminale_a1_francais_ee_l01_dissertation_litteraire_p04_q4",
            "type": "mcq",
            "prompt": "Dans la rédaction collective, Nahoubou 1er est le roi présenté dans :",
            "options": [
              "Ville cruelle d'Eza Boto",
              "Les Châtiments de Victor Hugo",
              "Rebelle de Fatou Keïta",
              "Les Voix dans le vent de Bernard Dadié"
            ],
            "correctAnswerIndex": 3,
            "explanation": "Le roi Nahoubou 1er, avec ses excès d'abus de pouvoir matérialisés par de nombreux rituels, figure dans Les Voix dans le vent de Bernard Dadié."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "piege",
          "stepTitle": "Un exemple cité sans explication",
          "stepTheme": "Un exemple cité sans explication",
          "stepBadge": "Un exemple cité sans explication",
          "paragraphText": "Piège : aligner le nom d'une œuvre sans l'insérer dans le raisonnement ni l'expliquer.\nLe schéma exige l'insertion et l'explication de l'exemple : l'exemple doit prouver l'idée directrice du paragraphe.",
          "exercise": {
            "id": "terminale_a1_francais_ee_l01_dissertation_litteraire_p04_q5",
            "type": "true_false",
            "prompt": "Dans un paragraphe argumentatif, on peut citer une œuvre sans l'expliquer ni la rattacher à l'idée.",
            "options": [
              "Vrai",
              "Faux"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Faux : l'exemple est inséré, puis expliqué et rattaché à l'idée directrice."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "exemple",
          "stepTitle": "Le paragraphe social : tanga nord et tanga sud",
          "stepTheme": "Le paragraphe social : tanga nord et tanga sud",
          "stepBadge": "Le paragraphe social : tanga nord et tanga sud",
          "paragraphText": "Exemple de rédaction : sur le plan social, les inégalités sont évoquées par Eza Boto dans Ville cruelle.\nIl présente le « tanga nord » d'une minorité de riches opposée au « tanga sud » composé de la majorité des pauvres ; s'y ajoutent les injustices dont est victime le petit peuple, comme Méka dans Le vieux nègre et la médaille de Ferdinand Oyono.",
          "exercise": {
            "id": "terminale_a1_francais_ee_l01_dissertation_litteraire_p04_q6",
            "type": "fill_words",
            "prompt": "Dans Ville cruelle d'Eza Boto, le « tanga nord » est habité par une minorité de riches, le « tanga sud » par la majorité des ___.",
            "options": [
              "pauvres",
              "nobles",
              "étrangers"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Le « tanga sud » est opposé au « tanga nord » des riches : c'est le cadre de vie de la majorité pauvre et indigente."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier le paragraphe argumentatif",
          "stepTheme": "Retenir : relier le paragraphe argumentatif",
          "stepBadge": "Retenir : relier le paragraphe argumentatif",
          "paragraphText": "Chaque paragraphe suit le même schéma en quatre temps.\nAvant de continuer, vérifie que tu sais relier chaque élément à ce qui lui correspond, de tête.",
          "exercise": {
            "id": "terminale_a1_francais_ee_l01_dissertation_litteraire_p04_relier",
            "type": "match",
            "prompt": "Rédiger le développement d'une dissertation : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "Début du paragraphe",
                "right": "L'idée directrice"
              },
              {
                "left": "L'exemple",
                "right": "Inséré et expliqué"
              },
              {
                "left": "Fin du paragraphe",
                "right": "Phrase conclusive qui annonce la suite"
              },
              {
                "left": "Entre deux grandes parties",
                "right": "Une transition"
              }
            ],
            "explanation": "Un paragraphe présente l'idée directrice, l'explique, insère un exemple et l'explique, puis se ferme par une phrase conclusive. Un titre d'œuvre cité sans explication ne vaut rien. Entre deux grandes parties, une transition résume et annonce."
          }
        }
      ],
      "exercises": [
        {
          "id": "terminale_a1_francais_ee_l01_dissertation_litteraire_p04_q1",
          "type": "mcq",
          "prompt": "Dans le développement, chaque idée constitue :",
          "options": [
            "Une phrase de l'introduction",
            "Une sous-partie du développement, traitée en paragraphe argumentatif",
            "Un centre d'intérêt du commentaire",
            "Une partie de la conclusion"
          ],
          "correctAnswerIndex": 1,
          "explanation": "La leçon pose que chaque idée constitue une sous-partie du développement, rédigée en paragraphe argumentatif."
        },
        {
          "id": "terminale_a1_francais_ee_l01_dissertation_litteraire_p04_q2",
          "type": "mcq",
          "prompt": "Quel est le troisième temps du schéma du paragraphe argumentatif ?",
          "options": [
            "La présentation de l'idée directrice",
            "La phrase conclusive",
            "L'insertion et l'explication de l'exemple",
            "L'annonce du plan"
          ],
          "correctAnswerIndex": 2,
          "explanation": "L'ordre du schéma est : présenter l'idée, l'expliquer ou la démontrer, insérer et expliquer l'exemple, conclure en annonçant la suite."
        },
        {
          "id": "terminale_a1_francais_ee_l01_dissertation_litteraire_p04_q3",
          "type": "fill_words",
          "prompt": "La transition résume brièvement ce qui précède et ___ ce qui va suivre.",
          "options": [
            "annonce",
            "efface",
            "répète"
          ],
          "correctAnswerIndex": 0,
          "explanation": "C'est la définition de la transition donnée par la leçon : résumé de ce qui précède, annonce de ce qui suit."
        },
        {
          "id": "terminale_a1_francais_ee_l01_dissertation_litteraire_p04_q4",
          "type": "mcq",
          "prompt": "Dans la rédaction collective, Nahoubou 1er est le roi présenté dans :",
          "options": [
            "Ville cruelle d'Eza Boto",
            "Les Châtiments de Victor Hugo",
            "Rebelle de Fatou Keïta",
            "Les Voix dans le vent de Bernard Dadié"
          ],
          "correctAnswerIndex": 3,
          "explanation": "Le roi Nahoubou 1er, avec ses excès d'abus de pouvoir matérialisés par de nombreux rituels, figure dans Les Voix dans le vent de Bernard Dadié."
        },
        {
          "id": "terminale_a1_francais_ee_l01_dissertation_litteraire_p04_q5",
          "type": "true_false",
          "prompt": "Dans un paragraphe argumentatif, on peut citer une œuvre sans l'expliquer ni la rattacher à l'idée.",
          "options": [
            "Vrai",
            "Faux"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Faux : l'exemple est inséré, puis expliqué et rattaché à l'idée directrice."
        },
        {
          "id": "terminale_a1_francais_ee_l01_dissertation_litteraire_p04_q6",
          "type": "fill_words",
          "prompt": "Dans Ville cruelle d'Eza Boto, le « tanga nord » est habité par une minorité de riches, le « tanga sud » par la majorité des ___.",
          "options": [
            "pauvres",
            "nobles",
            "étrangers"
          ],
          "correctAnswerIndex": 0,
          "explanation": "Le « tanga sud » est opposé au « tanga nord » des riches : c'est le cadre de vie de la majorité pauvre et indigente."
        },
        {
          "id": "terminale_a1_francais_ee_l01_dissertation_litteraire_p04_relier",
          "type": "match",
          "prompt": "Rédiger le développement d'une dissertation : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "Début du paragraphe",
              "right": "L'idée directrice"
            },
            {
              "left": "L'exemple",
              "right": "Inséré et expliqué"
            },
            {
              "left": "Fin du paragraphe",
              "right": "Phrase conclusive qui annonce la suite"
            },
            {
              "left": "Entre deux grandes parties",
              "right": "Une transition"
            }
          ],
          "explanation": "Un paragraphe présente l'idée directrice, l'explique, insère un exemple et l'explique, puis se ferme par une phrase conclusive. Un titre d'œuvre cité sans explication ne vaut rien. Entre deux grandes parties, une transition résume et annonce."
        }
      ]
    },
    {
      "id": "terminale_a1_francais_ee_l01_dissertation_litteraire_p05",
      "order": 5,
      "title": "Rédiger l'introduction et la conclusion",
      "summary": "Construire, en un seul paragraphe chacune, une introduction en quatre étapes et une conclusion en trois étapes.",
      "conceptExplanation": "L'introduction se rédige en un seul paragraphe et comprend : la perspective générale, qui part d'une généralité en rapport avec le thème, d'un constat ou d'une citation, et qui doit déboucher naturellement sur l'étape suivante ; l'annonce du sujet, présenté sous sa forme initiale s'il est court et reformulé s'il est long ; la problématique, qui dégage les différents aspects du problème posé ; l'annonce du plan, qui dit simplement et clairement les grands points du développement.\nTout comme l'introduction, la conclusion se rédige en un seul paragraphe et comprend trois étapes : le bilan, synthèse ou rappel des grandes idées du développement ; l'opinion personnelle, jugement porté sur l'affirmation développée ou dépassement des deux thèses pour les concilier ; l'ouverture, qui considère un aspect du sujet pour en faire une autre préoccupation.\nL'exemple d'introduction du sujet de Le Clézio part d'une citation d'Aimé Césaire : « Ma bouche sera la bouche des malheurs qui n'ont point de bouche, ma voix, la liberté de celles qui s'affaissent au cachot du désespoir ».",
      "keyRule": "Introduction en un paragraphe et en quatre étapes ; conclusion en un paragraphe et en trois étapes : bilan, opinion personnelle, ouverture.",
      "formulas": [],
      "workedExample": {
        "title": "Introduction et conclusion du sujet de Barthes",
        "statement": "Rédige l'introduction et la conclusion du sujet de Barthes sur les tourments des poètes (« L'univers poétique est rempli de tourments qui font des poètes des gens qui n'ont jamais souri »), en suivant les composantes apprises.",
        "methodSteps": [
          "Introduction, perspective générale : la poésie lyrique fait la part belle à l'expression des sentiments personnels, et les poètes lyriques trouvent leur inspiration dans l'épanchement de leurs états d'âme.",
          "Introduction, annonce du sujet et problématique : c'est ce qui a motivé Roland Barthes lorsqu'il affirme que la création poétique découle des sentiments douloureux qui font du poète un être malheureux ; le problème est celui de l'influence de la souffrance sur le poète.",
          "Introduction, annonce du plan : montrer d'une part la souffrance comme source de la création poétique, d'autre part les limites de cette assertion.",
          "Conclusion, bilan : le poète s'inspire des difficultés liées à la vie, et l'œuvre devient le réceptacle de ses expériences douloureuses.",
          "Conclusion, opinion et ouverture : le poète s'inspire aussi de la joie, de l'amour et des sujets sociaux, diversité qui fait la noblesse du genre poétique ; l'ouverture demande si l'œuvre poétique répond aux aspirations des citoyens modernes."
        ],
        "conclusion": "Introduction et conclusion respectent les étapes : généralité, sujet, problématique et plan d'un côté ; bilan, opinion et ouverture de l'autre."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "definition",
          "stepTitle": "Les composantes de l'introduction",
          "stepTheme": "Les composantes de l'introduction",
          "stepBadge": "Les composantes de l'introduction",
          "paragraphText": "• Introduction : texte rédigé en un seul paragraphe, en quatre étapes.\n• La perspective générale\n• L'annonce du sujet\n• La problématique\n• L'annonce du plan",
          "exercise": {
            "id": "terminale_a1_francais_ee_l01_dissertation_litteraire_p05_q1",
            "type": "fill_words",
            "prompt": "L'introduction d'une dissertation compte ___ étapes.",
            "options": [
              "quatre",
              "trois",
              "deux"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Perspective générale, annonce du sujet, problématique et annonce du plan : quatre étapes, en un seul paragraphe."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "methode",
          "stepTitle": "La perspective générale",
          "stepTheme": "La perspective générale",
          "stepBadge": "La perspective générale",
          "paragraphText": "Méthode : la perspective générale part d'une généralité en rapport avec le thème abordé, d'un constat en rapport avec le problème posé, ou d'une citation en rapport avec le sujet.\nCette partie doit déboucher naturellement sur l'annonce du sujet.",
          "exercise": {
            "id": "terminale_a1_francais_ee_l01_dissertation_litteraire_p05_q2",
            "type": "mcq",
            "prompt": "La perspective générale peut partir :",
            "options": [
              "Du bilan du développement",
              "D'une généralité, d'un constat ou d'une citation en rapport avec le sujet",
              "De l'opinion personnelle du candidat",
              "D'un exemple du développement"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Généralité, constat ou citation liés au thème : la perspective générale ouvre l'introduction et mène naturellement au sujet."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "methode",
          "stepTitle": "Annoncer le sujet et le plan",
          "stepTheme": "Annoncer le sujet et le plan",
          "stepBadge": "Annoncer le sujet et le plan",
          "paragraphText": "Méthode : dans l'annonce du sujet, le sujet se présente sous sa forme initiale s'il est court et doit être reformulé s'il est long.\nDans l'annonce du plan, il s'agit de dire simplement et clairement le travail à faire, c'est-à-dire les grands points du développement.",
          "exercise": {
            "id": "terminale_a1_francais_ee_l01_dissertation_litteraire_p05_q3",
            "type": "fill_words",
            "prompt": "Si le sujet est long, on le ___ dans l'introduction.",
            "options": [
              "reformule",
              "recopie",
              "supprime"
            ],
            "correctAnswerIndex": 0,
            "explanation": "La règle de la leçon : sujet court, forme initiale ; sujet long, reformulation."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "definition",
          "stepTitle": "Les étapes de la conclusion",
          "stepTheme": "Les étapes de la conclusion",
          "stepBadge": "Les étapes de la conclusion",
          "paragraphText": "• Conclusion : texte rédigé en un seul paragraphe, en trois étapes.\n• Le bilan : synthèse ou rappel des grandes idées du développement\n• L'opinion personnelle : jugement sur l'affirmation, ou dépassement des deux thèses pour les concilier\n• L'ouverture : un aspect du sujet devient une autre préoccupation",
          "exercise": {
            "id": "terminale_a1_francais_ee_l01_dissertation_litteraire_p05_q4",
            "type": "true_false",
            "prompt": "L'ouverture, dernière étape de la conclusion, élargit un aspect du sujet vers une autre préoccupation.",
            "options": [
              "Vrai",
              "Faux"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Vrai : après le bilan et la prise de position, l'ouverture prolonge la réflexion."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "piege",
          "stepTitle": "Plusieurs paragraphes ou étapes oubliées",
          "stepTheme": "Plusieurs paragraphes ou étapes oubliées",
          "stepBadge": "Plusieurs paragraphes ou étapes oubliées",
          "paragraphText": "Piège : rédiger l'introduction ou la conclusion en plusieurs paragraphes, ou sauter une étape.\nIntroduction et conclusion se rédigent chacune en un seul paragraphe, avec toutes leurs étapes enchaînées.",
          "exercise": {
            "id": "terminale_a1_francais_ee_l01_dissertation_litteraire_p05_q5",
            "type": "mcq",
            "prompt": "Quelle rédaction est fautive, selon la leçon ?",
            "options": [
              "Une introduction en un seul paragraphe avec ses quatre étapes",
              "Une conclusion en un seul paragraphe avec bilan, opinion et ouverture",
              "Une introduction en trois paragraphes séparés, sans annonce du plan",
              "Une annonce du plan simple et claire"
            ],
            "correctAnswerIndex": 2,
            "explanation": "L'introduction est un seul paragraphe comprenant l'annonce du plan ; la morceler et oublier le plan est fautif."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "exemple",
          "stepTitle": "L'introduction du sujet de Le Clézio par Césaire",
          "stepTheme": "L'introduction du sujet de Le Clézio par Césaire",
          "stepBadge": "L'introduction du sujet de Le Clézio par Césaire",
          "paragraphText": "Exemple : l'introduction du sujet de Le Clézio part de la citation d'Aimé Césaire sur la bouche des malheurs qui n'ont point de bouche.\nElle enchaîne : Le Clézio ne dit pas autre chose quand il affirme que le rôle primordial de l'écrivain est de stigmatiser les maux liés aux conditions de l'existence humaine ; problématique : peut-on dire que le rôle de l'écrivain se limite uniquement à dévoiler les tares de la société ? ; annonce du plan en deux temps.",
          "exercise": {
            "id": "terminale_a1_francais_ee_l01_dissertation_litteraire_p05_q6",
            "type": "mcq",
            "prompt": "Une dissertation porte sur l'affirmation de Le Clézio « L'écrivain est celui qui montre du doigt une parcelle du monde ». Quelle perspective générale convient pour ouvrir l'introduction ? Elle part :",
            "options": [
              "D'un exemple de Ville cruelle",
              "D'une citation d'Aimé Césaire sur la bouche des malheurs",
              "Du bilan du développement",
              "De la définition du roman"
            ],
            "correctAnswerIndex": 1,
            "explanation": "La citation de Césaire (« Ma bouche sera la bouche des malheurs qui n'ont point de bouche ») parle déjà du rôle de l'écrivain : elle amène naturellement le sujet de Le Clézio."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier introduction et conclusion",
          "stepTheme": "Retenir : relier introduction et conclusion",
          "stepBadge": "Retenir : relier introduction et conclusion",
          "paragraphText": "Introduction et conclusion tiennent chacune en un seul paragraphe.\nAvant de continuer, vérifie que tu sais relier chaque élément à ce qui lui correspond, de tête.",
          "exercise": {
            "id": "terminale_a1_francais_ee_l01_dissertation_litteraire_p05_relier",
            "type": "match",
            "prompt": "Introduction et conclusion de la dissertation : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "Introduction",
                "right": "Un paragraphe en quatre étapes"
              },
              {
                "left": "Première étape de l'introduction",
                "right": "La perspective générale"
              },
              {
                "left": "Dernière étape de l'introduction",
                "right": "L'annonce du plan"
              },
              {
                "left": "Conclusion",
                "right": "Bilan, opinion personnelle, ouverture"
              }
            ],
            "explanation": "L'introduction tient en un paragraphe : perspective générale, annonce du sujet, problématique, annonce du plan. La conclusion, en un paragraphe aussi, fait le bilan, donne une opinion personnelle et ouvre la réflexion. On ne saute aucune étape."
          }
        }
      ],
      "exercises": [
        {
          "id": "terminale_a1_francais_ee_l01_dissertation_litteraire_p05_q1",
          "type": "fill_words",
          "prompt": "L'introduction d'une dissertation compte ___ étapes.",
          "options": [
            "quatre",
            "trois",
            "deux"
          ],
          "correctAnswerIndex": 0,
          "explanation": "Perspective générale, annonce du sujet, problématique et annonce du plan : quatre étapes, en un seul paragraphe."
        },
        {
          "id": "terminale_a1_francais_ee_l01_dissertation_litteraire_p05_q2",
          "type": "mcq",
          "prompt": "La perspective générale peut partir :",
          "options": [
            "Du bilan du développement",
            "D'une généralité, d'un constat ou d'une citation en rapport avec le sujet",
            "De l'opinion personnelle du candidat",
            "D'un exemple du développement"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Généralité, constat ou citation liés au thème : la perspective générale ouvre l'introduction et mène naturellement au sujet."
        },
        {
          "id": "terminale_a1_francais_ee_l01_dissertation_litteraire_p05_q3",
          "type": "fill_words",
          "prompt": "Si le sujet est long, on le ___ dans l'introduction.",
          "options": [
            "reformule",
            "recopie",
            "supprime"
          ],
          "correctAnswerIndex": 0,
          "explanation": "La règle de la leçon : sujet court, forme initiale ; sujet long, reformulation."
        },
        {
          "id": "terminale_a1_francais_ee_l01_dissertation_litteraire_p05_q4",
          "type": "true_false",
          "prompt": "L'ouverture, dernière étape de la conclusion, élargit un aspect du sujet vers une autre préoccupation.",
          "options": [
            "Vrai",
            "Faux"
          ],
          "correctAnswerIndex": 0,
          "explanation": "Vrai : après le bilan et la prise de position, l'ouverture prolonge la réflexion."
        },
        {
          "id": "terminale_a1_francais_ee_l01_dissertation_litteraire_p05_q5",
          "type": "mcq",
          "prompt": "Quelle rédaction est fautive, selon la leçon ?",
          "options": [
            "Une introduction en un seul paragraphe avec ses quatre étapes",
            "Une conclusion en un seul paragraphe avec bilan, opinion et ouverture",
            "Une introduction en trois paragraphes séparés, sans annonce du plan",
            "Une annonce du plan simple et claire"
          ],
          "correctAnswerIndex": 2,
          "explanation": "L'introduction est un seul paragraphe comprenant l'annonce du plan ; la morceler et oublier le plan est fautif."
        },
        {
          "id": "terminale_a1_francais_ee_l01_dissertation_litteraire_p05_q6",
          "type": "mcq",
          "prompt": "Une dissertation porte sur l'affirmation de Le Clézio « L'écrivain est celui qui montre du doigt une parcelle du monde ». Quelle perspective générale convient pour ouvrir l'introduction ? Elle part :",
          "options": [
            "D'un exemple de Ville cruelle",
            "D'une citation d'Aimé Césaire sur la bouche des malheurs",
            "Du bilan du développement",
            "De la définition du roman"
          ],
          "correctAnswerIndex": 1,
          "explanation": "La citation de Césaire (« Ma bouche sera la bouche des malheurs qui n'ont point de bouche ») parle déjà du rôle de l'écrivain : elle amène naturellement le sujet de Le Clézio."
        },
        {
          "id": "terminale_a1_francais_ee_l01_dissertation_litteraire_p05_relier",
          "type": "match",
          "prompt": "Introduction et conclusion de la dissertation : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "Introduction",
              "right": "Un paragraphe en quatre étapes"
            },
            {
              "left": "Première étape de l'introduction",
              "right": "La perspective générale"
            },
            {
              "left": "Dernière étape de l'introduction",
              "right": "L'annonce du plan"
            },
            {
              "left": "Conclusion",
              "right": "Bilan, opinion personnelle, ouverture"
            }
          ],
          "explanation": "L'introduction tient en un paragraphe : perspective générale, annonce du sujet, problématique, annonce du plan. La conclusion, en un paragraphe aussi, fait le bilan, donne une opinion personnelle et ouvre la réflexion. On ne saute aucune étape."
        }
      ]
    }
  ]
};
