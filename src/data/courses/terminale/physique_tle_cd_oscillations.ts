import type { CurriculumChapter } from '../../../lib/curriculum/types';

// Leçon reprise de ecole-ci.org — « Leçon 5 : Oscillations mécaniques libres » (Terminale C/D ; format v2 : mini-leçons de 5 à 8 étapes).
// Source : https://lyc.ecole-ci.org/course/view.php?id=1323
export const PHYSIQUE_TLE_CD_L05_OSCILLATIONS: CurriculumChapter = {
  "id": "terminale_c_physique_l05_oscillations",
  "subjectId": "physique_chimie",
  "gradeLevel": "terminale_c",
  "alsoForGrades": [
    "terminale_d"
  ],
  "order": 5,
  "title": "Leçon 5 : Oscillations mécaniques libres",
  "summary": "On définit un oscillateur mécanique libre, puis on étudie le pendule élastique horizontal : équation différentielle, solution sinusoïdale de pulsation propre √(k/m), et conservation de l'énergie mécanique de l'oscillateur non amorti.",
  "contentVersion": 2,
  "source": "https://lyc.ecole-ci.org/course/view.php?id=1323",
  "points": [
    {
      "id": "terminale_c_physique_l05_oscillations_p01",
      "order": 1,
      "title": "Définitions : oscillateur, période et fréquence",
      "summary": "Un oscillateur effectue un mouvement périodique autour de sa position d'équilibre stable ; on le caractérise par sa période et sa fréquence.",
      "conceptExplanation": "Un mouvement oscillatoire libre d'un solide est un mouvement périodique autour de la position d'équilibre stable de ce solide lorsqu'il est abandonné à lui-même.\nUn oscillateur mécanique est un système mécanique qui effectue un mouvement périodique autour de sa position d'équilibre ; il est dit libre lorsqu'écarté de sa position d'équilibre et abandonné à lui-même, il effectue des oscillations.\nLa période T est la durée d'une oscillation complète, c'est-à-dire d'un aller-retour.\nLa fréquence N (ou f) est le nombre d'oscillations complètes par seconde ; on a T = 1/N et la pulsation ω = 2πN = 2π/T.",
      "keyRule": "T = 1/N et ω = 2π/T : période en secondes, fréquence en hertz, pulsation en rad/s.",
      "formulas": [
        {
          "name": "Période et fréquence",
          "formula": "T = \\frac{1}{N}",
          "note": "N est le nombre d'oscillations complètes par seconde (en hertz)."
        },
        {
          "name": "Pulsation",
          "formula": "\\omega = 2\\pi N = \\frac{2\\pi}{T}",
          "note": "En radians par seconde."
        }
      ],
      "workedExample": {
        "title": "Vrai ou faux ?",
        "statement": "« La durée d'une oscillation complète est une période » et « la fréquence correspond au nombre d'oscillations par unité de temps » : vrai ou faux ?",
        "methodSteps": [
          "La première affirmation reprend la définition de la période : vraie.",
          "La seconde reprend la définition de la fréquence : vraie.",
          "De même, un oscillateur sans aucune force dissipative est dit non amorti : vrai."
        ],
        "conclusion": "Les deux affirmations sont vraies : la période est la durée d'une oscillation complète, et la fréquence est le nombre d'oscillations par unité de temps (par seconde)."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "definition",
          "stepTitle": "L'oscillateur mécanique libre",
          "stepTheme": "L'oscillateur mécanique libre",
          "stepBadge": "L'oscillateur mécanique libre",
          "paragraphText": "• Oscillateur mécanique : système mécanique qui effectue un mouvement périodique autour de sa position d'équilibre.\nIl est libre lorsqu'écarté de sa position d'équilibre et abandonné à lui-même, il effectue des oscillations, sans apport d'énergie extérieur.",
          "exercise": {
            "id": "terminale_c_physique_l05_oscillations_p01_q1",
            "type": "mcq",
            "prompt": "Un oscillateur mécanique est dit libre lorsque :",
            "options": [
              "Il est écarté de sa position d'équilibre puis abandonné à lui-même",
              "Un moteur entretient ses oscillations",
              "Il ne possède aucune position d'équilibre",
              "Ses oscillations sont amorties par des frottements"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Un oscillateur libre est écarté de son équilibre puis abandonné à lui-même, sans apport d'énergie extérieur."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "definition",
          "stepTitle": "La période d'oscillation",
          "stepTheme": "La période d'oscillation",
          "stepBadge": "La période d'oscillation",
          "paragraphText": "• Période T : durée d'une oscillation complète, c'est-à-dire d'un va-et-vient complet du mobile.\nElle s'exprime en secondes ; un va-et-vient représente une oscillation.",
          "exercise": {
            "id": "terminale_c_physique_l05_oscillations_p01_q2",
            "type": "mcq",
            "prompt": "La période d'un oscillateur est :",
            "options": [
              "Le nombre d'oscillations par seconde",
              "La durée d'une oscillation complète (un aller-retour)",
              "La distance maximale à l'équilibre",
              "La moitié de la fréquence"
            ],
            "correctAnswerIndex": 1,
            "explanation": "La période est une durée : celle d'une oscillation complète, c'est-à-dire d'un aller-retour."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "definition",
          "stepTitle": "La fréquence",
          "stepTheme": "La fréquence",
          "stepBadge": "La fréquence",
          "paragraphText": "• Fréquence N : nombre d'oscillations complètes effectuées par seconde.\nElle s'exprime en hertz (Hz) et c'est l'inverse de la période : N = 1/T.",
          "exercise": {
            "id": "terminale_c_physique_l05_oscillations_p01_q3",
            "type": "mcq",
            "prompt": "La fréquence d'un oscillateur est :",
            "options": [
              "La durée d'un aller-retour",
              "L'amplitude des oscillations",
              "Le nombre d'oscillations complètes par seconde",
              "La pulsation multipliée par 2π"
            ],
            "correctAnswerIndex": 2,
            "explanation": "La fréquence est le nombre d'oscillations complètes (de périodes) par seconde, en hertz."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "propriete",
          "stepTitle": "La pulsation ω",
          "stepTheme": "La pulsation ω",
          "stepBadge": "La pulsation ω",
          "paragraphText": "La pulsation relie la fréquence et la période : ω = 2πN = 2π/T.\nElle s'exprime en radians par seconde et apparaîtra dans l'équation horaire du pendule élastique.",
          "exercise": {
            "id": "terminale_c_physique_l05_oscillations_p01_q4",
            "type": "mcq",
            "prompt": "La pulsation d'un oscillateur de période T vaut :",
            "options": [
              "ω = T/(2π)",
              "ω = 2π × T",
              "ω = 1/T seulement",
              "ω = 2π/T"
            ],
            "correctAnswerIndex": 3,
            "explanation": "ω = 2πN et N = 1/T donnent ω = 2π/T."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "propriete",
          "stepTitle": "L'oscillateur non amorti",
          "stepTheme": "L'oscillateur non amorti",
          "stepBadge": "L'oscillateur non amorti",
          "paragraphText": "Lorsqu'un oscillateur n'est soumis à aucune force dissipative (pas de frottements), il est non amorti.\nSes oscillations gardent alors la même amplitude.",
          "exercise": {
            "id": "terminale_c_physique_l05_oscillations_p01_q5",
            "type": "mcq",
            "prompt": "Un oscillateur est dit non amorti lorsqu'il :",
            "options": [
              "N'est soumis à aucune force dissipative",
              "Est soumis à de forts frottements",
              "Reçoit de l'énergie en permanence",
              "Oscille de plus en plus fort"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Sans force dissipative, l'énergie mécanique se conserve : l'oscillateur est non amorti."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "piege",
          "stepTitle": "Ne pas confondre période et fréquence",
          "stepTheme": "Ne pas confondre période et fréquence",
          "stepBadge": "Ne pas confondre période et fréquence",
          "paragraphText": "Piège classique : la période est une durée (en secondes), la fréquence un nombre d'oscillations par seconde (en hertz).\nElles sont inverses l'une de l'autre : si la période double, la fréquence est divisée par deux.",
          "exercise": {
            "id": "terminale_c_physique_l05_oscillations_p01_q6",
            "type": "mcq",
            "prompt": "Un oscillateur de période T = 0,05 s a une fréquence de :",
            "options": [
              "0,05 Hz",
              "20 Hz",
              "5 Hz",
              "200 Hz"
            ],
            "correctAnswerIndex": 1,
            "explanation": "N = 1/T = 1/0,05 = 20 Hz."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier les grandeurs des oscillations",
          "stepTheme": "Retenir : relier les grandeurs des oscillations",
          "stepBadge": "Retenir : relier les grandeurs des oscillations",
          "paragraphText": "Période, fréquence et pulsation décrivent toutes les oscillations.\nAvant de continuer, vérifie que tu sais relier chaque grandeur à sa définition, de tête.",
          "exercise": {
            "id": "terminale_c_physique_l05_oscillations_p01_relier",
            "type": "match",
            "prompt": "Oscillations : relie chaque grandeur à ce qui lui correspond.",
            "pairs": [
              {
                "left": "Période T",
                "right": "Durée d'une oscillation complète (s)"
              },
              {
                "left": "Fréquence N",
                "right": "Oscillations par seconde (Hz)"
              },
              {
                "left": "Pulsation ω",
                "right": "ω = 2π/T (rad/s)"
              },
              {
                "left": "Oscillateur non amorti",
                "right": "Aucune force dissipative"
              }
            ],
            "explanation": "T est la durée d'un aller-retour complet, en secondes ; N = 1/T est le nombre d'oscillations par seconde, en hertz ; ω = 2πN = 2π/T, en rad/s. Sans frottements, l'oscillateur est non amorti."
          }
        }
      ],
      "exercises": [
        {
          "id": "terminale_c_physique_l05_oscillations_p01_q1",
          "type": "mcq",
          "prompt": "Un oscillateur mécanique est dit libre lorsque :",
          "options": [
            "Il est écarté de sa position d'équilibre puis abandonné à lui-même",
            "Un moteur entretient ses oscillations",
            "Il ne possède aucune position d'équilibre",
            "Ses oscillations sont amorties par des frottements"
          ],
          "correctAnswerIndex": 0,
          "explanation": "Un oscillateur libre est écarté de son équilibre puis abandonné à lui-même, sans apport d'énergie extérieur."
        },
        {
          "id": "terminale_c_physique_l05_oscillations_p01_q2",
          "type": "mcq",
          "prompt": "La période d'un oscillateur est :",
          "options": [
            "Le nombre d'oscillations par seconde",
            "La durée d'une oscillation complète (un aller-retour)",
            "La distance maximale à l'équilibre",
            "La moitié de la fréquence"
          ],
          "correctAnswerIndex": 1,
          "explanation": "La période est une durée : celle d'une oscillation complète, c'est-à-dire d'un aller-retour."
        },
        {
          "id": "terminale_c_physique_l05_oscillations_p01_q3",
          "type": "mcq",
          "prompt": "La fréquence d'un oscillateur est :",
          "options": [
            "La durée d'un aller-retour",
            "L'amplitude des oscillations",
            "Le nombre d'oscillations complètes par seconde",
            "La pulsation multipliée par 2π"
          ],
          "correctAnswerIndex": 2,
          "explanation": "La fréquence est le nombre d'oscillations complètes (de périodes) par seconde, en hertz."
        },
        {
          "id": "terminale_c_physique_l05_oscillations_p01_q4",
          "type": "mcq",
          "prompt": "La pulsation d'un oscillateur de période T vaut :",
          "options": [
            "ω = T/(2π)",
            "ω = 2π × T",
            "ω = 1/T seulement",
            "ω = 2π/T"
          ],
          "correctAnswerIndex": 3,
          "explanation": "ω = 2πN et N = 1/T donnent ω = 2π/T."
        },
        {
          "id": "terminale_c_physique_l05_oscillations_p01_q5",
          "type": "mcq",
          "prompt": "Un oscillateur est dit non amorti lorsqu'il :",
          "options": [
            "N'est soumis à aucune force dissipative",
            "Est soumis à de forts frottements",
            "Reçoit de l'énergie en permanence",
            "Oscille de plus en plus fort"
          ],
          "correctAnswerIndex": 0,
          "explanation": "Sans force dissipative, l'énergie mécanique se conserve : l'oscillateur est non amorti."
        },
        {
          "id": "terminale_c_physique_l05_oscillations_p01_q6",
          "type": "mcq",
          "prompt": "Un oscillateur de période T = 0,05 s a une fréquence de :",
          "options": [
            "0,05 Hz",
            "20 Hz",
            "5 Hz",
            "200 Hz"
          ],
          "correctAnswerIndex": 1,
          "explanation": "N = 1/T = 1/0,05 = 20 Hz."
        },
        {
          "id": "terminale_c_physique_l05_oscillations_p01_relier",
          "type": "match",
          "prompt": "Oscillations : relie chaque grandeur à ce qui lui correspond.",
          "pairs": [
            {
              "left": "Période T",
              "right": "Durée d'une oscillation complète (s)"
            },
            {
              "left": "Fréquence N",
              "right": "Oscillations par seconde (Hz)"
            },
            {
              "left": "Pulsation ω",
              "right": "ω = 2π/T (rad/s)"
            },
            {
              "left": "Oscillateur non amorti",
              "right": "Aucune force dissipative"
            }
          ],
          "explanation": "T est la durée d'un aller-retour complet, en secondes ; N = 1/T est le nombre d'oscillations par seconde, en hertz ; ω = 2πN = 2π/T, en rad/s. Sans frottements, l'oscillateur est non amorti."
        }
      ]
    },
    {
      "id": "terminale_c_physique_l05_oscillations_p02",
      "order": 2,
      "title": "Le pendule élastique horizontal et son équation différentielle",
      "summary": "La projection du théorème du centre d'inertie donne m·ẍ + k·x = 0 : l'équation différentielle des oscillations libres non amorties.",
      "conceptExplanation": "Le pendule élastique horizontal est constitué d'un solide de masse m accroché à un ressort de raideur k, glissant sans frottement sur un support horizontal ; l'abscisse x de son centre d'inertie est repérée par rapport à la position d'équilibre O.\nLe solide est soumis à son poids P, à la réaction normale R du support et à la tension T du ressort, de valeur T = −k·x : la force de rappel est proportionnelle à l'élongation et toujours dirigée vers la position d'équilibre.\nLa projection du théorème du centre d'inertie sur l'axe horizontal donne −k·x = m·ẍ, soit l'équation différentielle m·ẍ + k·x = 0, ou encore ẍ + (k/m)·x = 0.\nC'est l'équation de tout pendule élastique horizontal sans frottement.",
      "keyRule": "Pendule élastique : ẍ + (k/m)·x = 0 — la force de rappel −k·x ramène toujours le solide vers l'équilibre.",
      "formulas": [
        {
          "name": "Équation différentielle",
          "formula": "m\\ddot{x} + kx = 0 \\quad \\text{soit} \\quad \\ddot{x} + \\frac{k}{m}x = 0",
          "note": "Valable pour les oscillations libres non amorties (frottements négligés)."
        },
        {
          "name": "Tension du ressort",
          "formula": "T = -kx",
          "note": "x est l'élongation comptée depuis la position d'équilibre."
        }
      ],
      "workedExample": {
        "title": "Établir l'équation différentielle",
        "statement": "Un cylindre de masse m = 0,1 kg est relié à un ressort de raideur k = 10 N/m sur une tige horizontale, sans frottement. Établis l'équation différentielle de son mouvement.",
        "methodSteps": [
          "Système : le cylindre ; forces : le poids, la tension du ressort et la réaction normale de la tige.",
          "Poids et réaction se compensent ; la projection sur l'axe donne −T = m·a, avec T = k·x.",
          "On obtient m·ẍ + k·x = 0, soit ẍ + (k/m)·x = 0."
        ],
        "conclusion": "Système : le cylindre. Forces : poids, réaction de la tige, tension T = −k·x. Le théorème du centre d'inertie projeté sur l'axe horizontal donne −k·x = m·ẍ, soit ẍ + (k/m)·x = 0, c'est-à-dire ẍ + 100·x = 0."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "definition",
          "stepTitle": "La constitution du pendule élastique",
          "stepTheme": "La constitution du pendule élastique",
          "stepBadge": "La constitution du pendule élastique",
          "paragraphText": "Le pendule élastique horizontal associe un ressort à spires non jointives, de masse négligeable et de raideur k, à un solide de masse m.\nLe solide glisse sans frottement ; son centre d'inertie G est repéré par l'abscisse x comptée depuis la position d'équilibre.",
          "exercise": {
            "id": "terminale_c_physique_l05_oscillations_p02_q1",
            "type": "mcq",
            "prompt": "Dans un pendule élastique horizontal, l'abscisse x du solide est comptée à partir :",
            "options": [
              "De l'extrémité fixe du ressort",
              "De la position d'équilibre du centre d'inertie",
              "De l'extrémité libre au repos allongé",
              "Du bord du support horizontal"
            ],
            "correctAnswerIndex": 1,
            "explanation": "L'origine O est la position du centre d'inertie G à l'équilibre : x est l'élongation comptée depuis cette position."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "propriete",
          "stepTitle": "Les forces appliquées au solide",
          "stepTheme": "Les forces appliquées au solide",
          "stepBadge": "Les forces appliquées au solide",
          "paragraphText": "Le bilan des forces sur le solide comporte trois forces : le poids, la réaction du support et la tension du ressort.\nLe poids et la réaction du support se compensent verticalement ; seule la tension du ressort intervient dans le mouvement horizontal.",
          "exercise": {
            "id": "terminale_c_physique_l05_oscillations_p02_q2",
            "type": "mcq",
            "prompt": "Les forces extérieures exercées sur le solide d'un pendule élastique horizontal sont :",
            "options": [
              "Le poids seul",
              "La tension du ressort seule",
              "Le poids, la réaction du support et la tension du ressort",
              "Le poids et les frottements uniquement"
            ],
            "correctAnswerIndex": 2,
            "explanation": "Le solide est soumis à trois forces : son poids, la réaction du support (sans frottement) et la tension du ressort."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "propriete",
          "stepTitle": "La force de rappel du ressort",
          "stepTheme": "La force de rappel du ressort",
          "stepBadge": "La force de rappel du ressort",
          "paragraphText": "La tension du ressort vaut T = −k·x : proportionnelle à l'élongation, elle change de signe avec x.\nLe ressort étiré attire le solide, le ressort comprimé le repousse : dans les deux cas, la force ramène vers la position d'équilibre.",
          "exercise": {
            "id": "terminale_c_physique_l05_oscillations_p02_q3",
            "type": "mcq",
            "prompt": "La tension d'un ressort d'élongation x s'écrit T = −k·x : le signe moins signifie que la force :",
            "options": [
              "Est toujours négative",
              "Diminue avec le temps",
              "S'annule à l'équilibre seulement après un moment",
              "Est toujours dirigée vers la position d'équilibre (force de rappel)"
            ],
            "correctAnswerIndex": 3,
            "explanation": "Le signe moins traduit une force de rappel : si x > 0, la force est vers les x négatifs, et inversement ; elle ramène toujours vers l'équilibre."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "propriete",
          "stepTitle": "L'équation différentielle des oscillations libres",
          "stepTheme": "L'équation différentielle des oscillations libres",
          "stepBadge": "L'équation différentielle des oscillations libres",
          "paragraphText": "La projection du théorème du centre d'inertie donne −k·x = m·ẍ.\nOn la réécrit m·ẍ + k·x = 0, ou, sous forme réduite, ẍ + (k/m)·x = 0 : c'est l'équation différentielle caractéristique des oscillations libres non amorties.",
          "exercise": {
            "id": "terminale_c_physique_l05_oscillations_p02_q4",
            "type": "mcq",
            "prompt": "L'équation différentielle du pendule élastique horizontal non amorti est :",
            "options": [
              "ẍ + (k/m)·x = 0",
              "ẍ + (m/k)·x = 0",
              "ẍ = k·x/m avec le signe plus",
              "ẋ + (k/m)·x = 0"
            ],
            "correctAnswerIndex": 0,
            "explanation": "m·ẍ + k·x = 0 donne, en divisant par m, ẍ + (k/m)·x = 0 : le signe moins de la force de rappel conduit au signe plus devant (k/m)·x."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "piege",
          "stepTitle": "Le rôle des frottements négligés",
          "stepTheme": "Le rôle des frottements négligés",
          "stepBadge": "Le rôle des frottements négligés",
          "paragraphText": "Piège : l'équation ẍ + (k/m)·x = 0 suppose les frottements négligés, comme indiqué dans les énoncés.\nAvec des frottements, un terme dissipatif apparaît et les oscillations sont amorties : l'amplitude diminue.",
          "exercise": {
            "id": "terminale_c_physique_l05_oscillations_p02_q5",
            "type": "mcq",
            "prompt": "L'équation différentielle ẍ + (k/m)·x = 0 n'est valable que si :",
            "options": [
              "Le ressort est vertical",
              "Les frottements sont négligés (oscillateur non amorti)",
              "La masse est négligeable",
              "L'amplitude est très grande"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Cette équation décrit les oscillations libres non amorties : elle suppose les frottements négligés."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "methode",
          "stepTitle": "La démarche d'établissement",
          "stepTheme": "La démarche d'établissement",
          "stepBadge": "La démarche d'établissement",
          "paragraphText": "La démarche pour établir l'équation différentielle comporte trois temps.\nChoisir le système et faire le bilan des forces, appliquer le théorème du centre d'inertie, puis projeter sur l'axe du mouvement.",
          "exercise": {
            "id": "terminale_c_physique_l05_oscillations_p02_q6",
            "type": "mcq",
            "prompt": "Pour établir l'équation différentielle, on projette le théorème du centre d'inertie sur :",
            "options": [
              "La verticale",
              "Un axe tournant",
              "L'axe horizontal du mouvement, où ne subsiste que la tension du ressort",
              "L'axe du ressort uniquement s'il est vertical"
            ],
            "correctAnswerIndex": 2,
            "explanation": "Poids et réaction se compensent : la projection sur (x'x) donne directement −k·x = m·ẍ."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier les éléments du pendule élastique",
          "stepTheme": "Retenir : relier les éléments du pendule élastique",
          "stepBadge": "Retenir : relier les éléments du pendule élastique",
          "paragraphText": "Le pendule élastique horizontal mène à une équation différentielle à connaître par cœur.\nAvant de continuer, vérifie que tu sais relier chaque élément à ce qui lui correspond, de tête.",
          "exercise": {
            "id": "terminale_c_physique_l05_oscillations_p02_relier",
            "type": "match",
            "prompt": "Pendule élastique horizontal (ressort de raideur k, solide de masse m) : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "Tension du ressort",
                "right": "T = −k·x"
              },
              {
                "left": "Équation différentielle",
                "right": "ẍ + (k/m)·x = 0"
              },
              {
                "left": "Poids et réaction du support",
                "right": "Se compensent"
              },
              {
                "left": "Hypothèse indispensable",
                "right": "Frottements négligés"
              }
            ],
            "explanation": "Le poids et la réaction se compensent ; seule la tension T = −k·x agit selon l'axe. Le TCI donne m·ẍ = −k·x, soit ẍ + (k/m)·x = 0, à condition de négliger les frottements."
          }
        }
      ],
      "exercises": [
        {
          "id": "terminale_c_physique_l05_oscillations_p02_q1",
          "type": "mcq",
          "prompt": "Dans un pendule élastique horizontal, l'abscisse x du solide est comptée à partir :",
          "options": [
            "De l'extrémité fixe du ressort",
            "De la position d'équilibre du centre d'inertie",
            "De l'extrémité libre au repos allongé",
            "Du bord du support horizontal"
          ],
          "correctAnswerIndex": 1,
          "explanation": "L'origine O est la position du centre d'inertie G à l'équilibre : x est l'élongation comptée depuis cette position."
        },
        {
          "id": "terminale_c_physique_l05_oscillations_p02_q2",
          "type": "mcq",
          "prompt": "Les forces extérieures exercées sur le solide d'un pendule élastique horizontal sont :",
          "options": [
            "Le poids seul",
            "La tension du ressort seule",
            "Le poids, la réaction du support et la tension du ressort",
            "Le poids et les frottements uniquement"
          ],
          "correctAnswerIndex": 2,
          "explanation": "Le solide est soumis à trois forces : son poids, la réaction du support (sans frottement) et la tension du ressort."
        },
        {
          "id": "terminale_c_physique_l05_oscillations_p02_q3",
          "type": "mcq",
          "prompt": "La tension d'un ressort d'élongation x s'écrit T = −k·x : le signe moins signifie que la force :",
          "options": [
            "Est toujours négative",
            "Diminue avec le temps",
            "S'annule à l'équilibre seulement après un moment",
            "Est toujours dirigée vers la position d'équilibre (force de rappel)"
          ],
          "correctAnswerIndex": 3,
          "explanation": "Le signe moins traduit une force de rappel : si x > 0, la force est vers les x négatifs, et inversement ; elle ramène toujours vers l'équilibre."
        },
        {
          "id": "terminale_c_physique_l05_oscillations_p02_q4",
          "type": "mcq",
          "prompt": "L'équation différentielle du pendule élastique horizontal non amorti est :",
          "options": [
            "ẍ + (k/m)·x = 0",
            "ẍ + (m/k)·x = 0",
            "ẍ = k·x/m avec le signe plus",
            "ẋ + (k/m)·x = 0"
          ],
          "correctAnswerIndex": 0,
          "explanation": "m·ẍ + k·x = 0 donne, en divisant par m, ẍ + (k/m)·x = 0 : le signe moins de la force de rappel conduit au signe plus devant (k/m)·x."
        },
        {
          "id": "terminale_c_physique_l05_oscillations_p02_q5",
          "type": "mcq",
          "prompt": "L'équation différentielle ẍ + (k/m)·x = 0 n'est valable que si :",
          "options": [
            "Le ressort est vertical",
            "Les frottements sont négligés (oscillateur non amorti)",
            "La masse est négligeable",
            "L'amplitude est très grande"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Cette équation décrit les oscillations libres non amorties : elle suppose les frottements négligés."
        },
        {
          "id": "terminale_c_physique_l05_oscillations_p02_q6",
          "type": "mcq",
          "prompt": "Pour établir l'équation différentielle, on projette le théorème du centre d'inertie sur :",
          "options": [
            "La verticale",
            "Un axe tournant",
            "L'axe horizontal du mouvement, où ne subsiste que la tension du ressort",
            "L'axe du ressort uniquement s'il est vertical"
          ],
          "correctAnswerIndex": 2,
          "explanation": "Poids et réaction se compensent : la projection sur (x'x) donne directement −k·x = m·ẍ."
        },
        {
          "id": "terminale_c_physique_l05_oscillations_p02_relier",
          "type": "match",
          "prompt": "Pendule élastique horizontal (ressort de raideur k, solide de masse m) : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "Tension du ressort",
              "right": "T = −k·x"
            },
            {
              "left": "Équation différentielle",
              "right": "ẍ + (k/m)·x = 0"
            },
            {
              "left": "Poids et réaction du support",
              "right": "Se compensent"
            },
            {
              "left": "Hypothèse indispensable",
              "right": "Frottements négligés"
            }
          ],
          "explanation": "Le poids et la réaction se compensent ; seule la tension T = −k·x agit selon l'axe. Le TCI donne m·ẍ = −k·x, soit ẍ + (k/m)·x = 0, à condition de négliger les frottements."
        }
      ]
    },
    {
      "id": "terminale_c_physique_l05_oscillations_p03",
      "order": 3,
      "title": "La solution sinusoïdale et ses caractéristiques",
      "summary": "x(t) = Xm·cos(ω₀t + φ) avec ω₀ = √(k/m), T₀ = 2π√(m/k) et N₀ = 1/T₀.",
      "conceptExplanation": "La solution de l'équation différentielle est sinusoïdale : x(t) = Xm·cos(ω₀t + φ), où Xm est l'élongation maximale (l'amplitude, en mètres) et φ la phase à l'origine des dates (en radians).\nLa pulsation propre de l'oscillateur est ω₀ = √(k/m), en rad/s.\nLa période propre vaut T₀ = 2π/ω₀ = 2π√(m/k), en secondes, et la fréquence propre N₀ = 1/T₀, en hertz.\nAmplitude et phase initiale se déterminent à partir des conditions initiales (position et vitesse à t = 0), ou par identification avec une équation horaire donnée.",
      "keyRule": "ω₀ = √(k/m) : ressort plus raide ⇒ oscillations plus rapides ; masse plus lourde ⇒ oscillations plus lentes.",
      "formulas": [
        {
          "name": "Équation horaire",
          "formula": "x(t) = X_m \\cos(\\omega_0 t + \\varphi)",
          "note": "Xm amplitude (m), φ phase à l'origine (rad)."
        },
        {
          "name": "Pulsation et période propres",
          "formula": "\\omega_0 = \\sqrt{\\frac{k}{m}} \\quad ; \\quad T_0 = 2\\pi\\sqrt{\\frac{m}{k}}",
          "note": "T₀ ne dépend que de m et k, pas de l'amplitude."
        }
      ],
      "workedExample": {
        "title": "Identifier les caractéristiques d'une équation horaire",
        "statement": "L'équation horaire d'un mobile est x = 2 × 10⁻²·cos(40πt − π/6) en unités SI. Précise l'amplitude, la période, la fréquence et la phase initiale.",
        "methodSteps": [
          "Par identification avec Xm·cos(ω₀t + φ) : Xm = 2 × 10⁻² m et ω₀ = 40π rad/s.",
          "T₀ = 2π/ω₀ = 0,05 s, puis N₀ = 1/T₀ = 20 Hz.",
          "La phase initiale est φ = −π/6 rad."
        ],
        "conclusion": "Par identification avec x = Xm·cos(ω₀t + φ) : Xm = 2 × 10⁻² m = 2 cm ; ω₀ = 40π rad/s, donc T₀ = 2π/ω₀ = 0,05 s et N₀ = 1/T₀ = 20 Hz ; φ = −π/6 rad."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "propriete",
          "stepTitle": "La pulsation propre ω₀ = √(k/m)",
          "stepTheme": "La pulsation propre ω₀ = √(k/m)",
          "stepBadge": "La pulsation propre ω₀ = √(k/m)",
          "paragraphText": "En comparant ẍ + (k/m)·x = 0 à la forme ẍ + ω₀²·x = 0, on obtient ω₀² = k/m.\nLa pulsation propre ne dépend que des caractéristiques de l'oscillateur : la raideur k et la masse m.",
          "exercise": {
            "id": "terminale_c_physique_l05_oscillations_p03_q1",
            "type": "mcq",
            "prompt": "La pulsation propre d'un pendule élastique vaut :",
            "options": [
              "$\\omega_0 = \\sqrt{k/m}$",
              "$\\omega_0 = \\sqrt{m/k}$",
              "$\\omega_0 = k/m$",
              "$\\omega_0 = 2\\pi k/m$"
            ],
            "correctAnswerIndex": 0,
            "explanation": "En identifiant ẍ + (k/m)·x = 0 à ẍ + ω₀²·x = 0, on trouve ω₀² = k/m, donc ω₀ = √(k/m)."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "propriete",
          "stepTitle": "La période propre T₀ = 2π√(m/k)",
          "stepTheme": "La période propre T₀ = 2π√(m/k)",
          "stepBadge": "La période propre T₀ = 2π√(m/k)",
          "paragraphText": "De T₀ = 2π/ω₀, on tire T₀ = 2π√(m/k).\nLa période augmente avec la masse et diminue quand le ressort est plus raide ; elle ne dépend pas de l'amplitude des oscillations.",
          "exercise": {
            "id": "terminale_c_physique_l05_oscillations_p03_q2",
            "type": "mcq",
            "prompt": "Si on remplace le solide par un solide de masse 4 fois plus grande (même ressort), la période propre devient :",
            "options": [
              "4 fois plus grande",
              "2 fois plus grande",
              "Inchangée",
              "2 fois plus petite"
            ],
            "correctAnswerIndex": 1,
            "explanation": "T₀ varie en √m : multiplier m par 4 multiplie T₀ par 2."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "definition",
          "stepTitle": "L'amplitude Xm et la phase φ",
          "stepTheme": "L'amplitude Xm et la phase φ",
          "stepBadge": "L'amplitude Xm et la phase φ",
          "paragraphText": "Dans x(t) = Xm·cos(ω₀t + φ), Xm est l'élongation maximale, toujours positive et exprimée en mètres.\nφ est la phase du mouvement à l'origine des dates, en radians ; la quantité (ω₀t + φ) est la phase à la date t.",
          "exercise": {
            "id": "terminale_c_physique_l05_oscillations_p03_q3",
            "type": "mcq",
            "prompt": "Dans l'équation x(t) = Xm·cos(ω₀t + φ), la grandeur φ représente :",
            "options": [
              "L'amplitude",
              "La période",
              "La phase du mouvement à l'origine des dates",
              "La fréquence"
            ],
            "correctAnswerIndex": 2,
            "explanation": "φ est la phase à l'origine des dates (t = 0) ; Xm est l'amplitude et (ω₀t + φ) la phase à la date t."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "exemple",
          "stepTitle": "Lire les caractéristiques d'une équation horaire",
          "stepTheme": "Lire les caractéristiques d'une équation horaire",
          "stepBadge": "Lire les caractéristiques d'une équation horaire",
          "paragraphText": "Pour x = 2 × 10⁻²·cos(40πt − π/6), l'identification donne une amplitude de 2 cm et une pulsation de 40π rad/s.\nOn en déduit T₀ = 0,05 s, N₀ = 20 Hz et φ = −π/6 rad.",
          "exercise": {
            "id": "terminale_c_physique_l05_oscillations_p03_q4",
            "type": "mcq",
            "prompt": "Pour x = 2 × 10⁻²·cos(40πt − π/6), l'amplitude et la fréquence propre valent :",
            "options": [
              "Xm = 40π m et N₀ = 0,05 Hz",
              "Xm = 2 m et N₀ = 20 Hz",
              "Xm = π/6 m et N₀ = 40 Hz",
              "Xm = 2 × 10⁻² m et N₀ = 20 Hz"
            ],
            "correctAnswerIndex": 3,
            "explanation": "Xm est le coefficient devant le cosinus : 2 × 10⁻² m ; ω₀ = 40π rad/s donne N₀ = ω₀/(2π) = 20 Hz."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "methode",
          "stepTitle": "Déterminer φ par les conditions initiales",
          "stepTheme": "Déterminer φ par les conditions initiales",
          "stepBadge": "Déterminer φ par les conditions initiales",
          "paragraphText": "À t = 0 : x₀ = Xm·cos φ et v₀ = −ω₀·Xm·sin φ.\nLe rapport des deux donne tan φ, et le signe de cos φ (celui de x₀) permet de choisir la bonne valeur de φ.",
          "exercise": {
            "id": "terminale_c_physique_l05_oscillations_p03_q5",
            "type": "mcq",
            "prompt": "L'amplitude et la phase initiale d'un oscillateur se déterminent à partir :",
            "options": [
              "Des conditions initiales : position x₀ et vitesse v₀ à t = 0",
              "De la seule raideur k",
              "De la période uniquement",
              "Du schéma du dispositif"
            ],
            "correctAnswerIndex": 0,
            "explanation": "À t = 0, x₀ = Xm·cos φ et v₀ = −ω₀·Xm·sin φ : ces deux conditions initiales donnent Xm et φ."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "propriete",
          "stepTitle": "Un exemple complet : ω₀ = 10 rad/s",
          "stepTheme": "Un exemple complet : ω₀ = 10 rad/s",
          "stepBadge": "Un exemple complet : ω₀ = 10 rad/s",
          "paragraphText": "Exemple : avec k = 10 N/m et m = 0,1 kg, la pulsation propre vaut ω₀ = √(k/m) = 10 rad/s.\nAvec x₀ = 2 cm et v₀ = −0,2 m/s à t = 0, on obtient φ = π/4 rad et Xm = 2,82 cm, d'où x(t) = 2,82 × 10⁻²·cos(10t + π/4).",
          "exercise": {
            "id": "terminale_c_physique_l05_oscillations_p03_q6",
            "type": "mcq",
            "prompt": "Un pendule élastique (k = 10 N/m, m = 0,1 kg) est, à t = 0, en x₀ = 2 cm avec la vitesse v₀ = −0,2 m/s. Sa pulsation propre et son équation horaire sont :",
            "options": [
              "ω₀ = 1 rad/s ; x(t) = 2 × 10⁻²·cos(t)",
              "ω₀ = 10 rad/s ; x(t) = 2,82 × 10⁻²·cos(10t + π/4)",
              "ω₀ = 100 rad/s ; x(t) = 2,82·cos(100t)",
              "ω₀ = 10 rad/s ; x(t) = 2,82 × 10⁻²·sin(10t)"
            ],
            "correctAnswerIndex": 1,
            "explanation": "ω₀ = √(10/0,1) = 10 rad/s ; Xm = 2,82 cm et φ = π/4 viennent des conditions initiales x₀ = 2 cm, v₀ = −0,2 m/s."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier les caractéristiques de la solution",
          "stepTheme": "Retenir : relier les caractéristiques de la solution",
          "stepBadge": "Retenir : relier les caractéristiques de la solution",
          "paragraphText": "La solution de l'équation différentielle est une sinusoïde dont chaque terme a un sens.\nAvant de continuer, vérifie que tu sais relier chaque élément à ce qui lui correspond, de tête.",
          "exercise": {
            "id": "terminale_c_physique_l05_oscillations_p03_relier",
            "type": "match",
            "prompt": "Oscillateur de raideur k et de masse m, x(t) = Xm·cos(ω₀t + φ) : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "Pulsation propre ω₀",
                "right": "√(k/m)"
              },
              {
                "left": "Période propre T₀",
                "right": "2π√(m/k)"
              },
              {
                "left": "Xm",
                "right": "Amplitude (élongation maximale)"
              },
              {
                "left": "φ",
                "right": "Phase à l'origine des dates"
              }
            ],
            "explanation": "ω₀ = √(k/m) et T₀ = 2π√(m/k) ne dépendent que de k et m. Xm est l'élongation maximale (positive) ; φ, la phase à t = 0, se détermine par les conditions initiales."
          }
        }
      ],
      "exercises": [
        {
          "id": "terminale_c_physique_l05_oscillations_p03_q1",
          "type": "mcq",
          "prompt": "La pulsation propre d'un pendule élastique vaut :",
          "options": [
            "$\\omega_0 = \\sqrt{k/m}$",
            "$\\omega_0 = \\sqrt{m/k}$",
            "$\\omega_0 = k/m$",
            "$\\omega_0 = 2\\pi k/m$"
          ],
          "correctAnswerIndex": 0,
          "explanation": "En identifiant ẍ + (k/m)·x = 0 à ẍ + ω₀²·x = 0, on trouve ω₀² = k/m, donc ω₀ = √(k/m)."
        },
        {
          "id": "terminale_c_physique_l05_oscillations_p03_q2",
          "type": "mcq",
          "prompt": "Si on remplace le solide par un solide de masse 4 fois plus grande (même ressort), la période propre devient :",
          "options": [
            "4 fois plus grande",
            "2 fois plus grande",
            "Inchangée",
            "2 fois plus petite"
          ],
          "correctAnswerIndex": 1,
          "explanation": "T₀ varie en √m : multiplier m par 4 multiplie T₀ par 2."
        },
        {
          "id": "terminale_c_physique_l05_oscillations_p03_q3",
          "type": "mcq",
          "prompt": "Dans l'équation x(t) = Xm·cos(ω₀t + φ), la grandeur φ représente :",
          "options": [
            "L'amplitude",
            "La période",
            "La phase du mouvement à l'origine des dates",
            "La fréquence"
          ],
          "correctAnswerIndex": 2,
          "explanation": "φ est la phase à l'origine des dates (t = 0) ; Xm est l'amplitude et (ω₀t + φ) la phase à la date t."
        },
        {
          "id": "terminale_c_physique_l05_oscillations_p03_q4",
          "type": "mcq",
          "prompt": "Pour x = 2 × 10⁻²·cos(40πt − π/6), l'amplitude et la fréquence propre valent :",
          "options": [
            "Xm = 40π m et N₀ = 0,05 Hz",
            "Xm = 2 m et N₀ = 20 Hz",
            "Xm = π/6 m et N₀ = 40 Hz",
            "Xm = 2 × 10⁻² m et N₀ = 20 Hz"
          ],
          "correctAnswerIndex": 3,
          "explanation": "Xm est le coefficient devant le cosinus : 2 × 10⁻² m ; ω₀ = 40π rad/s donne N₀ = ω₀/(2π) = 20 Hz."
        },
        {
          "id": "terminale_c_physique_l05_oscillations_p03_q5",
          "type": "mcq",
          "prompt": "L'amplitude et la phase initiale d'un oscillateur se déterminent à partir :",
          "options": [
            "Des conditions initiales : position x₀ et vitesse v₀ à t = 0",
            "De la seule raideur k",
            "De la période uniquement",
            "Du schéma du dispositif"
          ],
          "correctAnswerIndex": 0,
          "explanation": "À t = 0, x₀ = Xm·cos φ et v₀ = −ω₀·Xm·sin φ : ces deux conditions initiales donnent Xm et φ."
        },
        {
          "id": "terminale_c_physique_l05_oscillations_p03_q6",
          "type": "mcq",
          "prompt": "Un pendule élastique (k = 10 N/m, m = 0,1 kg) est, à t = 0, en x₀ = 2 cm avec la vitesse v₀ = −0,2 m/s. Sa pulsation propre et son équation horaire sont :",
          "options": [
            "ω₀ = 1 rad/s ; x(t) = 2 × 10⁻²·cos(t)",
            "ω₀ = 10 rad/s ; x(t) = 2,82 × 10⁻²·cos(10t + π/4)",
            "ω₀ = 100 rad/s ; x(t) = 2,82·cos(100t)",
            "ω₀ = 10 rad/s ; x(t) = 2,82 × 10⁻²·sin(10t)"
          ],
          "correctAnswerIndex": 1,
          "explanation": "ω₀ = √(10/0,1) = 10 rad/s ; Xm = 2,82 cm et φ = π/4 viennent des conditions initiales x₀ = 2 cm, v₀ = −0,2 m/s."
        },
        {
          "id": "terminale_c_physique_l05_oscillations_p03_relier",
          "type": "match",
          "prompt": "Oscillateur de raideur k et de masse m, x(t) = Xm·cos(ω₀t + φ) : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "Pulsation propre ω₀",
              "right": "√(k/m)"
            },
            {
              "left": "Période propre T₀",
              "right": "2π√(m/k)"
            },
            {
              "left": "Xm",
              "right": "Amplitude (élongation maximale)"
            },
            {
              "left": "φ",
              "right": "Phase à l'origine des dates"
            }
          ],
          "explanation": "ω₀ = √(k/m) et T₀ = 2π√(m/k) ne dépendent que de k et m. Xm est l'élongation maximale (positive) ; φ, la phase à t = 0, se détermine par les conditions initiales."
        }
      ]
    },
    {
      "id": "terminale_c_physique_l05_oscillations_p04",
      "order": 4,
      "title": "La vitesse de l'oscillateur",
      "summary": "v(t) = −ω₀·Xm·sin(ω₀t + φ) : la vitesse est maximale au passage par l'équilibre et nulle aux élongations extrêmes.",
      "conceptExplanation": "La vitesse s'obtient en dérivant l'équation horaire : v(t) = ẋ = −ω₀·Xm·sin(ω₀t + φ).\nSon amplitude (vitesse maximale) est Vm = ω₀·Xm, atteinte au passage par la position d'équilibre, où sin vaut ±1.\nAux positions extrêmes x = ±Xm, le cosinus vaut ±1 et le sinus 0 : la vitesse s'annule, le solide rebrousse chemin.\nSi l'on trace x(t) et v(t) sur deux périodes pour φ = 0, on voit que quand x est maximale, v est nulle ; quand x passe par zéro, |v| est maximale.",
      "keyRule": "v est en quadrature avec x : |v| maximal à l'équilibre, v = 0 aux extrémités ±Xm.",
      "formulas": [
        {
          "name": "Vitesse de l'oscillateur",
          "formula": "v(t) = -\\omega_0 X_m \\sin(\\omega_0 t + \\varphi)",
          "note": "Dérivée de l'équation horaire."
        },
        {
          "name": "Vitesse maximale",
          "formula": "V_m = \\omega_0 X_m",
          "note": "Atteinte au passage par la position d'équilibre."
        }
      ],
      "workedExample": {
        "title": "Une voiturette lâchée depuis x₀ = −15 cm",
        "statement": "Une voiturette de masse m = 250 g, accrochée à un ressort de raideur k = 100 N/m, est déplacée jusqu'à x₀ = −15 cm puis libérée sans vitesse initiale à t = 0. Détermine x(t) et v(t).",
        "methodSteps": [
          "Pulsation propre : ω₀ = √(k/m) = 20 rad/s.",
          "Conditions initiales : Xm = 0,15 m et, le cosinus devant être négatif, φ = π rad.",
          "D'où x(t) = 0,15·cos(20t + π) et v(t) = −3·sin(20t + π)."
        ],
        "conclusion": "ω₀ = √(k/m) = √(100/0,25) = 20 rad/s. v₀ = 0 donne sin φ = 0 et x₀ < 0 donne cos φ = −1 : φ = π rad et Xm = 0,15 m. Donc x(t) = 0,15·cos(20t + π) et v(t) = −3·sin(20t + π) (en unités SI)."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "propriete",
          "stepTitle": "L'expression de la vitesse",
          "stepTheme": "L'expression de la vitesse",
          "stepBadge": "L'expression de la vitesse",
          "paragraphText": "La dérivation de x(t) = Xm·cos(ω₀t + φ) donne v(t) = −ω₀·Xm·sin(ω₀t + φ).\nLa vitesse oscille donc avec la même pulsation ω₀, mais en sinus : elle est déphasée par rapport à l'élongation.",
          "exercise": {
            "id": "terminale_c_physique_l05_oscillations_p04_q1",
            "type": "mcq",
            "prompt": "Si x(t) = Xm·cos(ω₀t + φ), la vitesse du solide vaut :",
            "options": [
              "v = −ω₀·Xm·sin(ω₀t + φ)",
              "v = Xm·cos(ω₀t + φ)",
              "v = ω₀·Xm·cos(ω₀t + φ)",
              "v = −Xm·sin(ω₀t + φ)"
            ],
            "correctAnswerIndex": 0,
            "explanation": "On dérive x(t) = Xm·cos(ω₀t + φ) : la dérivée de cos est −sin, et le facteur ω₀ apparaît par dérivation de la phase."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "propriete",
          "stepTitle": "La vitesse maximale : Vm = ω₀·Xm",
          "stepTheme": "La vitesse maximale : Vm = ω₀·Xm",
          "stepBadge": "La vitesse maximale : Vm = ω₀·Xm",
          "paragraphText": "L'amplitude de la vitesse est Vm = ω₀·Xm.\nElle est atteinte à chaque passage par la position d'équilibre, là où l'élongation est nulle.",
          "exercise": {
            "id": "terminale_c_physique_l05_oscillations_p04_q2",
            "type": "mcq",
            "prompt": "La vitesse d'un oscillateur est maximale lorsque le solide :",
            "options": [
              "Est à l'élongation maximale +Xm",
              "Passe par la position d'équilibre",
              "Est à l'élongation minimale −Xm",
              "S'arrête de bouger"
            ],
            "correctAnswerIndex": 1,
            "explanation": "À l'équilibre, sin(ω₀t + φ) = ±1 : |v| = Vm = ω₀·Xm ; aux extrémités, v = 0."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "piege",
          "stepTitle": "Aux extrémités, la vitesse s'annule mais pas l'accélération",
          "stepTheme": "Aux extrémités, la vitesse s'annule mais pas l'accélération",
          "stepBadge": "Aux extrémités, la vitesse s'annule mais pas l'accélération",
          "paragraphText": "Piège : aux positions x = ±Xm, le solide s'arrête un instant (v = 0) avant de repartir.\nMais la force de rappel y est maximale : l'accélération y vaut ∓(k/m)·Xm, elle n'est donc pas nulle.",
          "exercise": {
            "id": "terminale_c_physique_l05_oscillations_p04_q3",
            "type": "mcq",
            "prompt": "Aux élongations extrêmes x = ±Xm, on a :",
            "options": [
              "v = 0 et a = 0",
              "v = Vm et a = 0",
              "v = 0 et l'accélération est maximale en valeur absolue",
              "v = Vm et a maximale"
            ],
            "correctAnswerIndex": 2,
            "explanation": "a = −(k/m)·x est proportionnelle à x : maximale aux extrémités où v s'annule."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "exemple",
          "stepTitle": "Lâché sans vitesse d'une élongation négative : une phase de π rad",
          "stepTheme": "Lâché sans vitesse d'une élongation négative : une phase de π rad",
          "stepBadge": "Lâché sans vitesse d'une élongation négative : une phase de π rad",
          "paragraphText": "Exemple : une voiturette (m = 250 g, k = 100 N/m) est lâchée sans vitesse depuis x₀ = −0,15 m ; cela impose sin φ = 0 et cos φ < 0.\nOn retient donc φ = π rad (et non 0), avec Xm = 0,15 m et ω₀ = 20 rad/s.",
          "exercise": {
            "id": "terminale_c_physique_l05_oscillations_p04_q4",
            "type": "mcq",
            "prompt": "Pour un oscillateur lâché sans vitesse depuis une élongation négative, la phase initiale vaut :",
            "options": [
              "φ = 0 rad",
              "φ = π/2 rad",
              "φ = −π/2 rad",
              "φ = π rad"
            ],
            "correctAnswerIndex": 3,
            "explanation": "v₀ = 0 donne sin φ = 0 ; x₀ < 0 impose cos φ = −1, donc φ = π."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "exemple",
          "stepTitle": "Un départ à l'équilibre avec vitesse",
          "stepTheme": "Un départ à l'équilibre avec vitesse",
          "stepBadge": "Un départ à l'équilibre avec vitesse",
          "paragraphText": "Exemple : un solide passe en x₀ = 0 à t = 0, en se déplaçant dans le sens négatif à 0,5 m/s (v₀ = −0,5 m/s), avec ω₀ = 7,85 rad/s.\nOn obtient φ = +π/2 rad, Xm = 0,064 m et T₀ = 0,8 s, d'où x(t) = 6,4 × 10⁻²·cos(7,85t + π/2).",
          "exercise": {
            "id": "terminale_c_physique_l05_oscillations_p04_q5",
            "type": "mcq",
            "prompt": "Un oscillateur de pulsation propre ω₀ = 7,85 rad/s passe par sa position d'équilibre (x₀ = 0) à t = 0 avec une vitesse de valeur 0,5 m/s. L'amplitude de ses oscillations vaut :",
            "options": [
              "Xm = 0,064 m",
              "Xm = 0,5 m",
              "Xm = 7,85 m",
              "Xm = 0,8 m"
            ],
            "correctAnswerIndex": 0,
            "explanation": "En x₀ = 0, la vitesse est maximale : |v₀| = ω₀·Xm, donc Xm = 0,5/7,85 ≈ 0,064 m ; 0,8 s est la période propre T₀."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "propriete",
          "stepTitle": "L'accélération est proportionnelle à −x",
          "stepTheme": "L'accélération est proportionnelle à −x",
          "stepBadge": "L'accélération est proportionnelle à −x",
          "paragraphText": "L'équation différentielle s'écrit a = ẍ = −(k/m)·x = −ω₀²·x.\nL'accélération est donc toujours opposée à l'élongation : c'est la signature d'un mouvement oscillatoire harmonique.",
          "exercise": {
            "id": "terminale_c_physique_l05_oscillations_p04_q6",
            "type": "mcq",
            "prompt": "Pour l'oscillateur harmonique, l'accélération vérifie :",
            "options": [
              "a = ω₀²·x",
              "a = −ω₀²·x",
              "a = −ω₀·x",
              "a = x/ω₀²"
            ],
            "correctAnswerIndex": 1,
            "explanation": "C'est l'équation différentielle ẍ + ω₀²x = 0 réécrite : a est opposée et proportionnelle à x."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier vitesse et position",
          "stepTheme": "Retenir : relier vitesse et position",
          "stepBadge": "Retenir : relier vitesse et position",
          "paragraphText": "Vitesse et position de l'oscillateur ne sont jamais maximales en même temps.\nAvant de continuer, vérifie que tu sais ce qui se passe à chaque endroit, de tête.",
          "exercise": {
            "id": "terminale_c_physique_l05_oscillations_p04_relier",
            "type": "match",
            "prompt": "Oscillateur x(t) = Xm·cos(ω₀t + φ) : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "v(t)",
                "right": "−ω₀·Xm·sin(ω₀t + φ)"
              },
              {
                "left": "Vitesse maximale Vm",
                "right": "ω₀·Xm, au passage à l'équilibre"
              },
              {
                "left": "Aux extrémités x = ±Xm",
                "right": "v = 0"
              },
              {
                "left": "Accélération",
                "right": "a = −ω₀²·x"
              }
            ],
            "explanation": "En dérivant x(t), on obtient v(t) = −ω₀·Xm·sin(ω₀t + φ) : sa valeur maximale ω₀·Xm est atteinte à l'équilibre, et v = 0 aux extrémités. L'équation différentielle donne a = −ω₀²·x : l'accélération est opposée à l'élongation."
          }
        }
      ],
      "exercises": [
        {
          "id": "terminale_c_physique_l05_oscillations_p04_q1",
          "type": "mcq",
          "prompt": "Si x(t) = Xm·cos(ω₀t + φ), la vitesse du solide vaut :",
          "options": [
            "v = −ω₀·Xm·sin(ω₀t + φ)",
            "v = Xm·cos(ω₀t + φ)",
            "v = ω₀·Xm·cos(ω₀t + φ)",
            "v = −Xm·sin(ω₀t + φ)"
          ],
          "correctAnswerIndex": 0,
          "explanation": "On dérive x(t) = Xm·cos(ω₀t + φ) : la dérivée de cos est −sin, et le facteur ω₀ apparaît par dérivation de la phase."
        },
        {
          "id": "terminale_c_physique_l05_oscillations_p04_q2",
          "type": "mcq",
          "prompt": "La vitesse d'un oscillateur est maximale lorsque le solide :",
          "options": [
            "Est à l'élongation maximale +Xm",
            "Passe par la position d'équilibre",
            "Est à l'élongation minimale −Xm",
            "S'arrête de bouger"
          ],
          "correctAnswerIndex": 1,
          "explanation": "À l'équilibre, sin(ω₀t + φ) = ±1 : |v| = Vm = ω₀·Xm ; aux extrémités, v = 0."
        },
        {
          "id": "terminale_c_physique_l05_oscillations_p04_q3",
          "type": "mcq",
          "prompt": "Aux élongations extrêmes x = ±Xm, on a :",
          "options": [
            "v = 0 et a = 0",
            "v = Vm et a = 0",
            "v = 0 et l'accélération est maximale en valeur absolue",
            "v = Vm et a maximale"
          ],
          "correctAnswerIndex": 2,
          "explanation": "a = −(k/m)·x est proportionnelle à x : maximale aux extrémités où v s'annule."
        },
        {
          "id": "terminale_c_physique_l05_oscillations_p04_q4",
          "type": "mcq",
          "prompt": "Pour un oscillateur lâché sans vitesse depuis une élongation négative, la phase initiale vaut :",
          "options": [
            "φ = 0 rad",
            "φ = π/2 rad",
            "φ = −π/2 rad",
            "φ = π rad"
          ],
          "correctAnswerIndex": 3,
          "explanation": "v₀ = 0 donne sin φ = 0 ; x₀ < 0 impose cos φ = −1, donc φ = π."
        },
        {
          "id": "terminale_c_physique_l05_oscillations_p04_q5",
          "type": "mcq",
          "prompt": "Un oscillateur de pulsation propre ω₀ = 7,85 rad/s passe par sa position d'équilibre (x₀ = 0) à t = 0 avec une vitesse de valeur 0,5 m/s. L'amplitude de ses oscillations vaut :",
          "options": [
            "Xm = 0,064 m",
            "Xm = 0,5 m",
            "Xm = 7,85 m",
            "Xm = 0,8 m"
          ],
          "correctAnswerIndex": 0,
          "explanation": "En x₀ = 0, la vitesse est maximale : |v₀| = ω₀·Xm, donc Xm = 0,5/7,85 ≈ 0,064 m ; 0,8 s est la période propre T₀."
        },
        {
          "id": "terminale_c_physique_l05_oscillations_p04_q6",
          "type": "mcq",
          "prompt": "Pour l'oscillateur harmonique, l'accélération vérifie :",
          "options": [
            "a = ω₀²·x",
            "a = −ω₀²·x",
            "a = −ω₀·x",
            "a = x/ω₀²"
          ],
          "correctAnswerIndex": 1,
          "explanation": "C'est l'équation différentielle ẍ + ω₀²x = 0 réécrite : a est opposée et proportionnelle à x."
        },
        {
          "id": "terminale_c_physique_l05_oscillations_p04_relier",
          "type": "match",
          "prompt": "Oscillateur x(t) = Xm·cos(ω₀t + φ) : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "v(t)",
              "right": "−ω₀·Xm·sin(ω₀t + φ)"
            },
            {
              "left": "Vitesse maximale Vm",
              "right": "ω₀·Xm, au passage à l'équilibre"
            },
            {
              "left": "Aux extrémités x = ±Xm",
              "right": "v = 0"
            },
            {
              "left": "Accélération",
              "right": "a = −ω₀²·x"
            }
          ],
          "explanation": "En dérivant x(t), on obtient v(t) = −ω₀·Xm·sin(ω₀t + φ) : sa valeur maximale ω₀·Xm est atteinte à l'équilibre, et v = 0 aux extrémités. L'équation différentielle donne a = −ω₀²·x : l'accélération est opposée à l'élongation."
        }
      ]
    },
    {
      "id": "terminale_c_physique_l05_oscillations_p05",
      "order": 5,
      "title": "Étude énergétique : la conservation de l'énergie mécanique",
      "summary": "Em = ½k·Xm² = constante pour l'oscillateur non amorti : l'énergie passe sans cesse de la forme potentielle élastique à la forme cinétique.",
      "conceptExplanation": "L'énergie potentielle élastique du pendule vaut Epe = ½·k·x².\nL'énergie cinétique du solide vaut Ec = ½·m·v² ; avec ω₀² = k/m, on peut les écrire Epe = ½·k·Xm²·cos²(ω₀t + φ) et Ec = ½·k·Xm²·sin²(ω₀t + φ).\nLeur somme, l'énergie mécanique, est donc constante : Em = ½·k·Xm² = ½·m·Vm².\nCette conservation permet de calculer une vitesse en un point sans passer par l'équation horaire : par exemple, pour k = 10 N/m et m = 0,1 kg, Em = 4 × 10⁻³ J donne la vitesse au passage par l'équilibre, 0,28 m/s, et les positions d'arrêt, ±0,028 m.",
      "keyRule": "Non amorti : Em = ½k·Xm² = ½m·Vm² = constante — tout le calcul d'une vitesse peut passer par l'énergie.",
      "formulas": [
        {
          "name": "Énergie potentielle élastique",
          "formula": "E_{pe} = \\frac{1}{2} k x^2",
          "note": "Maximale aux élongations extrêmes, nulle à l'équilibre."
        },
        {
          "name": "Énergie mécanique de l'oscillateur",
          "formula": "E_m = \\frac{1}{2} k X_m^2 = \\frac{1}{2} m V_m^2 = \\text{constante}",
          "note": "Pour un oscillateur harmonique non amorti."
        }
      ],
      "workedExample": {
        "title": "Un pendule élastique étudié par l'énergie (k = 10 N/m, m = 0,1 kg)",
        "statement": "Un cylindre de masse m = 0,1 kg, relié à un ressort de raideur k = 10 N/m, oscille sans frottement. À t = 0, il est en x₀ = 2 cm avec la vitesse v₀ = −0,2 m/s. Calcule son énergie mécanique, sa vitesse au passage par l'équilibre et les positions où sa vitesse s'annule.",
        "methodSteps": [
          "Em = ½·m·v₀² + ½·k·x₀² = 4 × 10⁻³ J.",
          "À l'équilibre, Epe = 0 : ½·m·V² = Em donne V = 0,28 m/s.",
          "Quand la vitesse s'annule, Ec = 0 : ½·k·X² = Em donne X = ±0,028 m, soit ±2,8 cm : c'est l'amplitude."
        ],
        "conclusion": "Em = ½·m·v₀² + ½·k·x₀² = ½ × 0,1 × 0,04 + ½ × 10 × 0,02² = 4 × 10⁻³ J. À l'équilibre, ½·m·V² = Em donne V = √(2Em/m) ≈ 0,28 m/s. Vitesse nulle : ½·k·X² = Em donne X = ±√(2Em/k) ≈ ±0,028 m."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "definition",
          "stepTitle": "L'énergie potentielle élastique",
          "stepTheme": "L'énergie potentielle élastique",
          "stepBadge": "L'énergie potentielle élastique",
          "paragraphText": "• Énergie potentielle élastique : énergie emmagasinée par le ressort déformé, Epe = ½·k·x².\nElle est nulle à la position d'équilibre (référence choisie dans la leçon) et maximale aux élongations extrêmes.",
          "exercise": {
            "id": "terminale_c_physique_l05_oscillations_p05_q1",
            "type": "mcq",
            "prompt": "L'énergie potentielle élastique d'un ressort d'élongation x vaut :",
            "options": [
              "$E_{pe} = k \\times x$",
              "$E_{pe} = \\frac{1}{2} k x^2$",
              "$E_{pe} = \\frac{1}{2} m x^2$",
              "$E_{pe} = k x^2$"
            ],
            "correctAnswerIndex": 1,
            "explanation": "L'énergie potentielle élastique d'un ressort d'élongation x vaut Epe = ½·k·x²."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "propriete",
          "stepTitle": "Les échanges entre Ec et Epe",
          "stepTheme": "Les échanges entre Ec et Epe",
          "stepBadge": "Les échanges entre Ec et Epe",
          "paragraphText": "Au cours d'une oscillation, l'énergie passe continûment d'une forme à l'autre.\nÀ l'équilibre, tout est cinétique (Ec = ½·m·Vm²) ; aux extrémités, tout est potentiel élastique (Epe = ½·k·Xm²).",
          "exercise": {
            "id": "terminale_c_physique_l05_oscillations_p05_q2",
            "type": "mcq",
            "prompt": "Au passage par la position d'équilibre, l'énergie de l'oscillateur est :",
            "options": [
              "Entièrement potentielle élastique",
              "Nulle",
              "Entièrement cinétique",
              "Pour moitié gravitationnelle"
            ],
            "correctAnswerIndex": 2,
            "explanation": "En x = 0, Epe = 0 et la vitesse est maximale : toute l'énergie mécanique est sous forme cinétique."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "propriete",
          "stepTitle": "L'énergie mécanique est constante",
          "stepTheme": "L'énergie mécanique est constante",
          "stepBadge": "L'énergie mécanique est constante",
          "paragraphText": "Pour l'oscillateur harmonique non amorti, Em = Ec + Epe = ½·k·Xm² ne varie pas au cours du temps.\nOn le montre en additionnant les expressions en cos² et sin², dont la somme vaut 1.",
          "exercise": {
            "id": "terminale_c_physique_l05_oscillations_p05_q3",
            "type": "mcq",
            "prompt": "L'énergie mécanique d'un oscillateur harmonique non amorti vaut :",
            "options": [
              "Em = k·Xm",
              "Em = ½·m·Xm²",
              "Em = ½·k·Xm, sans le carré",
              "Em = ½·k·Xm², constante au cours du temps"
            ],
            "correctAnswerIndex": 3,
            "explanation": "Em = ½k·Xm²·cos² + ½k·Xm²·sin² = ½k·Xm² : elle est constante."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "exemple",
          "stepTitle": "La situation : Em = 4 × 10⁻³ J",
          "stepTheme": "La situation : Em = 4 × 10⁻³ J",
          "stepBadge": "La situation : Em = 4 × 10⁻³ J",
          "paragraphText": "Exemple (k = 10 N/m, m = 0,1 kg) : à t = 0, l'énergie mécanique combine les deux termes : ½·m·v₀² avec v₀ = 0,2 m/s et ½·k·x₀² avec x₀ = 2 cm.\nOn obtient Em = 2 × 10⁻³ + 2 × 10⁻³ = 4 × 10⁻³ J.",
          "exercise": {
            "id": "terminale_c_physique_l05_oscillations_p05_q4",
            "type": "mcq",
            "prompt": "Un oscillateur (m = 0,1 kg, k = 10 N/m) est, à t = 0, en x₀ = 2 cm avec une vitesse de 0,2 m/s. Son énergie mécanique vaut :",
            "options": [
              "4 × 10⁻³ J",
              "4 J",
              "2 × 10⁻³ J",
              "0,28 J"
            ],
            "correctAnswerIndex": 0,
            "explanation": "E₀ = ½·m·v₀² + ½·k·x₀² = ½ × 0,1 × 0,2² + ½ × 10 × 0,02² = 4 × 10⁻³ J ; 0,28 est la vitesse à l'équilibre, en m/s."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "exemple",
          "stepTitle": "La vitesse à l'équilibre par l'énergie",
          "stepTheme": "La vitesse à l'équilibre par l'énergie",
          "stepBadge": "La vitesse à l'équilibre par l'énergie",
          "paragraphText": "À la position d'équilibre, toute l'énergie est cinétique : ½·m·V² = Em.\nLa conservation donne V = 0,28 m/s pour l'oscillateur de la situation — sans utiliser l'équation horaire.",
          "exercise": {
            "id": "terminale_c_physique_l05_oscillations_p05_q5",
            "type": "mcq",
            "prompt": "Un oscillateur de masse m = 0,1 kg, sans frottement, a une énergie mécanique Em = 4 × 10⁻³ J. Sa vitesse au passage par la position d'équilibre vaut :",
            "options": [
              "0,20 m/s",
              "0,28 m/s",
              "2,8 m/s",
              "0,028 m/s"
            ],
            "correctAnswerIndex": 1,
            "explanation": "À l'équilibre, toute l'énergie est cinétique : V = √(2Em/m) = √(2 × 4 × 10⁻³ / 0,1) ≈ 0,28 m/s."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "methode",
          "stepTitle": "Retrouver l'amplitude par l'énergie",
          "stepTheme": "Retrouver l'amplitude par l'énergie",
          "stepBadge": "Retrouver l'amplitude par l'énergie",
          "paragraphText": "Quand la vitesse s'annule, toute l'énergie est potentielle : ½·k·X² = Em.\nLa situation donne X = ±0,028 m : on retrouve ainsi l'amplitude Xm = 2,8 cm à partir de la seule énergie.",
          "exercise": {
            "id": "terminale_c_physique_l05_oscillations_p05_q6",
            "type": "mcq",
            "prompt": "Un oscillateur (k = 10 N/m), sans frottement, a une énergie mécanique Em = 4 × 10⁻³ J. Les positions où sa vitesse s'annule sont :",
            "options": [
              "x = 0 uniquement",
              "x = ±2 cm",
              "x = ±0,028 m, c'est-à-dire les élongations extrêmes ±Xm",
              "x = ±0,28 m"
            ],
            "correctAnswerIndex": 2,
            "explanation": "Vitesse nulle : toute l'énergie est potentielle, X = ±√(2Em/k) = ±√(8 × 10⁻⁴) ≈ ±0,028 m, c'est-à-dire ±Xm."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier les énergies de l'oscillateur",
          "stepTheme": "Retenir : relier les énergies de l'oscillateur",
          "stepBadge": "Retenir : relier les énergies de l'oscillateur",
          "paragraphText": "Sans frottements, l'énergie de l'oscillateur passe d'une forme à l'autre sans se perdre.\nAvant de continuer, vérifie que tu sais relier chaque élément à ce qui lui correspond, de tête.",
          "exercise": {
            "id": "terminale_c_physique_l05_oscillations_p05_relier",
            "type": "match",
            "prompt": "Oscillateur non amorti (raideur k, masse m) : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "Epe = ½·k·x²",
                "right": "Énergie potentielle élastique"
              },
              {
                "left": "Em = ½·k·Xm²",
                "right": "Énergie mécanique, constante"
              },
              {
                "left": "À la position d'équilibre",
                "right": "Toute l'énergie est cinétique"
              },
              {
                "left": "Aux extrémités",
                "right": "Toute l'énergie est potentielle"
              }
            ],
            "explanation": "Epe = ½·k·x² est nulle à l'équilibre ; Em = Ec + Epe = ½·k·Xm² = ½·m·Vm² reste constante. À l'équilibre, l'énergie est entièrement cinétique ; aux extrémités, où v = 0, elle est entièrement potentielle."
          }
        }
      ],
      "exercises": [
        {
          "id": "terminale_c_physique_l05_oscillations_p05_q1",
          "type": "mcq",
          "prompt": "L'énergie potentielle élastique d'un ressort d'élongation x vaut :",
          "options": [
            "$E_{pe} = k \\times x$",
            "$E_{pe} = \\frac{1}{2} k x^2$",
            "$E_{pe} = \\frac{1}{2} m x^2$",
            "$E_{pe} = k x^2$"
          ],
          "correctAnswerIndex": 1,
          "explanation": "L'énergie potentielle élastique d'un ressort d'élongation x vaut Epe = ½·k·x²."
        },
        {
          "id": "terminale_c_physique_l05_oscillations_p05_q2",
          "type": "mcq",
          "prompt": "Au passage par la position d'équilibre, l'énergie de l'oscillateur est :",
          "options": [
            "Entièrement potentielle élastique",
            "Nulle",
            "Entièrement cinétique",
            "Pour moitié gravitationnelle"
          ],
          "correctAnswerIndex": 2,
          "explanation": "En x = 0, Epe = 0 et la vitesse est maximale : toute l'énergie mécanique est sous forme cinétique."
        },
        {
          "id": "terminale_c_physique_l05_oscillations_p05_q3",
          "type": "mcq",
          "prompt": "L'énergie mécanique d'un oscillateur harmonique non amorti vaut :",
          "options": [
            "Em = k·Xm",
            "Em = ½·m·Xm²",
            "Em = ½·k·Xm, sans le carré",
            "Em = ½·k·Xm², constante au cours du temps"
          ],
          "correctAnswerIndex": 3,
          "explanation": "Em = ½k·Xm²·cos² + ½k·Xm²·sin² = ½k·Xm² : elle est constante."
        },
        {
          "id": "terminale_c_physique_l05_oscillations_p05_q4",
          "type": "mcq",
          "prompt": "Un oscillateur (m = 0,1 kg, k = 10 N/m) est, à t = 0, en x₀ = 2 cm avec une vitesse de 0,2 m/s. Son énergie mécanique vaut :",
          "options": [
            "4 × 10⁻³ J",
            "4 J",
            "2 × 10⁻³ J",
            "0,28 J"
          ],
          "correctAnswerIndex": 0,
          "explanation": "E₀ = ½·m·v₀² + ½·k·x₀² = ½ × 0,1 × 0,2² + ½ × 10 × 0,02² = 4 × 10⁻³ J ; 0,28 est la vitesse à l'équilibre, en m/s."
        },
        {
          "id": "terminale_c_physique_l05_oscillations_p05_q5",
          "type": "mcq",
          "prompt": "Un oscillateur de masse m = 0,1 kg, sans frottement, a une énergie mécanique Em = 4 × 10⁻³ J. Sa vitesse au passage par la position d'équilibre vaut :",
          "options": [
            "0,20 m/s",
            "0,28 m/s",
            "2,8 m/s",
            "0,028 m/s"
          ],
          "correctAnswerIndex": 1,
          "explanation": "À l'équilibre, toute l'énergie est cinétique : V = √(2Em/m) = √(2 × 4 × 10⁻³ / 0,1) ≈ 0,28 m/s."
        },
        {
          "id": "terminale_c_physique_l05_oscillations_p05_q6",
          "type": "mcq",
          "prompt": "Un oscillateur (k = 10 N/m), sans frottement, a une énergie mécanique Em = 4 × 10⁻³ J. Les positions où sa vitesse s'annule sont :",
          "options": [
            "x = 0 uniquement",
            "x = ±2 cm",
            "x = ±0,028 m, c'est-à-dire les élongations extrêmes ±Xm",
            "x = ±0,28 m"
          ],
          "correctAnswerIndex": 2,
          "explanation": "Vitesse nulle : toute l'énergie est potentielle, X = ±√(2Em/k) = ±√(8 × 10⁻⁴) ≈ ±0,028 m, c'est-à-dire ±Xm."
        },
        {
          "id": "terminale_c_physique_l05_oscillations_p05_relier",
          "type": "match",
          "prompt": "Oscillateur non amorti (raideur k, masse m) : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "Epe = ½·k·x²",
              "right": "Énergie potentielle élastique"
            },
            {
              "left": "Em = ½·k·Xm²",
              "right": "Énergie mécanique, constante"
            },
            {
              "left": "À la position d'équilibre",
              "right": "Toute l'énergie est cinétique"
            },
            {
              "left": "Aux extrémités",
              "right": "Toute l'énergie est potentielle"
            }
          ],
          "explanation": "Epe = ½·k·x² est nulle à l'équilibre ; Em = Ec + Epe = ½·k·Xm² = ½·m·Vm² reste constante. À l'équilibre, l'énergie est entièrement cinétique ; aux extrémités, où v = 0, elle est entièrement potentielle."
        }
      ]
    },
    {
      "id": "terminale_c_physique_l05_oscillations_p06",
      "order": 6,
      "title": "Amortissement et application : la suspension automobile",
      "summary": "Avec des forces dissipatives, l'énergie et l'amplitude diminuent ; dans une suspension automobile, le ressort et l'amortisseur jouent des rôles complémentaires.",
      "conceptExplanation": "Le cas amorti se résume ainsi : lorsque l'oscillateur mécanique n'est pas amorti, son énergie totale est constante ; si les oscillations sont amorties, cette énergie diminue.\nDans ce cas, l'amplitude des oscillations diminue à cause des pertes d'énergie, et pour compenser ces pertes, un apport extérieur d'énergie est nécessaire (oscillations entretenues).\nLa suspension automobile illustre le compromis réel : le ressort absorbe les irrégularités de la route pour maintenir les roues en contact avec le sol et filtrer les chocs, tandis que l'amortisseur, qui travaille de concert avec lui, limite ses oscillations en dissipant l'énergie.",
      "keyRule": "Amorti : Em et amplitude décroissent ; entretenu : un apport extérieur compense les pertes.",
      "formulas": [
        {
          "name": "Cas amorti",
          "formula": "E_m \\text{ diminue au cours du temps, donc } X_m \\text{ diminue}",
          "note": "Les pertes sont dues aux forces dissipatives (frottements)."
        }
      ],
      "workedExample": {
        "title": "Compléter un texte sur l'amortissement",
        "statement": "Complète : « Lorsque l'oscillateur mécanique n'est pas amorti, son énergie totale … . Cependant cette énergie … si les oscillations sont amorties. Dans ce cas, … diminue à cause des pertes d'énergie. »",
        "methodSteps": [
          "Non amorti : l'énergie totale est constante.",
          "Amorti : cette énergie diminue.",
          "C'est l'amplitude des oscillations qui diminue ; un apport extérieur d'énergie est nécessaire pour compenser."
        ],
        "conclusion": "« Lorsque l'oscillateur mécanique n'est pas amorti, son énergie totale est constante. Cependant cette énergie diminue si les oscillations sont amorties. Dans ce cas, l'amplitude des oscillations diminue à cause des pertes d'énergie. »"
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "propriete",
          "stepTitle": "L'effet de l'amortissement sur l'énergie",
          "stepTheme": "L'effet de l'amortissement sur l'énergie",
          "stepBadge": "L'effet de l'amortissement sur l'énergie",
          "paragraphText": "En présence de forces dissipatives, l'oscillateur perd de l'énergie à chaque oscillation.\nSon énergie mécanique diminue donc progressivement, contrairement au cas idéal non amorti étudié dans les points précédents.",
          "exercise": {
            "id": "terminale_c_physique_l05_oscillations_p06_q1",
            "type": "mcq",
            "prompt": "Si les oscillations sont amorties, l'énergie mécanique de l'oscillateur :",
            "options": [
              "Diminue au cours du temps",
              "Est constante",
              "Augmente",
              "Devient négative"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Les forces dissipatives (frottements) font perdre de l'énergie à chaque oscillation : l'énergie mécanique diminue."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "propriete",
          "stepTitle": "L'amplitude diminue avec l'énergie",
          "stepTheme": "L'amplitude diminue avec l'énergie",
          "stepBadge": "L'amplitude diminue avec l'énergie",
          "paragraphText": "Comme Em = ½·k·Xm², la diminution de l'énergie se traduit par une diminution de l'amplitude.\nLes oscillations amorties finissent par s'éteindre autour de la position d'équilibre.",
          "exercise": {
            "id": "terminale_c_physique_l05_oscillations_p06_q2",
            "type": "mcq",
            "prompt": "Dans le cas amorti, la grandeur qui diminue à cause des pertes d'énergie est :",
            "options": [
              "La raideur du ressort",
              "L'amplitude des oscillations",
              "La masse du solide",
              "La période propre uniquement"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Em = ½k·Xm² : quand l'énergie diminue, l'amplitude Xm diminue aussi."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "propriete",
          "stepTitle": "Compenser les pertes : les oscillations entretenues",
          "stepTheme": "Compenser les pertes : les oscillations entretenues",
          "stepBadge": "Compenser les pertes : les oscillations entretenues",
          "paragraphText": "Pour maintenir des oscillations d'amplitude constante malgré l'amortissement, il faut fournir de l'énergie.\nUn apport extérieur d'énergie est nécessaire pour compenser les pertes : on parle d'oscillations entretenues.",
          "exercise": {
            "id": "terminale_c_physique_l05_oscillations_p06_q3",
            "type": "mcq",
            "prompt": "Pour compenser les pertes d'énergie d'un oscillateur amorti, il faut :",
            "options": [
              "Augmenter sa masse",
              "Supprimer le ressort",
              "Lui fournir un apport extérieur d'énergie",
              "Réduire sa période"
            ],
            "correctAnswerIndex": 2,
            "explanation": "Un apport extérieur d'énergie compense les pertes : on parle alors d'oscillations entretenues."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "propriete",
          "stepTitle": "Le rôle du ressort de suspension",
          "stepTheme": "Le rôle du ressort de suspension",
          "stepBadge": "Le rôle du ressort de suspension",
          "paragraphText": "Le ressort de suspension absorbe les irrégularités de la route.\nIl maintient ainsi les roues en contact avec le sol, pour une bonne tenue de route, et filtre les chocs pour le confort des passagers.",
          "exercise": {
            "id": "terminale_c_physique_l05_oscillations_p06_q4",
            "type": "mcq",
            "prompt": "Le ressort de suspension d'une automobile sert à :",
            "options": [
              "Faire avancer le véhicule",
              "Freiner les roues",
              "Mesurer la vitesse",
              "Absorber les irrégularités de la route et maintenir les roues en contact avec le sol"
            ],
            "correctAnswerIndex": 3,
            "explanation": "Le ressort de suspension absorbe les irrégularités de la route et maintient les roues en contact avec le sol ; l'amortisseur limite ses oscillations."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "propriete",
          "stepTitle": "Le rôle de l'amortisseur",
          "stepTheme": "Le rôle de l'amortisseur",
          "stepBadge": "Le rôle de l'amortisseur",
          "paragraphText": "Le ressort seul oscillerait longuement après chaque choc ; il travaille donc de concert avec l'amortisseur.\nL'énergie accumulée dans les roues est progressivement dissipée : l'amortisseur limite les oscillations du ressort.",
          "exercise": {
            "id": "terminale_c_physique_l05_oscillations_p06_q5",
            "type": "mcq",
            "prompt": "Dans une suspension automobile, l'amortisseur a pour rôle de :",
            "options": [
              "Limiter les oscillations du ressort en dissipant l'énergie",
              "Augmenter l'amplitude des oscillations",
              "Remplacer le ressort",
              "Entretenir les oscillations sans perte"
            ],
            "correctAnswerIndex": 0,
            "explanation": "L'amortisseur dissipe l'énergie : il limite les oscillations du ressort, avec lequel il travaille de concert."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "piege",
          "stepTitle": "La fréquence se compte par seconde",
          "stepTheme": "La fréquence se compte par seconde",
          "stepBadge": "La fréquence se compte par seconde",
          "paragraphText": "Attention à l'unité : la fréquence est le nombre d'oscillations (de périodes) par seconde, et elle s'exprime en hertz.\nOn peut retenir la formule : « nombre de périodes par seconde ».",
          "exercise": {
            "id": "terminale_c_physique_l05_oscillations_p06_q6",
            "type": "mcq",
            "prompt": "La fréquence des oscillations est le nombre de périodes :",
            "options": [
              "Par minute",
              "Par seconde",
              "Par heure",
              "Par mètre"
            ],
            "correctAnswerIndex": 1,
            "explanation": "La fréquence se compte en périodes par seconde, d'où l'unité hertz (1 Hz = 1 oscillation par seconde)."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier amortissement et suspension",
          "stepTheme": "Retenir : relier amortissement et suspension",
          "stepBadge": "Retenir : relier amortissement et suspension",
          "paragraphText": "Dans la réalité, les oscillations s'amortissent : c'est ce qu'utilisent les voitures.\nAvant de continuer, vérifie que tu sais relier chaque élément à son rôle, de tête.",
          "exercise": {
            "id": "terminale_c_physique_l05_oscillations_p06_relier",
            "type": "match",
            "prompt": "Oscillations amorties et suspension automobile : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "Oscillateur amorti",
                "right": "Em et amplitude diminuent"
              },
              {
                "left": "Oscillations entretenues",
                "right": "Un apport d'énergie compense les pertes"
              },
              {
                "left": "Ressort de suspension",
                "right": "Garde les roues en contact avec le sol"
              },
              {
                "left": "Amortisseur",
                "right": "Empêche le ressort d'osciller longtemps"
              }
            ],
            "explanation": "Avec des frottements, Em = ½·k·Xm² diminue, donc l'amplitude aussi. Pour entretenir les oscillations, il faut fournir de l'énergie. Dans une voiture, le ressort absorbe les irrégularités de la route et l'amortisseur dissipe l'énergie pour arrêter les oscillations."
          }
        }
      ],
      "exercises": [
        {
          "id": "terminale_c_physique_l05_oscillations_p06_q1",
          "type": "mcq",
          "prompt": "Si les oscillations sont amorties, l'énergie mécanique de l'oscillateur :",
          "options": [
            "Diminue au cours du temps",
            "Est constante",
            "Augmente",
            "Devient négative"
          ],
          "correctAnswerIndex": 0,
          "explanation": "Les forces dissipatives (frottements) font perdre de l'énergie à chaque oscillation : l'énergie mécanique diminue."
        },
        {
          "id": "terminale_c_physique_l05_oscillations_p06_q2",
          "type": "mcq",
          "prompt": "Dans le cas amorti, la grandeur qui diminue à cause des pertes d'énergie est :",
          "options": [
            "La raideur du ressort",
            "L'amplitude des oscillations",
            "La masse du solide",
            "La période propre uniquement"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Em = ½k·Xm² : quand l'énergie diminue, l'amplitude Xm diminue aussi."
        },
        {
          "id": "terminale_c_physique_l05_oscillations_p06_q3",
          "type": "mcq",
          "prompt": "Pour compenser les pertes d'énergie d'un oscillateur amorti, il faut :",
          "options": [
            "Augmenter sa masse",
            "Supprimer le ressort",
            "Lui fournir un apport extérieur d'énergie",
            "Réduire sa période"
          ],
          "correctAnswerIndex": 2,
          "explanation": "Un apport extérieur d'énergie compense les pertes : on parle alors d'oscillations entretenues."
        },
        {
          "id": "terminale_c_physique_l05_oscillations_p06_q4",
          "type": "mcq",
          "prompt": "Le ressort de suspension d'une automobile sert à :",
          "options": [
            "Faire avancer le véhicule",
            "Freiner les roues",
            "Mesurer la vitesse",
            "Absorber les irrégularités de la route et maintenir les roues en contact avec le sol"
          ],
          "correctAnswerIndex": 3,
          "explanation": "Le ressort de suspension absorbe les irrégularités de la route et maintient les roues en contact avec le sol ; l'amortisseur limite ses oscillations."
        },
        {
          "id": "terminale_c_physique_l05_oscillations_p06_q5",
          "type": "mcq",
          "prompt": "Dans une suspension automobile, l'amortisseur a pour rôle de :",
          "options": [
            "Limiter les oscillations du ressort en dissipant l'énergie",
            "Augmenter l'amplitude des oscillations",
            "Remplacer le ressort",
            "Entretenir les oscillations sans perte"
          ],
          "correctAnswerIndex": 0,
          "explanation": "L'amortisseur dissipe l'énergie : il limite les oscillations du ressort, avec lequel il travaille de concert."
        },
        {
          "id": "terminale_c_physique_l05_oscillations_p06_q6",
          "type": "mcq",
          "prompt": "La fréquence des oscillations est le nombre de périodes :",
          "options": [
            "Par minute",
            "Par seconde",
            "Par heure",
            "Par mètre"
          ],
          "correctAnswerIndex": 1,
          "explanation": "La fréquence se compte en périodes par seconde, d'où l'unité hertz (1 Hz = 1 oscillation par seconde)."
        },
        {
          "id": "terminale_c_physique_l05_oscillations_p06_relier",
          "type": "match",
          "prompt": "Oscillations amorties et suspension automobile : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "Oscillateur amorti",
              "right": "Em et amplitude diminuent"
            },
            {
              "left": "Oscillations entretenues",
              "right": "Un apport d'énergie compense les pertes"
            },
            {
              "left": "Ressort de suspension",
              "right": "Garde les roues en contact avec le sol"
            },
            {
              "left": "Amortisseur",
              "right": "Empêche le ressort d'osciller longtemps"
            }
          ],
          "explanation": "Avec des frottements, Em = ½·k·Xm² diminue, donc l'amplitude aussi. Pour entretenir les oscillations, il faut fournir de l'énergie. Dans une voiture, le ressort absorbe les irrégularités de la route et l'amortisseur dissipe l'énergie pour arrêter les oscillations."
        }
      ]
    }
  ]
};
