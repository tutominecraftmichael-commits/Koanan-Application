import type { CurriculumChapter } from '../../../lib/curriculum/types';

// Leçon reprise de ecole-ci.org — « L'amplificateur opérationnel » (format v2 : mini-leçons de 5 à 8 étapes).
// Source : ecole-ci.org — « L'amplificateur opérationnel » (document PDF officiel, Physique-Chimie 1ère CD, lot P08)
export const PHYSIQUE_1ERE_CD_L12_AMPLIFICATEUR_OPERATIONNEL: CurriculumChapter = {
  "id": "premiere_c_physique_l12_amplificateur_operationnel",
  "subjectId": "physique_chimie",
  "gradeLevel": "premiere_c",
  "alsoForGrades": [
    "premiere_d"
  ],
  "order": 12,
  "title": "Leçon 12 : L'amplificateur opérationnel",
  "summary": "La leçon décrit l'amplificateur opérationnel et ses huit bornes, sa caractéristique à deux régimes (linéaire et saturé), les propriétés de l'AO idéal en régime linéaire, puis les montages suiveur, inverseur, non inverseur, sommateur et comparateur.",
  "contentVersion": 2,
  "source": "ecole-ci.org — « L'amplificateur opérationnel » (document PDF officiel, Physique-Chimie 1ère CD, lot P08)",
  "points": [
    {
      "id": "premiere_c_physique_l12_amplificateur_operationnel_p01",
      "order": 1,
      "title": "Description de l'amplificateur opérationnel",
      "summary": "L'AO est un circuit intégré linéaire en boîtier à huit bornes : entrées inverseuse et non inverseuse, alimentation, sortie et réglage d'offset.",
      "conceptExplanation": "L'amplificateur opérationnel (AO) fait partie des circuits intégrés linéaires ; il permet de réaliser des opérations mathématiques : addition, soustraction, intégration, dérivation.\nIl se présente sous la forme d'un boîtier possédant huit (8) bornes de branchement, repérées grâce à une encoche sur le boîtier.\nLa borne 2 est l'entrée inverseuse (E-) et la borne 3 l'entrée non inverseuse (E+) ; les bornes 4 et 7 sont les bornes d'alimentation (négative A- et positive A+) ; la borne 6 est la borne de sortie (S).\nLes bornes 1 et 5 sont les bornes de réglage d'offset, et la borne 8 n'est pas connectée (NC : Non Connectée).",
      "keyRule": "Retiens les bornes utiles : 2 = E-, 3 = E+, 6 = sortie, 4 et 7 = alimentations.",
      "formulas": [],
      "workedExample": {
        "title": "Compléter un texte sur l'amplificateur opérationnel",
        "statement": "Complète : « L'amplificateur opérationnel fait partie de la famille des ……… ; il se présente sous la forme d'un ……… possédant ……… de branchement. Si la tension différentielle est nulle, il fonctionne en ……… ; sinon, il fonctionne en ……… ».",
        "methodSteps": [
          "Famille de l'AO : les circuits intégrés ; présentation : un boîtier à huit bornes de branchement.",
          "Les courants entrant par ses deux bornes d'entrées sont extrêmement faibles.",
          "Tension différentielle nulle : régime linéaire ; tension différentielle non nulle : régime saturé."
        ],
        "conclusion": "« L'amplificateur opérationnel fait partie de la famille des circuits intégrés linéaires ; il se présente sous la forme d'un boîtier possédant huit bornes de branchement. Si la tension différentielle est nulle, il fonctionne en régime linéaire ; sinon, il fonctionne en régime saturé »."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "definition",
          "stepTitle": "Un circuit intégré linéaire",
          "stepTheme": "Un circuit intégré linéaire",
          "stepBadge": "Un circuit intégré linéaire",
          "paragraphText": "• Amplificateur opérationnel (AO) : composant de la famille des circuits intégrés linéaires.\nSon rôle : réaliser des opérations mathématiques comme l'addition, la soustraction, l'intégration et la dérivation.",
          "exercise": {
            "id": "premiere_c_physique_l12_amplificateur_operationnel_p01_q1",
            "type": "mcq",
            "prompt": "L'amplificateur opérationnel fait partie de la famille :",
            "options": [
              "Des circuits intégrés linéaires",
              "Des résistances variables",
              "Des moteurs électriques",
              "Des piles électrochimiques"
            ],
            "correctAnswerIndex": 0,
            "explanation": "L'amplificateur opérationnel est un composant de la famille des circuits intégrés linéaires."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "propriete",
          "stepTitle": "Un boîtier à huit bornes repérées par une encoche",
          "stepTheme": "Un boîtier à huit bornes repérées par une encoche",
          "stepBadge": "Un boîtier à huit bornes repérées par une encoche",
          "paragraphText": "L'AO se présente sous la forme d'un boîtier possédant huit bornes de branchement.\nSur le boîtier figure un repère (une encoche) qui permet de reconnaître chacune des huit bornes et de les numéroter de façon standard.",
          "exercise": {
            "id": "premiere_c_physique_l12_amplificateur_operationnel_p01_q2",
            "type": "mcq",
            "prompt": "Le boîtier d'un amplificateur opérationnel possède :",
            "options": [
              "Quatre bornes",
              "Huit bornes de branchement",
              "Deux bornes seulement",
              "Douze bornes"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Le boîtier d'un AO possède huit bornes, numérotées à partir de l'encoche du boîtier."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "definition",
          "stepTitle": "Les deux entrées : E- (borne 2) et E+ (borne 3)",
          "stepTheme": "Les deux entrées : E- (borne 2) et E+ (borne 3)",
          "stepBadge": "Les deux entrées : E- (borne 2) et E+ (borne 3)",
          "paragraphText": "• Entrée inverseuse (E-) : borne 2 du boîtier.\n• Entrée non inverseuse (E+) : borne 3 du boîtier.\nCe sont les deux bornes où l'on applique les tensions à traiter ; leurs potentiels sont notés $U_-$ et $U_+$.",
          "exercise": {
            "id": "premiere_c_physique_l12_amplificateur_operationnel_p01_q3",
            "type": "mcq",
            "prompt": "Les bornes 2 et 3 d'un AO sont respectivement :",
            "options": [
              "La sortie et l'alimentation positive",
              "L'alimentation négative et la sortie",
              "L'entrée inverseuse (E-) et l'entrée non inverseuse (E+)",
              "Les deux bornes de réglage d'offset"
            ],
            "correctAnswerIndex": 2,
            "explanation": "Sur le boîtier d'un AO, la borne 2 est l'entrée inverseuse E- et la borne 3 l'entrée non inverseuse E+."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "propriete",
          "stepTitle": "Alimentation (4 et 7) et sortie (borne 6)",
          "stepTheme": "Alimentation (4 et 7) et sortie (borne 6)",
          "stepBadge": "Alimentation (4 et 7) et sortie (borne 6)",
          "paragraphText": "Les bornes 4 et 7 sont les bornes d'alimentation : négative (A-) et positive (A+), qui reçoivent les tensions $-V_{cc}$ et $+V_{cc}$.\nLa borne 6 est la borne de sortie (S), où l'on recueille la tension de sortie $U_s$.",
          "exercise": {
            "id": "premiere_c_physique_l12_amplificateur_operationnel_p01_q4",
            "type": "mcq",
            "prompt": "La borne de sortie (S) d'un AO est la borne :",
            "options": [
              "2",
              "3",
              "7",
              "6"
            ],
            "correctAnswerIndex": 3,
            "explanation": "La sortie S est la borne 6 ; les bornes 4 et 7 servent à l'alimentation."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "exemple",
          "stepTitle": "Offset (bornes 1 et 5) et borne 8 non connectée",
          "stepTheme": "Offset (bornes 1 et 5) et borne 8 non connectée",
          "stepBadge": "Offset (bornes 1 et 5) et borne 8 non connectée",
          "paragraphText": "Les bornes 1 et 5 sont les bornes de réglage d'offset.\nLa borne 8, elle, n'est pas connectée : on la note NC, pour Non Connectée ; elle ne joue aucun rôle dans les montages étudiés.",
          "exercise": {
            "id": "premiere_c_physique_l12_amplificateur_operationnel_p01_q5",
            "type": "mcq",
            "prompt": "La borne 8 d'un AO est :",
            "options": [
              "Non connectée (NC)",
              "La sortie",
              "L'entrée inverseuse",
              "L'alimentation positive"
            ],
            "correctAnswerIndex": 0,
            "explanation": "La borne 8 est notée NC (Non Connectée) ; les bornes 1 et 5 servent au réglage d'offset."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "piege",
          "stepTitle": "Ne pas confondre entrées et alimentation",
          "stepTheme": "Ne pas confondre entrées et alimentation",
          "stepBadge": "Ne pas confondre entrées et alimentation",
          "paragraphText": "Piège : les tensions d'alimentation ($-V_{cc}$ et $+V_{cc}$, bornes 4 et 7) ne sont pas les tensions d'entrée du signal.\nLe signal entre par E- (borne 2) ou E+ (borne 3) et ressort par S (borne 6) : mélanger ces rôles fausse tout le montage.",
          "exercise": {
            "id": "premiere_c_physique_l12_amplificateur_operationnel_p01_q6",
            "type": "mcq",
            "prompt": "Dans un montage à AO, la tension à amplifier est appliquée :",
            "options": [
              "Aux bornes d'alimentation 4 et 7",
              "À l'entrée inverseuse (borne 2) ou non inverseuse (borne 3)",
              "À la borne 8 non connectée",
              "Aux bornes de réglage d'offset"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Le signal entre par E- (borne 2) ou E+ (borne 3) ; l'alimentation (bornes 4 et 7) ne fait que fournir l'énergie au composant."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier les bornes de l'AO",
          "stepTheme": "Retenir : relier les bornes de l'AO",
          "stepBadge": "Retenir : relier les bornes de l'AO",
          "paragraphText": "Chaque borne du boîtier a un rôle précis.\nAvant de continuer, vérifie que tu sais relier chaque borne à son rôle, de tête.",
          "exercise": {
            "id": "premiere_c_physique_l12_amplificateur_operationnel_p01_relier",
            "type": "match",
            "prompt": "Les bornes du boîtier de l'amplificateur opérationnel : relie chaque borne à son rôle.",
            "pairs": [
              {
                "left": "Borne 2",
                "right": "Entrée inverseuse E−"
              },
              {
                "left": "Borne 3",
                "right": "Entrée non inverseuse E+"
              },
              {
                "left": "Borne 6",
                "right": "La sortie"
              },
              {
                "left": "Bornes 4 et 7",
                "right": "L'alimentation"
              }
            ],
            "explanation": "L'AO est un circuit intégré linéaire à huit bornes, repérées grâce à une encoche. Borne 2 : entrée inverseuse E− ; borne 3 : entrée non inverseuse E+ ; borne 6 : sortie ; bornes 4 et 7 : alimentation $-V_{cc}$ et $+V_{cc}$ ; bornes 1 et 5 : offset ; borne 8 : non connectée."
          }
        }
      ],
      "exercises": [
        {
          "id": "premiere_c_physique_l12_amplificateur_operationnel_p01_q1",
          "type": "mcq",
          "prompt": "L'amplificateur opérationnel fait partie de la famille :",
          "options": [
            "Des circuits intégrés linéaires",
            "Des résistances variables",
            "Des moteurs électriques",
            "Des piles électrochimiques"
          ],
          "correctAnswerIndex": 0,
          "explanation": "L'amplificateur opérationnel est un composant de la famille des circuits intégrés linéaires."
        },
        {
          "id": "premiere_c_physique_l12_amplificateur_operationnel_p01_q2",
          "type": "mcq",
          "prompt": "Le boîtier d'un amplificateur opérationnel possède :",
          "options": [
            "Quatre bornes",
            "Huit bornes de branchement",
            "Deux bornes seulement",
            "Douze bornes"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Le boîtier d'un AO possède huit bornes, numérotées à partir de l'encoche du boîtier."
        },
        {
          "id": "premiere_c_physique_l12_amplificateur_operationnel_p01_q3",
          "type": "mcq",
          "prompt": "Les bornes 2 et 3 d'un AO sont respectivement :",
          "options": [
            "La sortie et l'alimentation positive",
            "L'alimentation négative et la sortie",
            "L'entrée inverseuse (E-) et l'entrée non inverseuse (E+)",
            "Les deux bornes de réglage d'offset"
          ],
          "correctAnswerIndex": 2,
          "explanation": "Sur le boîtier d'un AO, la borne 2 est l'entrée inverseuse E- et la borne 3 l'entrée non inverseuse E+."
        },
        {
          "id": "premiere_c_physique_l12_amplificateur_operationnel_p01_q4",
          "type": "mcq",
          "prompt": "La borne de sortie (S) d'un AO est la borne :",
          "options": [
            "2",
            "3",
            "7",
            "6"
          ],
          "correctAnswerIndex": 3,
          "explanation": "La sortie S est la borne 6 ; les bornes 4 et 7 servent à l'alimentation."
        },
        {
          "id": "premiere_c_physique_l12_amplificateur_operationnel_p01_q5",
          "type": "mcq",
          "prompt": "La borne 8 d'un AO est :",
          "options": [
            "Non connectée (NC)",
            "La sortie",
            "L'entrée inverseuse",
            "L'alimentation positive"
          ],
          "correctAnswerIndex": 0,
          "explanation": "La borne 8 est notée NC (Non Connectée) ; les bornes 1 et 5 servent au réglage d'offset."
        },
        {
          "id": "premiere_c_physique_l12_amplificateur_operationnel_p01_q6",
          "type": "mcq",
          "prompt": "Dans un montage à AO, la tension à amplifier est appliquée :",
          "options": [
            "Aux bornes d'alimentation 4 et 7",
            "À l'entrée inverseuse (borne 2) ou non inverseuse (borne 3)",
            "À la borne 8 non connectée",
            "Aux bornes de réglage d'offset"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Le signal entre par E- (borne 2) ou E+ (borne 3) ; l'alimentation (bornes 4 et 7) ne fait que fournir l'énergie au composant."
        },
        {
          "id": "premiere_c_physique_l12_amplificateur_operationnel_p01_relier",
          "type": "match",
          "prompt": "Les bornes du boîtier de l'amplificateur opérationnel : relie chaque borne à son rôle.",
          "pairs": [
            {
              "left": "Borne 2",
              "right": "Entrée inverseuse E−"
            },
            {
              "left": "Borne 3",
              "right": "Entrée non inverseuse E+"
            },
            {
              "left": "Borne 6",
              "right": "La sortie"
            },
            {
              "left": "Bornes 4 et 7",
              "right": "L'alimentation"
            }
          ],
          "explanation": "L'AO est un circuit intégré linéaire à huit bornes, repérées grâce à une encoche. Borne 2 : entrée inverseuse E− ; borne 3 : entrée non inverseuse E+ ; borne 6 : sortie ; bornes 4 et 7 : alimentation $-V_{cc}$ et $+V_{cc}$ ; bornes 1 et 5 : offset ; borne 8 : non connectée."
        }
      ]
    },
    {
      "id": "premiere_c_physique_l12_amplificateur_operationnel_p02",
      "order": 2,
      "title": "La caractéristique Us = f(Ud) : régimes linéaire et saturé",
      "summary": "La caractéristique relie la tension de sortie à la tension différentielle : proportionnalité de gain G en régime linéaire, plateau à ±Vsat en régime saturé.",
      "conceptExplanation": "La courbe $U_s = f(U_d)$ représente la caractéristique d'un AO, où $U_d = V_+ - V_-$ est la tension différentielle entre les deux entrées.\nEn régime linéaire, qui correspond à la partie centrale de la caractéristique, la tension de sortie est proportionnelle à la tension différentielle : $U_s = G \\times U_d$, où le coefficient $G$ est le gain différentiel, très grand.\nEn régime saturé, la tension de sortie est bloquée à $+V_{sat}$ ou $-V_{sat}$ ; les tensions de saturation vérifient toujours $\\lvert V_{sat} \\rvert < \\lvert V_{cc} \\rvert$, où $\\pm V_{cc}$ sont les tensions d'alimentation.\nPour un AO idéal (parfait), le gain est infini : la partie linéaire de la caractéristique est alors verticale.",
      "keyRule": "Linéaire : $U_s = G \\times U_d$ avec G très grand (infini pour l'AO idéal) ; saturé : $U_s = \\pm V_{sat}$, toujours en dessous de l'alimentation.",
      "formulas": [
        {
          "name": "Tension différentielle",
          "formula": "U_d = V_+ - V_-",
          "note": "Différence des potentiels des entrées E+ et E-."
        },
        {
          "name": "Régime linéaire",
          "formula": "U_s = G \\times U_d",
          "note": "G : gain différentiel, très grand ; infini pour l'AO idéal."
        }
      ],
      "workedExample": {
        "title": "Vrai ou faux sur la caractéristique",
        "statement": "Juge les propositions : (a) en régime linéaire, la tension différentielle est différente de zéro pour un AO réel ; (b) en régime de saturation, $U_s = \\pm V_{sat}$ ; (c) en régime linéaire, $U_s > V_{sat}$.",
        "methodSteps": [
          "(a) La proposition est jugée fausse dans le cadre de l'AO idéal étudié ensuite : en linéaire idéal, $U_d = 0$.",
          "(b) Vrai : c'est la définition du régime saturé.",
          "(c) Faux : en régime linéaire, la tension de sortie reste toujours inférieure à la tension de saturation."
        ],
        "conclusion": "(a) Vrai : pour un AO réel en linéaire, Ud est très petite mais non nulle (elle n'est nulle que pour l'AO idéal). (b) Vrai : en saturation, Us = ±Vsat. (c) Faux : en régime linéaire, |Us| < Vsat."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "definition",
          "stepTitle": "La tension différentielle Ud = V+ − V-",
          "stepTheme": "La tension différentielle Ud = V+ − V-",
          "stepBadge": "La tension différentielle Ud = V+ − V-",
          "paragraphText": "• Tension différentielle : $U_d = V_+ - V_-$, différence entre les potentiels des entrées non inverseuse et inverseuse.\nLa caractéristique de l'AO est la courbe $U_s = f(U_d)$ : toute l'étude des régimes part de cette grandeur.",
          "exercise": {
            "id": "premiere_c_physique_l12_amplificateur_operationnel_p02_q1",
            "type": "mcq",
            "prompt": "La tension différentielle d'un AO est définie par :",
            "options": [
              "$U_d = V_+ - V_-$",
              "$U_d = V_+ + V_-$",
              "$U_d = U_s - U_e$",
              "$U_d = V_{cc} - V_{sat}$"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Par définition, Ud = V+ − V- : on compare le potentiel de l'entrée E+ à celui de l'entrée E-."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "propriete",
          "stepTitle": "Le régime linéaire : Us proportionnelle à Ud",
          "stepTheme": "Le régime linéaire : Us proportionnelle à Ud",
          "stepBadge": "Le régime linéaire : Us proportionnelle à Ud",
          "paragraphText": "Le régime linéaire correspond à la partie centrale de la caractéristique.\nLa tension de sortie y est proportionnelle à la tension différentielle : $U_s = G \\times U_d$, et le coefficient $G$ est le gain différentiel.",
          "exercise": {
            "id": "premiere_c_physique_l12_amplificateur_operationnel_p02_q2",
            "type": "mcq",
            "prompt": "En régime linéaire, la tension de sortie d'un AO vérifie :",
            "options": [
              "$U_s = V_{sat}$ dans tous les cas",
              "$U_s = G \\times U_d$, proportionnelle à la tension différentielle",
              "$U_s = 0$",
              "$U_s = V_{cc}$"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Dans la partie centrale de la caractéristique, Us est proportionnelle à Ud, de coefficient G : Us = G × Ud."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "propriete",
          "stepTitle": "Le gain différentiel : très grand, infini pour l'idéal",
          "stepTheme": "Le gain différentiel : très grand, infini pour l'idéal",
          "stepBadge": "Le gain différentiel : très grand, infini pour l'idéal",
          "paragraphText": "Le gain différentiel $G$ d'un AO réel est très grand.\nPour l'AO idéal (parfait), le gain est infini : la moindre tension différentielle non nulle fait basculer la sortie en saturation.",
          "exercise": {
            "id": "premiere_c_physique_l12_amplificateur_operationnel_p02_q3",
            "type": "mcq",
            "prompt": "Le gain différentiel d'un AO idéal (parfait) est :",
            "options": [
              "Égal à 1",
              "Égal à 0",
              "Infini",
              "Toujours négatif"
            ],
            "correctAnswerIndex": 2,
            "explanation": "Le gain d'un AO réel est très grand ; pour l'AO idéal (parfait), on le considère infini."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "propriete",
          "stepTitle": "Le régime saturé : Us bloquée à ±Vsat",
          "stepTheme": "Le régime saturé : Us bloquée à ±Vsat",
          "stepBadge": "Le régime saturé : Us bloquée à ±Vsat",
          "paragraphText": "En régime saturé, la tension de sortie ne peut valoir que $+V_{sat}$ ou $-V_{sat}$.\nLes tensions de saturation sont toujours inférieures, en valeur absolue, aux tensions d'alimentation : $\\lvert V_{sat} \\rvert < \\lvert V_{cc} \\rvert$.",
          "exercise": {
            "id": "premiere_c_physique_l12_amplificateur_operationnel_p02_q4",
            "type": "mcq",
            "prompt": "En régime saturé, la tension de sortie d'un AO vaut :",
            "options": [
              "Toujours $0$ V",
              "$G \\times U_d$",
              "$V_{cc}$ exactement",
              "$+V_{sat}$ ou $-V_{sat}$, avec $\\lvert V_{sat} \\rvert < \\lvert V_{cc} \\rvert$"
            ],
            "correctAnswerIndex": 3,
            "explanation": "En saturation, la sortie reste bloquée sur l'un des deux plateaux ±Vsat, toujours un peu en dessous des tensions d'alimentation."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "piege",
          "stepTitle": "En linéaire, Us reste inférieure à Vsat",
          "stepTheme": "En linéaire, Us reste inférieure à Vsat",
          "stepBadge": "En linéaire, Us reste inférieure à Vsat",
          "paragraphText": "Piège : même en régime linéaire, la tension de sortie ne dépasse jamais la saturation.\nC'est une propriété de l'AO idéal en linéaire : $\\lvert U_s \\rvert < V_{sat}$.",
          "exercise": {
            "id": "premiere_c_physique_l12_amplificateur_operationnel_p02_q5",
            "type": "mcq",
            "prompt": "L'affirmation « En régime linéaire, $U_s > V_{sat}$ » est :",
            "options": [
              "Fausse : en linéaire, $\\lvert U_s \\rvert < V_{sat}$",
              "Vraie pour tout AO",
              "Vraie seulement pour l'AO idéal",
              "Impossible à décider"
            ],
            "correctAnswerIndex": 0,
            "explanation": "La saturation borne toujours la sortie : en linéaire, |Us| < Vsat, donc l'affirmation est fausse."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "exemple",
          "stepTitle": "Deux régimes, deux usages",
          "stepTheme": "Deux régimes, deux usages",
          "stepBadge": "Deux régimes, deux usages",
          "paragraphText": "Un amplificateur opérationnel peut fonctionner comme un amplificateur de tension en régime linéaire et comme un comparateur de tension en régime saturé.\nChaque régime a donc son application propre, détaillée dans les montages des points suivants.",
          "exercise": {
            "id": "premiere_c_physique_l12_amplificateur_operationnel_p02_q6",
            "type": "mcq",
            "prompt": "Un AO peut fonctionner comme amplificateur de tension ou comme comparateur de tension selon son régime. Il fonctionne comme amplificateur de tension en régime :",
            "options": [
              "Saturé uniquement",
              "Linéaire ; le régime saturé sert au comparateur de tension",
              "D'offset",
              "D'alimentation"
            ],
            "correctAnswerIndex": 1,
            "explanation": "En régime linéaire, Us est proportionnelle à l'entrée : l'AO amplifie ; en régime saturé, la sortie ne prend que deux valeurs : l'AO compare."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier les deux régimes",
          "stepTheme": "Retenir : relier les deux régimes",
          "stepBadge": "Retenir : relier les deux régimes",
          "paragraphText": "La caractéristique a une partie centrale et deux paliers.\nAvant de continuer, vérifie que tu sais relier chaque élément à ce qui lui correspond, de tête.",
          "exercise": {
            "id": "premiere_c_physique_l12_amplificateur_operationnel_p02_relier",
            "type": "match",
            "prompt": "La caractéristique $U_s = f(U_d)$ : régimes linéaire et saturé : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "Tension différentielle",
                "right": "$U_d = V_+ - V_-$"
              },
              {
                "left": "Régime linéaire",
                "right": "$U_s = G \\times U_d$"
              },
              {
                "left": "Régime saturé",
                "right": "$U_s = \\pm V_{sat}$"
              },
              {
                "left": "Gain de l'AO idéal",
                "right": "Infini"
              }
            ],
            "explanation": "$U_d = V_+ - V_-$. En régime linéaire, $U_s = G \\times U_d$ avec un gain très grand, infini pour l'AO idéal : l'AO amplifie. En régime saturé, $U_s = \\pm V_{sat}$, toujours en dessous de l'alimentation : l'AO compare. Même en linéaire, $U_s$ ne dépasse jamais $V_{sat}$."
          }
        }
      ],
      "exercises": [
        {
          "id": "premiere_c_physique_l12_amplificateur_operationnel_p02_q1",
          "type": "mcq",
          "prompt": "La tension différentielle d'un AO est définie par :",
          "options": [
            "$U_d = V_+ - V_-$",
            "$U_d = V_+ + V_-$",
            "$U_d = U_s - U_e$",
            "$U_d = V_{cc} - V_{sat}$"
          ],
          "correctAnswerIndex": 0,
          "explanation": "Par définition, Ud = V+ − V- : on compare le potentiel de l'entrée E+ à celui de l'entrée E-."
        },
        {
          "id": "premiere_c_physique_l12_amplificateur_operationnel_p02_q2",
          "type": "mcq",
          "prompt": "En régime linéaire, la tension de sortie d'un AO vérifie :",
          "options": [
            "$U_s = V_{sat}$ dans tous les cas",
            "$U_s = G \\times U_d$, proportionnelle à la tension différentielle",
            "$U_s = 0$",
            "$U_s = V_{cc}$"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Dans la partie centrale de la caractéristique, Us est proportionnelle à Ud, de coefficient G : Us = G × Ud."
        },
        {
          "id": "premiere_c_physique_l12_amplificateur_operationnel_p02_q3",
          "type": "mcq",
          "prompt": "Le gain différentiel d'un AO idéal (parfait) est :",
          "options": [
            "Égal à 1",
            "Égal à 0",
            "Infini",
            "Toujours négatif"
          ],
          "correctAnswerIndex": 2,
          "explanation": "Le gain d'un AO réel est très grand ; pour l'AO idéal (parfait), on le considère infini."
        },
        {
          "id": "premiere_c_physique_l12_amplificateur_operationnel_p02_q4",
          "type": "mcq",
          "prompt": "En régime saturé, la tension de sortie d'un AO vaut :",
          "options": [
            "Toujours $0$ V",
            "$G \\times U_d$",
            "$V_{cc}$ exactement",
            "$+V_{sat}$ ou $-V_{sat}$, avec $\\lvert V_{sat} \\rvert < \\lvert V_{cc} \\rvert$"
          ],
          "correctAnswerIndex": 3,
          "explanation": "En saturation, la sortie reste bloquée sur l'un des deux plateaux ±Vsat, toujours un peu en dessous des tensions d'alimentation."
        },
        {
          "id": "premiere_c_physique_l12_amplificateur_operationnel_p02_q5",
          "type": "mcq",
          "prompt": "L'affirmation « En régime linéaire, $U_s > V_{sat}$ » est :",
          "options": [
            "Fausse : en linéaire, $\\lvert U_s \\rvert < V_{sat}$",
            "Vraie pour tout AO",
            "Vraie seulement pour l'AO idéal",
            "Impossible à décider"
          ],
          "correctAnswerIndex": 0,
          "explanation": "La saturation borne toujours la sortie : en linéaire, |Us| < Vsat, donc l'affirmation est fausse."
        },
        {
          "id": "premiere_c_physique_l12_amplificateur_operationnel_p02_q6",
          "type": "mcq",
          "prompt": "Un AO peut fonctionner comme amplificateur de tension ou comme comparateur de tension selon son régime. Il fonctionne comme amplificateur de tension en régime :",
          "options": [
            "Saturé uniquement",
            "Linéaire ; le régime saturé sert au comparateur de tension",
            "D'offset",
            "D'alimentation"
          ],
          "correctAnswerIndex": 1,
          "explanation": "En régime linéaire, Us est proportionnelle à l'entrée : l'AO amplifie ; en régime saturé, la sortie ne prend que deux valeurs : l'AO compare."
        },
        {
          "id": "premiere_c_physique_l12_amplificateur_operationnel_p02_relier",
          "type": "match",
          "prompt": "La caractéristique $U_s = f(U_d)$ : régimes linéaire et saturé : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "Tension différentielle",
              "right": "$U_d = V_+ - V_-$"
            },
            {
              "left": "Régime linéaire",
              "right": "$U_s = G \\times U_d$"
            },
            {
              "left": "Régime saturé",
              "right": "$U_s = \\pm V_{sat}$"
            },
            {
              "left": "Gain de l'AO idéal",
              "right": "Infini"
            }
          ],
          "explanation": "$U_d = V_+ - V_-$. En régime linéaire, $U_s = G \\times U_d$ avec un gain très grand, infini pour l'AO idéal : l'AO amplifie. En régime saturé, $U_s = \\pm V_{sat}$, toujours en dessous de l'alimentation : l'AO compare. Même en linéaire, $U_s$ ne dépasse jamais $V_{sat}$."
        }
      ]
    },
    {
      "id": "premiere_c_physique_l12_amplificateur_operationnel_p03",
      "order": 3,
      "title": "L'AO idéal en régime linéaire : les propriétés fondamentales",
      "summary": "Résistance d'entrée infinie, courants d'entrée nuls, tension différentielle nulle et sortie inférieure à la saturation : les hypothèses de tous les calculs de montages.",
      "conceptExplanation": "L'amplificateur opérationnel idéal présente une résistance d'entrée infinie.\nPar conséquent, les courants d'entrée sont négligeables : $i_- = i_+ = 0$.\nL'entrée inverseuse E- et l'entrée non inverseuse E+ sont au même potentiel : la tension différentielle est nulle, $U_d = U_+ - U_- = 0$.\nEnfin, la tension de sortie est toujours inférieure à la tension de saturation de l'AO : $\\lvert U_s \\rvert < V_{sat}$.\nCe sont ces propriétés qui permettent d'établir les relations entrée-sortie de tous les montages en régime linéaire.",
      "keyRule": "AO idéal en linéaire : $i_+ = i_- = 0$, $U_d = 0$ (donc $U_+ = U_-$) et $\\lvert U_s \\rvert < V_{sat}$.",
      "formulas": [
        {
          "name": "Propriétés de l'AO idéal en régime linéaire",
          "formula": "i_+ = i_- = 0 \\quad ; \\quad U_d = U_+ - U_- = 0",
          "note": "Conséquence d'une résistance d'entrée infinie et d'un gain infini."
        }
      ],
      "workedExample": {
        "title": "Conséquence immédiate : U- = U+",
        "statement": "Un AO idéal fonctionne en régime linéaire. Le potentiel de l'entrée non inverseuse vaut $U_+ = 2$ V. Que valent le potentiel $U_-$ de l'entrée inverseuse et les courants d'entrée $i_+$ et $i_-$ ?",
        "methodSteps": [
          "En régime linéaire idéal, $U_d = U_+ - U_- = 0$, donc $U_- = U_+$.",
          "Le potentiel de l'entrée inverseuse vaut donc $U_- = 2$ V.",
          "La résistance d'entrée étant infinie, les courants d'entrée sont nuls : $i_+ = i_- = 0$."
        ],
        "conclusion": "En régime linéaire, Ud = 0 donc U- = U+ = 2 V ; la résistance d'entrée étant infinie, les courants d'entrée sont nuls : i+ = i- = 0."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "propriete",
          "stepTitle": "Une résistance d'entrée infinie",
          "stepTheme": "Une résistance d'entrée infinie",
          "stepBadge": "Une résistance d'entrée infinie",
          "paragraphText": "L'AO idéal présente une résistance d'entrée infinie entre ses deux entrées.\nC'est le point de départ de l'étude : aucun courant n'est prélevé sur les circuits branchés aux entrées.",
          "exercise": {
            "id": "premiere_c_physique_l12_amplificateur_operationnel_p03_q1",
            "type": "mcq",
            "prompt": "La résistance d'entrée d'un AO idéal est :",
            "options": [
              "Nulle",
              "Égale à $1$ kΩ",
              "Infinie",
              "Égale à la résistance de sortie"
            ],
            "correctAnswerIndex": 2,
            "explanation": "Pour l'AO idéal, la résistance entre les bornes d'entrée est infinie."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "propriete",
          "stepTitle": "Les courants d'entrée sont nuls : i+ = i- = 0",
          "stepTheme": "Les courants d'entrée sont nuls : i+ = i- = 0",
          "stepBadge": "Les courants d'entrée sont nuls : i+ = i- = 0",
          "paragraphText": "Conséquence de la résistance d'entrée infinie : les courants d'entrée sont négligeables.\nOn écrit $i_- = i_+ = 0$ ; dire que « les intensités des courants d'entrée sont élevées » est donc faux.",
          "exercise": {
            "id": "premiere_c_physique_l12_amplificateur_operationnel_p03_q2",
            "type": "mcq",
            "prompt": "Pour un AO idéal en régime linéaire, les courants d'entrée vérifient :",
            "options": [
              "$i_+ = i_- = 0$ : ils sont négligeables",
              "Ils sont très élevés",
              "Ils sont égaux au courant de sortie",
              "Ils dépendent de la tension d'alimentation"
            ],
            "correctAnswerIndex": 0,
            "explanation": "La résistance d'entrée étant infinie, aucun courant n'entre dans l'AO : i+ = i- = 0."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "propriete",
          "stepTitle": "La tension différentielle est nulle : Ud = 0",
          "stepTheme": "La tension différentielle est nulle : Ud = 0",
          "stepBadge": "La tension différentielle est nulle : Ud = 0",
          "paragraphText": "En régime linéaire idéal, les deux entrées sont au même potentiel : $U_d = U_+ - U_- = 0$.\nC'est l'hypothèse qui, combinée aux lois des mailles, donne les relations des montages inverseur, non inverseur et sommateur.",
          "exercise": {
            "id": "premiere_c_physique_l12_amplificateur_operationnel_p03_q3",
            "type": "mcq",
            "prompt": "En régime linéaire, pour un AO idéal, la tension différentielle vaut :",
            "options": [
              "$U_d = V_{sat}$",
              "$U_d = 0$, car $U_+ = U_-$",
              "$U_d = U_s$",
              "$U_d = V_{cc}$"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Avec un gain infini et une sortie finie (|Us| < Vsat), il faut Ud = Us/G = 0 en régime linéaire."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "piege",
          "stepTitle": "Ud = 0 ne veut pas dire Us = 0",
          "stepTheme": "Ud = 0 ne veut pas dire Us = 0",
          "stepBadge": "Ud = 0 ne veut pas dire Us = 0",
          "paragraphText": "Piège : la tension différentielle nulle concerne les entrées, pas la sortie.\nLa sortie peut prendre n'importe quelle valeur entre $-V_{sat}$ et $+V_{sat}$ pendant que $U_+ = U_-$ : c'est le cas du montage suiveur, où $U_s = U_e$ sans être nulle.",
          "exercise": {
            "id": "premiere_c_physique_l12_amplificateur_operationnel_p03_q4",
            "type": "mcq",
            "prompt": "Si $U_d = 0$ en régime linéaire, alors la tension de sortie $U_s$ :",
            "options": [
              "Vaut forcément $0$ V",
              "Est forcément saturée",
              "Ne peut pas dépasser $1$ V",
              "Peut être non nulle, tout en restant inférieure à $V_{sat}$ en valeur absolue"
            ],
            "correctAnswerIndex": 3,
            "explanation": "Ud = 0 concerne les entrées ; la sortie doit seulement vérifier |Us| < Vsat : le suiveur donne par exemple Us = Ue avec Ud = 0."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "exemple",
          "stepTitle": "Les hypothèses de calcul d'un montage",
          "stepTheme": "Les hypothèses de calcul d'un montage",
          "stepBadge": "Les hypothèses de calcul d'un montage",
          "paragraphText": "Pour étudier un montage en régime linéaire (par exemple un sommateur), on commence par poser les conditions d'étude : $i_+ = i_- = 0$ et $U_d = 0$.\nCe sont exactement les propriétés de l'AO idéal, appliquées avant d'écrire les lois des mailles et la loi des nœuds.",
          "exercise": {
            "id": "premiere_c_physique_l12_amplificateur_operationnel_p03_q5",
            "type": "mcq",
            "prompt": "Pour étudier un montage à AO idéal fonctionnant en régime linéaire, les conditions d'étude que l'on pose d'abord sont :",
            "options": [
              "$i_+ = i_- = 0$ et $U_d = 0$",
              "$U_s = V_{sat}$ et $U_d \\neq 0$",
              "$i_+ = i_-$ et $U_s = 0$",
              "$U_+ = 0$ et $U_- = 0$"
            ],
            "correctAnswerIndex": 0,
            "explanation": "On pose d'abord les deux propriétés de l'AO idéal en régime linéaire : courants d'entrée nuls et tension différentielle nulle."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "definition",
          "stepTitle": "Le montage suiveur annoncé par les propriétés",
          "stepTheme": "Le montage suiveur annoncé par les propriétés",
          "stepBadge": "Le montage suiveur annoncé par les propriétés",
          "paragraphText": "Exemple d'application : le montage suiveur. La tension d'entrée est appliquée directement à l'entrée non inverseuse et la sortie est reliée à l'entrée inverseuse.\nComme $U_- = U_+$, on obtient $U_s = U_e$ : la sortie suit l'entrée, d'où l'exemple du voltmètre électronique.",
          "exercise": {
            "id": "premiere_c_physique_l12_amplificateur_operationnel_p03_q6",
            "type": "mcq",
            "prompt": "Dans le montage suiveur, la relation entre la tension de sortie et la tension d'entrée est :",
            "options": [
              "$U_s = -U_e$",
              "$U_s = 2 \\times U_e$",
              "$U_s = U_e$",
              "$U_s = 0$"
            ],
            "correctAnswerIndex": 2,
            "explanation": "U+ = Ue (entrée sur E+) et U- = Us (sortie reliée à E-) ; comme U- = U+ en régime linéaire idéal, Us = Ue."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier les propriétés de l'AO idéal",
          "stepTheme": "Retenir : relier les propriétés de l'AO idéal",
          "stepBadge": "Retenir : relier les propriétés de l'AO idéal",
          "paragraphText": "Trois propriétés suffisent pour étudier un montage.\nAvant de continuer, vérifie que tu sais relier chaque élément à ce qui lui correspond, de tête.",
          "exercise": {
            "id": "premiere_c_physique_l12_amplificateur_operationnel_p03_relier",
            "type": "match",
            "prompt": "L'AO idéal en régime linéaire : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "Résistance d'entrée",
                "right": "Infinie"
              },
              {
                "left": "Courants d'entrée",
                "right": "$i_+ = i_- = 0$"
              },
              {
                "left": "Tension différentielle en linéaire",
                "right": "$U_d = 0$"
              },
              {
                "left": "Tension de sortie",
                "right": "Pas forcément nulle"
              }
            ],
            "explanation": "L'AO idéal a une résistance d'entrée infinie : les courants d'entrée sont nuls, $i_+ = i_- = 0$. En régime linéaire, $U_d = 0$, donc $U_+ = U_-$. Attention : $U_d = 0$ concerne les entrées ; la sortie peut prendre n'importe quelle valeur entre $-V_{sat}$ et $+V_{sat}$."
          }
        }
      ],
      "exercises": [
        {
          "id": "premiere_c_physique_l12_amplificateur_operationnel_p03_q1",
          "type": "mcq",
          "prompt": "La résistance d'entrée d'un AO idéal est :",
          "options": [
            "Nulle",
            "Égale à $1$ kΩ",
            "Infinie",
            "Égale à la résistance de sortie"
          ],
          "correctAnswerIndex": 2,
          "explanation": "Pour l'AO idéal, la résistance entre les bornes d'entrée est infinie."
        },
        {
          "id": "premiere_c_physique_l12_amplificateur_operationnel_p03_q2",
          "type": "mcq",
          "prompt": "Pour un AO idéal en régime linéaire, les courants d'entrée vérifient :",
          "options": [
            "$i_+ = i_- = 0$ : ils sont négligeables",
            "Ils sont très élevés",
            "Ils sont égaux au courant de sortie",
            "Ils dépendent de la tension d'alimentation"
          ],
          "correctAnswerIndex": 0,
          "explanation": "La résistance d'entrée étant infinie, aucun courant n'entre dans l'AO : i+ = i- = 0."
        },
        {
          "id": "premiere_c_physique_l12_amplificateur_operationnel_p03_q3",
          "type": "mcq",
          "prompt": "En régime linéaire, pour un AO idéal, la tension différentielle vaut :",
          "options": [
            "$U_d = V_{sat}$",
            "$U_d = 0$, car $U_+ = U_-$",
            "$U_d = U_s$",
            "$U_d = V_{cc}$"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Avec un gain infini et une sortie finie (|Us| < Vsat), il faut Ud = Us/G = 0 en régime linéaire."
        },
        {
          "id": "premiere_c_physique_l12_amplificateur_operationnel_p03_q4",
          "type": "mcq",
          "prompt": "Si $U_d = 0$ en régime linéaire, alors la tension de sortie $U_s$ :",
          "options": [
            "Vaut forcément $0$ V",
            "Est forcément saturée",
            "Ne peut pas dépasser $1$ V",
            "Peut être non nulle, tout en restant inférieure à $V_{sat}$ en valeur absolue"
          ],
          "correctAnswerIndex": 3,
          "explanation": "Ud = 0 concerne les entrées ; la sortie doit seulement vérifier |Us| < Vsat : le suiveur donne par exemple Us = Ue avec Ud = 0."
        },
        {
          "id": "premiere_c_physique_l12_amplificateur_operationnel_p03_q5",
          "type": "mcq",
          "prompt": "Pour étudier un montage à AO idéal fonctionnant en régime linéaire, les conditions d'étude que l'on pose d'abord sont :",
          "options": [
            "$i_+ = i_- = 0$ et $U_d = 0$",
            "$U_s = V_{sat}$ et $U_d \\neq 0$",
            "$i_+ = i_-$ et $U_s = 0$",
            "$U_+ = 0$ et $U_- = 0$"
          ],
          "correctAnswerIndex": 0,
          "explanation": "On pose d'abord les deux propriétés de l'AO idéal en régime linéaire : courants d'entrée nuls et tension différentielle nulle."
        },
        {
          "id": "premiere_c_physique_l12_amplificateur_operationnel_p03_q6",
          "type": "mcq",
          "prompt": "Dans le montage suiveur, la relation entre la tension de sortie et la tension d'entrée est :",
          "options": [
            "$U_s = -U_e$",
            "$U_s = 2 \\times U_e$",
            "$U_s = U_e$",
            "$U_s = 0$"
          ],
          "correctAnswerIndex": 2,
          "explanation": "U+ = Ue (entrée sur E+) et U- = Us (sortie reliée à E-) ; comme U- = U+ en régime linéaire idéal, Us = Ue."
        },
        {
          "id": "premiere_c_physique_l12_amplificateur_operationnel_p03_relier",
          "type": "match",
          "prompt": "L'AO idéal en régime linéaire : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "Résistance d'entrée",
              "right": "Infinie"
            },
            {
              "left": "Courants d'entrée",
              "right": "$i_+ = i_- = 0$"
            },
            {
              "left": "Tension différentielle en linéaire",
              "right": "$U_d = 0$"
            },
            {
              "left": "Tension de sortie",
              "right": "Pas forcément nulle"
            }
          ],
          "explanation": "L'AO idéal a une résistance d'entrée infinie : les courants d'entrée sont nuls, $i_+ = i_- = 0$. En régime linéaire, $U_d = 0$, donc $U_+ = U_-$. Attention : $U_d = 0$ concerne les entrées ; la sortie peut prendre n'importe quelle valeur entre $-V_{sat}$ et $+V_{sat}$."
        }
      ]
    },
    {
      "id": "premiere_c_physique_l12_amplificateur_operationnel_p04",
      "order": 4,
      "title": "Montages suiveur et amplificateur inverseur",
      "summary": "Le suiveur recopie l'entrée (Us = Ue) ; l'amplificateur inverseur donne Us = -(R2/R1)·Ue, de gain en tension R2/R1.",
      "conceptExplanation": "Dans le montage suiveur, la tension d'entrée $U_e$ est appliquée directement à l'entrée non inverseuse et la sortie est rebouclée sur l'entrée inverseuse : on obtient $U_e = U_s$, la tension de sortie suit la tension d'entrée (exemple du voltmètre électronique).\nDans le montage amplificateur inverseur, l'entrée se fait par E- à travers la résistance $R_1$, avec une résistance $R_2$ entre la sortie et E-.\nAvec $U_d = 0$ et $I_1 = I_2$ (car $i_- = 0$), les lois des mailles donnent $U_s = -\\frac{R_2}{R_1} \\times U_e$.\nLe rapport $G = \\frac{\\lvert U_s \\rvert}{\\lvert U_e \\rvert} = \\frac{R_2}{R_1}$ est le gain en tension de l'amplificateur ; le signe moins traduit l'inversion du signal.",
      "keyRule": "Inverseur : $U_s = -\\frac{R_2}{R_1} \\times U_e$ ; suiveur : $U_s = U_e$ (gain 1, sans inversion).",
      "formulas": [
        {
          "name": "Montage amplificateur inverseur",
          "formula": "U_s = -\\frac{R_2}{R_1} \\times U_e",
          "note": "Gain en tension : G = R2/R1."
        },
        {
          "name": "Montage suiveur",
          "formula": "U_s = U_e",
          "note": "La sortie suit l'entrée ; exemple : le voltmètre électronique."
        }
      ],
      "workedExample": {
        "title": "L'activité de l'amplificateur inverseur",
        "statement": "Pour le montage amplificateur inverseur, on donne $U_e = 2$ V et $R_2 = 2 R_1$. Écris $U_s$ en fonction de $U_e$, puis détermine $U_s$.",
        "methodSteps": [
          "Relation du montage : $U_s = -\\frac{R_2}{R_1} \\times U_e$.",
          "Avec $R_2 = 2 R_1$, le rapport vaut $2$ : $U_s = -2 \\times U_e$.",
          "Application numérique : $U_s = -2 \\times 2 = -4$ V."
        ],
        "conclusion": "Us = −(R2/R1) × Ue = −2 × Ue ; pour Ue = 2 V, Us = −4 V : la tension est amplifiée d'un facteur 2 et son signe est inversé."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "definition",
          "stepTitle": "Le suiveur : la sortie suit l'entrée",
          "stepTheme": "Le suiveur : la sortie suit l'entrée",
          "stepBadge": "Le suiveur : la sortie suit l'entrée",
          "paragraphText": "• Montage suiveur : la tension d'entrée est appliquée directement à l'entrée non inverseuse, et la sortie est reliée à l'entrée inverseuse.\nIl sert par exemple dans le voltmètre électronique, où il transmet la tension sans la modifier.",
          "exercise": {
            "id": "premiere_c_physique_l12_amplificateur_operationnel_p04_q1",
            "type": "mcq",
            "prompt": "Le montage pour lequel la tension de sortie suit exactement la tension d'entrée est :",
            "options": [
              "Le montage suiveur, avec $U_s = U_e$",
              "Le montage inverseur",
              "Le montage sommateur",
              "Le montage comparateur"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Dans le suiveur, Us = Ue : la sortie « suit » l'entrée, d'où son nom."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "propriete",
          "stepTitle": "La relation de l'inverseur : Us = -(R2/R1)·Ue",
          "stepTheme": "La relation de l'inverseur : Us = -(R2/R1)·Ue",
          "stepBadge": "La relation de l'inverseur : Us = -(R2/R1)·Ue",
          "paragraphText": "Pour le montage amplificateur inverseur, les mailles donnent $U_e = R_1 I_1$ et $U_s = -R_2 I_2$, avec $I_1 = I_2$ car $i_- = 0$.\nOn obtient $U_s = -\\frac{R_2}{R_1} \\times U_e$ : le signe moins est la marque de l'inversion.",
          "exercise": {
            "id": "premiere_c_physique_l12_amplificateur_operationnel_p04_q2",
            "type": "mcq",
            "prompt": "La tension de sortie du montage amplificateur inverseur s'écrit :",
            "options": [
              "$U_s = \\frac{R_2}{R_1} \\times U_e$",
              "$U_s = -\\frac{R_2}{R_1} \\times U_e$",
              "$U_s = -\\frac{R_1}{R_2} \\times U_e$",
              "$U_s = U_e$"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Ud = 0 donne U- = 0 ; comme i- = 0, I1 = I2 ; les mailles Ue = R1·I1 et Us = −R2·I2 donnent Us = −(R2/R1) × Ue."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "propriete",
          "stepTitle": "Le gain en tension de l'inverseur : G = R2/R1",
          "stepTheme": "Le gain en tension de l'inverseur : G = R2/R1",
          "stepBadge": "Le gain en tension de l'inverseur : G = R2/R1",
          "paragraphText": "Le rapport $G = \\frac{\\lvert U_s \\rvert}{\\lvert U_e \\rvert}$ est appelé gain en tension de l'amplificateur.\nPour l'inverseur, il vaut $G = \\frac{R_2}{R_1}$ : il ne dépend que des deux résistances, pas de l'AO lui-même.",
          "exercise": {
            "id": "premiere_c_physique_l12_amplificateur_operationnel_p04_q3",
            "type": "mcq",
            "prompt": "Le gain en tension du montage amplificateur inverseur vaut :",
            "options": [
              "$G = \\frac{R_1}{R_2}$",
              "$G = 1 + \\frac{R_2}{R_1}$",
              "$G = \\frac{R_2}{R_1}$",
              "$G = R_2 - R_1$"
            ],
            "correctAnswerIndex": 2,
            "explanation": "G = |Us|/|Ue| = R2/R1 : on prend les valeurs absolues pour faire disparaître le signe moins."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "exemple",
          "stepTitle": "Ue = 2 V et R2 = 2R1 donnent Us = -4 V",
          "stepTheme": "Ue = 2 V et R2 = 2R1 donnent Us = -4 V",
          "stepBadge": "Ue = 2 V et R2 = 2R1 donnent Us = -4 V",
          "paragraphText": "Exemple : avec $R_2 = 2 R_1$, on a $U_s = -\\frac{R_2}{R_1} \\times U_e = -2 \\times U_e$.\nPour $U_e = 2$ V, on obtient $U_s = -4$ V : l'amplitude est doublée et le signe est inversé.",
          "exercise": {
            "id": "premiere_c_physique_l12_amplificateur_operationnel_p04_q4",
            "type": "mcq",
            "prompt": "Pour $U_e = 2$ V et $R_2 = 2 R_1$, la tension de sortie de l'inverseur vaut :",
            "options": [
              "$4$ V",
              "$1$ V",
              "$-2$ V",
              "$-4$ V"
            ],
            "correctAnswerIndex": 3,
            "explanation": "Us = −(R2/R1) × Ue = −2 × 2 = −4 V."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "exemple",
          "stepTitle": "Reconnaître un inverseur à sa pente de −2",
          "stepTheme": "Reconnaître un inverseur à sa pente de −2",
          "stepBadge": "Reconnaître un inverseur à sa pente de −2",
          "paragraphText": "Exemple : un tableau de mesures donne des sorties opposées aux entrées : pour $U_e = 1$ V, $U_s = -2$ V ; pour $U_e = 4$ V, $U_s = -7{,}8$ V.\nLa pente de la courbe $U_s = f(U_e)$ vaut environ $-2$, égale à $-\\frac{R_2}{R_1}$ avec $R_1 = 1$ kΩ et $R_2 = 2$ kΩ : c'est un amplificateur inverseur.",
          "exercise": {
            "id": "premiere_c_physique_l12_amplificateur_operationnel_p04_q5",
            "type": "mcq",
            "prompt": "Un montage à AO (R1 = 1 kΩ, R2 = 2 kΩ) donne Us = −2 V pour Ue = 1 V et Us = −7,8 V pour Ue = 4 V : sa caractéristique Us = f(Ue) a une pente d'environ −2. Ce montage est :",
            "options": [
              "Un amplificateur inverseur de gain $2$",
              "Un suiveur",
              "Un amplificateur non inverseur de gain $3$",
              "Un comparateur"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Une pente négative signale une inversion, et −2 = −R2/R1 avec R1 = 1 kΩ et R2 = 2 kΩ : c'est un amplificateur inverseur de gain 2."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "piege",
          "stepTitle": "Le signe moins n'est pas une erreur",
          "stepTheme": "Le signe moins n'est pas une erreur",
          "stepBadge": "Le signe moins n'est pas une erreur",
          "paragraphText": "Piège : le signe moins de $U_s = -\\frac{R_2}{R_1} \\times U_e$ fait partie de la formule de l'inverseur.\nLe gain en tension, lui, se donne en valeur absolue ($G = \\frac{R_2}{R_1}$) : confondre les deux écritures conduit à des sorties de signe faux, ou à prendre un inverseur pour un non inverseur.",
          "exercise": {
            "id": "premiere_c_physique_l12_amplificateur_operationnel_p04_q6",
            "type": "mcq",
            "prompt": "Dans la formule de l'inverseur, le signe moins signifie que :",
            "options": [
              "Le calcul est faux",
              "La tension de sortie est inversée par rapport à l'entrée",
              "Le gain est négatif et sans valeur absolue",
              "Le montage est en saturation"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Us et Ue sont de signes opposés : la sortie est inversée. C'est pour cela que le gain se définit avec des valeurs absolues."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier suiveur et inverseur",
          "stepTheme": "Retenir : relier suiveur et inverseur",
          "stepBadge": "Retenir : relier suiveur et inverseur",
          "paragraphText": "Le suiveur recopie, l'inverseur amplifie et change le signe.\nAvant de continuer, vérifie que tu sais relier chaque élément à ce qui lui correspond, de tête.",
          "exercise": {
            "id": "premiere_c_physique_l12_amplificateur_operationnel_p04_relier",
            "type": "match",
            "prompt": "Montages suiveur et amplificateur inverseur (exemple : $R_2 = 2R_1$, $U_e = 2$ V) : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "Montage suiveur",
                "right": "$U_s = U_e$"
              },
              {
                "left": "Montage inverseur",
                "right": "$U_s = -\\frac{R_2}{R_1} \\times U_e$"
              },
              {
                "left": "Gain en tension de l'inverseur",
                "right": "$\\frac{R_2}{R_1}$"
              },
              {
                "left": "$U_s$ de l'inverseur de l'exemple",
                "right": "−4 V"
              }
            ],
            "explanation": "Suiveur : $U_s = U_e$, gain 1, sans inversion. Inverseur : $U_s = -\\frac{R_2}{R_1} U_e$ ; le gain en tension $\\frac{|U_s|}{|U_e|} = \\frac{R_2}{R_1}$ est positif, le signe moins indique l'inversion. Avec $R_2 = 2R_1$ et $U_e = 2$ V : $U_s = -2 \\times 2 = -4$ V."
          }
        }
      ],
      "exercises": [
        {
          "id": "premiere_c_physique_l12_amplificateur_operationnel_p04_q1",
          "type": "mcq",
          "prompt": "Le montage pour lequel la tension de sortie suit exactement la tension d'entrée est :",
          "options": [
            "Le montage suiveur, avec $U_s = U_e$",
            "Le montage inverseur",
            "Le montage sommateur",
            "Le montage comparateur"
          ],
          "correctAnswerIndex": 0,
          "explanation": "Dans le suiveur, Us = Ue : la sortie « suit » l'entrée, d'où son nom."
        },
        {
          "id": "premiere_c_physique_l12_amplificateur_operationnel_p04_q2",
          "type": "mcq",
          "prompt": "La tension de sortie du montage amplificateur inverseur s'écrit :",
          "options": [
            "$U_s = \\frac{R_2}{R_1} \\times U_e$",
            "$U_s = -\\frac{R_2}{R_1} \\times U_e$",
            "$U_s = -\\frac{R_1}{R_2} \\times U_e$",
            "$U_s = U_e$"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Ud = 0 donne U- = 0 ; comme i- = 0, I1 = I2 ; les mailles Ue = R1·I1 et Us = −R2·I2 donnent Us = −(R2/R1) × Ue."
        },
        {
          "id": "premiere_c_physique_l12_amplificateur_operationnel_p04_q3",
          "type": "mcq",
          "prompt": "Le gain en tension du montage amplificateur inverseur vaut :",
          "options": [
            "$G = \\frac{R_1}{R_2}$",
            "$G = 1 + \\frac{R_2}{R_1}$",
            "$G = \\frac{R_2}{R_1}$",
            "$G = R_2 - R_1$"
          ],
          "correctAnswerIndex": 2,
          "explanation": "G = |Us|/|Ue| = R2/R1 : on prend les valeurs absolues pour faire disparaître le signe moins."
        },
        {
          "id": "premiere_c_physique_l12_amplificateur_operationnel_p04_q4",
          "type": "mcq",
          "prompt": "Pour $U_e = 2$ V et $R_2 = 2 R_1$, la tension de sortie de l'inverseur vaut :",
          "options": [
            "$4$ V",
            "$1$ V",
            "$-2$ V",
            "$-4$ V"
          ],
          "correctAnswerIndex": 3,
          "explanation": "Us = −(R2/R1) × Ue = −2 × 2 = −4 V."
        },
        {
          "id": "premiere_c_physique_l12_amplificateur_operationnel_p04_q5",
          "type": "mcq",
          "prompt": "Un montage à AO (R1 = 1 kΩ, R2 = 2 kΩ) donne Us = −2 V pour Ue = 1 V et Us = −7,8 V pour Ue = 4 V : sa caractéristique Us = f(Ue) a une pente d'environ −2. Ce montage est :",
          "options": [
            "Un amplificateur inverseur de gain $2$",
            "Un suiveur",
            "Un amplificateur non inverseur de gain $3$",
            "Un comparateur"
          ],
          "correctAnswerIndex": 0,
          "explanation": "Une pente négative signale une inversion, et −2 = −R2/R1 avec R1 = 1 kΩ et R2 = 2 kΩ : c'est un amplificateur inverseur de gain 2."
        },
        {
          "id": "premiere_c_physique_l12_amplificateur_operationnel_p04_q6",
          "type": "mcq",
          "prompt": "Dans la formule de l'inverseur, le signe moins signifie que :",
          "options": [
            "Le calcul est faux",
            "La tension de sortie est inversée par rapport à l'entrée",
            "Le gain est négatif et sans valeur absolue",
            "Le montage est en saturation"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Us et Ue sont de signes opposés : la sortie est inversée. C'est pour cela que le gain se définit avec des valeurs absolues."
        },
        {
          "id": "premiere_c_physique_l12_amplificateur_operationnel_p04_relier",
          "type": "match",
          "prompt": "Montages suiveur et amplificateur inverseur (exemple : $R_2 = 2R_1$, $U_e = 2$ V) : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "Montage suiveur",
              "right": "$U_s = U_e$"
            },
            {
              "left": "Montage inverseur",
              "right": "$U_s = -\\frac{R_2}{R_1} \\times U_e$"
            },
            {
              "left": "Gain en tension de l'inverseur",
              "right": "$\\frac{R_2}{R_1}$"
            },
            {
              "left": "$U_s$ de l'inverseur de l'exemple",
              "right": "−4 V"
            }
          ],
          "explanation": "Suiveur : $U_s = U_e$, gain 1, sans inversion. Inverseur : $U_s = -\\frac{R_2}{R_1} U_e$ ; le gain en tension $\\frac{|U_s|}{|U_e|} = \\frac{R_2}{R_1}$ est positif, le signe moins indique l'inversion. Avec $R_2 = 2R_1$ et $U_e = 2$ V : $U_s = -2 \\times 2 = -4$ V."
        }
      ]
    },
    {
      "id": "premiere_c_physique_l12_amplificateur_operationnel_p05",
      "order": 5,
      "title": "Montages amplificateur non inverseur et sommateur inverseur",
      "summary": "Le non inverseur donne un gain G = 1 + R2/R1 sans inversion ; le sommateur inverseur additionne les entrées avec le signe moins.",
      "conceptExplanation": "Dans le montage amplificateur non inverseur, la tension d'entrée est appliquée à l'entrée non inverseuse ; le gain en tension vaut $G = \\frac{U_s}{U_e} = 1 + \\frac{R_2}{R_1}$, toujours supérieur à 1, et la sortie a le même signe que l'entrée.\nOn le distingue ainsi du montage inverseur : pour le non inverseur, $U_s = \\frac{R_1 + R_2}{R_1} \\times U_e$, résultat de même signe que $U_e$, alors que l'inverseur donne $U_s = -\\frac{R_2}{R_1} \\times U_e$.\nDans le montage sommateur inverseur, deux tensions $U_1$ et $U_2$ entrent par E- à travers $R_1$ et $R_2$, avec une résistance $R_3$ en contre-réaction ; la loi des nœuds en E- donne $U_s = -R_3 \\times \\left( \\frac{U_1}{R_1} + \\frac{U_2}{R_2} \\right)$.\nSi les résistances sont égales, on obtient $U_s = -(U_1 + U_2)$ : la sortie est l'opposée de la somme des entrées.",
      "keyRule": "Non inverseur : $G = 1 + \\frac{R_2}{R_1}$ et pas de changement de signe ; sommateur : la sortie vaut l'opposée de la somme pondérée des entrées.",
      "formulas": [
        {
          "name": "Montage amplificateur non inverseur",
          "formula": "G = \\frac{U_s}{U_e} = 1 + \\frac{R_2}{R_1}",
          "note": "Gain toujours supérieur à 1, sans inversion de signe."
        },
        {
          "name": "Montage sommateur inverseur",
          "formula": "U_s = -R_3 \\times \\left( \\frac{U_1}{R_1} + \\frac{U_2}{R_2} \\right)",
          "note": "Si R1 = R2 = R3, alors Us = -(U1 + U2)."
        }
      ],
      "workedExample": {
        "title": "Choisir le bon montage pour un amplificateur non inverseur",
        "statement": "Deux schémas sont proposés pour réaliser un amplificateur non inverseur : le montage n°1 donne $U_s = -\\frac{R_2}{R_1} \\times U_e$ et le montage n°2 donne $U_s = \\frac{R_1 + R_2}{R_1} \\times U_e$. Lequel faut-il réaliser ?",
        "methodSteps": [
          "Gain du montage n°1 : $G = \\frac{R_2}{R_1}$, avec une sortie de signe opposé à l'entrée : c'est un inverseur.",
          "Gain du montage n°2 : $G = \\frac{R_1 + R_2}{R_1} = 1 + \\frac{R_2}{R_1}$, avec $U_s$ du même signe que $U_e$.",
          "Un amplificateur non inverseur ne doit pas changer le signe : c'est donc le montage n°2."
        ],
        "conclusion": "Il faut réaliser le montage n°2 : il donne Us = ((R1 + R2)/R1) × Ue, donc Us > 0 pour Ue > 0, sans inversion. Le montage n°1 est un inverseur (signe moins)."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "propriete",
          "stepTitle": "Le gain du non inverseur : G = 1 + R2/R1",
          "stepTheme": "Le gain du non inverseur : G = 1 + R2/R1",
          "stepBadge": "Le gain du non inverseur : G = 1 + R2/R1",
          "paragraphText": "Pour le montage amplificateur non inverseur, le gain en tension vaut :\n$G = 1 + \\frac{R_2}{R_1}$ : comme le rapport des résistances est positif, le gain est toujours supérieur à $1$.",
          "exercise": {
            "id": "premiere_c_physique_l12_amplificateur_operationnel_p05_q1",
            "type": "mcq",
            "prompt": "Le gain en tension du montage amplificateur non inverseur vaut :",
            "options": [
              "$G = \\frac{R_2}{R_1}$",
              "$G = 1 + \\frac{R_2}{R_1}$",
              "$G = 1 - \\frac{R_2}{R_1}$",
              "$G = \\frac{R_1}{R_2}$"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Pour le non inverseur, G = 1 + R2/R1 ; la forme R2/R1 seule est celle du gain de l'inverseur."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "exemple",
          "stepTitle": "R2 = 2R1 donnent un gain de 3",
          "stepTheme": "R2 = 2R1 donnent un gain de 3",
          "stepBadge": "R2 = 2R1 donnent un gain de 3",
          "paragraphText": "Exemple : avec $R_2 = 2 R_1$, $G = 1 + \\frac{R_2}{R_1} = 1 + 2$.\nLe gain vaut donc $3$ : une entrée de $1$ V donnerait une sortie de $3$ V, de même signe.",
          "exercise": {
            "id": "premiere_c_physique_l12_amplificateur_operationnel_p05_q2",
            "type": "mcq",
            "prompt": "Pour $R_2 = 2 R_1$, le gain du montage non inverseur vaut :",
            "options": [
              "$2$",
              "$1$",
              "$3$",
              "$-3$"
            ],
            "correctAnswerIndex": 2,
            "explanation": "G = 1 + R2/R1 = 1 + 2 = 3."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "propriete",
          "stepTitle": "Pas d'inversion : Us garde le signe de Ue",
          "stepTheme": "Pas d'inversion : Us garde le signe de Ue",
          "stepBadge": "Pas d'inversion : Us garde le signe de Ue",
          "paragraphText": "Pour reconnaître un non inverseur, le critère est le signe de la sortie.\nUn montage qui donne $U_s = \\frac{R_1 + R_2}{R_1} \\times U_e$, positif pour une entrée positive, a bien le comportement d'un amplificateur non inverseur.",
          "exercise": {
            "id": "premiere_c_physique_l12_amplificateur_operationnel_p05_q3",
            "type": "mcq",
            "prompt": "Un montage amplificateur non inverseur se reconnaît parce que :",
            "options": [
              "Sa sortie est toujours négative",
              "Son gain vaut exactement $1$",
              "Il fonctionne en régime saturé",
              "Sa tension de sortie a le même signe que la tension d'entrée"
            ],
            "correctAnswerIndex": 3,
            "explanation": "Un non inverseur ne change pas le signe : Us = ((R1 + R2)/R1) × Ue a le même signe que Ue."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "definition",
          "stepTitle": "Le sommateur inverseur additionne puis inverse",
          "stepTheme": "Le sommateur inverseur additionne puis inverse",
          "stepBadge": "Le sommateur inverseur additionne puis inverse",
          "paragraphText": "• Montage sommateur inverseur : deux tensions d'entrée $U_1$ et $U_2$ sont appliquées à l'entrée inverseuse à travers $R_1$ et $R_2$, avec $R_3$ entre la sortie et E-.\nLa loi des nœuds en E- ($i_3 = i_1 + i_2$) conduit à $U_s = -R_3 \\times \\left( \\frac{U_1}{R_1} + \\frac{U_2}{R_2} \\right)$ : une addition, avec inversion.",
          "exercise": {
            "id": "premiere_c_physique_l12_amplificateur_operationnel_p05_q4",
            "type": "mcq",
            "prompt": "Le montage sommateur inverseur délivre une tension de sortie égale à :",
            "options": [
              "L'opposée de la somme pondérée des tensions d'entrée",
              "La somme simple des tensions d'entrée",
              "La différence des tensions d'entrée",
              "La moyenne des résistances"
            ],
            "correctAnswerIndex": 0,
            "explanation": "La loi des nœuds en E- (i3 = i1 + i2) donne Us = −R3 × (U1/R1 + U2/R2) : une somme pondérée, changée de signe."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "exemple",
          "stepTitle": "Un sommateur : Us = −(U1 + U2) = −10 V",
          "stepTheme": "Un sommateur : Us = −(U1 + U2) = −10 V",
          "stepBadge": "Un sommateur : Us = −(U1 + U2) = −10 V",
          "paragraphText": "Exemple : dans un sommateur inverseur, les trois résistances sont égales ($R = 250$ Ω) et les entrées valent $U_1 = 4$ V et $U_2 = 6$ V.\nLa relation devient $U_s = -(U_1 + U_2)$, soit $U_s = -10$ V.",
          "exercise": {
            "id": "premiere_c_physique_l12_amplificateur_operationnel_p05_q5",
            "type": "mcq",
            "prompt": "Un montage sommateur inverseur a trois résistances égales (R = 250 Ω) et reçoit U1 = 4 V et U2 = 6 V. Sa tension de sortie vaut :",
            "options": [
              "$10$ V",
              "$-10$ V",
              "$-2$ V",
              "$2$ V"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Avec des résistances égales, Us = −(U1 + U2) = −(4 + 6) = −10 V."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "piege",
          "stepTitle": "Inverseur ou non inverseur : regarder le signe et le gain",
          "stepTheme": "Inverseur ou non inverseur : regarder le signe et le gain",
          "stepBadge": "Inverseur ou non inverseur : regarder le signe et le gain",
          "paragraphText": "Piège : l'inverseur et le non inverseur se ressemblent, mais leurs formules diffèrent.\nInverseur : $U_s = -\\frac{R_2}{R_1} \\times U_e$ (signe changé) ; non inverseur : $G = \\frac{R_1 + R_2}{R_1}$ (signe conservé) ; suiveur : $U_s = U_e$. Identifier la formule avant de conclure.",
          "exercise": {
            "id": "premiere_c_physique_l12_amplificateur_operationnel_p05_q6",
            "type": "mcq",
            "prompt": "Le montage dont la sortie vaut $U_s = \\frac{R_1 + R_2}{R_1} \\times U_e$ est :",
            "options": [
              "Le montage inverseur",
              "Le montage suiveur",
              "Le montage amplificateur non inverseur",
              "Le montage comparateur"
            ],
            "correctAnswerIndex": 2,
            "explanation": "(R1 + R2)/R1 = 1 + R2/R1 : c'est le gain du non inverseur, et la sortie garde le signe de l'entrée."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier non inverseur et sommateur",
          "stepTheme": "Retenir : relier non inverseur et sommateur",
          "stepBadge": "Retenir : relier non inverseur et sommateur",
          "paragraphText": "Le non inverseur garde le signe ; le sommateur additionne puis inverse.\nAvant de continuer, vérifie que tu sais relier chaque élément à ce qui lui correspond, de tête.",
          "exercise": {
            "id": "premiere_c_physique_l12_amplificateur_operationnel_p05_relier",
            "type": "match",
            "prompt": "Montages non inverseur et sommateur inverseur (exemples : $R_2 = 2R_1$ ; sommateur à trois résistances égales avec $U_1 = 4$ V et $U_2 = 6$ V) : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "Gain du non inverseur",
                "right": "$1 + \\frac{R_2}{R_1}$"
              },
              {
                "left": "Gain du non inverseur pour $R_2 = 2R_1$",
                "right": "3"
              },
              {
                "left": "Sommateur à résistances égales",
                "right": "$U_s = -(U_1 + U_2)$"
              },
              {
                "left": "$U_s$ du sommateur de l'exemple",
                "right": "−10 V"
              }
            ],
            "explanation": "Non inverseur : $G = 1 + \\frac{R_2}{R_1}$, toujours supérieur à 1, et $U_s$ garde le signe de $U_e$. Avec $R_2 = 2R_1$ : $G = 3$. Sommateur : $U_s = -R_3 (\\frac{U_1}{R_1} + \\frac{U_2}{R_2})$ ; avec trois résistances égales, $U_s = -(4 + 6) = -10$ V."
          }
        }
      ],
      "exercises": [
        {
          "id": "premiere_c_physique_l12_amplificateur_operationnel_p05_q1",
          "type": "mcq",
          "prompt": "Le gain en tension du montage amplificateur non inverseur vaut :",
          "options": [
            "$G = \\frac{R_2}{R_1}$",
            "$G = 1 + \\frac{R_2}{R_1}$",
            "$G = 1 - \\frac{R_2}{R_1}$",
            "$G = \\frac{R_1}{R_2}$"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Pour le non inverseur, G = 1 + R2/R1 ; la forme R2/R1 seule est celle du gain de l'inverseur."
        },
        {
          "id": "premiere_c_physique_l12_amplificateur_operationnel_p05_q2",
          "type": "mcq",
          "prompt": "Pour $R_2 = 2 R_1$, le gain du montage non inverseur vaut :",
          "options": [
            "$2$",
            "$1$",
            "$3$",
            "$-3$"
          ],
          "correctAnswerIndex": 2,
          "explanation": "G = 1 + R2/R1 = 1 + 2 = 3."
        },
        {
          "id": "premiere_c_physique_l12_amplificateur_operationnel_p05_q3",
          "type": "mcq",
          "prompt": "Un montage amplificateur non inverseur se reconnaît parce que :",
          "options": [
            "Sa sortie est toujours négative",
            "Son gain vaut exactement $1$",
            "Il fonctionne en régime saturé",
            "Sa tension de sortie a le même signe que la tension d'entrée"
          ],
          "correctAnswerIndex": 3,
          "explanation": "Un non inverseur ne change pas le signe : Us = ((R1 + R2)/R1) × Ue a le même signe que Ue."
        },
        {
          "id": "premiere_c_physique_l12_amplificateur_operationnel_p05_q4",
          "type": "mcq",
          "prompt": "Le montage sommateur inverseur délivre une tension de sortie égale à :",
          "options": [
            "L'opposée de la somme pondérée des tensions d'entrée",
            "La somme simple des tensions d'entrée",
            "La différence des tensions d'entrée",
            "La moyenne des résistances"
          ],
          "correctAnswerIndex": 0,
          "explanation": "La loi des nœuds en E- (i3 = i1 + i2) donne Us = −R3 × (U1/R1 + U2/R2) : une somme pondérée, changée de signe."
        },
        {
          "id": "premiere_c_physique_l12_amplificateur_operationnel_p05_q5",
          "type": "mcq",
          "prompt": "Un montage sommateur inverseur a trois résistances égales (R = 250 Ω) et reçoit U1 = 4 V et U2 = 6 V. Sa tension de sortie vaut :",
          "options": [
            "$10$ V",
            "$-10$ V",
            "$-2$ V",
            "$2$ V"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Avec des résistances égales, Us = −(U1 + U2) = −(4 + 6) = −10 V."
        },
        {
          "id": "premiere_c_physique_l12_amplificateur_operationnel_p05_q6",
          "type": "mcq",
          "prompt": "Le montage dont la sortie vaut $U_s = \\frac{R_1 + R_2}{R_1} \\times U_e$ est :",
          "options": [
            "Le montage inverseur",
            "Le montage suiveur",
            "Le montage amplificateur non inverseur",
            "Le montage comparateur"
          ],
          "correctAnswerIndex": 2,
          "explanation": "(R1 + R2)/R1 = 1 + R2/R1 : c'est le gain du non inverseur, et la sortie garde le signe de l'entrée."
        },
        {
          "id": "premiere_c_physique_l12_amplificateur_operationnel_p05_relier",
          "type": "match",
          "prompt": "Montages non inverseur et sommateur inverseur (exemples : $R_2 = 2R_1$ ; sommateur à trois résistances égales avec $U_1 = 4$ V et $U_2 = 6$ V) : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "Gain du non inverseur",
              "right": "$1 + \\frac{R_2}{R_1}$"
            },
            {
              "left": "Gain du non inverseur pour $R_2 = 2R_1$",
              "right": "3"
            },
            {
              "left": "Sommateur à résistances égales",
              "right": "$U_s = -(U_1 + U_2)$"
            },
            {
              "left": "$U_s$ du sommateur de l'exemple",
              "right": "−10 V"
            }
          ],
          "explanation": "Non inverseur : $G = 1 + \\frac{R_2}{R_1}$, toujours supérieur à 1, et $U_s$ garde le signe de $U_e$. Avec $R_2 = 2R_1$ : $G = 3$. Sommateur : $U_s = -R_3 (\\frac{U_1}{R_1} + \\frac{U_2}{R_2})$ ; avec trois résistances égales, $U_s = -(4 + 6) = -10$ V."
        }
      ]
    },
    {
      "id": "premiere_c_physique_l12_amplificateur_operationnel_p06",
      "order": 6,
      "title": "L'AO en régime saturé et le montage comparateur",
      "summary": "En saturation, la sortie ne prend que deux états ±Vsat et Ud est non nulle : le montage comparateur bascule selon le signe de U2 − U1.",
      "conceptExplanation": "En régime saturé, quelle que soit la tension d'entrée, la tension de sortie ne peut posséder que deux états électriques : $U_s = +V_{sat}$ ou $U_s = -V_{sat}$.\nLa tension différentielle y est non nulle : $U_d \\neq 0$, donc $U_+ \\neq U_-$ ; c'est l'opposé du régime linéaire, où $U_d = 0$.\nLe montage comparateur utilise ce régime : $U_1$ est la tension de référence et $U_2$ la tension à comparer ; la loi des mailles donne $U_d = U_2 - U_1$.\nSi $U_1 > U_2$, alors $U_d < 0$ et $U_s = -V_{sat}$ ; si $U_1 < U_2$, alors $U_d > 0$ et $U_s = +V_{sat}$.",
      "keyRule": "En saturé : signe de $U_d$ = signe de la sortie ; $U_d > 0$ donne $+V_{sat}$, $U_d < 0$ donne $-V_{sat}$, sans valeur intermédiaire.",
      "formulas": [
        {
          "name": "Montage comparateur",
          "formula": "U_d = U_2 - U_1",
          "note": "Ud > 0 donne Us = +Vsat ; Ud < 0 donne Us = -Vsat."
        }
      ],
      "workedExample": {
        "title": "Comparer deux tensions",
        "statement": "Un montage comparateur reçoit la tension de référence $U_1 = 3$ V et la tension à comparer $U_2 = 5$ V. Détermine la tension différentielle et l'état de la sortie.",
        "methodSteps": [
          "Tension différentielle : $U_d = U_2 - U_1 = 5 - 3 = 2$ V.",
          "Comme $U_d > 0$, le montage est en régime saturé du côté positif.",
          "La sortie vaut donc $U_s = +V_{sat}$."
        ],
        "conclusion": "Ud = U2 − U1 = 5 − 3 = 2 V > 0 : la sortie est saturée positivement, Us = +Vsat."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "propriete",
          "stepTitle": "En saturé, deux états de sortie seulement",
          "stepTheme": "En saturé, deux états de sortie seulement",
          "stepBadge": "En saturé, deux états de sortie seulement",
          "paragraphText": "En régime saturé, quelle que soit la tension d'entrée, la tension de sortie ne peut posséder que deux états électriques.\n$U_s = +V_{sat}$ ou $U_s = -V_{sat}$ : il n'y a aucune valeur intermédiaire possible, contrairement au régime linéaire.",
          "exercise": {
            "id": "premiere_c_physique_l12_amplificateur_operationnel_p06_q1",
            "type": "mcq",
            "prompt": "En régime saturé, la tension de sortie d'un AO peut valoir :",
            "options": [
              "N'importe quelle valeur entre $-V_{sat}$ et $+V_{sat}$",
              "Uniquement $+V_{sat}$ ou $-V_{sat}$",
              "Uniquement $0$ V",
              "$G \\times U_d$"
            ],
            "correctAnswerIndex": 1,
            "explanation": "En régime saturé, la sortie ne prend que deux valeurs, +Vsat ou −Vsat ; Us = G × Ud est la loi du régime linéaire."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "propriete",
          "stepTitle": "En saturé, la tension différentielle est non nulle",
          "stepTheme": "En saturé, la tension différentielle est non nulle",
          "stepBadge": "En saturé, la tension différentielle est non nulle",
          "paragraphText": "Deuxième propriété du régime saturé : la tension différentielle est non nulle, $U_d \\neq 0$, ce qui signifie $U_+ \\neq U_-$.\nC'est le critère pratique pour distinguer les régimes : $U_d = 0$ en linéaire, $U_d \\neq 0$ en saturé.",
          "exercise": {
            "id": "premiere_c_physique_l12_amplificateur_operationnel_p06_q2",
            "type": "mcq",
            "prompt": "En régime saturé, la tension différentielle vérifie :",
            "options": [
              "$U_d = 0$",
              "$U_d = U_s$",
              "$U_d \\neq 0$, donc $U_+ \\neq U_-$",
              "$U_d = V_{cc}$"
            ],
            "correctAnswerIndex": 2,
            "explanation": "En régime saturé, Ud ≠ 0, à l'opposé du régime linéaire où Ud = 0."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "definition",
          "stepTitle": "Le comparateur : une référence et une tension à comparer",
          "stepTheme": "Le comparateur : une référence et une tension à comparer",
          "stepBadge": "Le comparateur : une référence et une tension à comparer",
          "paragraphText": "• Montage comparateur : montage en régime saturé où $U_1$ est la tension de référence et $U_2$ la tension à comparer à $U_1$.\nLa loi des mailles donne $U_d = U_2 - U_1$ : c'est le signe de cette différence qui décide de l'état de la sortie.",
          "exercise": {
            "id": "premiere_c_physique_l12_amplificateur_operationnel_p06_q3",
            "type": "mcq",
            "prompt": "Dans un montage comparateur, U1 est la tension de référence et U2 la tension à comparer ; la loi des mailles s'écrit U2 − U1 − Ud = 0. La tension différentielle Ud s'exprime par :",
            "options": [
              "$U_d = U_1 - U_2$",
              "$U_d = U_1 + U_2$",
              "$U_d = 0$ dans tous les cas",
              "$U_d = U_2 - U_1$"
            ],
            "correctAnswerIndex": 3,
            "explanation": "La maille U2 − U1 − Ud = 0 donne Ud = U2 − U1."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "propriete",
          "stepTitle": "Si U2 dépasse U1, la sortie passe à +Vsat",
          "stepTheme": "Si U2 dépasse U1, la sortie passe à +Vsat",
          "stepBadge": "Si U2 dépasse U1, la sortie passe à +Vsat",
          "paragraphText": "Avec $U_d = U_2 - U_1$ : si $U_1 < U_2$, alors $U_d > 0$ et la sortie bascule à $U_s = +V_{sat}$.\nLe comparateur transforme donc une comparaison de tensions en un état logique de sortie.",
          "exercise": {
            "id": "premiere_c_physique_l12_amplificateur_operationnel_p06_q4",
            "type": "mcq",
            "prompt": "Dans le montage comparateur, si $U_1 < U_2$, alors la tension de sortie vaut :",
            "options": [
              "$U_s = +V_{sat}$",
              "$U_s = -V_{sat}$",
              "$U_s = 0$ V",
              "$U_s = U_2 - U_1$"
            ],
            "correctAnswerIndex": 0,
            "explanation": "U1 < U2 donne Ud = U2 − U1 > 0, donc la sortie bascule à +Vsat."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "piege",
          "stepTitle": "Si U1 dépasse U2, la sortie passe à -Vsat",
          "stepTheme": "Si U1 dépasse U2, la sortie passe à -Vsat",
          "stepBadge": "Si U1 dépasse U2, la sortie passe à -Vsat",
          "paragraphText": "Piège : inverser la comparaison inverse la sortie. Si $U_1 > U_2$, alors $U_d = U_2 - U_1 < 0$.\nOn a alors $U_s = -V_{sat}$ : il faut donc toujours calculer le signe de $U_d$ avant de donner l'état de sortie.",
          "exercise": {
            "id": "premiere_c_physique_l12_amplificateur_operationnel_p06_q5",
            "type": "mcq",
            "prompt": "Dans le montage comparateur, si $U_1 > U_2$, alors la tension de sortie vaut :",
            "options": [
              "$U_s = +V_{sat}$",
              "$U_s = -V_{sat}$",
              "$U_s = U_1$",
              "$U_s$ est indéterminée"
            ],
            "correctAnswerIndex": 1,
            "explanation": "U1 > U2 donne Ud = U2 − U1 < 0, donc la sortie bascule à −Vsat."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "exemple",
          "stepTitle": "Amplifier en linéaire, comparer en saturé",
          "stepTheme": "Amplifier en linéaire, comparer en saturé",
          "stepBadge": "Amplifier en linéaire, comparer en saturé",
          "paragraphText": "Les deux régimes se résument par leurs usages : amplificateur de tension en régime linéaire, comparateur de tension en régime saturé.\nDe nombreux appareils, comme une radio, utilisent des amplificateurs opérationnels.",
          "exercise": {
            "id": "premiere_c_physique_l12_amplificateur_operationnel_p06_q6",
            "type": "mcq",
            "prompt": "Un AO fonctionne comme amplificateur de tension dans un régime et comme comparateur de tension dans l'autre. Il fonctionne comme comparateur de tension :",
            "options": [
              "En régime linéaire",
              "Uniquement avec un gain de $1$",
              "En régime saturé",
              "Sans alimentation"
            ],
            "correctAnswerIndex": 2,
            "explanation": "Comparer, c'est donner une sortie à deux états (±Vsat) : c'est le régime saturé. L'amplification se fait en régime linéaire."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier le comparateur",
          "stepTheme": "Retenir : relier le comparateur",
          "stepBadge": "Retenir : relier le comparateur",
          "paragraphText": "En saturé, le signe de $U_d$ décide de la sortie.\nAvant de continuer, vérifie que tu sais relier chaque élément à ce qui lui correspond, de tête.",
          "exercise": {
            "id": "premiere_c_physique_l12_amplificateur_operationnel_p06_relier",
            "type": "match",
            "prompt": "L'AO en régime saturé et le comparateur ($U_1$ : référence, $U_2$ : tension à comparer, $U_d = U_2 - U_1$) : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "$U_2 > U_1$",
                "right": "$U_s = +V_{sat}$"
              },
              {
                "left": "$U_1 > U_2$",
                "right": "$U_s = -V_{sat}$"
              },
              {
                "left": "$U_d$ en régime saturé",
                "right": "Non nulle"
              },
              {
                "left": "Usage du régime saturé",
                "right": "Comparer des tensions"
              }
            ],
            "explanation": "En régime saturé, la sortie n'a que deux états, $+V_{sat}$ ou $-V_{sat}$, et $U_d \\neq 0$. Dans le comparateur, $U_d = U_2 - U_1$ : si $U_2 > U_1$, $U_d > 0$ et $U_s = +V_{sat}$ ; si $U_1 > U_2$, $U_s = -V_{sat}$. On amplifie en linéaire, on compare en saturé."
          }
        }
      ],
      "exercises": [
        {
          "id": "premiere_c_physique_l12_amplificateur_operationnel_p06_q1",
          "type": "mcq",
          "prompt": "En régime saturé, la tension de sortie d'un AO peut valoir :",
          "options": [
            "N'importe quelle valeur entre $-V_{sat}$ et $+V_{sat}$",
            "Uniquement $+V_{sat}$ ou $-V_{sat}$",
            "Uniquement $0$ V",
            "$G \\times U_d$"
          ],
          "correctAnswerIndex": 1,
          "explanation": "En régime saturé, la sortie ne prend que deux valeurs, +Vsat ou −Vsat ; Us = G × Ud est la loi du régime linéaire."
        },
        {
          "id": "premiere_c_physique_l12_amplificateur_operationnel_p06_q2",
          "type": "mcq",
          "prompt": "En régime saturé, la tension différentielle vérifie :",
          "options": [
            "$U_d = 0$",
            "$U_d = U_s$",
            "$U_d \\neq 0$, donc $U_+ \\neq U_-$",
            "$U_d = V_{cc}$"
          ],
          "correctAnswerIndex": 2,
          "explanation": "En régime saturé, Ud ≠ 0, à l'opposé du régime linéaire où Ud = 0."
        },
        {
          "id": "premiere_c_physique_l12_amplificateur_operationnel_p06_q3",
          "type": "mcq",
          "prompt": "Dans un montage comparateur, U1 est la tension de référence et U2 la tension à comparer ; la loi des mailles s'écrit U2 − U1 − Ud = 0. La tension différentielle Ud s'exprime par :",
          "options": [
            "$U_d = U_1 - U_2$",
            "$U_d = U_1 + U_2$",
            "$U_d = 0$ dans tous les cas",
            "$U_d = U_2 - U_1$"
          ],
          "correctAnswerIndex": 3,
          "explanation": "La maille U2 − U1 − Ud = 0 donne Ud = U2 − U1."
        },
        {
          "id": "premiere_c_physique_l12_amplificateur_operationnel_p06_q4",
          "type": "mcq",
          "prompt": "Dans le montage comparateur, si $U_1 < U_2$, alors la tension de sortie vaut :",
          "options": [
            "$U_s = +V_{sat}$",
            "$U_s = -V_{sat}$",
            "$U_s = 0$ V",
            "$U_s = U_2 - U_1$"
          ],
          "correctAnswerIndex": 0,
          "explanation": "U1 < U2 donne Ud = U2 − U1 > 0, donc la sortie bascule à +Vsat."
        },
        {
          "id": "premiere_c_physique_l12_amplificateur_operationnel_p06_q5",
          "type": "mcq",
          "prompt": "Dans le montage comparateur, si $U_1 > U_2$, alors la tension de sortie vaut :",
          "options": [
            "$U_s = +V_{sat}$",
            "$U_s = -V_{sat}$",
            "$U_s = U_1$",
            "$U_s$ est indéterminée"
          ],
          "correctAnswerIndex": 1,
          "explanation": "U1 > U2 donne Ud = U2 − U1 < 0, donc la sortie bascule à −Vsat."
        },
        {
          "id": "premiere_c_physique_l12_amplificateur_operationnel_p06_q6",
          "type": "mcq",
          "prompt": "Un AO fonctionne comme amplificateur de tension dans un régime et comme comparateur de tension dans l'autre. Il fonctionne comme comparateur de tension :",
          "options": [
            "En régime linéaire",
            "Uniquement avec un gain de $1$",
            "En régime saturé",
            "Sans alimentation"
          ],
          "correctAnswerIndex": 2,
          "explanation": "Comparer, c'est donner une sortie à deux états (±Vsat) : c'est le régime saturé. L'amplification se fait en régime linéaire."
        },
        {
          "id": "premiere_c_physique_l12_amplificateur_operationnel_p06_relier",
          "type": "match",
          "prompt": "L'AO en régime saturé et le comparateur ($U_1$ : référence, $U_2$ : tension à comparer, $U_d = U_2 - U_1$) : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "$U_2 > U_1$",
              "right": "$U_s = +V_{sat}$"
            },
            {
              "left": "$U_1 > U_2$",
              "right": "$U_s = -V_{sat}$"
            },
            {
              "left": "$U_d$ en régime saturé",
              "right": "Non nulle"
            },
            {
              "left": "Usage du régime saturé",
              "right": "Comparer des tensions"
            }
          ],
          "explanation": "En régime saturé, la sortie n'a que deux états, $+V_{sat}$ ou $-V_{sat}$, et $U_d \\neq 0$. Dans le comparateur, $U_d = U_2 - U_1$ : si $U_2 > U_1$, $U_d > 0$ et $U_s = +V_{sat}$ ; si $U_1 > U_2$, $U_s = -V_{sat}$. On amplifie en linéaire, on compare en saturé."
        }
      ]
    }
  ]
};
