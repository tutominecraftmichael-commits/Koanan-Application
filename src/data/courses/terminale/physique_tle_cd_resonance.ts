import type { CurriculumChapter } from '../../../lib/curriculum/types';

// Leçon reprise de ecole-ci.org — « Leçon 14 : Résonance d'intensité d'un circuit RLC série » (Terminale C/D ; format v2 : mini-leçons de 5 à 8 étapes).
// Source : https://lyc.ecole-ci.org/course/view.php?id=1330
export const PHYSIQUE_TLE_CD_L14_RESONANCE: CurriculumChapter = {
  "id": "terminale_c_physique_l14_resonance",
  "subjectId": "physique_chimie",
  "gradeLevel": "terminale_c",
  "alsoForGrades": [
    "terminale_d"
  ],
  "order": 14,
  "title": "Leçon 14 : Résonance d'intensité d'un circuit RLC série",
  "summary": "Quand la fréquence du générateur égale la fréquence propre N₀ = 1/(2π√(LC)), l'intensité est maximale : Z = R, φ = 0, avec une bande passante ΔN et un facteur de qualité Q = N₀/ΔN qui mesurent la sélectivité.",
  "contentVersion": 2,
  "source": "https://lyc.ecole-ci.org/course/view.php?id=1330",
  "points": [
    {
      "id": "terminale_c_physique_l14_resonance_p01",
      "order": 1,
      "title": "La courbe de résonance d'intensité I = f(N)",
      "summary": "En balayant la fréquence à U constant, I croît, passe par un maximum I₀ à N₀, puis décroît ; I₀ diminue quand R augmente.",
      "conceptExplanation": "Exemple : un montage série (GBF, bobine L = 0,1 H, condensateur C = 5700 nF, résistor R) est alimenté à tension efficace U constante pendant qu'on fait varier la fréquence N du GBF.\nL'intensité efficace I croît d'abord, atteint un maximum, puis décroît : la courbe I = f(N) a la forme d'une cloche centrée sur la fréquence de résonance.\nPour R = 36 Ω, le maximum vaut I₀ = 54,4 mA ; pour R = 200 Ω, il ne vaut plus que I'₀ = 20 mA.\nConclusion : l'intensité efficace du courant à la résonance diminue lorsque R augmente — la résistance est le seul élément qui limite le courant à la résonance.",
      "keyRule": "Courbe en cloche : le sommet donne (N₀, I₀) ; augmenter R abaisse le sommet sans le déplacer.",
      "formulas": [
        {
          "name": "Intensité à la résonance",
          "formula": "I_0 = \\frac{U}{R}",
          "note": "Car à la résonance, l'impédance se réduit à Z = R."
        }
      ],
      "workedExample": {
        "title": "Comparer deux courbes de résonance",
        "statement": "Un circuit RLC série (L = 0,1 H, C = 5700 nF), alimenté à tension efficace constante, est testé avec R = 36 Ω puis R = 200 Ω : les sommets des deux courbes I = f(N) valent 54,4 mA et 20 mA. Associe chaque maximum à sa résistance et conclus.",
        "methodSteps": [
          "Pour R = 36 Ω, le tableau donne un maximum de 54,4 mA à 210 Hz.",
          "Pour R = 200 Ω, le maximum n'est que de 20 mA, au même endroit de l'axe des fréquences.",
          "La résistance plus grande écrête donc la courbe sans changer sa position."
        ],
        "conclusion": "Pour R = 36 Ω, I₀ = 54,4 mA ; pour R = 200 Ω, I'₀ = 20 mA : l'intensité à la résonance diminue quand R augmente."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "methode",
          "stepTitle": "Le protocole : balayer la fréquence à U constant",
          "stepTheme": "Le protocole : balayer la fréquence à U constant",
          "stepBadge": "Le protocole : balayer la fréquence à U constant",
          "paragraphText": "La tension efficace du GBF étant fixée, on fait varier sa fréquence N et on note l'intensité efficace I.\nPar exemple, on relève I de 60 Hz à 300 Hz pour tracer la courbe point par point.",
          "exercise": {
            "id": "terminale_c_physique_l14_resonance_p01_q1",
            "type": "mcq",
            "prompt": "Pour tracer la courbe de résonance d'intensité, on fait varier :",
            "options": [
              "La fréquence du GBF, à tension efficace constante, en relevant I",
              "La tension, à fréquence constante",
              "La résistance seulement",
              "La capacité seulement"
            ],
            "correctAnswerIndex": 0,
            "explanation": "On fixe la tension efficace U du GBF, on fait varier sa fréquence N et on relève l'intensité efficace I pour chaque valeur."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "definition",
          "stepTitle": "La résonance d'intensité : I maximale",
          "stepTheme": "La résonance d'intensité : I maximale",
          "stepBadge": "La résonance d'intensité : I maximale",
          "paragraphText": "• Résonance d'intensité : lorsque la fréquence du GBF est égale à la fréquence propre du circuit, l'intensité efficace I atteint sa valeur maximale, notée I₀.\nLa courbe I = f(N) passe alors par son sommet.",
          "exercise": {
            "id": "terminale_c_physique_l14_resonance_p01_q2",
            "type": "mcq",
            "prompt": "La résonance d'intensité d'un circuit RLC série est le régime où :",
            "options": [
              "L'intensité efficace est minimale",
              "L'intensité efficace est maximale, égale à I₀",
              "La tension est maximale",
              "Le courant est nul"
            ],
            "correctAnswerIndex": 1,
            "explanation": "À la résonance d'intensité, l'intensité efficace atteint son maximum I₀, au sommet de la courbe I = f(N)."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "exemple",
          "stepTitle": "I₀ = 54,4 mA pour R = 36 Ω, 20 mA pour R = 200 Ω",
          "stepTheme": "I₀ = 54,4 mA pour R = 36 Ω, 20 mA pour R = 200 Ω",
          "stepBadge": "I₀ = 54,4 mA pour R = 36 Ω, 20 mA pour R = 200 Ω",
          "paragraphText": "Exemple : un circuit RLC série (L = 0,1 H, C = 5700 nF) alimenté à tension constante donne des maxima très différents selon la résistance.\nPasser de 36 Ω à 200 Ω fait chuter le maximum de 54,4 mA à 20 mA.",
          "exercise": {
            "id": "terminale_c_physique_l14_resonance_p01_q3",
            "type": "mcq",
            "prompt": "Un circuit RLC série (L = 0,1 H ; C = 5700 nF) est alimenté à tension efficace constante, avec R = 36 Ω puis R = 200 Ω. Les sommets des deux courbes I = f(N) valent 54,4 mA et 20 mA. Les intensités maximales pour R = 36 Ω et pour R = 200 Ω valent respectivement :",
            "options": [
              "20 mA et 54,4 mA",
              "54,4 mA dans les deux cas",
              "54,4 mA et 20 mA",
              "211 mA et 90 mA"
            ],
            "correctAnswerIndex": 2,
            "explanation": "Le maximum le plus élevé correspond à la plus petite résistance : 54,4 mA pour 36 Ω, 20 mA pour 200 Ω."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "propriete",
          "stepTitle": "I₀ diminue quand R augmente",
          "stepTheme": "I₀ diminue quand R augmente",
          "stepBadge": "I₀ diminue quand R augmente",
          "paragraphText": "À tension d'alimentation égale, l'intensité de résonance décroît quand la résistance augmente.\nÀ la résonance, en effet, I₀ = U/R : la résistance seule fixe le courant maximal.",
          "exercise": {
            "id": "terminale_c_physique_l14_resonance_p01_q4",
            "type": "mcq",
            "prompt": "Si on augmente la résistance totale d'un circuit RLC alimenté à U constant, l'intensité à la résonance :",
            "options": [
              "Augmente",
              "Ne change pas",
              "Devient infinie",
              "Diminue"
            ],
            "correctAnswerIndex": 3,
            "explanation": "À la résonance, I₀ = U/R : si R augmente à U constant, I₀ diminue."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "propriete",
          "stepTitle": "La forme de la courbe : une cloche",
          "stepTheme": "La forme de la courbe : une cloche",
          "stepBadge": "La forme de la courbe : une cloche",
          "paragraphText": "Loin de la résonance, vers les basses comme vers les hautes fréquences, l'impédance augmente et le courant s'effondre (quelques mA à 60 Hz et à 300 Hz).\nLa courbe I = f(N) a donc un seul maximum, d'autant plus pointu que R est faible.",
          "exercise": {
            "id": "terminale_c_physique_l14_resonance_p01_q5",
            "type": "mcq",
            "prompt": "La courbe I = f(N) d'un circuit RLC série présente :",
            "options": [
              "Un maximum unique à la fréquence de résonance",
              "Deux maxima",
              "Une croissance monotone",
              "Un minimum à la résonance"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Loin de la résonance, l'impédance est grande et le courant faible ; I passe par un seul maximum, à la fréquence de résonance."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "piege",
          "stepTitle": "La fréquence se lit à l'ampèremètre... non, au GBF",
          "stepTheme": "La fréquence se lit à l'ampèremètre... non, au GBF",
          "stepBadge": "La fréquence se lit à l'ampèremètre... non, au GBF",
          "paragraphText": "Piège de lecture du tableau : la première ligne donne la fréquence imposée par le GBF, la seconde l'intensité mesurée à l'ampèremètre.\nLa fréquence de résonance est celle du générateur au sommet de la courbe, pas une grandeur mesurée dans le circuit.",
          "exercise": {
            "id": "terminale_c_physique_l14_resonance_p01_q6",
            "type": "mcq",
            "prompt": "Dans le montage de la courbe de résonance, la fréquence N est :",
            "options": [
              "Mesurée à l'ampèremètre",
              "Imposée et réglée par le GBF",
              "Calculée à partir de I",
              "Toujours égale à 50 Hz"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Le GBF impose la fréquence (oscillations forcées) ; l'ampèremètre ne donne que I."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier les idées de la courbe de résonance",
          "stepTheme": "Retenir : relier les idées de la courbe de résonance",
          "stepBadge": "Retenir : relier les idées de la courbe de résonance",
          "paragraphText": "La courbe I = f(N) résume le comportement d'un circuit RLC.\nAvant de continuer, vérifie que tu sais relier chaque élément à ce qui lui correspond, de tête.",
          "exercise": {
            "id": "terminale_c_physique_l14_resonance_p01_relier",
            "type": "match",
            "prompt": "Courbe de résonance I = f(N) d'un circuit RLC série sous tension U constante : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "Résonance d'intensité",
                "right": "I maximale"
              },
              {
                "left": "Intensité à la résonance I₀",
                "right": "U/R"
              },
              {
                "left": "R augmente",
                "right": "Le sommet de la courbe s'abaisse"
              },
              {
                "left": "Loin de la résonance",
                "right": "Le courant devient très faible"
              }
            ],
            "explanation": "À la résonance, I atteint son maximum I₀ = U/R : augmenter R abaisse le sommet sans le déplacer. Loin de la résonance, l'impédance augmente et le courant devient très faible : la courbe a une forme de cloche."
          }
        }
      ],
      "exercises": [
        {
          "id": "terminale_c_physique_l14_resonance_p01_q1",
          "type": "mcq",
          "prompt": "Pour tracer la courbe de résonance d'intensité, on fait varier :",
          "options": [
            "La fréquence du GBF, à tension efficace constante, en relevant I",
            "La tension, à fréquence constante",
            "La résistance seulement",
            "La capacité seulement"
          ],
          "correctAnswerIndex": 0,
          "explanation": "On fixe la tension efficace U du GBF, on fait varier sa fréquence N et on relève l'intensité efficace I pour chaque valeur."
        },
        {
          "id": "terminale_c_physique_l14_resonance_p01_q2",
          "type": "mcq",
          "prompt": "La résonance d'intensité d'un circuit RLC série est le régime où :",
          "options": [
            "L'intensité efficace est minimale",
            "L'intensité efficace est maximale, égale à I₀",
            "La tension est maximale",
            "Le courant est nul"
          ],
          "correctAnswerIndex": 1,
          "explanation": "À la résonance d'intensité, l'intensité efficace atteint son maximum I₀, au sommet de la courbe I = f(N)."
        },
        {
          "id": "terminale_c_physique_l14_resonance_p01_q3",
          "type": "mcq",
          "prompt": "Un circuit RLC série (L = 0,1 H ; C = 5700 nF) est alimenté à tension efficace constante, avec R = 36 Ω puis R = 200 Ω. Les sommets des deux courbes I = f(N) valent 54,4 mA et 20 mA. Les intensités maximales pour R = 36 Ω et pour R = 200 Ω valent respectivement :",
          "options": [
            "20 mA et 54,4 mA",
            "54,4 mA dans les deux cas",
            "54,4 mA et 20 mA",
            "211 mA et 90 mA"
          ],
          "correctAnswerIndex": 2,
          "explanation": "Le maximum le plus élevé correspond à la plus petite résistance : 54,4 mA pour 36 Ω, 20 mA pour 200 Ω."
        },
        {
          "id": "terminale_c_physique_l14_resonance_p01_q4",
          "type": "mcq",
          "prompt": "Si on augmente la résistance totale d'un circuit RLC alimenté à U constant, l'intensité à la résonance :",
          "options": [
            "Augmente",
            "Ne change pas",
            "Devient infinie",
            "Diminue"
          ],
          "correctAnswerIndex": 3,
          "explanation": "À la résonance, I₀ = U/R : si R augmente à U constant, I₀ diminue."
        },
        {
          "id": "terminale_c_physique_l14_resonance_p01_q5",
          "type": "mcq",
          "prompt": "La courbe I = f(N) d'un circuit RLC série présente :",
          "options": [
            "Un maximum unique à la fréquence de résonance",
            "Deux maxima",
            "Une croissance monotone",
            "Un minimum à la résonance"
          ],
          "correctAnswerIndex": 0,
          "explanation": "Loin de la résonance, l'impédance est grande et le courant faible ; I passe par un seul maximum, à la fréquence de résonance."
        },
        {
          "id": "terminale_c_physique_l14_resonance_p01_q6",
          "type": "mcq",
          "prompt": "Dans le montage de la courbe de résonance, la fréquence N est :",
          "options": [
            "Mesurée à l'ampèremètre",
            "Imposée et réglée par le GBF",
            "Calculée à partir de I",
            "Toujours égale à 50 Hz"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Le GBF impose la fréquence (oscillations forcées) ; l'ampèremètre ne donne que I."
        },
        {
          "id": "terminale_c_physique_l14_resonance_p01_relier",
          "type": "match",
          "prompt": "Courbe de résonance I = f(N) d'un circuit RLC série sous tension U constante : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "Résonance d'intensité",
              "right": "I maximale"
            },
            {
              "left": "Intensité à la résonance I₀",
              "right": "U/R"
            },
            {
              "left": "R augmente",
              "right": "Le sommet de la courbe s'abaisse"
            },
            {
              "left": "Loin de la résonance",
              "right": "Le courant devient très faible"
            }
          ],
          "explanation": "À la résonance, I atteint son maximum I₀ = U/R : augmenter R abaisse le sommet sans le déplacer. Loin de la résonance, l'impédance augmente et le courant devient très faible : la courbe a une forme de cloche."
        }
      ]
    },
    {
      "id": "terminale_c_physique_l14_resonance_p02",
      "order": 2,
      "title": "La fréquence de résonance N₀ = 1/(2π√(LC))",
      "summary": "La condition Lω₀ = 1/(Cω₀) donne la fréquence propre du circuit ; elle ne dépend ni de R ni de U.",
      "conceptExplanation": "I est maximale quand l'impédance est minimale, c'est-à-dire quand le terme réactif s'annule : Lω₀ = 1/(Cω₀), soit LC·ω₀² = 1.\nOn en tire la pulsation propre ω₀ = 1/√(LC) et la fréquence propre N₀ = 1/(2π√(LC)).\nExemple : pour L = 0,1 H et C = 5700 nF, le calcul donne N₀ = 210,9 Hz, et la lecture graphique des courbes donne la même valeur, N₀ = 211 Hz, pour R = 36 Ω comme pour R = 200 Ω.\nConclusion : la fréquence de résonance d'un circuit RLC est indépendante de la résistance R — c'est la fréquence propre du circuit LC.",
      "keyRule": "N₀ = 1/(2π√(LC)) : seuls L et C comptent ; R et U n'y changent rien.",
      "formulas": [
        {
          "name": "Condition de résonance",
          "formula": "L\\omega_0 = \\frac{1}{C\\omega_0} \\quad \\text{soit} \\quad L C \\omega_0^2 = 1",
          "note": "Les effets de la bobine et du condensateur se compensent."
        },
        {
          "name": "Fréquence de résonance",
          "formula": "N_0 = \\frac{1}{2\\pi\\sqrt{LC}}",
          "note": "En hertz ; ω₀ = 1/√(LC) en rad/s."
        }
      ],
      "workedExample": {
        "title": "Calculer une fréquence propre : L = 1 H, C = 10 µF",
        "statement": "Un circuit RLC série comporte un condensateur de capacité C = 10 µF et une bobine d'inductance L = 1 H. Détermine sa fréquence propre N₀.",
        "methodSteps": [
          "On applique N₀ = 1/(2π√(LC)).",
          "Le produit LC vaut 10⁻⁵ s², dont la racine est environ 3,16 × 10⁻³ s.",
          "La solution obtient N₀ = 50,32 Hz."
        ],
        "conclusion": "N₀ = 1/(2π√(LC)) = 1/(2π√(1 × 10 × 10⁻⁶)) ≈ 50,32 Hz, proche de la fréquence du secteur."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "propriete",
          "stepTitle": "La condition de résonance : Lω₀ = 1/(Cω₀)",
          "stepTheme": "La condition de résonance : Lω₀ = 1/(Cω₀)",
          "stepBadge": "La condition de résonance : Lω₀ = 1/(Cω₀)",
          "paragraphText": "À la résonance, l'impédance Z = √(R² + (Lω − 1/(Cω))²) est minimale : le terme entre parenthèses doit être nul.\nC'est la compensation exacte des effets de la bobine et du condensateur.",
          "exercise": {
            "id": "terminale_c_physique_l14_resonance_p02_q1",
            "type": "mcq",
            "prompt": "La condition de résonance d'intensité d'un circuit RLC série est :",
            "options": [
              "$L\\omega_0 = 1/(C\\omega_0)$",
              "$L\\omega_0 = R$",
              "$C\\omega_0 = R$",
              "$L = C$"
            ],
            "correctAnswerIndex": 0,
            "explanation": "À la résonance, Lω₀ = 1/(Cω₀), ce qui équivaut à LC·ω₀² = 1."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "propriete",
          "stepTitle": "La formule de la fréquence propre",
          "stepTheme": "La formule de la fréquence propre",
          "stepBadge": "La formule de la fréquence propre",
          "paragraphText": "De LC·ω₀² = 1 et ω₀ = 2πN₀, on tire N₀ = 1/(2π√(LC)).\nAugmenter L ou C abaisse la fréquence propre ; ce sont les deux seuls paramètres de la formule.",
          "exercise": {
            "id": "terminale_c_physique_l14_resonance_p02_q2",
            "type": "mcq",
            "prompt": "La fréquence de résonance d'un circuit RLC série est :",
            "options": [
              "$N_0 = 2\\pi\\sqrt{LC}$",
              "$N_0 = 1/(2\\pi\\sqrt{LC})$",
              "$N_0 = \\sqrt{LC}/(2\\pi)$",
              "$N_0 = 1/(2\\pi R C)$"
            ],
            "correctAnswerIndex": 1,
            "explanation": "LC·ω₀² = 1 avec ω₀ = 2πN₀ donne N₀ = 1/(2π√(LC)) ; la dernière expression ne contient pas L : elle concerne un circuit RC, sans bobine."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "exemple",
          "stepTitle": "N₀ = 211 Hz pour L = 0,1 H et C = 5700 nF",
          "stepTheme": "N₀ = 211 Hz pour L = 0,1 H et C = 5700 nF",
          "stepBadge": "N₀ = 211 Hz pour L = 0,1 H et C = 5700 nF",
          "paragraphText": "Avec L = 0,1 H et C = 5700 nF, le calcul donne N₀ = 210,9 Hz.\nGraphiquement, les deux courbes (R = 36 Ω et R = 200 Ω) culminent à la même abscisse : N₀ = 211 Hz.",
          "exercise": {
            "id": "terminale_c_physique_l14_resonance_p02_q3",
            "type": "mcq",
            "prompt": "La fréquence de résonance du circuit étudié (L = 0,1 H ; C = 5700 nF) vaut environ :",
            "options": [
              "50 Hz",
              "100 Hz",
              "211 Hz",
              "500 Hz"
            ],
            "correctAnswerIndex": 2,
            "explanation": "N₀ = 1/(2π√(0,1 × 5,7 × 10⁻⁶)) ≈ 210,9 Hz, et les deux courbes (R = 36 Ω et R = 200 Ω) culminent bien vers 211 Hz."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "propriete",
          "stepTitle": "N₀ est indépendante de R",
          "stepTheme": "N₀ est indépendante de R",
          "stepBadge": "N₀ est indépendante de R",
          "paragraphText": "La fréquence de résonance est indépendante de la résistance R.\nR règle la hauteur et la largeur de la courbe, mais pas la position de son sommet.",
          "exercise": {
            "id": "terminale_c_physique_l14_resonance_p02_q4",
            "type": "mcq",
            "prompt": "Si on double la résistance d'un circuit RLC sans changer L et C, sa fréquence de résonance :",
            "options": [
              "Double",
              "Est divisée par deux",
              "Augmente légèrement",
              "Ne change pas"
            ],
            "correctAnswerIndex": 3,
            "explanation": "La formule N₀ = 1/(2π√(LC)) ne contient pas R : les courbes pour R = 36 Ω et R = 200 Ω culminent à la même fréquence."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "exemple",
          "stepTitle": "N₀ = 50,32 Hz pour L = 1 H et C = 10 µF",
          "stepTheme": "N₀ = 50,32 Hz pour L = 1 H et C = 10 µF",
          "stepBadge": "N₀ = 50,32 Hz pour L = 1 H et C = 10 µF",
          "paragraphText": "Exemple : pour une bobine de 1 H associée à un condensateur de 10 µF, la fréquence propre tombe près de celle du secteur.\nLe calcul N₀ = 1/(2π√(LC)) donne N₀ ≈ 50,32 Hz.",
          "exercise": {
            "id": "terminale_c_physique_l14_resonance_p02_q5",
            "type": "mcq",
            "prompt": "La fréquence propre d'un circuit RLC série (L = 1 H ; C = 10 µF) vaut environ :",
            "options": [
              "50,32 Hz",
              "211 Hz",
              "5,03 Hz",
              "503 Hz"
            ],
            "correctAnswerIndex": 0,
            "explanation": "N₀ = 1/(2π√(LC)) = 1/(2π√(10⁻⁵)) ≈ 50,32 Hz."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "exemple",
          "stepTitle": "Choisir C pour résonner à 50 Hz",
          "stepTheme": "Choisir C pour résonner à 50 Hz",
          "stepBadge": "Choisir C pour résonner à 50 Hz",
          "paragraphText": "Exemple : un circuit (R = 10 Ω, L = 0,1 H) est alimenté à la fréquence N = 50 Hz.\nLa capacité qui met le circuit en résonance à cette fréquence, tirée de LC·ω² = 1, vaut C = 101 µF.",
          "exercise": {
            "id": "terminale_c_physique_l14_resonance_p02_q6",
            "type": "mcq",
            "prompt": "Un circuit RLC série comporte R = 10 Ω et une bobine L = 0,1 H ; il est alimenté à 50 Hz. La capacité qui le met en résonance à cette fréquence vaut environ :",
            "options": [
              "10 µF",
              "101 µF",
              "1 µF",
              "5700 nF"
            ],
            "correctAnswerIndex": 1,
            "explanation": "LC·ω² = 1 donne C = 1/(L·4π²N²) = 1/(0,1 × 4π² × 50²) ≈ 101 µF."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier la fréquence de résonance",
          "stepTheme": "Retenir : relier la fréquence de résonance",
          "stepBadge": "Retenir : relier la fréquence de résonance",
          "paragraphText": "La fréquence de résonance ne dépend que de deux composants.\nAvant de continuer, vérifie que tu sais relier chaque élément à ce qui lui correspond, de tête.",
          "exercise": {
            "id": "terminale_c_physique_l14_resonance_p02_relier",
            "type": "match",
            "prompt": "Circuit RLC série (L, C, R) : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "Condition de résonance",
                "right": "L·ω₀ = 1/(C·ω₀)"
              },
              {
                "left": "Fréquence de résonance N₀",
                "right": "1/(2π√(LC))"
              },
              {
                "left": "Influence de R sur N₀",
                "right": "Aucune"
              },
              {
                "left": "L ou C augmente",
                "right": "N₀ diminue"
              }
            ],
            "explanation": "La résonance a lieu quand Lω₀ = 1/(Cω₀), soit LC·ω₀² = 1 et N₀ = 1/(2π√(LC)). Seuls L et C comptent : R n'influe pas sur N₀, et augmenter L ou C abaisse la fréquence de résonance."
          }
        }
      ],
      "exercises": [
        {
          "id": "terminale_c_physique_l14_resonance_p02_q1",
          "type": "mcq",
          "prompt": "La condition de résonance d'intensité d'un circuit RLC série est :",
          "options": [
            "$L\\omega_0 = 1/(C\\omega_0)$",
            "$L\\omega_0 = R$",
            "$C\\omega_0 = R$",
            "$L = C$"
          ],
          "correctAnswerIndex": 0,
          "explanation": "À la résonance, Lω₀ = 1/(Cω₀), ce qui équivaut à LC·ω₀² = 1."
        },
        {
          "id": "terminale_c_physique_l14_resonance_p02_q2",
          "type": "mcq",
          "prompt": "La fréquence de résonance d'un circuit RLC série est :",
          "options": [
            "$N_0 = 2\\pi\\sqrt{LC}$",
            "$N_0 = 1/(2\\pi\\sqrt{LC})$",
            "$N_0 = \\sqrt{LC}/(2\\pi)$",
            "$N_0 = 1/(2\\pi R C)$"
          ],
          "correctAnswerIndex": 1,
          "explanation": "LC·ω₀² = 1 avec ω₀ = 2πN₀ donne N₀ = 1/(2π√(LC)) ; la dernière expression ne contient pas L : elle concerne un circuit RC, sans bobine."
        },
        {
          "id": "terminale_c_physique_l14_resonance_p02_q3",
          "type": "mcq",
          "prompt": "La fréquence de résonance du circuit étudié (L = 0,1 H ; C = 5700 nF) vaut environ :",
          "options": [
            "50 Hz",
            "100 Hz",
            "211 Hz",
            "500 Hz"
          ],
          "correctAnswerIndex": 2,
          "explanation": "N₀ = 1/(2π√(0,1 × 5,7 × 10⁻⁶)) ≈ 210,9 Hz, et les deux courbes (R = 36 Ω et R = 200 Ω) culminent bien vers 211 Hz."
        },
        {
          "id": "terminale_c_physique_l14_resonance_p02_q4",
          "type": "mcq",
          "prompt": "Si on double la résistance d'un circuit RLC sans changer L et C, sa fréquence de résonance :",
          "options": [
            "Double",
            "Est divisée par deux",
            "Augmente légèrement",
            "Ne change pas"
          ],
          "correctAnswerIndex": 3,
          "explanation": "La formule N₀ = 1/(2π√(LC)) ne contient pas R : les courbes pour R = 36 Ω et R = 200 Ω culminent à la même fréquence."
        },
        {
          "id": "terminale_c_physique_l14_resonance_p02_q5",
          "type": "mcq",
          "prompt": "La fréquence propre d'un circuit RLC série (L = 1 H ; C = 10 µF) vaut environ :",
          "options": [
            "50,32 Hz",
            "211 Hz",
            "5,03 Hz",
            "503 Hz"
          ],
          "correctAnswerIndex": 0,
          "explanation": "N₀ = 1/(2π√(LC)) = 1/(2π√(10⁻⁵)) ≈ 50,32 Hz."
        },
        {
          "id": "terminale_c_physique_l14_resonance_p02_q6",
          "type": "mcq",
          "prompt": "Un circuit RLC série comporte R = 10 Ω et une bobine L = 0,1 H ; il est alimenté à 50 Hz. La capacité qui le met en résonance à cette fréquence vaut environ :",
          "options": [
            "10 µF",
            "101 µF",
            "1 µF",
            "5700 nF"
          ],
          "correctAnswerIndex": 1,
          "explanation": "LC·ω² = 1 donne C = 1/(L·4π²N²) = 1/(0,1 × 4π² × 50²) ≈ 101 µF."
        },
        {
          "id": "terminale_c_physique_l14_resonance_p02_relier",
          "type": "match",
          "prompt": "Circuit RLC série (L, C, R) : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "Condition de résonance",
              "right": "L·ω₀ = 1/(C·ω₀)"
            },
            {
              "left": "Fréquence de résonance N₀",
              "right": "1/(2π√(LC))"
            },
            {
              "left": "Influence de R sur N₀",
              "right": "Aucune"
            },
            {
              "left": "L ou C augmente",
              "right": "N₀ diminue"
            }
          ],
          "explanation": "La résonance a lieu quand Lω₀ = 1/(Cω₀), soit LC·ω₀² = 1 et N₀ = 1/(2π√(LC)). Seuls L et C comptent : R n'influe pas sur N₀, et augmenter L ou C abaisse la fréquence de résonance."
        }
      ]
    },
    {
      "id": "terminale_c_physique_l14_resonance_p03",
      "order": 3,
      "title": "À la résonance : Z = R et φ = 0",
      "summary": "Le circuit se comporte comme un conducteur ohmique : impédance minimale égale à R, tension et courant en phase, I₀ = U/R.",
      "conceptExplanation": "À la résonance d'intensité, Lω = 1/(Cω), donc l'expression de l'impédance se réduit à Z = R.\nLe circuit RLC se comporte alors comme un conducteur ohmique : Z = R et φ = 0, la tension et le courant sont en phase.\nC'est ce critère — deux sinusoïdes en phase à l'oscilloscope — qui permet de repérer la résonance sans même mesurer le maximum de courant.\nExemple : une bobine de résistance r = 10 Ω (L = 0,25 H), en série avec C = 1,5 µF, présente à la résonance une impédance Z = 10 Ω, avec une fréquence propre d'environ 260 Hz.",
      "keyRule": "Résonance ⇔ u et i en phase ⇔ Z minimale = résistance totale du circuit.",
      "formulas": [
        {
          "name": "Impédance à la résonance",
          "formula": "Z = R_{totale}",
          "note": "R totale inclut la résistance interne de la bobine si elle existe."
        },
        {
          "name": "Phase à la résonance",
          "formula": "\\varphi = 0",
          "note": "u et i sont en phase : le circuit est purement résistif."
        }
      ],
      "workedExample": {
        "title": "Z et N₀ à la résonance d'une bobine résistive",
        "statement": "Une bobine de résistance r = 10 Ω et d'inductance L = 0,25 H est en série avec un condensateur de 1,5 µF, à la résonance d'intensité. Détermine l'impédance du circuit et la fréquence du courant.",
        "methodSteps": [
          "À la résonance, l'impédance se réduit à la résistance totale : Z = r = 10 Ω.",
          "La fréquence est la fréquence propre : N₀ = 1/(2π√(LC)).",
          "La solution obtient N₀ = 260,4 Hz."
        ],
        "conclusion": "À la résonance, Z = r = 10 Ω (pas d'autre résistance) et la fréquence vaut N₀ = 1/(2π√(LC)) = 1/(2π√(0,25 × 1,5 × 10⁻⁶)) ≈ 260 Hz."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "propriete",
          "stepTitle": "L'impédance est minimale et vaut R",
          "stepTheme": "L'impédance est minimale et vaut R",
          "stepBadge": "L'impédance est minimale et vaut R",
          "paragraphText": "À la résonance, le terme réactif de Z s'annule : il ne reste que la résistance.\nC'est la plus petite valeur possible de l'impédance, ce qui explique le maximum du courant.",
          "exercise": {
            "id": "terminale_c_physique_l14_resonance_p03_q1",
            "type": "mcq",
            "prompt": "À la résonance d'intensité, l'impédance d'un circuit RLC série vaut :",
            "options": [
              "Z = R, sa valeur minimale",
              "Z = Lω + 1/(Cω)",
              "Z = 0",
              "Z est maximale"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Le terme réactif s'annule et il reste Z = R ; Z = 0 serait un court-circuit, impossible avec R présente."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "propriete",
          "stepTitle": "Le circuit se comporte comme un conducteur ohmique",
          "stepTheme": "Le circuit se comporte comme un conducteur ohmique",
          "stepBadge": "Le circuit se comporte comme un conducteur ohmique",
          "paragraphText": "Avec Z = R et φ = 0, tout se passe comme si la bobine et le condensateur avaient disparu.\nÀ la résonance, le circuit RLC se comporte donc comme un conducteur ohmique.",
          "exercise": {
            "id": "terminale_c_physique_l14_resonance_p03_q2",
            "type": "mcq",
            "prompt": "À la résonance, le circuit RLC série se comporte comme :",
            "options": [
              "Un condensateur seul",
              "Un conducteur ohmique de résistance R",
              "Une bobine seule",
              "Un circuit ouvert"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Z = R et φ = 0 : le circuit est purement résistif, comme un conducteur ohmique."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "propriete",
          "stepTitle": "u et i en phase : le critère visuel",
          "stepTheme": "u et i en phase : le critère visuel",
          "stepBadge": "u et i en phase : le critère visuel",
          "paragraphText": "Sur l'oscilloscope bicourbe, la résonance se reconnaît à la superposition des passages par zéro des deux sinusoïdes.\nC'est le critère le plus simple : si u et i sont en phase à 148 Hz, la fréquence de résonance est N₀ = 148 Hz.",
          "exercise": {
            "id": "terminale_c_physique_l14_resonance_p03_q3",
            "type": "mcq",
            "prompt": "À l'oscilloscope, on reconnaît la résonance d'intensité au fait que les sinusoïdes de u et de i sont :",
            "options": [
              "En opposition de phase",
              "Décalées d'un quart de période",
              "En phase",
              "D'amplitudes égales"
            ],
            "correctAnswerIndex": 2,
            "explanation": "φ = 0 à la résonance : la tension et l'intensité passent par zéro au même instant."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "exemple",
          "stepTitle": "Bobine résistive : Z = 10 Ω et N₀ ≈ 260 Hz",
          "stepTheme": "Bobine résistive : Z = 10 Ω et N₀ ≈ 260 Hz",
          "stepBadge": "Bobine résistive : Z = 10 Ω et N₀ ≈ 260 Hz",
          "paragraphText": "Exemple : une bobine (r = 10 Ω, L = 0,25 H) est en série avec un condensateur de 1,5 µF, sans résistor séparé : sa résistance interne r = 10 Ω est la résistance totale du circuit.\nÀ la résonance, Z = 10 Ω et la fréquence propre vaut environ 260 Hz.",
          "exercise": {
            "id": "terminale_c_physique_l14_resonance_p03_q4",
            "type": "mcq",
            "prompt": "Une bobine de résistance r = 10 Ω et d'inductance L = 0,25 H est en série avec un condensateur C = 1,5 µF (sans autre résistor). À la résonance d'intensité :",
            "options": [
              "Z = 260 Ω et N₀ = 10 Hz",
              "Z = 0 Ω et N₀ = 260,4 Hz",
              "Z = 10 Ω et N₀ = 50 Hz",
              "Z = 10 Ω et N₀ = 260,4 Hz"
            ],
            "correctAnswerIndex": 3,
            "explanation": "Z = r = 10 Ω (seule résistance du circuit) et N₀ = 1/(2π√(LC)) ≈ 260 Hz."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "piege",
          "stepTitle": "La résistance totale inclut celle de la bobine",
          "stepTheme": "La résistance totale inclut celle de la bobine",
          "stepBadge": "La résistance totale inclut celle de la bobine",
          "paragraphText": "Piège : si la bobine a une résistance interne r, l'impédance à la résonance est Z = R + r, pas R.\nExemple : avec un résistor R = 400 Ω et une bobine de résistance r = 7,5 Ω, c'est R + r = 407,5 Ω qui limite le courant, d'où I = U/(R + r) ≈ 4,9 mA pour U = 2,0 V.",
          "exercise": {
            "id": "terminale_c_physique_l14_resonance_p03_q5",
            "type": "mcq",
            "prompt": "À la résonance, si la bobine a une résistance interne r en plus du résistor R, l'impédance vaut :",
            "options": [
              "Z = R + r",
              "Z = R, la résistance externe seule",
              "Z = r, la résistance interne seule",
              "Z = R − r"
            ],
            "correctAnswerIndex": 0,
            "explanation": "À la résonance, le terme réactif s'annule et il reste toute la résistance du circuit : Z = R + r, donc I = U/(R + r)."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "propriete",
          "stepTitle": "Retrouver L à partir de la fréquence de résonance",
          "stepTheme": "Retrouver L à partir de la fréquence de résonance",
          "stepBadge": "Retrouver L à partir de la fréquence de résonance",
          "paragraphText": "La relation LC·ω₀² = 1 s'inverse : connaissant C et la fréquence où u et i sont en phase, on calcule L.\nExemple : pour C = 6,1 µF et N₀ = 148 Hz, on obtient L = 1/(C·4π²N₀²) ≈ 0,19 H.",
          "exercise": {
            "id": "terminale_c_physique_l14_resonance_p03_q6",
            "type": "mcq",
            "prompt": "Dans un circuit RLC série, le condensateur a pour capacité C = 6,1 µF ; u et i sont en phase pour N₀ = 148 Hz. L'inductance de la bobine vaut environ :",
            "options": [
              "0,019 H",
              "0,19 H",
              "1,9 H",
              "0,1 H"
            ],
            "correctAnswerIndex": 1,
            "explanation": "L = 1/(C·4π²N₀²) = 1/(6,1 × 10⁻⁶ × 4π² × 148²) ≈ 0,19 H."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier ce qui se passe à la résonance",
          "stepTheme": "Retenir : relier ce qui se passe à la résonance",
          "stepBadge": "Retenir : relier ce qui se passe à la résonance",
          "paragraphText": "À la résonance, le circuit RLC se comporte d'une façon très simple.\nAvant de continuer, vérifie que tu sais relier chaque élément à ce qui lui correspond, de tête.",
          "exercise": {
            "id": "terminale_c_physique_l14_resonance_p03_relier",
            "type": "match",
            "prompt": "Circuit RLC série à la résonance : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "Impédance Z",
                "right": "Minimale, égale à la résistance totale"
              },
              {
                "left": "Déphasage φ",
                "right": "Nul : u et i en phase"
              },
              {
                "left": "Bobine de résistance r et résistor R",
                "right": "Z = R + r"
              },
              {
                "left": "Comportement global du circuit",
                "right": "Comme un conducteur ohmique"
              }
            ],
            "explanation": "À la résonance, le terme réactif s'annule : Z est minimale et égale à la résistance totale (R + r si la bobine est résistive), et φ = 0. Le circuit se comporte comme un simple conducteur ohmique."
          }
        }
      ],
      "exercises": [
        {
          "id": "terminale_c_physique_l14_resonance_p03_q1",
          "type": "mcq",
          "prompt": "À la résonance d'intensité, l'impédance d'un circuit RLC série vaut :",
          "options": [
            "Z = R, sa valeur minimale",
            "Z = Lω + 1/(Cω)",
            "Z = 0",
            "Z est maximale"
          ],
          "correctAnswerIndex": 0,
          "explanation": "Le terme réactif s'annule et il reste Z = R ; Z = 0 serait un court-circuit, impossible avec R présente."
        },
        {
          "id": "terminale_c_physique_l14_resonance_p03_q2",
          "type": "mcq",
          "prompt": "À la résonance, le circuit RLC série se comporte comme :",
          "options": [
            "Un condensateur seul",
            "Un conducteur ohmique de résistance R",
            "Une bobine seule",
            "Un circuit ouvert"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Z = R et φ = 0 : le circuit est purement résistif, comme un conducteur ohmique."
        },
        {
          "id": "terminale_c_physique_l14_resonance_p03_q3",
          "type": "mcq",
          "prompt": "À l'oscilloscope, on reconnaît la résonance d'intensité au fait que les sinusoïdes de u et de i sont :",
          "options": [
            "En opposition de phase",
            "Décalées d'un quart de période",
            "En phase",
            "D'amplitudes égales"
          ],
          "correctAnswerIndex": 2,
          "explanation": "φ = 0 à la résonance : la tension et l'intensité passent par zéro au même instant."
        },
        {
          "id": "terminale_c_physique_l14_resonance_p03_q4",
          "type": "mcq",
          "prompt": "Une bobine de résistance r = 10 Ω et d'inductance L = 0,25 H est en série avec un condensateur C = 1,5 µF (sans autre résistor). À la résonance d'intensité :",
          "options": [
            "Z = 260 Ω et N₀ = 10 Hz",
            "Z = 0 Ω et N₀ = 260,4 Hz",
            "Z = 10 Ω et N₀ = 50 Hz",
            "Z = 10 Ω et N₀ = 260,4 Hz"
          ],
          "correctAnswerIndex": 3,
          "explanation": "Z = r = 10 Ω (seule résistance du circuit) et N₀ = 1/(2π√(LC)) ≈ 260 Hz."
        },
        {
          "id": "terminale_c_physique_l14_resonance_p03_q5",
          "type": "mcq",
          "prompt": "À la résonance, si la bobine a une résistance interne r en plus du résistor R, l'impédance vaut :",
          "options": [
            "Z = R + r",
            "Z = R, la résistance externe seule",
            "Z = r, la résistance interne seule",
            "Z = R − r"
          ],
          "correctAnswerIndex": 0,
          "explanation": "À la résonance, le terme réactif s'annule et il reste toute la résistance du circuit : Z = R + r, donc I = U/(R + r)."
        },
        {
          "id": "terminale_c_physique_l14_resonance_p03_q6",
          "type": "mcq",
          "prompt": "Dans un circuit RLC série, le condensateur a pour capacité C = 6,1 µF ; u et i sont en phase pour N₀ = 148 Hz. L'inductance de la bobine vaut environ :",
          "options": [
            "0,019 H",
            "0,19 H",
            "1,9 H",
            "0,1 H"
          ],
          "correctAnswerIndex": 1,
          "explanation": "L = 1/(C·4π²N₀²) = 1/(6,1 × 10⁻⁶ × 4π² × 148²) ≈ 0,19 H."
        },
        {
          "id": "terminale_c_physique_l14_resonance_p03_relier",
          "type": "match",
          "prompt": "Circuit RLC série à la résonance : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "Impédance Z",
              "right": "Minimale, égale à la résistance totale"
            },
            {
              "left": "Déphasage φ",
              "right": "Nul : u et i en phase"
            },
            {
              "left": "Bobine de résistance r et résistor R",
              "right": "Z = R + r"
            },
            {
              "left": "Comportement global du circuit",
              "right": "Comme un conducteur ohmique"
            }
          ],
          "explanation": "À la résonance, le terme réactif s'annule : Z est minimale et égale à la résistance totale (R + r si la bobine est résistive), et φ = 0. Le circuit se comporte comme un simple conducteur ohmique."
        }
      ]
    },
    {
      "id": "terminale_c_physique_l14_resonance_p04",
      "order": 4,
      "title": "La bande passante à 3 décibels",
      "summary": "Intervalle des fréquences où I ≥ I₀/√2 ; sa largeur ΔN = N₂ − N₁ = R/(2πL) augmente avec R.",
      "conceptExplanation": "La bande passante à 3 décibels (3 dB) d'un circuit RLC série est l'intervalle des fréquences pour lesquelles l'intensité reste au moins égale à I₀/√2.\nSa largeur est ΔN = N₂ − N₁, où N₁ et N₂ sont les fréquences de coupure où I vaut exactement I₀/√2.\nPour R = 36 Ω : I₀/√2 = 38,47 mA, atteint à N₁ = 180 Hz et N₂ = 240 Hz, d'où ΔN = 60 Hz ; pour R = 200 Ω : I'₀/√2 = 14,14 mA, N'₁ = 160 Hz et N'₂ = 250 Hz, d'où ΔN' = 90 Hz.\nLa largeur de bande est aussi donnée par Δω = R/L, soit ΔN = R/(2πL) : elle augmente avec la résistance R.",
      "keyRule": "Bande passante : I ≥ I₀/√2 entre N₁ et N₂ ; ΔN = R/(2πL) — plus R est grand, plus la bande est large.",
      "formulas": [
        {
          "name": "Largeur de la bande passante",
          "formula": "\\Delta N = N_2 - N_1 = \\frac{R}{2\\pi L}",
          "note": "En Hz ; en pulsations : Δω = R/L."
        },
        {
          "name": "Fréquences de coupure",
          "formula": "I(N_1) = I(N_2) = \\frac{I_0}{\\sqrt{2}}",
          "note": "Définition de la bande passante à 3 dB."
        }
      ],
      "workedExample": {
        "title": "Déterminer une bande passante : 21 Hz",
        "statement": "La courbe I = f(N) d'un circuit culmine à I₀ = 500 mA pour N₀ = 260 Hz. La droite horizontale à I₀/√2 = 354 mA coupe la courbe en N₁ = 250 Hz et N₂ = 271 Hz. Détermine la bande passante.",
        "methodSteps": [
          "Les fréquences de coupure sont lues aux intersections de la courbe avec le niveau I₀/√2.",
          "La largeur vaut ΔN = N₂ − N₁ = 271 − 250.",
          "La solution obtient ΔN = 21 Hz, une bande étroite."
        ],
        "conclusion": "ΔN = N₂ − N₁ = 271 − 250 = 21 Hz."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "definition",
          "stepTitle": "La définition de la bande passante à 3 dB",
          "stepTheme": "La définition de la bande passante à 3 dB",
          "stepBadge": "La définition de la bande passante à 3 dB",
          "paragraphText": "• Bande passante à 3 dB : intervalle des fréquences pour lesquelles l'intensité efficace vérifie I ≥ I₀/√2.\nEn dessous de ce seuil (environ 71 % du maximum), le circuit est considéré comme ne répondant plus assez.",
          "exercise": {
            "id": "terminale_c_physique_l14_resonance_p04_q1",
            "type": "mcq",
            "prompt": "La bande passante à 3 dB d'un circuit RLC série est l'intervalle des fréquences où :",
            "options": [
              "I ≥ I₀/√2",
              "I ≥ I₀/2",
              "I = I₀ exactement",
              "I ≤ I₀/√2"
            ],
            "correctAnswerIndex": 0,
            "explanation": "On garde les fréquences pour lesquelles l'intensité reste au moins égale à I₀/√2, soit environ 71 % du maximum."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "exemple",
          "stepTitle": "Pour R = 36 Ω : ΔN = 60 Hz",
          "stepTheme": "Pour R = 36 Ω : ΔN = 60 Hz",
          "stepBadge": "Pour R = 36 Ω : ΔN = 60 Hz",
          "paragraphText": "Le niveau I₀/√2 vaut 38,47 mA pour la courbe à R = 36 Ω.\nIl est atteint pour N₁ = 180 Hz et N₂ = 240 Hz : la bande passante vaut donc 60 Hz.",
          "exercise": {
            "id": "terminale_c_physique_l14_resonance_p04_q2",
            "type": "mcq",
            "prompt": "La bande passante du circuit pour R = 36 Ω (coupures à 180 et 240 Hz) vaut :",
            "options": [
              "30 Hz",
              "60 Hz",
              "90 Hz",
              "211 Hz"
            ],
            "correctAnswerIndex": 1,
            "explanation": "ΔN = N₂ − N₁ = 240 − 180 = 60 Hz ; 90 Hz serait la bande pour R = 200 Ω."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "propriete",
          "stepTitle": "La bande s'élargit quand R augmente",
          "stepTheme": "La bande s'élargit quand R augmente",
          "stepBadge": "La bande s'élargit quand R augmente",
          "paragraphText": "Pour R = 200 Ω, la bande passante passe à 90 Hz : la courbe, plus basse, est aussi plus étalée.\nLa relation ΔN = R/(2πL) le confirme : la largeur de bande est proportionnelle à la résistance.",
          "exercise": {
            "id": "terminale_c_physique_l14_resonance_p04_q3",
            "type": "mcq",
            "prompt": "La largeur de la bande passante d'un circuit RLC série, quand la résistance R augmente :",
            "options": [
              "Diminue",
              "Ne change pas",
              "Augmente (ΔN = R/(2πL))",
              "Devient nulle"
            ],
            "correctAnswerIndex": 2,
            "explanation": "Plus R est grande, plus la courbe s'étale : 60 Hz pour 36 Ω contre 90 Hz pour 200 Ω."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "propriete",
          "stepTitle": "N₀ est (à peu près) centré dans la bande",
          "stepTheme": "N₀ est (à peu près) centré dans la bande",
          "stepBadge": "N₀ est (à peu près) centré dans la bande",
          "paragraphText": "Pour R = 36 Ω, les coupures 180 Hz et 240 Hz encadrent la résonance à 211 Hz.\nLa courbe n'est pas parfaitement symétrique en fréquence, mais N₀ se situe entre N₁ et N₂, près du milieu de la bande.",
          "exercise": {
            "id": "terminale_c_physique_l14_resonance_p04_q4",
            "type": "mcq",
            "prompt": "Les fréquences de coupure N₁ et N₂ de la bande passante sont situées :",
            "options": [
              "Toutes deux au-dessus de N₀",
              "Toutes deux au-dessous de N₀",
              "Exactement égales à N₀",
              "De part et d'autre de la fréquence de résonance N₀"
            ],
            "correctAnswerIndex": 3,
            "explanation": "Par construction, la bande [N₁ ; N₂] contient N₀ : exemples 180–240 Hz autour de 211 Hz."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "methode",
          "stepTitle": "La détermination graphique de ΔN",
          "stepTheme": "La détermination graphique de ΔN",
          "stepBadge": "La détermination graphique de ΔN",
          "paragraphText": "La méthode : tracer la droite horizontale d'ordonnée I₀/√2 (par exemple 354 mA pour I₀ = 500 mA).\nSes intersections avec la courbe donnent N₁ et N₂ par lecture des abscisses, puis ΔN par différence.",
          "exercise": {
            "id": "terminale_c_physique_l14_resonance_p04_q5",
            "type": "mcq",
            "prompt": "Pour déterminer graphiquement la bande passante, on trace la droite horizontale au niveau :",
            "options": [
              "I₀/√2, dont les intersections avec la courbe donnent N₁ et N₂",
              "I₀, qui ne touche la courbe qu'au sommet",
              "I₀/2 exactement",
              "0 mA"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Les intersections de la droite I = I₀/√2 avec la courbe ont pour abscisses N₁ et N₂ : ΔN = N₂ − N₁."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "piege",
          "stepTitle": "ΔN n'est pas la fréquence de résonance",
          "stepTheme": "ΔN n'est pas la fréquence de résonance",
          "stepBadge": "ΔN n'est pas la fréquence de résonance",
          "paragraphText": "Piège : ΔN est une largeur, exprimée en hertz comme N₀, mais ce n'est pas une fréquence du circuit.\nExemple : un circuit résonne à N₀ = 148 Hz avec une bande passante ΔN = 344 Hz : la bande est plus large que la fréquence centrale, signe d'une résonance très floue.",
          "exercise": {
            "id": "terminale_c_physique_l14_resonance_p04_q6",
            "type": "mcq",
            "prompt": "Un circuit RLC série résonne à N₀ = 148 Hz et sa bande passante vaut ΔN = 344 Hz. Cela indique :",
            "options": [
              "Une erreur de mesure",
              "Une résonance très floue (bande plus large que la fréquence centrale)",
              "Une résonance très aiguë",
              "Que le circuit est en court-circuit"
            ],
            "correctAnswerIndex": 1,
            "explanation": "ΔN se compare à N₀ par le facteur de qualité : Q = N₀/ΔN = 148/344 ≈ 0,43, très faible."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier les idées de la bande passante",
          "stepTheme": "Retenir : relier les idées de la bande passante",
          "stepBadge": "Retenir : relier les idées de la bande passante",
          "paragraphText": "La bande passante mesure la largeur de la courbe de résonance.\nAvant de continuer, vérifie que tu sais relier chaque élément à ce qui lui correspond, de tête.",
          "exercise": {
            "id": "terminale_c_physique_l14_resonance_p04_relier",
            "type": "match",
            "prompt": "Bande passante à 3 dB d'un circuit RLC série : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "Bande passante",
                "right": "Fréquences où I ≥ I₀/√2"
              },
              {
                "left": "Largeur ΔN",
                "right": "R/(2πL)"
              },
              {
                "left": "R augmente",
                "right": "La bande passante s'élargit"
              },
              {
                "left": "Méthode graphique",
                "right": "Droite horizontale d'ordonnée I₀/√2"
              }
            ],
            "explanation": "La bande passante est l'intervalle des fréquences où I ≥ I₀/√2 ; sa largeur vaut ΔN = R/(2πL), qui augmente avec R. On la lit en traçant la droite d'ordonnée I₀/√2 et en relevant ses intersections N₁ et N₂ avec la courbe."
          }
        }
      ],
      "exercises": [
        {
          "id": "terminale_c_physique_l14_resonance_p04_q1",
          "type": "mcq",
          "prompt": "La bande passante à 3 dB d'un circuit RLC série est l'intervalle des fréquences où :",
          "options": [
            "I ≥ I₀/√2",
            "I ≥ I₀/2",
            "I = I₀ exactement",
            "I ≤ I₀/√2"
          ],
          "correctAnswerIndex": 0,
          "explanation": "On garde les fréquences pour lesquelles l'intensité reste au moins égale à I₀/√2, soit environ 71 % du maximum."
        },
        {
          "id": "terminale_c_physique_l14_resonance_p04_q2",
          "type": "mcq",
          "prompt": "La bande passante du circuit pour R = 36 Ω (coupures à 180 et 240 Hz) vaut :",
          "options": [
            "30 Hz",
            "60 Hz",
            "90 Hz",
            "211 Hz"
          ],
          "correctAnswerIndex": 1,
          "explanation": "ΔN = N₂ − N₁ = 240 − 180 = 60 Hz ; 90 Hz serait la bande pour R = 200 Ω."
        },
        {
          "id": "terminale_c_physique_l14_resonance_p04_q3",
          "type": "mcq",
          "prompt": "La largeur de la bande passante d'un circuit RLC série, quand la résistance R augmente :",
          "options": [
            "Diminue",
            "Ne change pas",
            "Augmente (ΔN = R/(2πL))",
            "Devient nulle"
          ],
          "correctAnswerIndex": 2,
          "explanation": "Plus R est grande, plus la courbe s'étale : 60 Hz pour 36 Ω contre 90 Hz pour 200 Ω."
        },
        {
          "id": "terminale_c_physique_l14_resonance_p04_q4",
          "type": "mcq",
          "prompt": "Les fréquences de coupure N₁ et N₂ de la bande passante sont situées :",
          "options": [
            "Toutes deux au-dessus de N₀",
            "Toutes deux au-dessous de N₀",
            "Exactement égales à N₀",
            "De part et d'autre de la fréquence de résonance N₀"
          ],
          "correctAnswerIndex": 3,
          "explanation": "Par construction, la bande [N₁ ; N₂] contient N₀ : exemples 180–240 Hz autour de 211 Hz."
        },
        {
          "id": "terminale_c_physique_l14_resonance_p04_q5",
          "type": "mcq",
          "prompt": "Pour déterminer graphiquement la bande passante, on trace la droite horizontale au niveau :",
          "options": [
            "I₀/√2, dont les intersections avec la courbe donnent N₁ et N₂",
            "I₀, qui ne touche la courbe qu'au sommet",
            "I₀/2 exactement",
            "0 mA"
          ],
          "correctAnswerIndex": 0,
          "explanation": "Les intersections de la droite I = I₀/√2 avec la courbe ont pour abscisses N₁ et N₂ : ΔN = N₂ − N₁."
        },
        {
          "id": "terminale_c_physique_l14_resonance_p04_q6",
          "type": "mcq",
          "prompt": "Un circuit RLC série résonne à N₀ = 148 Hz et sa bande passante vaut ΔN = 344 Hz. Cela indique :",
          "options": [
            "Une erreur de mesure",
            "Une résonance très floue (bande plus large que la fréquence centrale)",
            "Une résonance très aiguë",
            "Que le circuit est en court-circuit"
          ],
          "correctAnswerIndex": 1,
          "explanation": "ΔN se compare à N₀ par le facteur de qualité : Q = N₀/ΔN = 148/344 ≈ 0,43, très faible."
        },
        {
          "id": "terminale_c_physique_l14_resonance_p04_relier",
          "type": "match",
          "prompt": "Bande passante à 3 dB d'un circuit RLC série : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "Bande passante",
              "right": "Fréquences où I ≥ I₀/√2"
            },
            {
              "left": "Largeur ΔN",
              "right": "R/(2πL)"
            },
            {
              "left": "R augmente",
              "right": "La bande passante s'élargit"
            },
            {
              "left": "Méthode graphique",
              "right": "Droite horizontale d'ordonnée I₀/√2"
            }
          ],
          "explanation": "La bande passante est l'intervalle des fréquences où I ≥ I₀/√2 ; sa largeur vaut ΔN = R/(2πL), qui augmente avec R. On la lit en traçant la droite d'ordonnée I₀/√2 et en relevant ses intersections N₁ et N₂ avec la courbe."
        }
      ]
    },
    {
      "id": "terminale_c_physique_l14_resonance_p05",
      "order": 5,
      "title": "Le facteur de qualité et la sélectivité",
      "summary": "Q = N₀/ΔN = Lω₀/R : il mesure l'acuité de la résonance ; un circuit est d'autant plus sélectif que R est faible.",
      "conceptExplanation": "Le facteur de qualité d'un dipôle RLC est défini par Q = N₀/ΔN = ω₀/Δω, que l'on écrit aussi Q = Lω₀/R = 1/(R·C·ω₀) = (1/R)·√(L/C).\nExemple : pour le circuit L = 0,1 H, C = 5700 nF (N₀ = 211 Hz), Q = 211/60 = 3,52 avec R = 36 Ω (ΔN = 60 Hz), et seulement Q = 211/90 ≈ 2,3 avec R = 200 Ω (ΔN = 90 Hz).\nConclusion : le facteur de qualité diminue lorsque la résistance augmente ; il mesure l'acuité de la résonance — plus Q est grand, plus la bande passante est étroite, la résonance aiguë et le circuit sélectif.\nLe circuit le plus sélectif est donc celui qui a la résistance la plus petite ; autre exemple : pour L = 250 mH, R = 37 Ω et C = 3,2 µF, on obtient N₀ = 178 Hz, Q = 7,6 et ΔN = 23,42 Hz.",
      "keyRule": "Q = N₀/ΔN = Lω₀/R : Q grand ⇔ résonance aiguë ⇔ circuit sélectif ⇔ petite résistance.",
      "formulas": [
        {
          "name": "Facteur de qualité",
          "formula": "Q = \\frac{N_0}{\\Delta N} = \\frac{L\\omega_0}{R} = \\frac{1}{R}\\sqrt{\\frac{L}{C}}",
          "note": "Sans unité ; diminue quand R augmente."
        }
      ],
      "workedExample": {
        "title": "Un circuit plus sélectif : L = 250 mH, R = 37 Ω, C = 3,2 µF",
        "statement": "Une bobine de L = 250 mH et R = 37 Ω est en série avec un condensateur de 3,2 µF. Calcule la fréquence de résonance, le facteur de qualité et la bande passante.",
        "methodSteps": [
          "Fréquence propre : N₀ = 1/(2π√(LC)) = 178 Hz.",
          "Facteur de qualité : Q = L·ω₀/R = 7,6.",
          "Bande passante : ΔN = N₀/Q = 23,42 Hz — étroite, le circuit est sélectif."
        ],
        "conclusion": "N₀ = 1/(2π√(LC)) ≈ 178 Hz ; Q = Lω₀/R = 0,25 × 2π × 178 / 37 ≈ 7,6 ; ΔN = N₀/Q ≈ 23,42 Hz."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "definition",
          "stepTitle": "La définition du facteur de qualité",
          "stepTheme": "La définition du facteur de qualité",
          "stepBadge": "La définition du facteur de qualité",
          "paragraphText": "• Facteur de qualité : rapport de la fréquence de résonance à la largeur de la bande passante, Q = N₀/ΔN.\nC'est un nombre sans unité, d'autant plus grand que la courbe de résonance est pointue.",
          "exercise": {
            "id": "terminale_c_physique_l14_resonance_p05_q1",
            "type": "mcq",
            "prompt": "Le facteur de qualité d'un circuit RLC série est défini par :",
            "options": [
              "Q = N₀/ΔN",
              "Q = ΔN/N₀",
              "Q = N₀ × ΔN",
              "Q = R/L"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Le facteur de qualité vaut Q = f₀/Δf, avec les formes équivalentes Lω₀/R et 1/(RCω₀)."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "exemple",
          "stepTitle": "Q = 3,52 pour R = 36 Ω, 2,3 pour R = 200 Ω",
          "stepTheme": "Q = 3,52 pour R = 36 Ω, 2,3 pour R = 200 Ω",
          "stepBadge": "Q = 3,52 pour R = 36 Ω, 2,3 pour R = 200 Ω",
          "paragraphText": "Pour le circuit L = 0,1 H, C = 5700 nF (N₀ = 211 Hz), le calcul Q = N₀/ΔN donne 211/60 pour R = 36 Ω et 211/90 pour R = 200 Ω.\nLe facteur de qualité diminue donc lorsque la résistance augmente.",
          "exercise": {
            "id": "terminale_c_physique_l14_resonance_p05_q2",
            "type": "mcq",
            "prompt": "Les facteurs de qualité pour R = 36 Ω (ΔN = 60 Hz) et R = 200 Ω (ΔN = 90 Hz) valent :",
            "options": [
              "Q = 60 et Q = 90",
              "Q = 3,52 et Q = 2,3",
              "Q = 2,3 et Q = 3,52",
              "Q = 211 dans les deux cas"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Q = N₀/ΔN : 211/60 = 3,52 et 211/90 ≈ 2,3."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "propriete",
          "stepTitle": "Q mesure l'acuité de la résonance",
          "stepTheme": "Q mesure l'acuité de la résonance",
          "stepBadge": "Q mesure l'acuité de la résonance",
          "paragraphText": "Plus Q est grand, plus la bande passante est étroite et la résonance aiguë : le circuit est plus sélectif.\nPlus Q est petit, plus la bande est large et la résonance floue : le circuit est peu sélectif.",
          "exercise": {
            "id": "terminale_c_physique_l14_resonance_p05_q3",
            "type": "mcq",
            "prompt": "Un circuit de facteur de qualité élevé possède :",
            "options": [
              "Une bande passante très large",
              "Une résonance floue",
              "Une bande passante étroite et une résonance aiguë : il est sélectif",
              "Une fréquence de résonance nulle"
            ],
            "correctAnswerIndex": 2,
            "explanation": "Q = N₀/ΔN : un grand Q correspond à une bande passante étroite, donc à une résonance aiguë et à un circuit sélectif."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "propriete",
          "stepTitle": "Le circuit le plus sélectif a la plus petite résistance",
          "stepTheme": "Le circuit le plus sélectif a la plus petite résistance",
          "stepBadge": "Le circuit le plus sélectif a la plus petite résistance",
          "paragraphText": "Comme Q = Lω₀/R, la sélectivité se gagne en réduisant les pertes résistives du circuit.\nConclusion : le circuit le plus sélectif est celui qui a la résistance la plus petite.",
          "exercise": {
            "id": "terminale_c_physique_l14_resonance_p05_q4",
            "type": "mcq",
            "prompt": "Pour rendre un circuit RLC plus sélectif (à L et C fixés), il faut :",
            "options": [
              "Augmenter sa résistance",
              "Supprimer la bobine",
              "Ajouter un résistor en série",
              "Diminuer sa résistance totale"
            ],
            "correctAnswerIndex": 3,
            "explanation": "Q = Lω₀/R varie en 1/R : diminuer R augmente Q, donc la sélectivité."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "exemple",
          "stepTitle": "Un circuit sélectif : Q = 7,6 et ΔN = 23,42 Hz",
          "stepTheme": "Un circuit sélectif : Q = 7,6 et ΔN = 23,42 Hz",
          "stepBadge": "Un circuit sélectif : Q = 7,6 et ΔN = 23,42 Hz",
          "paragraphText": "Exemple : un circuit (L = 250 mH, R = 37 Ω, C = 3,2 µF) résonne à 178 Hz.\nSon facteur de qualité, 7,6, est nettement supérieur aux 3,52 et 2,3 du circuit à L = 0,1 H : sa bande passante n'est que de 23,42 Hz.",
          "exercise": {
            "id": "terminale_c_physique_l14_resonance_p05_q5",
            "type": "mcq",
            "prompt": "Un circuit RLC série (bobine L = 250 mH, résistance R = 37 Ω, condensateur C = 3,2 µF) résonne à N₀ = 178 Hz. Son facteur de qualité et sa bande passante valent :",
            "options": [
              "Q = 7,6 et ΔN = 23,42 Hz",
              "Q = 23,42 et ΔN = 7,6 Hz",
              "Q = 3,52 et ΔN = 60 Hz",
              "Q = 0,43 et ΔN = 344 Hz"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Q = Lω₀/R = 0,25 × 2π × 178 / 37 ≈ 7,6 et ΔN = N₀/Q = 178/7,6 ≈ 23,42 Hz."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "exemple",
          "stepTitle": "Q = 12,38 : un circuit très sélectif",
          "stepTheme": "Q = 12,38 : un circuit très sélectif",
          "stepBadge": "Q = 12,38 : un circuit très sélectif",
          "paragraphText": "Exemple : un circuit résonne à N₀ = 260 Hz avec une bande passante de 21 Hz seulement : Q = N₀/ΔN = 260/21.\nOn obtient Q ≈ 12,38 : c'est le circuit le plus sélectif de toute la leçon.",
          "exercise": {
            "id": "terminale_c_physique_l14_resonance_p05_q6",
            "type": "mcq",
            "prompt": "Un circuit RLC série résonne à N₀ = 260 Hz ; sa bande passante vaut ΔN = 21 Hz. Son facteur de qualité vaut environ :",
            "options": [
              "0,43",
              "12,38",
              "3,52",
              "7,6"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Q = N₀/ΔN = 260/21 ≈ 12,38."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier le facteur de qualité",
          "stepTheme": "Retenir : relier le facteur de qualité",
          "stepBadge": "Retenir : relier le facteur de qualité",
          "paragraphText": "Le facteur de qualité indique si un circuit est sélectif.\nAvant de continuer, vérifie que tu sais relier chaque élément à ce qui lui correspond, de tête.",
          "exercise": {
            "id": "terminale_c_physique_l14_resonance_p05_relier",
            "type": "match",
            "prompt": "Facteur de qualité d'un circuit RLC série : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "Facteur de qualité Q",
                "right": "N₀/ΔN"
              },
              {
                "left": "Autre expression de Q",
                "right": "L·ω₀/R"
              },
              {
                "left": "Q grand",
                "right": "Résonance aiguë, circuit sélectif"
              },
              {
                "left": "Circuit le plus sélectif",
                "right": "Celui qui a la plus petite résistance"
              }
            ],
            "explanation": "Q = N₀/ΔN = Lω₀/R est sans unité. Plus Q est grand, plus la bande passante est étroite et la résonance aiguë : le circuit est sélectif. Comme Q = Lω₀/R, la sélectivité augmente quand la résistance diminue."
          }
        }
      ],
      "exercises": [
        {
          "id": "terminale_c_physique_l14_resonance_p05_q1",
          "type": "mcq",
          "prompt": "Le facteur de qualité d'un circuit RLC série est défini par :",
          "options": [
            "Q = N₀/ΔN",
            "Q = ΔN/N₀",
            "Q = N₀ × ΔN",
            "Q = R/L"
          ],
          "correctAnswerIndex": 0,
          "explanation": "Le facteur de qualité vaut Q = f₀/Δf, avec les formes équivalentes Lω₀/R et 1/(RCω₀)."
        },
        {
          "id": "terminale_c_physique_l14_resonance_p05_q2",
          "type": "mcq",
          "prompt": "Les facteurs de qualité pour R = 36 Ω (ΔN = 60 Hz) et R = 200 Ω (ΔN = 90 Hz) valent :",
          "options": [
            "Q = 60 et Q = 90",
            "Q = 3,52 et Q = 2,3",
            "Q = 2,3 et Q = 3,52",
            "Q = 211 dans les deux cas"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Q = N₀/ΔN : 211/60 = 3,52 et 211/90 ≈ 2,3."
        },
        {
          "id": "terminale_c_physique_l14_resonance_p05_q3",
          "type": "mcq",
          "prompt": "Un circuit de facteur de qualité élevé possède :",
          "options": [
            "Une bande passante très large",
            "Une résonance floue",
            "Une bande passante étroite et une résonance aiguë : il est sélectif",
            "Une fréquence de résonance nulle"
          ],
          "correctAnswerIndex": 2,
          "explanation": "Q = N₀/ΔN : un grand Q correspond à une bande passante étroite, donc à une résonance aiguë et à un circuit sélectif."
        },
        {
          "id": "terminale_c_physique_l14_resonance_p05_q4",
          "type": "mcq",
          "prompt": "Pour rendre un circuit RLC plus sélectif (à L et C fixés), il faut :",
          "options": [
            "Augmenter sa résistance",
            "Supprimer la bobine",
            "Ajouter un résistor en série",
            "Diminuer sa résistance totale"
          ],
          "correctAnswerIndex": 3,
          "explanation": "Q = Lω₀/R varie en 1/R : diminuer R augmente Q, donc la sélectivité."
        },
        {
          "id": "terminale_c_physique_l14_resonance_p05_q5",
          "type": "mcq",
          "prompt": "Un circuit RLC série (bobine L = 250 mH, résistance R = 37 Ω, condensateur C = 3,2 µF) résonne à N₀ = 178 Hz. Son facteur de qualité et sa bande passante valent :",
          "options": [
            "Q = 7,6 et ΔN = 23,42 Hz",
            "Q = 23,42 et ΔN = 7,6 Hz",
            "Q = 3,52 et ΔN = 60 Hz",
            "Q = 0,43 et ΔN = 344 Hz"
          ],
          "correctAnswerIndex": 0,
          "explanation": "Q = Lω₀/R = 0,25 × 2π × 178 / 37 ≈ 7,6 et ΔN = N₀/Q = 178/7,6 ≈ 23,42 Hz."
        },
        {
          "id": "terminale_c_physique_l14_resonance_p05_q6",
          "type": "mcq",
          "prompt": "Un circuit RLC série résonne à N₀ = 260 Hz ; sa bande passante vaut ΔN = 21 Hz. Son facteur de qualité vaut environ :",
          "options": [
            "0,43",
            "12,38",
            "3,52",
            "7,6"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Q = N₀/ΔN = 260/21 ≈ 12,38."
        },
        {
          "id": "terminale_c_physique_l14_resonance_p05_relier",
          "type": "match",
          "prompt": "Facteur de qualité d'un circuit RLC série : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "Facteur de qualité Q",
              "right": "N₀/ΔN"
            },
            {
              "left": "Autre expression de Q",
              "right": "L·ω₀/R"
            },
            {
              "left": "Q grand",
              "right": "Résonance aiguë, circuit sélectif"
            },
            {
              "left": "Circuit le plus sélectif",
              "right": "Celui qui a la plus petite résistance"
            }
          ],
          "explanation": "Q = N₀/ΔN = Lω₀/R est sans unité. Plus Q est grand, plus la bande passante est étroite et la résonance aiguë : le circuit est sélectif. Comme Q = Lω₀/R, la sélectivité augmente quand la résistance diminue."
        }
      ]
    },
    {
      "id": "terminale_c_physique_l14_resonance_p06",
      "order": 6,
      "title": "Surtension à la résonance et applications",
      "summary": "UC = UL = Q·U : si Q est grand, la tension aux bornes du condensateur dépasse largement celle du générateur — utile pour la radio, dangereuse pour le composant.",
      "conceptExplanation": "À la résonance, la tension aux bornes du condensateur vaut UC = I₀/(C·ω₀) ; en la rapportant à U = R·I₀, on obtient UC = Q·U.\nIl en va de même pour la bobine : UL = Q·U ; si Q est très grand, UC >> U : il y a surtension aux bornes du condensateur.\nCette surtension peut avoir des conséquences néfastes : elle peut détériorer (claquer) le condensateur — exemple : un circuit (R = 10 Ω, L = 0,1 H, C = 101 µF) en résonance à 50 Hz sous 12 V présente UL = UC ≈ 38 V.\nAutre exemple de mesure : on relève UC = 15,4 V aux bornes du condensateur à la résonance pour un générateur de 2,0 V. À l'inverse, un circuit de facteur de qualité faible (Q = 0,43, par exemple R = 400 Ω et une bobine de r = 7,5 Ω, mesurée en courant continu) a une résonance floue, de bande 344 Hz.",
      "keyRule": "Surtension : UC = UL = Q × U à la résonance — la radio l'exploite, le condensateur la redoute.",
      "formulas": [
        {
          "name": "Surtension à la résonance",
          "formula": "U_C = U_L = Q \\times U",
          "note": "U est la tension efficace du générateur ; valable à la résonance."
        }
      ],
      "workedExample": {
        "title": "38 V aux bornes pour 12 V d'alimentation",
        "statement": "Un circuit (R = 10 Ω, L = 0,1 H) est en résonance à 50 Hz sous U = 12 V, avec C = 101 µF. Calcule les tensions aux bornes de la bobine et du condensateur.",
        "methodSteps": [
          "Le facteur de qualité vaut Q = L·ω/R, soit environ 3,14.",
          "À la résonance, UL = UC = Q·U.",
          "La solution obtient UL = UC ≈ 38 V, plus de trois fois la tension d'alimentation."
        ],
        "conclusion": "À la résonance, Q = Lω₀/R = 0,1 × 2π × 50 / 10 ≈ 3,14 ; donc UL = UC = Q·U ≈ 3,14 × 12 ≈ 38 V, plus de trois fois la tension d'alimentation."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "propriete",
          "stepTitle": "La relation UC = Q·U",
          "stepTheme": "La relation UC = Q·U",
          "stepBadge": "La relation UC = Q·U",
          "paragraphText": "À la résonance, on rapporte UC = I₀/(Cω₀) à U = R·I₀ : le rapport est exactement le facteur de qualité.",
          "exercise": {
            "id": "terminale_c_physique_l14_resonance_p06_q1",
            "type": "mcq",
            "prompt": "À la résonance d'intensité, la tension efficace aux bornes du condensateur vaut :",
            "options": [
              "UC = U toujours",
              "UC = Q·U",
              "UC = U/Q",
              "UC = 0"
            ],
            "correctAnswerIndex": 1,
            "explanation": "UC/U = 1/(RCω₀) = Q, d'où UC = Q·U ; la même relation vaut pour la bobine : UL = Q·U."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "propriete",
          "stepTitle": "Le risque : claquer le condensateur",
          "stepTheme": "Le risque : claquer le condensateur",
          "stepBadge": "Le risque : claquer le condensateur",
          "paragraphText": "Quand Q est très grand, UC devient très supérieure à U : c'est la surtension.\nElle peut détériorer le condensateur, qui « claque » si sa tension maximale admissible est dépassée.",
          "exercise": {
            "id": "terminale_c_physique_l14_resonance_p06_q2",
            "type": "mcq",
            "prompt": "La surtension à la résonance peut avoir pour conséquence néfaste de :",
            "options": [
              "Diminuer la fréquence propre",
              "Augmenter la résistance",
              "Détériorer (claquer) le condensateur",
              "Arrêter le générateur"
            ],
            "correctAnswerIndex": 2,
            "explanation": "Si UC = Q·U dépasse la tension maximale admissible du condensateur, celui-ci est détérioré (il « claque »)."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "exemple",
          "stepTitle": "Mesure : UC = 15,4 V pour U = 2,0 V",
          "stepTheme": "Mesure : UC = 15,4 V pour U = 2,0 V",
          "stepBadge": "Mesure : UC = 15,4 V pour U = 2,0 V",
          "paragraphText": "Exemple : à la résonance, on mesure 15,4 V aux bornes du condensateur d'un circuit RLC série.\nLe générateur ne délivre pourtant que U₀ = 2,0 V efficaces : UC > U₀, signature de la surtension.",
          "exercise": {
            "id": "terminale_c_physique_l14_resonance_p06_q3",
            "type": "mcq",
            "prompt": "À la résonance d'un circuit RLC série, on mesure UC = 15,4 V aux bornes du condensateur alors que le générateur délivre U₀ = 2,0 V. Cette comparaison montre que :",
            "options": [
              "UC < U₀",
              "UC = U₀",
              "Les mesures sont impossibles",
              "UC est très supérieure à U₀ : c'est la surtension à la résonance"
            ],
            "correctAnswerIndex": 3,
            "explanation": "UC = 15,4 V est plus de sept fois supérieure à U₀ = 2,0 V : c'est la surtension à la résonance (UC = Q·U₀)."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "exemple",
          "stepTitle": "Mesurer r en courant continu",
          "stepTheme": "Mesurer r en courant continu",
          "stepBadge": "Mesurer r en courant continu",
          "paragraphText": "En courant continu, la bobine se comporte comme sa seule résistance interne : U = r·I.\nExemple : avec U = 15 V et I = 2,0 A, on obtient r = 7,5 Ω.",
          "exercise": {
            "id": "terminale_c_physique_l14_resonance_p06_q4",
            "type": "mcq",
            "prompt": "Une bobine est alimentée en courant continu : sous U = 15 V, elle est traversée par I = 2,0 A. Sa résistance interne vaut :",
            "options": [
              "7,5 Ω",
              "0,19 Ω",
              "400 Ω",
              "30 Ω"
            ],
            "correctAnswerIndex": 0,
            "explanation": "En continu, la bobine n'agit que par sa résistance : r = U/I = 15/2,0 = 7,5 Ω."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "propriete",
          "stepTitle": "Résonance lue sur l'oscillogramme",
          "stepTheme": "Résonance lue sur l'oscillogramme",
          "stepBadge": "Résonance lue sur l'oscillogramme",
          "paragraphText": "Exemple : un circuit série (résistor R, bobine d'inductance L et de résistance r, condensateur C = 1 µF) est observé à l'oscilloscope ; à N = 500 Hz, les deux sinusoïdes sont en phase : c'est la résonance d'intensité.\nL'amplitude du courant vaut Im = 0,2 A ; l'impédance Z = Um/Im, égale à R + r à la résonance, donne r = 10 Ω, et LC·ω₀² = 1 donne L = 0,1 H.",
          "exercise": {
            "id": "terminale_c_physique_l14_resonance_p06_q5",
            "type": "mcq",
            "prompt": "Un circuit série (résistor R, bobine d'inductance L et de résistance r, condensateur C = 1 µF) est alimenté à N = 500 Hz : u et i sont en phase, et l'impédance mesurée Um/Im vaut R + 10 Ω. Les caractéristiques de la bobine sont :",
            "options": [
              "r = 20 Ω et L = 1 H",
              "r = 10 Ω et L = 0,1 H",
              "r = 7,5 Ω et L = 0,19 H",
              "r = 0 Ω et L = 0,25 H"
            ],
            "correctAnswerIndex": 1,
            "explanation": "À la résonance, Z = R + r, donc r = 10 Ω ; et L = 1/(C·4π²N²) = 1/(10⁻⁶ × 4π² × 500²) ≈ 0,1 H."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "propriete",
          "stepTitle": "Les applications de la résonance",
          "stepTheme": "Les applications de la résonance",
          "stepBadge": "Les applications de la résonance",
          "paragraphText": "La résonance a trois grands domaines d'application. En électronique, une résonance aiguë permet de ne pas entendre plusieurs fréquences à la fois — c'est la sélection d'une station de radio.\nEn acoustique, elle sert à fabriquer des instruments de musique ; en mécanique, la balançoire n'amplifie que les impulsions accordées sur ses propres oscillations.",
          "exercise": {
            "id": "terminale_c_physique_l14_resonance_p06_q6",
            "type": "mcq",
            "prompt": "En électronique, la résonance aiguë d'un circuit RLC sert notamment à :",
            "options": [
              "Produire du courant continu",
              "Chauffer les composants",
              "Sélectionner une fréquence parmi d'autres (par exemple une station de radio)",
              "Supprimer toute résistance"
            ],
            "correctAnswerIndex": 2,
            "explanation": "Pour capter une station de radio, on accorde un circuit dont la résonance aiguë ne laisse passer que la fréquence choisie."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier surtension et applications",
          "stepTheme": "Retenir : relier surtension et applications",
          "stepBadge": "Retenir : relier surtension et applications",
          "paragraphText": "La résonance produit une surtension, utile ou dangereuse selon le cas.\nAvant de continuer, vérifie que tu sais relier chaque élément à ce qui lui correspond, de tête.",
          "exercise": {
            "id": "terminale_c_physique_l14_resonance_p06_relier",
            "type": "match",
            "prompt": "Surtension à la résonance d'un circuit RLC série sous tension U : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "Tension UC à la résonance",
                "right": "Q × U"
              },
              {
                "left": "Q très grand",
                "right": "Risque de claquer le condensateur"
              },
              {
                "left": "Bobine en courant continu",
                "right": "U = r·I : on mesure r"
              },
              {
                "left": "Résonance aiguë en radio",
                "right": "Capter une seule station"
              }
            ],
            "explanation": "À la résonance, UC = UL = Q × U : si Q est grand, UC dépasse largement U et peut détruire le condensateur. En courant continu, une bobine se comporte comme sa résistance r. En radio, une résonance aiguë permet de sélectionner une station."
          }
        }
      ],
      "exercises": [
        {
          "id": "terminale_c_physique_l14_resonance_p06_q1",
          "type": "mcq",
          "prompt": "À la résonance d'intensité, la tension efficace aux bornes du condensateur vaut :",
          "options": [
            "UC = U toujours",
            "UC = Q·U",
            "UC = U/Q",
            "UC = 0"
          ],
          "correctAnswerIndex": 1,
          "explanation": "UC/U = 1/(RCω₀) = Q, d'où UC = Q·U ; la même relation vaut pour la bobine : UL = Q·U."
        },
        {
          "id": "terminale_c_physique_l14_resonance_p06_q2",
          "type": "mcq",
          "prompt": "La surtension à la résonance peut avoir pour conséquence néfaste de :",
          "options": [
            "Diminuer la fréquence propre",
            "Augmenter la résistance",
            "Détériorer (claquer) le condensateur",
            "Arrêter le générateur"
          ],
          "correctAnswerIndex": 2,
          "explanation": "Si UC = Q·U dépasse la tension maximale admissible du condensateur, celui-ci est détérioré (il « claque »)."
        },
        {
          "id": "terminale_c_physique_l14_resonance_p06_q3",
          "type": "mcq",
          "prompt": "À la résonance d'un circuit RLC série, on mesure UC = 15,4 V aux bornes du condensateur alors que le générateur délivre U₀ = 2,0 V. Cette comparaison montre que :",
          "options": [
            "UC < U₀",
            "UC = U₀",
            "Les mesures sont impossibles",
            "UC est très supérieure à U₀ : c'est la surtension à la résonance"
          ],
          "correctAnswerIndex": 3,
          "explanation": "UC = 15,4 V est plus de sept fois supérieure à U₀ = 2,0 V : c'est la surtension à la résonance (UC = Q·U₀)."
        },
        {
          "id": "terminale_c_physique_l14_resonance_p06_q4",
          "type": "mcq",
          "prompt": "Une bobine est alimentée en courant continu : sous U = 15 V, elle est traversée par I = 2,0 A. Sa résistance interne vaut :",
          "options": [
            "7,5 Ω",
            "0,19 Ω",
            "400 Ω",
            "30 Ω"
          ],
          "correctAnswerIndex": 0,
          "explanation": "En continu, la bobine n'agit que par sa résistance : r = U/I = 15/2,0 = 7,5 Ω."
        },
        {
          "id": "terminale_c_physique_l14_resonance_p06_q5",
          "type": "mcq",
          "prompt": "Un circuit série (résistor R, bobine d'inductance L et de résistance r, condensateur C = 1 µF) est alimenté à N = 500 Hz : u et i sont en phase, et l'impédance mesurée Um/Im vaut R + 10 Ω. Les caractéristiques de la bobine sont :",
          "options": [
            "r = 20 Ω et L = 1 H",
            "r = 10 Ω et L = 0,1 H",
            "r = 7,5 Ω et L = 0,19 H",
            "r = 0 Ω et L = 0,25 H"
          ],
          "correctAnswerIndex": 1,
          "explanation": "À la résonance, Z = R + r, donc r = 10 Ω ; et L = 1/(C·4π²N²) = 1/(10⁻⁶ × 4π² × 500²) ≈ 0,1 H."
        },
        {
          "id": "terminale_c_physique_l14_resonance_p06_q6",
          "type": "mcq",
          "prompt": "En électronique, la résonance aiguë d'un circuit RLC sert notamment à :",
          "options": [
            "Produire du courant continu",
            "Chauffer les composants",
            "Sélectionner une fréquence parmi d'autres (par exemple une station de radio)",
            "Supprimer toute résistance"
          ],
          "correctAnswerIndex": 2,
          "explanation": "Pour capter une station de radio, on accorde un circuit dont la résonance aiguë ne laisse passer que la fréquence choisie."
        },
        {
          "id": "terminale_c_physique_l14_resonance_p06_relier",
          "type": "match",
          "prompt": "Surtension à la résonance d'un circuit RLC série sous tension U : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "Tension UC à la résonance",
              "right": "Q × U"
            },
            {
              "left": "Q très grand",
              "right": "Risque de claquer le condensateur"
            },
            {
              "left": "Bobine en courant continu",
              "right": "U = r·I : on mesure r"
            },
            {
              "left": "Résonance aiguë en radio",
              "right": "Capter une seule station"
            }
          ],
          "explanation": "À la résonance, UC = UL = Q × U : si Q est grand, UC dépasse largement U et peut détruire le condensateur. En courant continu, une bobine se comporte comme sa résistance r. En radio, une résonance aiguë permet de sélectionner une station."
        }
      ]
    }
  ]
};
