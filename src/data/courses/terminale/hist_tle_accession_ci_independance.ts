import type { CurriculumChapter } from '../../../lib/curriculum/types';

// Leçon rédigée à partir du PDF officiel « Tle H5-L'Accession de la Côte d'Ivoire à l'indépendance.pdf » (format v2 : mini-leçons de 5 à 8 étapes).
// Fichier généré : modifier les brouillons puis relancer l'assemblage plutôt que d'éditer à la main.
export const HIST_TLE_T2_L02_ACCESSION_CI_INDEPENDANCE: CurriculumChapter = {
  "id": "terminale_hg_histoire_t2_l02_accession_ci_independance",
  "subjectId": "histoire_geo",
  "gradeLevel": "terminale_c",
  "alsoForGrades": [
    "terminale_d",
    "terminale_a1",
    "terminale_a2"
  ],
  "order": 5,
  "title": "Thème 2, leçon 2 : L'accession de la Côte d'Ivoire à l'indépendance",
  "summary": "Les phases de l'espoir (1944-1947), de la lutte (1947-1950) et de la collaboration (1950-1960).",
  "officialVolumeHours": 4,
  "contentVersion": 2,
  "source": "Tle H5-L'Accession de la Côte d'Ivoire à l'indépendance.pdf",
  "points": [
    {
      "id": "terminale_hg_histoire_t2_l02_accession_ci_independance_p01",
      "order": 1,
      "title": "La conférence de Brazzaville (1944)",
      "summary": "Le contexte de 1944 et les recommandations de la conférence de Brazzaville.",
      "conceptExplanation": "En 1944, la Seconde Guerre mondiale touche à sa fin et la France est affaiblie ; le monde devient favorable à la décolonisation.\nPour garder ses colonies, le général de Gaulle réunit la conférence de Brazzaville du 30 janvier au 8 février 1944.\nAucun Africain n'y est invité : seuls des gouverneurs et des responsables français y participent.\nElle recommande la suppression progressive du travail forcé et du code de l'indigénat, des assemblées élues, une représentation des Africains dans les assemblées françaises et l'accès à tous les emplois.",
      "keyRule": "Brazzaville (1944) : assouplir la colonisation pour garder les colonies, sans parler d'indépendance.",
      "formulas": [],
      "workedExample": {
        "title": "Réforme ou indépendance ?",
        "statement": "La conférence de Brazzaville prévoit-elle l'indépendance des colonies ?",
        "methodSteps": [
          "Elle recommande de supprimer le travail forcé et l'indigénat.",
          "Elle prévoit des assemblées élues et une représentation à Paris.",
          "Mais elle écarte toute idée d'autonomie : « la notion d'Empire reste préférée »."
        ],
        "conclusion": "Non : Brazzaville réforme la colonisation, elle ne prépare pas l'indépendance."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "definition",
          "stepTitle": "La décolonisation",
          "stepTheme": "La décolonisation",
          "stepBadge": "La décolonisation",
          "paragraphText": "• Décolonisation : processus par lequel une colonie obtient son indépendance.\nAprès la Seconde Guerre mondiale (1939-1945), elle devient irréversible en Afrique.\nEn Côte d'Ivoire, elle est marquée par la personnalité de Félix Houphouët-Boigny.",
          "oralStory": {
            "title": "L'accession de la Côte d'Ivoire à l'indépendance",
            "era": "Côte d'Ivoire · 1944 – 1960",
            "beats": [
              {
                "id": "ci_indep_b1",
                "sceneKey": "colonial_treaty",
                "heading": "1. La phase de l'espoir (1944 – 1947)",
                "narration": "En 1944, le général de Gaulle réunit les gouverneurs français à Brazzaville : aucun Africain n'est invité, mais la conférence annonce la fin prochaine du travail forcé.",
                "caption": "Conférence de Brazzaville (1944) : réformes sans indépendance",
                "imageSrc": "/course-images/hist-ci-independance/scene-1-brazzaville-1944.jpg",
                "imageAlt": "Le général de Gaulle s'adresse aux gouverneurs coloniaux lors de la conférence de Brazzaville en 1944."
              },
              {
                "id": "ci_indep_b2",
                "sceneKey": "village_chief",
                "heading": "2. La phase de la lutte (1947 – 1950)",
                "narration": "Entre 1947 et 1950, les Ivoiriens se mobilisent autour de Félix Houphouët-Boigny et du PDCI-RDA pour défendre leurs droits et affronter une répression sévère.",
                "caption": "1947-1950 : mobilisation populaire en Côte d'Ivoire",
                "imageSrc": "/course-images/hist-ci-independance/scene-2-lutte-ci-1947.jpg",
                "imageAlt": "Un dirigeant politique ivoirien s'adresse à la foule des planteurs et citoyens réunis."
              },
              {
                "id": "ci_indep_b3",
                "sceneKey": "indirect_council",
                "heading": "3. Collaboration et indépendance (1950 – 1960)",
                "narration": "Après la collaboration politique des années 1950 et les étapes de la loi-cadre, la Côte d'Ivoire accède finalement à l'indépendance le 7 août 1960.",
                "caption": "7 août 1960 : indépendance de la Côte d'Ivoire",
                "imageSrc": "/course-images/hist-ci-independance/scene-3-independance-1960.jpg",
                "imageAlt": "Célébration de l'indépendance à Abidjan en 1960 sous les drapeaux orange, blanc et vert."
              }
            ],
            "konanPrompt": "Maintenant que tu connais les grandes étapes, réponds juste en dessous : que désigne la décolonisation ?"
          },
          "exercise": {
            "id": "terminale_hg_histoire_t2_l02_accession_ci_independance_p01_q1",
            "type": "mcq",
            "prompt": "Que désigne la décolonisation ?",
            "options": [
              "La conquête de nouvelles colonies",
              "Le retour des colons en Afrique",
              "Le processus par lequel une colonie accède à l'indépendance",
              "La création de l'Union africaine"
            ],
            "correctAnswerIndex": 2,
            "explanation": "Décoloniser, c'est mettre fin à la domination coloniale."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "propriete",
          "stepTitle": "Trois grandes phases",
          "stepTheme": "Trois grandes phases",
          "stepBadge": "Trois grandes phases",
          "paragraphText": "L'accession de la Côte d'Ivoire à l'indépendance se fait en trois phases :\n• 1944-1947 : la phase de l'espoir ;\n• 1947-1950 : la phase de la lutte ;\n• 1950-1960 : la phase de la collaboration.",
          "exercise": {
            "id": "terminale_hg_histoire_t2_l02_accession_ci_independance_p01_q2",
            "type": "mcq",
            "prompt": "Quelle phase correspond aux années 1947-1950 ?",
            "options": [
              "La phase de la lutte",
              "La phase de l'espoir",
              "La phase de la collaboration",
              "La phase de l'indépendance totale"
            ],
            "correctAnswerIndex": 0,
            "explanation": "1944-1947 : espoir ; 1947-1950 : lutte ; 1950-1960 : collaboration."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "propriete",
          "stepTitle": "Le contexte de 1944",
          "stepTheme": "Le contexte de 1944",
          "stepBadge": "Le contexte de 1944",
          "paragraphText": "• La guerre touche à sa fin et la France est affaiblie militairement et économiquement.\n• Le monde devient favorable à la décolonisation.\n• En Afrique du Nord (Tunisie, Algérie), les nationalistes gagnent du terrain.\nDe Gaulle veut garder les colonies françaises.",
          "exercise": {
            "id": "terminale_hg_histoire_t2_l02_accession_ci_independance_p01_q3",
            "type": "mcq",
            "prompt": "Pourquoi de Gaulle réunit-il la conférence de Brazzaville en 1944 ?",
            "options": [
              "Pour proclamer l'indépendance de l'Afrique",
              "Pour déclarer la guerre à l'Allemagne",
              "Pour créer l'Union africaine",
              "Pour garder les colonies en améliorant la vie des colonisés"
            ],
            "correctAnswerIndex": 3,
            "explanation": "Affaiblie, la France veut conserver son empire en accordant quelques réformes."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "exemple",
          "stepTitle": "Une conférence sans Africains",
          "stepTheme": "Une conférence sans Africains",
          "stepBadge": "Une conférence sans Africains",
          "paragraphText": "La conférence se tient du 30 janvier au 8 février 1944 à Brazzaville (Congo).\nElle réunit des gouverneurs et des responsables de l'administration coloniale.\nAucune élite africaine n'y est invitée.",
          "exercise": {
            "id": "terminale_hg_histoire_t2_l02_accession_ci_independance_p01_q4",
            "type": "mcq",
            "prompt": "Qui n'est pas invité à la conférence de Brazzaville ?",
            "options": [
              "Les gouverneurs des colonies",
              "Les élites africaines",
              "Les responsables de l'administration coloniale",
              "Le général de Gaulle"
            ],
            "correctAnswerIndex": 1,
            "explanation": "On décide de l'avenir des colonies sans les colonisés."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "propriete",
          "stepTitle": "Les recommandations",
          "stepTheme": "Les recommandations",
          "stepBadge": "Les recommandations",
          "paragraphText": "• Suppression progressive du travail forcé et du code de l'indigénat.\n• Possibilité de créer des associations, des syndicats et des partis.\n• Représentation des Africains dans les assemblées françaises.\n• Accès des Africains à tous les emplois.",
          "exercise": {
            "id": "terminale_hg_histoire_t2_l02_accession_ci_independance_p01_q5",
            "type": "mcq",
            "prompt": "Laquelle de ces mesures est recommandée à Brazzaville ?",
            "options": [
              "L'indépendance immédiate des colonies",
              "La suppression progressive du travail forcé",
              "La création de l'armée ivoirienne",
              "Le départ de tous les colons"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Brazzaville veut assouplir le système colonial, pas y mettre fin."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "definition",
          "stepTitle": "Le code de l'indigénat",
          "stepTheme": "Le code de l'indigénat",
          "stepBadge": "Le code de l'indigénat",
          "paragraphText": "• Code de l'indigénat : ensemble de règles qui permettaient à l'administration coloniale de punir les « indigènes » sans jugement (amendes, prison, travail).\nSa suppression est l'une des grandes revendications africaines.",
          "exercise": {
            "id": "terminale_hg_histoire_t2_l02_accession_ci_independance_p01_q6",
            "type": "mcq",
            "prompt": "Qu'est-ce que le code de l'indigénat ?",
            "options": [
              "Une constitution ivoirienne",
              "Un code de la route",
              "Un traité entre la France et la Côte d'Ivoire",
              "Des règles permettant de punir les colonisés sans jugement"
            ],
            "correctAnswerIndex": 3,
            "explanation": "L'indigénat soumettait les Africains à des sanctions arbitraires."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "piege",
          "stepTitle": "Brazzaville ne promet pas l'indépendance",
          "stepTheme": "Brazzaville ne promet pas l'indépendance",
          "stepBadge": "Brazzaville ne promet pas l'indépendance",
          "paragraphText": "Brazzaville améliore la condition des colonisés, mais refuse toute idée d'autonomie.\nSelon l'historien Ki-Zerbo, ces réformes « apparaîtront bien timides » : « la notion d'Empire reste préférée ».",
          "konanTip": "Brazzaville = réformes, pas indépendance.",
          "exercise": {
            "id": "terminale_hg_histoire_t2_l02_accession_ci_independance_p01_q7",
            "type": "mcq",
            "prompt": "Quelle affirmation sur la conférence de Brazzaville est juste ?",
            "options": [
              "Elle réforme la colonisation sans envisager l'indépendance",
              "Elle accorde l'indépendance à la Côte d'Ivoire",
              "Elle est dirigée par Houphouët-Boigny",
              "Elle a lieu en 1960"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Les réformes de 1944 visent à garder l'Empire, pas à le dissoudre."
          }
        },
        {
          "stepNumber": 8,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier la conférence de Brazzaville",
          "stepTheme": "Retenir : relier la conférence de Brazzaville",
          "stepBadge": "Retenir : relier la conférence de Brazzaville",
          "paragraphText": "Brazzaville assouplit la colonisation sans parler d'indépendance.\nAvant de continuer, vérifie que tu sais relier chaque élément à ce qui lui correspond, de tête.",
          "exercise": {
            "id": "terminale_hg_histoire_t2_l02_accession_ci_independance_p01_relier",
            "type": "match",
            "prompt": "La conférence de Brazzaville (1944) : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "Décolonisation",
                "right": "Une colonie obtient son indépendance"
              },
              {
                "left": "Phase de l'espoir",
                "right": "1944-1947"
              },
              {
                "left": "Conférence de Brazzaville",
                "right": "30 janvier - 8 février 1944"
              },
              {
                "left": "Code de l'indigénat",
                "right": "Punir les « indigènes » sans jugement"
              }
            ],
            "explanation": "La décolonisation est le processus par lequel une colonie devient indépendante. La conférence de Brazzaville (30 janvier - 8 février 1944), tenue sans Africains, recommande la fin progressive du travail forcé et du code de l'indigénat, mais refuse toute autonomie. Elle ouvre la phase de l'espoir (1944-1947)."
          }
        }
      ],
      "exercises": [
        {
          "id": "terminale_hg_histoire_t2_l02_accession_ci_independance_p01_q1",
          "type": "mcq",
          "prompt": "Que désigne la décolonisation ?",
          "options": [
            "La conquête de nouvelles colonies",
            "Le retour des colons en Afrique",
            "Le processus par lequel une colonie accède à l'indépendance",
            "La création de l'Union africaine"
          ],
          "correctAnswerIndex": 2,
          "explanation": "Décoloniser, c'est mettre fin à la domination coloniale."
        },
        {
          "id": "terminale_hg_histoire_t2_l02_accession_ci_independance_p01_q2",
          "type": "mcq",
          "prompt": "Quelle phase correspond aux années 1947-1950 ?",
          "options": [
            "La phase de la lutte",
            "La phase de l'espoir",
            "La phase de la collaboration",
            "La phase de l'indépendance totale"
          ],
          "correctAnswerIndex": 0,
          "explanation": "1944-1947 : espoir ; 1947-1950 : lutte ; 1950-1960 : collaboration."
        },
        {
          "id": "terminale_hg_histoire_t2_l02_accession_ci_independance_p01_q3",
          "type": "mcq",
          "prompt": "Pourquoi de Gaulle réunit-il la conférence de Brazzaville en 1944 ?",
          "options": [
            "Pour proclamer l'indépendance de l'Afrique",
            "Pour déclarer la guerre à l'Allemagne",
            "Pour créer l'Union africaine",
            "Pour garder les colonies en améliorant la vie des colonisés"
          ],
          "correctAnswerIndex": 3,
          "explanation": "Affaiblie, la France veut conserver son empire en accordant quelques réformes."
        },
        {
          "id": "terminale_hg_histoire_t2_l02_accession_ci_independance_p01_q4",
          "type": "mcq",
          "prompt": "Qui n'est pas invité à la conférence de Brazzaville ?",
          "options": [
            "Les gouverneurs des colonies",
            "Les élites africaines",
            "Les responsables de l'administration coloniale",
            "Le général de Gaulle"
          ],
          "correctAnswerIndex": 1,
          "explanation": "On décide de l'avenir des colonies sans les colonisés."
        },
        {
          "id": "terminale_hg_histoire_t2_l02_accession_ci_independance_p01_q5",
          "type": "mcq",
          "prompt": "Laquelle de ces mesures est recommandée à Brazzaville ?",
          "options": [
            "L'indépendance immédiate des colonies",
            "La suppression progressive du travail forcé",
            "La création de l'armée ivoirienne",
            "Le départ de tous les colons"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Brazzaville veut assouplir le système colonial, pas y mettre fin."
        },
        {
          "id": "terminale_hg_histoire_t2_l02_accession_ci_independance_p01_q6",
          "type": "mcq",
          "prompt": "Qu'est-ce que le code de l'indigénat ?",
          "options": [
            "Une constitution ivoirienne",
            "Un code de la route",
            "Un traité entre la France et la Côte d'Ivoire",
            "Des règles permettant de punir les colonisés sans jugement"
          ],
          "correctAnswerIndex": 3,
          "explanation": "L'indigénat soumettait les Africains à des sanctions arbitraires."
        },
        {
          "id": "terminale_hg_histoire_t2_l02_accession_ci_independance_p01_q7",
          "type": "mcq",
          "prompt": "Quelle affirmation sur la conférence de Brazzaville est juste ?",
          "options": [
            "Elle réforme la colonisation sans envisager l'indépendance",
            "Elle accorde l'indépendance à la Côte d'Ivoire",
            "Elle est dirigée par Houphouët-Boigny",
            "Elle a lieu en 1960"
          ],
          "correctAnswerIndex": 0,
          "explanation": "Les réformes de 1944 visent à garder l'Empire, pas à le dissoudre."
        },
        {
          "id": "terminale_hg_histoire_t2_l02_accession_ci_independance_p01_relier",
          "type": "match",
          "prompt": "La conférence de Brazzaville (1944) : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "Décolonisation",
              "right": "Une colonie obtient son indépendance"
            },
            {
              "left": "Phase de l'espoir",
              "right": "1944-1947"
            },
            {
              "left": "Conférence de Brazzaville",
              "right": "30 janvier - 8 février 1944"
            },
            {
              "left": "Code de l'indigénat",
              "right": "Punir les « indigènes » sans jugement"
            }
          ],
          "explanation": "La décolonisation est le processus par lequel une colonie devient indépendante. La conférence de Brazzaville (30 janvier - 8 février 1944), tenue sans Africains, recommande la fin progressive du travail forcé et du code de l'indigénat, mais refuse toute autonomie. Elle ouvre la phase de l'espoir (1944-1947)."
        }
      ]
    },
    {
      "id": "terminale_hg_histoire_t2_l02_accession_ci_independance_p02",
      "order": 2,
      "title": "La phase de l'espoir en Côte d'Ivoire",
      "summary": "Le gouverneur Latrille, le Syndicat agricole africain, l'élection d'Houphouët-Boigny et la naissance du PDCI.",
      "conceptExplanation": "En Côte d'Ivoire, le gouverneur André Latrille applique les recommandations de Brazzaville.\nIl favorise la création du Syndicat agricole africain (SAA) en 1944, qui défend les planteurs africains.\nFélix Houphouët-Boigny est élu député à l'Assemblée constituante française en octobre 1945.\nLe Parti démocratique de Côte d'Ivoire (PDCI) est créé le 9 avril 1946.",
      "keyRule": "Latrille + SAA + Houphouët député + PDCI : l'espoir d'une émancipation par les réformes.",
      "formulas": [],
      "workedExample": {
        "title": "Mettre les événements dans l'ordre",
        "statement": "Classe : création du PDCI, création du SAA, élection d'Houphouët-Boigny comme député.",
        "methodSteps": [
          "SAA : 1944.",
          "Élection d'Houphouët-Boigny : octobre 1945.",
          "PDCI : 9 avril 1946."
        ],
        "conclusion": "Le syndicat des planteurs précède le parti : le combat économique ouvre le combat politique."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "exemple",
          "stepTitle": "Le gouverneur Latrille",
          "stepTheme": "Le gouverneur Latrille",
          "stepBadge": "Le gouverneur Latrille",
          "paragraphText": "André Latrille est gouverneur de la Côte d'Ivoire depuis août 1943.\nIl applique sincèrement les recommandations de Brazzaville.\nLes colons le jugent trop favorable aux Africains et le traitent de « communiste ».",
          "exercise": {
            "id": "terminale_hg_histoire_t2_l02_accession_ci_independance_p02_q1",
            "type": "mcq",
            "prompt": "Quel gouverneur applique en Côte d'Ivoire les recommandations de Brazzaville ?",
            "options": [
              "Laurent Péchoux",
              "Gaston Defferre",
              "André Latrille",
              "François Mitterrand"
            ],
            "correctAnswerIndex": 2,
            "explanation": "Latrille applique l'esprit de Brazzaville ; Péchoux, son successeur, réprimera le PDCI."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "definition",
          "stepTitle": "Le Syndicat agricole africain",
          "stepTheme": "Le Syndicat agricole africain",
          "stepBadge": "Le Syndicat agricole africain",
          "paragraphText": "• SAA (Syndicat agricole africain) : syndicat créé en 1944 par des planteurs africains, dirigé par Félix Houphouët-Boigny.\nIl défend les planteurs face aux colons, qui étaient avantagés (prix, main-d'œuvre).",
          "exercise": {
            "id": "terminale_hg_histoire_t2_l02_accession_ci_independance_p02_q2",
            "type": "mcq",
            "prompt": "Qui le Syndicat agricole africain défend-il ?",
            "options": [
              "Les colons européens",
              "Les fonctionnaires français",
              "Les commerçants libanais",
              "Les planteurs africains"
            ],
            "correctAnswerIndex": 3,
            "explanation": "Le SAA défend les planteurs africains, désavantagés face aux colons."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "propriete",
          "stepTitle": "Les acquis du SAA",
          "stepTheme": "Les acquis du SAA",
          "stepBadge": "Les acquis du SAA",
          "paragraphText": "Grâce au SAA et au soutien de Latrille :\n• meilleurs prix d'achat des produits agricoles ;\n• suppression des intermédiaires ;\n• possibilité pour les Africains de recruter de la main-d'œuvre.",
          "exercise": {
            "id": "terminale_hg_histoire_t2_l02_accession_ci_independance_p02_q3",
            "type": "mcq",
            "prompt": "Lequel de ces acquis est obtenu par les planteurs africains ?",
            "options": [
              "La suppression de toutes les taxes",
              "L'indépendance de la Côte d'Ivoire",
              "De meilleurs prix d'achat de leurs produits",
              "La fermeture des plantations des colons"
            ],
            "correctAnswerIndex": 2,
            "explanation": "Les planteurs africains obtiennent de meilleurs prix et le droit de recruter des travailleurs."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "exemple",
          "stepTitle": "Houphouët-Boigny député",
          "stepTheme": "Houphouët-Boigny député",
          "stepBadge": "Houphouët-Boigny député",
          "paragraphText": "Le 21 octobre 1945, Félix Houphouët-Boigny est élu député de Côte d'Ivoire à l'Assemblée constituante française.\nIl peut désormais défendre les Africains à Paris.",
          "exercise": {
            "id": "terminale_hg_histoire_t2_l02_accession_ci_independance_p02_q4",
            "type": "mcq",
            "prompt": "À quelle assemblée Houphouët-Boigny est-il élu en octobre 1945 ?",
            "options": [
              "L'Assemblée nationale ivoirienne",
              "L'Assemblée constituante française",
              "Le Parlement panafricain",
              "Le Conseil de sécurité de l'ONU"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Il siège à Paris, à l'Assemblée constituante qui prépare la nouvelle constitution française."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "exemple",
          "stepTitle": "La naissance du PDCI",
          "stepTheme": "La naissance du PDCI",
          "stepBadge": "La naissance du PDCI",
          "paragraphText": "Le Parti démocratique de Côte d'Ivoire (PDCI) est créé le 9 avril 1946.\nD'autres partis apparaissent aussi en 1946 (Parti progressiste, Mouvement républicain populaire…).",
          "exercise": {
            "id": "terminale_hg_histoire_t2_l02_accession_ci_independance_p02_q5",
            "type": "mcq",
            "prompt": "Quand le PDCI est-il créé ?",
            "options": [
              "Le 9 avril 1946",
              "Le 7 août 1960",
              "Le 18 octobre 1946",
              "Le 8 février 1944"
            ],
            "correctAnswerIndex": 0,
            "explanation": "PDCI : 9 avril 1946. 18 octobre 1946 : RDA ; 8 février 1944 : fin de Brazzaville ; 7 août 1960 : indépendance."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "piege",
          "stepTitle": "SAA ou PDCI ?",
          "stepTheme": "SAA ou PDCI ?",
          "stepBadge": "SAA ou PDCI ?",
          "paragraphText": "• Le SAA (1944) est un syndicat : il défend des intérêts économiques (les planteurs).\n• Le PDCI (1946) est un parti politique : il veut conquérir le pouvoir et l'émancipation.\nLe syndicat a préparé le terrain du parti.",
          "exercise": {
            "id": "terminale_hg_histoire_t2_l02_accession_ci_independance_p02_q6",
            "type": "mcq",
            "prompt": "Quelle différence entre le SAA et le PDCI ?",
            "options": [
              "Le SAA est un syndicat de planteurs, le PDCI un parti politique",
              "Le SAA est un parti, le PDCI un syndicat",
              "Les deux sont des partis communistes",
              "Les deux sont créés en 1960"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Le SAA défend les planteurs ; le PDCI mène le combat politique."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier la phase de l'espoir",
          "stepTheme": "Retenir : relier la phase de l'espoir",
          "stepBadge": "Retenir : relier la phase de l'espoir",
          "paragraphText": "Un gouverneur ouvert, un syndicat, un député, un parti : l'espoir grandit.\nAvant de continuer, vérifie que tu sais relier chaque élément à ce qui lui correspond, de tête.",
          "exercise": {
            "id": "terminale_hg_histoire_t2_l02_accession_ci_independance_p02_relier",
            "type": "match",
            "prompt": "La phase de l'espoir (1944-1947) : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "André Latrille",
                "right": "Gouverneur qui applique Brazzaville"
              },
              {
                "left": "SAA (1944)",
                "right": "Syndicat qui défend les planteurs"
              },
              {
                "left": "21 octobre 1945",
                "right": "Houphouët-Boigny élu député"
              },
              {
                "left": "PDCI",
                "right": "Parti politique créé le 9 avril 1946"
              }
            ],
            "explanation": "Le gouverneur Latrille applique sincèrement les recommandations de Brazzaville. Le SAA, créé en 1944 et dirigé par Houphouët-Boigny, est un syndicat qui défend les intérêts des planteurs. Houphouët-Boigny est élu député le 21 octobre 1945. Le PDCI, parti politique, naît le 9 avril 1946."
          }
        }
      ],
      "exercises": [
        {
          "id": "terminale_hg_histoire_t2_l02_accession_ci_independance_p02_q1",
          "type": "mcq",
          "prompt": "Quel gouverneur applique en Côte d'Ivoire les recommandations de Brazzaville ?",
          "options": [
            "Laurent Péchoux",
            "Gaston Defferre",
            "André Latrille",
            "François Mitterrand"
          ],
          "correctAnswerIndex": 2,
          "explanation": "Latrille applique l'esprit de Brazzaville ; Péchoux, son successeur, réprimera le PDCI."
        },
        {
          "id": "terminale_hg_histoire_t2_l02_accession_ci_independance_p02_q2",
          "type": "mcq",
          "prompt": "Qui le Syndicat agricole africain défend-il ?",
          "options": [
            "Les colons européens",
            "Les fonctionnaires français",
            "Les commerçants libanais",
            "Les planteurs africains"
          ],
          "correctAnswerIndex": 3,
          "explanation": "Le SAA défend les planteurs africains, désavantagés face aux colons."
        },
        {
          "id": "terminale_hg_histoire_t2_l02_accession_ci_independance_p02_q3",
          "type": "mcq",
          "prompt": "Lequel de ces acquis est obtenu par les planteurs africains ?",
          "options": [
            "La suppression de toutes les taxes",
            "L'indépendance de la Côte d'Ivoire",
            "De meilleurs prix d'achat de leurs produits",
            "La fermeture des plantations des colons"
          ],
          "correctAnswerIndex": 2,
          "explanation": "Les planteurs africains obtiennent de meilleurs prix et le droit de recruter des travailleurs."
        },
        {
          "id": "terminale_hg_histoire_t2_l02_accession_ci_independance_p02_q4",
          "type": "mcq",
          "prompt": "À quelle assemblée Houphouët-Boigny est-il élu en octobre 1945 ?",
          "options": [
            "L'Assemblée nationale ivoirienne",
            "L'Assemblée constituante française",
            "Le Parlement panafricain",
            "Le Conseil de sécurité de l'ONU"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Il siège à Paris, à l'Assemblée constituante qui prépare la nouvelle constitution française."
        },
        {
          "id": "terminale_hg_histoire_t2_l02_accession_ci_independance_p02_q5",
          "type": "mcq",
          "prompt": "Quand le PDCI est-il créé ?",
          "options": [
            "Le 9 avril 1946",
            "Le 7 août 1960",
            "Le 18 octobre 1946",
            "Le 8 février 1944"
          ],
          "correctAnswerIndex": 0,
          "explanation": "PDCI : 9 avril 1946. 18 octobre 1946 : RDA ; 8 février 1944 : fin de Brazzaville ; 7 août 1960 : indépendance."
        },
        {
          "id": "terminale_hg_histoire_t2_l02_accession_ci_independance_p02_q6",
          "type": "mcq",
          "prompt": "Quelle différence entre le SAA et le PDCI ?",
          "options": [
            "Le SAA est un syndicat de planteurs, le PDCI un parti politique",
            "Le SAA est un parti, le PDCI un syndicat",
            "Les deux sont des partis communistes",
            "Les deux sont créés en 1960"
          ],
          "correctAnswerIndex": 0,
          "explanation": "Le SAA défend les planteurs ; le PDCI mène le combat politique."
        },
        {
          "id": "terminale_hg_histoire_t2_l02_accession_ci_independance_p02_relier",
          "type": "match",
          "prompt": "La phase de l'espoir (1944-1947) : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "André Latrille",
              "right": "Gouverneur qui applique Brazzaville"
            },
            {
              "left": "SAA (1944)",
              "right": "Syndicat qui défend les planteurs"
            },
            {
              "left": "21 octobre 1945",
              "right": "Houphouët-Boigny élu député"
            },
            {
              "left": "PDCI",
              "right": "Parti politique créé le 9 avril 1946"
            }
          ],
          "explanation": "Le gouverneur Latrille applique sincèrement les recommandations de Brazzaville. Le SAA, créé en 1944 et dirigé par Houphouët-Boigny, est un syndicat qui défend les intérêts des planteurs. Houphouët-Boigny est élu député le 21 octobre 1945. Le PDCI, parti politique, naît le 9 avril 1946."
        }
      ]
    },
    {
      "id": "terminale_hg_histoire_t2_l02_accession_ci_independance_p03",
      "order": 3,
      "title": "L'Union française et le RDA",
      "summary": "Les acquis de 1946 et la naissance du Rassemblement démocratique africain.",
      "conceptExplanation": "En 1946, les députés africains obtiennent de grandes avancées : suppression du travail forcé (loi Houphouët-Boigny du 11 avril 1946) et citoyenneté française (loi Lamine Guèye du 7 mai 1946).\nLa constitution d'octobre 1946 crée l'Union française (27 octobre 1946) : l'expression « Empire colonial » disparaît.\nMais cette Union reste assimilationniste et ne prévoit pas l'indépendance.\nLe 18 octobre 1946, à Bamako, les leaders africains créent le Rassemblement démocratique africain (RDA), présidé par Houphouët-Boigny ; le PDCI en devient la section ivoirienne.",
      "keyRule": "1946 : fin du travail forcé, citoyenneté, Union française, et naissance du RDA à Bamako.",
      "formulas": [],
      "workedExample": {
        "title": "Associer une date à un événement",
        "statement": "Que s'est-il passé le 11 avril 1946 ?",
        "methodSteps": [
          "Houphouët-Boigny est député à Paris.",
          "Il fait voter la loi qui porte son nom."
        ],
        "conclusion": "Le 11 avril 1946, la loi Houphouët-Boigny supprime le travail forcé."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "exemple",
          "stepTitle": "La fin du travail forcé",
          "stepTheme": "La fin du travail forcé",
          "stepBadge": "La fin du travail forcé",
          "paragraphText": "Le 11 avril 1946, la loi Houphouët-Boigny supprime le travail forcé dans les colonies françaises.\nC'est une immense victoire pour les populations africaines.",
          "exercise": {
            "id": "terminale_hg_histoire_t2_l02_accession_ci_independance_p03_q1",
            "type": "mcq",
            "prompt": "Que supprime la loi Houphouët-Boigny du 11 avril 1946 ?",
            "options": [
              "Le franc CFA",
              "Le travail forcé",
              "Le PDCI",
              "La conférence de Brazzaville"
            ],
            "correctAnswerIndex": 1,
            "explanation": "La loi Houphouët-Boigny met fin au travail forcé."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "exemple",
          "stepTitle": "La loi Lamine Guèye",
          "stepTheme": "La loi Lamine Guèye",
          "stepBadge": "La loi Lamine Guèye",
          "paragraphText": "Le 7 mai 1946, la loi Lamine Guèye (député du Sénégal) accorde la citoyenneté française aux habitants des colonies.\nLes « indigènes » deviennent des citoyens.",
          "exercise": {
            "id": "terminale_hg_histoire_t2_l02_accession_ci_independance_p03_q2",
            "type": "mcq",
            "prompt": "Qu'accorde la loi Lamine Guèye du 7 mai 1946 ?",
            "options": [
              "L'indépendance du Sénégal",
              "La suppression du travail forcé",
              "La citoyenneté française aux colonisés",
              "La création du RDA"
            ],
            "correctAnswerIndex": 2,
            "explanation": "Elle fait des colonisés des citoyens français."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "definition",
          "stepTitle": "L'Union française",
          "stepTheme": "L'Union française",
          "stepBadge": "L'Union française",
          "paragraphText": "• Union française : ensemble créé par la constitution de la IVe République (27 octobre 1946) qui regroupe la France, ses départements et territoires d'outre-mer et les territoires et États associés.\nL'expression « Empire colonial » est supprimée.",
          "exercise": {
            "id": "terminale_hg_histoire_t2_l02_accession_ci_independance_p03_q3",
            "type": "mcq",
            "prompt": "Quelle expression disparaît avec l'Union française en 1946 ?",
            "options": [
              "« République française »",
              "« Côte d'Ivoire »",
              "« Afrique occidentale »",
              "« Empire colonial »"
            ],
            "correctAnswerIndex": 3,
            "explanation": "L'Union française remplace le mot « Empire » mais garde la domination française."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "piege",
          "stepTitle": "Une Union assimilationniste",
          "stepTheme": "Une Union assimilationniste",
          "stepBadge": "Une Union assimilationniste",
          "paragraphText": "L'Union française ne prévoit pas l'indépendance : elle cherche à assimiler les colonies à la France.\nLes espoirs d'émancipation réelle sont déçus.\nLes leaders africains décident alors de s'unir pour lutter.",
          "exercise": {
            "id": "terminale_hg_histoire_t2_l02_accession_ci_independance_p03_q4",
            "type": "mcq",
            "prompt": "Pourquoi l'Union française déçoit-elle les leaders africains ?",
            "options": [
              "Parce qu'elle donne l'indépendance trop vite",
              "Parce qu'elle supprime la citoyenneté",
              "Parce qu'elle ne prévoit pas d'indépendance réelle",
              "Parce qu'elle rétablit le travail forcé"
            ],
            "correctAnswerIndex": 2,
            "explanation": "Assimilationniste, l'Union française maintient les colonies sous l'autorité de la France."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "definition",
          "stepTitle": "Le RDA",
          "stepTheme": "Le RDA",
          "stepBadge": "Le RDA",
          "paragraphText": "• RDA (Rassemblement démocratique africain) : mouvement anticolonial créé à Bamako le 18 octobre 1946 pour unir les leaders d'Afrique noire française.\nIl a des sections dans chaque territoire : le PDCI devient le PDCI-RDA.\nSon président est Félix Houphouët-Boigny.",
          "exercise": {
            "id": "terminale_hg_histoire_t2_l02_accession_ci_independance_p03_q5",
            "type": "mcq",
            "prompt": "Où et quand le RDA est-il créé ?",
            "options": [
              "À Abidjan, le 9 avril 1946",
              "À Brazzaville, en février 1944",
              "À Dakar, en 1960",
              "À Bamako, le 18 octobre 1946"
            ],
            "correctAnswerIndex": 3,
            "explanation": "Le RDA naît au congrès de Bamako, le 18 octobre 1946."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "piege",
          "stepTitle": "Erreur dans le PDF : le secrétaire général du RDA",
          "stepTheme": "Erreur dans le PDF : le secrétaire général du RDA",
          "stepBadge": "Erreur dans le PDF : le secrétaire général du RDA",
          "paragraphText": "Le PDF donne Fily Dabo Sissoko comme secrétaire général du RDA.\nEn réalité, Fily Dabo Sissoko n'a pas rejoint le RDA ; le secrétaire général était Gabriel d'Arboussier.\nRetiens surtout : président du RDA, Houphouët-Boigny.",
          "exercise": {
            "id": "terminale_hg_histoire_t2_l02_accession_ci_independance_p03_q6",
            "type": "mcq",
            "prompt": "Qui est le premier président du RDA ?",
            "options": [
              "Félix Houphouët-Boigny",
              "Léopold Sédar Senghor",
              "Sékou Touré",
              "Lamine Guèye"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Houphouët-Boigny préside le RDA dès sa création en 1946."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier l'Union française et le RDA",
          "stepTheme": "Retenir : relier l'Union française et le RDA",
          "stepBadge": "Retenir : relier l'Union française et le RDA",
          "paragraphText": "1946 apporte de grandes lois, mais pas l'indépendance.\nAvant de continuer, vérifie que tu sais relier chaque élément à ce qui lui correspond, de tête.",
          "exercise": {
            "id": "terminale_hg_histoire_t2_l02_accession_ci_independance_p03_relier",
            "type": "match",
            "prompt": "L'Union française et le RDA (1946) : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "Loi Houphouët-Boigny (11 avril 1946)",
                "right": "Supprime le travail forcé"
              },
              {
                "left": "Loi Lamine Guèye (7 mai 1946)",
                "right": "Accorde la citoyenneté française"
              },
              {
                "left": "Union française",
                "right": "Assimiler les colonies à la France"
              },
              {
                "left": "RDA",
                "right": "Créé à Bamako le 18 octobre 1946"
              }
            ],
            "explanation": "La loi Houphouët-Boigny supprime le travail forcé ; la loi Lamine Guèye accorde la citoyenneté française. L'Union française, créée par la constitution de 1946, est assimilationniste : elle ne prévoit pas l'indépendance. Le RDA naît à Bamako ; son président est Houphouët-Boigny, son secrétaire général Gabriel d'Arboussier."
          }
        }
      ],
      "exercises": [
        {
          "id": "terminale_hg_histoire_t2_l02_accession_ci_independance_p03_q1",
          "type": "mcq",
          "prompt": "Que supprime la loi Houphouët-Boigny du 11 avril 1946 ?",
          "options": [
            "Le franc CFA",
            "Le travail forcé",
            "Le PDCI",
            "La conférence de Brazzaville"
          ],
          "correctAnswerIndex": 1,
          "explanation": "La loi Houphouët-Boigny met fin au travail forcé."
        },
        {
          "id": "terminale_hg_histoire_t2_l02_accession_ci_independance_p03_q2",
          "type": "mcq",
          "prompt": "Qu'accorde la loi Lamine Guèye du 7 mai 1946 ?",
          "options": [
            "L'indépendance du Sénégal",
            "La suppression du travail forcé",
            "La citoyenneté française aux colonisés",
            "La création du RDA"
          ],
          "correctAnswerIndex": 2,
          "explanation": "Elle fait des colonisés des citoyens français."
        },
        {
          "id": "terminale_hg_histoire_t2_l02_accession_ci_independance_p03_q3",
          "type": "mcq",
          "prompt": "Quelle expression disparaît avec l'Union française en 1946 ?",
          "options": [
            "« République française »",
            "« Côte d'Ivoire »",
            "« Afrique occidentale »",
            "« Empire colonial »"
          ],
          "correctAnswerIndex": 3,
          "explanation": "L'Union française remplace le mot « Empire » mais garde la domination française."
        },
        {
          "id": "terminale_hg_histoire_t2_l02_accession_ci_independance_p03_q4",
          "type": "mcq",
          "prompt": "Pourquoi l'Union française déçoit-elle les leaders africains ?",
          "options": [
            "Parce qu'elle donne l'indépendance trop vite",
            "Parce qu'elle supprime la citoyenneté",
            "Parce qu'elle ne prévoit pas d'indépendance réelle",
            "Parce qu'elle rétablit le travail forcé"
          ],
          "correctAnswerIndex": 2,
          "explanation": "Assimilationniste, l'Union française maintient les colonies sous l'autorité de la France."
        },
        {
          "id": "terminale_hg_histoire_t2_l02_accession_ci_independance_p03_q5",
          "type": "mcq",
          "prompt": "Où et quand le RDA est-il créé ?",
          "options": [
            "À Abidjan, le 9 avril 1946",
            "À Brazzaville, en février 1944",
            "À Dakar, en 1960",
            "À Bamako, le 18 octobre 1946"
          ],
          "correctAnswerIndex": 3,
          "explanation": "Le RDA naît au congrès de Bamako, le 18 octobre 1946."
        },
        {
          "id": "terminale_hg_histoire_t2_l02_accession_ci_independance_p03_q6",
          "type": "mcq",
          "prompt": "Qui est le premier président du RDA ?",
          "options": [
            "Félix Houphouët-Boigny",
            "Léopold Sédar Senghor",
            "Sékou Touré",
            "Lamine Guèye"
          ],
          "correctAnswerIndex": 0,
          "explanation": "Houphouët-Boigny préside le RDA dès sa création en 1946."
        },
        {
          "id": "terminale_hg_histoire_t2_l02_accession_ci_independance_p03_relier",
          "type": "match",
          "prompt": "L'Union française et le RDA (1946) : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "Loi Houphouët-Boigny (11 avril 1946)",
              "right": "Supprime le travail forcé"
            },
            {
              "left": "Loi Lamine Guèye (7 mai 1946)",
              "right": "Accorde la citoyenneté française"
            },
            {
              "left": "Union française",
              "right": "Assimiler les colonies à la France"
            },
            {
              "left": "RDA",
              "right": "Créé à Bamako le 18 octobre 1946"
            }
          ],
          "explanation": "La loi Houphouët-Boigny supprime le travail forcé ; la loi Lamine Guèye accorde la citoyenneté française. L'Union française, créée par la constitution de 1946, est assimilationniste : elle ne prévoit pas l'indépendance. Le RDA naît à Bamako ; son président est Houphouët-Boigny, son secrétaire général Gabriel d'Arboussier."
        }
      ]
    },
    {
      "id": "terminale_hg_histoire_t2_l02_accession_ci_independance_p04",
      "order": 4,
      "title": "La phase de la lutte (1947-1950)",
      "summary": "L'apparentement au Parti communiste, la résistance du PDCI-RDA et la répression du gouverneur Péchoux.",
      "conceptExplanation": "Le RDA s'apparente au Parti communiste français (PCF), qui le soutient au Parlement.\nEn pleine guerre froide, cette alliance inquiète la France : l'administration coloniale passe à l'offensive.\nLe PDCI-RDA résiste : journaux, meetings, marches, boycotts.\nLe gouverneur Latrille est remplacé par Laurent Péchoux, chargé de réprimer le PDCI-RDA ; l'administration soutient des partis rivaux (BDE).\nIncidents de Treichville (février 1949), marche des femmes sur Grand-Bassam, troubles de Bouaflé, Séguéla et Dimbokro (1950) : 52 morts.",
      "keyRule": "Apparentement au PCF → répression de Péchoux → lourd bilan en 1950.",
      "formulas": [],
      "workedExample": {
        "title": "Expliquer la répression",
        "statement": "Pourquoi l'administration réprime-t-elle le PDCI-RDA à partir de 1948 ?",
        "methodSteps": [
          "Le RDA est apparenté au Parti communiste.",
          "En pleine guerre froide, le communisme est combattu en Europe occidentale.",
          "Les boycotts du PDCI font perdre leurs privilèges aux colons."
        ],
        "conclusion": "Perçu comme communiste et dangereux pour les colons, le PDCI-RDA est réprimé."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "definition",
          "stepTitle": "L'apparentement",
          "stepTheme": "L'apparentement",
          "stepBadge": "L'apparentement",
          "paragraphText": "• Apparentement : alliance d'un groupe de députés avec un parti au Parlement.\nLe RDA s'apparente au Parti communiste français (PCF), qui soutient sa lutte (financement, formation, votes).",
          "exercise": {
            "id": "terminale_hg_histoire_t2_l02_accession_ci_independance_p04_q1",
            "type": "mcq",
            "prompt": "À quel parti français le RDA s'apparente-t-il ?",
            "options": [
              "À l'UDSR de Mitterrand",
              "Au Parti communiste français",
              "Au Mouvement républicain populaire",
              "À la SFIO"
            ],
            "correctAnswerIndex": 1,
            "explanation": "L'apparentement lie le RDA au PCF ; il s'alliera à l'UDSR seulement après 1950."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "propriete",
          "stepTitle": "Un danger pour la France",
          "stepTheme": "Un danger pour la France",
          "stepBadge": "Un danger pour la France",
          "paragraphText": "En pleine guerre froide, le communisme est combattu en Europe occidentale.\nEn 1947, les communistes quittent le gouvernement français.\nL'alliance du RDA avec le PCF apparaît comme un danger : MRP et SFIO combattent le PDCI.",
          "exercise": {
            "id": "terminale_hg_histoire_t2_l02_accession_ci_independance_p04_q2",
            "type": "mcq",
            "prompt": "Pourquoi l'apparentement au PCF inquiète-t-il la France ?",
            "options": [
              "Parce que le PCF veut garder les colonies",
              "Parce que le communisme est combattu en pleine guerre froide",
              "Parce que le PCF est interdit en Afrique depuis 1900",
              "Parce que le RDA soutient de Gaulle"
            ],
            "correctAnswerIndex": 1,
            "explanation": "La guerre froide fait du communisme l'ennemi : un parti allié aux communistes devient suspect."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "exemple",
          "stepTitle": "Les formes de la lutte",
          "stepTheme": "Les formes de la lutte",
          "stepBadge": "Les formes de la lutte",
          "paragraphText": "Le PDCI-RDA résiste par :\n• des journaux et des meetings ;\n• des marches de protestation ;\n• le boycott du travail chez les colons ;\n• le boycott des magasins des colons.",
          "exercise": {
            "id": "terminale_hg_histoire_t2_l02_accession_ci_independance_p04_q3",
            "type": "mcq",
            "prompt": "Laquelle de ces actions est une forme de lutte du PDCI-RDA ?",
            "options": [
              "Le boycott des magasins des colons",
              "La signature de la loi-cadre",
              "La création de l'Union française",
              "Le référendum de 1958"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Les boycotts privaient les colons de main-d'œuvre et de clients."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "exemple",
          "stepTitle": "Le gouverneur Péchoux",
          "stepTheme": "Le gouverneur Péchoux",
          "stepBadge": "Le gouverneur Péchoux",
          "paragraphText": "Profitant d'incidents à Abengourou, l'administration remplace Latrille, jugé trop favorable aux Noirs, par Laurent Péchoux.\nSa mission : réprimer le PDCI-RDA, accusé d'être communiste.\nIl soutient des partis rivaux, comme le Bloc démocratique éburnéen (BDE) d'Étienne Djaument (1948).",
          "exercise": {
            "id": "terminale_hg_histoire_t2_l02_accession_ci_independance_p04_q4",
            "type": "mcq",
            "prompt": "Quelle est la mission du gouverneur Laurent Péchoux ?",
            "options": [
              "Appliquer les recommandations de Brazzaville",
              "Préparer l'indépendance",
              "Créer le Syndicat agricole africain",
              "Réprimer le PDCI-RDA"
            ],
            "correctAnswerIndex": 3,
            "explanation": "Péchoux arrive pour briser le PDCI-RDA."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "exemple",
          "stepTitle": "Treichville et Grand-Bassam",
          "stepTheme": "Treichville et Grand-Bassam",
          "stepBadge": "Treichville et Grand-Bassam",
          "paragraphText": "Après les incidents de Treichville (6 février 1949), des dirigeants du PDCI sont arrêtés, dont Jean-Baptiste Mockey et Bernard Dadié.\nIls sont emprisonnés à Grand-Bassam.\nEn décembre 1949, les femmes marchent sur la prison de Grand-Bassam pour exiger leur libération.",
          "exercise": {
            "id": "terminale_hg_histoire_t2_l02_accession_ci_independance_p04_q5",
            "type": "mcq",
            "prompt": "Pourquoi les femmes marchent-elles sur Grand-Bassam en 1949 ?",
            "options": [
              "Pour fêter l'indépendance",
              "Pour soutenir le gouverneur Péchoux",
              "Pour exiger la libération des dirigeants du PDCI emprisonnés",
              "Pour demander la création du RDA"
            ],
            "correctAnswerIndex": 2,
            "explanation": "La marche des femmes réclame la libération des dirigeants emprisonnés."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "propriete",
          "stepTitle": "Le bilan de 1950",
          "stepTheme": "Le bilan de 1950",
          "stepBadge": "Le bilan de 1950",
          "paragraphText": "En janvier 1950, des troubles éclatent à Bouaflé, Séguéla et Dimbokro.\nBilan : 52 morts, de nombreux blessés et des milliers d'arrestations.\nLe PDCI est interdit de réunion et passe dans la clandestinité.\nLe parti décide alors de changer de stratégie.",
          "exercise": {
            "id": "terminale_hg_histoire_t2_l02_accession_ci_independance_p04_q6",
            "type": "mcq",
            "prompt": "Combien de morts fait la répression de 1949-1950 selon le cours ?",
            "options": [
              "5",
              "520",
              "52",
              "3 000"
            ],
            "correctAnswerIndex": 2,
            "explanation": "Le cours retient 52 morts ; le PDF parle aussi d'environ 3 000 blessés (d'autres sources parlent de 3 000 arrestations)."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier la phase de la lutte",
          "stepTheme": "Retenir : relier la phase de la lutte",
          "stepBadge": "Retenir : relier la phase de la lutte",
          "paragraphText": "L'alliance avec les communistes déclenche la répression.\nAvant de continuer, vérifie que tu sais relier chaque élément à ce qui lui correspond, de tête.",
          "exercise": {
            "id": "terminale_hg_histoire_t2_l02_accession_ci_independance_p04_relier",
            "type": "match",
            "prompt": "La phase de la lutte (1947-1950) : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "Apparentement",
                "right": "Alliance du RDA avec le Parti communiste"
              },
              {
                "left": "Laurent Péchoux",
                "right": "Gouverneur de la répression"
              },
              {
                "left": "Décembre 1949",
                "right": "Marche des femmes sur la prison"
              },
              {
                "left": "Bilan de janvier 1950",
                "right": "52 morts et des milliers d'arrestations"
              }
            ],
            "explanation": "En pleine guerre froide, l'apparentement du RDA au Parti communiste français inquiète la France. Latrille est remplacé par Péchoux, qui organise la répression. Après les incidents de Treichville, des dirigeants sont emprisonnés ; en décembre 1949, les femmes marchent sur la prison. En janvier 1950 : 52 morts."
          }
        }
      ],
      "exercises": [
        {
          "id": "terminale_hg_histoire_t2_l02_accession_ci_independance_p04_q1",
          "type": "mcq",
          "prompt": "À quel parti français le RDA s'apparente-t-il ?",
          "options": [
            "À l'UDSR de Mitterrand",
            "Au Parti communiste français",
            "Au Mouvement républicain populaire",
            "À la SFIO"
          ],
          "correctAnswerIndex": 1,
          "explanation": "L'apparentement lie le RDA au PCF ; il s'alliera à l'UDSR seulement après 1950."
        },
        {
          "id": "terminale_hg_histoire_t2_l02_accession_ci_independance_p04_q2",
          "type": "mcq",
          "prompt": "Pourquoi l'apparentement au PCF inquiète-t-il la France ?",
          "options": [
            "Parce que le PCF veut garder les colonies",
            "Parce que le communisme est combattu en pleine guerre froide",
            "Parce que le PCF est interdit en Afrique depuis 1900",
            "Parce que le RDA soutient de Gaulle"
          ],
          "correctAnswerIndex": 1,
          "explanation": "La guerre froide fait du communisme l'ennemi : un parti allié aux communistes devient suspect."
        },
        {
          "id": "terminale_hg_histoire_t2_l02_accession_ci_independance_p04_q3",
          "type": "mcq",
          "prompt": "Laquelle de ces actions est une forme de lutte du PDCI-RDA ?",
          "options": [
            "Le boycott des magasins des colons",
            "La signature de la loi-cadre",
            "La création de l'Union française",
            "Le référendum de 1958"
          ],
          "correctAnswerIndex": 0,
          "explanation": "Les boycotts privaient les colons de main-d'œuvre et de clients."
        },
        {
          "id": "terminale_hg_histoire_t2_l02_accession_ci_independance_p04_q4",
          "type": "mcq",
          "prompt": "Quelle est la mission du gouverneur Laurent Péchoux ?",
          "options": [
            "Appliquer les recommandations de Brazzaville",
            "Préparer l'indépendance",
            "Créer le Syndicat agricole africain",
            "Réprimer le PDCI-RDA"
          ],
          "correctAnswerIndex": 3,
          "explanation": "Péchoux arrive pour briser le PDCI-RDA."
        },
        {
          "id": "terminale_hg_histoire_t2_l02_accession_ci_independance_p04_q5",
          "type": "mcq",
          "prompt": "Pourquoi les femmes marchent-elles sur Grand-Bassam en 1949 ?",
          "options": [
            "Pour fêter l'indépendance",
            "Pour soutenir le gouverneur Péchoux",
            "Pour exiger la libération des dirigeants du PDCI emprisonnés",
            "Pour demander la création du RDA"
          ],
          "correctAnswerIndex": 2,
          "explanation": "La marche des femmes réclame la libération des dirigeants emprisonnés."
        },
        {
          "id": "terminale_hg_histoire_t2_l02_accession_ci_independance_p04_q6",
          "type": "mcq",
          "prompt": "Combien de morts fait la répression de 1949-1950 selon le cours ?",
          "options": [
            "5",
            "520",
            "52",
            "3 000"
          ],
          "correctAnswerIndex": 2,
          "explanation": "Le cours retient 52 morts ; le PDF parle aussi d'environ 3 000 blessés (d'autres sources parlent de 3 000 arrestations)."
        },
        {
          "id": "terminale_hg_histoire_t2_l02_accession_ci_independance_p04_relier",
          "type": "match",
          "prompt": "La phase de la lutte (1947-1950) : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "Apparentement",
              "right": "Alliance du RDA avec le Parti communiste"
            },
            {
              "left": "Laurent Péchoux",
              "right": "Gouverneur de la répression"
            },
            {
              "left": "Décembre 1949",
              "right": "Marche des femmes sur la prison"
            },
            {
              "left": "Bilan de janvier 1950",
              "right": "52 morts et des milliers d'arrestations"
            }
          ],
          "explanation": "En pleine guerre froide, l'apparentement du RDA au Parti communiste français inquiète la France. Latrille est remplacé par Péchoux, qui organise la répression. Après les incidents de Treichville, des dirigeants sont emprisonnés ; en décembre 1949, les femmes marchent sur la prison. En janvier 1950 : 52 morts."
        }
      ]
    },
    {
      "id": "terminale_hg_histoire_t2_l02_accession_ci_independance_p05",
      "order": 5,
      "title": "La phase de la collaboration (1950-1956)",
      "summary": "Le désapparentement, l'alliance avec l'UDSR et l'entrée d'Houphouët-Boigny au gouvernement français.",
      "conceptExplanation": "En 1950, François Mitterrand, ministre de la France d'outre-mer, convainc Houphouët-Boigny de rompre avec le Parti communiste.\nLe RDA se désapparente du PCF et s'allie à l'UDSR (octobre 1950) : c'est le début de la collaboration avec l'administration.\nLa lutte devient parlementaire.\nAux élections de 1956, le PDCI-RDA remporte la majorité des sièges africains ; Houphouët-Boigny entre au gouvernement de Guy Mollet.",
      "keyRule": "Désapparentement (1950) : de la lutte à la collaboration, puis Houphouët-Boigny ministre en 1956.",
      "formulas": [],
      "workedExample": {
        "title": "Comprendre le changement de stratégie",
        "statement": "Pourquoi Houphouët-Boigny rompt-il avec les communistes en 1950 ?",
        "methodSteps": [
          "La répression a fait 52 morts et le PDCI est interdit.",
          "L'alliance communiste lui fait perdre de l'influence à Paris.",
          "En s'alliant à l'UDSR, il retrouve des moyens d'action."
        ],
        "conclusion": "Il choisit la collaboration pour obtenir des réformes par la voie parlementaire."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "definition",
          "stepTitle": "Le désapparentement",
          "stepTheme": "Le désapparentement",
          "stepBadge": "Le désapparentement",
          "paragraphText": "• Désapparentement : rupture de l'alliance parlementaire entre le RDA et le Parti communiste français.\nIl est annoncé en octobre 1950.",
          "exercise": {
            "id": "terminale_hg_histoire_t2_l02_accession_ci_independance_p05_q1",
            "type": "mcq",
            "prompt": "Que signifie le « désapparentement » du RDA ?",
            "options": [
              "La rupture de son alliance avec le Parti communiste",
              "Son alliance avec le Parti communiste",
              "La dissolution du PDCI",
              "L'indépendance de la Côte d'Ivoire"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Le RDA rompt avec le PCF : c'est le désapparentement."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "exemple",
          "stepTitle": "Le rôle de Mitterrand",
          "stepTheme": "Le rôle de Mitterrand",
          "stepBadge": "Le rôle de Mitterrand",
          "paragraphText": "En 1950, René Pleven devient président du Conseil en France et nomme François Mitterrand ministre de la France d'outre-mer.\nMitterrand convainc Houphouët-Boigny de quitter le PCF pour s'allier à son parti, l'UDSR.",
          "exercise": {
            "id": "terminale_hg_histoire_t2_l02_accession_ci_independance_p05_q2",
            "type": "mcq",
            "prompt": "À quel parti le RDA s'allie-t-il après avoir quitté le PCF ?",
            "options": [
              "La SFIO de Guy Mollet",
              "Le BDE d'Étienne Djaument",
              "Le MRP",
              "L'UDSR de François Mitterrand"
            ],
            "correctAnswerIndex": 3,
            "explanation": "Le RDA rejoint l'UDSR (Union démocratique et socialiste de la Résistance)."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "propriete",
          "stepTitle": "L'ère de la collaboration",
          "stepTheme": "L'ère de la collaboration",
          "stepBadge": "L'ère de la collaboration",
          "paragraphText": "Après le désapparentement, la lutte devient parlementaire.\nHouphouët-Boigny appelle à l'union des forces politiques ivoiriennes.\nLa répression cesse peu à peu : le PDCI peut de nouveau agir.",
          "exercise": {
            "id": "terminale_hg_histoire_t2_l02_accession_ci_independance_p05_q3",
            "type": "mcq",
            "prompt": "Comment la lutte du PDCI-RDA évolue-t-elle après 1950 ?",
            "options": [
              "Elle devient une guerre armée",
              "Elle devient parlementaire et collaborative",
              "Elle s'arrête définitivement",
              "Elle se tourne vers le communisme"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Le PDCI-RDA choisit les négociations et le Parlement plutôt que l'affrontement."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "exemple",
          "stepTitle": "Les élections de 1956",
          "stepTheme": "Les élections de 1956",
          "stepBadge": "Les élections de 1956",
          "paragraphText": "Aux élections législatives de 1956, le PDCI en Côte d'Ivoire et le RDA en Afrique remportent la majorité des sièges africains au Parlement français.\nHouphouët-Boigny devient ministre dans le gouvernement de Guy Mollet.",
          "exercise": {
            "id": "terminale_hg_histoire_t2_l02_accession_ci_independance_p05_q4",
            "type": "mcq",
            "prompt": "Dans quel gouvernement Houphouët-Boigny devient-il ministre en 1956 ?",
            "options": [
              "Celui de Charles de Gaulle",
              "Celui de Guy Mollet",
              "Celui de René Pleven",
              "Celui de Gaston Defferre"
            ],
            "correctAnswerIndex": 1,
            "explanation": "En 1956, il entre au gouvernement Guy Mollet."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "piege",
          "stepTitle": "Collaboration ne veut pas dire abandon",
          "stepTheme": "Collaboration ne veut pas dire abandon",
          "stepBadge": "Collaboration ne veut pas dire abandon",
          "paragraphText": "La collaboration n'est pas une trahison : Houphouët-Boigny change de méthode, pas d'objectif.\nPar la voie parlementaire, il obtient la loi-cadre (1956) puis l'autonomie et l'indépendance.",
          "exercise": {
            "id": "terminale_hg_histoire_t2_l02_accession_ci_independance_p05_q5",
            "type": "mcq",
            "prompt": "Quel est l'objectif de la collaboration choisie par Houphouët-Boigny ?",
            "options": [
              "Abandonner toute idée d'émancipation",
              "Rétablir le travail forcé",
              "Rejoindre le Parti communiste",
              "Obtenir l'émancipation par des réformes négociées"
            ],
            "correctAnswerIndex": 3,
            "explanation": "La collaboration est une stratégie pour obtenir des réformes sans violence."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "methode",
          "stepTitle": "Ranger les faits par phase",
          "stepTheme": "Ranger les faits par phase",
          "stepBadge": "Ranger les faits par phase",
          "paragraphText": "• Espoir (1944-1947) : Brazzaville, SAA, PDCI, RDA.\n• Lutte (1947-1950) : apparentement, Péchoux, Treichville, Grand-Bassam.\n• Collaboration (1950-1960) : désapparentement, UDSR, loi-cadre, Communauté, indépendance.",
          "exercise": {
            "id": "terminale_hg_histoire_t2_l02_accession_ci_independance_p05_q6",
            "type": "mcq",
            "prompt": "À quelle phase appartient l'alliance du RDA avec l'UDSR ?",
            "options": [
              "La phase de la collaboration",
              "La phase de l'espoir",
              "La phase de la lutte",
              "Avant la conférence de Brazzaville"
            ],
            "correctAnswerIndex": 0,
            "explanation": "L'alliance avec l'UDSR suit le désapparentement de 1950 : c'est la collaboration."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier la phase de la collaboration",
          "stepTheme": "Retenir : relier la phase de la collaboration",
          "stepBadge": "Retenir : relier la phase de la collaboration",
          "paragraphText": "Houphouët-Boigny change de méthode, pas d'objectif.\nAvant de continuer, vérifie que tu sais relier chaque élément à ce qui lui correspond, de tête.",
          "exercise": {
            "id": "terminale_hg_histoire_t2_l02_accession_ci_independance_p05_relier",
            "type": "match",
            "prompt": "La phase de la collaboration (1950-1956) : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "Désapparentement (octobre 1950)",
                "right": "Rupture avec le Parti communiste"
              },
              {
                "left": "François Mitterrand",
                "right": "Ministre de la France d'outre-mer"
              },
              {
                "left": "Après le désapparentement",
                "right": "Une lutte parlementaire"
              },
              {
                "left": "Élections de 1956",
                "right": "Victoire du PDCI et du RDA"
              }
            ],
            "explanation": "En octobre 1950, le RDA rompt avec le Parti communiste : c'est le désapparentement, encouragé par Mitterrand, ministre de la France d'outre-mer. La lutte devient parlementaire. Aux élections de 1956, le PDCI et le RDA gagnent ; Houphouët-Boigny devient ministre. Collaborer n'est pas abandonner l'objectif."
          }
        }
      ],
      "exercises": [
        {
          "id": "terminale_hg_histoire_t2_l02_accession_ci_independance_p05_q1",
          "type": "mcq",
          "prompt": "Que signifie le « désapparentement » du RDA ?",
          "options": [
            "La rupture de son alliance avec le Parti communiste",
            "Son alliance avec le Parti communiste",
            "La dissolution du PDCI",
            "L'indépendance de la Côte d'Ivoire"
          ],
          "correctAnswerIndex": 0,
          "explanation": "Le RDA rompt avec le PCF : c'est le désapparentement."
        },
        {
          "id": "terminale_hg_histoire_t2_l02_accession_ci_independance_p05_q2",
          "type": "mcq",
          "prompt": "À quel parti le RDA s'allie-t-il après avoir quitté le PCF ?",
          "options": [
            "La SFIO de Guy Mollet",
            "Le BDE d'Étienne Djaument",
            "Le MRP",
            "L'UDSR de François Mitterrand"
          ],
          "correctAnswerIndex": 3,
          "explanation": "Le RDA rejoint l'UDSR (Union démocratique et socialiste de la Résistance)."
        },
        {
          "id": "terminale_hg_histoire_t2_l02_accession_ci_independance_p05_q3",
          "type": "mcq",
          "prompt": "Comment la lutte du PDCI-RDA évolue-t-elle après 1950 ?",
          "options": [
            "Elle devient une guerre armée",
            "Elle devient parlementaire et collaborative",
            "Elle s'arrête définitivement",
            "Elle se tourne vers le communisme"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Le PDCI-RDA choisit les négociations et le Parlement plutôt que l'affrontement."
        },
        {
          "id": "terminale_hg_histoire_t2_l02_accession_ci_independance_p05_q4",
          "type": "mcq",
          "prompt": "Dans quel gouvernement Houphouët-Boigny devient-il ministre en 1956 ?",
          "options": [
            "Celui de Charles de Gaulle",
            "Celui de Guy Mollet",
            "Celui de René Pleven",
            "Celui de Gaston Defferre"
          ],
          "correctAnswerIndex": 1,
          "explanation": "En 1956, il entre au gouvernement Guy Mollet."
        },
        {
          "id": "terminale_hg_histoire_t2_l02_accession_ci_independance_p05_q5",
          "type": "mcq",
          "prompt": "Quel est l'objectif de la collaboration choisie par Houphouët-Boigny ?",
          "options": [
            "Abandonner toute idée d'émancipation",
            "Rétablir le travail forcé",
            "Rejoindre le Parti communiste",
            "Obtenir l'émancipation par des réformes négociées"
          ],
          "correctAnswerIndex": 3,
          "explanation": "La collaboration est une stratégie pour obtenir des réformes sans violence."
        },
        {
          "id": "terminale_hg_histoire_t2_l02_accession_ci_independance_p05_q6",
          "type": "mcq",
          "prompt": "À quelle phase appartient l'alliance du RDA avec l'UDSR ?",
          "options": [
            "La phase de la collaboration",
            "La phase de l'espoir",
            "La phase de la lutte",
            "Avant la conférence de Brazzaville"
          ],
          "correctAnswerIndex": 0,
          "explanation": "L'alliance avec l'UDSR suit le désapparentement de 1950 : c'est la collaboration."
        },
        {
          "id": "terminale_hg_histoire_t2_l02_accession_ci_independance_p05_relier",
          "type": "match",
          "prompt": "La phase de la collaboration (1950-1956) : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "Désapparentement (octobre 1950)",
              "right": "Rupture avec le Parti communiste"
            },
            {
              "left": "François Mitterrand",
              "right": "Ministre de la France d'outre-mer"
            },
            {
              "left": "Après le désapparentement",
              "right": "Une lutte parlementaire"
            },
            {
              "left": "Élections de 1956",
              "right": "Victoire du PDCI et du RDA"
            }
          ],
          "explanation": "En octobre 1950, le RDA rompt avec le Parti communiste : c'est le désapparentement, encouragé par Mitterrand, ministre de la France d'outre-mer. La lutte devient parlementaire. Aux élections de 1956, le PDCI et le RDA gagnent ; Houphouët-Boigny devient ministre. Collaborer n'est pas abandonner l'objectif."
        }
      ]
    },
    {
      "id": "terminale_hg_histoire_t2_l02_accession_ci_independance_p06",
      "order": 6,
      "title": "De la loi-cadre à l'indépendance",
      "summary": "La loi-cadre de 1956, la Communauté de 1958 et l'indépendance du 7 août 1960.",
      "conceptExplanation": "La loi-cadre du 23 juin 1956, préparée par Gaston Defferre, associe les Africains à la gestion de leurs affaires : suffrage universel et collège unique, assemblées territoriales plus puissantes, conseil de gouvernement.\nEn 1958, de Gaulle crée la Communauté : les colonies deviennent des républiques autonomes, mais la France garde la défense, la monnaie, la politique extérieure.\nAu référendum de septembre 1958, toutes les colonies disent oui, sauf la Guinée de Sékou Touré, indépendante dès octobre 1958.\nFédéralistes (Senghor) et territorialistes (Houphouët-Boigny) s'opposent ; la Communauté se défait.\nLa Côte d'Ivoire devient indépendante le 7 août 1960.",
      "keyRule": "Loi-cadre (1956) → Communauté (1958) → indépendance (7 août 1960).",
      "formulas": [],
      "workedExample": {
        "title": "Une émancipation par étapes",
        "statement": "Montre que l'indépendance ivoirienne a été obtenue par étapes.",
        "methodSteps": [
          "1956 : la loi-cadre donne l'autonomie de gestion (conseil de gouvernement).",
          "1958 : la Communauté fait de la Côte d'Ivoire une république autonome.",
          "1960 : indépendance le 7 août."
        ],
        "conclusion": "Chaque réforme élargit les pouvoirs des Africains jusqu'à l'indépendance."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "definition",
          "stepTitle": "La loi-cadre",
          "stepTheme": "La loi-cadre",
          "stepBadge": "La loi-cadre",
          "paragraphText": "• Loi-cadre (23 juin 1956) : loi préparée par Gaston Defferre, ministre de la France d'outre-mer, qui donne aux colonies une autonomie politique et administrative.\n(Le PDF le présente à tort comme « ministre de l'administration territoriale ».)",
          "exercise": {
            "id": "terminale_hg_histoire_t2_l02_accession_ci_independance_p06_q1",
            "type": "mcq",
            "prompt": "Qui prépare la loi-cadre de 1956 ?",
            "options": [
              "Charles de Gaulle",
              "François Mitterrand",
              "Gaston Defferre",
              "Laurent Péchoux"
            ],
            "correctAnswerIndex": 2,
            "explanation": "La loi-cadre porte le nom de Gaston Defferre, ministre de la France d'outre-mer."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "propriete",
          "stepTitle": "Les réformes de la loi-cadre",
          "stepTheme": "Les réformes de la loi-cadre",
          "stepBadge": "Les réformes de la loi-cadre",
          "paragraphText": "• Suffrage universel et collège unique dans les colonies.\n• Pouvoirs élargis des assemblées territoriales.\n• Création d'un conseil de gouvernement : président = le gouverneur, vice-président = le chef du parti majoritaire.",
          "exercise": {
            "id": "terminale_hg_histoire_t2_l02_accession_ci_independance_p06_q2",
            "type": "mcq",
            "prompt": "Qui est vice-président du conseil de gouvernement créé par la loi-cadre ?",
            "options": [
              "Le gouverneur",
              "Le président de la France",
              "Le maire d'Abidjan",
              "Le chef du parti majoritaire"
            ],
            "correctAnswerIndex": 3,
            "explanation": "Le gouverneur préside, mais le chef du parti majoritaire africain est vice-président."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "propriete",
          "stepTitle": "La Communauté (1958)",
          "stepTheme": "La Communauté (1958)",
          "stepBadge": "La Communauté (1958)",
          "paragraphText": "Revenu au pouvoir en 1958, de Gaulle crée la Communauté franco-africaine.\nLes colonies deviennent des républiques autonomes.\nMais la France garde la justice, la défense, la monnaie, la politique extérieure, les communications et l'enseignement supérieur.",
          "exercise": {
            "id": "terminale_hg_histoire_t2_l02_accession_ci_independance_p06_q3",
            "type": "mcq",
            "prompt": "Quel domaine reste aux mains de la France dans la Communauté ?",
            "options": [
              "La gestion des affaires locales",
              "Les élections locales",
              "La défense",
              "Les marchés municipaux"
            ],
            "correctAnswerIndex": 2,
            "explanation": "Défense, monnaie, politique extérieure… restent des compétences communes gérées par la France."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "piege",
          "stepTitle": "La Guinée : le 28 septembre ou le 2 octobre ?",
          "stepTheme": "La Guinée : le 28 septembre ou le 2 octobre ?",
          "stepBadge": "La Guinée : le 28 septembre ou le 2 octobre ?",
          "paragraphText": "Au référendum du 28 septembre 1958, toutes les colonies disent oui, sauf la Guinée de Sékou Touré.\nLe PDF écrit que la Guinée devient indépendante le 28 septembre : c'est la date du référendum.\nL'indépendance de la Guinée est proclamée le 2 octobre 1958 ; la France lui coupe toute aide.",
          "exercise": {
            "id": "terminale_hg_histoire_t2_l02_accession_ci_independance_p06_q4",
            "type": "mcq",
            "prompt": "Quel territoire vote « non » à la Communauté en 1958 ?",
            "options": [
              "La Côte d'Ivoire",
              "La Guinée de Sékou Touré",
              "Le Sénégal",
              "Le Dahomey"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Seule la Guinée refuse ; elle devient indépendante dès 1958."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "exemple",
          "stepTitle": "Fédéralistes et territorialistes",
          "stepTheme": "Fédéralistes et territorialistes",
          "stepBadge": "Fédéralistes et territorialistes",
          "paragraphText": "• Fédéralistes (Senghor) : veulent de grandes fédérations africaines (exemple : Fédération du Mali, 1959).\n• Territorialistes (Houphouët-Boigny) : veulent que chaque territoire évolue séparément avec la France.\nCette division affaiblit la Communauté.",
          "exercise": {
            "id": "terminale_hg_histoire_t2_l02_accession_ci_independance_p06_q5",
            "type": "mcq",
            "prompt": "Quelle position défend Houphouët-Boigny ?",
            "options": [
              "La position territorialiste",
              "La position fédéraliste",
              "Le refus de toute coopération avec la France",
              "Le rattachement à la Guinée"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Houphouët-Boigny veut que chaque territoire évolue séparément : il est territorialiste."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "exemple",
          "stepTitle": "Le 7 août 1960",
          "stepTheme": "Le 7 août 1960",
          "stepBadge": "Le 7 août 1960",
          "paragraphText": "Entre janvier et août 1960, les colonies françaises deviennent indépendantes.\nLa Côte d'Ivoire proclame son indépendance le 7 août 1960.\nFélix Houphouët-Boigny, Premier ministre depuis 1959, devient le premier président.",
          "exercise": {
            "id": "terminale_hg_histoire_t2_l02_accession_ci_independance_p06_q6",
            "type": "mcq",
            "prompt": "Quand la Côte d'Ivoire devient-elle indépendante ?",
            "options": [
              "Le 7 août 1960",
              "Le 9 avril 1946",
              "Le 28 septembre 1958",
              "Le 23 juin 1956"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Indépendance : 7 août 1960, avec Houphouët-Boigny comme premier président."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier la route vers 1960",
          "stepTheme": "Retenir : relier la route vers 1960",
          "stepBadge": "Retenir : relier la route vers 1960",
          "paragraphText": "Loi-cadre, Communauté, puis indépendance : trois étapes rapides.\nAvant de continuer, vérifie que tu sais relier chaque élément à ce qui lui correspond, de tête.",
          "exercise": {
            "id": "terminale_hg_histoire_t2_l02_accession_ci_independance_p06_relier",
            "type": "match",
            "prompt": "De la loi-cadre à l'indépendance : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "Loi-cadre Defferre",
                "right": "23 juin 1956"
              },
              {
                "left": "Communauté franco-africaine",
                "right": "Républiques autonomes (1958)"
              },
              {
                "left": "Fédéralistes",
                "right": "Senghor"
              },
              {
                "left": "Territorialistes",
                "right": "Houphouët-Boigny"
              }
            ],
            "explanation": "La loi-cadre Defferre (23 juin 1956) donne le suffrage universel et le collège unique. En 1958, de Gaulle crée la Communauté : les colonies deviennent des républiques autonomes, la France garde la défense et la monnaie. Senghor veut des fédérations, Houphouët-Boigny une évolution territoire par territoire. Indépendance : 7 août 1960."
          }
        }
      ],
      "exercises": [
        {
          "id": "terminale_hg_histoire_t2_l02_accession_ci_independance_p06_q1",
          "type": "mcq",
          "prompt": "Qui prépare la loi-cadre de 1956 ?",
          "options": [
            "Charles de Gaulle",
            "François Mitterrand",
            "Gaston Defferre",
            "Laurent Péchoux"
          ],
          "correctAnswerIndex": 2,
          "explanation": "La loi-cadre porte le nom de Gaston Defferre, ministre de la France d'outre-mer."
        },
        {
          "id": "terminale_hg_histoire_t2_l02_accession_ci_independance_p06_q2",
          "type": "mcq",
          "prompt": "Qui est vice-président du conseil de gouvernement créé par la loi-cadre ?",
          "options": [
            "Le gouverneur",
            "Le président de la France",
            "Le maire d'Abidjan",
            "Le chef du parti majoritaire"
          ],
          "correctAnswerIndex": 3,
          "explanation": "Le gouverneur préside, mais le chef du parti majoritaire africain est vice-président."
        },
        {
          "id": "terminale_hg_histoire_t2_l02_accession_ci_independance_p06_q3",
          "type": "mcq",
          "prompt": "Quel domaine reste aux mains de la France dans la Communauté ?",
          "options": [
            "La gestion des affaires locales",
            "Les élections locales",
            "La défense",
            "Les marchés municipaux"
          ],
          "correctAnswerIndex": 2,
          "explanation": "Défense, monnaie, politique extérieure… restent des compétences communes gérées par la France."
        },
        {
          "id": "terminale_hg_histoire_t2_l02_accession_ci_independance_p06_q4",
          "type": "mcq",
          "prompt": "Quel territoire vote « non » à la Communauté en 1958 ?",
          "options": [
            "La Côte d'Ivoire",
            "La Guinée de Sékou Touré",
            "Le Sénégal",
            "Le Dahomey"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Seule la Guinée refuse ; elle devient indépendante dès 1958."
        },
        {
          "id": "terminale_hg_histoire_t2_l02_accession_ci_independance_p06_q5",
          "type": "mcq",
          "prompt": "Quelle position défend Houphouët-Boigny ?",
          "options": [
            "La position territorialiste",
            "La position fédéraliste",
            "Le refus de toute coopération avec la France",
            "Le rattachement à la Guinée"
          ],
          "correctAnswerIndex": 0,
          "explanation": "Houphouët-Boigny veut que chaque territoire évolue séparément : il est territorialiste."
        },
        {
          "id": "terminale_hg_histoire_t2_l02_accession_ci_independance_p06_q6",
          "type": "mcq",
          "prompt": "Quand la Côte d'Ivoire devient-elle indépendante ?",
          "options": [
            "Le 7 août 1960",
            "Le 9 avril 1946",
            "Le 28 septembre 1958",
            "Le 23 juin 1956"
          ],
          "correctAnswerIndex": 0,
          "explanation": "Indépendance : 7 août 1960, avec Houphouët-Boigny comme premier président."
        },
        {
          "id": "terminale_hg_histoire_t2_l02_accession_ci_independance_p06_relier",
          "type": "match",
          "prompt": "De la loi-cadre à l'indépendance : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "Loi-cadre Defferre",
              "right": "23 juin 1956"
            },
            {
              "left": "Communauté franco-africaine",
              "right": "Républiques autonomes (1958)"
            },
            {
              "left": "Fédéralistes",
              "right": "Senghor"
            },
            {
              "left": "Territorialistes",
              "right": "Houphouët-Boigny"
            }
          ],
          "explanation": "La loi-cadre Defferre (23 juin 1956) donne le suffrage universel et le collège unique. En 1958, de Gaulle crée la Communauté : les colonies deviennent des républiques autonomes, la France garde la défense et la monnaie. Senghor veut des fédérations, Houphouët-Boigny une évolution territoire par territoire. Indépendance : 7 août 1960."
        }
      ]
    },
    {
      "id": "terminale_hg_histoire_t2_l02_accession_ci_independance_p07",
      "order": 7,
      "title": "Entraînement type BAC",
      "summary": "S'entraîner aux consignes sur l'accession de la Côte d'Ivoire à l'indépendance.",
      "conceptExplanation": "Consigne 1 : nommer le problème (l'accession de la Côte d'Ivoire à l'indépendance).\nConsigne 2 : expliquer avec des faits et des dates.\nConsigne 3 : prendre position avec nuance : l'indépendance vient à la fois de réformes négociées et d'une lutte qui a coûté des vies.",
      "keyRule": "Indépendance ivoirienne : des réformes successives, mais aussi une lutte réprimée dans le sang.",
      "formulas": [],
      "workedExample": {
        "title": "Discuter « la Côte d'Ivoire s'est libérée par une lutte farouche »",
        "statement": "Partages-tu cet avis ?",
        "methodSteps": [
          "En partie : boycotts, marches, répression de 1949-1950 (52 morts).",
          "Mais l'indépendance a surtout été obtenue par des réformes négociées : loi-cadre, Communauté, collaboration après 1950."
        ],
        "conclusion": "L'indépendance ivoirienne combine lutte et négociation ; elle a été, dans l'ensemble, pacifique."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "methode",
          "stepTitle": "Identifier le problème",
          "stepTheme": "Identifier le problème",
          "stepBadge": "Identifier le problème",
          "paragraphText": "Situation : un journaliste dit que l'indépendance « a connu des résistances, mais a été le point de départ de plusieurs réformes ».\nLe problème : le processus d'accession de la Côte d'Ivoire à l'indépendance.",
          "exercise": {
            "id": "terminale_hg_histoire_t2_l02_accession_ci_independance_p07_q1",
            "type": "mcq",
            "prompt": "Quel est le problème posé par cette situation ?",
            "options": [
              "La création de l'Union africaine",
              "Le processus d'accession de la Côte d'Ivoire à l'indépendance",
              "Le monde occidental",
              "La crise de 2010"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Le sujet est la manière dont la Côte d'Ivoire a obtenu son indépendance."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "methode",
          "stepTitle": "Expliquer « des réformes »",
          "stepTheme": "Expliquer « des réformes »",
          "stepBadge": "Expliquer « des réformes »",
          "paragraphText": "Les réformes qui ont mené à l'indépendance :\n• fin du travail forcé (1946) et citoyenneté (1946) ;\n• loi-cadre (1956) ;\n• Communauté (1958).",
          "exercise": {
            "id": "terminale_hg_histoire_t2_l02_accession_ci_independance_p07_q2",
            "type": "mcq",
            "prompt": "Quel argument illustre le mieux « le point de départ de plusieurs réformes » ?",
            "options": [
              "Le boycott des magasins des colons",
              "La marche des femmes sur Grand-Bassam",
              "La loi-cadre de 1956 et la Communauté de 1958",
              "Les incidents de Treichville"
            ],
            "correctAnswerIndex": 2,
            "explanation": "La loi-cadre et la Communauté sont des réformes ; les autres sont des formes de lutte."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "methode",
          "stepTitle": "Expliquer « des résistances »",
          "stepTheme": "Expliquer « des résistances »",
          "stepBadge": "Expliquer « des résistances »",
          "paragraphText": "Les résistances viennent des colons et de l'administration :\n• remplacement de Latrille par Péchoux ;\n• soutien aux partis rivaux (BDE) ;\n• arrestations et répression de 1949-1950 (52 morts).",
          "exercise": {
            "id": "terminale_hg_histoire_t2_l02_accession_ci_independance_p07_q3",
            "type": "mcq",
            "prompt": "Quel fait montre la résistance de l'administration coloniale ?",
            "options": [
              "La loi Houphouët-Boigny",
              "La création du SAA",
              "L'indépendance du 7 août 1960",
              "La répression menée par le gouverneur Péchoux"
            ],
            "correctAnswerIndex": 3,
            "explanation": "Péchoux est envoyé pour briser le PDCI-RDA : c'est la résistance coloniale."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "methode",
          "stepTitle": "Prendre position avec nuance",
          "stepTheme": "Prendre position avec nuance",
          "stepBadge": "Prendre position avec nuance",
          "paragraphText": "« La Côte d'Ivoire s'est libérée par une lutte farouche de l'élite nationale. »\nRéponse nuancée : la lutte a existé (1947-1950), mais l'indépendance a surtout été obtenue par la négociation et des réformes après 1950.",
          "exercise": {
            "id": "terminale_hg_histoire_t2_l02_accession_ci_independance_p07_q4",
            "type": "mcq",
            "prompt": "Quelle réponse est la plus nuancée ?",
            "options": [
              "Il n'y a jamais eu de lutte",
              "L'indépendance a été obtenue par une guerre de dix ans",
              "La lutte a compté, mais l'indépendance a surtout été obtenue par des réformes négociées",
              "La France a donné l'indépendance sans aucune revendication"
            ],
            "correctAnswerIndex": 2,
            "explanation": "L'indépendance ivoirienne combine une phase de lutte et une longue phase de collaboration."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "methode",
          "stepTitle": "Commenter « réprimés dans le sang »",
          "stepTheme": "Commenter « réprimés dans le sang »",
          "stepBadge": "Commenter « réprimés dans le sang »",
          "paragraphText": "« En janvier 1950, des troubles se déclenchèrent, qui furent réprimés dans le sang. »\nExplication : les incidents de Bouaflé, Séguéla et Dimbokro ; l'administration tire sur les militants ; bilan de 52 morts.",
          "exercise": {
            "id": "terminale_hg_histoire_t2_l02_accession_ci_independance_p07_q5",
            "type": "mcq",
            "prompt": "Quels lieux sont associés aux troubles de janvier 1950 ?",
            "options": [
              "Bamako, Dakar et Conakry",
              "Brazzaville et Alger",
              "Paris et Lyon",
              "Bouaflé, Séguéla et Dimbokro"
            ],
            "correctAnswerIndex": 3,
            "explanation": "Les troubles de janvier 1950 touchent Bouaflé, Séguéla et Dimbokro."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "methode",
          "stepTitle": "La « balkanisation »",
          "stepTheme": "La « balkanisation »",
          "stepBadge": "La « balkanisation »",
          "paragraphText": "• Balkanisation : division d'un grand ensemble en petits États séparés.\nCertains historiens pensent qu'Houphouët-Boigny, territorialiste, a favorisé cette division de l'Afrique occidentale française, car la Côte d'Ivoire refusait la tutelle de Dakar.",
          "exercise": {
            "id": "terminale_hg_histoire_t2_l02_accession_ci_independance_p07_q6",
            "type": "mcq",
            "prompt": "Que signifie « balkanisation » ?",
            "options": [
              "La division d'un grand ensemble en petits États séparés",
              "L'union de plusieurs États en une fédération",
              "La création d'un parti unique",
              "L'adhésion à l'Union française"
            ],
            "correctAnswerIndex": 0,
            "explanation": "La balkanisation morcelle un grand ensemble ; c'est l'inverse du fédéralisme de Senghor."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier les arguments du sujet",
          "stepTheme": "Retenir : relier les arguments du sujet",
          "stepBadge": "Retenir : relier les arguments du sujet",
          "paragraphText": "Réformes et résistances : la réponse doit montrer les deux.\nAvant de continuer, vérifie que tu sais relier chaque élément à ce qui lui correspond, de tête.",
          "exercise": {
            "id": "terminale_hg_histoire_t2_l02_accession_ci_independance_p07_relier",
            "type": "match",
            "prompt": "Entraînement : « l'indépendance a connu des résistances, mais aussi des réformes » : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "Un exemple de réforme",
                "right": "La loi-cadre de 1956"
              },
              {
                "left": "Un exemple de résistance",
                "right": "Latrille remplacé par Péchoux"
              },
              {
                "left": "« Réprimés dans le sang »",
                "right": "Les troubles de janvier 1950"
              },
              {
                "left": "Balkanisation",
                "right": "Division en petits États séparés"
              }
            ],
            "explanation": "Les réformes : fin du travail forcé, citoyenneté (1946), loi-cadre (1956), Communauté (1958). Les résistances viennent des colons et de l'administration : Latrille remplacé par Péchoux, répression sanglante de janvier 1950. La balkanisation est la division d'un grand ensemble en petits États séparés."
          }
        }
      ],
      "exercises": [
        {
          "id": "terminale_hg_histoire_t2_l02_accession_ci_independance_p07_q1",
          "type": "mcq",
          "prompt": "Quel est le problème posé par cette situation ?",
          "options": [
            "La création de l'Union africaine",
            "Le processus d'accession de la Côte d'Ivoire à l'indépendance",
            "Le monde occidental",
            "La crise de 2010"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Le sujet est la manière dont la Côte d'Ivoire a obtenu son indépendance."
        },
        {
          "id": "terminale_hg_histoire_t2_l02_accession_ci_independance_p07_q2",
          "type": "mcq",
          "prompt": "Quel argument illustre le mieux « le point de départ de plusieurs réformes » ?",
          "options": [
            "Le boycott des magasins des colons",
            "La marche des femmes sur Grand-Bassam",
            "La loi-cadre de 1956 et la Communauté de 1958",
            "Les incidents de Treichville"
          ],
          "correctAnswerIndex": 2,
          "explanation": "La loi-cadre et la Communauté sont des réformes ; les autres sont des formes de lutte."
        },
        {
          "id": "terminale_hg_histoire_t2_l02_accession_ci_independance_p07_q3",
          "type": "mcq",
          "prompt": "Quel fait montre la résistance de l'administration coloniale ?",
          "options": [
            "La loi Houphouët-Boigny",
            "La création du SAA",
            "L'indépendance du 7 août 1960",
            "La répression menée par le gouverneur Péchoux"
          ],
          "correctAnswerIndex": 3,
          "explanation": "Péchoux est envoyé pour briser le PDCI-RDA : c'est la résistance coloniale."
        },
        {
          "id": "terminale_hg_histoire_t2_l02_accession_ci_independance_p07_q4",
          "type": "mcq",
          "prompt": "Quelle réponse est la plus nuancée ?",
          "options": [
            "Il n'y a jamais eu de lutte",
            "L'indépendance a été obtenue par une guerre de dix ans",
            "La lutte a compté, mais l'indépendance a surtout été obtenue par des réformes négociées",
            "La France a donné l'indépendance sans aucune revendication"
          ],
          "correctAnswerIndex": 2,
          "explanation": "L'indépendance ivoirienne combine une phase de lutte et une longue phase de collaboration."
        },
        {
          "id": "terminale_hg_histoire_t2_l02_accession_ci_independance_p07_q5",
          "type": "mcq",
          "prompt": "Quels lieux sont associés aux troubles de janvier 1950 ?",
          "options": [
            "Bamako, Dakar et Conakry",
            "Brazzaville et Alger",
            "Paris et Lyon",
            "Bouaflé, Séguéla et Dimbokro"
          ],
          "correctAnswerIndex": 3,
          "explanation": "Les troubles de janvier 1950 touchent Bouaflé, Séguéla et Dimbokro."
        },
        {
          "id": "terminale_hg_histoire_t2_l02_accession_ci_independance_p07_q6",
          "type": "mcq",
          "prompt": "Que signifie « balkanisation » ?",
          "options": [
            "La division d'un grand ensemble en petits États séparés",
            "L'union de plusieurs États en une fédération",
            "La création d'un parti unique",
            "L'adhésion à l'Union française"
          ],
          "correctAnswerIndex": 0,
          "explanation": "La balkanisation morcelle un grand ensemble ; c'est l'inverse du fédéralisme de Senghor."
        },
        {
          "id": "terminale_hg_histoire_t2_l02_accession_ci_independance_p07_relier",
          "type": "match",
          "prompt": "Entraînement : « l'indépendance a connu des résistances, mais aussi des réformes » : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "Un exemple de réforme",
              "right": "La loi-cadre de 1956"
            },
            {
              "left": "Un exemple de résistance",
              "right": "Latrille remplacé par Péchoux"
            },
            {
              "left": "« Réprimés dans le sang »",
              "right": "Les troubles de janvier 1950"
            },
            {
              "left": "Balkanisation",
              "right": "Division en petits États séparés"
            }
          ],
          "explanation": "Les réformes : fin du travail forcé, citoyenneté (1946), loi-cadre (1956), Communauté (1958). Les résistances viennent des colons et de l'administration : Latrille remplacé par Péchoux, répression sanglante de janvier 1950. La balkanisation est la division d'un grand ensemble en petits États séparés."
        }
      ]
    }
  ]
};
