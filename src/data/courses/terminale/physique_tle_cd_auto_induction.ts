import type { CurriculumChapter } from '../../../lib/curriculum/types';

// Leçon reprise de ecole-ci.org — « Leçon 10 : Auto-induction » (Terminale C/D ; format v2 : mini-leçons de 5 à 8 étapes).
// Source : https://lyc.ecole-ci.org/course/view.php?id=1338
export const PHYSIQUE_TLE_CD_L10_AUTO_INDUCTION: CurriculumChapter = {
  "id": "terminale_c_physique_l10_auto_induction",
  "subjectId": "physique_chimie",
  "gradeLevel": "terminale_c",
  "alsoForGrades": [
    "terminale_d"
  ],
  "order": 10,
  "title": "Leçon 10 : Auto-induction",
  "summary": "La bobine s'oppose aux variations du courant qui la traverse : flux propre Φp = L·i, f.é.m. d'auto-induction e = −L·di/dt, tension u = r·i + L·di/dt et énergie emmagasinée ½·L·i².",
  "contentVersion": 2,
  "source": "https://lyc.ecole-ci.org/course/view.php?id=1338",
  "points": [
    {
      "id": "terminale_c_physique_l10_auto_induction_p01",
      "order": 1,
      "title": "Mise en évidence de l'auto-induction",
      "summary": "Retard à l'allumage et à l'extinction d'une lampe en série avec une bobine : la bobine s'oppose à l'établissement et à l'annulation du courant.",
      "conceptExplanation": "Deux lampes identiques sont montées en parallèle : L1 en série avec une résistance R (égale à la résistance de la bobine), L2 en série avec la bobine.\nÀ la fermeture de l'interrupteur K, L1 s'allume instantanément tandis que L2 s'allume progressivement ; à l'ouverture, L1 s'éteint avant L2.\nConclusion : la bobine s'oppose à l'installation et à l'annulation du courant électrique dans le circuit — ce phénomène porte le nom d'auto-induction.\nÀ l'oscilloscope, la tension uBM = R·i aux bornes d'un conducteur ohmique a la même forme que i(t) : le régime pendant lequel i varie est le régime transitoire, celui où i est constant (i = Imax) est le régime permanent ; l'auto-induction résulte de la variation du flux magnétique à travers la bobine elle-même.",
      "keyRule": "Auto-induction : la bobine s'oppose à toute variation du courant qui la traverse — établissement retardé, annulation retardée.",
      "formulas": [
        {
          "name": "Cause du phénomène",
          "formula": "\\text{Auto-induction} = \\text{induction de la bobine par son propre champ}",
          "note": "Le flux qui varie est le flux propre de la bobine, créé par son propre courant."
        }
      ],
      "workedExample": {
        "title": "Deux phrases correctes sur l'auto-induction",
        "statement": "Réarrange les mots pour former deux phrases correctes sur l'auto-induction.",
        "methodSteps": [
          "Première phrase : « Une bobine placée dans un circuit s'oppose à l'établissement d'un courant ou à sa rupture ; ce phénomène porte le nom d'auto-induction. »",
          "Deuxième phrase : « La variation de l'intensité du courant dans un circuit comportant une bobine fait apparaître dans la bobine une f.é.m. e appelée force électromotrice d'auto-induction. »"
        ],
        "conclusion": "Par exemple : « L'auto-induction est le phénomène par lequel une bobine s'oppose à l'établissement et à l'annulation du courant qui la traverse. » et « Ce phénomène résulte de la variation du flux magnétique propre de la bobine. »"
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "propriete",
          "stepTitle": "Le retard à l'allumage de L2",
          "stepTheme": "Le retard à l'allumage de L2",
          "stepBadge": "Le retard à l'allumage de L2",
          "paragraphText": "À la fermeture de K, la lampe L1, en série avec la résistance, s'allume instantanément.\nLa lampe L2, en série avec la bobine, s'allume progressivement : le courant dans sa branche met un certain temps à s'établir.",
          "exercise": {
            "id": "terminale_c_physique_l10_auto_induction_p01_q1",
            "type": "mcq",
            "prompt": "À la fermeture de l'interrupteur, la lampe en série avec la bobine s'allume :",
            "options": [
              "Progressivement, alors que celle en série avec la résistance s'allume instantanément",
              "Instantanément, avant l'autre",
              "Jamais",
              "En clignotant"
            ],
            "correctAnswerIndex": 0,
            "explanation": "À la fermeture, la bobine s'oppose à l'établissement du courant : la lampe en série avec elle s'allume progressivement, l'autre instantanément."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "propriete",
          "stepTitle": "Le retard à l'extinction",
          "stepTheme": "Le retard à l'extinction",
          "stepBadge": "Le retard à l'extinction",
          "paragraphText": "À l'ouverture de K, l'expérience montre la réciproque : L1 s'éteint avant L2.\nLa bobine s'oppose aussi à l'annulation du courant : elle le maintient un instant dans sa branche.",
          "exercise": {
            "id": "terminale_c_physique_l10_auto_induction_p01_q2",
            "type": "mcq",
            "prompt": "À l'ouverture de l'interrupteur, on observe que :",
            "options": [
              "L2 s'éteint la première",
              "L1 s'éteint avant L2",
              "Les deux lampes restent allumées",
              "L2 explose"
            ],
            "correctAnswerIndex": 1,
            "explanation": "À l'ouverture, la bobine s'oppose à l'annulation du courant : elle le maintient un instant, donc L2 s'éteint après L1."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "definition",
          "stepTitle": "La définition de l'auto-induction",
          "stepTheme": "La définition de l'auto-induction",
          "stepBadge": "La définition de l'auto-induction",
          "paragraphText": "• Auto-induction : phénomène par lequel une bobine s'oppose à l'établissement et à l'annulation du courant électrique qui la traverse.\nLa cause est interne : c'est la variation du flux magnétique créé par la bobine à travers elle-même.",
          "exercise": {
            "id": "terminale_c_physique_l10_auto_induction_p01_q3",
            "type": "mcq",
            "prompt": "L'auto-induction est le phénomène par lequel une bobine :",
            "options": [
              "Amplifie le courant",
              "Transforme le courant continu en alternatif",
              "S'oppose à l'installation et à l'annulation du courant qui la traverse",
              "Supprime la résistance du circuit"
            ],
            "correctAnswerIndex": 2,
            "explanation": "Une bobine s'oppose à toute variation du courant qui la traverse : à son établissement comme à son annulation. C'est l'auto-induction."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "propriete",
          "stepTitle": "Régime transitoire et régime permanent",
          "stepTheme": "Régime transitoire et régime permanent",
          "stepBadge": "Régime transitoire et régime permanent",
          "paragraphText": "Le régime au cours duquel l'intensité varie (croît ou décroît) est appelé régime transitoire.\nLe régime où i est devenu constant, égal à Imax, est appelé régime permanent : l'auto-induction n'y joue plus aucun rôle.",
          "exercise": {
            "id": "terminale_c_physique_l10_auto_induction_p01_q4",
            "type": "mcq",
            "prompt": "Le régime au cours duquel l'intensité du courant varie est appelé :",
            "options": [
              "Régime permanent",
              "Régime continu",
              "Régime établi",
              "Régime transitoire"
            ],
            "correctAnswerIndex": 3,
            "explanation": "Pendant le régime transitoire, l'intensité varie ; en régime permanent, i = Imax est constant."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "propriete",
          "stepTitle": "Visualiser i(t) grâce à u = R·i",
          "stepTheme": "Visualiser i(t) grâce à u = R·i",
          "stepBadge": "Visualiser i(t) grâce à u = R·i",
          "paragraphText": "Un oscilloscope ne visualise que des tensions : on branche une voie aux bornes d'un conducteur ohmique de résistance R en série avec la bobine.\nComme uBM = R·i, la courbe de uBM a exactement la même forme que celle de i(t).",
          "exercise": {
            "id": "terminale_c_physique_l10_auto_induction_p01_q5",
            "type": "mcq",
            "prompt": "Pour visualiser l'intensité i(t) à l'oscilloscope, on utilise la tension aux bornes d'un conducteur ohmique car :",
            "options": [
              "u = R·i a la même forme que i(t)",
              "L'oscilloscope mesure directement les courants",
              "La résistance amplifie le signal",
              "i est toujours constant"
            ],
            "correctAnswerIndex": 0,
            "explanation": "L'oscilloscope ne mesure que des tensions : comme u = R·i, la courbe de u a exactement la forme de i(t)."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "piege",
          "stepTitle": "La cause : le flux propre qui varie",
          "stepTheme": "La cause : le flux propre qui varie",
          "stepBadge": "La cause : le flux propre qui varie",
          "paragraphText": "Piège : l'auto-induction n'est pas due à un champ extérieur, comme l'induction classique.\nElle résulte de la variation du flux magnétique à travers la bobine, flux créé par la bobine elle-même.",
          "exercise": {
            "id": "terminale_c_physique_l10_auto_induction_p01_q6",
            "type": "mcq",
            "prompt": "L'auto-induction dans une bobine résulte :",
            "options": [
              "D'un aimant extérieur mobile",
              "De la variation du flux magnétique créé par la bobine à travers elle-même",
              "Du champ magnétique terrestre",
              "De la chaleur du conducteur"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Le flux qui varie est le flux propre : il est créé par le courant de la bobine elle-même, pas par un aimant extérieur."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier les observations",
          "stepTheme": "Retenir : relier les observations",
          "stepBadge": "Retenir : relier les observations",
          "paragraphText": "L'auto-induction se voit avec deux lampes, l'une en série avec une bobine.\nAvant de continuer, vérifie que tu sais relier chaque notion à ce qu'elle désigne, de tête.",
          "exercise": {
            "id": "terminale_c_physique_l10_auto_induction_p01_relier",
            "type": "match",
            "prompt": "Auto-induction : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "Lampe en série avec la bobine",
                "right": "S'allume et s'éteint en retard"
              },
              {
                "left": "Auto-induction",
                "right": "La bobine s'oppose aux variations de son courant"
              },
              {
                "left": "Régime transitoire",
                "right": "L'intensité varie"
              },
              {
                "left": "Régime permanent",
                "right": "L'intensité est constante"
              }
            ],
            "explanation": "La bobine s'oppose à l'établissement et à l'annulation du courant qui la traverse : la lampe en série avec elle s'allume et s'éteint en retard. Pendant le régime transitoire, i varie ; en régime permanent, i est constante."
          }
        }
      ],
      "exercises": [
        {
          "id": "terminale_c_physique_l10_auto_induction_p01_q1",
          "type": "mcq",
          "prompt": "À la fermeture de l'interrupteur, la lampe en série avec la bobine s'allume :",
          "options": [
            "Progressivement, alors que celle en série avec la résistance s'allume instantanément",
            "Instantanément, avant l'autre",
            "Jamais",
            "En clignotant"
          ],
          "correctAnswerIndex": 0,
          "explanation": "À la fermeture, la bobine s'oppose à l'établissement du courant : la lampe en série avec elle s'allume progressivement, l'autre instantanément."
        },
        {
          "id": "terminale_c_physique_l10_auto_induction_p01_q2",
          "type": "mcq",
          "prompt": "À l'ouverture de l'interrupteur, on observe que :",
          "options": [
            "L2 s'éteint la première",
            "L1 s'éteint avant L2",
            "Les deux lampes restent allumées",
            "L2 explose"
          ],
          "correctAnswerIndex": 1,
          "explanation": "À l'ouverture, la bobine s'oppose à l'annulation du courant : elle le maintient un instant, donc L2 s'éteint après L1."
        },
        {
          "id": "terminale_c_physique_l10_auto_induction_p01_q3",
          "type": "mcq",
          "prompt": "L'auto-induction est le phénomène par lequel une bobine :",
          "options": [
            "Amplifie le courant",
            "Transforme le courant continu en alternatif",
            "S'oppose à l'installation et à l'annulation du courant qui la traverse",
            "Supprime la résistance du circuit"
          ],
          "correctAnswerIndex": 2,
          "explanation": "Une bobine s'oppose à toute variation du courant qui la traverse : à son établissement comme à son annulation. C'est l'auto-induction."
        },
        {
          "id": "terminale_c_physique_l10_auto_induction_p01_q4",
          "type": "mcq",
          "prompt": "Le régime au cours duquel l'intensité du courant varie est appelé :",
          "options": [
            "Régime permanent",
            "Régime continu",
            "Régime établi",
            "Régime transitoire"
          ],
          "correctAnswerIndex": 3,
          "explanation": "Pendant le régime transitoire, l'intensité varie ; en régime permanent, i = Imax est constant."
        },
        {
          "id": "terminale_c_physique_l10_auto_induction_p01_q5",
          "type": "mcq",
          "prompt": "Pour visualiser l'intensité i(t) à l'oscilloscope, on utilise la tension aux bornes d'un conducteur ohmique car :",
          "options": [
            "u = R·i a la même forme que i(t)",
            "L'oscilloscope mesure directement les courants",
            "La résistance amplifie le signal",
            "i est toujours constant"
          ],
          "correctAnswerIndex": 0,
          "explanation": "L'oscilloscope ne mesure que des tensions : comme u = R·i, la courbe de u a exactement la forme de i(t)."
        },
        {
          "id": "terminale_c_physique_l10_auto_induction_p01_q6",
          "type": "mcq",
          "prompt": "L'auto-induction dans une bobine résulte :",
          "options": [
            "D'un aimant extérieur mobile",
            "De la variation du flux magnétique créé par la bobine à travers elle-même",
            "Du champ magnétique terrestre",
            "De la chaleur du conducteur"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Le flux qui varie est le flux propre : il est créé par le courant de la bobine elle-même, pas par un aimant extérieur."
        },
        {
          "id": "terminale_c_physique_l10_auto_induction_p01_relier",
          "type": "match",
          "prompt": "Auto-induction : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "Lampe en série avec la bobine",
              "right": "S'allume et s'éteint en retard"
            },
            {
              "left": "Auto-induction",
              "right": "La bobine s'oppose aux variations de son courant"
            },
            {
              "left": "Régime transitoire",
              "right": "L'intensité varie"
            },
            {
              "left": "Régime permanent",
              "right": "L'intensité est constante"
            }
          ],
          "explanation": "La bobine s'oppose à l'établissement et à l'annulation du courant qui la traverse : la lampe en série avec elle s'allume et s'éteint en retard. Pendant le régime transitoire, i varie ; en régime permanent, i est constante."
        }
      ]
    },
    {
      "id": "terminale_c_physique_l10_auto_induction_p02",
      "order": 2,
      "title": "Flux propre et inductance d'une bobine",
      "summary": "Φp = L·i : l'inductance L = Φp/i, en henrys, vaut μ₀·N²·S/ℓ pour un solénoïde.",
      "conceptExplanation": "On appelle flux magnétique propre Φp le flux créé par le champ magnétique de la bobine à travers sa propre surface : Φp = B·S·cos θ, grandeur algébrique.\nPour un solénoïde de N spires, de longueur ℓ et de section S, le champ intérieur B = μ₀·(N/ℓ)·I donne un flux total Φp = μ₀·(N²/ℓ)·S·I : le flux propre est proportionnel à l'intensité.\nL'inductance L de la bobine est le quotient du flux propre par l'intensité : L = Φp/I = μ₀·(N²/ℓ)·S ; elle s'exprime en henrys (H).\nExemples : pour N = 100 spires, ℓ = 40 cm et I = 100 mA, le champ intérieur vaut B = 3,14 × 10⁻⁵ T ; pour ℓ = 0,5 m, un diamètre de 5 cm et 2 × 10⁴ spires, l'inductance vaut L = 1,97 H.",
      "keyRule": "L = Φp/I = μ₀·N²·S/ℓ : une caractéristique de la bobine seule (géométrie), indépendante du courant.",
      "formulas": [
        {
          "name": "Inductance d'une bobine",
          "formula": "L = \\frac{\\phi_p}{I}",
          "note": "En henrys (H) ; Φp est le flux propre, en webers."
        },
        {
          "name": "Inductance d'un solénoïde",
          "formula": "L = \\mu_0 \\frac{N^2}{\\ell} S",
          "note": "N spires, longueur ℓ, section S d'une spire."
        }
      ],
      "workedExample": {
        "title": "Calculer l'inductance d'un solénoïde",
        "statement": "Un solénoïde de longueur ℓ = 0,5 m et de diamètre d = 5 cm comporte 2 × 10⁴ spires. Son inductance vaut-elle 0,97 H, 1,5 H ou 1,97 H ?",
        "methodSteps": [
          "La section d'une spire est S = π·(d/2)².",
          "On applique L = μ₀·(N²/ℓ)·S avec N = 2 × 10⁴ et ℓ = 0,5 m.",
          "Le calcul conduit à la proposition (c) : L = 1,97 H."
        ],
        "conclusion": "S = π × (0,025)² ≈ 1,96 × 10⁻³ m² ; L = μ₀·N²·S/ℓ = 4π × 10⁻⁷ × (2 × 10⁴)² × 1,96 × 10⁻³ / 0,5 ≈ 1,97 H."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "definition",
          "stepTitle": "Le flux propre Φp",
          "stepTheme": "Le flux propre Φp",
          "stepBadge": "Le flux propre Φp",
          "paragraphText": "• Flux magnétique propre : flux créé par le champ magnétique de la bobine à travers la surface fermée qu'elle délimite.\nIl se calcule comme un flux ordinaire, Φp = B·S·cos θ, mais le champ est celui de la bobine elle-même.",
          "exercise": {
            "id": "terminale_c_physique_l10_auto_induction_p02_q1",
            "type": "mcq",
            "prompt": "Le flux propre d'une bobine est le flux :",
            "options": [
              "Créé par un aimant extérieur à travers la bobine",
              "Créé par le champ magnétique de la bobine à travers sa propre surface",
              "Du courant dans le fil",
              "Toujours nul"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Le flux propre est créé par le champ de la bobine elle-même, à travers sa propre surface."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "propriete",
          "stepTitle": "Le flux propre est proportionnel à I",
          "stepTheme": "Le flux propre est proportionnel à I",
          "stepBadge": "Le flux propre est proportionnel à I",
          "paragraphText": "Pour un solénoïde, B est proportionnel à I, donc le flux total l'est aussi : Φp = μ₀·(N²/ℓ)·S·I.\nLe coefficient de proportionnalité entre Φp et I est précisément l'inductance L.",
          "exercise": {
            "id": "terminale_c_physique_l10_auto_induction_p02_q2",
            "type": "mcq",
            "prompt": "Le flux propre d'une bobine est proportionnel à l'intensité du courant qui la traverse car :",
            "options": [
              "La section des spires grandit avec I",
              "Le champ B créé par la bobine est lui-même proportionnel à I",
              "La longueur de la bobine varie",
              "Le nombre de spires augmente"
            ],
            "correctAnswerIndex": 1,
            "explanation": "B = μ₀·(N/ℓ)·I : toute la géométrie étant fixe, B et donc Φp sont proportionnels à I."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "definition",
          "stepTitle": "L'inductance L et son unité, le henry",
          "stepTheme": "L'inductance L et son unité, le henry",
          "stepBadge": "L'inductance L et son unité, le henry",
          "paragraphText": "• Inductance : quotient du flux propre par l'intensité du courant qui traverse la bobine, L = Φp/I.\nElle s'exprime en henrys (H) et ne dépend que de la géométrie de la bobine (et de son noyau éventuel).",
          "exercise": {
            "id": "terminale_c_physique_l10_auto_induction_p02_q3",
            "type": "mcq",
            "prompt": "L'inductance d'une bobine est définie par :",
            "options": [
              "L = Φp × I",
              "L = I/Φp",
              "L = Φp/I, exprimée en henrys",
              "L = Φp − I"
            ],
            "correctAnswerIndex": 2,
            "explanation": "L est le coefficient de proportionnalité entre le flux propre et l'intensité : L = Φp/I, en henrys."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "propriete",
          "stepTitle": "La formule du solénoïde : L = μ₀·N²·S/ℓ",
          "stepTheme": "La formule du solénoïde : L = μ₀·N²·S/ℓ",
          "stepBadge": "La formule du solénoïde : L = μ₀·N²·S/ℓ",
          "paragraphText": "En combinant Φp = μ₀·(N²/ℓ)·S·I et L = Φp/I, on obtient l'inductance du solénoïde.\nElle croît avec le carré du nombre de spires et avec la section, et diminue quand la bobine s'allonge.",
          "exercise": {
            "id": "terminale_c_physique_l10_auto_induction_p02_q4",
            "type": "mcq",
            "prompt": "L'inductance d'un solénoïde de N spires, de longueur ℓ et de section S vaut :",
            "options": [
              "$L = \\mu_0 N S/\\ell$",
              "$L = \\mu_0 N^2 S/\\ell$",
              "$L = \\mu_0 N^2 \\ell/S$",
              "$L = N^2 S/(\\mu_0 \\ell)$"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Le N² vient du double rôle des spires : elles créent le champ (B proportionnel à N) et elles sont traversées par le flux (Φp proportionnel à N)."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "exemple",
          "stepTitle": "Le champ à l'intérieur d'un solénoïde",
          "stepTheme": "Le champ à l'intérieur d'un solénoïde",
          "stepBadge": "Le champ à l'intérieur d'un solénoïde",
          "paragraphText": "Exemple : un solénoïde compte 100 spires sur 40 cm, parcourues par 100 mA.\nLe champ intérieur a pour direction l'axe, pour sens de la face sud vers la face nord, et pour norme B = μ₀·(N/ℓ)·I = 3,14 × 10⁻⁵ T.",
          "exercise": {
            "id": "terminale_c_physique_l10_auto_induction_p02_q5",
            "type": "mcq",
            "prompt": "Un solénoïde de 100 spires, long de 40 cm, est parcouru par un courant de 100 mA. Le champ à l'intérieur vaut :",
            "options": [
              "3,14 × 10⁻⁵ T",
              "3,14 × 10⁻³ T",
              "6,1 × 10⁻³ T",
              "1,97 T"
            ],
            "correctAnswerIndex": 0,
            "explanation": "B = μ₀·(N/ℓ)·I = 4π × 10⁻⁷ × (100 / 0,40) × 0,1 ≈ 3,14 × 10⁻⁵ T."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "piege",
          "stepTitle": "L ne dépend pas du courant",
          "stepTheme": "L ne dépend pas du courant",
          "stepBadge": "L ne dépend pas du courant",
          "paragraphText": "Piège : doubler le courant double le flux propre, mais leur rapport L reste inchangé.\nL'inductance est une propriété de la bobine (spires, longueur, section), pas du régime de fonctionnement.",
          "exercise": {
            "id": "terminale_c_physique_l10_auto_induction_p02_q6",
            "type": "mcq",
            "prompt": "Si le courant dans une bobine double, son inductance :",
            "options": [
              "Double",
              "Est divisée par deux",
              "Ne change pas : Φp double aussi, et L = Φp/I reste constant",
              "Devient nulle"
            ],
            "correctAnswerIndex": 2,
            "explanation": "L = Φp/I ne dépend que de la géométrie de la bobine : si I double, Φp double aussi et le rapport ne change pas."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier les formules de l'inductance",
          "stepTheme": "Retenir : relier les formules de l'inductance",
          "stepBadge": "Retenir : relier les formules de l'inductance",
          "paragraphText": "L'inductance caractérise une bobine, comme la résistance caractérise un conducteur.\nAvant de continuer, vérifie que tu connais ses formules, de tête.",
          "exercise": {
            "id": "terminale_c_physique_l10_auto_induction_p02_relier",
            "type": "match",
            "prompt": "Inductance d'une bobine : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "Inductance L",
                "right": "L = Φp/I"
              },
              {
                "left": "Inductance d'un solénoïde",
                "right": "L = μ₀·N²·S/ℓ"
              },
              {
                "left": "Unité de L",
                "right": "Le henry (H)"
              },
              {
                "left": "On double le courant",
                "right": "L ne change pas"
              }
            ],
            "explanation": "L = Φp/I, en henrys. Pour un solénoïde, L = μ₀·N²·S/ℓ : elle ne dépend que de sa géométrie. Doubler le courant double le flux propre, mais leur rapport L reste le même."
          }
        }
      ],
      "exercises": [
        {
          "id": "terminale_c_physique_l10_auto_induction_p02_q1",
          "type": "mcq",
          "prompt": "Le flux propre d'une bobine est le flux :",
          "options": [
            "Créé par un aimant extérieur à travers la bobine",
            "Créé par le champ magnétique de la bobine à travers sa propre surface",
            "Du courant dans le fil",
            "Toujours nul"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Le flux propre est créé par le champ de la bobine elle-même, à travers sa propre surface."
        },
        {
          "id": "terminale_c_physique_l10_auto_induction_p02_q2",
          "type": "mcq",
          "prompt": "Le flux propre d'une bobine est proportionnel à l'intensité du courant qui la traverse car :",
          "options": [
            "La section des spires grandit avec I",
            "Le champ B créé par la bobine est lui-même proportionnel à I",
            "La longueur de la bobine varie",
            "Le nombre de spires augmente"
          ],
          "correctAnswerIndex": 1,
          "explanation": "B = μ₀·(N/ℓ)·I : toute la géométrie étant fixe, B et donc Φp sont proportionnels à I."
        },
        {
          "id": "terminale_c_physique_l10_auto_induction_p02_q3",
          "type": "mcq",
          "prompt": "L'inductance d'une bobine est définie par :",
          "options": [
            "L = Φp × I",
            "L = I/Φp",
            "L = Φp/I, exprimée en henrys",
            "L = Φp − I"
          ],
          "correctAnswerIndex": 2,
          "explanation": "L est le coefficient de proportionnalité entre le flux propre et l'intensité : L = Φp/I, en henrys."
        },
        {
          "id": "terminale_c_physique_l10_auto_induction_p02_q4",
          "type": "mcq",
          "prompt": "L'inductance d'un solénoïde de N spires, de longueur ℓ et de section S vaut :",
          "options": [
            "$L = \\mu_0 N S/\\ell$",
            "$L = \\mu_0 N^2 S/\\ell$",
            "$L = \\mu_0 N^2 \\ell/S$",
            "$L = N^2 S/(\\mu_0 \\ell)$"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Le N² vient du double rôle des spires : elles créent le champ (B proportionnel à N) et elles sont traversées par le flux (Φp proportionnel à N)."
        },
        {
          "id": "terminale_c_physique_l10_auto_induction_p02_q5",
          "type": "mcq",
          "prompt": "Un solénoïde de 100 spires, long de 40 cm, est parcouru par un courant de 100 mA. Le champ à l'intérieur vaut :",
          "options": [
            "3,14 × 10⁻⁵ T",
            "3,14 × 10⁻³ T",
            "6,1 × 10⁻³ T",
            "1,97 T"
          ],
          "correctAnswerIndex": 0,
          "explanation": "B = μ₀·(N/ℓ)·I = 4π × 10⁻⁷ × (100 / 0,40) × 0,1 ≈ 3,14 × 10⁻⁵ T."
        },
        {
          "id": "terminale_c_physique_l10_auto_induction_p02_q6",
          "type": "mcq",
          "prompt": "Si le courant dans une bobine double, son inductance :",
          "options": [
            "Double",
            "Est divisée par deux",
            "Ne change pas : Φp double aussi, et L = Φp/I reste constant",
            "Devient nulle"
          ],
          "correctAnswerIndex": 2,
          "explanation": "L = Φp/I ne dépend que de la géométrie de la bobine : si I double, Φp double aussi et le rapport ne change pas."
        },
        {
          "id": "terminale_c_physique_l10_auto_induction_p02_relier",
          "type": "match",
          "prompt": "Inductance d'une bobine : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "Inductance L",
              "right": "L = Φp/I"
            },
            {
              "left": "Inductance d'un solénoïde",
              "right": "L = μ₀·N²·S/ℓ"
            },
            {
              "left": "Unité de L",
              "right": "Le henry (H)"
            },
            {
              "left": "On double le courant",
              "right": "L ne change pas"
            }
          ],
          "explanation": "L = Φp/I, en henrys. Pour un solénoïde, L = μ₀·N²·S/ℓ : elle ne dépend que de sa géométrie. Doubler le courant double le flux propre, mais leur rapport L reste le même."
        }
      ]
    },
    {
      "id": "terminale_c_physique_l10_auto_induction_p03",
      "order": 3,
      "title": "La force électromotrice d'auto-induction",
      "summary": "e = −L·di/dt : la bobine se comporte comme un générateur en opposition ; e est nulle dès que le courant est constant.",
      "conceptExplanation": "La variation du flux propre engendre une force électromotrice induite : la bobine se comporte comme un générateur en opposition avec le générateur d'alimentation du circuit.\nComme Φp = L·i, la loi de Faraday donne la f.é.m. d'auto-induction : e = −dΦp/dt = −L·(di/dt), en volts.\nElle est proportionnelle à la rapidité de variation du courant et s'annule quand le courant est constant.\nExemple : pour L = 12 mH, un courant croissant à 4 A/s donne e = −48 mV, un palier donne e = 0, et une décroissance à −6 A/s donne e = +72 mV ; pour L = 0,1 H et les mêmes pentes, on obtient −0,4 V et +0,6 V.",
      "keyRule": "e = −L·di/dt : signe opposé à la variation ; courant constant ⇒ e = 0.",
      "formulas": [
        {
          "name": "f.é.m. d'auto-induction",
          "formula": "e = -L \\frac{di}{dt}",
          "note": "En volts ; L en henrys, di/dt en A/s."
        }
      ],
      "workedExample": {
        "title": "Trois intervalles, trois valeurs de la f.é.m.",
        "statement": "Une bobine de L = 12 mH et de résistance négligeable est parcourue par un courant qui croît de 4 A/s, reste constant, puis décroît de 6 A/s. Calcule la f.é.m. sur chaque intervalle.",
        "methodSteps": [
          "Croissance : e = −L × 4 = −48 mV.",
          "Palier : di/dt = 0, donc e = 0 V.",
          "Décroissance : e = −L × (−6) = +72 mV : la f.é.m. change de signe et soutient le courant."
        ],
        "conclusion": "e = −L·di/dt avec L = 12 × 10⁻³ H : montée, e = −0,012 × 4 = −48 mV ; palier, e = 0 ; descente, e = −0,012 × (−6) = +72 mV."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "propriete",
          "stepTitle": "L'expression e = −L·di/dt",
          "stepTheme": "L'expression e = −L·di/dt",
          "stepBadge": "L'expression e = −L·di/dt",
          "paragraphText": "La loi de Faraday appliquée au flux propre Φp = L·i donne immédiatement la f.é.m. d'auto-induction.\nSon expression e = −L·(di/dt) fait intervenir l'inductance et la pente du courant, en volts.",
          "exercise": {
            "id": "terminale_c_physique_l10_auto_induction_p03_q1",
            "type": "mcq",
            "prompt": "La f.é.m. d'auto-induction d'une bobine d'inductance L vaut :",
            "options": [
              "$e = -L \\times di/dt$",
              "$e = L \\times i$",
              "$e = -L/i$",
              "$e = L \\times di/dt$ avec le signe plus"
            ],
            "correctAnswerIndex": 0,
            "explanation": "La loi de Faraday e = −dΦ/dt appliquée au flux propre Φp = L·i donne e = −L·di/dt."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "propriete",
          "stepTitle": "Un générateur en opposition",
          "stepTheme": "Un générateur en opposition",
          "stepBadge": "Un générateur en opposition",
          "paragraphText": "En régime transitoire, la bobine se comporte comme un générateur en opposition avec le générateur d'alimentation.\nÀ l'établissement du courant, sa f.é.m. freine la croissance ; à la rupture, elle tend au contraire à maintenir le courant.",
          "exercise": {
            "id": "terminale_c_physique_l10_auto_induction_p03_q2",
            "type": "mcq",
            "prompt": "Lors de l'établissement du courant, la f.é.m. d'auto-induction agit comme :",
            "options": [
              "Un générateur qui aide l'alimentation",
              "Un générateur en opposition, qui freine la croissance du courant",
              "Une résistance nulle",
              "Un interrupteur ouvert"
            ],
            "correctAnswerIndex": 1,
            "explanation": "La f.é.m. d'auto-induction s'oppose à la variation du courant (loi de Lenz) : à l'établissement, elle freine la croissance."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "piege",
          "stepTitle": "Courant constant : e = 0",
          "stepTheme": "Courant constant : e = 0",
          "stepBadge": "Courant constant : e = 0",
          "paragraphText": "Piège : une bobine parcourue par un courant constant, même intense, ne présente aucune f.é.m. d'auto-induction.\nSeule la variation compte : sur les paliers des graphes i(t), e s'annule systématiquement.",
          "exercise": {
            "id": "terminale_c_physique_l10_auto_induction_p03_q3",
            "type": "mcq",
            "prompt": "Une bobine traversée par un courant constant de 10 A a une f.é.m. d'auto-induction :",
            "options": [
              "Très grande",
              "Égale à 10 V",
              "Nulle, car di/dt = 0",
              "Égale à L × 10"
            ],
            "correctAnswerIndex": 2,
            "explanation": "Courant constant : di/dt = 0, donc e = −L × 0 = 0, quelle que soit l'intensité."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "exemple",
          "stepTitle": "L = 12 mH : −48 mV, 0, +72 mV",
          "stepTheme": "L = 12 mH : −48 mV, 0, +72 mV",
          "stepBadge": "L = 12 mH : −48 mV, 0, +72 mV",
          "paragraphText": "Pour L = 12 mH : la croissance à 4 A/s donne e = −48 mV ; le palier donne 0.\nLa décroissance à −6 A/s donne e = +72 mV : remarquez que la valeur absolue est plus grande car la pente est plus forte.",
          "exercise": {
            "id": "terminale_c_physique_l10_auto_induction_p03_q4",
            "type": "mcq",
            "prompt": "Une bobine de 12 mH, de résistance négligeable, est parcourue par un courant qui décroît à −6 A/s. La f.é.m. d'auto-induction vaut :",
            "options": [
              "−48 mV",
              "−72 mV",
              "0 V",
              "+72 mV"
            ],
            "correctAnswerIndex": 3,
            "explanation": "e = −L·(di/dt) = −0,012 × (−6) = +0,072 V = +72 mV : di/dt négatif donne un e positif."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "exemple",
          "stepTitle": "L = 0,1 H : −0,4 V et +0,6 V",
          "stepTheme": "L = 0,1 H : −0,4 V et +0,6 V",
          "stepBadge": "L = 0,1 H : −0,4 V et +0,6 V",
          "paragraphText": "Exemple : une bobine de 0,1 H est parcourue par un courant triangulaire qui croît à 4 A/s puis décroît à −6 A/s.\nOn obtient e = −0,4 V sur les montées et e = +0,6 V sur les descentes.",
          "exercise": {
            "id": "terminale_c_physique_l10_auto_induction_p03_q5",
            "type": "mcq",
            "prompt": "Une bobine de 0,1 H est parcourue par un courant qui décroît à −6 A/s. La f.é.m. d'auto-induction pendant cette décroissance vaut :",
            "options": [
              "+0,6 V",
              "−0,4 V",
              "−0,6 V",
              "0 V"
            ],
            "correctAnswerIndex": 0,
            "explanation": "e = −0,1 × (−6) = +0,6 V : le signe positif traduit le soutien du courant par la bobine."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "propriete",
          "stepTitle": "Une variation brutale donne une grande f.é.m.",
          "stepTheme": "Une variation brutale donne une grande f.é.m.",
          "stepBadge": "Une variation brutale donne une grande f.é.m.",
          "paragraphText": "La f.é.m. est proportionnelle à la pente di/dt : une rupture brusque du courant la rend très grande.\nC'est l'origine de l'étincelle de rupture qu'on observe en débranchant un appareil à bobines.",
          "exercise": {
            "id": "terminale_c_physique_l10_auto_induction_p03_q6",
            "type": "mcq",
            "prompt": "La f.é.m. d'auto-induction est d'autant plus grande que :",
            "options": [
              "Le courant est intense et constant",
              "La variation du courant est rapide (forte pente di/dt)",
              "La résistance est faible",
              "Le circuit est ouvert depuis longtemps"
            ],
            "correctAnswerIndex": 1,
            "explanation": "e = −L·di/dt : seule la rapidité de la variation compte, pas la valeur du courant."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier chaque situation à la valeur de e",
          "stepTheme": "Retenir : relier chaque situation à la valeur de e",
          "stepBadge": "Retenir : relier chaque situation à la valeur de e",
          "paragraphText": "La f.é.m. d'auto-induction dépend uniquement de la façon dont le courant varie.\nAvant de continuer, vérifie que tu sais ce qu'elle vaut dans chaque cas, de tête.",
          "exercise": {
            "id": "terminale_c_physique_l10_auto_induction_p03_relier",
            "type": "match",
            "prompt": "Bobine d'inductance L, e = −L·di/dt : relie chaque situation à la f.é.m. obtenue.",
            "pairs": [
              {
                "left": "Courant constant",
                "right": "e = 0"
              },
              {
                "left": "Courant qui croît",
                "right": "e < 0"
              },
              {
                "left": "Courant qui décroît",
                "right": "e > 0"
              },
              {
                "left": "Rupture brutale du courant",
                "right": "f.é.m. très grande"
              }
            ],
            "explanation": "e = −L·di/dt : un courant constant donne e = 0 ; s'il croît (di/dt > 0), e < 0 ; s'il décroît, e > 0. Une rupture brutale rend di/dt très grand, donc e aussi : c'est l'origine de l'étincelle de rupture."
          }
        }
      ],
      "exercises": [
        {
          "id": "terminale_c_physique_l10_auto_induction_p03_q1",
          "type": "mcq",
          "prompt": "La f.é.m. d'auto-induction d'une bobine d'inductance L vaut :",
          "options": [
            "$e = -L \\times di/dt$",
            "$e = L \\times i$",
            "$e = -L/i$",
            "$e = L \\times di/dt$ avec le signe plus"
          ],
          "correctAnswerIndex": 0,
          "explanation": "La loi de Faraday e = −dΦ/dt appliquée au flux propre Φp = L·i donne e = −L·di/dt."
        },
        {
          "id": "terminale_c_physique_l10_auto_induction_p03_q2",
          "type": "mcq",
          "prompt": "Lors de l'établissement du courant, la f.é.m. d'auto-induction agit comme :",
          "options": [
            "Un générateur qui aide l'alimentation",
            "Un générateur en opposition, qui freine la croissance du courant",
            "Une résistance nulle",
            "Un interrupteur ouvert"
          ],
          "correctAnswerIndex": 1,
          "explanation": "La f.é.m. d'auto-induction s'oppose à la variation du courant (loi de Lenz) : à l'établissement, elle freine la croissance."
        },
        {
          "id": "terminale_c_physique_l10_auto_induction_p03_q3",
          "type": "mcq",
          "prompt": "Une bobine traversée par un courant constant de 10 A a une f.é.m. d'auto-induction :",
          "options": [
            "Très grande",
            "Égale à 10 V",
            "Nulle, car di/dt = 0",
            "Égale à L × 10"
          ],
          "correctAnswerIndex": 2,
          "explanation": "Courant constant : di/dt = 0, donc e = −L × 0 = 0, quelle que soit l'intensité."
        },
        {
          "id": "terminale_c_physique_l10_auto_induction_p03_q4",
          "type": "mcq",
          "prompt": "Une bobine de 12 mH, de résistance négligeable, est parcourue par un courant qui décroît à −6 A/s. La f.é.m. d'auto-induction vaut :",
          "options": [
            "−48 mV",
            "−72 mV",
            "0 V",
            "+72 mV"
          ],
          "correctAnswerIndex": 3,
          "explanation": "e = −L·(di/dt) = −0,012 × (−6) = +0,072 V = +72 mV : di/dt négatif donne un e positif."
        },
        {
          "id": "terminale_c_physique_l10_auto_induction_p03_q5",
          "type": "mcq",
          "prompt": "Une bobine de 0,1 H est parcourue par un courant qui décroît à −6 A/s. La f.é.m. d'auto-induction pendant cette décroissance vaut :",
          "options": [
            "+0,6 V",
            "−0,4 V",
            "−0,6 V",
            "0 V"
          ],
          "correctAnswerIndex": 0,
          "explanation": "e = −0,1 × (−6) = +0,6 V : le signe positif traduit le soutien du courant par la bobine."
        },
        {
          "id": "terminale_c_physique_l10_auto_induction_p03_q6",
          "type": "mcq",
          "prompt": "La f.é.m. d'auto-induction est d'autant plus grande que :",
          "options": [
            "Le courant est intense et constant",
            "La variation du courant est rapide (forte pente di/dt)",
            "La résistance est faible",
            "Le circuit est ouvert depuis longtemps"
          ],
          "correctAnswerIndex": 1,
          "explanation": "e = −L·di/dt : seule la rapidité de la variation compte, pas la valeur du courant."
        },
        {
          "id": "terminale_c_physique_l10_auto_induction_p03_relier",
          "type": "match",
          "prompt": "Bobine d'inductance L, e = −L·di/dt : relie chaque situation à la f.é.m. obtenue.",
          "pairs": [
            {
              "left": "Courant constant",
              "right": "e = 0"
            },
            {
              "left": "Courant qui croît",
              "right": "e < 0"
            },
            {
              "left": "Courant qui décroît",
              "right": "e > 0"
            },
            {
              "left": "Rupture brutale du courant",
              "right": "f.é.m. très grande"
            }
          ],
          "explanation": "e = −L·di/dt : un courant constant donne e = 0 ; s'il croît (di/dt > 0), e < 0 ; s'il décroît, e > 0. Une rupture brutale rend di/dt très grand, donc e aussi : c'est l'origine de l'étincelle de rupture."
        }
      ]
    },
    {
      "id": "terminale_c_physique_l10_auto_induction_p04",
      "order": 4,
      "title": "La tension aux bornes d'une bobine",
      "summary": "uAB = r·i + L·di/dt ; inductance pure si r = 0 ; en régime permanent, la bobine se comporte comme une simple résistance.",
      "conceptExplanation": "Une bobine réelle est modélisée par une inductance L en série avec sa résistance interne r ; avec la convention récepteur, uAB = r·i − e.\nEn remplaçant e par −L·(di/dt), on obtient la loi d'Ohm pour une bobine : uAB = r·i + L·(di/dt).\nSi r = 0, la bobine est une inductance pure et uAB = −e = L·(di/dt).\nEn régime continu ou permanent, I est constant : le terme en di/dt disparaît et la bobine se comporte comme une résistance pure, UAB = r·I — c'est pourquoi une bobine ne « bloque » pas le courant continu établi.",
      "keyRule": "u = r·i + L·di/dt ; régime permanent ⇒ u = r·I ; r = 0 ⇒ u = L·di/dt.",
      "formulas": [
        {
          "name": "Tension aux bornes d'une bobine",
          "formula": "u_{AB} = r i + L \\frac{di}{dt}",
          "note": "Avec uAB = r·i − e et e = −L·di/dt."
        }
      ],
      "workedExample": {
        "title": "La tension pour i = 5 − 2,5t",
        "statement": "Une bobine de L = 0,5 H et r = 8 Ω est parcourue par un courant d'intensité i = 5 − 2,5t (en ampères). Détermine la tension à ses bornes, puis sa valeur à t = 1 s.",
        "methodSteps": [
          "La dérivée du courant est constante : di/dt = −2,5 A/s.",
          "u = r·i + L·(di/dt) donne u = 38,75 − 20t.",
          "À t = 1 s : u = 18,75 V."
        ],
        "conclusion": "di/dt = −2,5 A/s, donc u = r·i + L·di/dt = 8(5 − 2,5t) + 0,5 × (−2,5) = 38,75 − 20t (en volts). À t = 1 s : u = 38,75 − 20 = 18,75 V."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "propriete",
          "stepTitle": "La loi d'Ohm pour une bobine",
          "stepTheme": "La loi d'Ohm pour une bobine",
          "stepBadge": "La loi d'Ohm pour une bobine",
          "paragraphText": "La tension aux bornes d'une bobine comporte deux termes : la chute ohmique r·i et le terme d'auto-induction.\nOn écrit uAB = r·i + L·(di/dt), valable à tout instant, en régime transitoire comme en régime permanent.",
          "exercise": {
            "id": "terminale_c_physique_l10_auto_induction_p04_q1",
            "type": "mcq",
            "prompt": "La tension aux bornes d'une bobine (L, r) parcourue par un courant variable i est :",
            "options": [
              "$u = r i + L \\times di/dt$",
              "$u = r i$ dans tous les cas",
              "$u = L \\times i$",
              "$u = r i - L \\times i$"
            ],
            "correctAnswerIndex": 0,
            "explanation": "uAB = r·i − e avec e = −L·di/dt donne uAB = r·i + L·di/dt."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "propriete",
          "stepTitle": "Le cas de l'inductance pure (r = 0)",
          "stepTheme": "Le cas de l'inductance pure (r = 0)",
          "stepBadge": "Le cas de l'inductance pure (r = 0)",
          "paragraphText": "Si la résistance interne est nulle ou négligeable, la bobine est une inductance pure.\nOn a alors uAB = −e, c'est-à-dire uAB = L·(di/dt).",
          "exercise": {
            "id": "terminale_c_physique_l10_auto_induction_p04_q2",
            "type": "mcq",
            "prompt": "Pour une bobine de résistance négligeable, la tension à ses bornes vaut :",
            "options": [
              "u = 0",
              "u = L·di/dt, c'est-à-dire −e",
              "u = r·i",
              "u = L·i"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Avec r = 0, il ne reste que le terme d'auto-induction : u = L·di/dt = −e."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "propriete",
          "stepTitle": "En régime permanent : une simple résistance",
          "stepTheme": "En régime permanent : une simple résistance",
          "stepBadge": "En régime permanent : une simple résistance",
          "paragraphText": "En régime continu ou permanent, l'intensité est constante : le terme L·di/dt est nul.\nLa bobine se comporte alors comme une résistance pure : UAB = r·I.",
          "exercise": {
            "id": "terminale_c_physique_l10_auto_induction_p04_q3",
            "type": "mcq",
            "prompt": "En régime permanent (courant constant), une bobine réelle se comporte comme :",
            "options": [
              "Un circuit ouvert",
              "Un générateur",
              "Une résistance pure : UAB = r·I",
              "Un court-circuit dans tous les cas"
            ],
            "correctAnswerIndex": 2,
            "explanation": "En régime permanent, di/dt = 0 : il reste u = r·I, la bobine se comporte comme une résistance pure. Si de plus r = 0, elle devient un court-circuit."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "exemple",
          "stepTitle": "Un exemple : u = 18,75 V à t = 1 s",
          "stepTheme": "Un exemple : u = 18,75 V à t = 1 s",
          "stepBadge": "Un exemple : u = 18,75 V à t = 1 s",
          "paragraphText": "Pour une bobine d'inductance L = 0,5 H et de résistance r = 8 Ω parcourue par i = 5 − 2,5t, la tension u = r·i + L·di/dt vaut u = 38,75 − 20t.\nÀ la date t = 1 s, elle vaut donc u = 18,75 V.",
          "exercise": {
            "id": "terminale_c_physique_l10_auto_induction_p04_q4",
            "type": "mcq",
            "prompt": "La tension aux bornes d'une bobine (L = 0,5 H ; r = 8 Ω) parcourue par i = 5 − 2,5t, à t = 1 s, vaut :",
            "options": [
              "38,75 V",
              "20 V",
              "2,5 V",
              "18,75 V"
            ],
            "correctAnswerIndex": 3,
            "explanation": "u = 8(5 − 2,5t) + 0,5 × (−2,5) = 38,75 − 20t ; à t = 1 s, u = 18,75 V."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "exemple",
          "stepTitle": "La tension pour i = 0,63t",
          "stepTheme": "La tension pour i = 0,63t",
          "stepBadge": "La tension pour i = 0,63t",
          "paragraphText": "Exemple : une bobine (r = 4 Ω, L = 0,5 H) est parcourue par i = 0,63·t.\nÀ t = 1 s : u = r·i + L·(di/dt) = 4 × 0,63 + 0,5 × 0,63 = 2,835 V, les deux termes contribuant.",
          "exercise": {
            "id": "terminale_c_physique_l10_auto_induction_p04_q5",
            "type": "mcq",
            "prompt": "Une bobine de résistance r = 4 Ω et d'inductance L = 0,5 H est parcourue par un courant i = 0,63t (en ampères). La tension à ses bornes à t = 1 s vaut :",
            "options": [
              "2,835 V",
              "0,63 V",
              "4 V",
              "0,315 V"
            ],
            "correctAnswerIndex": 0,
            "explanation": "u = 4 × 0,63 + 0,5 × 0,63 dans la correction, soit 2,835 V."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "piege",
          "stepTitle": "Ne pas oublier le terme r·i",
          "stepTheme": "Ne pas oublier le terme r·i",
          "stepBadge": "Ne pas oublier le terme r·i",
          "paragraphText": "Piège : pour une bobine réelle, la tension n'est pas seulement le terme d'auto-induction.\nOublier r·i fausse tous les calculs en régime variable ; il ne disparaît que si l'énoncé dit la résistance négligeable.",
          "exercise": {
            "id": "terminale_c_physique_l10_auto_induction_p04_q6",
            "type": "mcq",
            "prompt": "La tension aux bornes d'une bobine réelle en régime variable comprend :",
            "options": [
              "Uniquement le terme L·di/dt",
              "Le terme ohmique r·i et le terme d'auto-induction L·di/dt",
              "Uniquement le terme r·i",
              "Aucun des deux termes"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Pour une bobine réelle, u = r·i + L·di/dt : un terme ohmique et un terme d'auto-induction."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier chaque cas à la tension",
          "stepTheme": "Retenir : relier chaque cas à la tension",
          "stepBadge": "Retenir : relier chaque cas à la tension",
          "paragraphText": "La tension aux bornes d'une bobine change de forme selon le cas étudié.\nAvant de continuer, vérifie que tu sais l'écrire dans chaque cas, de tête.",
          "exercise": {
            "id": "terminale_c_physique_l10_auto_induction_p04_relier",
            "type": "match",
            "prompt": "Bobine d'inductance L et de résistance r parcourue par i : relie chaque cas à la tension à ses bornes.",
            "pairs": [
              {
                "left": "Cas général",
                "right": "u = r·i + L·di/dt"
              },
              {
                "left": "Inductance pure (r = 0)",
                "right": "u = L·di/dt"
              },
              {
                "left": "Régime permanent (I constant)",
                "right": "u = r·I"
              },
              {
                "left": "Terme L·di/dt",
                "right": "La part due à l'auto-induction"
              }
            ],
            "explanation": "u = r·i + L·di/dt : r·i est la chute ohmique, L·di/dt la part d'auto-induction. Si r = 0, u = L·di/dt ; en régime permanent, di/dt = 0 et la bobine se comporte comme une résistance : u = r·I."
          }
        }
      ],
      "exercises": [
        {
          "id": "terminale_c_physique_l10_auto_induction_p04_q1",
          "type": "mcq",
          "prompt": "La tension aux bornes d'une bobine (L, r) parcourue par un courant variable i est :",
          "options": [
            "$u = r i + L \\times di/dt$",
            "$u = r i$ dans tous les cas",
            "$u = L \\times i$",
            "$u = r i - L \\times i$"
          ],
          "correctAnswerIndex": 0,
          "explanation": "uAB = r·i − e avec e = −L·di/dt donne uAB = r·i + L·di/dt."
        },
        {
          "id": "terminale_c_physique_l10_auto_induction_p04_q2",
          "type": "mcq",
          "prompt": "Pour une bobine de résistance négligeable, la tension à ses bornes vaut :",
          "options": [
            "u = 0",
            "u = L·di/dt, c'est-à-dire −e",
            "u = r·i",
            "u = L·i"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Avec r = 0, il ne reste que le terme d'auto-induction : u = L·di/dt = −e."
        },
        {
          "id": "terminale_c_physique_l10_auto_induction_p04_q3",
          "type": "mcq",
          "prompt": "En régime permanent (courant constant), une bobine réelle se comporte comme :",
          "options": [
            "Un circuit ouvert",
            "Un générateur",
            "Une résistance pure : UAB = r·I",
            "Un court-circuit dans tous les cas"
          ],
          "correctAnswerIndex": 2,
          "explanation": "En régime permanent, di/dt = 0 : il reste u = r·I, la bobine se comporte comme une résistance pure. Si de plus r = 0, elle devient un court-circuit."
        },
        {
          "id": "terminale_c_physique_l10_auto_induction_p04_q4",
          "type": "mcq",
          "prompt": "La tension aux bornes d'une bobine (L = 0,5 H ; r = 8 Ω) parcourue par i = 5 − 2,5t, à t = 1 s, vaut :",
          "options": [
            "38,75 V",
            "20 V",
            "2,5 V",
            "18,75 V"
          ],
          "correctAnswerIndex": 3,
          "explanation": "u = 8(5 − 2,5t) + 0,5 × (−2,5) = 38,75 − 20t ; à t = 1 s, u = 18,75 V."
        },
        {
          "id": "terminale_c_physique_l10_auto_induction_p04_q5",
          "type": "mcq",
          "prompt": "Une bobine de résistance r = 4 Ω et d'inductance L = 0,5 H est parcourue par un courant i = 0,63t (en ampères). La tension à ses bornes à t = 1 s vaut :",
          "options": [
            "2,835 V",
            "0,63 V",
            "4 V",
            "0,315 V"
          ],
          "correctAnswerIndex": 0,
          "explanation": "u = 4 × 0,63 + 0,5 × 0,63 dans la correction, soit 2,835 V."
        },
        {
          "id": "terminale_c_physique_l10_auto_induction_p04_q6",
          "type": "mcq",
          "prompt": "La tension aux bornes d'une bobine réelle en régime variable comprend :",
          "options": [
            "Uniquement le terme L·di/dt",
            "Le terme ohmique r·i et le terme d'auto-induction L·di/dt",
            "Uniquement le terme r·i",
            "Aucun des deux termes"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Pour une bobine réelle, u = r·i + L·di/dt : un terme ohmique et un terme d'auto-induction."
        },
        {
          "id": "terminale_c_physique_l10_auto_induction_p04_relier",
          "type": "match",
          "prompt": "Bobine d'inductance L et de résistance r parcourue par i : relie chaque cas à la tension à ses bornes.",
          "pairs": [
            {
              "left": "Cas général",
              "right": "u = r·i + L·di/dt"
            },
            {
              "left": "Inductance pure (r = 0)",
              "right": "u = L·di/dt"
            },
            {
              "left": "Régime permanent (I constant)",
              "right": "u = r·I"
            },
            {
              "left": "Terme L·di/dt",
              "right": "La part due à l'auto-induction"
            }
          ],
          "explanation": "u = r·i + L·di/dt : r·i est la chute ohmique, L·di/dt la part d'auto-induction. Si r = 0, u = L·di/dt ; en régime permanent, di/dt = 0 et la bobine se comporte comme une résistance : u = r·I."
        }
      ]
    },
    {
      "id": "terminale_c_physique_l10_auto_induction_p05",
      "order": 5,
      "title": "L'énergie emmagasinée dans une bobine",
      "summary": "E = ½·L·i² : la puissance reçue se partage entre l'effet Joule (r·i²) et l'énergie magnétique stockée, restituée à la rupture.",
      "conceptExplanation": "La puissance électrique reçue par une bobine est P = uAB·i = r·i² + L·i·(di/dt), qu'on peut réécrire r·i² + d(½·L·i²)/dt.\nLe premier terme est la puissance dissipée par effet Joule ; le second est la puissance emmagasinée par la bobine.\nL'énergie magnétique emmagasinée par une bobine parcourue par un courant i est donc E = ½·L·i².\nExemples : pour L = 1,5 H et I = 2 A, elle vaut E = 3 J, et elle est multipliée par 4 lorsque l'intensité double ; pour L = 0,5 H et i = 0,63 A, elle vaut 9,92 × 10⁻² J.",
      "keyRule": "E = ½·L·i² : proportionnelle au carré du courant — doubler i quadruple l'énergie stockée.",
      "formulas": [
        {
          "name": "Énergie emmagasinée dans une bobine",
          "formula": "E = \\frac{1}{2} L i^2",
          "note": "En joules ; restituée au circuit lors de l'annulation du courant."
        },
        {
          "name": "Puissance reçue par une bobine",
          "formula": "P = r i^2 + \\frac{d}{dt}\\left(\\frac{1}{2} L i^2\\right)",
          "note": "Effet Joule + variation de l'énergie stockée."
        }
      ],
      "workedExample": {
        "title": "Doubler le courant dans une bobine",
        "statement": "Calcule l'énergie emmagasinée dans une bobine de L = 1,5 H parcourue par I = 2 A, et dis ce qu'elle devient si l'intensité double.",
        "methodSteps": [
          "E = ½·L·I² donne 3 J.",
          "Si I passe à 4 A, le terme I² est multiplié par 4.",
          "L'énergie emmagasinée est donc multipliée par 4 : elle passe à 12 J."
        ],
        "conclusion": "E = ½·L·I² = ½ × 1,5 × 2² = 3 J. L'énergie varie comme I² : si l'intensité double, l'énergie est multipliée par 4, soit 12 J."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "propriete",
          "stepTitle": "La formule E = ½·L·i²",
          "stepTheme": "La formule E = ½·L·i²",
          "stepBadge": "La formule E = ½·L·i²",
          "paragraphText": "L'énergie emmagasinée par une bobine ne dépend que de son inductance et du courant qui la traverse à l'instant considéré.\nElle vaut E = ½·L·i², en joules, comme l'énergie cinétique dépend de ½·m·v².",
          "exercise": {
            "id": "terminale_c_physique_l10_auto_induction_p05_q1",
            "type": "mcq",
            "prompt": "L'énergie emmagasinée dans une bobine d'inductance L parcourue par un courant i vaut :",
            "options": [
              "$E = \\frac{1}{2} L i^2$",
              "$E = L \\times i$",
              "$E = \\frac{1}{2} L^2 i$",
              "$E = L i^2$ sans le facteur un demi"
            ],
            "correctAnswerIndex": 0,
            "explanation": "L'énergie emmagasinée dans une bobine vaut E = ½·L·i², en joules."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "propriete",
          "stepTitle": "Le partage de la puissance : Joule et stockage",
          "stepTheme": "Le partage de la puissance : Joule et stockage",
          "stepBadge": "Le partage de la puissance : Joule et stockage",
          "paragraphText": "La puissance reçue P = r·i² + d(½·L·i²)/dt se partage en deux parts.\nLe terme r·i² est dissipé par effet Joule ; l'autre fait varier l'énergie magnétique stockée dans la bobine.",
          "exercise": {
            "id": "terminale_c_physique_l10_auto_induction_p05_q2",
            "type": "mcq",
            "prompt": "Dans la puissance reçue par une bobine, le terme r·i² correspond à :",
            "options": [
              "L'énergie emmagasinée",
              "La puissance dissipée par effet Joule",
              "La f.é.m. d'auto-induction",
              "La puissance du générateur"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Le terme r·i² est la puissance dissipée par effet Joule dans la résistance interne ; l'autre terme fait varier l'énergie stockée."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "propriete",
          "stepTitle": "Doubler le courant quadruple l'énergie",
          "stepTheme": "Doubler le courant quadruple l'énergie",
          "stepBadge": "Doubler le courant quadruple l'énergie",
          "paragraphText": "L'énergie varie comme le carré de l'intensité.\nSi le courant est multiplié par 2, l'énergie stockée est multipliée par 4 ; par 3, elle est multipliée par 9.",
          "exercise": {
            "id": "terminale_c_physique_l10_auto_induction_p05_q3",
            "type": "mcq",
            "prompt": "Si l'intensité du courant dans une bobine double, son énergie emmagasinée est multipliée par :",
            "options": [
              "2",
              "8",
              "4",
              "Elle ne change pas"
            ],
            "correctAnswerIndex": 2,
            "explanation": "E = ½·L·i² : si i devient 2i, E devient ½·L·(2i)² = 4 × ½·L·i²."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "exemple",
          "stepTitle": "Un exemple : E = 3 J",
          "stepTheme": "Un exemple : E = 3 J",
          "stepBadge": "Un exemple : E = 3 J",
          "paragraphText": "Pour une inductance de 1,5 H et un courant de 2 A, l'énergie stockée est déjà de quelques joules.\nOn calcule E = ½ × 1,5 × 2² = 3 J : c'est l'énergie que la bobine restituera si le courant s'annule.",
          "exercise": {
            "id": "terminale_c_physique_l10_auto_induction_p05_q4",
            "type": "mcq",
            "prompt": "L'énergie emmagasinée dans une bobine d'inductance L = 1,5 H parcourue par un courant I = 2 A vaut :",
            "options": [
              "1,5 J",
              "6 J",
              "0,75 J",
              "3 J"
            ],
            "correctAnswerIndex": 3,
            "explanation": "E = ½ × 1,5 × 2² = 3 J."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "exemple",
          "stepTitle": "L'énergie stockée à t = 1 s",
          "stepTheme": "L'énergie stockée à t = 1 s",
          "stepBadge": "L'énergie stockée à t = 1 s",
          "paragraphText": "Exemple : dans une bobine de 0,5 H, le courant croît selon i = 0,63·t : à t = 1 s, il vaut 0,63 A.\nL'énergie emmagasinée vaut alors E = ½ × 0,5 × 0,63² ≈ 9,92 × 10⁻² J.",
          "exercise": {
            "id": "terminale_c_physique_l10_auto_induction_p05_q5",
            "type": "mcq",
            "prompt": "Une bobine d'inductance L = 0,5 H est parcourue par un courant i = 0,63t (en ampères). L'énergie emmagasinée à t = 1 s vaut environ :",
            "options": [
              "9,92 × 10⁻² J",
              "2,835 J",
              "0,63 J",
              "1 J"
            ],
            "correctAnswerIndex": 0,
            "explanation": "E = ½·L·i² avec i(1) = 0,63 A donne 9,92 × 10⁻² J ; 2,835 V est la tension calculée à la question précédente."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "piege",
          "stepTitle": "L'énergie stockée est restituée à la rupture",
          "stepTheme": "L'énergie stockée est restituée à la rupture",
          "stepBadge": "L'énergie stockée est restituée à la rupture",
          "paragraphText": "Piège : l'énergie magnétique n'est pas perdue ; elle est stockée tant que le courant circule.\nQuand le courant s'annule, la bobine la restitue au circuit — d'où les étincelles possibles à l'ouverture si la restitution est brutale.",
          "exercise": {
            "id": "terminale_c_physique_l10_auto_induction_p05_q6",
            "type": "mcq",
            "prompt": "Lorsque le courant s'annule dans une bobine, son énergie emmagasinée :",
            "options": [
              "Disparaît sans effet",
              "Est restituée au circuit (elle peut produire une étincelle à la rupture)",
              "Se transforme en masse",
              "Reste stockée indéfiniment"
            ],
            "correctAnswerIndex": 1,
            "explanation": "L'énergie stockée est rendue au circuit quand le courant s'annule : c'est elle qui entretient brièvement le courant après l'ouverture et peut produire une étincelle de rupture."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier les idées sur l'énergie",
          "stepTheme": "Retenir : relier les idées sur l'énergie",
          "stepBadge": "Retenir : relier les idées sur l'énergie",
          "paragraphText": "Une bobine stocke de l'énergie tant que le courant circule.\nAvant de continuer, vérifie que tu sais relier chaque élément à ce qui lui correspond, de tête.",
          "exercise": {
            "id": "terminale_c_physique_l10_auto_induction_p05_relier",
            "type": "match",
            "prompt": "Énergie d'une bobine d'inductance L parcourue par i : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "E = ½·L·i²",
                "right": "Énergie emmagasinée dans la bobine"
              },
              {
                "left": "On double le courant",
                "right": "L'énergie est multipliée par 4"
              },
              {
                "left": "Terme r·i²",
                "right": "Puissance perdue par effet Joule"
              },
              {
                "left": "Rupture du courant",
                "right": "L'énergie stockée est restituée"
              }
            ],
            "explanation": "E = ½·L·i² : proportionnelle au carré du courant, elle est multipliée par 4 si i double. La puissance reçue se partage entre l'effet Joule r·i² et le stockage. À la rupture, la bobine restitue l'énergie stockée."
          }
        }
      ],
      "exercises": [
        {
          "id": "terminale_c_physique_l10_auto_induction_p05_q1",
          "type": "mcq",
          "prompt": "L'énergie emmagasinée dans une bobine d'inductance L parcourue par un courant i vaut :",
          "options": [
            "$E = \\frac{1}{2} L i^2$",
            "$E = L \\times i$",
            "$E = \\frac{1}{2} L^2 i$",
            "$E = L i^2$ sans le facteur un demi"
          ],
          "correctAnswerIndex": 0,
          "explanation": "L'énergie emmagasinée dans une bobine vaut E = ½·L·i², en joules."
        },
        {
          "id": "terminale_c_physique_l10_auto_induction_p05_q2",
          "type": "mcq",
          "prompt": "Dans la puissance reçue par une bobine, le terme r·i² correspond à :",
          "options": [
            "L'énergie emmagasinée",
            "La puissance dissipée par effet Joule",
            "La f.é.m. d'auto-induction",
            "La puissance du générateur"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Le terme r·i² est la puissance dissipée par effet Joule dans la résistance interne ; l'autre terme fait varier l'énergie stockée."
        },
        {
          "id": "terminale_c_physique_l10_auto_induction_p05_q3",
          "type": "mcq",
          "prompt": "Si l'intensité du courant dans une bobine double, son énergie emmagasinée est multipliée par :",
          "options": [
            "2",
            "8",
            "4",
            "Elle ne change pas"
          ],
          "correctAnswerIndex": 2,
          "explanation": "E = ½·L·i² : si i devient 2i, E devient ½·L·(2i)² = 4 × ½·L·i²."
        },
        {
          "id": "terminale_c_physique_l10_auto_induction_p05_q4",
          "type": "mcq",
          "prompt": "L'énergie emmagasinée dans une bobine d'inductance L = 1,5 H parcourue par un courant I = 2 A vaut :",
          "options": [
            "1,5 J",
            "6 J",
            "0,75 J",
            "3 J"
          ],
          "correctAnswerIndex": 3,
          "explanation": "E = ½ × 1,5 × 2² = 3 J."
        },
        {
          "id": "terminale_c_physique_l10_auto_induction_p05_q5",
          "type": "mcq",
          "prompt": "Une bobine d'inductance L = 0,5 H est parcourue par un courant i = 0,63t (en ampères). L'énergie emmagasinée à t = 1 s vaut environ :",
          "options": [
            "9,92 × 10⁻² J",
            "2,835 J",
            "0,63 J",
            "1 J"
          ],
          "correctAnswerIndex": 0,
          "explanation": "E = ½·L·i² avec i(1) = 0,63 A donne 9,92 × 10⁻² J ; 2,835 V est la tension calculée à la question précédente."
        },
        {
          "id": "terminale_c_physique_l10_auto_induction_p05_q6",
          "type": "mcq",
          "prompt": "Lorsque le courant s'annule dans une bobine, son énergie emmagasinée :",
          "options": [
            "Disparaît sans effet",
            "Est restituée au circuit (elle peut produire une étincelle à la rupture)",
            "Se transforme en masse",
            "Reste stockée indéfiniment"
          ],
          "correctAnswerIndex": 1,
          "explanation": "L'énergie stockée est rendue au circuit quand le courant s'annule : c'est elle qui entretient brièvement le courant après l'ouverture et peut produire une étincelle de rupture."
        },
        {
          "id": "terminale_c_physique_l10_auto_induction_p05_relier",
          "type": "match",
          "prompt": "Énergie d'une bobine d'inductance L parcourue par i : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "E = ½·L·i²",
              "right": "Énergie emmagasinée dans la bobine"
            },
            {
              "left": "On double le courant",
              "right": "L'énergie est multipliée par 4"
            },
            {
              "left": "Terme r·i²",
              "right": "Puissance perdue par effet Joule"
            },
            {
              "left": "Rupture du courant",
              "right": "L'énergie stockée est restituée"
            }
          ],
          "explanation": "E = ½·L·i² : proportionnelle au carré du courant, elle est multipliée par 4 si i double. La puissance reçue se partage entre l'effet Joule r·i² et le stockage. À la rupture, la bobine restitue l'énergie stockée."
        }
      ]
    },
    {
      "id": "terminale_c_physique_l10_auto_induction_p06",
      "order": 6,
      "title": "Déterminations pratiques et étincelle de rupture",
      "summary": "On détermine L par le flux propre ou par la tension u = L·di/dt ; à la rupture du courant, la bobine peut produire une étincelle, que l'on sait atténuer.",
      "conceptExplanation": "Plusieurs voies mènent à l'inductance : par le flux propre (L = Φp/i ; par exemple Φp = L·i = 10⁻³ Wb pour L = 5 mH et i = 0,2 A), ou par la géométrie du solénoïde.\nExemple : un solénoïde de N = 400 spires et de longueur ℓ = 41,2 cm, parcouru par 5 A, crée un champ B = 6,1 × 10⁻³ T ; de résistance négligeable, sa tension est u = L·di/dt : avec L = 10⁻³ H, elle vaut 0,05 V quand le courant croît à 50 A/s et −0,2 V quand il décroît à −200 A/s.\nL'étincelle de rupture : en débranchant brusquement un appareil à bobines, de fortes étincelles apparaissent à la prise — utilisées dans les allumeurs, mais parasites pour la radio.\nOn y remédie en plaçant en parallèle aux bornes de la bobine une résistance et une diode, ou un condensateur aux bornes de l'interrupteur.",
      "keyRule": "L se mesure par Φp/i ou par u/(di/dt) ; à la rupture, la bobine restitue son énergie — parfois en étincelle.",
      "formulas": [
        {
          "name": "Flux propre à partir de L",
          "formula": "\\phi_p = L \\times i",
          "note": "Exemple : 5 mH sous 0,2 A donnent 10⁻³ Wb."
        },
        {
          "name": "Tension d'une inductance pure",
          "formula": "u = L \\frac{di}{dt}",
          "note": "Permet de tracer u(t) à partir de la courbe i(t) d'une bobine de résistance négligeable."
        }
      ],
      "workedExample": {
        "title": "Le flux propre d'une bobine de TP",
        "statement": "Une bobine sans noyau a une inductance L = 5 mH et une résistance r = 2 Ω. Calcule son flux propre quand elle est parcourue par un courant de 0,2 A.",
        "methodSteps": [
          "Par définition de l'inductance, Φp = L·i.",
          "Avec L = 5 × 10⁻³ H et i = 0,2 A, on obtient Φp = 1 × 10⁻³ Wb.",
          "Ce flux ne varie — et n'induit de f.é.m. — que sur les intervalles où le courant visualisé varie."
        ],
        "conclusion": "Φp = L·i = 5 × 10⁻³ × 0,2 = 10⁻³ Wb (la résistance r n'intervient pas dans le flux)."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "exemple",
          "stepTitle": "Un exemple de flux propre : 10⁻³ Wb",
          "stepTheme": "Un exemple de flux propre : 10⁻³ Wb",
          "stepBadge": "Un exemple de flux propre : 10⁻³ Wb",
          "paragraphText": "Exemple : une bobine sans noyau a une inductance de 5 mH.\nParcourue par 0,2 A, son flux propre vaut Φp = L·i = 10⁻³ Wb.",
          "exercise": {
            "id": "terminale_c_physique_l10_auto_induction_p06_q1",
            "type": "mcq",
            "prompt": "Le flux propre d'une bobine d'inductance L = 5 mH parcourue par i = 0,2 A vaut :",
            "options": [
              "10⁻³ Wb",
              "1 Wb",
              "25 × 10⁻³ Wb",
              "0,2 Wb"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Φp = L·i = 5 × 10⁻³ × 0,2 = 10⁻³ Wb."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "exemple",
          "stepTitle": "Le champ d'un solénoïde de 400 spires",
          "stepTheme": "Le champ d'un solénoïde de 400 spires",
          "stepBadge": "Le champ d'un solénoïde de 400 spires",
          "paragraphText": "Exemple : un solénoïde compte 400 spires sur 41,2 cm, parcourues par un courant continu de 5 A.\nSon champ intérieur vaut B = μ₀·(N/ℓ)·I ≈ 6,1 × 10⁻³ T ; on peut en déduire ensuite son flux propre et son inductance.",
          "exercise": {
            "id": "terminale_c_physique_l10_auto_induction_p06_q2",
            "type": "mcq",
            "prompt": "Un solénoïde de 400 spires, long de 41,2 cm, est parcouru par un courant continu de 5 A. Le champ qu'il crée à l'intérieur vaut environ :",
            "options": [
              "3,14 × 10⁻⁵ T",
              "6,1 × 10⁻³ T",
              "3 × 10⁻³ T",
              "1,97 T"
            ],
            "correctAnswerIndex": 1,
            "explanation": "B = μ₀·(N/ℓ)·I = 4π × 10⁻⁷ × (400 / 0,412) × 5 ≈ 6,1 × 10⁻³ T."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "exemple",
          "stepTitle": "La tension aux bornes d'une inductance pure",
          "stepTheme": "La tension aux bornes d'une inductance pure",
          "stepBadge": "La tension aux bornes d'une inductance pure",
          "paragraphText": "La résistance du solénoïde étant négligeable, uAC = L·di/dt : la tension suit la pente du courant.\nAvec L = 10⁻³ H : montée à 50 A/s ⇒ u = 0,05 V ; descente à −200 A/s ⇒ u = −0,2 V.",
          "exercise": {
            "id": "terminale_c_physique_l10_auto_induction_p06_q3",
            "type": "mcq",
            "prompt": "Une bobine d'inductance L = 10⁻³ H, de résistance négligeable, est parcourue par un courant qui décroît rapidement à −200 A/s. La tension à ses bornes vaut :",
            "options": [
              "+0,05 V",
              "0 V",
              "−0,2 V",
              "+0,2 V"
            ],
            "correctAnswerIndex": 2,
            "explanation": "u = L·di/dt = 10⁻³ × (−200) = −0,2 V dans la correction ; +0,05 V correspond à la montée."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "definition",
          "stepTitle": "L'étincelle de rupture",
          "stepTheme": "L'étincelle de rupture",
          "stepBadge": "L'étincelle de rupture",
          "paragraphText": "• Étincelle de rupture : forte étincelle qui apparaît lorsqu'on débranche brusquement des appareils comportant des moteurs, donc des bobines.\nElle provient de la très grande f.é.m. d'auto-induction créée par l'annulation rapide du courant.",
          "exercise": {
            "id": "terminale_c_physique_l10_auto_induction_p06_q4",
            "type": "mcq",
            "prompt": "L'étincelle de rupture observée en débranchant un appareil à moteur est due :",
            "options": [
              "Au champ magnétique terrestre",
              "À un défaut de la prise",
              "À la foudre",
              "À la forte f.é.m. d'auto-induction des bobines lors de l'annulation brusque du courant"
            ],
            "correctAnswerIndex": 3,
            "explanation": "En débranchant brusquement l'appareil, le courant s'annule très vite : di/dt est énorme, donc la f.é.m. d'auto-induction des bobines aussi, ce qui crée l'étincelle."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "propriete",
          "stepTitle": "Les remèdes contre les étincelles parasites",
          "stepTheme": "Les remèdes contre les étincelles parasites",
          "stepBadge": "Les remèdes contre les étincelles parasites",
          "paragraphText": "On peut atténuer le phénomène, gênant pour les moteurs et les récepteurs radio.\nOn place en parallèle aux bornes de la bobine une résistance et une diode, ou un condensateur aux bornes de l'interrupteur.",
          "exercise": {
            "id": "terminale_c_physique_l10_auto_induction_p06_q5",
            "type": "mcq",
            "prompt": "Pour supprimer les étincelles de rupture parasites, on peut placer :",
            "options": [
              "Une résistance et une diode en parallèle aux bornes de la bobine, ou un condensateur aux bornes de l'interrupteur",
              "Un fusible plus gros",
              "Un aimant près de l'interrupteur",
              "Rien : le phénomène est inévitable"
            ],
            "correctAnswerIndex": 0,
            "explanation": "La diode et la résistance offrent un chemin au courant de la bobine ; le condensateur absorbe l'énergie restituée au lieu de laisser jaillir l'étincelle."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "propriete",
          "stepTitle": "Les étincelles provoquent des parasites radio",
          "stepTheme": "Les étincelles provoquent des parasites radio",
          "stepBadge": "Les étincelles provoquent des parasites radio",
          "paragraphText": "Les étincelles de rupture provoquent des ondes électromagnétiques interceptées par l'antenne des récepteurs radio.\nÀ l'inverse, le même phénomène est exploité utilement dans les allumeurs.",
          "exercise": {
            "id": "terminale_c_physique_l10_auto_induction_p06_q6",
            "type": "mcq",
            "prompt": "Les étincelles de rupture sont gênantes pour les récepteurs radio car elles :",
            "options": [
              "Coupent l'alimentation",
              "Provoquent des ondes électromagnétiques captées par l'antenne",
              "Aimantent les haut-parleurs",
              "Font fondre les fusibles"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Une étincelle émet des ondes électromagnétiques, qui sont captées par l'antenne des récepteurs radio et créent des parasites."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier les notions pratiques",
          "stepTheme": "Retenir : relier les notions pratiques",
          "stepBadge": "Retenir : relier les notions pratiques",
          "paragraphText": "Cette mini-leçon montre comment mesurer L et pourquoi des étincelles apparaissent.\nAvant de continuer, vérifie que tu sais relier chaque élément à ce qui lui correspond, de tête.",
          "exercise": {
            "id": "terminale_c_physique_l10_auto_induction_p06_relier",
            "type": "match",
            "prompt": "Bobines en pratique : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "Φp = L·i",
                "right": "Flux propre d'une bobine"
              },
              {
                "left": "u = L·di/dt",
                "right": "Tension aux bornes d'une inductance pure"
              },
              {
                "left": "Étincelle de rupture",
                "right": "Débranchement brusque d'un moteur"
              },
              {
                "left": "Étincelles parasites",
                "right": "Perturbent les récepteurs radio"
              }
            ],
            "explanation": "Le flux propre vaut Φp = L·i ; pour une inductance pure, u = L·di/dt suit la pente du courant. Débrancher brusquement un appareil à bobine provoque une étincelle de rupture, dont les ondes perturbent les récepteurs radio."
          }
        }
      ],
      "exercises": [
        {
          "id": "terminale_c_physique_l10_auto_induction_p06_q1",
          "type": "mcq",
          "prompt": "Le flux propre d'une bobine d'inductance L = 5 mH parcourue par i = 0,2 A vaut :",
          "options": [
            "10⁻³ Wb",
            "1 Wb",
            "25 × 10⁻³ Wb",
            "0,2 Wb"
          ],
          "correctAnswerIndex": 0,
          "explanation": "Φp = L·i = 5 × 10⁻³ × 0,2 = 10⁻³ Wb."
        },
        {
          "id": "terminale_c_physique_l10_auto_induction_p06_q2",
          "type": "mcq",
          "prompt": "Un solénoïde de 400 spires, long de 41,2 cm, est parcouru par un courant continu de 5 A. Le champ qu'il crée à l'intérieur vaut environ :",
          "options": [
            "3,14 × 10⁻⁵ T",
            "6,1 × 10⁻³ T",
            "3 × 10⁻³ T",
            "1,97 T"
          ],
          "correctAnswerIndex": 1,
          "explanation": "B = μ₀·(N/ℓ)·I = 4π × 10⁻⁷ × (400 / 0,412) × 5 ≈ 6,1 × 10⁻³ T."
        },
        {
          "id": "terminale_c_physique_l10_auto_induction_p06_q3",
          "type": "mcq",
          "prompt": "Une bobine d'inductance L = 10⁻³ H, de résistance négligeable, est parcourue par un courant qui décroît rapidement à −200 A/s. La tension à ses bornes vaut :",
          "options": [
            "+0,05 V",
            "0 V",
            "−0,2 V",
            "+0,2 V"
          ],
          "correctAnswerIndex": 2,
          "explanation": "u = L·di/dt = 10⁻³ × (−200) = −0,2 V dans la correction ; +0,05 V correspond à la montée."
        },
        {
          "id": "terminale_c_physique_l10_auto_induction_p06_q4",
          "type": "mcq",
          "prompt": "L'étincelle de rupture observée en débranchant un appareil à moteur est due :",
          "options": [
            "Au champ magnétique terrestre",
            "À un défaut de la prise",
            "À la foudre",
            "À la forte f.é.m. d'auto-induction des bobines lors de l'annulation brusque du courant"
          ],
          "correctAnswerIndex": 3,
          "explanation": "En débranchant brusquement l'appareil, le courant s'annule très vite : di/dt est énorme, donc la f.é.m. d'auto-induction des bobines aussi, ce qui crée l'étincelle."
        },
        {
          "id": "terminale_c_physique_l10_auto_induction_p06_q5",
          "type": "mcq",
          "prompt": "Pour supprimer les étincelles de rupture parasites, on peut placer :",
          "options": [
            "Une résistance et une diode en parallèle aux bornes de la bobine, ou un condensateur aux bornes de l'interrupteur",
            "Un fusible plus gros",
            "Un aimant près de l'interrupteur",
            "Rien : le phénomène est inévitable"
          ],
          "correctAnswerIndex": 0,
          "explanation": "La diode et la résistance offrent un chemin au courant de la bobine ; le condensateur absorbe l'énergie restituée au lieu de laisser jaillir l'étincelle."
        },
        {
          "id": "terminale_c_physique_l10_auto_induction_p06_q6",
          "type": "mcq",
          "prompt": "Les étincelles de rupture sont gênantes pour les récepteurs radio car elles :",
          "options": [
            "Coupent l'alimentation",
            "Provoquent des ondes électromagnétiques captées par l'antenne",
            "Aimantent les haut-parleurs",
            "Font fondre les fusibles"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Une étincelle émet des ondes électromagnétiques, qui sont captées par l'antenne des récepteurs radio et créent des parasites."
        },
        {
          "id": "terminale_c_physique_l10_auto_induction_p06_relier",
          "type": "match",
          "prompt": "Bobines en pratique : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "Φp = L·i",
              "right": "Flux propre d'une bobine"
            },
            {
              "left": "u = L·di/dt",
              "right": "Tension aux bornes d'une inductance pure"
            },
            {
              "left": "Étincelle de rupture",
              "right": "Débranchement brusque d'un moteur"
            },
            {
              "left": "Étincelles parasites",
              "right": "Perturbent les récepteurs radio"
            }
          ],
          "explanation": "Le flux propre vaut Φp = L·i ; pour une inductance pure, u = L·di/dt suit la pente du courant. Débrancher brusquement un appareil à bobine provoque une étincelle de rupture, dont les ondes perturbent les récepteurs radio."
        }
      ]
    }
  ]
};
