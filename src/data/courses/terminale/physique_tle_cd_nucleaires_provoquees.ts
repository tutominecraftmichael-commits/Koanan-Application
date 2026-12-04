import type { CurriculumChapter } from '../../../lib/curriculum/types';

// Leçon reprise de ecole-ci.org — « Leçon 19 : Réactions nucléaires provoquées » (Terminale C/D ; format v2 : mini-leçons de 5 à 8 étapes).
// Source : https://lyc.ecole-ci.org/course/view.php?id=1331
export const PHYSIQUE_TLE_CD_L19_NUCLEAIRES_PROVOQUEES: CurriculumChapter = {
  "id": "terminale_c_physique_l19_nucleaires_provoquees",
  "subjectId": "physique_chimie",
  "gradeLevel": "terminale_c",
  "alsoForGrades": [
    "terminale_d"
  ],
  "order": 19,
  "title": "Leçon 19 : Réactions nucléaires provoquées",
  "summary": "Le défaut de masse Δm fixe l'énergie de liaison EL = Δm·c² ; la fission des noyaux lourds et la fusion des noyaux légers libèrent l'écart d'énergie de liaison — avec leurs applications et leurs dangers.",
  "contentVersion": 2,
  "source": "https://lyc.ecole-ci.org/course/view.php?id=1331",
  "points": [
    {
      "id": "terminale_c_physique_l19_nucleaires_provoquees_p01",
      "order": 1,
      "title": "Le défaut de masse d'un noyau",
      "summary": "La masse d'un noyau est toujours inférieure à la somme des masses de ses nucléons séparés : la différence est le défaut de masse Δm.",
      "conceptExplanation": "La masse mX d'un noyau X est inférieure à la somme des masses de ses constituants.\nOn appelle défaut de masse Δm la différence entre la masse des nucléons séparés et la masse du noyau : Δm = [Z·mp + (A − Z)·mn − mX].\nCe « manque » de masse n'est pas une erreur de mesure : il correspond à l'énergie de liaison du point suivant, par l'équivalence masse-énergie.\nExemple : le noyau d'uranium 235 (mU = 235,0439 u, avec mp = 1,0073 u et mn = 1,0087 u) présente un défaut de masse de 1,8718 u.",
      "keyRule": "Δm = Z·mp + (A − Z)·mn − m(noyau) > 0 : le noyau lié « pèse » moins que ses parties.",
      "formulas": [
        {
          "name": "Défaut de masse",
          "formula": "\\Delta m = Z \\cdot m_p + (A - Z) \\cdot m_n - m_X",
          "note": "En kilogrammes, ou en u si les masses sont en u (1 u = 931,5 MeV/c²)."
        }
      ],
      "workedExample": {
        "title": "Le défaut de masse de l'uranium 235",
        "statement": "La masse du noyau d'uranium 235 vaut 235,0439 u ; un proton isolé vaut 1,0073 u et un neutron isolé 1,0087 u. Calcule le défaut de masse de ce noyau.",
        "methodSteps": [
          "L'uranium 235 compte 92 protons et 235 − 92 = 143 neutrons.",
          "On calcule la somme des masses des nucléons séparés, puis on retranche la masse du noyau.",
          "La solution obtient Δm = 1,8718 u."
        ],
        "conclusion": "Le noyau ²³⁵₉₂U contient 92 protons et 143 neutrons : Δm = 92 × 1,0073 + 143 × 1,0087 − 235,0439 ≈ 1,872 u."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "definition",
          "stepTitle": "La définition du défaut de masse",
          "stepTheme": "La définition du défaut de masse",
          "stepBadge": "La définition du défaut de masse",
          "paragraphText": "• Défaut de masse Δm : différence entre la masse des nucléons séparés d'un noyau et la masse de ce noyau assemblé.\nIl est toujours positif pour un noyau lié.",
          "exercise": {
            "id": "terminale_c_physique_l19_nucleaires_provoquees_p01_q1",
            "type": "mcq",
            "prompt": "Le défaut de masse Δm d'un noyau est :",
            "options": [
              "La différence entre la masse de ses nucléons séparés et la masse du noyau",
              "La masse du noyau moins celle de ses nucléons séparés",
              "La masse des électrons de l'atome",
              "Une erreur expérimentale de pesée"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Le noyau assemblé est plus léger que la somme de ses nucléons séparés : Δm = masse des nucléons séparés − masse du noyau."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "propriete",
          "stepTitle": "L'expression de Δm",
          "stepTheme": "L'expression de Δm",
          "stepBadge": "L'expression de Δm",
          "paragraphText": "On compte Z protons de masse mp et (A − Z) neutrons de masse mn, puis on soustrait la masse réelle du noyau.\nAttention à ne pas utiliser la masse de l'atome complet sans réfléchir : ici, toutes les masses sont celles des noyaux et des nucléons.",
          "exercise": {
            "id": "terminale_c_physique_l19_nucleaires_provoquees_p01_q2",
            "type": "mcq",
            "prompt": "L'expression du défaut de masse est :",
            "options": [
              "Δm = mX − Z·mp − (A − Z)·mn",
              "Δm = Z·mp + (A − Z)·mn − mX",
              "Δm = A·mp − mX",
              "Δm = Z·(mp + mn)"
            ],
            "correctAnswerIndex": 1,
            "explanation": "On additionne les masses des Z protons et des (A − Z) neutrons, puis on retranche la masse du noyau : Δm = Z·mp + (A − Z)·mn − mX."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "exemple",
          "stepTitle": "L'uranium 235 : Δm = 1,8718 u",
          "stepTheme": "L'uranium 235 : Δm = 1,8718 u",
          "stepBadge": "L'uranium 235 : Δm = 1,8718 u",
          "paragraphText": "Avec 92 protons et 143 neutrons, la somme des masses séparées dépasse la masse du noyau de près de 2 unités de masse atomique.\nC'est ce défaut, converti en énergie, qui donnera l'énergie de liaison de 1743,58 MeV du point suivant.",
          "exercise": {
            "id": "terminale_c_physique_l19_nucleaires_provoquees_p01_q3",
            "type": "mcq",
            "prompt": "Le noyau d'uranium 235 (92 protons, 143 neutrons) a pour masse 235,0439 u, avec mp = 1,0073 u et mn = 1,0087 u. Son défaut de masse vaut :",
            "options": [
              "0,18898 u",
              "235,0439 u",
              "1,8718 u",
              "7,4195 u"
            ],
            "correctAnswerIndex": 2,
            "explanation": "Δm = 92 × 1,0073 + 143 × 1,0087 − 235,0439 = 1,8718 u ; 235,0439 u est la masse du noyau."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "propriete",
          "stepTitle": "Le noyau est plus léger que ses constituants",
          "stepTheme": "Le noyau est plus léger que ses constituants",
          "stepBadge": "Le noyau est plus léger que ses constituants",
          "paragraphText": "C'est un fait expérimental : la masse d'un noyau est inférieure à la somme des masses de ses nucléons libres.\nPlus le noyau est fortement lié, plus ce défaut est grand relativement à A.",
          "exercise": {
            "id": "terminale_c_physique_l19_nucleaires_provoquees_p01_q4",
            "type": "mcq",
            "prompt": "La masse d'un noyau assemblé est, par rapport à la somme des masses de ses nucléons séparés :",
            "options": [
              "Toujours égale",
              "Toujours supérieure",
              "Parfois supérieure, parfois inférieure",
              "Toujours inférieure"
            ],
            "correctAnswerIndex": 3,
            "explanation": "Expérimentalement, un noyau est toujours plus léger que la somme de ses nucléons séparés."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "propriete",
          "stepTitle": "Compter les neutrons avant de calculer",
          "stepTheme": "Compter les neutrons avant de calculer",
          "stepBadge": "Compter les neutrons avant de calculer",
          "paragraphText": "Le réflexe préalable à tout calcul de défaut de masse : obtenir le nombre de neutrons par N = A − Z.\nExemple : ¹²₅B a 7 neutrons, ¹²₆C en a 6 et ¹²₇N en a 5.",
          "exercise": {
            "id": "terminale_c_physique_l19_nucleaires_provoquees_p01_q5",
            "type": "mcq",
            "prompt": "Les noyaux ¹²₅B, ¹²₆C et ¹²₇N contiennent respectivement :",
            "options": [
              "7, 6 et 5 neutrons",
              "5, 6 et 7 neutrons",
              "12 neutrons chacun",
              "6 neutrons chacun"
            ],
            "correctAnswerIndex": 0,
            "explanation": "N = A − Z : 12 − 5 = 7, 12 − 6 = 6 et 12 − 7 = 5."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "piege",
          "stepTitle": "Δm n'est pas une perte au sens chimique",
          "stepTheme": "Δm n'est pas une perte au sens chimique",
          "stepBadge": "Δm n'est pas une perte au sens chimique",
          "paragraphText": "Piège : le défaut de masse ne signifie pas que des nucléons ont disparu — le noyau contient bien ses A nucléons.\nLa masse « manquante » est l'équivalent, par E = Δm·c², de l'énergie qu'il a fallu libérer pour assembler le noyau.",
          "exercise": {
            "id": "terminale_c_physique_l19_nucleaires_provoquees_p01_q6",
            "type": "mcq",
            "prompt": "Le défaut de masse signifie que :",
            "options": [
              "Des nucléons ont disparu du noyau",
              "La masse des nucléons séparés excède celle du noyau, sans qu'aucun nucléon ne manque",
              "Les balances sont imprécises à cette échelle",
              "Le noyau contient moins de nucléons que prévu"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Le nombre de nucléons A est inchangé : l'écart de masse est l'équivalent, par E = Δm·c², de l'énergie de liaison."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier les idées du défaut de masse",
          "stepTheme": "Retenir : relier les idées du défaut de masse",
          "stepBadge": "Retenir : relier les idées du défaut de masse",
          "paragraphText": "Un noyau pèse moins que ses nucléons séparés : c'est le défaut de masse.\nAvant de continuer, vérifie que tu sais relier chaque élément à ce qui lui correspond, de tête.",
          "exercise": {
            "id": "terminale_c_physique_l19_nucleaires_provoquees_p01_relier",
            "type": "match",
            "prompt": "Défaut de masse d'un noyau ᴬZX : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "Défaut de masse Δm",
                "right": "Z·mp + (A − Z)·mn − m(noyau)"
              },
              {
                "left": "Signe de Δm",
                "right": "Toujours positif"
              },
              {
                "left": "Premier réflexe du calcul",
                "right": "Compter les neutrons : N = A − Z"
              },
              {
                "left": "Unité de masse atomique u",
                "right": "Un douzième de la masse du carbone 12"
              }
            ],
            "explanation": "Δm = Z·mp + (A − Z)·mn − m(noyau) est toujours positif : le noyau est plus léger que ses nucléons séparés. Avant tout calcul, on compte les neutrons (A − Z). Les masses s'expriment en u, douzième de la masse du carbone 12."
          }
        }
      ],
      "exercises": [
        {
          "id": "terminale_c_physique_l19_nucleaires_provoquees_p01_q1",
          "type": "mcq",
          "prompt": "Le défaut de masse Δm d'un noyau est :",
          "options": [
            "La différence entre la masse de ses nucléons séparés et la masse du noyau",
            "La masse du noyau moins celle de ses nucléons séparés",
            "La masse des électrons de l'atome",
            "Une erreur expérimentale de pesée"
          ],
          "correctAnswerIndex": 0,
          "explanation": "Le noyau assemblé est plus léger que la somme de ses nucléons séparés : Δm = masse des nucléons séparés − masse du noyau."
        },
        {
          "id": "terminale_c_physique_l19_nucleaires_provoquees_p01_q2",
          "type": "mcq",
          "prompt": "L'expression du défaut de masse est :",
          "options": [
            "Δm = mX − Z·mp − (A − Z)·mn",
            "Δm = Z·mp + (A − Z)·mn − mX",
            "Δm = A·mp − mX",
            "Δm = Z·(mp + mn)"
          ],
          "correctAnswerIndex": 1,
          "explanation": "On additionne les masses des Z protons et des (A − Z) neutrons, puis on retranche la masse du noyau : Δm = Z·mp + (A − Z)·mn − mX."
        },
        {
          "id": "terminale_c_physique_l19_nucleaires_provoquees_p01_q3",
          "type": "mcq",
          "prompt": "Le noyau d'uranium 235 (92 protons, 143 neutrons) a pour masse 235,0439 u, avec mp = 1,0073 u et mn = 1,0087 u. Son défaut de masse vaut :",
          "options": [
            "0,18898 u",
            "235,0439 u",
            "1,8718 u",
            "7,4195 u"
          ],
          "correctAnswerIndex": 2,
          "explanation": "Δm = 92 × 1,0073 + 143 × 1,0087 − 235,0439 = 1,8718 u ; 235,0439 u est la masse du noyau."
        },
        {
          "id": "terminale_c_physique_l19_nucleaires_provoquees_p01_q4",
          "type": "mcq",
          "prompt": "La masse d'un noyau assemblé est, par rapport à la somme des masses de ses nucléons séparés :",
          "options": [
            "Toujours égale",
            "Toujours supérieure",
            "Parfois supérieure, parfois inférieure",
            "Toujours inférieure"
          ],
          "correctAnswerIndex": 3,
          "explanation": "Expérimentalement, un noyau est toujours plus léger que la somme de ses nucléons séparés."
        },
        {
          "id": "terminale_c_physique_l19_nucleaires_provoquees_p01_q5",
          "type": "mcq",
          "prompt": "Les noyaux ¹²₅B, ¹²₆C et ¹²₇N contiennent respectivement :",
          "options": [
            "7, 6 et 5 neutrons",
            "5, 6 et 7 neutrons",
            "12 neutrons chacun",
            "6 neutrons chacun"
          ],
          "correctAnswerIndex": 0,
          "explanation": "N = A − Z : 12 − 5 = 7, 12 − 6 = 6 et 12 − 7 = 5."
        },
        {
          "id": "terminale_c_physique_l19_nucleaires_provoquees_p01_q6",
          "type": "mcq",
          "prompt": "Le défaut de masse signifie que :",
          "options": [
            "Des nucléons ont disparu du noyau",
            "La masse des nucléons séparés excède celle du noyau, sans qu'aucun nucléon ne manque",
            "Les balances sont imprécises à cette échelle",
            "Le noyau contient moins de nucléons que prévu"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Le nombre de nucléons A est inchangé : l'écart de masse est l'équivalent, par E = Δm·c², de l'énergie de liaison."
        },
        {
          "id": "terminale_c_physique_l19_nucleaires_provoquees_p01_relier",
          "type": "match",
          "prompt": "Défaut de masse d'un noyau ᴬZX : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "Défaut de masse Δm",
              "right": "Z·mp + (A − Z)·mn − m(noyau)"
            },
            {
              "left": "Signe de Δm",
              "right": "Toujours positif"
            },
            {
              "left": "Premier réflexe du calcul",
              "right": "Compter les neutrons : N = A − Z"
            },
            {
              "left": "Unité de masse atomique u",
              "right": "Un douzième de la masse du carbone 12"
            }
          ],
          "explanation": "Δm = Z·mp + (A − Z)·mn − m(noyau) est toujours positif : le noyau est plus léger que ses nucléons séparés. Avant tout calcul, on compte les neutrons (A − Z). Les masses s'expriment en u, douzième de la masse du carbone 12."
        }
      ]
    },
    {
      "id": "terminale_c_physique_l19_nucleaires_provoquees_p02",
      "order": 2,
      "title": "L'énergie de liaison et l'énergie de liaison par nucléon",
      "summary": "EL = Δm·c² est l'énergie à fournir pour dissocier le noyau ; rapportée à A, elle mesure la stabilité : EL/A vaut 7,42 MeV pour l'uranium 235.",
      "conceptExplanation": "Le noyau étant un système à très forte cohésion, il faut fournir une énergie très importante pour le dissocier, au repos, en ses nucléons séparés également au repos : cette énergie est l'énergie de liaison EL = Δm·c².\nSon unité est le joule, mais il est commode en physique nucléaire de l'exprimer en MeV : 1 MeV = 10⁶ eV = 1,60 × 10⁻¹³ J, et 1 u = 931,5 MeV/c².\nL'énergie de liaison par nucléon, E₀ = EL/A = Δm·c²/A, est l'énergie moyenne qu'il faut apporter à chaque nucléon pour le sortir du noyau : elle traduit la stabilité d'un noyau.\nExemples : pour l'uranium 235, EL = 1743,58 MeV et E₀ = 7,4195 MeV par nucléon ; pour le carbone 12, EL = 66,98 MeV.",
      "keyRule": "EL = Δm·c² ; EL/A compare les stabilités : plus il est grand, plus le noyau est stable.",
      "formulas": [
        {
          "name": "Énergie de liaison",
          "formula": "E_L = \\Delta m \\cdot c^2",
          "note": "En joules si Δm est en kg ; en MeV si Δm est en u (1 u = 931,5 MeV/c²)."
        },
        {
          "name": "Énergie de liaison par nucléon",
          "formula": "E_0 = \\frac{E_L}{A}",
          "note": "Elle traduit la stabilité du noyau."
        }
      ],
      "workedExample": {
        "title": "L'énergie de liaison du carbone 12",
        "statement": "On donne la masse du noyau de carbone 12 en unités d'énergie : 1,12 × 10⁴ MeV/c², avec mp = 938,27 MeV/c² et mn = 939,56 MeV/c². Calcule son énergie de liaison.",
        "methodSteps": [
          "Le carbone 12 compte 6 protons et 6 neutrons : on forme leur somme de masses.",
          "On retranche la masse du noyau pour obtenir le défaut de masse en MeV/c².",
          "En multipliant par c², la solution obtient EL = 66,98 MeV."
        ],
        "conclusion": "EL = 6 × 938,27 + 6 × 939,56 − 1,12 × 10⁴ = 11 266,98 − 11 200 ≈ 66,98 MeV."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "definition",
          "stepTitle": "La définition de l'énergie de liaison",
          "stepTheme": "La définition de l'énergie de liaison",
          "stepBadge": "La définition de l'énergie de liaison",
          "paragraphText": "• Énergie de liaison EL : énergie qu'il faut fournir pour dissocier un noyau au repos en ses nucléons séparés, eux-mêmes au repos.\nC'est l'énergie minimum nécessaire pour dissocier les nucléons, c'est-à-dire l'énergie de cohésion du noyau.",
          "exercise": {
            "id": "terminale_c_physique_l19_nucleaires_provoquees_p02_q1",
            "type": "mcq",
            "prompt": "L'énergie de liaison d'un noyau est l'énergie :",
            "options": [
              "Qu'il faut fournir pour dissocier le noyau en ses nucléons séparés au repos",
              "Que le noyau libère en se formant spontanément dans le vide",
              "C'nétique des nucléons dans le noyau",
              "Des électrons autour du noyau"
            ],
            "correctAnswerIndex": 0,
            "explanation": "L'énergie de liaison est l'énergie à fournir pour séparer tous les nucléons d'un noyau au repos."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "propriete",
          "stepTitle": "La relation EL = Δm·c²",
          "stepTheme": "La relation EL = Δm·c²",
          "stepBadge": "La relation EL = Δm·c²",
          "paragraphText": "L'équivalence masse-énergie d'Einstein relie directement le défaut de masse à l'énergie de liaison.\nAvec des masses en unités atomiques, on utilise 1 u = 931,5 MeV/c² pour obtenir EL directement en MeV.",
          "exercise": {
            "id": "terminale_c_physique_l19_nucleaires_provoquees_p02_q2",
            "type": "mcq",
            "prompt": "L'énergie de liaison d'un noyau se calcule par :",
            "options": [
              "EL = Δm/c²",
              "EL = Δm·c²",
              "EL = Δm × A",
              "EL = c²/Δm"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Par l'équivalence masse-énergie d'Einstein : EL = Δm·c², avec c = 3,00 × 10⁸ m/s."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "propriete",
          "stepTitle": "Les unités pratiques : MeV et MeV/c²",
          "stepTheme": "Les unités pratiques : MeV et MeV/c²",
          "stepBadge": "Les unités pratiques : MeV et MeV/c²",
          "paragraphText": "Le joule est inadapté à l'échelle d'un noyau : on exprime les énergies en MeV (1 MeV = 1,60 × 10⁻¹³ J).\nSymétriquement, exprimer les masses en MeV/c² rend le produit Δm·c² immédiat.",
          "exercise": {
            "id": "terminale_c_physique_l19_nucleaires_provoquees_p02_q3",
            "type": "mcq",
            "prompt": "En physique nucléaire, une unité de masse atomique équivaut à :",
            "options": [
              "931,5 J",
              "1,60 × 10⁻¹³ MeV",
              "931,5 MeV/c²",
              "1 MeV/c²"
            ],
            "correctAnswerIndex": 2,
            "explanation": "1 u = 931,5 MeV/c², et 1 MeV = 1,60 × 10⁻¹³ J."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "exemple",
          "stepTitle": "L'uranium 235 : EL = 1743,58 MeV, soit 7,4195 MeV/nucléon",
          "stepTheme": "L'uranium 235 : EL = 1743,58 MeV, soit 7,4195 MeV/nucléon",
          "stepBadge": "L'uranium 235 : EL = 1743,58 MeV, soit 7,4195 MeV/nucléon",
          "paragraphText": "Le produit du défaut de masse (1,8718 u) par 931,5 MeV donne l'énergie totale de liaison de l'uranium 235.\nRapportée à ses 235 nucléons, elle vaut 7,4195 MeV par nucléon.",
          "exercise": {
            "id": "terminale_c_physique_l19_nucleaires_provoquees_p02_q4",
            "type": "mcq",
            "prompt": "L'uranium 235 a un défaut de masse de 1,8718 u (1 u = 931,5 MeV/c²). Son énergie de liaison et son énergie par nucléon valent :",
            "options": [
              "EL = 66,98 MeV et 5,58 MeV/nucléon",
              "EL = 1743,58 MeV et 1743,58 MeV/nucléon",
              "EL = 1,8718 MeV et 7,4195 MeV/nucléon",
              "EL = 1743,58 MeV et 7,4195 MeV/nucléon"
            ],
            "correctAnswerIndex": 3,
            "explanation": "EL = 1,8718 × 931,5 ≈ 1743,58 MeV, puis 1743,58 / 235 ≈ 7,4195 MeV par nucléon ; 66,98 MeV est l'énergie de liaison du carbone 12."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "propriete",
          "stepTitle": "EL/A traduit la stabilité",
          "stepTheme": "EL/A traduit la stabilité",
          "stepBadge": "EL/A traduit la stabilité",
          "paragraphText": "Comparer les EL totales n'a pas de sens entre noyaux de tailles différentes : c'est l'énergie moyenne par nucléon qui compte.\nPlus elle est élevée, plus il est coûteux d'arracher un nucléon, donc plus le noyau est stable.",
          "exercise": {
            "id": "terminale_c_physique_l19_nucleaires_provoquees_p02_q5",
            "type": "mcq",
            "prompt": "L'énergie de liaison par nucléon E₀ = EL/A traduit :",
            "options": [
              "La stabilité du noyau : plus elle est grande, plus le noyau est stable",
              "La radioactivité du noyau",
              "La charge du noyau",
              "La taille de l'atome"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Plus EL/A est grande, plus il est coûteux d'arracher un nucléon : le noyau est plus stable."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "piege",
          "stepTitle": "Ne pas confondre EL et EL/A",
          "stepTheme": "Ne pas confondre EL et EL/A",
          "stepBadge": "Ne pas confondre EL et EL/A",
          "paragraphText": "Piège classique : l'uranium a une énergie de liaison totale énorme (1743,58 MeV) parce qu'il a 235 nucléons, pas parce qu'il est très stable.\nSon énergie par nucléon (7,42 MeV) est au contraire inférieure à celle des noyaux moyens, ce qui rend sa fission énergétiquement favorable (point 5).",
          "exercise": {
            "id": "terminale_c_physique_l19_nucleaires_provoquees_p02_q6",
            "type": "mcq",
            "prompt": "Pour comparer la stabilité de deux noyaux de tailles différentes, il faut comparer :",
            "options": [
              "Leurs énergies de liaison totales",
              "Leurs énergies de liaison par nucléon",
              "Leurs défauts de masse",
              "Leurs nombres de masse"
            ],
            "correctAnswerIndex": 1,
            "explanation": "EL augmente avec le nombre de nucléons ; seule l'énergie par nucléon EL/A permet de comparer des noyaux de tailles différentes."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier les énergies de liaison",
          "stepTheme": "Retenir : relier les énergies de liaison",
          "stepBadge": "Retenir : relier les énergies de liaison",
          "paragraphText": "L'énergie de liaison mesure la solidité d'un noyau.\nAvant de continuer, vérifie que tu sais relier chaque élément à ce qui lui correspond, de tête.",
          "exercise": {
            "id": "terminale_c_physique_l19_nucleaires_provoquees_p02_relier",
            "type": "match",
            "prompt": "Énergie de liaison d'un noyau : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "Énergie de liaison EL",
                "right": "Δm·c²"
              },
              {
                "left": "Énergie de liaison par nucléon",
                "right": "EL/A"
              },
              {
                "left": "EL/A plus grand",
                "right": "Noyau plus stable"
              },
              {
                "left": "1 MeV",
                "right": "1,60 × 10⁻¹³ J"
              }
            ],
            "explanation": "EL = Δm·c² est l'énergie à fournir pour séparer tous les nucléons. Pour comparer des noyaux de tailles différentes, on utilise EL/A : plus il est grand, plus le noyau est stable. À l'échelle du noyau, on compte en MeV (1 MeV = 1,60 × 10⁻¹³ J)."
          }
        }
      ],
      "exercises": [
        {
          "id": "terminale_c_physique_l19_nucleaires_provoquees_p02_q1",
          "type": "mcq",
          "prompt": "L'énergie de liaison d'un noyau est l'énergie :",
          "options": [
            "Qu'il faut fournir pour dissocier le noyau en ses nucléons séparés au repos",
            "Que le noyau libère en se formant spontanément dans le vide",
            "C'nétique des nucléons dans le noyau",
            "Des électrons autour du noyau"
          ],
          "correctAnswerIndex": 0,
          "explanation": "L'énergie de liaison est l'énergie à fournir pour séparer tous les nucléons d'un noyau au repos."
        },
        {
          "id": "terminale_c_physique_l19_nucleaires_provoquees_p02_q2",
          "type": "mcq",
          "prompt": "L'énergie de liaison d'un noyau se calcule par :",
          "options": [
            "EL = Δm/c²",
            "EL = Δm·c²",
            "EL = Δm × A",
            "EL = c²/Δm"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Par l'équivalence masse-énergie d'Einstein : EL = Δm·c², avec c = 3,00 × 10⁸ m/s."
        },
        {
          "id": "terminale_c_physique_l19_nucleaires_provoquees_p02_q3",
          "type": "mcq",
          "prompt": "En physique nucléaire, une unité de masse atomique équivaut à :",
          "options": [
            "931,5 J",
            "1,60 × 10⁻¹³ MeV",
            "931,5 MeV/c²",
            "1 MeV/c²"
          ],
          "correctAnswerIndex": 2,
          "explanation": "1 u = 931,5 MeV/c², et 1 MeV = 1,60 × 10⁻¹³ J."
        },
        {
          "id": "terminale_c_physique_l19_nucleaires_provoquees_p02_q4",
          "type": "mcq",
          "prompt": "L'uranium 235 a un défaut de masse de 1,8718 u (1 u = 931,5 MeV/c²). Son énergie de liaison et son énergie par nucléon valent :",
          "options": [
            "EL = 66,98 MeV et 5,58 MeV/nucléon",
            "EL = 1743,58 MeV et 1743,58 MeV/nucléon",
            "EL = 1,8718 MeV et 7,4195 MeV/nucléon",
            "EL = 1743,58 MeV et 7,4195 MeV/nucléon"
          ],
          "correctAnswerIndex": 3,
          "explanation": "EL = 1,8718 × 931,5 ≈ 1743,58 MeV, puis 1743,58 / 235 ≈ 7,4195 MeV par nucléon ; 66,98 MeV est l'énergie de liaison du carbone 12."
        },
        {
          "id": "terminale_c_physique_l19_nucleaires_provoquees_p02_q5",
          "type": "mcq",
          "prompt": "L'énergie de liaison par nucléon E₀ = EL/A traduit :",
          "options": [
            "La stabilité du noyau : plus elle est grande, plus le noyau est stable",
            "La radioactivité du noyau",
            "La charge du noyau",
            "La taille de l'atome"
          ],
          "correctAnswerIndex": 0,
          "explanation": "Plus EL/A est grande, plus il est coûteux d'arracher un nucléon : le noyau est plus stable."
        },
        {
          "id": "terminale_c_physique_l19_nucleaires_provoquees_p02_q6",
          "type": "mcq",
          "prompt": "Pour comparer la stabilité de deux noyaux de tailles différentes, il faut comparer :",
          "options": [
            "Leurs énergies de liaison totales",
            "Leurs énergies de liaison par nucléon",
            "Leurs défauts de masse",
            "Leurs nombres de masse"
          ],
          "correctAnswerIndex": 1,
          "explanation": "EL augmente avec le nombre de nucléons ; seule l'énergie par nucléon EL/A permet de comparer des noyaux de tailles différentes."
        },
        {
          "id": "terminale_c_physique_l19_nucleaires_provoquees_p02_relier",
          "type": "match",
          "prompt": "Énergie de liaison d'un noyau : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "Énergie de liaison EL",
              "right": "Δm·c²"
            },
            {
              "left": "Énergie de liaison par nucléon",
              "right": "EL/A"
            },
            {
              "left": "EL/A plus grand",
              "right": "Noyau plus stable"
            },
            {
              "left": "1 MeV",
              "right": "1,60 × 10⁻¹³ J"
            }
          ],
          "explanation": "EL = Δm·c² est l'énergie à fournir pour séparer tous les nucléons. Pour comparer des noyaux de tailles différentes, on utilise EL/A : plus il est grand, plus le noyau est stable. À l'échelle du noyau, on compte en MeV (1 MeV = 1,60 × 10⁻¹³ J)."
        }
      ]
    },
    {
      "id": "terminale_c_physique_l19_nucleaires_provoquees_p03",
      "order": 3,
      "title": "La réaction de fission nucléaire",
      "summary": "Un noyau lourd fissile, frappé par un neutron, se scinde en deux noyaux plus légers et plus stables, en libérant des neutrons : la réaction en chaîne.",
      "conceptExplanation": "Une réaction de fission nucléaire est une réaction au cours de laquelle un noyau lourd se scinde en deux noyaux légers plus stables sous l'impact d'un neutron ; un tel noyau est dit fissile.\nExemple : ²³⁵₉₂U + ¹₀n → ⁹⁴₃₈Sr + ¹⁴⁰₅₄Xe + 2 ¹₀n.\nUne réaction de fission libère en plus des neutrons (deux ici, souvent trois) susceptibles, dans certaines conditions, de produire de nouvelles fissions : c'est le processus de la réaction en chaîne.\nLes fissions contrôlées sont mises en œuvre dans les réacteurs nucléaires ; les fissions incontrôlées se produisent dans les bombes explosives appelées « bombes A ».",
      "keyRule": "Fission : lourd + neutron lent → deux noyaux moyens + neutrons + énergie ; en chaîne si on n'y prend pas garde.",
      "formulas": [],
      "workedExample": {
        "title": "Retrouver les nombres inconnus d'une fission",
        "statement": "Une fission de l'uranium s'écrit : ¹₀n + ²³⁵₉₂U → ¹³⁹₅₃I + ⁹⁴xY + y ¹₀n. Détermine x et y par les lois de conservation.",
        "methodSteps": [
          "Conservation de la charge : 92 = 53 + x, d'où x = 39 (l'yttrium).",
          "Conservation du nombre de nucléons : 235 + 1 = 139 + 94 + y, d'où y = 3 neutrons émis.",
          "La perte de masse de cette réaction vaut 0,215 u en valeur absolue."
        ],
        "conclusion": "Conservation du nombre de masse : 1 + 235 = 139 + 94 + y, donc y = 3. Conservation du nombre de charge : 0 + 92 = 53 + x + 0, donc x = 39 (c'est l'yttrium Y)."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "definition",
          "stepTitle": "La définition de la fission",
          "stepTheme": "La définition de la fission",
          "stepBadge": "La définition de la fission",
          "paragraphText": "• Fission nucléaire : un noyau lourd se scinde en deux noyaux légers plus stables sous l'impact d'un neutron.\nAutrement dit : éclatement d'un noyau lourd par bombardement d'un neutron lent, donnant deux noyaux légers.",
          "exercise": {
            "id": "terminale_c_physique_l19_nucleaires_provoquees_p03_q1",
            "type": "mcq",
            "prompt": "Une réaction de fission nucléaire est :",
            "options": [
              "La scission d'un noyau lourd en deux noyaux légers plus stables sous l'impact d'un neutron",
              "L'union de deux noyaux légers",
              "Une désintégration α spontanée",
              "La capture d'un électron par le noyau"
            ],
            "correctAnswerIndex": 0,
            "explanation": "La fission est la scission d'un noyau lourd en deux noyaux plus légers et plus stables, provoquée par un neutron."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "definition",
          "stepTitle": "Un noyau fissile, des neutrons lents",
          "stepTheme": "Un noyau fissile, des neutrons lents",
          "stepBadge": "Un noyau fissile, des neutrons lents",
          "paragraphText": "Le noyau susceptible de se scinder ainsi est dit fissile : c'est le cas de l'uranium 235 et du plutonium 239.\nLe neutron qui le brise est un neutron « lent », bien plus efficace qu'un neutron rapide.",
          "exercise": {
            "id": "terminale_c_physique_l19_nucleaires_provoquees_p03_q2",
            "type": "mcq",
            "prompt": "Un noyau capable de se scinder sous l'impact d'un neutron est dit :",
            "options": [
              "Fertile",
              "Fissile",
              "Stable",
              "Radioactif β⁺"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Un noyau qui se scinde sous l'impact d'un neutron est fissile ; « fertile » désigne au contraire un noyau comme l'uranium 238, qui donne un noyau fissile après capture d'un neutron."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "exemple",
          "stepTitle": "Une fission type : U-235 → Sr + Xe + 2 neutrons",
          "stepTheme": "Une fission type : U-235 → Sr + Xe + 2 neutrons",
          "stepBadge": "Une fission type : U-235 → Sr + Xe + 2 neutrons",
          "paragraphText": "L'équation type produit deux noyaux de masse moyenne (94 et 140) et deux neutrons libres.\nOn vérifie les conservations : 235 + 1 = 94 + 140 + 2 et 92 = 38 + 54.",
          "exercise": {
            "id": "terminale_c_physique_l19_nucleaires_provoquees_p03_q3",
            "type": "mcq",
            "prompt": "Dans la fission ²³⁵₉₂U + ¹₀n, l'uranium se scinde en deux noyaux moyens, de nombres de masse 94 et 140, en libérant des neutrons. Les produits sont :",
            "options": [
              "Un seul noyau très lourd et un neutron",
              "Deux noyaux d'hélium",
              "⁹⁴₃₈Sr + ¹⁴⁰₅₄Xe + 2 neutrons",
              "¹⁴⁰₃₈Sr + ⁹⁴₅₄Xe sans neutron"
            ],
            "correctAnswerIndex": 2,
            "explanation": "On vérifie les conservations : 235 + 1 = 94 + 140 + 2 et 92 = 38 + 54."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "propriete",
          "stepTitle": "La réaction en chaîne",
          "stepTheme": "La réaction en chaîne",
          "stepBadge": "La réaction en chaîne",
          "paragraphText": "Chaque fission libère 2 ou 3 neutrons ; chacun peut fissionner un autre noyau, qui en libère d'autres.\nSi rien ne contrôle ce processus, le nombre de fissions croît exponentiellement : c'est la réaction en chaîne.",
          "exercise": {
            "id": "terminale_c_physique_l19_nucleaires_provoquees_p03_q4",
            "type": "mcq",
            "prompt": "La réaction en chaîne de fission est possible parce que chaque fission :",
            "options": [
              "Consomme tous les neutrons",
              "Émet un rayonnement γ",
              "Refroidit le combustible",
              "Libère des neutrons susceptibles de provoquer de nouvelles fissions"
            ],
            "correctAnswerIndex": 3,
            "explanation": "Chaque fission libère 2 ou 3 neutrons, qui peuvent provoquer d'autres fissions : c'est la réaction en chaîne."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "propriete",
          "stepTitle": "Contrôlée : le réacteur ; incontrôlée : la bombe A",
          "stepTheme": "Contrôlée : le réacteur ; incontrôlée : la bombe A",
          "stepBadge": "Contrôlée : le réacteur ; incontrôlée : la bombe A",
          "paragraphText": "La même physique sert deux usages opposés selon le contrôle de la réaction en chaîne.\nLes réactions de fission contrôlées sont mises en œuvre dans les réacteurs nucléaires ; les incontrôlées, dans les bombes A.",
          "exercise": {
            "id": "terminale_c_physique_l19_nucleaires_provoquees_p03_q5",
            "type": "mcq",
            "prompt": "Les réactions de fission contrôlées sont mises en œuvre dans :",
            "options": [
              "Les réacteurs nucléaires",
              "Les bombes A",
              "Les étoiles",
              "Les tubes à rayons X"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Les réacteurs nucléaires utilisent des fissions contrôlées ; la bombe A correspond aux fissions incontrôlées."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "piege",
          "stepTitle": "La fission est provoquée, pas spontanée",
          "stepTheme": "La fission est provoquée, pas spontanée",
          "stepBadge": "La fission est provoquée, pas spontanée",
          "paragraphText": "Piège : contrairement aux radioactivités naturelles, qui sont spontanées, la fission exige un projectile — le neutron incident.\nC'est pour cela qu'elle appartient aux réactions nucléaires provoquées : sans neutron lent, l'uranium 235 attend (sa radioactivité α propre est extrêmement lente).",
          "exercise": {
            "id": "terminale_c_physique_l19_nucleaires_provoquees_p03_q6",
            "type": "mcq",
            "prompt": "La fission de l'uranium 235 est une réaction provoquée car elle nécessite :",
            "options": [
              "Un apport de chaleur",
              "L'impact d'un neutron sur le noyau",
              "Un champ magnétique",
              "Une pression énorme"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Le neutron incident est indispensable : sans lui, la fission ne se produit pas, c'est une réaction provoquée."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier les idées de la fission",
          "stepTheme": "Retenir : relier les idées de la fission",
          "stepBadge": "Retenir : relier les idées de la fission",
          "paragraphText": "La fission alimente les centrales nucléaires.\nAvant de continuer, vérifie que tu sais relier chaque élément à ce qui lui correspond, de tête.",
          "exercise": {
            "id": "terminale_c_physique_l19_nucleaires_provoquees_p03_relier",
            "type": "match",
            "prompt": "Fission nucléaire : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "Fission",
                "right": "Un noyau lourd se scinde en deux"
              },
              {
                "left": "Projectile qui la provoque",
                "right": "Un neutron lent"
              },
              {
                "left": "Noyaux fissiles",
                "right": "Uranium 235 et plutonium 239"
              },
              {
                "left": "Réaction en chaîne contrôlée",
                "right": "Réacteur nucléaire"
              }
            ],
            "explanation": "Sous l'impact d'un neutron lent, un noyau fissile (uranium 235, plutonium 239) se scinde en deux noyaux moyens et libère 2 ou 3 neutrons, qui peuvent provoquer d'autres fissions. Contrôlée, cette réaction en chaîne alimente les réacteurs ; incontrôlée, c'est la bombe A."
          }
        }
      ],
      "exercises": [
        {
          "id": "terminale_c_physique_l19_nucleaires_provoquees_p03_q1",
          "type": "mcq",
          "prompt": "Une réaction de fission nucléaire est :",
          "options": [
            "La scission d'un noyau lourd en deux noyaux légers plus stables sous l'impact d'un neutron",
            "L'union de deux noyaux légers",
            "Une désintégration α spontanée",
            "La capture d'un électron par le noyau"
          ],
          "correctAnswerIndex": 0,
          "explanation": "La fission est la scission d'un noyau lourd en deux noyaux plus légers et plus stables, provoquée par un neutron."
        },
        {
          "id": "terminale_c_physique_l19_nucleaires_provoquees_p03_q2",
          "type": "mcq",
          "prompt": "Un noyau capable de se scinder sous l'impact d'un neutron est dit :",
          "options": [
            "Fertile",
            "Fissile",
            "Stable",
            "Radioactif β⁺"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Un noyau qui se scinde sous l'impact d'un neutron est fissile ; « fertile » désigne au contraire un noyau comme l'uranium 238, qui donne un noyau fissile après capture d'un neutron."
        },
        {
          "id": "terminale_c_physique_l19_nucleaires_provoquees_p03_q3",
          "type": "mcq",
          "prompt": "Dans la fission ²³⁵₉₂U + ¹₀n, l'uranium se scinde en deux noyaux moyens, de nombres de masse 94 et 140, en libérant des neutrons. Les produits sont :",
          "options": [
            "Un seul noyau très lourd et un neutron",
            "Deux noyaux d'hélium",
            "⁹⁴₃₈Sr + ¹⁴⁰₅₄Xe + 2 neutrons",
            "¹⁴⁰₃₈Sr + ⁹⁴₅₄Xe sans neutron"
          ],
          "correctAnswerIndex": 2,
          "explanation": "On vérifie les conservations : 235 + 1 = 94 + 140 + 2 et 92 = 38 + 54."
        },
        {
          "id": "terminale_c_physique_l19_nucleaires_provoquees_p03_q4",
          "type": "mcq",
          "prompt": "La réaction en chaîne de fission est possible parce que chaque fission :",
          "options": [
            "Consomme tous les neutrons",
            "Émet un rayonnement γ",
            "Refroidit le combustible",
            "Libère des neutrons susceptibles de provoquer de nouvelles fissions"
          ],
          "correctAnswerIndex": 3,
          "explanation": "Chaque fission libère 2 ou 3 neutrons, qui peuvent provoquer d'autres fissions : c'est la réaction en chaîne."
        },
        {
          "id": "terminale_c_physique_l19_nucleaires_provoquees_p03_q5",
          "type": "mcq",
          "prompt": "Les réactions de fission contrôlées sont mises en œuvre dans :",
          "options": [
            "Les réacteurs nucléaires",
            "Les bombes A",
            "Les étoiles",
            "Les tubes à rayons X"
          ],
          "correctAnswerIndex": 0,
          "explanation": "Les réacteurs nucléaires utilisent des fissions contrôlées ; la bombe A correspond aux fissions incontrôlées."
        },
        {
          "id": "terminale_c_physique_l19_nucleaires_provoquees_p03_q6",
          "type": "mcq",
          "prompt": "La fission de l'uranium 235 est une réaction provoquée car elle nécessite :",
          "options": [
            "Un apport de chaleur",
            "L'impact d'un neutron sur le noyau",
            "Un champ magnétique",
            "Une pression énorme"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Le neutron incident est indispensable : sans lui, la fission ne se produit pas, c'est une réaction provoquée."
        },
        {
          "id": "terminale_c_physique_l19_nucleaires_provoquees_p03_relier",
          "type": "match",
          "prompt": "Fission nucléaire : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "Fission",
              "right": "Un noyau lourd se scinde en deux"
            },
            {
              "left": "Projectile qui la provoque",
              "right": "Un neutron lent"
            },
            {
              "left": "Noyaux fissiles",
              "right": "Uranium 235 et plutonium 239"
            },
            {
              "left": "Réaction en chaîne contrôlée",
              "right": "Réacteur nucléaire"
            }
          ],
          "explanation": "Sous l'impact d'un neutron lent, un noyau fissile (uranium 235, plutonium 239) se scinde en deux noyaux moyens et libère 2 ou 3 neutrons, qui peuvent provoquer d'autres fissions. Contrôlée, cette réaction en chaîne alimente les réacteurs ; incontrôlée, c'est la bombe A."
        }
      ]
    },
    {
      "id": "terminale_c_physique_l19_nucleaires_provoquees_p04",
      "order": 4,
      "title": "La réaction de fusion nucléaire",
      "summary": "Deux noyaux légers s'unissent en un noyau plus lourd : réactions thermonucléaires du Soleil et des étoiles, encore non maîtrisées pour la production d'énergie.",
      "conceptExplanation": "Une réaction de fusion nucléaire est une réaction au cours de laquelle deux noyaux légers s'unissent pour former un noyau lourd ; ce sont des réactions thermonucléaires, car elles exigent des températures prodigieuses pour vaincre la répulsion électrique des noyaux.\nExemple : ²₁H + ³₁H → ⁴₂He + ¹₀n — un deutérium et un tritium donnent un noyau d'hélium et un neutron ; de même, ²₁H + ²₁H → ³₂He + ¹₀n.\nL'application des fusions contrôlées à la production d'énergie est encore au stade de la recherche ; les fusions incontrôlées se produisent dans les bombes thermonucléaires, ou bombes H.\nCes réactions ont une très grande importance dans l'univers : elles se produisent dans le Soleil et les étoiles et sont à l'origine de l'énergie rayonnée par les astres.",
      "keyRule": "Fusion : légers + légers → plus lourd + énergie ; il faut des températures d'étoile pour l'amorcer.",
      "formulas": [],
      "workedExample": {
        "title": "Classer trois réactions nucléaires",
        "statement": "Complète puis classe : (a) ²³⁵₉₂U + ¹₀n → Sr + Xe + 2 ¹₀n ; (b) ²₁H + ²₁H → …He + ¹₀n ; (c) …K + ⁴₂He → ⁴²₂₀Ca + ¹₁H.",
        "methodSteps": [
          "Par conservation de A et Z : (a) ⁹⁴₃₈Sr et ¹⁴⁰₅₄Xe — un noyau lourd éclate : fission.",
          "(b) ³₂He : deux noyaux légers s'unissent : fusion.",
          "(c) ³⁹₁₉K : la solution la range parmi les fusions au sens large des réactions provoquées entre noyaux légers et particules."
        ],
        "conclusion": "(a) ²³⁵₉₂U + ¹₀n → ⁹⁴₃₈Sr + ¹⁴⁰₅₄Xe + 2 ¹₀n : fission. (b) ²₁H + ²₁H → ³₂He + ¹₀n : fusion. (c) ³⁹₁₉K + ⁴₂He → ⁴²₂₀Ca + ¹₁H : transmutation provoquée par une particule α."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "definition",
          "stepTitle": "La définition de la fusion",
          "stepTheme": "La définition de la fusion",
          "stepBadge": "La définition de la fusion",
          "paragraphText": "• Fusion nucléaire : deux noyaux légers s'unissent pour former un noyau lourd.\nC'est l'exact inverse, en schéma, de la fission.",
          "exercise": {
            "id": "terminale_c_physique_l19_nucleaires_provoquees_p04_q1",
            "type": "mcq",
            "prompt": "Une réaction de fusion nucléaire est :",
            "options": [
              "L'union de deux noyaux légers pour former un noyau lourd",
              "La scission d'un noyau lourd",
              "L'émission d'un électron par un noyau",
              "La capture d'un neutron par un noyau lourd"
            ],
            "correctAnswerIndex": 0,
            "explanation": "La fusion est l'union de deux noyaux légers pour former un noyau plus lourd."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "propriete",
          "stepTitle": "Des réactions thermonucléaires",
          "stepTheme": "Des réactions thermonucléaires",
          "stepBadge": "Des réactions thermonucléaires",
          "paragraphText": "Deux noyaux, tous deux positifs, se repoussent violemment : il faut une agitation thermique extrême pour les rapprocher jusqu'à la fusion.\nD'où leur nom de réactions thermonucléaires.",
          "exercise": {
            "id": "terminale_c_physique_l19_nucleaires_provoquees_p04_q2",
            "type": "mcq",
            "prompt": "Les réactions de fusion sont dites thermonucléaires parce qu'elles exigent :",
            "options": [
              "Un refroidissement extrême",
              "Des températures prodigieuses pour vaincre la répulsion des noyaux positifs",
              "Un catalyseur chimique",
              "Une forte pression atmosphérique"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Les noyaux, tous positifs, se repoussent : il faut des températures prodigieuses pour les faire fusionner."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "exemple",
          "stepTitle": "L'exemple : deutérium + tritium → hélium + neutron",
          "stepTheme": "L'exemple : deutérium + tritium → hélium + neutron",
          "stepBadge": "L'exemple : deutérium + tritium → hélium + neutron",
          "paragraphText": "Exemple : l'équation de fusion associe les deux isotopes lourds de l'hydrogène, ²₁H + ³₁H → ⁴₂He + ¹₀n.\nLes conservations sont vérifiées : 2 + 3 = 4 + 1 pour A, et 1 + 1 = 2 + 0 pour Z.",
          "exercise": {
            "id": "terminale_c_physique_l19_nucleaires_provoquees_p04_q3",
            "type": "mcq",
            "prompt": "Laquelle de ces réactions est une réaction de fusion ?",
            "options": [
              "²³⁵U + neutron → Sr + Xe",
              "¹⁴C → ¹⁴N + électron",
              "²₁H + ³₁H → ⁴₂He + ¹₀n",
              "⁴He → 2 protons + 2 neutrons"
            ],
            "correctAnswerIndex": 2,
            "explanation": "Deux noyaux légers, le deutérium et le tritium, s'unissent pour donner l'hélium 4 et un neutron : c'est une fusion."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "propriete",
          "stepTitle": "L'énergie des étoiles",
          "stepTheme": "L'énergie des étoiles",
          "stepBadge": "L'énergie des étoiles",
          "paragraphText": "Les réactions thermonucléaires ont une très grande importance dans l'univers.\nElles se produisent dans le Soleil et les étoiles et sont à l'origine de l'énergie rayonnée par les astres.",
          "exercise": {
            "id": "terminale_c_physique_l19_nucleaires_provoquees_p04_q4",
            "type": "mcq",
            "prompt": "L'énergie rayonnée par le Soleil et les étoiles provient :",
            "options": [
              "De la fission de l'uranium",
              "De combustions chimiques",
              "De la radioactivité α",
              "De réactions de fusion thermonucléaires en leur cœur"
            ],
            "correctAnswerIndex": 3,
            "explanation": "L'énergie des étoiles vient de la fusion thermonucléaire de noyaux légers en leur cœur."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "propriete",
          "stepTitle": "Contrôlée : encore de la recherche ; incontrôlée : la bombe H",
          "stepTheme": "Contrôlée : encore de la recherche ; incontrôlée : la bombe H",
          "stepBadge": "Contrôlée : encore de la recherche ; incontrôlée : la bombe H",
          "paragraphText": "Contrairement à la fission, la fusion contrôlée pour produire de l'énergie n'est pas encore industrialisée.\nSon application à la production d'énergie est encore au stade de la recherche, alors que la version incontrôlée existe — la bombe thermonucléaire ou bombe H.",
          "exercise": {
            "id": "terminale_c_physique_l19_nucleaires_provoquees_p04_q5",
            "type": "mcq",
            "prompt": "La fusion nucléaire contrôlée pour la production d'énergie en est :",
            "options": [
              "Encore au stade de la recherche",
              "Largement industrialisée depuis un siècle",
              "Interdite par la physique",
              "Utilisée dans toutes les centrales actuelles"
            ],
            "correctAnswerIndex": 0,
            "explanation": "La fusion contrôlée est encore au stade de la recherche ; les centrales actuelles utilisent la fission."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "piege",
          "stepTitle": "Fission et fusion libèrent de l'énergie pour la même raison",
          "stepTheme": "Fission et fusion libèrent de l'énergie pour la même raison",
          "stepBadge": "Fission et fusion libèrent de l'énergie pour la même raison",
          "paragraphText": "Piège : les deux réactions opposées libèrent de l'énergie parce que, dans les deux cas, les produits ont une énergie de liaison par nucléon supérieure à celle des réactifs.\nLes noyaux moyens sont les plus stables : on y arrive en cassant les très lourds (fission) ou en assemblant les très légers (fusion).",
          "exercise": {
            "id": "terminale_c_physique_l19_nucleaires_provoquees_p04_q6",
            "type": "mcq",
            "prompt": "Fission et fusion libèrent toutes deux de l'énergie parce que leurs produits :",
            "options": [
              "Sont radioactifs",
              "Ont une énergie de liaison par nucléon supérieure à celle des réactifs",
              "Sont plus lourds que les réactifs",
              "Émettent des rayons γ"
            ],
            "correctAnswerIndex": 1,
            "explanation": "C'est le bilan des énergies de liaison du point 5, appliqué aux deux réactions."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier fission et fusion",
          "stepTheme": "Retenir : relier fission et fusion",
          "stepBadge": "Retenir : relier fission et fusion",
          "paragraphText": "Fission et fusion sont deux réactions opposées qui libèrent toutes deux de l'énergie.\nAvant de continuer, vérifie que tu sais les distinguer, de tête.",
          "exercise": {
            "id": "terminale_c_physique_l19_nucleaires_provoquees_p04_relier",
            "type": "match",
            "prompt": "Réactions nucléaires provoquées : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "Fusion",
                "right": "Deux noyaux légers s'unissent"
              },
              {
                "left": "Condition de la fusion",
                "right": "Températures de plusieurs millions de degrés"
              },
              {
                "left": "Source d'énergie des étoiles",
                "right": "La fusion"
              },
              {
                "left": "Pourquoi l'énergie est libérée",
                "right": "Les produits sont plus liés par nucléon"
              }
            ],
            "explanation": "Dans la fusion, deux noyaux légers (par exemple ²₁H + ³₁H) forment un noyau plus lourd ; comme ils se repoussent, il faut des températures extrêmes : ce sont des réactions thermonucléaires, sources d'énergie des étoiles. Fission et fusion libèrent de l'énergie car les produits ont une énergie de liaison par nucléon plus grande."
          }
        }
      ],
      "exercises": [
        {
          "id": "terminale_c_physique_l19_nucleaires_provoquees_p04_q1",
          "type": "mcq",
          "prompt": "Une réaction de fusion nucléaire est :",
          "options": [
            "L'union de deux noyaux légers pour former un noyau lourd",
            "La scission d'un noyau lourd",
            "L'émission d'un électron par un noyau",
            "La capture d'un neutron par un noyau lourd"
          ],
          "correctAnswerIndex": 0,
          "explanation": "La fusion est l'union de deux noyaux légers pour former un noyau plus lourd."
        },
        {
          "id": "terminale_c_physique_l19_nucleaires_provoquees_p04_q2",
          "type": "mcq",
          "prompt": "Les réactions de fusion sont dites thermonucléaires parce qu'elles exigent :",
          "options": [
            "Un refroidissement extrême",
            "Des températures prodigieuses pour vaincre la répulsion des noyaux positifs",
            "Un catalyseur chimique",
            "Une forte pression atmosphérique"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Les noyaux, tous positifs, se repoussent : il faut des températures prodigieuses pour les faire fusionner."
        },
        {
          "id": "terminale_c_physique_l19_nucleaires_provoquees_p04_q3",
          "type": "mcq",
          "prompt": "Laquelle de ces réactions est une réaction de fusion ?",
          "options": [
            "²³⁵U + neutron → Sr + Xe",
            "¹⁴C → ¹⁴N + électron",
            "²₁H + ³₁H → ⁴₂He + ¹₀n",
            "⁴He → 2 protons + 2 neutrons"
          ],
          "correctAnswerIndex": 2,
          "explanation": "Deux noyaux légers, le deutérium et le tritium, s'unissent pour donner l'hélium 4 et un neutron : c'est une fusion."
        },
        {
          "id": "terminale_c_physique_l19_nucleaires_provoquees_p04_q4",
          "type": "mcq",
          "prompt": "L'énergie rayonnée par le Soleil et les étoiles provient :",
          "options": [
            "De la fission de l'uranium",
            "De combustions chimiques",
            "De la radioactivité α",
            "De réactions de fusion thermonucléaires en leur cœur"
          ],
          "correctAnswerIndex": 3,
          "explanation": "L'énergie des étoiles vient de la fusion thermonucléaire de noyaux légers en leur cœur."
        },
        {
          "id": "terminale_c_physique_l19_nucleaires_provoquees_p04_q5",
          "type": "mcq",
          "prompt": "La fusion nucléaire contrôlée pour la production d'énergie en est :",
          "options": [
            "Encore au stade de la recherche",
            "Largement industrialisée depuis un siècle",
            "Interdite par la physique",
            "Utilisée dans toutes les centrales actuelles"
          ],
          "correctAnswerIndex": 0,
          "explanation": "La fusion contrôlée est encore au stade de la recherche ; les centrales actuelles utilisent la fission."
        },
        {
          "id": "terminale_c_physique_l19_nucleaires_provoquees_p04_q6",
          "type": "mcq",
          "prompt": "Fission et fusion libèrent toutes deux de l'énergie parce que leurs produits :",
          "options": [
            "Sont radioactifs",
            "Ont une énergie de liaison par nucléon supérieure à celle des réactifs",
            "Sont plus lourds que les réactifs",
            "Émettent des rayons γ"
          ],
          "correctAnswerIndex": 1,
          "explanation": "C'est le bilan des énergies de liaison du point 5, appliqué aux deux réactions."
        },
        {
          "id": "terminale_c_physique_l19_nucleaires_provoquees_p04_relier",
          "type": "match",
          "prompt": "Réactions nucléaires provoquées : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "Fusion",
              "right": "Deux noyaux légers s'unissent"
            },
            {
              "left": "Condition de la fusion",
              "right": "Températures de plusieurs millions de degrés"
            },
            {
              "left": "Source d'énergie des étoiles",
              "right": "La fusion"
            },
            {
              "left": "Pourquoi l'énergie est libérée",
              "right": "Les produits sont plus liés par nucléon"
            }
          ],
          "explanation": "Dans la fusion, deux noyaux légers (par exemple ²₁H + ³₁H) forment un noyau plus lourd ; comme ils se repoussent, il faut des températures extrêmes : ce sont des réactions thermonucléaires, sources d'énergie des étoiles. Fission et fusion libèrent de l'énergie car les produits ont une énergie de liaison par nucléon plus grande."
        }
      ]
    },
    {
      "id": "terminale_c_physique_l19_nucleaires_provoquees_p05",
      "order": 5,
      "title": "L'énergie libérée par une fission : le bilan des énergies de liaison",
      "summary": "Une fission en réacteur, chiffrée : produits plus liés que l'uranium (8,7 et 8,37 contre 7,59 MeV/nucléon), énergie libérée 196,59 MeV, soit 3,15 × 10⁻¹¹ J par fission.",
      "conceptExplanation": "Exemple : une fission en réacteur à eau sous pression s'écrit ²³⁵₉₂U + ¹₀n → ⁹¹Zr + Ce + 3 ¹₀n + 6 ⁰₋₁e, complétée par les conservations en ⁹¹₄₀Zr et ¹⁴²₅₈Ce (a = 142, b = 40).\nL'énergie libérée se calcule comme l'excès d'énergie de liaison des produits sur celle de l'uranium : les noyaux formés sont plus liés par nucléon (8,7 et 8,37 MeV) que l'uranium (7,59 MeV par nucléon).\nLe bilan donne E = 91 × 8,7 + 142 × 8,37 − 235 × 7,59 = 196,59 MeV, soit 3,15 × 10⁻¹¹ J pour une seule fission.\nÀ l'échelle macroscopique, l'énergie libérée par un kilogramme d'uranium est de l'ordre de 8,23 × 10¹³ J : c'est l'immensité de ce chiffre qui explique l'intérêt — et le danger — de l'énergie nucléaire.",
      "keyRule": "E libérée = somme des EL des produits − EL des réactifs : positive si les produits sont plus liés par nucléon.",
      "formulas": [
        {
          "name": "Énergie libérée par une réaction nucléaire",
          "formula": "E = \\sum E_L(\\text{produits}) - \\sum E_L(\\text{réactifs})",
          "note": "Chaque EL s'obtient par (EL/A) × A du noyau concerné."
        }
      ],
      "workedExample": {
        "title": "Compléter puis chiffrer une fission",
        "statement": "La fission du réacteur s'écrit ²³⁵₉₂U + ¹₀n → ⁹¹_bZr + ᵃ₅₈Ce + 3 ¹₀n + 6 ⁰₋₁e. Détermine a et b, puis l'énergie libérée à partir des énergies par nucléon (U : 7,59 ; Zr : 8,7 ; Ce : 8,37 MeV).",
        "methodSteps": [
          "Conservation de A : 235 + 1 = 91 + a + 3, donc a = 142 ; conservation de Z : 92 = b + 58 − 6, donc b = 40.",
          "Énergies de liaison totales : on multiplie chaque valeur par nucléon par le nombre de nucléons du noyau.",
          "Le bilan donne E = 196,59 MeV, soit 3,15 × 10⁻¹¹ J."
        ],
        "conclusion": "Nombres de masse : 235 + 1 = 91 + a + 3, donc a = 142. Charges : 92 = b + 58 − 6, donc b = 40. Énergie libérée : E = 91 × 8,7 + 142 × 8,37 − 235 × 7,59 ≈ 196,59 MeV, soit 3,15 × 10⁻¹¹ J."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "methode",
          "stepTitle": "Compléter l'équation par les conservations",
          "stepTheme": "Compléter l'équation par les conservations",
          "stepBadge": "Compléter l'équation par les conservations",
          "paragraphText": "La présence de particules β⁻ parmi les produits (les noyaux formés, instables, se désintègrent par radioactivité β⁻) ajoute leur charge au bilan.\nOn applique donc les deux conservations en comptant toutes les particules écrites, y compris les 6 électrons.",
          "exercise": {
            "id": "terminale_c_physique_l19_nucleaires_provoquees_p05_q1",
            "type": "mcq",
            "prompt": "Dans la fission ²³⁵₉₂U + ¹₀n → ⁹¹_bZr + ᵃ₅₈Ce + 3 ¹₀n + 6 ⁰₋₁e, les valeurs qui complètent l'équation sont :",
            "options": [
              "a = 142 et b = 40",
              "a = 140 et b = 38",
              "a = 142 et b = 46",
              "a = 91 et b = 58"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Conservation de A : 236 = 91 + a + 3, donc a = 142 ; conservation de Z en comptant les 6 β⁻ : 92 = b + 58 − 6, donc b = 40."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "propriete",
          "stepTitle": "Le principe du bilan énergétique",
          "stepTheme": "Le principe du bilan énergétique",
          "stepBadge": "Le principe du bilan énergétique",
          "paragraphText": "L'énergie libérée par une réaction nucléaire est l'énergie de liaison gagnée entre l'état initial et l'état final.\nSi les produits sont plus liés que les réactifs, la différence est libérée (chaleur, rayonnements, énergie cinétique).",
          "exercise": {
            "id": "terminale_c_physique_l19_nucleaires_provoquees_p05_q2",
            "type": "mcq",
            "prompt": "L'énergie libérée par une réaction nucléaire s'obtient par :",
            "options": [
              "La somme des masses des produits",
              "La différence entre la somme des énergies de liaison des produits et celle des réactifs",
              "Le produit de A par Z",
              "La différence des nombres de masse"
            ],
            "correctAnswerIndex": 1,
            "explanation": "On compare les énergies de liaison totales : celle des produits moins celle des réactifs donne l'énergie libérée."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "exemple",
          "stepTitle": "196,59 MeV par fission, soit 3,15 × 10⁻¹¹ J",
          "stepTheme": "196,59 MeV par fission, soit 3,15 × 10⁻¹¹ J",
          "stepBadge": "196,59 MeV par fission, soit 3,15 × 10⁻¹¹ J",
          "paragraphText": "Le bilan de cette fission surpasse de loin les énergies chimiques, qui sont de l'ordre de l'électron-volt par atome.\nConverti avec 1 MeV = 1,6 × 10⁻¹³ J, il donne 3,15 × 10⁻¹¹ J pour un seul noyau fissionné.",
          "exercise": {
            "id": "terminale_c_physique_l19_nucleaires_provoquees_p05_q3",
            "type": "mcq",
            "prompt": "Pour la fission ²³⁵₉₂U + ¹₀n → ⁹¹₄₀Zr + ¹⁴²₅₈Ce + 3 ¹₀n + 6 ⁰₋₁e, avec les énergies par nucléon U : 7,59 MeV, Zr : 8,7 MeV et Ce : 8,37 MeV, l'énergie libérée vaut :",
            "options": [
              "7,59 MeV",
              "66,98 MeV",
              "196,59 MeV, soit 3,15 × 10⁻¹¹ J",
              "1743,58 MeV"
            ],
            "correctAnswerIndex": 2,
            "explanation": "91 × 8,7 + 142 × 8,37 − 235 × 7,59 = 196,59 MeV ; 1743,58 MeV est l'énergie de liaison totale de l'uranium, pas l'énergie libérée."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "propriete",
          "stepTitle": "Les produits sont plus liés que l'uranium",
          "stepTheme": "Les produits sont plus liés que l'uranium",
          "stepBadge": "Les produits sont plus liés que l'uranium",
          "paragraphText": "Les données indiquent 8,7 MeV par nucléon pour le zirconium 91 et 8,37 pour le cérium 142, contre 7,59 pour l'uranium 235.\nCe gain d'environ 1 MeV par nucléon, multiplié par 235 nucléons, est la source de l'énergie de fission.",
          "exercise": {
            "id": "terminale_c_physique_l19_nucleaires_provoquees_p05_q4",
            "type": "mcq",
            "prompt": "La fission de l'uranium libère de l'énergie parce que les noyaux produits (8,7 et 8,37 MeV/nucléon) sont :",
            "options": [
              "Plus légers que l'uranium",
              "Chargés négativement",
              "Non radioactifs",
              "Plus liés par nucléon que l'uranium (7,59 MeV/nucléon)"
            ],
            "correctAnswerIndex": 3,
            "explanation": "8,7 et 8,37 MeV par nucléon contre 7,59 : les produits sont plus liés par nucléon que l'uranium."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "exemple",
          "stepTitle": "Un kilogramme d'uranium : 8,23 × 10¹³ J",
          "stepTheme": "Un kilogramme d'uranium : 8,23 × 10¹³ J",
          "stepBadge": "Un kilogramme d'uranium : 8,23 × 10¹³ J",
          "paragraphText": "On multiplie l'énergie d'une fission (perte de masse 0,215 u, soit environ 200 MeV) par le nombre de noyaux contenus dans un kilogramme d'uranium, obtenu avec la constante d'Avogadro.\nLe résultat, 8,23 × 10¹³ J en valeur absolue, équivaut à l'énergie de milliers de tonnes de combustible fossile.",
          "exercise": {
            "id": "terminale_c_physique_l19_nucleaires_provoquees_p05_q5",
            "type": "mcq",
            "prompt": "Une fission d'uranium 235 libère environ 3,2 × 10⁻¹¹ J, et un kilogramme d'uranium 235 contient environ 2,56 × 10²⁴ noyaux. L'énergie libérée par la fission complète d'un kilogramme est de l'ordre de :",
            "options": [
              "8,23 × 10¹³ J",
              "3,15 × 10⁻¹¹ J",
              "196,59 J",
              "1,6 × 10⁻¹³ J"
            ],
            "correctAnswerIndex": 0,
            "explanation": "3,15 × 10⁻¹¹ J est l'énergie d'une seule fission ; le kilogramme en contient un nombre d'Avogadro d'atomes."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "piege",
          "stepTitle": "Le signe de Δm dans les exercices",
          "stepTheme": "Le signe de Δm dans les exercices",
          "stepBadge": "Le signe de Δm dans les exercices",
          "paragraphText": "Piège : si l'on calcule Δm = (masses des produits) − (masses des réactifs), on trouve une valeur négative pour une réaction qui libère de l'énergie.\nL'énergie libérée est la valeur absolue : par exemple 177,5 MeV pour une fission, 196,59 MeV pour une autre — chaque fission a son bilan propre.",
          "exercise": {
            "id": "terminale_c_physique_l19_nucleaires_provoquees_p05_q6",
            "type": "mcq",
            "prompt": "Quand le calcul donne Δm négatif (produits moins massifs que les réactifs), la réaction :",
            "options": [
              "Est impossible",
              "Libère une énergie égale à la valeur absolue de Δm·c²",
              "Absorbe de l'énergie",
              "Viole la conservation de la masse"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Avec cette convention, E = −177,5 MeV signifie que la réaction libère 177,5 MeV."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier les éléments du bilan énergétique",
          "stepTheme": "Retenir : relier les éléments du bilan énergétique",
          "stepBadge": "Retenir : relier les éléments du bilan énergétique",
          "paragraphText": "L'énergie libérée par une fission se calcule à partir des énergies de liaison.\nAvant de continuer, vérifie que tu sais relier chaque élément à ce qui lui correspond, de tête.",
          "exercise": {
            "id": "terminale_c_physique_l19_nucleaires_provoquees_p05_relier",
            "type": "match",
            "prompt": "Bilan énergétique d'une réaction nucléaire : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "Énergie libérée",
                "right": "ΣEL(produits) − ΣEL(réactifs)"
              },
              {
                "left": "Ordre de grandeur d'une fission",
                "right": "Environ 200 MeV"
              },
              {
                "left": "Ordre de grandeur d'une réaction chimique",
                "right": "Quelques eV par atome"
              },
              {
                "left": "Compléter une équation nucléaire",
                "right": "Conserver A et Z"
              }
            ],
            "explanation": "L'énergie libérée est l'énergie de liaison gagnée : ΣEL(produits) − ΣEL(réactifs). Une fission d'uranium 235 libère environ 200 MeV, des millions de fois plus qu'une réaction chimique (quelques eV). On complète toujours l'équation en conservant A et Z."
          }
        }
      ],
      "exercises": [
        {
          "id": "terminale_c_physique_l19_nucleaires_provoquees_p05_q1",
          "type": "mcq",
          "prompt": "Dans la fission ²³⁵₉₂U + ¹₀n → ⁹¹_bZr + ᵃ₅₈Ce + 3 ¹₀n + 6 ⁰₋₁e, les valeurs qui complètent l'équation sont :",
          "options": [
            "a = 142 et b = 40",
            "a = 140 et b = 38",
            "a = 142 et b = 46",
            "a = 91 et b = 58"
          ],
          "correctAnswerIndex": 0,
          "explanation": "Conservation de A : 236 = 91 + a + 3, donc a = 142 ; conservation de Z en comptant les 6 β⁻ : 92 = b + 58 − 6, donc b = 40."
        },
        {
          "id": "terminale_c_physique_l19_nucleaires_provoquees_p05_q2",
          "type": "mcq",
          "prompt": "L'énergie libérée par une réaction nucléaire s'obtient par :",
          "options": [
            "La somme des masses des produits",
            "La différence entre la somme des énergies de liaison des produits et celle des réactifs",
            "Le produit de A par Z",
            "La différence des nombres de masse"
          ],
          "correctAnswerIndex": 1,
          "explanation": "On compare les énergies de liaison totales : celle des produits moins celle des réactifs donne l'énergie libérée."
        },
        {
          "id": "terminale_c_physique_l19_nucleaires_provoquees_p05_q3",
          "type": "mcq",
          "prompt": "Pour la fission ²³⁵₉₂U + ¹₀n → ⁹¹₄₀Zr + ¹⁴²₅₈Ce + 3 ¹₀n + 6 ⁰₋₁e, avec les énergies par nucléon U : 7,59 MeV, Zr : 8,7 MeV et Ce : 8,37 MeV, l'énergie libérée vaut :",
          "options": [
            "7,59 MeV",
            "66,98 MeV",
            "196,59 MeV, soit 3,15 × 10⁻¹¹ J",
            "1743,58 MeV"
          ],
          "correctAnswerIndex": 2,
          "explanation": "91 × 8,7 + 142 × 8,37 − 235 × 7,59 = 196,59 MeV ; 1743,58 MeV est l'énergie de liaison totale de l'uranium, pas l'énergie libérée."
        },
        {
          "id": "terminale_c_physique_l19_nucleaires_provoquees_p05_q4",
          "type": "mcq",
          "prompt": "La fission de l'uranium libère de l'énergie parce que les noyaux produits (8,7 et 8,37 MeV/nucléon) sont :",
          "options": [
            "Plus légers que l'uranium",
            "Chargés négativement",
            "Non radioactifs",
            "Plus liés par nucléon que l'uranium (7,59 MeV/nucléon)"
          ],
          "correctAnswerIndex": 3,
          "explanation": "8,7 et 8,37 MeV par nucléon contre 7,59 : les produits sont plus liés par nucléon que l'uranium."
        },
        {
          "id": "terminale_c_physique_l19_nucleaires_provoquees_p05_q5",
          "type": "mcq",
          "prompt": "Une fission d'uranium 235 libère environ 3,2 × 10⁻¹¹ J, et un kilogramme d'uranium 235 contient environ 2,56 × 10²⁴ noyaux. L'énergie libérée par la fission complète d'un kilogramme est de l'ordre de :",
          "options": [
            "8,23 × 10¹³ J",
            "3,15 × 10⁻¹¹ J",
            "196,59 J",
            "1,6 × 10⁻¹³ J"
          ],
          "correctAnswerIndex": 0,
          "explanation": "3,15 × 10⁻¹¹ J est l'énergie d'une seule fission ; le kilogramme en contient un nombre d'Avogadro d'atomes."
        },
        {
          "id": "terminale_c_physique_l19_nucleaires_provoquees_p05_q6",
          "type": "mcq",
          "prompt": "Quand le calcul donne Δm négatif (produits moins massifs que les réactifs), la réaction :",
          "options": [
            "Est impossible",
            "Libère une énergie égale à la valeur absolue de Δm·c²",
            "Absorbe de l'énergie",
            "Viole la conservation de la masse"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Avec cette convention, E = −177,5 MeV signifie que la réaction libère 177,5 MeV."
        },
        {
          "id": "terminale_c_physique_l19_nucleaires_provoquees_p05_relier",
          "type": "match",
          "prompt": "Bilan énergétique d'une réaction nucléaire : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "Énergie libérée",
              "right": "ΣEL(produits) − ΣEL(réactifs)"
            },
            {
              "left": "Ordre de grandeur d'une fission",
              "right": "Environ 200 MeV"
            },
            {
              "left": "Ordre de grandeur d'une réaction chimique",
              "right": "Quelques eV par atome"
            },
            {
              "left": "Compléter une équation nucléaire",
              "right": "Conserver A et Z"
            }
          ],
          "explanation": "L'énergie libérée est l'énergie de liaison gagnée : ΣEL(produits) − ΣEL(réactifs). Une fission d'uranium 235 libère environ 200 MeV, des millions de fois plus qu'une réaction chimique (quelques eV). On complète toujours l'équation en conservant A et Z."
        }
      ]
    },
    {
      "id": "terminale_c_physique_l19_nucleaires_provoquees_p06",
      "order": 6,
      "title": "Applications et dangers de la radioactivité ; la filière fertile",
      "summary": "Médecine, industrie, agronomie, datation : la radioactivité rend des services ; déchets, irradiations et armes sont ses dangers. L'uranium 238 fertile régénère du plutonium fissile dans les surrégénérateurs.",
      "conceptExplanation": "La radioactivité est utilisée en médecine (radiologie, traitement des tumeurs, analyses chimiques par spectrographie), dans l'industrie (contrôles d'épaisseur, de soudures…), en agronomie (modifications génétiques pour obtenir des semences améliorées) et pour la datation au carbone 14 des objets anciens.\nEn contrepartie, s'exposer à des déchets radioactifs et à des réactions nucléaires incontrôlées expose à l'irradiation, et les bombes nucléaires font planer sur la planète le risque d'une guerre désastreuse — l'accident de la centrale de Fukushima en est un exemple.\nL'uranium 238, non fissile, est dit fertile : il capte un neutron pour donner l'uranium 239, qui par deux désintégrations β⁻ successives devient du neptunium 239 puis du plutonium 239, fissile comme l'uranium 235.\nDans les surrégénérateurs (type Phénix), le couple fissile-fertile plutonium 239 / uranium 238 régénère une partie du combustible : les neutrons de fission du plutonium recréent du plutonium à partir de l'uranium 238.",
      "keyRule": "La radioactivité sert partout où un rayonnement pénétrant ou un traceur est utile — et se paie en risques d'irradiation à maîtriser.",
      "formulas": [],
      "workedExample": {
        "title": "Les activités du quotidien",
        "statement": "Donne l'ordre de grandeur de l'activité d'un litre d'eau de mer, d'un homme de 70 kg et d'un minerai d'uranium.",
        "methodSteps": [
          "Eau de mer : environ 10 Bq par litre ; lait : 80 Bq par litre.",
          "Homme de 70 kg : 7000 Bq au total, soit 100 Bq par kilogramme.",
          "Minerai d'uranium : 25 millions de Bq — sans commune mesure avec les objets quotidiens."
        ],
        "conclusion": "Eau de mer : environ 10 Bq par litre ; homme de 70 kg : environ 7000 Bq ; minerai d'uranium : environ 25 millions de Bq."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "propriete",
          "stepTitle": "Les applications médicales",
          "stepTheme": "Les applications médicales",
          "stepBadge": "Les applications médicales",
          "paragraphText": "En médecine, on utilise la radiologie, le traitement des tumeurs et les analyses chimiques (spectrographie).\nUn radioisotope pour les diagnostics médicaux peut avoir une activité d'environ 70 millions de Bq.",
          "exercise": {
            "id": "terminale_c_physique_l19_nucleaires_provoquees_p06_q1",
            "type": "mcq",
            "prompt": "En médecine, la radioactivité est utilisée pour :",
            "options": [
              "La radiologie, le traitement des tumeurs et certaines analyses",
              "La stérilisation des aliments uniquement",
              "La production d'électricité",
              "Aucune application"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Applications médicales : radiologie, traitement des tumeurs (radiothérapie) et analyses."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "propriete",
          "stepTitle": "Les applications industrielles et agronomiques",
          "stepTheme": "Les applications industrielles et agronomiques",
          "stepBadge": "Les applications industrielles et agronomiques",
          "paragraphText": "Dans l'industrie, les rayonnements contrôlent l'épaisseur des matériaux et la qualité des soudures sans les détruire.\nEn agronomie, ils permettent des modifications génétiques pour obtenir des semences améliorées ; s'y ajoute la datation au carbone 14 des vestiges.",
          "exercise": {
            "id": "terminale_c_physique_l19_nucleaires_provoquees_p06_q2",
            "type": "mcq",
            "prompt": "Dans l'industrie, la radioactivité permet notamment :",
            "options": [
              "De souder les métaux",
              "Les contrôles d'épaisseur et de soudures",
              "De refroidir les réacteurs",
              "De produire des rayons X domestiques"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Applications industrielles : contrôles non destructifs d'épaisseur et de soudures."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "propriete",
          "stepTitle": "Le danger principal : l'irradiation",
          "stepTheme": "Le danger principal : l'irradiation",
          "stepBadge": "Le danger principal : l'irradiation",
          "paragraphText": "Le danger principal : exposé à des déchets radioactifs et à des réactions nucléaires incontrôlées, on risque d'être irradié.\nL'accident de Fukushima illustre la perte de contrôle d'un réacteur et les fuites de produits radioactifs.",
          "exercise": {
            "id": "terminale_c_physique_l19_nucleaires_provoquees_p06_q3",
            "type": "mcq",
            "prompt": "Le risque sanitaire lié aux déchets radioactifs et aux réactions incontrôlées est :",
            "options": [
              "L'électrocution",
              "L'explosion chimique",
              "L'irradiation des personnes exposées",
              "La pollution sonore"
            ],
            "correctAnswerIndex": 2,
            "explanation": "Le danger sanitaire est l'irradiation, comme lors des fuites de la centrale de Fukushima."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "propriete",
          "stepTitle": "Le risque des armes nucléaires",
          "stepTheme": "Le risque des armes nucléaires",
          "stepBadge": "Le risque des armes nucléaires",
          "paragraphText": "Dernier danger, à l'échelle de la planète : les bombes nucléaires, qui font planer les risques d'une guerre désastreuse.\nBombe A (fission incontrôlée) et bombe H (fusion incontrôlée) en sont les deux formes.",
          "exercise": {
            "id": "terminale_c_physique_l19_nucleaires_provoquees_p06_q4",
            "type": "mcq",
            "prompt": "Parmi les dangers liés au nucléaire, le danger majeur à l'échelle de la planète est :",
            "options": [
              "Les déchets ménagers",
              "Les centrales solaires",
              "Les barrages hydroélectriques",
              "Les bombes nucléaires et le risque de guerre désastreuse"
            ],
            "correctAnswerIndex": 3,
            "explanation": "Les bombes nucléaires (A et H) font peser sur la planète le risque d'une guerre désastreuse."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "propriete",
          "stepTitle": "L'uranium 238 fertile devient du plutonium fissile",
          "stepTheme": "L'uranium 238 fertile devient du plutonium fissile",
          "stepBadge": "L'uranium 238 fertile devient du plutonium fissile",
          "paragraphText": "Enchaînement : capture d'un neutron par ²³⁸U → ²³⁹U ; désintégration β⁻ → ²³⁹Np ; nouvelle désintégration β⁻ → ²³⁹Pu, fissile.\nL'uranium 238, inutilisable directement comme combustible de fission, est donc « fertile » : il engendre un noyau fissile.",
          "exercise": {
            "id": "terminale_c_physique_l19_nucleaires_provoquees_p06_q5",
            "type": "mcq",
            "prompt": "L'uranium 238 est dit fertile parce qu'après capture d'un neutron, deux désintégrations β⁻ le transforment en :",
            "options": [
              "Plutonium 239, qui est fissile",
              "Uranium 235 directement",
              "Thorium 232",
              "Plomb 206 stable"
            ],
            "correctAnswerIndex": 0,
            "explanation": "²³⁸U + n → ²³⁹U, puis deux désintégrations β⁻ : ²³⁹U → ²³⁹Np → ²³⁹Pu, fissile."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "propriete",
          "stepTitle": "L'intérêt des surrégénérateurs",
          "stepTheme": "L'intérêt des surrégénérateurs",
          "stepBadge": "L'intérêt des surrégénérateurs",
          "paragraphText": "Dans un surrégénérateur (type Phénix), le combustible associe le fissile (plutonium 239) et le fertile (uranium 238).\nLa fission du plutonium engendre des neutrons qui, en réagissant avec l'uranium 238, donnent naissance à du plutonium 239 : on régénère donc une partie du combustible.",
          "exercise": {
            "id": "terminale_c_physique_l19_nucleaires_provoquees_p06_q6",
            "type": "mcq",
            "prompt": "L'intérêt du combustible fissile-fertile des surrégénérateurs est que :",
            "options": [
              "Il ne produit aucun déchet",
              "Une partie du combustible fissile est régénérée à partir de l'uranium 238 fertile",
              "Il fonctionne sans neutrons",
              "Il utilise la fusion nucléaire"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Les neutrons de fission du plutonium transforment l'uranium 238 fertile en plutonium 239 : on régénère une partie du combustible."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier applications et dangers",
          "stepTheme": "Retenir : relier applications et dangers",
          "stepBadge": "Retenir : relier applications et dangers",
          "paragraphText": "La radioactivité est utile, mais elle comporte des risques.\nAvant de continuer, vérifie que tu sais relier chaque élément à ce qui lui correspond, de tête.",
          "exercise": {
            "id": "terminale_c_physique_l19_nucleaires_provoquees_p06_relier",
            "type": "match",
            "prompt": "Applications et dangers de la radioactivité : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "Médecine",
                "right": "Traitement des tumeurs"
              },
              {
                "left": "Industrie",
                "right": "Contrôle des soudures sans les détruire"
              },
              {
                "left": "Danger principal",
                "right": "L'irradiation"
              },
              {
                "left": "Uranium 238 (fertile)",
                "right": "Devient du plutonium 239 fissile"
              }
            ],
            "explanation": "La radioactivité sert en médecine (radiologie, traitement des tumeurs) et dans l'industrie (contrôle d'épaisseur et de soudures). Son danger principal est l'irradiation. L'uranium 238, fertile, capte un neutron puis subit deux désintégrations β⁻ pour donner du plutonium 239, fissile."
          }
        }
      ],
      "exercises": [
        {
          "id": "terminale_c_physique_l19_nucleaires_provoquees_p06_q1",
          "type": "mcq",
          "prompt": "En médecine, la radioactivité est utilisée pour :",
          "options": [
            "La radiologie, le traitement des tumeurs et certaines analyses",
            "La stérilisation des aliments uniquement",
            "La production d'électricité",
            "Aucune application"
          ],
          "correctAnswerIndex": 0,
          "explanation": "Applications médicales : radiologie, traitement des tumeurs (radiothérapie) et analyses."
        },
        {
          "id": "terminale_c_physique_l19_nucleaires_provoquees_p06_q2",
          "type": "mcq",
          "prompt": "Dans l'industrie, la radioactivité permet notamment :",
          "options": [
            "De souder les métaux",
            "Les contrôles d'épaisseur et de soudures",
            "De refroidir les réacteurs",
            "De produire des rayons X domestiques"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Applications industrielles : contrôles non destructifs d'épaisseur et de soudures."
        },
        {
          "id": "terminale_c_physique_l19_nucleaires_provoquees_p06_q3",
          "type": "mcq",
          "prompt": "Le risque sanitaire lié aux déchets radioactifs et aux réactions incontrôlées est :",
          "options": [
            "L'électrocution",
            "L'explosion chimique",
            "L'irradiation des personnes exposées",
            "La pollution sonore"
          ],
          "correctAnswerIndex": 2,
          "explanation": "Le danger sanitaire est l'irradiation, comme lors des fuites de la centrale de Fukushima."
        },
        {
          "id": "terminale_c_physique_l19_nucleaires_provoquees_p06_q4",
          "type": "mcq",
          "prompt": "Parmi les dangers liés au nucléaire, le danger majeur à l'échelle de la planète est :",
          "options": [
            "Les déchets ménagers",
            "Les centrales solaires",
            "Les barrages hydroélectriques",
            "Les bombes nucléaires et le risque de guerre désastreuse"
          ],
          "correctAnswerIndex": 3,
          "explanation": "Les bombes nucléaires (A et H) font peser sur la planète le risque d'une guerre désastreuse."
        },
        {
          "id": "terminale_c_physique_l19_nucleaires_provoquees_p06_q5",
          "type": "mcq",
          "prompt": "L'uranium 238 est dit fertile parce qu'après capture d'un neutron, deux désintégrations β⁻ le transforment en :",
          "options": [
            "Plutonium 239, qui est fissile",
            "Uranium 235 directement",
            "Thorium 232",
            "Plomb 206 stable"
          ],
          "correctAnswerIndex": 0,
          "explanation": "²³⁸U + n → ²³⁹U, puis deux désintégrations β⁻ : ²³⁹U → ²³⁹Np → ²³⁹Pu, fissile."
        },
        {
          "id": "terminale_c_physique_l19_nucleaires_provoquees_p06_q6",
          "type": "mcq",
          "prompt": "L'intérêt du combustible fissile-fertile des surrégénérateurs est que :",
          "options": [
            "Il ne produit aucun déchet",
            "Une partie du combustible fissile est régénérée à partir de l'uranium 238 fertile",
            "Il fonctionne sans neutrons",
            "Il utilise la fusion nucléaire"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Les neutrons de fission du plutonium transforment l'uranium 238 fertile en plutonium 239 : on régénère une partie du combustible."
        },
        {
          "id": "terminale_c_physique_l19_nucleaires_provoquees_p06_relier",
          "type": "match",
          "prompt": "Applications et dangers de la radioactivité : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "Médecine",
              "right": "Traitement des tumeurs"
            },
            {
              "left": "Industrie",
              "right": "Contrôle des soudures sans les détruire"
            },
            {
              "left": "Danger principal",
              "right": "L'irradiation"
            },
            {
              "left": "Uranium 238 (fertile)",
              "right": "Devient du plutonium 239 fissile"
            }
          ],
          "explanation": "La radioactivité sert en médecine (radiologie, traitement des tumeurs) et dans l'industrie (contrôle d'épaisseur et de soudures). Son danger principal est l'irradiation. L'uranium 238, fertile, capte un neutron puis subit deux désintégrations β⁻ pour donner du plutonium 239, fissile."
        }
      ]
    }
  ]
};
