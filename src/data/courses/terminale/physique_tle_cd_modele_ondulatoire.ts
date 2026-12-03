import type { CurriculumChapter } from '../../../lib/curriculum/types';

// Leçon reprise de ecole-ci.org — « Leçon 16 : Modèle ondulatoire de la lumière » (Terminale C/D ; format v2 : mini-leçons de 5 à 8 étapes).
// Source : https://lyc.ecole-ci.org/course/view.php?id=1319
export const PHYSIQUE_TLE_CD_L16_MODELE_ONDULATOIRE: CurriculumChapter = {
  "id": "terminale_c_physique_l16_modele_ondulatoire",
  "subjectId": "physique_chimie",
  "gradeLevel": "terminale_c",
  "alsoForGrades": [
    "terminale_d"
  ],
  "order": 16,
  "title": "Leçon 16 : Modèle ondulatoire de la lumière",
  "summary": "La diffraction et les interférences prouvent le caractère ondulatoire de la lumière : écart angulaire θ = λ/a, interfrange i = λD/a, et une onde électromagnétique de célérité c dans le vide.",
  "contentVersion": 2,
  "source": "https://lyc.ecole-ci.org/course/view.php?id=1319",
  "points": [
    {
      "id": "terminale_c_physique_l16_modele_ondulatoire_p01",
      "order": 1,
      "title": "Le phénomène de diffraction",
      "summary": "Un faisceau qui traverse un orifice étroit s'étale : c'est la diffraction, manifestation caractéristique des ondes, sensible quand l'ouverture est de l'ordre de λ.",
      "conceptExplanation": "En considérant le modèle du rayon lumineux, on pourrait penser « extraire » un rayon en dirigeant un faisceau sur un orifice très étroit ; mais le faisceau s'étale à la traversée de l'orifice.\nC'est une manifestation du phénomène de diffraction, caractéristique des ondes.\nCe phénomène se manifeste lorsque les dimensions d'une ouverture ou d'un obstacle sont inférieures ou de l'ordre de grandeur de la longueur d'onde.\nDeux remarques : plus l'ouverture est petite, plus le phénomène de diffraction est marqué ; et la diffraction met en défaut le principe de propagation rectiligne de la lumière dans un milieu homogène.",
      "keyRule": "Diffraction ⇔ ouverture ou obstacle de dimension ≲ λ ; elle signe le caractère ondulatoire.",
      "formulas": [],
      "workedExample": {
        "title": "Compléter une phrase sur la diffraction",
        "statement": "Une fente de largeur a est éclairée par un laser ; sur l'écran, la tache lumineuse est élargie. Complète : « Le phénomène observé sur l'écran s'appelle ………. ; son importance est liée au rapport de la largeur a de la fente sur la …………… ».",
        "methodSteps": [
          "L'étalement du faisceau laser après la fente est le phénomène étudié dans toute la leçon.",
          "Il est d'autant plus important que la fente est étroite devant la longueur d'onde.",
          "La solution complète : la diffraction ; la longueur d'onde."
        ],
        "conclusion": "« Le phénomène observé sur l'écran s'appelle la diffraction ; son importance est liée au rapport de la largeur a de la fente sur la longueur d'onde λ »."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "definition",
          "stepTitle": "Un faisceau qui s'étale",
          "stepTheme": "Un faisceau qui s'étale",
          "stepBadge": "Un faisceau qui s'étale",
          "paragraphText": "• Diffraction : étalement d'un faisceau lumineux à la traversée d'un orifice étroit ou au passage d'un obstacle fin.\nLe faisceau ressort élargi, avec une tache centrale encadrée de zones sombres et de taches secondaires.",
          "exercise": {
            "id": "terminale_c_physique_l16_modele_ondulatoire_p01_q1",
            "type": "mcq",
            "prompt": "Le phénomène par lequel un faisceau lumineux s'étale en traversant un orifice étroit s'appelle :",
            "options": [
              "La diffraction",
              "La réfraction",
              "La réflexion",
              "La dispersion par un prisme"
            ],
            "correctAnswerIndex": 0,
            "explanation": "L'étalement d'un faisceau à la traversée d'un orifice étroit est la diffraction."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "propriete",
          "stepTitle": "La condition : une ouverture de l'ordre de λ",
          "stepTheme": "La condition : une ouverture de l'ordre de λ",
          "stepBadge": "La condition : une ouverture de l'ordre de λ",
          "paragraphText": "La diffraction ne devient notable que si l'ouverture est comparable à la longueur d'onde.\nPour la lumière visible (λ de quelques centaines de nanomètres), il faut donc des fentes ou des fils de quelques dixièmes de millimètre au plus.",
          "exercise": {
            "id": "terminale_c_physique_l16_modele_ondulatoire_p01_q2",
            "type": "mcq",
            "prompt": "Le phénomène de diffraction se manifeste lorsque les dimensions de l'ouverture ou de l'obstacle sont :",
            "options": [
              "Très supérieures à la longueur d'onde",
              "Inférieures ou de l'ordre de grandeur de la longueur d'onde",
              "Égales à la distance à l'écran",
              "Indépendantes de la longueur d'onde"
            ],
            "correctAnswerIndex": 1,
            "explanation": "La diffraction n'est notable que si l'ouverture (ou l'obstacle) a une taille inférieure ou de l'ordre de la longueur d'onde."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "propriete",
          "stepTitle": "Une signature des ondes",
          "stepTheme": "Une signature des ondes",
          "stepBadge": "Une signature des ondes",
          "paragraphText": "La diffraction est caractéristique des ondes : seuls les phénomènes ondulatoires se comportent ainsi aux petites ouvertures.\nSon observation pour la lumière est donc un argument direct en faveur du modèle ondulatoire.",
          "exercise": {
            "id": "terminale_c_physique_l16_modele_ondulatoire_p01_q3",
            "type": "mcq",
            "prompt": "La diffraction de la lumière constitue une preuve de :",
            "options": [
              "Son caractère corpusculaire",
              "Sa propagation uniquement dans le vide",
              "Son caractère ondulatoire",
              "L'existence de l'éther"
            ],
            "correctAnswerIndex": 2,
            "explanation": "Seules les ondes se diffractent : la diffraction de la lumière prouve son caractère ondulatoire."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "propriete",
          "stepTitle": "Plus l'ouverture est petite, plus c'est marqué",
          "stepTheme": "Plus l'ouverture est petite, plus c'est marqué",
          "stepBadge": "Plus l'ouverture est petite, plus c'est marqué",
          "paragraphText": "Plus l'ouverture est petite, plus l'étalement est grand.\nExpérience : avec une fente plus étroite (a₃ < a₁), la tache centrale s'élargit (L₃ > L₁).",
          "exercise": {
            "id": "terminale_c_physique_l16_modele_ondulatoire_p01_q4",
            "type": "mcq",
            "prompt": "Quand on rétrécit la fente dans l'expérience de diffraction, la tache centrale sur l'écran :",
            "options": [
              "Rétrécit",
              "Disparaît",
              "Ne change pas",
              "S'élargit : le phénomène est plus marqué"
            ],
            "correctAnswerIndex": 3,
            "explanation": "Plus la fente est étroite, plus la diffraction est marquée : la tache centrale s'élargit (L = 2λD/a augmente quand a diminue)."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "propriete",
          "stepTitle": "La propagation rectiligne mise en défaut",
          "stepTheme": "La propagation rectiligne mise en défaut",
          "stepBadge": "La propagation rectiligne mise en défaut",
          "paragraphText": "Si la lumière suivait strictement des rayons droits, l'écran ne recevrait que l'image géométrique de l'ouverture.\nL'étalement observé contredit cette prédiction : la diffraction met en défaut la propagation rectiligne.",
          "exercise": {
            "id": "terminale_c_physique_l16_modele_ondulatoire_p01_q5",
            "type": "mcq",
            "prompt": "La diffraction met en défaut :",
            "options": [
              "Le principe de propagation rectiligne de la lumière dans un milieu homogène",
              "La conservation de l'énergie",
              "La loi de la réfraction",
              "Le principe d'inertie"
            ],
            "correctAnswerIndex": 0,
            "explanation": "La lumière diffractée ne va plus tout droit : le principe de propagation rectiligne est mis en défaut."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "piege",
          "stepTitle": "Fente ou trou : pas la même figure",
          "stepTheme": "Fente ou trou : pas la même figure",
          "stepBadge": "Fente ou trou : pas la même figure",
          "paragraphText": "Piège : la figure de diffraction dépend de la forme de l'ouverture — une fente donne des franges parallèles, un trou circulaire donne des anneaux.\nOn distingue donc la diffraction par un trou et la diffraction par une fente.",
          "exercise": {
            "id": "terminale_c_physique_l16_modele_ondulatoire_p01_q6",
            "type": "mcq",
            "prompt": "La figure de diffraction observée sur l'écran dépend :",
            "options": [
              "Uniquement de la couleur",
              "De la forme et de la taille de l'ouverture (fente, trou…)",
              "Uniquement de la puissance du laser",
              "De la température"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Une fente donne des taches alignées, un trou circulaire des anneaux : la figure dépend de la forme et de la taille de l'ouverture."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier les idées de la diffraction",
          "stepTheme": "Retenir : relier les idées de la diffraction",
          "stepBadge": "Retenir : relier les idées de la diffraction",
          "paragraphText": "La diffraction est la première preuve que la lumière est une onde.\nAvant de continuer, vérifie que tu sais relier chaque élément à ce qui lui correspond, de tête.",
          "exercise": {
            "id": "terminale_c_physique_l16_modele_ondulatoire_p01_relier",
            "type": "match",
            "prompt": "Diffraction de la lumière : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "Diffraction",
                "right": "Étalement de la lumière après une ouverture"
              },
              {
                "left": "Condition pour l'observer",
                "right": "Ouverture de l'ordre de λ"
              },
              {
                "left": "Ouverture plus petite",
                "right": "Étalement plus grand"
              },
              {
                "left": "Fente fine",
                "right": "Taches alignées perpendiculairement à la fente"
              }
            ],
            "explanation": "La diffraction est l'étalement d'un faisceau à travers une ouverture ou autour d'un obstacle de taille comparable à λ ; plus l'ouverture est petite, plus l'étalement est grand. Une fente donne des taches alignées perpendiculairement à elle. C'est une signature ondulatoire."
          }
        }
      ],
      "exercises": [
        {
          "id": "terminale_c_physique_l16_modele_ondulatoire_p01_q1",
          "type": "mcq",
          "prompt": "Le phénomène par lequel un faisceau lumineux s'étale en traversant un orifice étroit s'appelle :",
          "options": [
            "La diffraction",
            "La réfraction",
            "La réflexion",
            "La dispersion par un prisme"
          ],
          "correctAnswerIndex": 0,
          "explanation": "L'étalement d'un faisceau à la traversée d'un orifice étroit est la diffraction."
        },
        {
          "id": "terminale_c_physique_l16_modele_ondulatoire_p01_q2",
          "type": "mcq",
          "prompt": "Le phénomène de diffraction se manifeste lorsque les dimensions de l'ouverture ou de l'obstacle sont :",
          "options": [
            "Très supérieures à la longueur d'onde",
            "Inférieures ou de l'ordre de grandeur de la longueur d'onde",
            "Égales à la distance à l'écran",
            "Indépendantes de la longueur d'onde"
          ],
          "correctAnswerIndex": 1,
          "explanation": "La diffraction n'est notable que si l'ouverture (ou l'obstacle) a une taille inférieure ou de l'ordre de la longueur d'onde."
        },
        {
          "id": "terminale_c_physique_l16_modele_ondulatoire_p01_q3",
          "type": "mcq",
          "prompt": "La diffraction de la lumière constitue une preuve de :",
          "options": [
            "Son caractère corpusculaire",
            "Sa propagation uniquement dans le vide",
            "Son caractère ondulatoire",
            "L'existence de l'éther"
          ],
          "correctAnswerIndex": 2,
          "explanation": "Seules les ondes se diffractent : la diffraction de la lumière prouve son caractère ondulatoire."
        },
        {
          "id": "terminale_c_physique_l16_modele_ondulatoire_p01_q4",
          "type": "mcq",
          "prompt": "Quand on rétrécit la fente dans l'expérience de diffraction, la tache centrale sur l'écran :",
          "options": [
            "Rétrécit",
            "Disparaît",
            "Ne change pas",
            "S'élargit : le phénomène est plus marqué"
          ],
          "correctAnswerIndex": 3,
          "explanation": "Plus la fente est étroite, plus la diffraction est marquée : la tache centrale s'élargit (L = 2λD/a augmente quand a diminue)."
        },
        {
          "id": "terminale_c_physique_l16_modele_ondulatoire_p01_q5",
          "type": "mcq",
          "prompt": "La diffraction met en défaut :",
          "options": [
            "Le principe de propagation rectiligne de la lumière dans un milieu homogène",
            "La conservation de l'énergie",
            "La loi de la réfraction",
            "Le principe d'inertie"
          ],
          "correctAnswerIndex": 0,
          "explanation": "La lumière diffractée ne va plus tout droit : le principe de propagation rectiligne est mis en défaut."
        },
        {
          "id": "terminale_c_physique_l16_modele_ondulatoire_p01_q6",
          "type": "mcq",
          "prompt": "La figure de diffraction observée sur l'écran dépend :",
          "options": [
            "Uniquement de la couleur",
            "De la forme et de la taille de l'ouverture (fente, trou…)",
            "Uniquement de la puissance du laser",
            "De la température"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Une fente donne des taches alignées, un trou circulaire des anneaux : la figure dépend de la forme et de la taille de l'ouverture."
        },
        {
          "id": "terminale_c_physique_l16_modele_ondulatoire_p01_relier",
          "type": "match",
          "prompt": "Diffraction de la lumière : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "Diffraction",
              "right": "Étalement de la lumière après une ouverture"
            },
            {
              "left": "Condition pour l'observer",
              "right": "Ouverture de l'ordre de λ"
            },
            {
              "left": "Ouverture plus petite",
              "right": "Étalement plus grand"
            },
            {
              "left": "Fente fine",
              "right": "Taches alignées perpendiculairement à la fente"
            }
          ],
          "explanation": "La diffraction est l'étalement d'un faisceau à travers une ouverture ou autour d'un obstacle de taille comparable à λ ; plus l'ouverture est petite, plus l'étalement est grand. Une fente donne des taches alignées perpendiculairement à elle. C'est une signature ondulatoire."
        }
      ]
    },
    {
      "id": "terminale_c_physique_l16_modele_ondulatoire_p02",
      "order": 2,
      "title": "Diffraction par une fente : θ = λ/a et tache centrale L = 2λD/a",
      "summary": "L'écart angulaire θ vaut λ/a ; la tache centrale, large de L = 2λD/a, permet de mesurer une longueur d'onde ou une largeur de fente.",
      "conceptExplanation": "L'écart angulaire θc est l'angle sous lequel on voit la moitié de la tache centrale de diffraction ; son expression est θc = λ/a.\nPar l'approximation des petits angles (tan θc ≈ θc), la demi-largeur de la tache vaut L/2 = D·θc, d'où la largeur de la tache centrale L = 2λD/a.\nExemple : une fente de 0,10 mm, un laser de 632,8 nm et un écran à 2,0 m donnent une tache centrale de 2,5 cm.\nLa relation sert aussi à mesurer : une tache de 12,6 mm obtenue avec une fente de 0,200 mm à 2,00 m donne θ = 3,15 × 10⁻³ rad et λ = 630 nm ; avec une même fente, des taches de 3,2 cm (λ = 543 nm) et 4,0 cm donnent λ₀ = 679 nm pour un pointeur rouge, dans l'intervalle 660–680 nm de sa notice.",
      "keyRule": "θ = λ/a (rad) ; L = 2λD/a : la tache grandit avec λ et D, et rétrécit quand a grandit.",
      "formulas": [
        {
          "name": "Écart angulaire de diffraction (fente)",
          "formula": "\\theta = \\frac{\\lambda}{a}",
          "note": "Angle en radians, sous lequel on voit la moitié de la tache centrale."
        },
        {
          "name": "Largeur de la tache centrale",
          "formula": "L = \\frac{2\\lambda D}{a}",
          "note": "Avec tan θ ≈ θ pour les petits angles."
        }
      ],
      "workedExample": {
        "title": "Une tache de 2,5 cm",
        "statement": "Une fente de largeur a = 0,10 mm est éclairée par un laser de longueur d'onde λ = 632,8 nm ; l'écran est à D = 2,0 m. Calcule l'écart angulaire et la largeur de la tache centrale.",
        "methodSteps": [
          "Écart angulaire : θc = λ/a.",
          "Largeur de la tache : L = 2λD/a, le double du produit de θc par D.",
          "La solution obtient L = 2,5 × 10⁻² m."
        ],
        "conclusion": "θ = λ/a = 632,8 × 10⁻⁹ / 0,10 × 10⁻³ ≈ 6,3 × 10⁻³ rad ; L = 2λD/a = 2 × 6,33 × 10⁻³ × 2,0 ≈ 2,5 × 10⁻² m = 2,5 cm."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "definition",
          "stepTitle": "L'écart angulaire θc",
          "stepTheme": "L'écart angulaire θc",
          "stepBadge": "L'écart angulaire θc",
          "paragraphText": "• Écart angulaire θc : angle sous lequel on voit la moitié de la tache centrale de diffraction, depuis la fente.\nIl se mesure en radians.",
          "exercise": {
            "id": "terminale_c_physique_l16_modele_ondulatoire_p02_q1",
            "type": "mcq",
            "prompt": "L'écart angulaire θc de diffraction est l'angle sous lequel on voit :",
            "options": [
              "La moitié de la tache centrale de diffraction",
              "Toute la figure de diffraction",
              "La fente elle-même",
              "L'écran entier"
            ],
            "correctAnswerIndex": 0,
            "explanation": "θc est l'angle, vu depuis la fente, entre le centre et le bord de la tache centrale : il correspond à la moitié de cette tache."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "propriete",
          "stepTitle": "L'expression θ = λ/a",
          "stepTheme": "L'expression θ = λ/a",
          "stepBadge": "L'expression θ = λ/a",
          "paragraphText": "Pour une fente de largeur a, l'écart angulaire ne dépend que du rapport de la longueur d'onde à la largeur.\nIl est d'autant plus grand que la fente est étroite ou la longueur d'onde grande.",
          "exercise": {
            "id": "terminale_c_physique_l16_modele_ondulatoire_p02_q2",
            "type": "mcq",
            "prompt": "L'écart angulaire de diffraction par une fente de largeur a vaut :",
            "options": [
              "θ = a/λ",
              "θ = λ/a",
              "θ = λ × a",
              "θ = D/a"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Pour une fente de largeur a, l'écart angulaire vaut θ = λ/a (en radians)."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "propriete",
          "stepTitle": "La largeur de la tache centrale L = 2λD/a",
          "stepTheme": "La largeur de la tache centrale L = 2λD/a",
          "stepBadge": "La largeur de la tache centrale L = 2λD/a",
          "paragraphText": "La géométrie donne tan θc = (L/2)/D ; aux petits angles, tan θc ≈ θc = λ/a.\nEn combinant, la tache centrale mesure L = 2λD/a.",
          "exercise": {
            "id": "terminale_c_physique_l16_modele_ondulatoire_p02_q3",
            "type": "mcq",
            "prompt": "La largeur L de la tache centrale de diffraction (fente a, écran à D) est :",
            "options": [
              "L = λD/a",
              "L = λa/D",
              "L = 2λD/a",
              "L = 2aD/λ"
            ],
            "correctAnswerIndex": 2,
            "explanation": "tan θ = (L/2)/D ≈ θ = λ/a, donc L = 2λD/a."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "exemple",
          "stepTitle": "Mesurer λ avec une tache : 630 nm",
          "stepTheme": "Mesurer λ avec une tache : 630 nm",
          "stepBadge": "Mesurer λ avec une tache : 630 nm",
          "paragraphText": "Exemple : une tache de largeur l = 12,6 mm est obtenue avec D = 2,00 m et a = 0,200 mm.\nL'angle vaut θ = l/(2D) = 3,15 × 10⁻³ rad, et λ = θ × a donne 630 nm : une mesure complète de longueur d'onde par la diffraction.",
          "exercise": {
            "id": "terminale_c_physique_l16_modele_ondulatoire_p02_q4",
            "type": "mcq",
            "prompt": "Une fente de largeur a = 0,200 mm, éclairée par un laser, donne sur un écran à D = 2,00 m une tache centrale de 12,6 mm. La longueur d'onde du laser vaut :",
            "options": [
              "543 nm",
              "679 nm",
              "750 nm",
              "630 nm"
            ],
            "correctAnswerIndex": 3,
            "explanation": "θ = l/(2D) = 12,6 × 10⁻³ / 4,00 = 3,15 × 10⁻³ rad ; λ = θ × a = 3,15 × 10⁻³ × 0,200 × 10⁻³ = 6,30 × 10⁻⁷ m = 630 nm."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "exemple",
          "stepTitle": "Le pointeur laser de la situation : λ₀ = 679 nm",
          "stepTheme": "Le pointeur laser de la situation : λ₀ = 679 nm",
          "stepBadge": "Le pointeur laser de la situation : λ₀ = 679 nm",
          "paragraphText": "À fente et distance égales, la largeur de la tache est proportionnelle à λ : L₂/L₁ = λ₀/λ₁.\nAvec L₁ = 3,2 cm pour 543 nm et L₂ = 4,0 cm, on obtient λ₀ ≈ 679 nm, compatible avec la notice du pointeur (rouge, entre 660 et 680 nm).",
          "exercise": {
            "id": "terminale_c_physique_l16_modele_ondulatoire_p02_q5",
            "type": "mcq",
            "prompt": "La longueur d'onde du pointeur, déduite des taches de 3,2 cm (à 543 nm) et 4,0 cm, vaut environ :",
            "options": [
              "679 nm, dans l'intervalle 660–680 nm de la notice",
              "543 nm",
              "434 nm",
              "850 nm"
            ],
            "correctAnswerIndex": 0,
            "explanation": "À fente et distance égales, L est proportionnelle à λ : λ₀ = λ₁ × L₂/L₁ = 543 × 4,0/3,2 ≈ 679 nm."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "propriete",
          "stepTitle": "Cas du trou circulaire : θ = 1,22 λ/a",
          "stepTheme": "Cas du trou circulaire : θ = 1,22 λ/a",
          "stepBadge": "Cas du trou circulaire : θ = 1,22 λ/a",
          "paragraphText": "Pour un trou circulaire de diamètre a, le résultat est analogue : l'écart angulaire vaut 1,22 λ/a.\nLe facteur 1,22 vient de la géométrie circulaire de l'ouverture.",
          "exercise": {
            "id": "terminale_c_physique_l16_modele_ondulatoire_p02_q6",
            "type": "mcq",
            "prompt": "Pour un trou circulaire de diamètre a, l'écart angulaire de diffraction vaut :",
            "options": [
              "θ = λ/a",
              "θ = 1,22 λ/a",
              "θ = 2λ/a",
              "θ = λ/(2a)"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Pour un trou circulaire, θ = 1,22 λ/a (le facteur 1,22 vient de la forme circulaire)."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier les formules de la diffraction",
          "stepTheme": "Retenir : relier les formules de la diffraction",
          "stepBadge": "Retenir : relier les formules de la diffraction",
          "paragraphText": "Deux formules suffisent pour exploiter une figure de diffraction par une fente.\nAvant de continuer, vérifie que tu sais ce que donne chacune, de tête.",
          "exercise": {
            "id": "terminale_c_physique_l16_modele_ondulatoire_p02_relier",
            "type": "match",
            "prompt": "Diffraction par une fente de largeur a, écran à la distance D : relie chaque grandeur à son expression.",
            "pairs": [
              {
                "left": "Écart angulaire θ (fente)",
                "right": "λ/a"
              },
              {
                "left": "Largeur L de la tache centrale",
                "right": "2λD/a"
              },
              {
                "left": "Écart angulaire (trou circulaire)",
                "right": "1,22·λ/a"
              },
              {
                "left": "Si λ augmente",
                "right": "La tache s'élargit"
              }
            ],
            "explanation": "Pour une fente, θ = λ/a et, aux petits angles, L = 2λD/a : la tache grandit avec λ et D et rétrécit quand a augmente. Pour un trou circulaire de diamètre a, θ = 1,22·λ/a."
          }
        }
      ],
      "exercises": [
        {
          "id": "terminale_c_physique_l16_modele_ondulatoire_p02_q1",
          "type": "mcq",
          "prompt": "L'écart angulaire θc de diffraction est l'angle sous lequel on voit :",
          "options": [
            "La moitié de la tache centrale de diffraction",
            "Toute la figure de diffraction",
            "La fente elle-même",
            "L'écran entier"
          ],
          "correctAnswerIndex": 0,
          "explanation": "θc est l'angle, vu depuis la fente, entre le centre et le bord de la tache centrale : il correspond à la moitié de cette tache."
        },
        {
          "id": "terminale_c_physique_l16_modele_ondulatoire_p02_q2",
          "type": "mcq",
          "prompt": "L'écart angulaire de diffraction par une fente de largeur a vaut :",
          "options": [
            "θ = a/λ",
            "θ = λ/a",
            "θ = λ × a",
            "θ = D/a"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Pour une fente de largeur a, l'écart angulaire vaut θ = λ/a (en radians)."
        },
        {
          "id": "terminale_c_physique_l16_modele_ondulatoire_p02_q3",
          "type": "mcq",
          "prompt": "La largeur L de la tache centrale de diffraction (fente a, écran à D) est :",
          "options": [
            "L = λD/a",
            "L = λa/D",
            "L = 2λD/a",
            "L = 2aD/λ"
          ],
          "correctAnswerIndex": 2,
          "explanation": "tan θ = (L/2)/D ≈ θ = λ/a, donc L = 2λD/a."
        },
        {
          "id": "terminale_c_physique_l16_modele_ondulatoire_p02_q4",
          "type": "mcq",
          "prompt": "Une fente de largeur a = 0,200 mm, éclairée par un laser, donne sur un écran à D = 2,00 m une tache centrale de 12,6 mm. La longueur d'onde du laser vaut :",
          "options": [
            "543 nm",
            "679 nm",
            "750 nm",
            "630 nm"
          ],
          "correctAnswerIndex": 3,
          "explanation": "θ = l/(2D) = 12,6 × 10⁻³ / 4,00 = 3,15 × 10⁻³ rad ; λ = θ × a = 3,15 × 10⁻³ × 0,200 × 10⁻³ = 6,30 × 10⁻⁷ m = 630 nm."
        },
        {
          "id": "terminale_c_physique_l16_modele_ondulatoire_p02_q5",
          "type": "mcq",
          "prompt": "La longueur d'onde du pointeur, déduite des taches de 3,2 cm (à 543 nm) et 4,0 cm, vaut environ :",
          "options": [
            "679 nm, dans l'intervalle 660–680 nm de la notice",
            "543 nm",
            "434 nm",
            "850 nm"
          ],
          "correctAnswerIndex": 0,
          "explanation": "À fente et distance égales, L est proportionnelle à λ : λ₀ = λ₁ × L₂/L₁ = 543 × 4,0/3,2 ≈ 679 nm."
        },
        {
          "id": "terminale_c_physique_l16_modele_ondulatoire_p02_q6",
          "type": "mcq",
          "prompt": "Pour un trou circulaire de diamètre a, l'écart angulaire de diffraction vaut :",
          "options": [
            "θ = λ/a",
            "θ = 1,22 λ/a",
            "θ = 2λ/a",
            "θ = λ/(2a)"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Pour un trou circulaire, θ = 1,22 λ/a (le facteur 1,22 vient de la forme circulaire)."
        },
        {
          "id": "terminale_c_physique_l16_modele_ondulatoire_p02_relier",
          "type": "match",
          "prompt": "Diffraction par une fente de largeur a, écran à la distance D : relie chaque grandeur à son expression.",
          "pairs": [
            {
              "left": "Écart angulaire θ (fente)",
              "right": "λ/a"
            },
            {
              "left": "Largeur L de la tache centrale",
              "right": "2λD/a"
            },
            {
              "left": "Écart angulaire (trou circulaire)",
              "right": "1,22·λ/a"
            },
            {
              "left": "Si λ augmente",
              "right": "La tache s'élargit"
            }
          ],
          "explanation": "Pour une fente, θ = λ/a et, aux petits angles, L = 2λD/a : la tache grandit avec λ et D et rétrécit quand a augmente. Pour un trou circulaire de diamètre a, θ = 1,22·λ/a."
        }
      ]
    },
    {
      "id": "terminale_c_physique_l16_modele_ondulatoire_p03",
      "order": 3,
      "title": "Les interférences lumineuses : les fentes d'Young",
      "summary": "Deux trous éclairés par la même source se comportent comme deux sources ponctuelles : la superposition des ondes diffractées crée des franges brillantes et sombres.",
      "conceptExplanation": "Dans le dispositif d'Young, les ondes issues de la source se propagent jusqu'aux deux trous S₁ et S₂.\nAu niveau de chacun d'eux, l'onde qui passe est diffractée : les trous se comportent comme deux sources ponctuelles, synchrones car issues de la même source.\nEn se superposant sur l'écran, les deux ondes interfèrent et forment des franges alternativement brillantes et sombres.\nCondition générale : on a interférence lorsque deux ondes, de même nature et de fréquence identique, se superposent.",
      "keyRule": "Interférences = superposition de deux ondes de même nature et de même fréquence, issues de sources cohérentes.",
      "formulas": [],
      "workedExample": {
        "title": "Du trou unique aux franges d'Young",
        "statement": "Une source éclaire deux trous voisins S₁ et S₂ ; qu'observe-t-on sur un écran placé derrière, et pourquoi ?",
        "methodSteps": [
          "Chaque trou diffracte l'onde incidente et devient une source ponctuelle.",
          "Les deux ondes émises ont même fréquence et une relation de phase constante.",
          "Leur superposition produit des interférences : des franges brillantes et sombres alternées."
        ],
        "conclusion": "On observe des franges alternativement brillantes et sombres : chaque trou diffracte la lumière et se comporte comme une source ponctuelle ; les deux ondes, issues de la même source, se superposent et interfèrent."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "definition",
          "stepTitle": "La condition d'interférence",
          "stepTheme": "La condition d'interférence",
          "stepBadge": "La condition d'interférence",
          "paragraphText": "• Interférence : superposition de deux ondes de même nature et de fréquence identique, donnant une répartition d'intensité non uniforme (franges).\nSans même nature ou sans même fréquence, pas de figure stable.",
          "exercise": {
            "id": "terminale_c_physique_l16_modele_ondulatoire_p03_q1",
            "type": "mcq",
            "prompt": "Il y a interférence lorsque se superposent deux ondes :",
            "options": [
              "De même nature et de fréquence identique",
              "De fréquences très différentes",
              "L'une sonore et l'autre lumineuse",
              "Se déplaçant en sens inverse à des instants différents"
            ],
            "correctAnswerIndex": 0,
            "explanation": "C'est la condition énoncée dans l'interprétation des fentes d'Young."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "propriete",
          "stepTitle": "S₁ et S₂ : deux sources ponctuelles",
          "stepTheme": "S₁ et S₂ : deux sources ponctuelles",
          "stepBadge": "S₁ et S₂ : deux sources ponctuelles",
          "paragraphText": "Chaque trou, éclairé par la même source, réémet une onde diffractée dans toutes les directions.\nLes deux trous jouent donc le rôle de deux sources secondaires synchrones, condition des interférences stables.",
          "exercise": {
            "id": "terminale_c_physique_l16_modele_ondulatoire_p03_q2",
            "type": "mcq",
            "prompt": "Dans le dispositif des fentes d'Young, les trous S₁ et S₂ se comportent comme :",
            "options": [
              "Deux sources indépendantes quelconques",
              "Deux sources ponctuelles synchrones, car issues de la même source",
              "Deux miroirs",
              "Deux écrans"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Chaque trou diffracte l'onde reçue : S₁ et S₂ deviennent deux sources ponctuelles synchrones, car elles sont éclairées par la même source."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "propriete",
          "stepTitle": "Le rôle de la diffraction dans les interférences",
          "stepTheme": "Le rôle de la diffraction dans les interférences",
          "stepBadge": "Le rôle de la diffraction dans les interférences",
          "paragraphText": "C'est la diffraction par chaque trou qui permet aux deux ondes de se recouvrir sur l'écran.\nSans diffraction, les faisceaux resteraient séparés et ne se superposeraient nulle part : pas de franges.",
          "exercise": {
            "id": "terminale_c_physique_l16_modele_ondulatoire_p03_q3",
            "type": "mcq",
            "prompt": "Pour que les ondes issues de S₁ et S₂ puissent se superposer sur l'écran, il faut que chaque trou :",
            "options": [
              "Réfléchisse l'onde",
              "Absorbe l'onde",
              "Diffracte l'onde dans toutes les directions",
              "Arrête l'onde"
            ],
            "correctAnswerIndex": 2,
            "explanation": "La diffraction par chaque trou étale les deux ondes, qui peuvent alors se recouvrir et interférer."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "propriete",
          "stepTitle": "Des franges brillantes et sombres alternées",
          "stepTheme": "Des franges brillantes et sombres alternées",
          "stepBadge": "Des franges brillantes et sombres alternées",
          "paragraphText": "Sur l'écran, l'intensité n'est ni uniforme ni aléatoire : elle forme des bandes régulières.\nSelon le point, les deux ondes arrivent en phase (frange brillante) ou en opposition de phase (frange sombre).",
          "exercise": {
            "id": "terminale_c_physique_l16_modele_ondulatoire_p03_q4",
            "type": "mcq",
            "prompt": "La figure d'interférences des fentes d'Young est constituée de :",
            "options": [
              "Une tache unique",
              "Des anneaux concentriques",
              "Un éclairement uniforme",
              "Des franges brillantes et sombres alternées"
            ],
            "correctAnswerIndex": 3,
            "explanation": "On observe des franges brillantes (ondes en phase) et sombres (ondes en opposition de phase) qui alternent."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "piege",
          "stepTitle": "Deux lampes indépendantes ne font pas d'interférences",
          "stepTheme": "Deux lampes indépendantes ne font pas d'interférences",
          "stepBadge": "Deux lampes indépendantes ne font pas d'interférences",
          "paragraphText": "Piège : deux sources indépendantes n'ont aucune relation de phase stable ; leurs éventuelles franges bougeraient trop vite pour être vues.\nD'où le montage d'Young : une seule source, divisée en deux par les deux trous.",
          "exercise": {
            "id": "terminale_c_physique_l16_modele_ondulatoire_p03_q5",
            "type": "mcq",
            "prompt": "Pour observer des interférences stables, les deux sources doivent être :",
            "options": [
              "Cohérentes : même fréquence et relation de phase constante",
              "De couleurs différentes",
              "Très puissantes",
              "Très éloignées l'une de l'autre"
            ],
            "correctAnswerIndex": 0,
            "explanation": "C'est la condition de l'interprétation : même nature, fréquence identique, sources issues de la même onde."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "propriete",
          "stepTitle": "Interférences : une deuxième preuve ondulatoire",
          "stepTheme": "Interférences : une deuxième preuve ondulatoire",
          "stepBadge": "Interférences : une deuxième preuve ondulatoire",
          "paragraphText": "Comme la diffraction, les interférences n'ont de sens que pour des ondes qui se superposent.\nElles constituent le deuxième phénomène fondateur du modèle ondulatoire de la lumière dans cette leçon.",
          "exercise": {
            "id": "terminale_c_physique_l16_modele_ondulatoire_p03_q6",
            "type": "mcq",
            "prompt": "Les interférences lumineuses confirment, comme la diffraction :",
            "options": [
              "Le modèle corpusculaire seul",
              "Le modèle ondulatoire de la lumière",
              "La propagation rectiligne stricte",
              "L'existence de rayons matériels"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Diffraction et interférences sont les deux manifestations ondulatoires développées dans la leçon."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier les idées des interférences",
          "stepTheme": "Retenir : relier les idées des interférences",
          "stepBadge": "Retenir : relier les idées des interférences",
          "paragraphText": "Les fentes d'Young montrent la deuxième preuve du caractère ondulatoire de la lumière.\nAvant de continuer, vérifie que tu sais relier chaque élément à ce qui lui correspond, de tête.",
          "exercise": {
            "id": "terminale_c_physique_l16_modele_ondulatoire_p03_relier",
            "type": "match",
            "prompt": "Interférences lumineuses (fentes d'Young) : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "Condition d'interférence",
                "right": "Deux ondes de même fréquence, cohérentes"
              },
              {
                "left": "Rôle de la diffraction",
                "right": "Faire se recouvrir les deux faisceaux"
              },
              {
                "left": "Figure observée",
                "right": "Franges brillantes et sombres alternées"
              },
              {
                "left": "Deux lampes indépendantes",
                "right": "Aucune frange visible"
              }
            ],
            "explanation": "Deux ondes de même nature et de même fréquence, issues de sources cohérentes, interfèrent ; la diffraction par chaque fente leur permet de se recouvrir et on observe des franges alternées. Deux lampes indépendantes n'ont pas de relation de phase stable : pas de franges."
          }
        }
      ],
      "exercises": [
        {
          "id": "terminale_c_physique_l16_modele_ondulatoire_p03_q1",
          "type": "mcq",
          "prompt": "Il y a interférence lorsque se superposent deux ondes :",
          "options": [
            "De même nature et de fréquence identique",
            "De fréquences très différentes",
            "L'une sonore et l'autre lumineuse",
            "Se déplaçant en sens inverse à des instants différents"
          ],
          "correctAnswerIndex": 0,
          "explanation": "C'est la condition énoncée dans l'interprétation des fentes d'Young."
        },
        {
          "id": "terminale_c_physique_l16_modele_ondulatoire_p03_q2",
          "type": "mcq",
          "prompt": "Dans le dispositif des fentes d'Young, les trous S₁ et S₂ se comportent comme :",
          "options": [
            "Deux sources indépendantes quelconques",
            "Deux sources ponctuelles synchrones, car issues de la même source",
            "Deux miroirs",
            "Deux écrans"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Chaque trou diffracte l'onde reçue : S₁ et S₂ deviennent deux sources ponctuelles synchrones, car elles sont éclairées par la même source."
        },
        {
          "id": "terminale_c_physique_l16_modele_ondulatoire_p03_q3",
          "type": "mcq",
          "prompt": "Pour que les ondes issues de S₁ et S₂ puissent se superposer sur l'écran, il faut que chaque trou :",
          "options": [
            "Réfléchisse l'onde",
            "Absorbe l'onde",
            "Diffracte l'onde dans toutes les directions",
            "Arrête l'onde"
          ],
          "correctAnswerIndex": 2,
          "explanation": "La diffraction par chaque trou étale les deux ondes, qui peuvent alors se recouvrir et interférer."
        },
        {
          "id": "terminale_c_physique_l16_modele_ondulatoire_p03_q4",
          "type": "mcq",
          "prompt": "La figure d'interférences des fentes d'Young est constituée de :",
          "options": [
            "Une tache unique",
            "Des anneaux concentriques",
            "Un éclairement uniforme",
            "Des franges brillantes et sombres alternées"
          ],
          "correctAnswerIndex": 3,
          "explanation": "On observe des franges brillantes (ondes en phase) et sombres (ondes en opposition de phase) qui alternent."
        },
        {
          "id": "terminale_c_physique_l16_modele_ondulatoire_p03_q5",
          "type": "mcq",
          "prompt": "Pour observer des interférences stables, les deux sources doivent être :",
          "options": [
            "Cohérentes : même fréquence et relation de phase constante",
            "De couleurs différentes",
            "Très puissantes",
            "Très éloignées l'une de l'autre"
          ],
          "correctAnswerIndex": 0,
          "explanation": "C'est la condition de l'interprétation : même nature, fréquence identique, sources issues de la même onde."
        },
        {
          "id": "terminale_c_physique_l16_modele_ondulatoire_p03_q6",
          "type": "mcq",
          "prompt": "Les interférences lumineuses confirment, comme la diffraction :",
          "options": [
            "Le modèle corpusculaire seul",
            "Le modèle ondulatoire de la lumière",
            "La propagation rectiligne stricte",
            "L'existence de rayons matériels"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Diffraction et interférences sont les deux manifestations ondulatoires développées dans la leçon."
        },
        {
          "id": "terminale_c_physique_l16_modele_ondulatoire_p03_relier",
          "type": "match",
          "prompt": "Interférences lumineuses (fentes d'Young) : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "Condition d'interférence",
              "right": "Deux ondes de même fréquence, cohérentes"
            },
            {
              "left": "Rôle de la diffraction",
              "right": "Faire se recouvrir les deux faisceaux"
            },
            {
              "left": "Figure observée",
              "right": "Franges brillantes et sombres alternées"
            },
            {
              "left": "Deux lampes indépendantes",
              "right": "Aucune frange visible"
            }
          ],
          "explanation": "Deux ondes de même nature et de même fréquence, issues de sources cohérentes, interfèrent ; la diffraction par chaque fente leur permet de se recouvrir et on observe des franges alternées. Deux lampes indépendantes n'ont pas de relation de phase stable : pas de franges."
        }
      ]
    },
    {
      "id": "terminale_c_physique_l16_modele_ondulatoire_p04",
      "order": 4,
      "title": "Différence de marche et interfrange i = λD/a",
      "summary": "δ = a·y/D : franges brillantes si δ = kλ, sombres si δ = (2k+1)λ/2 ; la distance entre deux franges de même nature est l'interfrange i = λD/a.",
      "conceptExplanation": "La différence de marche δ (en mètres) est la différence des distances parcourues par les deux ondes : δ = S₂P − S₁P, et pour un point d'abscisse y sur l'écran, δ = a·y/D.\nSi δ = kλ (k entier relatif), il y a interférences constructives : franges brillantes aux positions y = k·λD/a.\nSi δ = (2k+1)·λ/2, il y a interférences destructives : franges sombres aux positions y = (2k+1)·λD/(2a).\nLa distance entre deux franges brillantes — et aussi entre deux franges sombres — est l'interfrange i = λD/a. Exemple : avec a = 0,2 mm et D = 1 m, une 3e frange brillante à 7,5 mm donne i = 2,5 mm et λ = 0,5 µm ; une 3e frange sombre à 7,5 mm, située à 2,5 interfranges du centre, donne λ = 0,6 µm.",
      "keyRule": "δ = kλ ⇒ brillant ; δ = (2k+1)λ/2 ⇒ sombre ; i = λD/a sert à mesurer λ.",
      "formulas": [
        {
          "name": "Différence de marche",
          "formula": "\\delta = S_2P - S_1P = \\frac{a \\cdot y}{D}",
          "note": "a : distance entre les fentes ; D : distance fentes-écran ; y : abscisse du point."
        },
        {
          "name": "Interfrange",
          "formula": "i = \\frac{\\lambda D}{a}",
          "note": "Distance entre deux franges brillantes (ou deux franges sombres) consécutives."
        }
      ],
      "workedExample": {
        "title": "Mesurer λ par les franges brillantes",
        "statement": "Deux fentes d'Young sont distantes de 0,2 mm, l'écran est à 1 m. La 3e frange brillante est à 7,5 mm de la frange centrale. Calcule la longueur d'onde.",
        "methodSteps": [
          "La 3e frange brillante est à 3 interfranges du centre : i = 2,5 mm.",
          "On inverse la formule de l'interfrange : λ = a·i/D.",
          "La solution obtient λ = 0,5 µm."
        ],
        "conclusion": "La 3e frange brillante est à 3 interfranges du centre : i = 7,5/3 = 2,5 mm. Donc λ = a·i/D = 0,2 × 10⁻³ × 2,5 × 10⁻³ / 1 = 5 × 10⁻⁷ m = 0,5 µm."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "definition",
          "stepTitle": "La différence de marche δ",
          "stepTheme": "La différence de marche δ",
          "stepBadge": "La différence de marche δ",
          "paragraphText": "• Différence de marche : δ = S₂P − S₁P, différence des distances parcourues par les deux ondes pour atteindre le point P de l'écran.\nPour les fentes d'Young, elle vaut δ = a·y/D où y est l'abscisse de P.",
          "exercise": {
            "id": "terminale_c_physique_l16_modele_ondulatoire_p04_q1",
            "type": "mcq",
            "prompt": "La différence de marche en un point P de l'écran des fentes d'Young est :",
            "options": [
              "δ = S₂P − S₁P, soit δ = a·y/D",
              "δ = S₂P + S₁P",
              "δ = y × D",
              "δ = λ × D"
            ],
            "correctAnswerIndex": 0,
            "explanation": "δ = S₂P − S₁P ; pour les fentes d'Young, δ = a·y/D."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "propriete",
          "stepTitle": "Interférences constructives : δ = kλ",
          "stepTheme": "Interférences constructives : δ = kλ",
          "stepBadge": "Interférences constructives : δ = kλ",
          "paragraphText": "Si la différence de marche est un nombre entier de longueurs d'onde, les deux ondes arrivent en phase et s'ajoutent.\nOn observe des franges brillantes aux positions y = k·λD/a, avec k ∈ ℤ.",
          "exercise": {
            "id": "terminale_c_physique_l16_modele_ondulatoire_p04_q2",
            "type": "mcq",
            "prompt": "On observe une frange brillante lorsque la différence de marche vérifie :",
            "options": [
              "δ = λ/2",
              "δ = kλ avec k entier relatif",
              "δ = (2k+1)λ/2",
              "δ = 0 uniquement"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Franges brillantes si δ = kλ (k entier relatif) ; δ = 0 n'en est que le cas k = 0, la frange centrale."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "propriete",
          "stepTitle": "Interférences destructives : δ = (2k+1)λ/2",
          "stepTheme": "Interférences destructives : δ = (2k+1)λ/2",
          "stepBadge": "Interférences destructives : δ = (2k+1)λ/2",
          "paragraphText": "Si la différence de marche est un nombre impair de demi-longueurs d'onde, les ondes arrivent en opposition de phase et se détruisent.\nOn observe des franges sombres aux positions y = (2k+1)·λD/(2a).",
          "exercise": {
            "id": "terminale_c_physique_l16_modele_ondulatoire_p04_q3",
            "type": "mcq",
            "prompt": "On observe une frange sombre lorsque la différence de marche vérifie :",
            "options": [
              "δ = kλ",
              "δ = 2λ",
              "δ = (2k+1)λ/2 avec k entier relatif",
              "δ = λ seulement"
            ],
            "correctAnswerIndex": 2,
            "explanation": "Franges sombres si δ = (2k+1)λ/2 : les deux ondes arrivent en opposition de phase."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "definition",
          "stepTitle": "L'interfrange i = λD/a",
          "stepTheme": "L'interfrange i = λD/a",
          "stepBadge": "L'interfrange i = λD/a",
          "paragraphText": "• Interfrange : distance séparant deux franges brillantes consécutives — et de façon générale deux franges de même nature.\nElle vaut i = λD/a : elle grandit avec λ et D, et diminue quand les fentes s'écartent.",
          "exercise": {
            "id": "terminale_c_physique_l16_modele_ondulatoire_p04_q4",
            "type": "mcq",
            "prompt": "L'interfrange des fentes d'Young (fentes distantes de a, écran à D) vaut :",
            "options": [
              "i = λa/D",
              "i = D/(λa)",
              "i = λD seulement si a = 1",
              "i = λD/a"
            ],
            "correctAnswerIndex": 3,
            "explanation": "i = λD/a, valable entre deux franges brillantes comme entre deux franges sombres consécutives."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "exemple",
          "stepTitle": "λ = 0,5 µm par la frange brillante",
          "stepTheme": "λ = 0,5 µm par la frange brillante",
          "stepBadge": "λ = 0,5 µm par la frange brillante",
          "paragraphText": "La 3e frange brillante étant à 7,5 mm du centre, l'interfrange vaut le tiers de cette distance : 2,5 mm.\nAvec a = 0,2 mm et D = 1 m, la longueur d'onde calculée est 0,5 µm.",
          "exercise": {
            "id": "terminale_c_physique_l16_modele_ondulatoire_p04_q5",
            "type": "mcq",
            "prompt": "Deux fentes d'Young distantes de a = 0,2 mm éclairent un écran placé à D = 1 m. La 3e frange brillante est à 7,5 mm de la frange centrale. La longueur d'onde vaut :",
            "options": [
              "0,5 µm",
              "0,6 µm",
              "2,5 mm",
              "0,2 mm"
            ],
            "correctAnswerIndex": 0,
            "explanation": "i = 7,5/3 = 2,5 mm et λ = a·i/D = 0,5 µm ; 0,6 µm serait obtenu si la frange à 7,5 mm était la 3e frange sombre."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "piege",
          "stepTitle": "La 3e frange sombre est à 2,5 interfranges",
          "stepTheme": "La 3e frange sombre est à 2,5 interfranges",
          "stepBadge": "La 3e frange sombre est à 2,5 interfranges",
          "paragraphText": "Piège : les franges sombres sont décalées d'une demi-interfrange par rapport aux brillantes.\nLa 3e frange sombre se trouve donc à 2,5 interfranges du centre : à 7,5 mm, cela donne i' = 3 mm et λ' = 0,6 µm (a = 0,2 mm, D = 1 m).",
          "exercise": {
            "id": "terminale_c_physique_l16_modele_ondulatoire_p04_q6",
            "type": "mcq",
            "prompt": "La 3e frange sombre (k = 2) est située, par rapport à la frange centrale, à une distance de :",
            "options": [
              "3 interfranges",
              "2,5 interfranges",
              "2 interfranges",
              "0,5 interfrange"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Position (2k+1)/2 = 2,5 interfranges pour k = 2."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier les conditions d'interférence",
          "stepTheme": "Retenir : relier les conditions d'interférence",
          "stepBadge": "Retenir : relier les conditions d'interférence",
          "paragraphText": "Tout se joue sur la différence de marche entre les deux ondes.\nAvant de continuer, vérifie que tu sais relier chaque cas à ce qu'on observe, de tête.",
          "exercise": {
            "id": "terminale_c_physique_l16_modele_ondulatoire_p04_relier",
            "type": "match",
            "prompt": "Fentes d'Young (écart a, écran à D) : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "δ = k·λ",
                "right": "Frange brillante"
              },
              {
                "left": "δ = (2k + 1)·λ/2",
                "right": "Frange sombre"
              },
              {
                "left": "Interfrange i",
                "right": "λD/a"
              },
              {
                "left": "Différence de marche δ",
                "right": "a·y/D"
              }
            ],
            "explanation": "δ = S₂P − S₁P = a·y/D. Si δ est un multiple entier de λ, les ondes arrivent en phase : frange brillante ; si δ est un nombre impair de demi-longueurs d'onde, elles s'annulent : frange sombre. L'interfrange vaut i = λD/a."
          }
        }
      ],
      "exercises": [
        {
          "id": "terminale_c_physique_l16_modele_ondulatoire_p04_q1",
          "type": "mcq",
          "prompt": "La différence de marche en un point P de l'écran des fentes d'Young est :",
          "options": [
            "δ = S₂P − S₁P, soit δ = a·y/D",
            "δ = S₂P + S₁P",
            "δ = y × D",
            "δ = λ × D"
          ],
          "correctAnswerIndex": 0,
          "explanation": "δ = S₂P − S₁P ; pour les fentes d'Young, δ = a·y/D."
        },
        {
          "id": "terminale_c_physique_l16_modele_ondulatoire_p04_q2",
          "type": "mcq",
          "prompt": "On observe une frange brillante lorsque la différence de marche vérifie :",
          "options": [
            "δ = λ/2",
            "δ = kλ avec k entier relatif",
            "δ = (2k+1)λ/2",
            "δ = 0 uniquement"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Franges brillantes si δ = kλ (k entier relatif) ; δ = 0 n'en est que le cas k = 0, la frange centrale."
        },
        {
          "id": "terminale_c_physique_l16_modele_ondulatoire_p04_q3",
          "type": "mcq",
          "prompt": "On observe une frange sombre lorsque la différence de marche vérifie :",
          "options": [
            "δ = kλ",
            "δ = 2λ",
            "δ = (2k+1)λ/2 avec k entier relatif",
            "δ = λ seulement"
          ],
          "correctAnswerIndex": 2,
          "explanation": "Franges sombres si δ = (2k+1)λ/2 : les deux ondes arrivent en opposition de phase."
        },
        {
          "id": "terminale_c_physique_l16_modele_ondulatoire_p04_q4",
          "type": "mcq",
          "prompt": "L'interfrange des fentes d'Young (fentes distantes de a, écran à D) vaut :",
          "options": [
            "i = λa/D",
            "i = D/(λa)",
            "i = λD seulement si a = 1",
            "i = λD/a"
          ],
          "correctAnswerIndex": 3,
          "explanation": "i = λD/a, valable entre deux franges brillantes comme entre deux franges sombres consécutives."
        },
        {
          "id": "terminale_c_physique_l16_modele_ondulatoire_p04_q5",
          "type": "mcq",
          "prompt": "Deux fentes d'Young distantes de a = 0,2 mm éclairent un écran placé à D = 1 m. La 3e frange brillante est à 7,5 mm de la frange centrale. La longueur d'onde vaut :",
          "options": [
            "0,5 µm",
            "0,6 µm",
            "2,5 mm",
            "0,2 mm"
          ],
          "correctAnswerIndex": 0,
          "explanation": "i = 7,5/3 = 2,5 mm et λ = a·i/D = 0,5 µm ; 0,6 µm serait obtenu si la frange à 7,5 mm était la 3e frange sombre."
        },
        {
          "id": "terminale_c_physique_l16_modele_ondulatoire_p04_q6",
          "type": "mcq",
          "prompt": "La 3e frange sombre (k = 2) est située, par rapport à la frange centrale, à une distance de :",
          "options": [
            "3 interfranges",
            "2,5 interfranges",
            "2 interfranges",
            "0,5 interfrange"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Position (2k+1)/2 = 2,5 interfranges pour k = 2."
        },
        {
          "id": "terminale_c_physique_l16_modele_ondulatoire_p04_relier",
          "type": "match",
          "prompt": "Fentes d'Young (écart a, écran à D) : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "δ = k·λ",
              "right": "Frange brillante"
            },
            {
              "left": "δ = (2k + 1)·λ/2",
              "right": "Frange sombre"
            },
            {
              "left": "Interfrange i",
              "right": "λD/a"
            },
            {
              "left": "Différence de marche δ",
              "right": "a·y/D"
            }
          ],
          "explanation": "δ = S₂P − S₁P = a·y/D. Si δ est un multiple entier de λ, les ondes arrivent en phase : frange brillante ; si δ est un nombre impair de demi-longueurs d'onde, elles s'annulent : frange sombre. L'interfrange vaut i = λD/a."
        }
      ]
    },
    {
      "id": "terminale_c_physique_l16_modele_ondulatoire_p05",
      "order": 5,
      "title": "L'onde électromagnétique",
      "summary": "Vibration couplée d'un champ électrique et d'un champ magnétique variables ; elle se propage dans le vide à la célérité c, avec λ = c/ν et E = h·ν.",
      "conceptExplanation": "Une onde électromagnétique est le résultat de la vibration couplée d'un champ électrique et d'un champ magnétique variables dans le temps.\nElle est susceptible de se propager dans l'air comme dans le vide, et elle est caractérisée par sa longueur d'onde λ (en mètres) et sa fréquence ν (en hertz), liées par ν = 1/T et λ = v·T, où v est la vitesse de l'onde — dans le vide, v = c.\nLa valeur exacte est c = 299 792 458 m/s, on retiendra 3 × 10⁸ m/s ; cette célérité dans le vide ne dépend pas de la fréquence, et celle dans l'air lui est pratiquement égale.\nLes ondes électromagnétiques interagissent avec la matière différemment selon leur fréquence : plus la fréquence est grande, plus l'énergie transportée est grande, E = h·ν avec h = 6,62 × 10⁻³⁴ J·s, la constante de Planck.",
      "keyRule": "Onde EM : champs E et B couplés, propagation dans le vide à c, λ = c/ν, énergie E = h·ν.",
      "formulas": [
        {
          "name": "Longueur d'onde",
          "formula": "\\lambda = \\frac{c}{\\nu} = c \\cdot T",
          "note": "Dans le vide ; ν = 1/T."
        },
        {
          "name": "Énergie transportée",
          "formula": "E = h \\cdot \\nu",
          "note": "h = 6,62 × 10⁻³⁴ J·s, constante de Planck."
        }
      ],
      "workedExample": {
        "title": "λ = c/f pour quatre radiations",
        "statement": "On donne les fréquences de quatre radiations monochromatiques : 7,14 × 10¹⁴ Hz, 5,45 × 10¹⁴ Hz, 5,00 × 10¹⁴ Hz et 4,00 × 10¹⁴ Hz. Donne l'expression de λ et les valeurs en nanomètres.",
        "methodSteps": [
          "Expression : λ = c/f, avec c la célérité dans le vide.",
          "Les calculs donnent respectivement 420 nm, 550 nm, 600 nm et 750 nm.",
          "Ces quatre radiations sont le violet, le vert, le jaune et le rouge."
        ],
        "conclusion": "λ = c/f : 7,14 × 10¹⁴ Hz → 420 nm (violet) ; 5,45 × 10¹⁴ Hz → 550 nm (vert) ; 5,00 × 10¹⁴ Hz → 600 nm (jaune) ; 4,00 × 10¹⁴ Hz → 750 nm (rouge)."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "definition",
          "stepTitle": "La définition d'une onde électromagnétique",
          "stepTheme": "La définition d'une onde électromagnétique",
          "stepBadge": "La définition d'une onde électromagnétique",
          "paragraphText": "• Onde électromagnétique : vibration couplée d'un champ électrique et d'un champ magnétique variables dans le temps.\nPas de support matériel nécessaire : c'est ce qui la distingue des ondes mécaniques.",
          "exercise": {
            "id": "terminale_c_physique_l16_modele_ondulatoire_p05_q1",
            "type": "mcq",
            "prompt": "Une onde électromagnétique est :",
            "options": [
              "La vibration couplée d'un champ électrique et d'un champ magnétique variables dans le temps",
              "Une vibration de la matière",
              "Un déplacement d'électrons dans un fil",
              "Une onde sonore de haute fréquence"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Une onde électromagnétique est la vibration couplée d'un champ électrique et d'un champ magnétique variables."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "propriete",
          "stepTitle": "Elle se propage dans le vide",
          "stepTheme": "Elle se propage dans le vide",
          "stepBadge": "Elle se propage dans le vide",
          "paragraphText": "Une onde électromagnétique est susceptible de se propager dans l'air comme dans le vide.\nC'est ainsi que la lumière du Soleil traverse l'espace vide jusqu'à la Terre.",
          "exercise": {
            "id": "terminale_c_physique_l16_modele_ondulatoire_p05_q2",
            "type": "mcq",
            "prompt": "Une onde électromagnétique peut se propager :",
            "options": [
              "Uniquement dans les métaux",
              "Dans l'air comme dans le vide",
              "Uniquement dans l'eau",
              "Uniquement dans les fibres optiques"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Une onde électromagnétique n'a pas besoin de support matériel : elle se propage dans l'air comme dans le vide."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "propriete",
          "stepTitle": "λ = v·T et ν = 1/T",
          "stepTheme": "λ = v·T et ν = 1/T",
          "stepBadge": "λ = v·T et ν = 1/T",
          "paragraphText": "L'onde est caractérisée par sa longueur d'onde λ et sa fréquence ν, inverse de la période.\nPendant une période, l'onde avance d'une longueur d'onde : λ = v·T ; dans le vide, v = c.",
          "exercise": {
            "id": "terminale_c_physique_l16_modele_ondulatoire_p05_q3",
            "type": "mcq",
            "prompt": "La longueur d'onde d'une onde électromagnétique dans le vide s'écrit :",
            "options": [
              "λ = ν/c",
              "λ = c × ν",
              "λ = c/ν",
              "λ = ν × T²"
            ],
            "correctAnswerIndex": 2,
            "explanation": "De λ = v·T et ν = 1/T avec v = c : λ = c/ν."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "propriete",
          "stepTitle": "La célérité c ≈ 3 × 10⁸ m/s, indépendante de ν",
          "stepTheme": "La célérité c ≈ 3 × 10⁸ m/s, indépendante de ν",
          "stepBadge": "La célérité c ≈ 3 × 10⁸ m/s, indépendante de ν",
          "paragraphText": "La valeur exacte est c = 299 792 458 m/s, et l'on retient 3 × 10⁸ m/s.\nRemarque importante : dans le vide, cette célérité ne dépend pas de la fréquence de l'onde, et elle est pratiquement la même dans l'air.",
          "exercise": {
            "id": "terminale_c_physique_l16_modele_ondulatoire_p05_q4",
            "type": "mcq",
            "prompt": "La célérité de la lumière dans le vide vaut environ 3 × 10⁸ m/s et elle :",
            "options": [
              "Dépend fortement de la fréquence",
              "Est nulle pour le rouge",
              "Vaut la moitié dans l'air",
              "Ne dépend pas de la fréquence de l'onde"
            ],
            "correctAnswerIndex": 3,
            "explanation": "Dans le vide, toutes les ondes électromagnétiques vont à la même vitesse c, quelle que soit leur fréquence."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "propriete",
          "stepTitle": "L'énergie transportée : E = h·ν",
          "stepTheme": "L'énergie transportée : E = h·ν",
          "stepBadge": "L'énergie transportée : E = h·ν",
          "paragraphText": "Les ondes électromagnétiques interagissent avec la matière de manière différente selon leur fréquence.\nPlus la fréquence est grande, plus l'énergie transportée par l'onde est grande : E = h·ν, où h = 6,62 × 10⁻³⁴ J·s est la constante de Planck.",
          "exercise": {
            "id": "terminale_c_physique_l16_modele_ondulatoire_p05_q5",
            "type": "mcq",
            "prompt": "L'énergie transportée par une onde électromagnétique est :",
            "options": [
              "E = h·ν, proportionnelle à la fréquence",
              "Indépendante de la fréquence",
              "E = h/ν",
              "Toujours la même pour toutes les ondes"
            ],
            "correctAnswerIndex": 0,
            "explanation": "E = h·ν : l'énergie est proportionnelle à la fréquence (h = 6,62 × 10⁻³⁴ J·s)."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "definition",
          "stepTitle": "L'onde lumineuse : une onde EM visible",
          "stepTheme": "L'onde lumineuse : une onde EM visible",
          "stepBadge": "L'onde lumineuse : une onde EM visible",
          "paragraphText": "• Onde lumineuse : une onde électromagnétique visible.\nLa lumière n'est qu'une petite partie du spectre électromagnétique.",
          "exercise": {
            "id": "terminale_c_physique_l16_modele_ondulatoire_p05_q6",
            "type": "mcq",
            "prompt": "Une onde lumineuse est :",
            "options": [
              "Une onde mécanique",
              "Une onde électromagnétique visible",
              "Une onde électromagnétique quelconque",
              "Un courant d'électrons"
            ],
            "correctAnswerIndex": 1,
            "explanation": "La lumière est une onde électromagnétique que l'œil peut percevoir."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier les caractéristiques de l'onde EM",
          "stepTheme": "Retenir : relier les caractéristiques de l'onde EM",
          "stepBadge": "Retenir : relier les caractéristiques de l'onde EM",
          "paragraphText": "La lumière est une onde électromagnétique avec des propriétés précises.\nAvant de continuer, vérifie que tu sais relier chaque élément à ce qui lui correspond, de tête.",
          "exercise": {
            "id": "terminale_c_physique_l16_modele_ondulatoire_p05_relier",
            "type": "match",
            "prompt": "Onde électromagnétique : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "Onde électromagnétique",
                "right": "Champs E et B couplés qui varient"
              },
              {
                "left": "Célérité dans le vide",
                "right": "c ≈ 3 × 10⁸ m/s"
              },
              {
                "left": "Longueur d'onde λ",
                "right": "c/ν"
              },
              {
                "left": "Énergie transportée",
                "right": "E = h·ν"
              }
            ],
            "explanation": "Une onde électromagnétique est la vibration couplée d'un champ électrique et d'un champ magnétique ; elle se propage même dans le vide, à c ≈ 3 × 10⁸ m/s quelle que soit sa fréquence. λ = c/ν et l'énergie transportée vaut E = h·ν."
          }
        }
      ],
      "exercises": [
        {
          "id": "terminale_c_physique_l16_modele_ondulatoire_p05_q1",
          "type": "mcq",
          "prompt": "Une onde électromagnétique est :",
          "options": [
            "La vibration couplée d'un champ électrique et d'un champ magnétique variables dans le temps",
            "Une vibration de la matière",
            "Un déplacement d'électrons dans un fil",
            "Une onde sonore de haute fréquence"
          ],
          "correctAnswerIndex": 0,
          "explanation": "Une onde électromagnétique est la vibration couplée d'un champ électrique et d'un champ magnétique variables."
        },
        {
          "id": "terminale_c_physique_l16_modele_ondulatoire_p05_q2",
          "type": "mcq",
          "prompt": "Une onde électromagnétique peut se propager :",
          "options": [
            "Uniquement dans les métaux",
            "Dans l'air comme dans le vide",
            "Uniquement dans l'eau",
            "Uniquement dans les fibres optiques"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Une onde électromagnétique n'a pas besoin de support matériel : elle se propage dans l'air comme dans le vide."
        },
        {
          "id": "terminale_c_physique_l16_modele_ondulatoire_p05_q3",
          "type": "mcq",
          "prompt": "La longueur d'onde d'une onde électromagnétique dans le vide s'écrit :",
          "options": [
            "λ = ν/c",
            "λ = c × ν",
            "λ = c/ν",
            "λ = ν × T²"
          ],
          "correctAnswerIndex": 2,
          "explanation": "De λ = v·T et ν = 1/T avec v = c : λ = c/ν."
        },
        {
          "id": "terminale_c_physique_l16_modele_ondulatoire_p05_q4",
          "type": "mcq",
          "prompt": "La célérité de la lumière dans le vide vaut environ 3 × 10⁸ m/s et elle :",
          "options": [
            "Dépend fortement de la fréquence",
            "Est nulle pour le rouge",
            "Vaut la moitié dans l'air",
            "Ne dépend pas de la fréquence de l'onde"
          ],
          "correctAnswerIndex": 3,
          "explanation": "Dans le vide, toutes les ondes électromagnétiques vont à la même vitesse c, quelle que soit leur fréquence."
        },
        {
          "id": "terminale_c_physique_l16_modele_ondulatoire_p05_q5",
          "type": "mcq",
          "prompt": "L'énergie transportée par une onde électromagnétique est :",
          "options": [
            "E = h·ν, proportionnelle à la fréquence",
            "Indépendante de la fréquence",
            "E = h/ν",
            "Toujours la même pour toutes les ondes"
          ],
          "correctAnswerIndex": 0,
          "explanation": "E = h·ν : l'énergie est proportionnelle à la fréquence (h = 6,62 × 10⁻³⁴ J·s)."
        },
        {
          "id": "terminale_c_physique_l16_modele_ondulatoire_p05_q6",
          "type": "mcq",
          "prompt": "Une onde lumineuse est :",
          "options": [
            "Une onde mécanique",
            "Une onde électromagnétique visible",
            "Une onde électromagnétique quelconque",
            "Un courant d'électrons"
          ],
          "correctAnswerIndex": 1,
          "explanation": "La lumière est une onde électromagnétique que l'œil peut percevoir."
        },
        {
          "id": "terminale_c_physique_l16_modele_ondulatoire_p05_relier",
          "type": "match",
          "prompt": "Onde électromagnétique : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "Onde électromagnétique",
              "right": "Champs E et B couplés qui varient"
            },
            {
              "left": "Célérité dans le vide",
              "right": "c ≈ 3 × 10⁸ m/s"
            },
            {
              "left": "Longueur d'onde λ",
              "right": "c/ν"
            },
            {
              "left": "Énergie transportée",
              "right": "E = h·ν"
            }
          ],
          "explanation": "Une onde électromagnétique est la vibration couplée d'un champ électrique et d'un champ magnétique ; elle se propage même dans le vide, à c ≈ 3 × 10⁸ m/s quelle que soit sa fréquence. λ = c/ν et l'énergie transportée vaut E = h·ν."
        }
      ]
    },
    {
      "id": "terminale_c_physique_l16_modele_ondulatoire_p06",
      "order": 6,
      "title": "Couleur, lumière monochromatique et importance des ondes électromagnétiques",
      "summary": "Une lumière monochromatique est une onde EM sinusoïdale de fréquence donnée : sa couleur est liée à sa fréquence ; les ondes EM servent dans l'industrie et les télécommunications.",
      "conceptExplanation": "On appelle lumière monochromatique une onde électromagnétique progressive sinusoïdale de fréquence donnée ; la couleur de cette lumière est liée à la valeur de sa fréquence.\nComme toutes les ondes périodiques, les ondes électromagnétiques présentent une double périodicité, temporelle et spatiale ; la longueur d'onde dans le vide d'une radiation monochromatique se note λ₀ = c/f.\nExemples du lien fréquence-couleur : 420 nm pour le violet, 550 nm pour le vert, 600 nm pour le jaune, 750 nm pour le rouge.\nLa lumière émise par le laser peut être décrite comme une onde électromagnétique sinusoïdale de fréquence donnée, et plus largement on utilise les ondes électromagnétiques dans l'industrie et dans les télécommunications — par exemple les ondes hertziennes des relais téléphoniques.",
      "keyRule": "Monochromatique = une seule fréquence ; la couleur est la signature de cette fréquence.",
      "formulas": [
        {
          "name": "Longueur d'onde dans le vide",
          "formula": "\\lambda_0 = \\frac{c}{f}",
          "note": "Notation λ₀ pour la longueur d'onde dans le vide d'une radiation monochromatique."
        }
      ],
      "workedExample": {
        "title": "Associer fréquence, longueur d'onde et couleur",
        "statement": "Pour les fréquences 7,14 × 10¹⁴ Hz, 5,45 × 10¹⁴ Hz, 5,00 × 10¹⁴ Hz et 4,00 × 10¹⁴ Hz, calcule λ = c/f (c = 3 × 10⁸ m/s) et donne la couleur correspondante.",
        "methodSteps": [
          "On applique λ = c/f à chaque fréquence.",
          "On obtient 420 nm, 550 nm, 600 nm et 750 nm.",
          "Les couleurs correspondantes sont le violet, le vert, le jaune et le rouge : λ croît quand la fréquence décroît."
        ],
        "conclusion": "On obtient 420 nm (violet), 550 nm (vert), 600 nm (jaune) et 750 nm (rouge)."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "definition",
          "stepTitle": "La lumière monochromatique",
          "stepTheme": "La lumière monochromatique",
          "stepBadge": "La lumière monochromatique",
          "paragraphText": "• Lumière monochromatique : onde électromagnétique progressive sinusoïdale de fréquence donnée.\nUn laser émet une telle lumière ; la lumière blanche, elle, est un mélange de fréquences.",
          "exercise": {
            "id": "terminale_c_physique_l16_modele_ondulatoire_p06_q1",
            "type": "mcq",
            "prompt": "Une lumière monochromatique est :",
            "options": [
              "Une onde électromagnétique progressive sinusoïdale de fréquence donnée",
              "Un mélange de toutes les couleurs",
              "Une lumière toujours rouge",
              "Une onde mécanique sinusoïdale"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Une lumière monochromatique est une onde électromagnétique sinusoïdale d'une seule fréquence."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "propriete",
          "stepTitle": "La couleur est liée à la fréquence",
          "stepTheme": "La couleur est liée à la fréquence",
          "stepBadge": "La couleur est liée à la fréquence",
          "paragraphText": "Deux radiations de fréquences différentes n'ont pas la même couleur.\nC'est la fréquence — grandeur intrinsèque de la radiation — qui détermine la couleur perçue.",
          "exercise": {
            "id": "terminale_c_physique_l16_modele_ondulatoire_p06_q2",
            "type": "mcq",
            "prompt": "La couleur d'une lumière monochromatique est liée à :",
            "options": [
              "Son intensité",
              "La valeur de sa fréquence",
              "La distance de la source",
              "La température de l'écran"
            ],
            "correctAnswerIndex": 1,
            "explanation": "La couleur d'une radiation monochromatique est fixée par sa fréquence."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "exemple",
          "stepTitle": "Le tableau des couleurs : du violet au rouge",
          "stepTheme": "Le tableau des couleurs : du violet au rouge",
          "stepBadge": "Le tableau des couleurs : du violet au rouge",
          "paragraphText": "Exemples : 420 nm correspond au violet, 550 nm au vert, 600 nm au jaune, 750 nm au rouge.\nQuand la longueur d'onde augmente, la fréquence diminue et la couleur glisse du violet vers le rouge.",
          "exercise": {
            "id": "terminale_c_physique_l16_modele_ondulatoire_p06_q3",
            "type": "mcq",
            "prompt": "Les radiations de 420 nm, 550 nm, 600 nm et 750 nm sont respectivement :",
            "options": [
              "Rouge, jaune, vert, violet",
              "Vert, violet, rouge, jaune",
              "Violet, vert, jaune, rouge",
              "Jaune, rouge, violet, vert"
            ],
            "correctAnswerIndex": 2,
            "explanation": "λ = c/f : 7,14 × 10¹⁴ Hz → 420 nm (violet) ; 5,45 × 10¹⁴ Hz → 550 nm (vert) ; 5,00 × 10¹⁴ Hz → 600 nm (jaune) ; 4,00 × 10¹⁴ Hz → 750 nm (rouge)."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "propriete",
          "stepTitle": "La double périodicité des ondes EM",
          "stepTheme": "La double périodicité des ondes EM",
          "stepBadge": "La double périodicité des ondes EM",
          "paragraphText": "Comme toutes les ondes périodiques, les ondes électromagnétiques présentent une double périodicité : temporelle (période T, fréquence ν) et spatiale (longueur d'onde λ).\nOn note λ₀ = c/f la longueur d'onde dans le vide d'une radiation monochromatique.",
          "exercise": {
            "id": "terminale_c_physique_l16_modele_ondulatoire_p06_q4",
            "type": "mcq",
            "prompt": "Les ondes électromagnétiques présentent, comme toutes les ondes périodiques :",
            "options": [
              "Une périodicité uniquement temporelle",
              "Une périodicité uniquement spatiale",
              "Aucune périodicité",
              "Une double périodicité, temporelle et spatiale"
            ],
            "correctAnswerIndex": 3,
            "explanation": "Une onde périodique se répète dans le temps (période T) et dans l'espace (longueur d'onde λ)."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "propriete",
          "stepTitle": "Le laser : une onde EM sinusoïdale de fréquence donnée",
          "stepTheme": "Le laser : une onde EM sinusoïdale de fréquence donnée",
          "stepBadge": "Le laser : une onde EM sinusoïdale de fréquence donnée",
          "paragraphText": "La lumière émise par un laser peut être décrite comme une onde électromagnétique sinusoïdale de fréquence donnée.\nC'est ce qui la rend apte aux expériences de diffraction et d'interférences.",
          "exercise": {
            "id": "terminale_c_physique_l16_modele_ondulatoire_p06_q5",
            "type": "mcq",
            "prompt": "La lumière d'un laser peut être décrite comme :",
            "options": [
              "Une onde électromagnétique sinusoïdale de fréquence donnée",
              "Un faisceau de particules uniquement",
              "Une onde sonore",
              "Une suite d'éclairs sans périodicité"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Un laser émet une lumière monochromatique : une onde électromagnétique sinusoïdale de fréquence donnée."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "propriete",
          "stepTitle": "L'importance des ondes électromagnétiques",
          "stepTheme": "L'importance des ondes électromagnétiques",
          "stepBadge": "L'importance des ondes électromagnétiques",
          "paragraphText": "On utilise les ondes électromagnétiques dans l'industrie, dans les télécommunications…\nLes pylônes relais d'ondes hertziennes de la téléphonie et de la radio (ondes courtes, moyennes, modulation de fréquence) en sont des exemples.",
          "exercise": {
            "id": "terminale_c_physique_l16_modele_ondulatoire_p06_q6",
            "type": "mcq",
            "prompt": "Les ondes électromagnétiques sont notamment utilisées :",
            "options": [
              "Uniquement pour l'éclairage",
              "Dans l'industrie et les télécommunications (relais hertziens, radio…)",
              "Uniquement en médecine",
              "Uniquement pour chauffer les aliments"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Les ondes électromagnétiques servent dans l'industrie et les télécommunications : relais hertziens, radio, téléphonie."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier les longueurs d'onde aux couleurs",
          "stepTheme": "Retenir : relier les longueurs d'onde aux couleurs",
          "stepBadge": "Retenir : relier les longueurs d'onde aux couleurs",
          "paragraphText": "La couleur d'une radiation dépend de sa fréquence, donc de sa longueur d'onde dans le vide.\nAvant de continuer, vérifie que tu sais relier chaque longueur d'onde à sa couleur, de tête.",
          "exercise": {
            "id": "terminale_c_physique_l16_modele_ondulatoire_p06_relier",
            "type": "match",
            "prompt": "Radiations visibles dans le vide : relie chaque longueur d'onde à sa couleur.",
            "pairs": [
              {
                "left": "420 nm",
                "right": "Violet"
              },
              {
                "left": "550 nm",
                "right": "Vert"
              },
              {
                "left": "600 nm",
                "right": "Jaune"
              },
              {
                "left": "750 nm",
                "right": "Rouge"
              }
            ],
            "explanation": "Quand la longueur d'onde augmente, on passe du violet (vers 400 nm) au rouge (vers 750 nm) : 420 nm violet, 550 nm vert, 600 nm jaune, 750 nm rouge. Une lumière monochromatique, comme celle d'un laser, n'a qu'une seule fréquence, donc une seule couleur."
          }
        }
      ],
      "exercises": [
        {
          "id": "terminale_c_physique_l16_modele_ondulatoire_p06_q1",
          "type": "mcq",
          "prompt": "Une lumière monochromatique est :",
          "options": [
            "Une onde électromagnétique progressive sinusoïdale de fréquence donnée",
            "Un mélange de toutes les couleurs",
            "Une lumière toujours rouge",
            "Une onde mécanique sinusoïdale"
          ],
          "correctAnswerIndex": 0,
          "explanation": "Une lumière monochromatique est une onde électromagnétique sinusoïdale d'une seule fréquence."
        },
        {
          "id": "terminale_c_physique_l16_modele_ondulatoire_p06_q2",
          "type": "mcq",
          "prompt": "La couleur d'une lumière monochromatique est liée à :",
          "options": [
            "Son intensité",
            "La valeur de sa fréquence",
            "La distance de la source",
            "La température de l'écran"
          ],
          "correctAnswerIndex": 1,
          "explanation": "La couleur d'une radiation monochromatique est fixée par sa fréquence."
        },
        {
          "id": "terminale_c_physique_l16_modele_ondulatoire_p06_q3",
          "type": "mcq",
          "prompt": "Les radiations de 420 nm, 550 nm, 600 nm et 750 nm sont respectivement :",
          "options": [
            "Rouge, jaune, vert, violet",
            "Vert, violet, rouge, jaune",
            "Violet, vert, jaune, rouge",
            "Jaune, rouge, violet, vert"
          ],
          "correctAnswerIndex": 2,
          "explanation": "λ = c/f : 7,14 × 10¹⁴ Hz → 420 nm (violet) ; 5,45 × 10¹⁴ Hz → 550 nm (vert) ; 5,00 × 10¹⁴ Hz → 600 nm (jaune) ; 4,00 × 10¹⁴ Hz → 750 nm (rouge)."
        },
        {
          "id": "terminale_c_physique_l16_modele_ondulatoire_p06_q4",
          "type": "mcq",
          "prompt": "Les ondes électromagnétiques présentent, comme toutes les ondes périodiques :",
          "options": [
            "Une périodicité uniquement temporelle",
            "Une périodicité uniquement spatiale",
            "Aucune périodicité",
            "Une double périodicité, temporelle et spatiale"
          ],
          "correctAnswerIndex": 3,
          "explanation": "Une onde périodique se répète dans le temps (période T) et dans l'espace (longueur d'onde λ)."
        },
        {
          "id": "terminale_c_physique_l16_modele_ondulatoire_p06_q5",
          "type": "mcq",
          "prompt": "La lumière d'un laser peut être décrite comme :",
          "options": [
            "Une onde électromagnétique sinusoïdale de fréquence donnée",
            "Un faisceau de particules uniquement",
            "Une onde sonore",
            "Une suite d'éclairs sans périodicité"
          ],
          "correctAnswerIndex": 0,
          "explanation": "Un laser émet une lumière monochromatique : une onde électromagnétique sinusoïdale de fréquence donnée."
        },
        {
          "id": "terminale_c_physique_l16_modele_ondulatoire_p06_q6",
          "type": "mcq",
          "prompt": "Les ondes électromagnétiques sont notamment utilisées :",
          "options": [
            "Uniquement pour l'éclairage",
            "Dans l'industrie et les télécommunications (relais hertziens, radio…)",
            "Uniquement en médecine",
            "Uniquement pour chauffer les aliments"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Les ondes électromagnétiques servent dans l'industrie et les télécommunications : relais hertziens, radio, téléphonie."
        },
        {
          "id": "terminale_c_physique_l16_modele_ondulatoire_p06_relier",
          "type": "match",
          "prompt": "Radiations visibles dans le vide : relie chaque longueur d'onde à sa couleur.",
          "pairs": [
            {
              "left": "420 nm",
              "right": "Violet"
            },
            {
              "left": "550 nm",
              "right": "Vert"
            },
            {
              "left": "600 nm",
              "right": "Jaune"
            },
            {
              "left": "750 nm",
              "right": "Rouge"
            }
          ],
          "explanation": "Quand la longueur d'onde augmente, on passe du violet (vers 400 nm) au rouge (vers 750 nm) : 420 nm violet, 550 nm vert, 600 nm jaune, 750 nm rouge. Une lumière monochromatique, comme celle d'un laser, n'a qu'une seule fréquence, donc une seule couleur."
        }
      ]
    }
  ]
};
