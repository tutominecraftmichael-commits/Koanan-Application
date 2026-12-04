import type { CurriculumChapter } from '../../../lib/curriculum/types';

// Leçon reprise de ecole-ci.org — « La colonisation et les résistances en Côte d'Ivoire » (format v2 : mini-leçons de 5 à 8 étapes).
// Source : https://lyc.ecole-ci.org/course/view.php?id=882
export const HIST_1ERE_T2_L03_COLONISATION_RESISTANCES_CI: CurriculumChapter = {
  "id": "premiere_hg_histoire_t2_l03_colonisation_resistances_ci",
  "subjectId": "histoire_geo",
  "gradeLevel": "premiere_a1",
  "alsoForGrades": [
    "premiere_a2",
    "premiere_c",
    "premiere_d"
  ],
  "order": 5,
  "title": "Thème 2, leçon 3 : La colonisation et les résistances en Côte d'Ivoire",
  "summary": "Une fois la conquête terminée, la Côte d'Ivoire subit la colonisation : la leçon décrit les systèmes d'administration directe et indirecte, l'exploitation de la colonie par ses infrastructures, ses finances et sa main-d'œuvre, puis les résistances des populations et les conséquences de la colonisation.",
  "contentVersion": 2,
  "source": "https://lyc.ecole-ci.org/course/view.php?id=882",
  "points": [
    {
      "id": "premiere_hg_histoire_t2_l03_colonisation_resistances_ci_p01",
      "order": 1,
      "title": "Le système d'administration indirecte anglais",
      "summary": "Décrire l'indirect rule anglais : administrer en s'appuyant sur les autorités traditionnelles.",
      "conceptExplanation": "En Afrique de l'Ouest, les Européens ont adopté deux systèmes d'administration coloniale : le système d'administration directe et le système d'administration indirecte. Les Anglais ont appliqué le mode d'administration indirecte dans leurs colonies. Il est aussi appelé indirect rule ou self-government. C'est un système mis au point par Lord Frédéric Lugard, haut-commissaire du Nigeria du Nord à partir de 1900 puis gouverneur du Nigeria de 1912 à 1919.\nCe système consistait à gérer la colonie en s'appuyant sur les autorités traditionnelles. Dans ce système, les autorités traditionnelles africaines participent, aux côtés des autorités britanniques, à la gestion des affaires de la colonie. Les Anglais respectaient les institutions déjà existantes et prenaient en compte la collaboration avec les chefs traditionnels dans les prises de décision : c'est la politique d'association. Exemple de colonie anglaise : la Gold Coast. Au Nigeria du Nord, l'émir rendait la justice et collectait les impôts, assisté par un conseil exécutif, des chefs de district et des chefs de villages.",
      "keyRule": "Indirect rule égale gouverner avec les chefs traditionnels et respecter les institutions existantes : c'est le système anglais de Lugard.",
      "formulas": [],
      "workedExample": {
        "title": "Attribuer l'indirect rule à la bonne puissance",
        "statement": "L'indirect rule est-il le mode d'administration mis en place par les Français, les Portugais ou les Anglais ?",
        "methodSteps": [
          "L'indirect rule consiste à s'appuyer sur les autorités traditionnelles.",
          "Ce système est inventé par Lord Frédéric Lugard.",
          "Il est appliqué par les Anglais, par exemple dans la Gold Coast."
        ],
        "conclusion": "L'indirect rule est le système des Anglais, à ne pas confondre avec l'administration directe française."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "definition",
          "stepTitle": "Définir l'indirect rule",
          "stepTheme": "Définir l'indirect rule",
          "stepBadge": "Définir l'indirect rule",
          "paragraphText": "• Indirect rule ou self-government : système d'administration indirecte appliqué par les Anglais.\nIl consiste à gérer la colonie en s'appuyant sur les autorités traditionnelles, qui participent à la gestion des affaires aux côtés des Britanniques.",
          "oralStory": {
            "title": "L'administration indirecte (Indirect Rule)",
            "era": "Afrique de l'Ouest · Début XXe siècle",
            "beats": [
              {
                "id": "indirect_b1",
                "sceneKey": "village_chief",
                "heading": "1. Avant l'administration britannique : les chefs locaux",
                "narration": "En Afrique de l'Ouest, les sociétés possèdent déjà leurs propres autorités : émirs, rois et chefs de village rendent la justice et organisent la vie de la communauté.",
                "caption": "Autorités et institutions traditionnelles déjà en place",
                "imageSrc": "/course-images/hist-indirect-rule/scene-1-village-chief.jpg",
                "imageAlt": "Un chef traditionnel africain tenant son bâton de commandement parle devant les notables et villageois sous l'arbre à palabres."
              },
              {
                "id": "indirect_b2",
                "sceneKey": "colonial_treaty",
                "heading": "2. La méthode imaginée par Lord Lugard",
                "narration": "À partir de 1900 au Nigeria du Nord puis en Gold Coast, le Britannique Lord Frédéric Lugard choisit de ne pas supprimer ces chefferies pour administrer d'immenses territoires.",
                "caption": "Lord Lugard : Nigeria du Nord (1900) et Gold Coast",
                "imageSrc": "/course-images/hist-indirect-rule/scene-2-lugard-treaty.jpg",
                "imageAlt": "Lord Frédéric Lugard présente un accord sur parchemin à un émir ouest-africain devant la carte de la région."
              },
              {
                "id": "indirect_b3",
                "sceneKey": "indirect_council",
                "heading": "3. Gouverner ensemble : l'Indirect Rule",
                "narration": "Les autorités traditionnelles restent en poste, collectent l'impôt et rendent la justice locale aux côtés de l'administration britannique : c'est la politique d'association.",
                "caption": "Politique d'association : chefs traditionnels + Britanniques",
                "imageSrc": "/course-images/hist-indirect-rule/scene-3-indirect-council.jpg",
                "imageAlt": "Conseil d'association réunissant l'administrateur britannique devant le registre d'impôts, le chef traditionnel et la balance de justice face à un habitant."
              }
            ],
            "konanPrompt": "Maintenant que tu as vécu le récit, réponds juste en dessous : en quoi consiste l'administration indirecte anglaise ?"
          },
          "exercise": {
            "id": "premiere_hg_histoire_t2_l03_colonisation_resistances_ci_p01_q1",
            "type": "mcq",
            "prompt": "L'administration indirecte anglaise consiste à :",
            "options": [
              "Administrer uniquement avec des fonctionnaires européens",
              "Gérer la colonie en s'appuyant sur les autorités traditionnelles",
              "Supprimer tous les chefs africains",
              "Laisser la colonie sans administration"
            ],
            "correctAnswerIndex": 1,
            "explanation": "C'est la définition de la leçon : les autorités traditionnelles participent à la gestion aux côtés des autorités britanniques."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "propriete",
          "stepTitle": "Lord Frédéric Lugard, inventeur du système",
          "stepTheme": "Lord Frédéric Lugard, inventeur du système",
          "stepBadge": "Lord Frédéric Lugard, inventeur du système",
          "paragraphText": "Le système d'administration indirecte est mis au point par Lord Frédéric Lugard.\nEn 1900, il commandait le Nigeria du Nord, où il s'entendit avec les émirs peuls ; il fut ensuite gouverneur du Nigeria de 1912 à 1919.",
          "exercise": {
            "id": "premiere_hg_histoire_t2_l03_colonisation_resistances_ci_p01_q2",
            "type": "mcq",
            "prompt": "L'indirect rule est inventé par :",
            "options": [
              "Le gouverneur Angoulvant",
              "Lord Frédéric Lugard",
              "Savorgnan de Brazza",
              "Otto von Bismarck"
            ],
            "correctAnswerIndex": 1,
            "explanation": "La leçon attribue l'invention du système à Lord Frédéric Lugard."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "propriete",
          "stepTitle": "La politique d'association",
          "stepTheme": "La politique d'association",
          "stepBadge": "La politique d'association",
          "paragraphText": "Les Anglais respectaient les institutions déjà existantes.\nIls prenaient en compte la collaboration avec les chefs traditionnels dans les prises de décision : c'est la politique d'association.",
          "exercise": {
            "id": "premiere_hg_histoire_t2_l03_colonisation_resistances_ci_p01_q3",
            "type": "mcq",
            "prompt": "La politique d'association signifie que les Anglais :",
            "options": [
              "Détruisaient les institutions existantes",
              "Respectaient les institutions existantes et collaboraient avec les chefs traditionnels",
              "Interdisaient les chefs de village",
              "Administraient depuis Londres sans intermédiaire local élu"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Selon la leçon, l'association repose sur le respect des institutions existantes et la collaboration avec les chefs traditionnels."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "exemple",
          "stepTitle": "La Gold Coast, colonie anglaise",
          "stepTheme": "La Gold Coast, colonie anglaise",
          "stepBadge": "La Gold Coast, colonie anglaise",
          "paragraphText": "Exemple donné par la leçon : la Gold Coast est une colonie anglaise.\nC'est là, comme dans les autres colonies britanniques, que s'applique l'administration indirecte.",
          "exercise": {
            "id": "premiere_hg_histoire_t2_l03_colonisation_resistances_ci_p01_q4",
            "type": "mcq",
            "prompt": "La Gold Coast est citée comme exemple de :",
            "options": [
              "Colonie française administrée directement",
              "Colonie anglaise en administration indirecte",
              "Colonie portugaise du Cabinda",
              "Colonie belge du Congo"
            ],
            "correctAnswerIndex": 1,
            "explanation": "La leçon donne la Gold Coast comme exemple de colonie anglaise, donc soumise à l'indirect rule."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "exemple",
          "stepTitle": "L'émir du Nigeria du Nord",
          "stepTheme": "L'émir du Nigeria du Nord",
          "stepBadge": "L'émir du Nigeria du Nord",
          "paragraphText": "Exemple : au Nigeria du Nord, l'émir rendait la justice et collectait les impôts.\nIl était assisté par un conseil exécutif composé de fonctionnaires ou ministres, et par des chefs de district et des chefs de villages chargés des mêmes tâches à petite échelle.",
          "exercise": {
            "id": "premiere_hg_histoire_t2_l03_colonisation_resistances_ci_p01_q5",
            "type": "mcq",
            "prompt": "Sous l'indirect rule britannique, au Nigeria du Nord, l'émir :",
            "options": [
              "Est déporté au Gabon",
              "Rend la justice et collecte les impôts",
              "Dirige les troupes britanniques en Europe",
              "Construit les chemins de fer"
            ],
            "correctAnswerIndex": 1,
            "explanation": "L'émir conserve des attributions réelles de justice et d'impôts : c'est le fonctionnement concret de l'indirect rule."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "piege",
          "stepTitle": "Attribuer l'indirect rule à la France",
          "stepTheme": "Attribuer l'indirect rule à la France",
          "stepBadge": "Attribuer l'indirect rule à la France",
          "paragraphText": "Piège tiré des exercices : l'affirmation « la France a utilisé l'indirect rule comme système d'administration en Côte d'Ivoire » est fausse.\nLa France applique l'administration directe ; l'indirect rule est anglais.",
          "exercise": {
            "id": "premiere_hg_histoire_t2_l03_colonisation_resistances_ci_p01_q6",
            "type": "mcq",
            "prompt": "L'indirect rule est le mode d'administration mis en place par :",
            "options": [
              "Les Français",
              "Les Portugais",
              "Les Anglais",
              "Les Belges"
            ],
            "correctAnswerIndex": 2,
            "explanation": "L'indirect rule est le système d'administration des Anglais."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier l'administration indirecte anglaise",
          "stepTheme": "Retenir : relier l'administration indirecte anglaise",
          "stepBadge": "Retenir : relier l'administration indirecte anglaise",
          "paragraphText": "Les Anglais gouvernent leurs colonies avec un système bien à eux.\nAvant de continuer, vérifie que tu sais relier chaque élément à ce qui lui correspond, de tête.",
          "exercise": {
            "id": "premiere_hg_histoire_t2_l03_colonisation_resistances_ci_p01_relier",
            "type": "match",
            "prompt": "Le système anglais d'administration indirecte : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "Indirect rule",
                "right": "Gouverner avec les chefs traditionnels"
              },
              {
                "left": "Lord Frédéric Lugard",
                "right": "Inventeur du système, au Nigeria du Nord"
              },
              {
                "left": "Émir du Nigeria du Nord",
                "right": "Rend la justice et collecte les impôts"
              },
              {
                "left": "Gold Coast",
                "right": "Colonie anglaise"
              }
            ],
            "explanation": "L'indirect rule, ou self-government, consiste à administrer la colonie en s'appuyant sur les chefs traditionnels et en respectant les institutions existantes. Lord Frédéric Lugard l'a mis au point au Nigeria du Nord, où l'émir rendait la justice et collectait les impôts. La Gold Coast était une colonie anglaise ; la Côte d'Ivoire, elle, était française."
          }
        }
      ],
      "exercises": [
        {
          "id": "premiere_hg_histoire_t2_l03_colonisation_resistances_ci_p01_q1",
          "type": "mcq",
          "prompt": "L'administration indirecte anglaise consiste à :",
          "options": [
            "Administrer uniquement avec des fonctionnaires européens",
            "Gérer la colonie en s'appuyant sur les autorités traditionnelles",
            "Supprimer tous les chefs africains",
            "Laisser la colonie sans administration"
          ],
          "correctAnswerIndex": 1,
          "explanation": "C'est la définition de la leçon : les autorités traditionnelles participent à la gestion aux côtés des autorités britanniques."
        },
        {
          "id": "premiere_hg_histoire_t2_l03_colonisation_resistances_ci_p01_q2",
          "type": "mcq",
          "prompt": "L'indirect rule est inventé par :",
          "options": [
            "Le gouverneur Angoulvant",
            "Lord Frédéric Lugard",
            "Savorgnan de Brazza",
            "Otto von Bismarck"
          ],
          "correctAnswerIndex": 1,
          "explanation": "La leçon attribue l'invention du système à Lord Frédéric Lugard."
        },
        {
          "id": "premiere_hg_histoire_t2_l03_colonisation_resistances_ci_p01_q3",
          "type": "mcq",
          "prompt": "La politique d'association signifie que les Anglais :",
          "options": [
            "Détruisaient les institutions existantes",
            "Respectaient les institutions existantes et collaboraient avec les chefs traditionnels",
            "Interdisaient les chefs de village",
            "Administraient depuis Londres sans intermédiaire local élu"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Selon la leçon, l'association repose sur le respect des institutions existantes et la collaboration avec les chefs traditionnels."
        },
        {
          "id": "premiere_hg_histoire_t2_l03_colonisation_resistances_ci_p01_q4",
          "type": "mcq",
          "prompt": "La Gold Coast est citée comme exemple de :",
          "options": [
            "Colonie française administrée directement",
            "Colonie anglaise en administration indirecte",
            "Colonie portugaise du Cabinda",
            "Colonie belge du Congo"
          ],
          "correctAnswerIndex": 1,
          "explanation": "La leçon donne la Gold Coast comme exemple de colonie anglaise, donc soumise à l'indirect rule."
        },
        {
          "id": "premiere_hg_histoire_t2_l03_colonisation_resistances_ci_p01_q5",
          "type": "mcq",
          "prompt": "Sous l'indirect rule britannique, au Nigeria du Nord, l'émir :",
          "options": [
            "Est déporté au Gabon",
            "Rend la justice et collecte les impôts",
            "Dirige les troupes britanniques en Europe",
            "Construit les chemins de fer"
          ],
          "correctAnswerIndex": 1,
          "explanation": "L'émir conserve des attributions réelles de justice et d'impôts : c'est le fonctionnement concret de l'indirect rule."
        },
        {
          "id": "premiere_hg_histoire_t2_l03_colonisation_resistances_ci_p01_q6",
          "type": "mcq",
          "prompt": "L'indirect rule est le mode d'administration mis en place par :",
          "options": [
            "Les Français",
            "Les Portugais",
            "Les Anglais",
            "Les Belges"
          ],
          "correctAnswerIndex": 2,
          "explanation": "L'indirect rule est le système d'administration des Anglais."
        },
        {
          "id": "premiere_hg_histoire_t2_l03_colonisation_resistances_ci_p01_relier",
          "type": "match",
          "prompt": "Le système anglais d'administration indirecte : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "Indirect rule",
              "right": "Gouverner avec les chefs traditionnels"
            },
            {
              "left": "Lord Frédéric Lugard",
              "right": "Inventeur du système, au Nigeria du Nord"
            },
            {
              "left": "Émir du Nigeria du Nord",
              "right": "Rend la justice et collecte les impôts"
            },
            {
              "left": "Gold Coast",
              "right": "Colonie anglaise"
            }
          ],
          "explanation": "L'indirect rule, ou self-government, consiste à administrer la colonie en s'appuyant sur les chefs traditionnels et en respectant les institutions existantes. Lord Frédéric Lugard l'a mis au point au Nigeria du Nord, où l'émir rendait la justice et collectait les impôts. La Gold Coast était une colonie anglaise ; la Côte d'Ivoire, elle, était française."
        }
      ]
    },
    {
      "id": "premiere_hg_histoire_t2_l03_colonisation_resistances_ci_p02",
      "order": 2,
      "title": "Le système d'administration directe français",
      "summary": "Décrire l'administration directe française en Côte d'Ivoire, sa pyramide et l'assimilation.",
      "conceptExplanation": "Le système d'administration appliqué en Côte d'Ivoire est l'administration directe, ou direct rule. C'est un système où les fonctionnaires français nommés par la métropole administrent la colonie. L'administration française avait une forme pyramidale, dont le sommet était occupé par les Français et la base par les sujets français appelés indigènes. C'est un système sans intermédiaire, par lequel la France gérait ses colonies depuis la métropole, avec une administration centralisée où l'autorité est détenue exclusivement par les Français. Les auxiliaires africains, chefs de village et chefs de canton, sont chargés uniquement de faire exécuter les ordres des colons.\nCe système va déboucher sur l'assimilation, qui consistait à faire du colonisé un citoyen français soumis au code civil et à la juridiction française. La structure administrative des colonies françaises se compose de colonies, de cercles, de subdivisions et de cantons. L'organigramme de la leçon place au sommet le Ministère des colonies, puis le Gouverneur Général de l'Afrique occidentale française, chef des forces armées et des services centraux et ordonnateur du budget fédéral, puis le Gouverneur de la colonie, puis le Commandant de cercle, homme clé du système qui dirige toutes les forces militaires, puis le Chef de subdivision, collaborateur exécutant qui dépend du Commandant de cercle, puis le Chef de canton, agent d'exécution chargé des impôts et des réquisitions, et le Chef de village.",
      "keyRule": "Administration directe égale fonctionnaires français, pyramide centralisée, chefs africains simples exécutants, avec l'assimilation pour horizon.",
      "formulas": [],
      "workedExample": {
        "title": "Compléter l'organigramme de l'administration française",
        "statement": "Complète l'organigramme de l'administration française en plaçant du sommet à la base : Ministère des colonies, Gouverneur Général, Gouverneur de la colonie, Commandant de cercle, Chef de subdivision, Chef de canton et Chef de village.",
        "methodSteps": [
          "Au sommet : le Ministère des colonies, qui agit au nom de la République.",
          "Au niveau fédéral : le Gouverneur Général de l'Afrique occidentale française, chef des forces armées et ordonnateur du budget fédéral.",
          "Dans la colonie : le Gouverneur, puis le Commandant de cercle, homme clé du système, puis le Chef de subdivision, puis le Chef de canton et le Chef de village, agents d'exécution."
        ],
        "conclusion": "L'organigramme montre une pyramide où l'autorité descend des Français vers des auxiliaires africains sans pouvoir propre."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "definition",
          "stepTitle": "Définir l'administration directe",
          "stepTheme": "Définir l'administration directe",
          "stepBadge": "Définir l'administration directe",
          "paragraphText": "• Administration directe ou direct rule : système où les fonctionnaires français nommés par la métropole administrent la colonie.\nL'autorité y est détenue exclusivement par les Français, dans une administration centralisée et sans intermédiaire.",
          "exercise": {
            "id": "premiere_hg_histoire_t2_l03_colonisation_resistances_ci_p02_q1",
            "type": "mcq",
            "prompt": "L'administration directe appliquée en Côte d'Ivoire est un système où :",
            "options": [
              "Les chefs traditionnels gouvernent seuls",
              "Les fonctionnaires français nommés par la métropole administrent la colonie",
              "Les colonies se gouvernent elles-mêmes",
              "L'autorité est partagée également avec les indigènes"
            ],
            "correctAnswerIndex": 1,
            "explanation": "C'est la définition de la leçon, opposée à l'indirect rule anglais."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "propriete",
          "stepTitle": "Une pyramide centralisée",
          "stepTheme": "Une pyramide centralisée",
          "stepBadge": "Une pyramide centralisée",
          "paragraphText": "L'administration française avait une forme pyramidale : le sommet était occupé par les Français et la base par les sujets français appelés indigènes.\nLa France gérait ses colonies depuis la métropole, avec une administration centralisée.",
          "exercise": {
            "id": "premiere_hg_histoire_t2_l03_colonisation_resistances_ci_p02_q2",
            "type": "mcq",
            "prompt": "Dans la pyramide administrative française, la base est occupée par :",
            "options": [
              "Le Ministère des colonies",
              "Le Gouverneur Général",
              "Les sujets français appelés indigènes",
              "Les fonctionnaires de la métropole"
            ],
            "correctAnswerIndex": 2,
            "explanation": "La leçon place les Français au sommet et les indigènes à la base de la pyramide."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "definition",
          "stepTitle": "L'assimilation",
          "stepTheme": "L'assimilation",
          "stepBadge": "L'assimilation",
          "paragraphText": "• Assimilation : politique qui consiste à faire du colonisé un citoyen français soumis au code civil et à la juridiction française.\nL'administration directe va déboucher sur cette assimilation.",
          "exercise": {
            "id": "premiere_hg_histoire_t2_l03_colonisation_resistances_ci_p02_q3",
            "type": "mcq",
            "prompt": "L'assimilation consistait à :",
            "options": [
              "Rendre la colonie indépendante",
              "Faire du colonisé un citoyen français soumis au code civil et à la juridiction française",
              "Respecter toutes les coutumes sans changement",
              "Confier la colonie aux chefs traditionnels"
            ],
            "correctAnswerIndex": 1,
            "explanation": "C'est la définition répétée dans la leçon et dans son texte à trous."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "propriete",
          "stepTitle": "Le Commandant de cercle, homme clé",
          "stepTheme": "Le Commandant de cercle, homme clé",
          "stepBadge": "Le Commandant de cercle, homme clé",
          "paragraphText": "Dans l'organigramme français, le Commandant de cercle est l'homme clé du système.\nIl dirige toutes les forces militaires ; il est à la fois ingénieur, agent de police, chef militaire et inspecteur, et il commande et décide de tout.",
          "exercise": {
            "id": "premiere_hg_histoire_t2_l03_colonisation_resistances_ci_p02_q4",
            "type": "mcq",
            "prompt": "Dans l'organigramme de l'administration coloniale française, l'homme clé du système est :",
            "options": [
              "Le Chef de village",
              "Le Chef de canton",
              "Le Commandant de cercle",
              "Le Chef de subdivision"
            ],
            "correctAnswerIndex": 2,
            "explanation": "La leçon désigne ainsi le Commandant de cercle, au-dessus du Chef de subdivision qui dépend de lui."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "piege",
          "stepTitle": "Croire les chefs associés à la gestion",
          "stepTheme": "Croire les chefs associés à la gestion",
          "stepBadge": "Croire les chefs associés à la gestion",
          "paragraphText": "Piège : croire que, dans le système français en Côte d'Ivoire, les chefs traditionnels étaient associés à la gestion des affaires de la colonie.\nLes chefs de village et de canton font uniquement exécuter les ordres des colons ; le chef indigène n'a aucun pouvoir propre.",
          "exercise": {
            "id": "premiere_hg_histoire_t2_l03_colonisation_resistances_ci_p02_q5",
            "type": "mcq",
            "prompt": "Dans l'administration directe, les chefs de canton et de village sont chargés :",
            "options": [
              "De décider des lois coloniales",
              "Uniquement de faire exécuter les ordres des colons",
              "De commander le cercle",
              "De représenter la colonie en métropole"
            ],
            "correctAnswerIndex": 1,
            "explanation": "La leçon limite leur rôle à l'exécution des ordres : ce sont des agents d'exécution, chargés notamment des impôts et des réquisitions."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "exemple",
          "stepTitle": "Colonies, cercles, subdivisions et cantons",
          "stepTheme": "Colonies, cercles, subdivisions et cantons",
          "stepBadge": "Colonies, cercles, subdivisions et cantons",
          "paragraphText": "Exemple de structure : les colonies françaises se composent de colonies, de cercles, de subdivisions et de cantons.\nChaque niveau dépend du niveau supérieur, du Ministère des colonies jusqu'au Chef de village.",
          "exercise": {
            "id": "premiere_hg_histoire_t2_l03_colonisation_resistances_ci_p02_q6",
            "type": "mcq",
            "prompt": "La structure administrative des colonies françaises se compose de :",
            "options": [
              "Provinces, districts et émirats",
              "Colonies, cercles, subdivisions et cantons",
              "Uniquement de comptoirs",
              "Royaumes et chefferies indépendantes"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Ce sont les quatre échelons nommés par la leçon."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier l'administration directe française",
          "stepTheme": "Retenir : relier l'administration directe française",
          "stepBadge": "Retenir : relier l'administration directe française",
          "paragraphText": "La France administre ses colonies d'une tout autre façon que l'Angleterre.\nAvant de continuer, vérifie que tu sais relier chaque élément à ce qui lui correspond, de tête.",
          "exercise": {
            "id": "premiere_hg_histoire_t2_l03_colonisation_resistances_ci_p02_relier",
            "type": "match",
            "prompt": "Le système français d'administration directe : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "Administration directe",
                "right": "Fonctionnaires nommés par la métropole"
              },
              {
                "left": "Assimilation",
                "right": "Faire du colonisé un citoyen français"
              },
              {
                "left": "Commandant de cercle",
                "right": "Homme clé qui commande et décide de tout"
              },
              {
                "left": "Chefs traditionnels africains",
                "right": "Simples exécutants des ordres"
              }
            ],
            "explanation": "Dans l'administration directe, des fonctionnaires français nommés par la métropole administrent la colonie, selon une pyramide centralisée. L'assimilation vise à faire du colonisé un citoyen français soumis au code civil. Le Commandant de cercle dirige les forces militaires et décide de tout ; les chefs africains ne sont que des exécutants."
          }
        }
      ],
      "exercises": [
        {
          "id": "premiere_hg_histoire_t2_l03_colonisation_resistances_ci_p02_q1",
          "type": "mcq",
          "prompt": "L'administration directe appliquée en Côte d'Ivoire est un système où :",
          "options": [
            "Les chefs traditionnels gouvernent seuls",
            "Les fonctionnaires français nommés par la métropole administrent la colonie",
            "Les colonies se gouvernent elles-mêmes",
            "L'autorité est partagée également avec les indigènes"
          ],
          "correctAnswerIndex": 1,
          "explanation": "C'est la définition de la leçon, opposée à l'indirect rule anglais."
        },
        {
          "id": "premiere_hg_histoire_t2_l03_colonisation_resistances_ci_p02_q2",
          "type": "mcq",
          "prompt": "Dans la pyramide administrative française, la base est occupée par :",
          "options": [
            "Le Ministère des colonies",
            "Le Gouverneur Général",
            "Les sujets français appelés indigènes",
            "Les fonctionnaires de la métropole"
          ],
          "correctAnswerIndex": 2,
          "explanation": "La leçon place les Français au sommet et les indigènes à la base de la pyramide."
        },
        {
          "id": "premiere_hg_histoire_t2_l03_colonisation_resistances_ci_p02_q3",
          "type": "mcq",
          "prompt": "L'assimilation consistait à :",
          "options": [
            "Rendre la colonie indépendante",
            "Faire du colonisé un citoyen français soumis au code civil et à la juridiction française",
            "Respecter toutes les coutumes sans changement",
            "Confier la colonie aux chefs traditionnels"
          ],
          "correctAnswerIndex": 1,
          "explanation": "C'est la définition répétée dans la leçon et dans son texte à trous."
        },
        {
          "id": "premiere_hg_histoire_t2_l03_colonisation_resistances_ci_p02_q4",
          "type": "mcq",
          "prompt": "Dans l'organigramme de l'administration coloniale française, l'homme clé du système est :",
          "options": [
            "Le Chef de village",
            "Le Chef de canton",
            "Le Commandant de cercle",
            "Le Chef de subdivision"
          ],
          "correctAnswerIndex": 2,
          "explanation": "La leçon désigne ainsi le Commandant de cercle, au-dessus du Chef de subdivision qui dépend de lui."
        },
        {
          "id": "premiere_hg_histoire_t2_l03_colonisation_resistances_ci_p02_q5",
          "type": "mcq",
          "prompt": "Dans l'administration directe, les chefs de canton et de village sont chargés :",
          "options": [
            "De décider des lois coloniales",
            "Uniquement de faire exécuter les ordres des colons",
            "De commander le cercle",
            "De représenter la colonie en métropole"
          ],
          "correctAnswerIndex": 1,
          "explanation": "La leçon limite leur rôle à l'exécution des ordres : ce sont des agents d'exécution, chargés notamment des impôts et des réquisitions."
        },
        {
          "id": "premiere_hg_histoire_t2_l03_colonisation_resistances_ci_p02_q6",
          "type": "mcq",
          "prompt": "La structure administrative des colonies françaises se compose de :",
          "options": [
            "Provinces, districts et émirats",
            "Colonies, cercles, subdivisions et cantons",
            "Uniquement de comptoirs",
            "Royaumes et chefferies indépendantes"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Ce sont les quatre échelons nommés par la leçon."
        },
        {
          "id": "premiere_hg_histoire_t2_l03_colonisation_resistances_ci_p02_relier",
          "type": "match",
          "prompt": "Le système français d'administration directe : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "Administration directe",
              "right": "Fonctionnaires nommés par la métropole"
            },
            {
              "left": "Assimilation",
              "right": "Faire du colonisé un citoyen français"
            },
            {
              "left": "Commandant de cercle",
              "right": "Homme clé qui commande et décide de tout"
            },
            {
              "left": "Chefs traditionnels africains",
              "right": "Simples exécutants des ordres"
            }
          ],
          "explanation": "Dans l'administration directe, des fonctionnaires français nommés par la métropole administrent la colonie, selon une pyramide centralisée. L'assimilation vise à faire du colonisé un citoyen français soumis au code civil. Le Commandant de cercle dirige les forces militaires et décide de tout ; les chefs africains ne sont que des exécutants."
        }
      ]
    },
    {
      "id": "premiere_hg_histoire_t2_l03_colonisation_resistances_ci_p03",
      "order": 3,
      "title": "Les moyens d'exploitation de la colonie",
      "summary": "Présenter les moyens de mise en valeur : infrastructures, autofinancement et main-d'œuvre forcée.",
      "conceptExplanation": "La mise en valeur de la colonie est l'ensemble des stratégies élaborées par les colons pour exploiter la colonie. Elle nécessite des moyens financiers, l'utilisation de la main-d'œuvre locale et la réquisition des indigènes pour la réalisation des grands travaux.\nLa mise en place des infrastructures concerne la construction des voies de communication, comme les routes et les chemins de fer pour relier les postes de commandement et transporter les produits de l'intérieur vers les côtes, les wharfs pour embarquer et débarquer les produits, et les écoles destinées à former les interprètes et les auxiliaires pour travailler dans l'administration française. Pour les moyens financiers, la stratégie adoptée par la France est l'autofinancement des colonies : utiliser les ressources propres à la colonie pour assurer son financement, la métropole n'intervenant qu'en cas de nécessité. Les ressources financières des colonies portaient sur l'impôt de capitation, contribution obligatoire versée par les peuples colonisés auprès du colonisateur, les taxes douanières et les emprunts. La main-d'œuvre est constituée des autochtones ivoiriens, mais aussi d'étrangers africains comme les Dahoméens, les Guinéens et les Sénégalais, et de non-Africains de l'administration coloniale. Les Français se procuraient la main-d'œuvre par la force, à travers les travaux forcés, ensemble de prestations obligatoires et gratuites de 0 à 12 jours de travail par le colonisé et par an, les corvées et les emprunts.",
      "keyRule": "Infrastructures pour transporter, impôt de capitation pour financer sans la métropole, travaux forcés pour disposer de bras : trois moyens complémentaires.",
      "formulas": [],
      "workedExample": {
        "title": "Expliquer que la main-d'œuvre est la clé du système",
        "statement": "Des témoins affirment que le travail de la main-d'œuvre a été la clé de voûte de tout le système colonial. Explique cette affirmation.",
        "methodSteps": [
          "La mise en valeur exige la réalisation de grands travaux : routes, chemins de fer et wharfs.",
          "Ces travaux demandent une main-d'œuvre nombreuse, ivoirienne et étrangère africaine.",
          "Les Français l'obtiennent par la force : travaux forcés de 0 à 12 jours par an et par colonisé, corvées et réquisitions."
        ],
        "conclusion": "Sans le travail forcé des colonisés, ni infrastructures ni exploitation n'auraient été possibles."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "definition",
          "stepTitle": "L'autofinancement des colonies",
          "stepTheme": "L'autofinancement des colonies",
          "stepBadge": "L'autofinancement des colonies",
          "paragraphText": "• Autofinancement : stratégie qui consiste à utiliser les ressources propres à la colonie pour assurer son financement.\nLa métropole n'intervient qu'en cas de nécessité.",
          "exercise": {
            "id": "premiere_hg_histoire_t2_l03_colonisation_resistances_ci_p03_q1",
            "type": "mcq",
            "prompt": "L'autofinancement des colonies consiste à :",
            "options": [
              "Faire payer tous les travaux par la métropole",
              "Utiliser les ressources propres à la colonie pour assurer son financement",
              "Supprimer les impôts coloniaux",
              "Emprunter uniquement aux chefs traditionnels"
            ],
            "correctAnswerIndex": 1,
            "explanation": "C'est la stratégie financière décrite par la leçon : la colonie se finance elle-même."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "definition",
          "stepTitle": "L'impôt de capitation",
          "stepTheme": "L'impôt de capitation",
          "stepBadge": "L'impôt de capitation",
          "paragraphText": "• Impôt de capitation : contribution obligatoire versée par les peuples colonisés auprès du colonisateur.\nAvec les taxes douanières et les emprunts, il forme les ressources financières des colonies.",
          "exercise": {
            "id": "premiere_hg_histoire_t2_l03_colonisation_resistances_ci_p03_q2",
            "type": "mcq",
            "prompt": "L'impôt de capitation est :",
            "options": [
              "Un don volontaire des villages",
              "Une contribution obligatoire versée par les peuples colonisés au colonisateur",
              "Un salaire versé aux travailleurs",
              "Une taxe payée par la métropole"
            ],
            "correctAnswerIndex": 1,
            "explanation": "La leçon le définit comme un moyen financier de la mise en valeur, et les exercices confirment son rôle."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "propriete",
          "stepTitle": "Les infrastructures de transport",
          "stepTheme": "Les infrastructures de transport",
          "stepBadge": "Les infrastructures de transport",
          "paragraphText": "Les infrastructures concernent les routes et les chemins de fer pour relier les postes de commandement et transporter les produits de l'intérieur vers les côtes.\nLes wharfs servent à embarquer et à débarquer les produits ; les écoles forment interprètes et auxiliaires.",
          "exercise": {
            "id": "premiere_hg_histoire_t2_l03_colonisation_resistances_ci_p03_q3",
            "type": "mcq",
            "prompt": "Les chemins de fer coloniaux servent notamment à :",
            "options": [
              "Former les interprètes",
              "Transporter les produits de l'intérieur vers les côtes",
              "Collecter directement l'impôt de capitation",
              "Remplacer les wharfs"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Selon la leçon, routes et chemins de fer relient les postes et acheminent les produits vers les côtes, où les wharfs permettent l'embarquement."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "definition",
          "stepTitle": "Les travaux forcés",
          "stepTheme": "Les travaux forcés",
          "stepBadge": "Les travaux forcés",
          "paragraphText": "• Travaux forcés : ensemble de prestations obligatoires et gratuites de 0 à 12 jours de travail par le colonisé et par an.\nAvec les corvées, c'est par la force que les Français se procurent la main-d'œuvre.",
          "exercise": {
            "id": "premiere_hg_histoire_t2_l03_colonisation_resistances_ci_p03_q4",
            "type": "mcq",
            "prompt": "Les travaux forcés sont des prestations :",
            "options": [
              "Volontaires et payées au prix du marché",
              "Obligatoires et gratuites, de 0 à 12 jours de travail par colonisé et par an",
              "Réservées aux fonctionnaires français",
              "Limitées aux seuls chefs de canton"
            ],
            "correctAnswerIndex": 1,
            "explanation": "C'est la définition chiffrée de la leçon : jusqu'à 12 jours gratuits et obligatoires par an."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "exemple",
          "stepTitle": "Une main-d'œuvre aussi étrangère",
          "stepTheme": "Une main-d'œuvre aussi étrangère",
          "stepBadge": "Une main-d'œuvre aussi étrangère",
          "paragraphText": "Exemple : la main-d'œuvre ne comprend pas seulement les autochtones ivoiriens.\nElle comprend aussi des étrangers africains, comme les Dahoméens, les Guinéens et les Sénégalais, et des non-Africains de l'administration coloniale.",
          "exercise": {
            "id": "premiere_hg_histoire_t2_l03_colonisation_resistances_ci_p03_q5",
            "type": "mcq",
            "prompt": "Parmi ces groupes, lesquels font partie de la main-d'œuvre coloniale selon la leçon ?",
            "options": [
              "Uniquement les Ivoiriens",
              "Les Dahoméens, les Guinéens et les Sénégalais, en plus des Ivoiriens",
              "Uniquement les Français",
              "Les seuls habitants de la Gold Coast"
            ],
            "correctAnswerIndex": 1,
            "explanation": "La leçon cite expressément ces étrangers africains aux côtés des autochtones ivoiriens."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "piege",
          "stepTitle": "Croire la métropole finance tout",
          "stepTheme": "Croire la métropole finance tout",
          "stepBadge": "Croire la métropole finance tout",
          "paragraphText": "Piège : la mise en valeur n'est pas financée par la métropole.\nLa stratégie est l'autofinancement : la colonie paie avec l'impôt de capitation, les taxes douanières et les emprunts, et la métropole n'intervient qu'en cas de nécessité.",
          "exercise": {
            "id": "premiere_hg_histoire_t2_l03_colonisation_resistances_ci_p03_q6",
            "type": "mcq",
            "prompt": "Qui finance en principe la mise en valeur de la colonie ?",
            "options": [
              "La métropole, dans tous les cas",
              "La colonie elle-même, par ses ressources propres",
              "Les royaumes africains voisins",
              "Les sociétés anglaises"
            ],
            "correctAnswerIndex": 1,
            "explanation": "C'est le principe de l'autofinancement rappelé par la leçon."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier les moyens d'exploitation",
          "stepTheme": "Retenir : relier les moyens d'exploitation",
          "stepBadge": "Retenir : relier les moyens d'exploitation",
          "paragraphText": "Pour exploiter la colonie, l'administration combine plusieurs moyens.\nAvant de continuer, vérifie que tu sais relier chaque moyen à ce qu'il désigne, de tête.",
          "exercise": {
            "id": "premiere_hg_histoire_t2_l03_colonisation_resistances_ci_p03_relier",
            "type": "match",
            "prompt": "Les moyens d'exploitation de la colonie : relie chaque moyen à ce qu'il désigne.",
            "pairs": [
              {
                "left": "Autofinancement",
                "right": "La colonie paie elle-même sa mise en valeur"
              },
              {
                "left": "Impôt de capitation",
                "right": "Contribution obligatoire des colonisés"
              },
              {
                "left": "Routes et chemins de fer",
                "right": "Transporter les produits"
              },
              {
                "left": "Travaux forcés",
                "right": "Prestations obligatoires et gratuites"
              }
            ],
            "explanation": "La métropole ne finance pas la mise en valeur : c'est l'autofinancement, avec l'impôt de capitation et les taxes douanières. Les routes et les chemins de fer relient les postes et transportent les produits. Les travaux forcés fournissent une main-d'œuvre gratuite, ivoirienne et étrangère."
          }
        }
      ],
      "exercises": [
        {
          "id": "premiere_hg_histoire_t2_l03_colonisation_resistances_ci_p03_q1",
          "type": "mcq",
          "prompt": "L'autofinancement des colonies consiste à :",
          "options": [
            "Faire payer tous les travaux par la métropole",
            "Utiliser les ressources propres à la colonie pour assurer son financement",
            "Supprimer les impôts coloniaux",
            "Emprunter uniquement aux chefs traditionnels"
          ],
          "correctAnswerIndex": 1,
          "explanation": "C'est la stratégie financière décrite par la leçon : la colonie se finance elle-même."
        },
        {
          "id": "premiere_hg_histoire_t2_l03_colonisation_resistances_ci_p03_q2",
          "type": "mcq",
          "prompt": "L'impôt de capitation est :",
          "options": [
            "Un don volontaire des villages",
            "Une contribution obligatoire versée par les peuples colonisés au colonisateur",
            "Un salaire versé aux travailleurs",
            "Une taxe payée par la métropole"
          ],
          "correctAnswerIndex": 1,
          "explanation": "La leçon le définit comme un moyen financier de la mise en valeur, et les exercices confirment son rôle."
        },
        {
          "id": "premiere_hg_histoire_t2_l03_colonisation_resistances_ci_p03_q3",
          "type": "mcq",
          "prompt": "Les chemins de fer coloniaux servent notamment à :",
          "options": [
            "Former les interprètes",
            "Transporter les produits de l'intérieur vers les côtes",
            "Collecter directement l'impôt de capitation",
            "Remplacer les wharfs"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Selon la leçon, routes et chemins de fer relient les postes et acheminent les produits vers les côtes, où les wharfs permettent l'embarquement."
        },
        {
          "id": "premiere_hg_histoire_t2_l03_colonisation_resistances_ci_p03_q4",
          "type": "mcq",
          "prompt": "Les travaux forcés sont des prestations :",
          "options": [
            "Volontaires et payées au prix du marché",
            "Obligatoires et gratuites, de 0 à 12 jours de travail par colonisé et par an",
            "Réservées aux fonctionnaires français",
            "Limitées aux seuls chefs de canton"
          ],
          "correctAnswerIndex": 1,
          "explanation": "C'est la définition chiffrée de la leçon : jusqu'à 12 jours gratuits et obligatoires par an."
        },
        {
          "id": "premiere_hg_histoire_t2_l03_colonisation_resistances_ci_p03_q5",
          "type": "mcq",
          "prompt": "Parmi ces groupes, lesquels font partie de la main-d'œuvre coloniale selon la leçon ?",
          "options": [
            "Uniquement les Ivoiriens",
            "Les Dahoméens, les Guinéens et les Sénégalais, en plus des Ivoiriens",
            "Uniquement les Français",
            "Les seuls habitants de la Gold Coast"
          ],
          "correctAnswerIndex": 1,
          "explanation": "La leçon cite expressément ces étrangers africains aux côtés des autochtones ivoiriens."
        },
        {
          "id": "premiere_hg_histoire_t2_l03_colonisation_resistances_ci_p03_q6",
          "type": "mcq",
          "prompt": "Qui finance en principe la mise en valeur de la colonie ?",
          "options": [
            "La métropole, dans tous les cas",
            "La colonie elle-même, par ses ressources propres",
            "Les royaumes africains voisins",
            "Les sociétés anglaises"
          ],
          "correctAnswerIndex": 1,
          "explanation": "C'est le principe de l'autofinancement rappelé par la leçon."
        },
        {
          "id": "premiere_hg_histoire_t2_l03_colonisation_resistances_ci_p03_relier",
          "type": "match",
          "prompt": "Les moyens d'exploitation de la colonie : relie chaque moyen à ce qu'il désigne.",
          "pairs": [
            {
              "left": "Autofinancement",
              "right": "La colonie paie elle-même sa mise en valeur"
            },
            {
              "left": "Impôt de capitation",
              "right": "Contribution obligatoire des colonisés"
            },
            {
              "left": "Routes et chemins de fer",
              "right": "Transporter les produits"
            },
            {
              "left": "Travaux forcés",
              "right": "Prestations obligatoires et gratuites"
            }
          ],
          "explanation": "La métropole ne finance pas la mise en valeur : c'est l'autofinancement, avec l'impôt de capitation et les taxes douanières. Les routes et les chemins de fer relient les postes et transportent les produits. Les travaux forcés fournissent une main-d'œuvre gratuite, ivoirienne et étrangère."
        }
      ]
    },
    {
      "id": "premiere_hg_histoire_t2_l03_colonisation_resistances_ci_p04",
      "order": 4,
      "title": "Les domaines d'exploitation : agriculture, commerce, industrie",
      "summary": "Décrire les trois domaines d'exploitation : plantations et cultures d'exportation, grandes sociétés commerciales et industrie artisanale.",
      "conceptExplanation": "Les différents domaines d'exploitation de la colonie sont les domaines agricole, commercial et industriel. Dans le domaine agricole, au départ, c'était une économie de traite dominée par les produits de la forêt, comme le caoutchouc sauvage, l'exploitation du palmier à huile et du bois. Mais à partir de la seconde moitié du XIXe siècle, les Français développent une économie de plantation à travers l'introduction de nouvelles cultures, comme le café en 1881, le cacao en 1882 et la banane douce en 1930. Ce sont des cultures d'exportation imposées par le colon en vue d'une exportation vers la métropole.\nDans le domaine commercial, c'est un commerce de type import-export, avec la création de grandes sociétés commerciales aux mains des Européens qui s'installent en Côte d'Ivoire : la Société Commerciale de l'Afrique de l'Ouest, la Compagnie Française de l'Afrique de l'Ouest, la Compagnie Internationale pour le Commerce et l'Agro-industrie et la Société des Ciments d'Abidjan. Ces grandes maisons de commerce collectent les produits locaux et se chargent de la vente des produits importés. Dans le domaine industriel, c'est la mise en place d'une industrie de type artisanal, par la création de savonneries, d'huileries et du textile, comme les Établissements Robert Gonfreville et Blohorn.",
      "keyRule": "De l'économie de traite à l'économie de plantation : café 1881, cacao 1882, banane douce 1930, avec un commerce d'import-export aux mains des Européens.",
      "formulas": [],
      "workedExample": {
        "title": "Compléter le texte à trous sur l'exploitation",
        "statement": "Le texte à trous des exercices indique qu'après la conquête achevée en 1920, les Français exploitent leur colonie en construisant de nombreuses infrastructures, dont des routes, des chemins de fer, des wharfs, le port d'Abidjan et des aérodromes. À quoi servent ces infrastructures dans les domaines d'exploitation ?",
        "methodSteps": [
          "Elles transportent les produits agricoles de l'intérieur vers les côtes.",
          "Elles permettent aux grandes maisons de commerce de collecter les produits locaux et de vendre les produits importés.",
          "Elles relient les postes de commandement et organisent la domination du territoire."
        ],
        "conclusion": "Les infrastructures sont l'outil commun des trois domaines d'exploitation."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "definition",
          "stepTitle": "De l'économie de traite à l'économie de plantation",
          "stepTheme": "De l'économie de traite à l'économie de plantation",
          "stepBadge": "De l'économie de traite à l'économie de plantation",
          "paragraphText": "Au départ, l'agriculture coloniale est une économie de traite dominée par les produits de la forêt : caoutchouc sauvage, palmier à huile et bois.\nÀ partir de la seconde moitié du XIXe siècle, les Français développent une économie de plantation avec de nouvelles cultures.",
          "exercise": {
            "id": "premiere_hg_histoire_t2_l03_colonisation_resistances_ci_p04_q1",
            "type": "mcq",
            "prompt": "L'économie de traite du début repose sur :",
            "options": [
              "Le café, le cacao et la banane douce",
              "Les produits de la forêt comme le caoutchouc sauvage, le palmier à huile et le bois",
              "Les savonneries et le textile",
              "Le ciment d'Abidjan"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Ce sont les produits de forêt cités par la leçon pour la première phase agricole."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "propriete",
          "stepTitle": "Café 1881, cacao 1882, banane douce 1930",
          "stepTheme": "Café 1881, cacao 1882, banane douce 1930",
          "stepBadge": "Café 1881, cacao 1882, banane douce 1930",
          "paragraphText": "Les nouvelles cultures de plantation sont introduites à des dates précises : le café en 1881 et le cacao en 1882.\nLa banane douce suit en 1930 ; ce sont des cultures d'exportation imposées par le colon vers la métropole.",
          "exercise": {
            "id": "premiere_hg_histoire_t2_l03_colonisation_resistances_ci_p04_q2",
            "type": "mcq",
            "prompt": "Le cacao est introduit comme culture de plantation en :",
            "options": [
              "1881",
              "1882",
              "1930",
              "1893"
            ],
            "correctAnswerIndex": 1,
            "explanation": "La leçon date le café de 1881, le cacao de 1882 et la banane douce de 1930."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "definition",
          "stepTitle": "Un commerce d'import-export",
          "stepTheme": "Un commerce d'import-export",
          "stepBadge": "Un commerce d'import-export",
          "paragraphText": "• Commerce colonial : commerce de type import-export assuré par de grandes sociétés commerciales aux mains des Européens.\nCes maisons collectent les produits locaux et se chargent de la vente des produits importés.",
          "exercise": {
            "id": "premiere_hg_histoire_t2_l03_colonisation_resistances_ci_p04_q3",
            "type": "mcq",
            "prompt": "Les grandes maisons de commerce coloniales ont pour rôle de :",
            "options": [
              "Collecter les produits locaux et vendre les produits importés",
              "Former les interprètes dans les écoles",
              "Rendre la justice dans les villages",
              "Collecter l'impôt de capitation"
            ],
            "correctAnswerIndex": 0,
            "explanation": "C'est la fonction décrite par la leçon pour les grandes sociétés commerciales européennes."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "exemple",
          "stepTitle": "Les grandes sociétés commerciales",
          "stepTheme": "Les grandes sociétés commerciales",
          "stepBadge": "Les grandes sociétés commerciales",
          "paragraphText": "Exemple : la leçon cite la Société Commerciale de l'Afrique de l'Ouest et la Compagnie Française de l'Afrique de l'Ouest.\nElle cite aussi la Compagnie Internationale pour le Commerce et l'Agro-industrie et la Société des Ciments d'Abidjan.",
          "exercise": {
            "id": "premiere_hg_histoire_t2_l03_colonisation_resistances_ci_p04_q4",
            "type": "mcq",
            "prompt": "Parmi ces sociétés, laquelle est citée par la leçon ?",
            "options": [
              "La Standard Oil de Rockefeller",
              "La Société Commerciale de l'Afrique de l'Ouest",
              "La Banque d'Angleterre",
              "Le Crédit lyonnais"
            ],
            "correctAnswerIndex": 1,
            "explanation": "C'est l'une des grandes sociétés commerciales européennes installées en Côte d'Ivoire selon la leçon."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "propriete",
          "stepTitle": "Une industrie de type artisanal",
          "stepTheme": "Une industrie de type artisanal",
          "stepBadge": "Une industrie de type artisanal",
          "paragraphText": "Le domaine industriel se limite à une industrie de type artisanal.\nLa leçon cite la création de savonneries, d'huileries et du textile, avec les Établissements Robert Gonfreville et Blohorn.",
          "exercise": {
            "id": "premiere_hg_histoire_t2_l03_colonisation_resistances_ci_p04_q5",
            "type": "mcq",
            "prompt": "L'industrie coloniale en Côte d'Ivoire est décrite comme :",
            "options": [
              "Une grande industrie lourde d'acier",
              "Une industrie de type artisanal : savonneries, huileries et textile",
              "Une industrie automobile développée",
              "Une industrie uniquement minière"
            ],
            "correctAnswerIndex": 1,
            "explanation": "La leçon insiste sur le caractère artisanal de cette industrie, avec ses exemples de savonneries, d'huileries et de textile."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "piege",
          "stepTitle": "Des cultures imposées, pas choisies",
          "stepTheme": "Des cultures imposées, pas choisies",
          "stepBadge": "Des cultures imposées, pas choisies",
          "paragraphText": "Piège : le café, le cacao et la banane douce ne sont pas des cultures vivrières choisies par les populations.\nLa leçon précise que ce sont des cultures d'exportation imposées par le colon, en vue d'une exportation vers la métropole.",
          "exercise": {
            "id": "premiere_hg_histoire_t2_l03_colonisation_resistances_ci_p04_q6",
            "type": "mcq",
            "prompt": "Les cultures de plantation sont :",
            "options": [
              "Des cultures vivrières pour nourrir les villages",
              "Des cultures d'exportation imposées par le colon vers la métropole",
              "Des cultures interdites par l'administration",
              "Des cultures réservées aux chefs de canton"
            ],
            "correctAnswerIndex": 1,
            "explanation": "C'est la caractérisation de la leçon : des cultures imposées et tournées vers l'exportation."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier les domaines d'exploitation",
          "stepTheme": "Retenir : relier les domaines d'exploitation",
          "stepBadge": "Retenir : relier les domaines d'exploitation",
          "paragraphText": "L'agriculture coloniale passe de l'économie de traite à l'économie de plantation.\nAvant de continuer, vérifie que tu sais relier chaque élément à ce qui lui correspond, de tête.",
          "exercise": {
            "id": "premiere_hg_histoire_t2_l03_colonisation_resistances_ci_p04_relier",
            "type": "match",
            "prompt": "Les domaines d'exploitation de la colonie : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "Café",
                "right": "Introduit en 1881"
              },
              {
                "left": "Cacao",
                "right": "Introduit en 1882"
              },
              {
                "left": "Banane douce",
                "right": "Introduite en 1930"
              },
              {
                "left": "Savonneries et huileries",
                "right": "Industrie de type artisanal"
              }
            ],
            "explanation": "Les cultures de plantation sont introduites à des dates précises : le café en 1881, le cacao en 1882, la banane douce en 1930. Ce sont des cultures imposées, pas des cultures vivrières choisies. Le commerce d'import-export est aux mains de grandes sociétés européennes, et l'industrie reste artisanale (savonneries, huileries)."
          }
        }
      ],
      "exercises": [
        {
          "id": "premiere_hg_histoire_t2_l03_colonisation_resistances_ci_p04_q1",
          "type": "mcq",
          "prompt": "L'économie de traite du début repose sur :",
          "options": [
            "Le café, le cacao et la banane douce",
            "Les produits de la forêt comme le caoutchouc sauvage, le palmier à huile et le bois",
            "Les savonneries et le textile",
            "Le ciment d'Abidjan"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Ce sont les produits de forêt cités par la leçon pour la première phase agricole."
        },
        {
          "id": "premiere_hg_histoire_t2_l03_colonisation_resistances_ci_p04_q2",
          "type": "mcq",
          "prompt": "Le cacao est introduit comme culture de plantation en :",
          "options": [
            "1881",
            "1882",
            "1930",
            "1893"
          ],
          "correctAnswerIndex": 1,
          "explanation": "La leçon date le café de 1881, le cacao de 1882 et la banane douce de 1930."
        },
        {
          "id": "premiere_hg_histoire_t2_l03_colonisation_resistances_ci_p04_q3",
          "type": "mcq",
          "prompt": "Les grandes maisons de commerce coloniales ont pour rôle de :",
          "options": [
            "Collecter les produits locaux et vendre les produits importés",
            "Former les interprètes dans les écoles",
            "Rendre la justice dans les villages",
            "Collecter l'impôt de capitation"
          ],
          "correctAnswerIndex": 0,
          "explanation": "C'est la fonction décrite par la leçon pour les grandes sociétés commerciales européennes."
        },
        {
          "id": "premiere_hg_histoire_t2_l03_colonisation_resistances_ci_p04_q4",
          "type": "mcq",
          "prompt": "Parmi ces sociétés, laquelle est citée par la leçon ?",
          "options": [
            "La Standard Oil de Rockefeller",
            "La Société Commerciale de l'Afrique de l'Ouest",
            "La Banque d'Angleterre",
            "Le Crédit lyonnais"
          ],
          "correctAnswerIndex": 1,
          "explanation": "C'est l'une des grandes sociétés commerciales européennes installées en Côte d'Ivoire selon la leçon."
        },
        {
          "id": "premiere_hg_histoire_t2_l03_colonisation_resistances_ci_p04_q5",
          "type": "mcq",
          "prompt": "L'industrie coloniale en Côte d'Ivoire est décrite comme :",
          "options": [
            "Une grande industrie lourde d'acier",
            "Une industrie de type artisanal : savonneries, huileries et textile",
            "Une industrie automobile développée",
            "Une industrie uniquement minière"
          ],
          "correctAnswerIndex": 1,
          "explanation": "La leçon insiste sur le caractère artisanal de cette industrie, avec ses exemples de savonneries, d'huileries et de textile."
        },
        {
          "id": "premiere_hg_histoire_t2_l03_colonisation_resistances_ci_p04_q6",
          "type": "mcq",
          "prompt": "Les cultures de plantation sont :",
          "options": [
            "Des cultures vivrières pour nourrir les villages",
            "Des cultures d'exportation imposées par le colon vers la métropole",
            "Des cultures interdites par l'administration",
            "Des cultures réservées aux chefs de canton"
          ],
          "correctAnswerIndex": 1,
          "explanation": "C'est la caractérisation de la leçon : des cultures imposées et tournées vers l'exportation."
        },
        {
          "id": "premiere_hg_histoire_t2_l03_colonisation_resistances_ci_p04_relier",
          "type": "match",
          "prompt": "Les domaines d'exploitation de la colonie : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "Café",
              "right": "Introduit en 1881"
            },
            {
              "left": "Cacao",
              "right": "Introduit en 1882"
            },
            {
              "left": "Banane douce",
              "right": "Introduite en 1930"
            },
            {
              "left": "Savonneries et huileries",
              "right": "Industrie de type artisanal"
            }
          ],
          "explanation": "Les cultures de plantation sont introduites à des dates précises : le café en 1881, le cacao en 1882, la banane douce en 1930. Ce sont des cultures imposées, pas des cultures vivrières choisies. Le commerce d'import-export est aux mains de grandes sociétés européennes, et l'industrie reste artisanale (savonneries, huileries)."
        }
      ]
    },
    {
      "id": "premiere_hg_histoire_t2_l03_colonisation_resistances_ci_p05",
      "order": 5,
      "title": "Les résistances à la colonisation et ses conséquences",
      "summary": "Expliquer les abus à l'origine des résistances, leurs formes de désobéissance et les conséquences durables de la colonisation.",
      "conceptExplanation": "Les résistances à la colonisation s'expliquent par les abus du colon : les travaux forcés, les corvées, les injustices dans le traitement entre populations locales et colons, les différents prix pratiqués pour les mêmes produits agricoles entre colons et populations indigènes et l'exploitation abusive des richesses du pays. Toutes ces pratiques ont conduit à des actions de désobéissance : le boycott des produits européens, le refus de vendre les produits agricoles aux Européens, le refus d'utiliser la monnaie au profit des cauris, les grèves sur les chantiers des grands travaux, les journées de marche contre les pratiques coloniales, la destruction des voies ferroviaires et l'assassinat de certains Européens. La révolte des Abbey est aussi une forme de résistance à la colonisation.\nLa colonisation a entraîné la perte du pouvoir des chefs traditionnels, la perte de leur indépendance, l'introduction de nouvelles cultures comme le café, le cacao et le coton, l'apparition d'une bourgeoisie agricole, le développement de l'urbanisation, la construction d'infrastructures socioéducatives et de routes, et la naissance de nouvelles classes sociales : blancs, métis, indigènes, intellectuels, leaders politiques, évolués et interprètes. En conclusion, la Côte d'Ivoire est devenue colonie française le 10 mars 1893 et les résistances des populations locales ont été étouffées par le colonisateur, qui finit par imposer sa domination.",
      "keyRule": "Abus coloniaux, désobéissances multiples, puis des conséquences mêlées : chefs dépossédés, nouvelles cultures, urbanisation et nouvelles classes sociales.",
      "formulas": [],
      "workedExample": {
        "title": "Expliquer une résistance multiforme",
        "statement": "Lors de la commémoration de l'indépendance, un élève répond que les populations ivoiriennes ont opposé à la colonisation une résistance multiforme. Explique ce passage avec les formes de la leçon.",
        "methodSteps": [
          "Formes économiques : boycott des produits européens et refus de vendre les produits agricoles aux Européens.",
          "Formes monétaires et sociales : refus d'utiliser la monnaie au profit des cauris et grèves sur les chantiers des grands travaux.",
          "Formes protestataires et violentes : journées de marche, destruction des voies ferroviaires et assassinat de certains Européens."
        ],
        "conclusion": "Multiforme veut dire que la résistance prend des visages économiques, sociaux et parfois violents, et non une seule forme armée."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "definition",
          "stepTitle": "Les abus à l'origine des résistances",
          "stepTheme": "Les abus à l'origine des résistances",
          "stepBadge": "Les abus à l'origine des résistances",
          "paragraphText": "Les résistances s'expliquent par les abus du colon : travaux forcés, corvées et injustices de traitement.\nS'y ajoutent les prix différents pour les mêmes produits agricoles et l'exploitation abusive des richesses du pays.",
          "exercise": {
            "id": "premiere_hg_histoire_t2_l03_colonisation_resistances_ci_p05_q1",
            "type": "mcq",
            "prompt": "Parmi ces éléments, lequel est un abus à l'origine des résistances ?",
            "options": [
              "La construction d'écoles pour interprètes",
              "Les travaux forcés et les corvées imposés aux populations",
              "L'introduction du café en 1881",
              "La création des cercles administratifs"
            ],
            "correctAnswerIndex": 1,
            "explanation": "La leçon ouvre la partie sur les résistances par les abus du colon, dont les travaux forcés et les corvées."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "propriete",
          "stepTitle": "Le boycott et le refus de vendre",
          "stepTheme": "Le boycott et le refus de vendre",
          "stepBadge": "Le boycott et le refus de vendre",
          "paragraphText": "Les actions de désobéissance comprennent le boycott des produits européens.\nElles comprennent aussi le refus de vendre les produits agricoles aux Européens et les grèves sur les chantiers des grands travaux.",
          "exercise": {
            "id": "premiere_hg_histoire_t2_l03_colonisation_resistances_ci_p05_q2",
            "type": "mcq",
            "prompt": "Le boycott, comme forme de résistance, consiste à :",
            "options": [
              "Acheter davantage de produits européens",
              "Refuser les produits européens, par désobéissance aux pratiques coloniales",
              "Détruire les voies ferrées uniquement",
              "Payer l'impôt de capitation en avance"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Le boycott figure dans la liste des désobéissances de la leçon, avec le refus de vendre les produits agricoles."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "exemple",
          "stepTitle": "Le refus de la monnaie au profit des cauris",
          "stepTheme": "Le refus de la monnaie au profit des cauris",
          "stepBadge": "Le refus de la monnaie au profit des cauris",
          "paragraphText": "Exemple de désobéissance originale : le refus d'utiliser la monnaie au profit des cauris.\nLa leçon cite aussi les journées de marche contre les pratiques coloniales et la destruction des voies ferroviaires.",
          "exercise": {
            "id": "premiere_hg_histoire_t2_l03_colonisation_resistances_ci_p05_q3",
            "type": "mcq",
            "prompt": "Le refus d'utiliser la monnaie au profit des cauris est :",
            "options": [
              "Une mesure de l'administration coloniale",
              "Une action de désobéissance des populations colonisées",
              "Une règle de l'indirect rule anglais",
              "Une conséquence économique de la bourse"
            ],
            "correctAnswerIndex": 1,
            "explanation": "La leçon range ce refus parmi les actions de désobéissance suscitées par les abus coloniaux."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "methode",
          "stepTitle": "Classer causes, résistances et conséquences",
          "stepTheme": "Classer causes, résistances et conséquences",
          "stepBadge": "Classer causes, résistances et conséquences",
          "paragraphText": "Exemple de classement : destitution des chefs traditionnels, boycott des produits européens, groupements politiques démantelés, construction d'écoles, privation de liberté et création des villes.\nLe boycott relève des résistances ; la construction d'écoles et la création des villes relèvent des conséquences.",
          "exercise": {
            "id": "premiere_hg_histoire_t2_l03_colonisation_resistances_ci_p05_q4",
            "type": "mcq",
            "prompt": "Dans le classement de l'activité, la construction d'écoles et la création des villes sont :",
            "options": [
              "Des causes des résistances",
              "Des formes de désobéissance",
              "Des conséquences de la colonisation",
              "Des systèmes d'administration"
            ],
            "correctAnswerIndex": 2,
            "explanation": "La leçon range le développement de l'urbanisation et les infrastructures socioéducatives parmi les conséquences de la colonisation."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "propriete",
          "stepTitle": "Les conséquences sur les chefs et la société",
          "stepTheme": "Les conséquences sur les chefs et la société",
          "stepBadge": "Les conséquences sur les chefs et la société",
          "paragraphText": "La colonisation entraîne la perte du pouvoir des chefs traditionnels et la perte de leur indépendance.\nElle fait aussi naître de nouvelles classes sociales : blancs, métis, indigènes, intellectuels, leaders politiques, évolués et interprètes, ainsi qu'une bourgeoisie agricole.",
          "exercise": {
            "id": "premiere_hg_histoire_t2_l03_colonisation_resistances_ci_p05_q5",
            "type": "mcq",
            "prompt": "Parmi ces propositions, laquelle est une conséquence de la colonisation selon la leçon ?",
            "options": [
              "Le renforcement du pouvoir des chefs traditionnels",
              "L'apparition d'une bourgeoisie agricole et de nouvelles classes sociales",
              "La disparition des villes",
              "La fin des cultures d'exportation"
            ],
            "correctAnswerIndex": 1,
            "explanation": "La leçon cite l'apparition d'une bourgeoisie agricole et de nouvelles classes sociales parmi les conséquences, avec la perte de pouvoir des chefs."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "piege",
          "stepTitle": "Dater et attribuer correctement la colonisation",
          "stepTheme": "Dater et attribuer correctement la colonisation",
          "stepBadge": "Dater et attribuer correctement la colonisation",
          "paragraphText": "Piège tiré des exercices : la Côte d'Ivoire n'a pas été colonisée par l'Angleterre et la colonisation n'a pas débuté en 1993.\nLe territoire ivoirien a été déclaré colonie française en 1893, précisément le 10 mars 1893.",
          "exercise": {
            "id": "premiere_hg_histoire_t2_l03_colonisation_resistances_ci_p05_q6",
            "type": "mcq",
            "prompt": "Le territoire ivoirien a été déclaré colonie française :",
            "options": [
              "En 1993",
              "En 1900",
              "En 1895",
              "En 1893"
            ],
            "correctAnswerIndex": 3,
            "explanation": "Le territoire ivoirien a été déclaré colonie française en 1893, le 10 mars 1893 précisément."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier résistances et conséquences",
          "stepTheme": "Retenir : relier résistances et conséquences",
          "stepBadge": "Retenir : relier résistances et conséquences",
          "paragraphText": "Les abus coloniaux provoquent des résistances, et la colonisation transforme la société.\nAvant de continuer, vérifie que tu sais relier chaque élément à ce qui lui correspond, de tête.",
          "exercise": {
            "id": "premiere_hg_histoire_t2_l03_colonisation_resistances_ci_p05_relier",
            "type": "match",
            "prompt": "Les résistances à la colonisation et ses conséquences : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "Abus du colon",
                "right": "Travaux forcés, corvées, injustices"
              },
              {
                "left": "Boycott",
                "right": "Refus d'acheter les produits européens"
              },
              {
                "left": "Refus de la monnaie",
                "right": "Utiliser plutôt les cauris"
              },
              {
                "left": "Chefs traditionnels",
                "right": "Perdent leur pouvoir"
              }
            ],
            "explanation": "Les travaux forcés, les corvées et les injustices expliquent les résistances. La désobéissance prend des formes variées : boycott des produits européens, refus de vendre les produits, refus de la monnaie au profit des cauris. Parmi les conséquences : les chefs traditionnels perdent leur pouvoir, et naissent l'urbanisation et de nouvelles classes sociales."
          }
        }
      ],
      "exercises": [
        {
          "id": "premiere_hg_histoire_t2_l03_colonisation_resistances_ci_p05_q1",
          "type": "mcq",
          "prompt": "Parmi ces éléments, lequel est un abus à l'origine des résistances ?",
          "options": [
            "La construction d'écoles pour interprètes",
            "Les travaux forcés et les corvées imposés aux populations",
            "L'introduction du café en 1881",
            "La création des cercles administratifs"
          ],
          "correctAnswerIndex": 1,
          "explanation": "La leçon ouvre la partie sur les résistances par les abus du colon, dont les travaux forcés et les corvées."
        },
        {
          "id": "premiere_hg_histoire_t2_l03_colonisation_resistances_ci_p05_q2",
          "type": "mcq",
          "prompt": "Le boycott, comme forme de résistance, consiste à :",
          "options": [
            "Acheter davantage de produits européens",
            "Refuser les produits européens, par désobéissance aux pratiques coloniales",
            "Détruire les voies ferrées uniquement",
            "Payer l'impôt de capitation en avance"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Le boycott figure dans la liste des désobéissances de la leçon, avec le refus de vendre les produits agricoles."
        },
        {
          "id": "premiere_hg_histoire_t2_l03_colonisation_resistances_ci_p05_q3",
          "type": "mcq",
          "prompt": "Le refus d'utiliser la monnaie au profit des cauris est :",
          "options": [
            "Une mesure de l'administration coloniale",
            "Une action de désobéissance des populations colonisées",
            "Une règle de l'indirect rule anglais",
            "Une conséquence économique de la bourse"
          ],
          "correctAnswerIndex": 1,
          "explanation": "La leçon range ce refus parmi les actions de désobéissance suscitées par les abus coloniaux."
        },
        {
          "id": "premiere_hg_histoire_t2_l03_colonisation_resistances_ci_p05_q4",
          "type": "mcq",
          "prompt": "Dans le classement de l'activité, la construction d'écoles et la création des villes sont :",
          "options": [
            "Des causes des résistances",
            "Des formes de désobéissance",
            "Des conséquences de la colonisation",
            "Des systèmes d'administration"
          ],
          "correctAnswerIndex": 2,
          "explanation": "La leçon range le développement de l'urbanisation et les infrastructures socioéducatives parmi les conséquences de la colonisation."
        },
        {
          "id": "premiere_hg_histoire_t2_l03_colonisation_resistances_ci_p05_q5",
          "type": "mcq",
          "prompt": "Parmi ces propositions, laquelle est une conséquence de la colonisation selon la leçon ?",
          "options": [
            "Le renforcement du pouvoir des chefs traditionnels",
            "L'apparition d'une bourgeoisie agricole et de nouvelles classes sociales",
            "La disparition des villes",
            "La fin des cultures d'exportation"
          ],
          "correctAnswerIndex": 1,
          "explanation": "La leçon cite l'apparition d'une bourgeoisie agricole et de nouvelles classes sociales parmi les conséquences, avec la perte de pouvoir des chefs."
        },
        {
          "id": "premiere_hg_histoire_t2_l03_colonisation_resistances_ci_p05_q6",
          "type": "mcq",
          "prompt": "Le territoire ivoirien a été déclaré colonie française :",
          "options": [
            "En 1993",
            "En 1900",
            "En 1895",
            "En 1893"
          ],
          "correctAnswerIndex": 3,
          "explanation": "Le territoire ivoirien a été déclaré colonie française en 1893, le 10 mars 1893 précisément."
        },
        {
          "id": "premiere_hg_histoire_t2_l03_colonisation_resistances_ci_p05_relier",
          "type": "match",
          "prompt": "Les résistances à la colonisation et ses conséquences : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "Abus du colon",
              "right": "Travaux forcés, corvées, injustices"
            },
            {
              "left": "Boycott",
              "right": "Refus d'acheter les produits européens"
            },
            {
              "left": "Refus de la monnaie",
              "right": "Utiliser plutôt les cauris"
            },
            {
              "left": "Chefs traditionnels",
              "right": "Perdent leur pouvoir"
            }
          ],
          "explanation": "Les travaux forcés, les corvées et les injustices expliquent les résistances. La désobéissance prend des formes variées : boycott des produits européens, refus de vendre les produits, refus de la monnaie au profit des cauris. Parmi les conséquences : les chefs traditionnels perdent leur pouvoir, et naissent l'urbanisation et de nouvelles classes sociales."
        }
      ]
    }
  ]
};
