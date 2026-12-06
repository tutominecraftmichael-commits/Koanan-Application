import type { CurriculumChapter } from '../../../lib/curriculum/types';

// Leçon reprise de ecole-ci.org — « Leçon 5 : Le maintien de la constance du milieu intérieur » (format v2 : mini-leçons de 5 à 8 étapes).
// Source : https://lyc.ecole-ci.org/course/view.php?id=2887
export const SVT_TLE_D_L05_CONSTANCE_MILIEU_INTERIEUR: CurriculumChapter = {
  "id": "terminale_d_svt_l05_constance_milieu_interieur",
  "subjectId": "svt",
  "gradeLevel": "terminale_d",
  "alsoForGrades": [],
  "order": 5,
  "title": "Leçon 5 : Le maintien de la constance du milieu intérieur",
  "summary": "Le rein, grâce à ses néphrons, filtre le plasma, réabsorbe, sécrète et excrète, et régule l’eau par l’ADH, le sodium par l’aldostérone et le pH, maintenant ainsi l’homéostasie du milieu intérieur.",
  "contentVersion": 2,
  "source": "https://lyc.ecole-ci.org/course/view.php?id=2887",
  "points": [
    {
      "id": "terminale_d_svt_l05_constance_milieu_interieur_p01",
      "order": 1,
      "title": "La structure du rein et le néphron",
      "summary": "Décrire la coupe du rein et les deux parties du néphron, unité structurale et fonctionnelle.",
      "conceptExplanation": "La structure du rein montre une capsule fibreuse, un cortex, des pyramides de Malpighi, un bassinet et un uretère.\nLa coupe longitudinale distingue une partie centrale ou zone médullaire occupée par le bassinet, qui collecte l’urine définitive, et une partie périphérique ou zone corticale ou cortex.\nChaque néphron est constitué de deux parties : le corpuscule de Malpighi, qui comprend la capsule de Bowman et le glomérule, et les tubes urinaires, qui comprennent le tube proximal, le tube distal, l’anse de Henlé et le tube collecteur de Bellini.\nLe rein recueille l’urine dans le bassinet et l’évacue vers la vessie en passant par l’uretère.\nLe néphron est l’unité structurale et fonctionnelle du rein.",
      "keyRule": "Néphron égale corpuscule de Malpighi plus tubes urinaires : c’est l’unité structurale et fonctionnelle du rein.",
      "formulas": [],
      "workedExample": {
        "title": "Compléter le tableau des constituants du néphron",
        "statement": "Complète le tableau de l’activité : donne les constituants du corpuscule de Malpighi, des tubes urinaires et du néphron entier.",
        "methodSteps": [
          "Le corpuscule de Malpighi comprend la capsule de Bowman et le glomérule.",
          "Les tubes urinaires comprennent le tube proximal, le tube distal, l’anse de Henlé et le tube collecteur de Bellini.",
          "Le néphron réunit donc le corpuscule de Malpighi et les tubes urinaires."
        ],
        "conclusion": "Corpuscule de Malpighi : capsule de Bowman et glomérule ; tubes urinaires : tube contourné proximal, anse de Henlé, tube contourné distal et tube collecteur ; le néphron entier réunit le corpuscule et les tubes."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "definition",
          "stepTitle": "Les parties visibles du rein",
          "stepTheme": "Les parties visibles du rein",
          "stepBadge": "Les parties visibles du rein",
          "paragraphText": "Une coupe de rein montre plusieurs éléments.\n• Une capsule fibreuse, un cortex et des pyramides de Malpighi.\n• Un bassinet et un uretère pour la collecte et l’évacuation de l’urine.",
          "exercise": {
            "id": "terminale_d_svt_l05_constance_milieu_interieur_p01_q1",
            "type": "mcq",
            "prompt": "L’urine formée est collectée dans le rein au niveau du :",
            "options": [
              "Cortex",
              "Bassinet",
              "Glomérule",
              "Tube proximal"
            ],
            "correctAnswerIndex": 1,
            "explanation": "La partie centrale est occupée par le bassinet, qui collecte l’urine définitive."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "definition",
          "stepTitle": "Le corpuscule de Malpighi",
          "stepTheme": "Le corpuscule de Malpighi",
          "stepBadge": "Le corpuscule de Malpighi",
          "paragraphText": "• Corpuscule de Malpighi : première partie du néphron.\nIl comprend la capsule de Bowman et le glomérule qu’elle entoure.",
          "exercise": {
            "id": "terminale_d_svt_l05_constance_milieu_interieur_p01_q2",
            "type": "mcq",
            "prompt": "Le corpuscule de Malpighi comprend :",
            "options": [
              "Le tube proximal et le tube distal",
              "La capsule de Bowman et le glomérule",
              "L’anse de Henlé et le tube collecteur",
              "Le bassinet et l’uretère"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Le corpuscule de Malpighi réunit la capsule de Bowman et le glomérule qu’elle entoure."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "propriete",
          "stepTitle": "Les tubes urinaires",
          "stepTheme": "Les tubes urinaires",
          "stepBadge": "Les tubes urinaires",
          "paragraphText": "Les tubes urinaires constituent la seconde partie du néphron.\nIls comprennent le tube proximal, le tube distal, l’anse de Henlé et le tube collecteur de Bellini.",
          "exercise": {
            "id": "terminale_d_svt_l05_constance_milieu_interieur_p01_q3",
            "type": "mcq",
            "prompt": "Parmi les éléments suivants, lequel appartient aux tubes urinaires ?",
            "options": [
              "La capsule de Bowman",
              "Le glomérule",
              "L’anse de Henlé",
              "Le bassinet"
            ],
            "correctAnswerIndex": 2,
            "explanation": "L’anse de Henlé fait partie des tubes urinaires, avec les tubes proximal et distal et le tube collecteur de Bellini."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "definition",
          "stepTitle": "Le néphron, unité du rein",
          "stepTheme": "Le néphron, unité du rein",
          "stepBadge": "Le néphron, unité du rein",
          "paragraphText": "• Néphron : unité structurale et fonctionnelle du rein.\nLe rein est constitué de plusieurs néphrons qui collectent l’urine dans le tube collecteur.",
          "exercise": {
            "id": "terminale_d_svt_l05_constance_milieu_interieur_p01_q4",
            "type": "mcq",
            "prompt": "L’unité structurale et fonctionnelle du rein est :",
            "options": [
              "Le glomérule seul",
              "Le néphron",
              "La pyramide de Malpighi",
              "L’uretère"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Phrase de conclusion de l’analyse de la structure."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "piege",
          "stepTitle": "Le trajet de l’urine après le néphron",
          "stepTheme": "Le trajet de l’urine après le néphron",
          "stepBadge": "Le trajet de l’urine après le néphron",
          "paragraphText": "Piège : faire passer l’urine du néphron directement à l’extérieur.\nLa leçon précise que le rein recueille l’urine dans le bassinet et l’évacue dans la vessie en passant par l’uretère.",
          "exercise": {
            "id": "terminale_d_svt_l05_constance_milieu_interieur_p01_q5",
            "type": "mcq",
            "prompt": "Après sa formation, l’urine est évacuée vers la vessie en passant par :",
            "options": [
              "Le cortex",
              "Le glomérule",
              "L’uretère, après collecte dans le bassinet",
              "L’anse de Henlé"
            ],
            "correctAnswerIndex": 2,
            "explanation": "Trajet de l’urine décrit dans l’analyse de la structure du rein."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "exemple",
          "stepTitle": "Cortex et zone médullaire",
          "stepTheme": "Cortex et zone médullaire",
          "stepBadge": "Cortex et zone médullaire",
          "paragraphText": "La coupe longitudinale distingue une partie périphérique, la zone corticale ou cortex.\nElle distingue aussi une partie centrale ou zone médullaire, occupée par le bassinet qui collecte l’urine.",
          "exercise": {
            "id": "terminale_d_svt_l05_constance_milieu_interieur_p01_q6",
            "type": "mcq",
            "prompt": "La partie centrale du rein, occupée par le bassinet, est appelée :",
            "options": [
              "Zone corticale",
              "Zone médullaire ou médulla",
              "Capsule fibreuse",
              "Corpuscule"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Vocabulaire de l’analyse de la coupe longitudinale du rein."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier la structure du rein",
          "stepTheme": "Retenir : relier la structure du rein",
          "stepBadge": "Retenir : relier la structure du rein",
          "paragraphText": "Le rein est fait de nombreuses unités identiques.\nAvant de continuer, vérifie que tu sais relier chaque mot à ce qui lui correspond, de tête.",
          "exercise": {
            "id": "terminale_d_svt_l05_constance_milieu_interieur_p01_relier",
            "type": "match",
            "prompt": "Structure du rein : relie chaque mot à ce qui lui correspond.",
            "pairs": [
              {
                "left": "Néphron",
                "right": "Unité structurale et fonctionnelle du rein"
              },
              {
                "left": "Corpuscule de Malpighi",
                "right": "Capsule de Bowman et glomérule"
              },
              {
                "left": "Tubes urinaires",
                "right": "Tube proximal, anse de Henlé, tube distal"
              },
              {
                "left": "Cortex",
                "right": "Zone périphérique du rein"
              }
            ],
            "explanation": "Le néphron est l'unité structurale et fonctionnelle du rein. Il comprend le corpuscule de Malpighi (capsule de Bowman et glomérule) puis les tubes urinaires (tube proximal, anse de Henlé, tube distal). La coupe du rein montre un cortex périphérique et une zone médullaire centrale."
          }
        }
      ],
      "exercises": [
        {
          "id": "terminale_d_svt_l05_constance_milieu_interieur_p01_q1",
          "type": "mcq",
          "prompt": "L’urine formée est collectée dans le rein au niveau du :",
          "options": [
            "Cortex",
            "Bassinet",
            "Glomérule",
            "Tube proximal"
          ],
          "correctAnswerIndex": 1,
          "explanation": "La partie centrale est occupée par le bassinet, qui collecte l’urine définitive."
        },
        {
          "id": "terminale_d_svt_l05_constance_milieu_interieur_p01_q2",
          "type": "mcq",
          "prompt": "Le corpuscule de Malpighi comprend :",
          "options": [
            "Le tube proximal et le tube distal",
            "La capsule de Bowman et le glomérule",
            "L’anse de Henlé et le tube collecteur",
            "Le bassinet et l’uretère"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Le corpuscule de Malpighi réunit la capsule de Bowman et le glomérule qu’elle entoure."
        },
        {
          "id": "terminale_d_svt_l05_constance_milieu_interieur_p01_q3",
          "type": "mcq",
          "prompt": "Parmi les éléments suivants, lequel appartient aux tubes urinaires ?",
          "options": [
            "La capsule de Bowman",
            "Le glomérule",
            "L’anse de Henlé",
            "Le bassinet"
          ],
          "correctAnswerIndex": 2,
          "explanation": "L’anse de Henlé fait partie des tubes urinaires, avec les tubes proximal et distal et le tube collecteur de Bellini."
        },
        {
          "id": "terminale_d_svt_l05_constance_milieu_interieur_p01_q4",
          "type": "mcq",
          "prompt": "L’unité structurale et fonctionnelle du rein est :",
          "options": [
            "Le glomérule seul",
            "Le néphron",
            "La pyramide de Malpighi",
            "L’uretère"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Phrase de conclusion de l’analyse de la structure."
        },
        {
          "id": "terminale_d_svt_l05_constance_milieu_interieur_p01_q5",
          "type": "mcq",
          "prompt": "Après sa formation, l’urine est évacuée vers la vessie en passant par :",
          "options": [
            "Le cortex",
            "Le glomérule",
            "L’uretère, après collecte dans le bassinet",
            "L’anse de Henlé"
          ],
          "correctAnswerIndex": 2,
          "explanation": "Trajet de l’urine décrit dans l’analyse de la structure du rein."
        },
        {
          "id": "terminale_d_svt_l05_constance_milieu_interieur_p01_q6",
          "type": "mcq",
          "prompt": "La partie centrale du rein, occupée par le bassinet, est appelée :",
          "options": [
            "Zone corticale",
            "Zone médullaire ou médulla",
            "Capsule fibreuse",
            "Corpuscule"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Vocabulaire de l’analyse de la coupe longitudinale du rein."
        },
        {
          "id": "terminale_d_svt_l05_constance_milieu_interieur_p01_relier",
          "type": "match",
          "prompt": "Structure du rein : relie chaque mot à ce qui lui correspond.",
          "pairs": [
            {
              "left": "Néphron",
              "right": "Unité structurale et fonctionnelle du rein"
            },
            {
              "left": "Corpuscule de Malpighi",
              "right": "Capsule de Bowman et glomérule"
            },
            {
              "left": "Tubes urinaires",
              "right": "Tube proximal, anse de Henlé, tube distal"
            },
            {
              "left": "Cortex",
              "right": "Zone périphérique du rein"
            }
          ],
          "explanation": "Le néphron est l'unité structurale et fonctionnelle du rein. Il comprend le corpuscule de Malpighi (capsule de Bowman et glomérule) puis les tubes urinaires (tube proximal, anse de Henlé, tube distal). La coupe du rein montre un cortex périphérique et une zone médullaire centrale."
        }
      ]
    },
    {
      "id": "terminale_d_svt_l05_constance_milieu_interieur_p02",
      "order": 2,
      "title": "La filtration glomérulaire et l’urine primitive",
      "summary": "Comparer plasma, urine primitive et urine définitive pour montrer le rein comme filtre sélectif.",
      "conceptExplanation": "La comparaison des constituants du plasma et de l’urine définitive montre que les protéines, les lipides et le glucose sont présents dans le plasma mais absents dans l’urine définitive normale : ce sont des substances spécifiques au plasma.\nCes substances organiques de poids élevé sont bloquées pendant la filtration : le rein est donc un filtre sélectif.\nLa filtration du plasma se fait au niveau du glomérule du néphron : c’est la filtration glomérulaire.\nLe filtrat obtenu à la suite de la filtration glomérulaire est appelé filtrat glomérulaire ou urine primitive.\nCertaines substances comme le glucose possèdent un seuil au-delà duquel elles sont éliminées dans l’urine définitive : on parle de substances à seuil.",
      "keyRule": "Glomérule égale filtre sélectif : le filtrat obtenu est l’urine primitive, sans les grosses molécules du plasma.",
      "formulas": [],
      "workedExample": {
        "title": "Interpréter l’absence de protéines et de glucose dans l’urine définitive",
        "statement": "Le plasma contient des protéines, des lipides et du glucose, absents de l’urine définitive. Interprète cette absence à partir du fonctionnement du néphron.",
        "methodSteps": [
          "Ces substances organiques ont un poids élevé.",
          "Le rein les bloque pendant la filtration glomérulaire, au niveau du glomérule.",
          "Le rein joue donc le rôle de filtre sélectif et le liquide filtré forme l’urine primitive."
        ],
        "conclusion": "Les grosses molécules (protéines, lipides) ne traversent pas le filtre du glomérule ; le glucose filtré est entièrement réabsorbé par les tubules : ces substances manquent donc dans l’urine définitive."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "definition",
          "stepTitle": "L’urine primitive",
          "stepTheme": "L’urine primitive",
          "stepBadge": "L’urine primitive",
          "paragraphText": "• Urine primitive (ou filtrat glomérulaire) : filtrat obtenu à la suite de la filtration glomérulaire du plasma.\nElle se forme au niveau du glomérule du néphron, dans le corpuscule de Malpighi.",
          "exercise": {
            "id": "terminale_d_svt_l05_constance_milieu_interieur_p02_q1",
            "type": "mcq",
            "prompt": "L’urine primitive est le produit de :",
            "options": [
              "La sécrétion tubulaire",
              "La filtration glomérulaire du plasma",
              "L’excrétion dans la vessie",
              "La réabsorption du glucose"
            ],
            "correctAnswerIndex": 1,
            "explanation": "L’urine primitive est le filtrat obtenu par filtration glomérulaire du plasma."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "propriete",
          "stepTitle": "Le rein, filtre sélectif",
          "stepTheme": "Le rein, filtre sélectif",
          "stepBadge": "Le rein, filtre sélectif",
          "paragraphText": "Les substances organiques de poids élevé, protéines, lipides et glucose, sont absentes de l’urine définitive car le rein les bloque pendant la filtration.\nLe rein est donc un filtre sélectif.",
          "exercise": {
            "id": "terminale_d_svt_l05_constance_milieu_interieur_p02_q2",
            "type": "mcq",
            "prompt": "Le rein est dit filtre sélectif parce qu’il :",
            "options": [
              "Laisse passer toutes les substances du plasma",
              "Bloque pendant la filtration les substances de poids élevé comme les protéines",
              "Fabrique les protéines du plasma",
              "Supprime l’eau de l’urine"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Interprétation de la comparaison plasma et urine définitive."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "definition",
          "stepTitle": "Les substances spécifiques au plasma",
          "stepTheme": "Les substances spécifiques au plasma",
          "stepBadge": "Les substances spécifiques au plasma",
          "paragraphText": "Certaines substances sont présentes dans le plasma mais absentes dans l’urine définitive.\nLa leçon cite les protéines, les lipides et le glucose : ce sont des substances spécifiques au plasma.",
          "exercise": {
            "id": "terminale_d_svt_l05_constance_milieu_interieur_p02_q3",
            "type": "mcq",
            "prompt": "Parmi les substances suivantes, laquelle est citée comme spécifique au plasma ?",
            "options": [
              "L’acide hippurique",
              "L’ammoniaque",
              "Le glucose",
              "L’urée définitive seulement"
            ],
            "correctAnswerIndex": 2,
            "explanation": "Analyse des résultats : protéines, lipides et glucose sont présents dans le plasma et absents de l’urine définitive."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "definition",
          "stepTitle": "Les substances à seuil",
          "stepTheme": "Les substances à seuil",
          "stepBadge": "Les substances à seuil",
          "paragraphText": "• Substance à seuil : substance comme le glucose, qui possède un seuil au-delà duquel elle est éliminée ou excrétée dans l’urine définitive.\nEn dessous de ce seuil, elle ne se retrouve pas dans l’urine définitive normale.",
          "exercise": {
            "id": "terminale_d_svt_l05_constance_milieu_interieur_p02_q4",
            "type": "mcq",
            "prompt": "Une substance à seuil, comme le glucose, est éliminée dans l’urine :",
            "options": [
              "Toujours, quelle que soit sa concentration",
              "Au-delà d’un certain seuil de concentration",
              "Uniquement après sécrétion",
              "Jamais, même en excès"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Le glucose n’apparaît dans l’urine qu’au-delà d’un seuil de concentration sanguine."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "piege",
          "stepTitle": "Le lieu de la filtration n’est pas le tubule",
          "stepTheme": "Le lieu de la filtration n’est pas le tubule",
          "stepBadge": "Le lieu de la filtration n’est pas le tubule",
          "paragraphText": "Piège : placer la filtration au niveau des tubes urinaires.\nLa leçon situe la filtration au niveau du glomérule du néphron ; les tubules sont le lieu de la sécrétion, de l’excrétion et de la réabsorption.",
          "exercise": {
            "id": "terminale_d_svt_l05_constance_milieu_interieur_p02_q5",
            "type": "mcq",
            "prompt": "La filtration glomérulaire se fait au niveau :",
            "options": [
              "Du tube collecteur",
              "De l’anse de Henlé",
              "Du glomérule du néphron",
              "Du bassinet"
            ],
            "correctAnswerIndex": 2,
            "explanation": "La filtration se fait au niveau du glomérule du néphron."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "exemple",
          "stepTitle": "Des substances plus abondantes dans l’urine",
          "stepTheme": "Des substances plus abondantes dans l’urine",
          "stepBadge": "Des substances plus abondantes dans l’urine",
          "paragraphText": "Certaines substances sont présentes dans le plasma et dans l’urine définitive, mais plus abondantes dans l’urine définitive.\nLa leçon cite l’eau et des substances minérales, ainsi que la créatinine et l’acide urique.",
          "exercise": {
            "id": "terminale_d_svt_l05_constance_milieu_interieur_p02_q6",
            "type": "mcq",
            "prompt": "D’après l’analyse, une substance présente dans le plasma et plus abondante dans l’urine définitive est :",
            "options": [
              "Une protéine",
              "Le glucose",
              "La créatinine",
              "Un lipide"
            ],
            "correctAnswerIndex": 2,
            "explanation": "Liste des substances communes mais plus abondantes dans l’urine définitive, dans l’analyse des résultats."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier la filtration glomérulaire",
          "stepTheme": "Retenir : relier la filtration glomérulaire",
          "stepBadge": "Retenir : relier la filtration glomérulaire",
          "paragraphText": "La formation de l'urine commence par une filtration.\nAvant de continuer, vérifie que tu sais relier chaque élément à ce qui lui correspond, de tête.",
          "exercise": {
            "id": "terminale_d_svt_l05_constance_milieu_interieur_p02_relier",
            "type": "match",
            "prompt": "Filtration glomérulaire : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "Urine primitive",
                "right": "Filtrat glomérulaire du plasma"
              },
              {
                "left": "Lieu de la filtration",
                "right": "Le glomérule"
              },
              {
                "left": "Protéines",
                "right": "Absentes de l'urine définitive"
              },
              {
                "left": "Substance à seuil",
                "right": "Éliminée au-delà d'un seuil"
              }
            ],
            "explanation": "Le plasma est filtré au niveau du glomérule : le filtrat est l'urine primitive. Le rein est un filtre sélectif : les protéines et les lipides n'apparaissent pas dans l'urine définitive. Le glucose est une substance à seuil : il n'est éliminé dans l'urine qu'au-delà d'un seuil."
          }
        }
      ],
      "exercises": [
        {
          "id": "terminale_d_svt_l05_constance_milieu_interieur_p02_q1",
          "type": "mcq",
          "prompt": "L’urine primitive est le produit de :",
          "options": [
            "La sécrétion tubulaire",
            "La filtration glomérulaire du plasma",
            "L’excrétion dans la vessie",
            "La réabsorption du glucose"
          ],
          "correctAnswerIndex": 1,
          "explanation": "L’urine primitive est le filtrat obtenu par filtration glomérulaire du plasma."
        },
        {
          "id": "terminale_d_svt_l05_constance_milieu_interieur_p02_q2",
          "type": "mcq",
          "prompt": "Le rein est dit filtre sélectif parce qu’il :",
          "options": [
            "Laisse passer toutes les substances du plasma",
            "Bloque pendant la filtration les substances de poids élevé comme les protéines",
            "Fabrique les protéines du plasma",
            "Supprime l’eau de l’urine"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Interprétation de la comparaison plasma et urine définitive."
        },
        {
          "id": "terminale_d_svt_l05_constance_milieu_interieur_p02_q3",
          "type": "mcq",
          "prompt": "Parmi les substances suivantes, laquelle est citée comme spécifique au plasma ?",
          "options": [
            "L’acide hippurique",
            "L’ammoniaque",
            "Le glucose",
            "L’urée définitive seulement"
          ],
          "correctAnswerIndex": 2,
          "explanation": "Analyse des résultats : protéines, lipides et glucose sont présents dans le plasma et absents de l’urine définitive."
        },
        {
          "id": "terminale_d_svt_l05_constance_milieu_interieur_p02_q4",
          "type": "mcq",
          "prompt": "Une substance à seuil, comme le glucose, est éliminée dans l’urine :",
          "options": [
            "Toujours, quelle que soit sa concentration",
            "Au-delà d’un certain seuil de concentration",
            "Uniquement après sécrétion",
            "Jamais, même en excès"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Le glucose n’apparaît dans l’urine qu’au-delà d’un seuil de concentration sanguine."
        },
        {
          "id": "terminale_d_svt_l05_constance_milieu_interieur_p02_q5",
          "type": "mcq",
          "prompt": "La filtration glomérulaire se fait au niveau :",
          "options": [
            "Du tube collecteur",
            "De l’anse de Henlé",
            "Du glomérule du néphron",
            "Du bassinet"
          ],
          "correctAnswerIndex": 2,
          "explanation": "La filtration se fait au niveau du glomérule du néphron."
        },
        {
          "id": "terminale_d_svt_l05_constance_milieu_interieur_p02_q6",
          "type": "mcq",
          "prompt": "D’après l’analyse, une substance présente dans le plasma et plus abondante dans l’urine définitive est :",
          "options": [
            "Une protéine",
            "Le glucose",
            "La créatinine",
            "Un lipide"
          ],
          "correctAnswerIndex": 2,
          "explanation": "Liste des substances communes mais plus abondantes dans l’urine définitive, dans l’analyse des résultats."
        },
        {
          "id": "terminale_d_svt_l05_constance_milieu_interieur_p02_relier",
          "type": "match",
          "prompt": "Filtration glomérulaire : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "Urine primitive",
              "right": "Filtrat glomérulaire du plasma"
            },
            {
              "left": "Lieu de la filtration",
              "right": "Le glomérule"
            },
            {
              "left": "Protéines",
              "right": "Absentes de l'urine définitive"
            },
            {
              "left": "Substance à seuil",
              "right": "Éliminée au-delà d'un seuil"
            }
          ],
          "explanation": "Le plasma est filtré au niveau du glomérule : le filtrat est l'urine primitive. Le rein est un filtre sélectif : les protéines et les lipides n'apparaissent pas dans l'urine définitive. Le glucose est une substance à seuil : il n'est éliminé dans l'urine qu'au-delà d'un seuil."
        }
      ]
    },
    {
      "id": "terminale_d_svt_l05_constance_milieu_interieur_p03",
      "order": 3,
      "title": "Réabsorption, sécrétion et excrétion tubulaires",
      "summary": "Distinguer les trois autres fonctions du néphron et les étapes de la formation de l’urine.",
      "conceptExplanation": "La présence d’acide hippurique et d’ammoniaque dans l’urine définitive, alors qu’ils sont absents du plasma, s’explique par leur sécrétion au niveau des tubules rénaux : c’est la sécrétion tubulaire, et le rein joue un rôle sécréteur.\nL’abondance de l’eau et de substances minérales dans l’urine définitive s’explique par leur élimination ou excrétion par le rein, au niveau des tubules rénaux : c’est l’excrétion tubulaire, et le rein joue un rôle excréteur.\nEn plus, le néphron permet le retour de certaines substances dans le plasma : c’est la réabsorption, qui se fait au niveau des tubules, peut être totale ou partielle, et peut se faire activement ou passivement.\nLa formation de l’urine suit donc les étapes suivantes : la filtration glomérulaire, la réabsorption, la sécrétion tubulaire et l’excrétion.",
      "keyRule": "Sécrétion égale substances absentes du plasma retrouvées dans l’urine ; réabsorption égale retour au plasma ; excrétion égale élimination.",
      "formulas": [],
      "workedExample": {
        "title": "Relier fonctions et parties du néphron",
        "statement": "Associe chaque fonction — excrétion, filtration, réabsorption et sécrétion — à l’une de ces parties du néphron : tube contourné proximal, anse de Henlé, capsule de Bowman et tube collecteur.",
        "methodSteps": [
          "L’excrétion est associée au tube collecteur, numéro 4 du schéma.",
          "Il associe la filtration à la capsule de Bowman, numéro 3.",
          "Il associe la réabsorption au tube contourné proximal, numéro 1.",
          "Il associe la sécrétion à l’anse de Henlé, numéro 2."
        ],
        "conclusion": "Excrétion : tube collecteur ; filtration : capsule de Bowman ; réabsorption : tube contourné proximal ; sécrétion : anse de Henlé."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "definition",
          "stepTitle": "La sécrétion tubulaire",
          "stepTheme": "La sécrétion tubulaire",
          "stepBadge": "La sécrétion tubulaire",
          "paragraphText": "• Sécrétion tubulaire : production et rejet, au niveau des tubules du néphron, de substances comme l’acide hippurique et l’ammoniaque.\nCes substances, absentes du plasma, se retrouvent dans l’urine définitive.",
          "exercise": {
            "id": "terminale_d_svt_l05_constance_milieu_interieur_p03_q1",
            "type": "mcq",
            "prompt": "L’acide hippurique, absent du plasma mais présent dans l’urine définitive, y arrive par :",
            "options": [
              "La filtration glomérulaire",
              "La sécrétion au niveau des tubules rénaux",
              "La réabsorption passive",
              "Le bassinet"
            ],
            "correctAnswerIndex": 1,
            "explanation": "L’acide hippurique, absent du plasma, est fabriqué et rejeté par les tubules : c’est la sécrétion."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "definition",
          "stepTitle": "L’excrétion tubulaire",
          "stepTheme": "L’excrétion tubulaire",
          "stepBadge": "L’excrétion tubulaire",
          "paragraphText": "• Excrétion : élimination par le rein de l’eau et de substances minérales abondantes dans l’urine définitive.\nElle se réalise au niveau des tubules rénaux : on parle d’excrétion tubulaire.",
          "exercise": {
            "id": "terminale_d_svt_l05_constance_milieu_interieur_p03_q2",
            "type": "mcq",
            "prompt": "Le rôle excréteur du rein consiste en :",
            "options": [
              "Le retour des substances vers le plasma",
              "L’élimination de substances dans l’urine, au niveau des tubules",
              "La fabrication de l’urine primitive",
              "Le blocage des protéines"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Le rein excrète l’eau et des sels minéraux dans l’urine, au niveau des tubules."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "propriete",
          "stepTitle": "La réabsorption, totale ou partielle",
          "stepTheme": "La réabsorption, totale ou partielle",
          "stepBadge": "La réabsorption, totale ou partielle",
          "paragraphText": "La réabsorption permet le retour de certaines substances dans le plasma, au niveau des tubules.\nElle peut être totale ou partielle, et peut se faire activement ou passivement.",
          "exercise": {
            "id": "terminale_d_svt_l05_constance_milieu_interieur_p03_q3",
            "type": "mcq",
            "prompt": "La réabsorption tubulaire peut être :",
            "options": [
              "Uniquement totale et passive",
              "Totale ou partielle, active ou passive",
              "Toujours nulle pour l’eau",
              "Réservée au glomérule"
            ],
            "correctAnswerIndex": 1,
            "explanation": "La réabsorption tubulaire peut être totale ou partielle, active ou passive."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "methode",
          "stepTitle": "Les quatre étapes de la formation de l’urine",
          "stepTheme": "Les quatre étapes de la formation de l’urine",
          "stepBadge": "Les quatre étapes de la formation de l’urine",
          "paragraphText": "La formation de l’urine suit un ordre donné par la leçon.\n• Filtration glomérulaire, puis réabsorption.\n• Sécrétion tubulaire, puis excrétion.",
          "exercise": {
            "id": "terminale_d_svt_l05_constance_milieu_interieur_p03_q4",
            "type": "mcq",
            "prompt": "L’ordre des étapes de la formation de l’urine est :",
            "options": [
              "Excrétion, sécrétion, réabsorption, filtration",
              "Filtration glomérulaire, réabsorption, sécrétion tubulaire, excrétion",
              "Réabsorption seule, puis filtration",
              "Sécrétion, filtration, excrétion, réabsorption"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Phrase de synthèse à la fin de l’interprétation des fonctions."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "piege",
          "stepTitle": "La sécrétion consiste à fabriquer",
          "stepTheme": "La sécrétion consiste à fabriquer",
          "stepBadge": "La sécrétion consiste à fabriquer",
          "paragraphText": "Piège : définir la sécrétion comme une simple destruction ou un simple rejet passif.\nLa sécrétion consiste à fabriquer de nouveaux éléments.",
          "exercise": {
            "id": "terminale_d_svt_l05_constance_milieu_interieur_p03_q5",
            "type": "mcq",
            "prompt": "Au niveau des tubules du néphron, la sécrétion consiste à :",
            "options": [
              "Détruire certains éléments",
              "Rejeter seulement des déchets du plasma",
              "Fabriquer de nouveaux éléments",
              "Filtrer le plasma"
            ],
            "correctAnswerIndex": 2,
            "explanation": "Sécréter, c’est fabriquer de nouveaux éléments, comme l’acide hippurique ou l’ammoniaque."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "exemple",
          "stepTitle": "Le lieu de la réabsorption du glucose",
          "stepTheme": "Le lieu de la réabsorption du glucose",
          "stepBadge": "Le lieu de la réabsorption du glucose",
          "paragraphText": "La réabsorption du glucose est active : elle se fait contre le gradient, avec dépense d’énergie.\nElle a lieu surtout au niveau du tube contourné proximal, juste après le corpuscule de Malpighi.",
          "exercise": {
            "id": "terminale_d_svt_l05_constance_milieu_interieur_p03_q6",
            "type": "mcq",
            "prompt": "La réabsorption active du glucose se fait surtout au niveau :",
            "options": [
              "De la capsule de Bowman",
              "Du tube contourné proximal",
              "Des vaisseaux sanguins",
              "Du bassinet"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Le glucose filtré est réabsorbé activement dès le tube contourné proximal."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier les mécanismes tubulaires",
          "stepTheme": "Retenir : relier les mécanismes tubulaires",
          "stepBadge": "Retenir : relier les mécanismes tubulaires",
          "paragraphText": "Dans les tubules, l'urine primitive se transforme en urine définitive.\nAvant de continuer, vérifie que tu sais relier chaque mot à sa définition, de tête.",
          "exercise": {
            "id": "terminale_d_svt_l05_constance_milieu_interieur_p03_relier",
            "type": "match",
            "prompt": "Réabsorption, sécrétion et excrétion tubulaires : relie chaque mot à sa définition.",
            "pairs": [
              {
                "left": "Réabsorption",
                "right": "Retour de substances dans le plasma"
              },
              {
                "left": "Sécrétion tubulaire",
                "right": "Fabrication de nouvelles substances"
              },
              {
                "left": "Excrétion",
                "right": "Élimination de l'eau et de minéraux"
              },
              {
                "left": "Réabsorption du glucose",
                "right": "Active, avec dépense d'énergie"
              }
            ],
            "explanation": "La réabsorption fait revenir certaines substances dans le plasma ; celle du glucose est active. La sécrétion tubulaire fabrique de nouvelles substances, comme l'acide hippurique et l'ammoniaque. L'excrétion élimine l'eau et les minéraux abondants dans l'urine définitive."
          }
        }
      ],
      "exercises": [
        {
          "id": "terminale_d_svt_l05_constance_milieu_interieur_p03_q1",
          "type": "mcq",
          "prompt": "L’acide hippurique, absent du plasma mais présent dans l’urine définitive, y arrive par :",
          "options": [
            "La filtration glomérulaire",
            "La sécrétion au niveau des tubules rénaux",
            "La réabsorption passive",
            "Le bassinet"
          ],
          "correctAnswerIndex": 1,
          "explanation": "L’acide hippurique, absent du plasma, est fabriqué et rejeté par les tubules : c’est la sécrétion."
        },
        {
          "id": "terminale_d_svt_l05_constance_milieu_interieur_p03_q2",
          "type": "mcq",
          "prompt": "Le rôle excréteur du rein consiste en :",
          "options": [
            "Le retour des substances vers le plasma",
            "L’élimination de substances dans l’urine, au niveau des tubules",
            "La fabrication de l’urine primitive",
            "Le blocage des protéines"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Le rein excrète l’eau et des sels minéraux dans l’urine, au niveau des tubules."
        },
        {
          "id": "terminale_d_svt_l05_constance_milieu_interieur_p03_q3",
          "type": "mcq",
          "prompt": "La réabsorption tubulaire peut être :",
          "options": [
            "Uniquement totale et passive",
            "Totale ou partielle, active ou passive",
            "Toujours nulle pour l’eau",
            "Réservée au glomérule"
          ],
          "correctAnswerIndex": 1,
          "explanation": "La réabsorption tubulaire peut être totale ou partielle, active ou passive."
        },
        {
          "id": "terminale_d_svt_l05_constance_milieu_interieur_p03_q4",
          "type": "mcq",
          "prompt": "L’ordre des étapes de la formation de l’urine est :",
          "options": [
            "Excrétion, sécrétion, réabsorption, filtration",
            "Filtration glomérulaire, réabsorption, sécrétion tubulaire, excrétion",
            "Réabsorption seule, puis filtration",
            "Sécrétion, filtration, excrétion, réabsorption"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Phrase de synthèse à la fin de l’interprétation des fonctions."
        },
        {
          "id": "terminale_d_svt_l05_constance_milieu_interieur_p03_q5",
          "type": "mcq",
          "prompt": "Au niveau des tubules du néphron, la sécrétion consiste à :",
          "options": [
            "Détruire certains éléments",
            "Rejeter seulement des déchets du plasma",
            "Fabriquer de nouveaux éléments",
            "Filtrer le plasma"
          ],
          "correctAnswerIndex": 2,
          "explanation": "Sécréter, c’est fabriquer de nouveaux éléments, comme l’acide hippurique ou l’ammoniaque."
        },
        {
          "id": "terminale_d_svt_l05_constance_milieu_interieur_p03_q6",
          "type": "mcq",
          "prompt": "La réabsorption active du glucose se fait surtout au niveau :",
          "options": [
            "De la capsule de Bowman",
            "Du tube contourné proximal",
            "Des vaisseaux sanguins",
            "Du bassinet"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Le glucose filtré est réabsorbé activement dès le tube contourné proximal."
        },
        {
          "id": "terminale_d_svt_l05_constance_milieu_interieur_p03_relier",
          "type": "match",
          "prompt": "Réabsorption, sécrétion et excrétion tubulaires : relie chaque mot à sa définition.",
          "pairs": [
            {
              "left": "Réabsorption",
              "right": "Retour de substances dans le plasma"
            },
            {
              "left": "Sécrétion tubulaire",
              "right": "Fabrication de nouvelles substances"
            },
            {
              "left": "Excrétion",
              "right": "Élimination de l'eau et de minéraux"
            },
            {
              "left": "Réabsorption du glucose",
              "right": "Active, avec dépense d'énergie"
            }
          ],
          "explanation": "La réabsorption fait revenir certaines substances dans le plasma ; celle du glucose est active. La sécrétion tubulaire fabrique de nouvelles substances, comme l'acide hippurique et l'ammoniaque. L'excrétion élimine l'eau et les minéraux abondants dans l'urine définitive."
        }
      ]
    },
    {
      "id": "terminale_d_svt_l05_constance_milieu_interieur_p04",
      "order": 4,
      "title": "La régulation de l’eau par l’ADH",
      "summary": "Expliquer comment la posthypophyse et l’ADH ajustent la réabsorption de l’eau et la diurèse.",
      "conceptExplanation": "Après ingestion d’eau, par exemple 250 millilitres injectés à un chien dans l’expérience, la diurèse passe d’environ 1 centimètre cube par minute à 4,3 centimètres cubes par minute au bout d’une heure.\nL’eau absorbée augmente le volume du sang ou volémie et dilue le plasma, ce qui fait baisser la pression osmotique ; les volorécepteurs de l’oreillette gauche et les osmorécepteurs des artères carotides, faiblement stimulés, transmettent un message à la posthypophyse pour diminuer la sécrétion d’ADH, l’hormone antidiurétique.\nLa faible dose d’ADH diminue la réabsorption de l’eau au niveau des tubules rénaux : l’eau est fortement éliminée, la diurèse augmente et l’urine abondante et peu concentrée correspond à une polyurie.\nEn cas de perte abondante d’eau, hémorragie ou diarrhée, la pression osmotique augmente et la volémie diminue ; la sécrétion d’ADH augmente, la réabsorption de l’eau augmente, la diurèse diminue et l’urine petite et très concentrée correspond à une oligurie.",
      "keyRule": "Eau en excès égale peu d’ADH, peu de réabsorption, polyurie ; eau en déficit égale beaucoup d’ADH, forte réabsorption, oligurie.",
      "formulas": [],
      "workedExample": {
        "title": "Expliquer la relation entre débit urinaire et pression osmotique",
        "statement": "Après ingestion d’une quantité importante d’eau chez un chien, le débit urinaire augmente pendant que la pression osmotique sanguine chute de 300 à 291 millimoles par litre puis revient à 300. Explique cette relation.",
        "methodSteps": [
          "L’eau absorbée augmente la volémie et dilue le plasma : la pression osmotique baisse.",
          "Volorécepteurs et osmorécepteurs informés transmettent le message à la posthypophyse, qui diminue la sécrétion d’ADH.",
          "La faible ADH diminue la réabsorption tubulaire de l’eau : le débit urinaire augmente fortement.",
          "L’élimination de l’eau ramène ensuite la volémie et la pression osmotique à leurs valeurs initiales."
        ],
        "conclusion": "L’eau bue dilue le sang : la pression osmotique baisse, la sécrétion d’ADH diminue, l’eau est moins réabsorbée et le débit urinaire augmente jusqu’au retour à 300 millimoles par litre."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "definition",
          "stepTitle": "L’ADH, hormone antidiurétique",
          "stepTheme": "L’ADH, hormone antidiurétique",
          "stepBadge": "L’ADH, hormone antidiurétique",
          "paragraphText": "• ADH (hormone antidiurétique) : hormone dont la sécrétion par la posthypophyse règle la réabsorption de l’eau au niveau des tubules rénaux.\nElle est produite dans l’hypothalamus puis déversée dans le sang au niveau de la posthypophyse.",
          "exercise": {
            "id": "terminale_d_svt_l05_constance_milieu_interieur_p04_q1",
            "type": "mcq",
            "prompt": "L’ADH agit sur la diurèse en favorisant :",
            "options": [
              "L’élimination du sodium",
              "La réabsorption de l’eau par le tubule urinaire",
              "La filtration glomérulaire",
              "La sécrétion d’aldostérone"
            ],
            "correctAnswerIndex": 1,
            "explanation": "L’ADH freine la diurèse en favorisant la réabsorption de l’eau par le tubule urinaire."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "propriete",
          "stepTitle": "Volorécepteurs et osmorécepteurs",
          "stepTheme": "Volorécepteurs et osmorécepteurs",
          "stepBadge": "Volorécepteurs et osmorécepteurs",
          "paragraphText": "Les volorécepteurs ou tensiorécepteurs sont sensibles à la variation du volume sanguin et situés dans l’oreillette gauche du cœur.\nLes osmorécepteurs sont sensibles à la variation de la pression osmotique et situés dans les artères carotides ; les deux sont reliés à l’hypothalamus.",
          "exercise": {
            "id": "terminale_d_svt_l05_constance_milieu_interieur_p04_q2",
            "type": "mcq",
            "prompt": "Les osmorécepteurs, sensibles à la pression osmotique, sont situés :",
            "options": [
              "Dans l’oreillette gauche",
              "Dans les artères carotides",
              "Dans les tubules rénaux",
              "Dans la posthypophyse"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Localisations données dans l’interprétation de la régulation de l’eau."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "propriete",
          "stepTitle": "Après ingestion d’eau : la diurèse augmente",
          "stepTheme": "Après ingestion d’eau : la diurèse augmente",
          "stepBadge": "Après ingestion d’eau : la diurèse augmente",
          "paragraphText": "Avant l’ingestion d’eau, la diurèse est environ égale à 1 centimètre cube par minute.\nAprès l’ingestion, elle augmente progressivement jusqu’à 4,3 centimètres cubes par minute au bout d’une heure, puis baisse légèrement.",
          "exercise": {
            "id": "terminale_d_svt_l05_constance_milieu_interieur_p04_q3",
            "type": "mcq",
            "prompt": "Après l’ingestion de 250 millilitres d’eau, la diurèse du chien atteint au bout d’une heure environ :",
            "options": [
              "1 centimètre cube par minute, sans changement",
              "4,3 centimètres cubes par minute",
              "0 centimètre cube par minute",
              "10 centimètres cubes par minute"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Analyse du graphe de la régulation de l’eau."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "definition",
          "stepTitle": "Polyurie et oligurie",
          "stepTheme": "Polyurie et oligurie",
          "stepBadge": "Polyurie et oligurie",
          "paragraphText": "• Polyurie : élimination abondante d’une urine peu concentrée, quand la réabsorption de l’eau diminue.\n• Oligurie : élimination d’une urine petite et très concentrée, quand la réabsorption de l’eau augmente.",
          "exercise": {
            "id": "terminale_d_svt_l05_constance_milieu_interieur_p04_q4",
            "type": "mcq",
            "prompt": "Une urine petite et très concentrée, avec diminution de la diurèse, correspond à une :",
            "options": [
              "Polyurie",
              "Oligurie",
              "Filtration nulle",
              "Sécrétion tubulaire"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Définitions associées aux deux cas de régulation de l’eau dans la leçon."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "piege",
          "stepTitle": "Plus d’eau ne veut pas dire plus d’ADH",
          "stepTheme": "Plus d’eau ne veut pas dire plus d’ADH",
          "stepBadge": "Plus d’eau ne veut pas dire plus d’ADH",
          "paragraphText": "Piège : croire que l’ingestion d’eau augmente la sécrétion d’ADH pour éliminer l’eau.\nC’est l’inverse : la dilution du plasma diminue la sécrétion d’ADH, ce qui diminue la réabsorption et augmente la diurèse.",
          "exercise": {
            "id": "terminale_d_svt_l05_constance_milieu_interieur_p04_q5",
            "type": "mcq",
            "prompt": "Après une ingestion importante d’eau, la sécrétion d’ADH :",
            "options": [
              "Augmente fortement",
              "Diminue, ce qui réduit la réabsorption de l’eau",
              "Reste toujours maximale",
              "Est remplacée par l’aldostérone"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Interprétation du premier cas de régulation de l’eau."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "exemple",
          "stepTitle": "Perte d’eau par hémorragie ou diarrhée",
          "stepTheme": "Perte d’eau par hémorragie ou diarrhée",
          "stepBadge": "Perte d’eau par hémorragie ou diarrhée",
          "paragraphText": "En cas de perte abondante d’eau, comme une hémorragie ou une diarrhée, la pression osmotique augmente et la volémie diminue.\nLa posthypophyse augmente alors la sécrétion d’ADH, la réabsorption de l’eau augmente et la diurèse diminue.",
          "exercise": {
            "id": "terminale_d_svt_l05_constance_milieu_interieur_p04_q6",
            "type": "mcq",
            "prompt": "Après une perte abondante d’eau, la forte sécrétion d’ADH entraîne :",
            "options": [
              "Une augmentation de la diurèse",
              "Une faible élimination de l’eau dans l’urine, qui ramène la volémie à la normale",
              "Une urine abondante et diluée",
              "L’arrêt de la réabsorption"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Deuxième cas de l’interprétation de la régulation de l’eau."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier la régulation de l'eau",
          "stepTheme": "Retenir : relier la régulation de l'eau",
          "stepBadge": "Retenir : relier la régulation de l'eau",
          "paragraphText": "L'ADH ajuste la quantité d'eau éliminée.\nAvant de continuer, vérifie que tu sais relier chaque situation à sa conséquence, de tête.",
          "exercise": {
            "id": "terminale_d_svt_l05_constance_milieu_interieur_p04_relier",
            "type": "match",
            "prompt": "Régulation de l'eau par l'ADH : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "ADH",
                "right": "Hormone sécrétée par la posthypophyse"
              },
              {
                "left": "Excès d'eau",
                "right": "Peu d'ADH, polyurie"
              },
              {
                "left": "Déficit d'eau",
                "right": "Beaucoup d'ADH, oligurie"
              },
              {
                "left": "Osmorécepteurs",
                "right": "Sensibles à la pression osmotique"
              }
            ],
            "explanation": "L'ADH, sécrétée par la posthypophyse, fait réabsorber l'eau. En cas d'excès d'eau, sa sécrétion baisse : la réabsorption diminue et l'urine est abondante (polyurie). En cas de déficit, elle augmente : l'urine est rare (oligurie). Les osmorécepteurs détectent la pression osmotique."
          }
        }
      ],
      "exercises": [
        {
          "id": "terminale_d_svt_l05_constance_milieu_interieur_p04_q1",
          "type": "mcq",
          "prompt": "L’ADH agit sur la diurèse en favorisant :",
          "options": [
            "L’élimination du sodium",
            "La réabsorption de l’eau par le tubule urinaire",
            "La filtration glomérulaire",
            "La sécrétion d’aldostérone"
          ],
          "correctAnswerIndex": 1,
          "explanation": "L’ADH freine la diurèse en favorisant la réabsorption de l’eau par le tubule urinaire."
        },
        {
          "id": "terminale_d_svt_l05_constance_milieu_interieur_p04_q2",
          "type": "mcq",
          "prompt": "Les osmorécepteurs, sensibles à la pression osmotique, sont situés :",
          "options": [
            "Dans l’oreillette gauche",
            "Dans les artères carotides",
            "Dans les tubules rénaux",
            "Dans la posthypophyse"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Localisations données dans l’interprétation de la régulation de l’eau."
        },
        {
          "id": "terminale_d_svt_l05_constance_milieu_interieur_p04_q3",
          "type": "mcq",
          "prompt": "Après l’ingestion de 250 millilitres d’eau, la diurèse du chien atteint au bout d’une heure environ :",
          "options": [
            "1 centimètre cube par minute, sans changement",
            "4,3 centimètres cubes par minute",
            "0 centimètre cube par minute",
            "10 centimètres cubes par minute"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Analyse du graphe de la régulation de l’eau."
        },
        {
          "id": "terminale_d_svt_l05_constance_milieu_interieur_p04_q4",
          "type": "mcq",
          "prompt": "Une urine petite et très concentrée, avec diminution de la diurèse, correspond à une :",
          "options": [
            "Polyurie",
            "Oligurie",
            "Filtration nulle",
            "Sécrétion tubulaire"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Définitions associées aux deux cas de régulation de l’eau dans la leçon."
        },
        {
          "id": "terminale_d_svt_l05_constance_milieu_interieur_p04_q5",
          "type": "mcq",
          "prompt": "Après une ingestion importante d’eau, la sécrétion d’ADH :",
          "options": [
            "Augmente fortement",
            "Diminue, ce qui réduit la réabsorption de l’eau",
            "Reste toujours maximale",
            "Est remplacée par l’aldostérone"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Interprétation du premier cas de régulation de l’eau."
        },
        {
          "id": "terminale_d_svt_l05_constance_milieu_interieur_p04_q6",
          "type": "mcq",
          "prompt": "Après une perte abondante d’eau, la forte sécrétion d’ADH entraîne :",
          "options": [
            "Une augmentation de la diurèse",
            "Une faible élimination de l’eau dans l’urine, qui ramène la volémie à la normale",
            "Une urine abondante et diluée",
            "L’arrêt de la réabsorption"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Deuxième cas de l’interprétation de la régulation de l’eau."
        },
        {
          "id": "terminale_d_svt_l05_constance_milieu_interieur_p04_relier",
          "type": "match",
          "prompt": "Régulation de l'eau par l'ADH : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "ADH",
              "right": "Hormone sécrétée par la posthypophyse"
            },
            {
              "left": "Excès d'eau",
              "right": "Peu d'ADH, polyurie"
            },
            {
              "left": "Déficit d'eau",
              "right": "Beaucoup d'ADH, oligurie"
            },
            {
              "left": "Osmorécepteurs",
              "right": "Sensibles à la pression osmotique"
            }
          ],
          "explanation": "L'ADH, sécrétée par la posthypophyse, fait réabsorber l'eau. En cas d'excès d'eau, sa sécrétion baisse : la réabsorption diminue et l'urine est abondante (polyurie). En cas de déficit, elle augmente : l'urine est rare (oligurie). Les osmorécepteurs détectent la pression osmotique."
        }
      ]
    },
    {
      "id": "terminale_d_svt_l05_constance_milieu_interieur_p05",
      "order": 5,
      "title": "La régulation du sodium par l’aldostérone",
      "summary": "Expliquer le système rénine-angiotensine et l’action de l’aldostérone sur la réabsorption du sodium.",
      "conceptExplanation": "Après injection de chlorure de sodium à un chien, la diurèse chute d’environ 4,3 centimètres cubes par minute à 1 centimètre cube par minute au bout de 28 minutes, puis remonte progressivement jusqu’à 3,80 centimètres cubes par minute après environ 50 minutes.\nL’augmentation de la teneur en ions sodium du plasma est décelée au niveau du néphron par les cellules de la paroi des vaisseaux glomérulaires ; ces cellules inhibent alors le système rénine-angiotensine par une faible production de rénine au niveau des reins.\nLa rénine se combine à l’angiotensinogène, produit par le foie, pour produire l’angiotensine ; une faible production de rénine entraîne donc une faible production d’angiotensine.\nLa faible angiotensine stimule faiblement la corticosurrénale, qui produit faiblement l’aldostérone ; le faible taux d’aldostérone entraîne une faible réabsorption du sodium par les tubules rénaux et donc une forte élimination du sodium dans l’urine, ce qui ramène la pression osmotique à la normale.\nEn cas de baisse de la teneur en sodium du plasma, le processus inverse aboutit à la réabsorption du sodium dans les tubules.",
      "keyRule": "Sodium en excès égale peu de rénine, peu d’angiotensine, peu d’aldostérone, peu de réabsorption et forte élimination urinaire.",
      "formulas": [],
      "workedExample": {
        "title": "Nommer la substance X des surrénales",
        "statement": "Un régime dépourvu de sodium provoque une hypersécrétion d’une substance X par les surrénales, tandis qu’un régime très salé met sa sécrétion au repos ; l’ablation des reins fait chuter sa production et les extraits de rein la relancent. Nomme la substance X et la substance active des extraits de rein.",
        "methodSteps": [
          "La sécrétion de X dépend de la teneur du milieu en sodium, mais le sodium n’agit pas directement sur les surrénales, comme le montre la perfusion des surrénales.",
          "Les reins interviennent donc par une substance véhiculée par le sang, contenue dans leurs extraits.",
          "Cette substance active est l’angiotensine, et la substance X sécrétée par les surrénales est l’aldostérone."
        ],
        "conclusion": "La substance X est l’aldostérone, produite par la corticosurrénale ; la substance active des extraits de rein est la rénine."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "definition",
          "stepTitle": "L’aldostérone et son origine",
          "stepTheme": "L’aldostérone et son origine",
          "stepBadge": "L’aldostérone et son origine",
          "paragraphText": "• Aldostérone : hormone produite par la corticosurrénale, ou glande corticosurrénale.\nElle stimule la réabsorption du sodium au niveau du tubule urinaire.",
          "exercise": {
            "id": "terminale_d_svt_l05_constance_milieu_interieur_p05_q1",
            "type": "mcq",
            "prompt": "L’aldostérone est sécrétée par :",
            "options": [
              "La posthypophyse",
              "La glande corticosurrénale",
              "Le foie",
              "Le glomérule"
            ],
            "correctAnswerIndex": 1,
            "explanation": "L’aldostérone est produite par la glande corticosurrénale."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "propriete",
          "stepTitle": "La chute de diurèse après injection de sodium",
          "stepTheme": "La chute de diurèse après injection de sodium",
          "stepBadge": "La chute de diurèse après injection de sodium",
          "paragraphText": "Avant l’injection de chlorure de sodium, la diurèse oscille autour de 4,3 centimètres cubes par minute.\nAprès l’injection, elle chute brusquement à 1 centimètre cube par minute au bout de 28 minutes, avant de remonter progressivement.",
          "exercise": {
            "id": "terminale_d_svt_l05_constance_milieu_interieur_p05_q2",
            "type": "mcq",
            "prompt": "Au bout de 28 minutes après l’injection de chlorure de sodium, la diurèse vaut environ :",
            "options": [
              "4,3 centimètres cubes par minute, inchangée",
              "1 centimètre cube par minute",
              "3,80 centimètres cubes par minute exactement depuis le début",
              "0 centimètre cube par minute définitivement"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Analyse du graphe de la régulation du sodium."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "methode",
          "stepTitle": "La chaîne rénine, angiotensine, aldostérone",
          "stepTheme": "La chaîne rénine, angiotensine, aldostérone",
          "stepBadge": "La chaîne rénine, angiotensine, aldostérone",
          "paragraphText": "La chaîne de régulation comporte trois maillons hormonaux.\n• La rénine, produite au niveau des reins, se combine à l’angiotensinogène du foie pour produire l’angiotensine.\n• L’angiotensine stimule la corticosurrénale, qui produit l’aldostérone agissant sur les tubules.",
          "exercise": {
            "id": "terminale_d_svt_l05_constance_milieu_interieur_p05_q3",
            "type": "mcq",
            "prompt": "L’angiotensinogène, précurseur de l’angiotensine, est produit par :",
            "options": [
              "Les reins",
              "La corticosurrénale",
              "Le foie",
              "La posthypophyse"
            ],
            "correctAnswerIndex": 2,
            "explanation": "L’angiotensinogène est produit par le foie ; la rénine des reins le transforme en angiotensine."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "propriete",
          "stepTitle": "Excès de sodium : faible aldostérone, forte élimination",
          "stepTheme": "Excès de sodium : faible aldostérone, forte élimination",
          "stepBadge": "Excès de sodium : faible aldostérone, forte élimination",
          "paragraphText": "Quand la teneur en sodium augmente, la production de rénine, puis d’angiotensine, puis d’aldostérone devient faible.\nLe faible taux d’aldostérone entraîne une faible réabsorption du sodium et donc une forte élimination du sodium dans l’urine.",
          "exercise": {
            "id": "terminale_d_svt_l05_constance_milieu_interieur_p05_q4",
            "type": "mcq",
            "prompt": "En cas d’excès de sodium plasmatique, le sodium urinaire est :",
            "options": [
              "Faiblement éliminé car tout est réabsorbé",
              "Fortement éliminé, car la réabsorption tubulaire est faible",
              "Transformé en eau",
              "Bloqué dans le glomérule"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Excès de sodium → peu de rénine, d’angiotensine et d’aldostérone → faible réabsorption tubulaire → forte élimination du sodium dans l’urine."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "piege",
          "stepTitle": "Le sodium n’agit pas directement sur les surrénales",
          "stepTheme": "Le sodium n’agit pas directement sur les surrénales",
          "stepBadge": "Le sodium n’agit pas directement sur les surrénales",
          "paragraphText": "Piège : croire que le sodium stimule directement les glandes surrénales.\nLa perfusion des surrénales par des solutions variées en chlorure de sodium ne modifie pas significativement la production d’aldostérone : l’action passe par les reins et l’angiotensine.",
          "exercise": {
            "id": "terminale_d_svt_l05_constance_milieu_interieur_p05_q5",
            "type": "mcq",
            "prompt": "On perfuse des glandes surrénales avec des solutions plus ou moins riches en chlorure de sodium : la production d’aldostérone ne change pas significativement. On en conclut que le sodium :",
            "options": [
              "Agit directement sur les surrénales",
              "N’agit pas directement sur les glandes surrénales pour déclencher la sécrétion",
              "Supprime les reins",
              "Est sans effet sur l’aldostérone"
            ],
            "correctAnswerIndex": 1,
            "explanation": "La perfusion ne change rien : le sodium agit par l’intermédiaire des reins (rénine) et de l’angiotensine."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "exemple",
          "stepTitle": "Régime sans sodium et hypersécrétion",
          "stepTheme": "Régime sans sodium et hypersécrétion",
          "stepBadge": "Régime sans sodium et hypersécrétion",
          "paragraphText": "Un chien soumis à un régime dépourvu de sodium présente une hypersécrétion de la substance X, l’aldostérone.\nÀ l’inverse, un régime très salé entraîne la mise au repos de la sécrétion de cette substance.",
          "exercise": {
            "id": "terminale_d_svt_l05_constance_milieu_interieur_p05_q6",
            "type": "mcq",
            "prompt": "Un régime très salé entraîne, pour la sécrétion d’aldostérone :",
            "options": [
              "Une hypersécrétion",
              "Une mise au repos de la sécrétion",
              "Aucun changement possible",
              "Une sécrétion par la posthypophyse"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Un régime très salé met la sécrétion d’aldostérone au repos ; un régime sans sodium la stimule."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier la régulation du sodium",
          "stepTheme": "Retenir : relier la régulation du sodium",
          "stepBadge": "Retenir : relier la régulation du sodium",
          "paragraphText": "Une chaîne d'hormones ajuste la quantité de sodium éliminée.\nAvant de continuer, vérifie que tu sais relier chaque élément à ce qui lui correspond, de tête.",
          "exercise": {
            "id": "terminale_d_svt_l05_constance_milieu_interieur_p05_relier",
            "type": "match",
            "prompt": "Régulation du sodium par l'aldostérone : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "Aldostérone",
                "right": "Produite par la corticosurrénale"
              },
              {
                "left": "Rénine",
                "right": "Produite par les reins"
              },
              {
                "left": "Excès de sodium",
                "right": "Peu d'aldostérone, forte élimination"
              },
              {
                "left": "Régime sans sodium",
                "right": "Hypersécrétion d'aldostérone"
              }
            ],
            "explanation": "La rénine, produite par les reins, déclenche la formation d'angiotensine, qui stimule la corticosurrénale à produire l'aldostérone ; celle-ci fait réabsorber le sodium. En cas d'excès de sodium, peu d'aldostérone : le sodium est fortement éliminé. Sans sodium, l'aldostérone est hypersécrétée."
          }
        }
      ],
      "exercises": [
        {
          "id": "terminale_d_svt_l05_constance_milieu_interieur_p05_q1",
          "type": "mcq",
          "prompt": "L’aldostérone est sécrétée par :",
          "options": [
            "La posthypophyse",
            "La glande corticosurrénale",
            "Le foie",
            "Le glomérule"
          ],
          "correctAnswerIndex": 1,
          "explanation": "L’aldostérone est produite par la glande corticosurrénale."
        },
        {
          "id": "terminale_d_svt_l05_constance_milieu_interieur_p05_q2",
          "type": "mcq",
          "prompt": "Au bout de 28 minutes après l’injection de chlorure de sodium, la diurèse vaut environ :",
          "options": [
            "4,3 centimètres cubes par minute, inchangée",
            "1 centimètre cube par minute",
            "3,80 centimètres cubes par minute exactement depuis le début",
            "0 centimètre cube par minute définitivement"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Analyse du graphe de la régulation du sodium."
        },
        {
          "id": "terminale_d_svt_l05_constance_milieu_interieur_p05_q3",
          "type": "mcq",
          "prompt": "L’angiotensinogène, précurseur de l’angiotensine, est produit par :",
          "options": [
            "Les reins",
            "La corticosurrénale",
            "Le foie",
            "La posthypophyse"
          ],
          "correctAnswerIndex": 2,
          "explanation": "L’angiotensinogène est produit par le foie ; la rénine des reins le transforme en angiotensine."
        },
        {
          "id": "terminale_d_svt_l05_constance_milieu_interieur_p05_q4",
          "type": "mcq",
          "prompt": "En cas d’excès de sodium plasmatique, le sodium urinaire est :",
          "options": [
            "Faiblement éliminé car tout est réabsorbé",
            "Fortement éliminé, car la réabsorption tubulaire est faible",
            "Transformé en eau",
            "Bloqué dans le glomérule"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Excès de sodium → peu de rénine, d’angiotensine et d’aldostérone → faible réabsorption tubulaire → forte élimination du sodium dans l’urine."
        },
        {
          "id": "terminale_d_svt_l05_constance_milieu_interieur_p05_q5",
          "type": "mcq",
          "prompt": "On perfuse des glandes surrénales avec des solutions plus ou moins riches en chlorure de sodium : la production d’aldostérone ne change pas significativement. On en conclut que le sodium :",
          "options": [
            "Agit directement sur les surrénales",
            "N’agit pas directement sur les glandes surrénales pour déclencher la sécrétion",
            "Supprime les reins",
            "Est sans effet sur l’aldostérone"
          ],
          "correctAnswerIndex": 1,
          "explanation": "La perfusion ne change rien : le sodium agit par l’intermédiaire des reins (rénine) et de l’angiotensine."
        },
        {
          "id": "terminale_d_svt_l05_constance_milieu_interieur_p05_q6",
          "type": "mcq",
          "prompt": "Un régime très salé entraîne, pour la sécrétion d’aldostérone :",
          "options": [
            "Une hypersécrétion",
            "Une mise au repos de la sécrétion",
            "Aucun changement possible",
            "Une sécrétion par la posthypophyse"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Un régime très salé met la sécrétion d’aldostérone au repos ; un régime sans sodium la stimule."
        },
        {
          "id": "terminale_d_svt_l05_constance_milieu_interieur_p05_relier",
          "type": "match",
          "prompt": "Régulation du sodium par l'aldostérone : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "Aldostérone",
              "right": "Produite par la corticosurrénale"
            },
            {
              "left": "Rénine",
              "right": "Produite par les reins"
            },
            {
              "left": "Excès de sodium",
              "right": "Peu d'aldostérone, forte élimination"
            },
            {
              "left": "Régime sans sodium",
              "right": "Hypersécrétion d'aldostérone"
            }
          ],
          "explanation": "La rénine, produite par les reins, déclenche la formation d'angiotensine, qui stimule la corticosurrénale à produire l'aldostérone ; celle-ci fait réabsorber le sodium. En cas d'excès de sodium, peu d'aldostérone : le sodium est fortement éliminé. Sans sodium, l'aldostérone est hypersécrétée."
        }
      ]
    },
    {
      "id": "terminale_d_svt_l05_constance_milieu_interieur_p06",
      "order": 6,
      "title": "La régulation du pH et la notion d’homéostasie",
      "summary": "Décrire la correction de l’acidose et de l’alcalose et définir le milieu intérieur et l’homéostasie.",
      "conceptExplanation": "Les poumons et les reins régulent le pH plasmatique : en cas d’acidose, pH inférieur à 7,4, l’élimination du dioxyde de carbone par les poumons augmente par hyperventilation et les reins éliminent des ions hydrogène dans l’urine pour ramener le pH à 7,4.\nEn cas d’alcalose, pH supérieur à 7,4, l’élimination du dioxyde de carbone baisse par hypoventilation et les ions bicarbonate sont éliminés pour ramener le pH à sa valeur normale.\nIl s’établit aussi en permanence un système tampon entre le dioxyde de carbone, l’eau, l’acide carbonique, les ions bicarbonate et les ions hydrogène.\nL’ensemble de ces régulations qui tendent à maintenir un équilibre dynamique de l’organisme est appelé homéostasie, c’est-à-dire la constance du milieu intérieur : pH, glycémie, pression osmotique, eau, sodium.\nLe milieu intérieur est le milieu dans lequel toutes les cellules du corps des animaux supérieurs baignent ; elles y puisent leur nourriture et y rejettent leurs déchets.",
      "keyRule": "Homéostasie égale constance du milieu intérieur maintenue par des régulations, dont celles du rein sur l’eau, le sodium et le pH.",
      "formulas": [],
      "workedExample": {
        "title": "Compléter le texte sur la réabsorption de l’eau et du sodium",
        "statement": "Complète avec les mots de l’activité : l’ADH est déversée au niveau de la posthypophyse et favorise la réabsorption de l’eau ; l’aldostérone, sécrétée par la glande corticosurrénale, stimule la réabsorption du sodium ; les variations de la pression osmotique stimulent les osmorécepteurs carotidiens, qui informent l’hypothalamus par voie nerveuse.",
        "methodSteps": [
          "ADH : posthypophyse, rôle freinateur sur la diurèse, réabsorption de l’eau par le tubule.",
          "Aldostérone : glande corticosurrénale, réabsorption du sodium par le tubule.",
          "Déclenchement : récepteurs spécifiques sensibles à la pression osmotique, les osmorécepteurs, information transmise par voie nerveuse à l’hypothalamus qui module la libération de l’ADH."
        ],
        "conclusion": "L’ADH règle la réabsorption de l’eau, l’aldostérone celle du sodium ; les osmorécepteurs carotidiens informent l’hypothalamus par voie nerveuse."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "definition",
          "stepTitle": "L’homéostasie",
          "stepTheme": "L’homéostasie",
          "stepBadge": "L’homéostasie",
          "paragraphText": "• Homéostasie : ensemble des régulations qui tendent à maintenir un équilibre dynamique de l’organisme.\nEn d’autres termes, c’est la constance du milieu intérieur : pH, glycémie, pression osmotique, eau et sodium.",
          "exercise": {
            "id": "terminale_d_svt_l05_constance_milieu_interieur_p06_q1",
            "type": "mcq",
            "prompt": "L’homéostasie désigne :",
            "options": [
              "La production de l’urine primitive",
              "La constance du milieu intérieur maintenue par des régulations",
              "La seule régulation du sodium",
              "L’arrêt des échanges cellulaires"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Définition donnée à la fin de la partie sur la régulation du sodium et du pH."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "definition",
          "stepTitle": "Le milieu intérieur",
          "stepTheme": "Le milieu intérieur",
          "stepBadge": "Le milieu intérieur",
          "paragraphText": "• Milieu intérieur : milieu dans lequel toutes les cellules du corps des animaux supérieurs baignent.\nElles y puisent leur nourriture et y rejettent leurs déchets.",
          "exercise": {
            "id": "terminale_d_svt_l05_constance_milieu_interieur_p06_q2",
            "type": "mcq",
            "prompt": "Les cellules du corps puisent leur nourriture et rejettent leurs déchets dans :",
            "options": [
              "L’urine définitive",
              "Le milieu intérieur",
              "Le bassinet",
              "Le hyaloplasme seulement"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Définition du milieu intérieur à la fin de la partie sur le pH."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "propriete",
          "stepTitle": "La correction de l’acidose",
          "stepTheme": "La correction de l’acidose",
          "stepBadge": "La correction de l’acidose",
          "paragraphText": "En cas d’acidose, pH inférieur à 7,4, les poumons augmentent l’élimination du dioxyde de carbone par hyperventilation.\nLes reins éliminent en même temps des ions hydrogène dans l’urine pour ramener le pH à 7,4.",
          "exercise": {
            "id": "terminale_d_svt_l05_constance_milieu_interieur_p06_q3",
            "type": "mcq",
            "prompt": "En cas d’acidose, les reins participent à la correction en éliminant dans l’urine :",
            "options": [
              "Des ions bicarbonate",
              "Des ions hydrogène",
              "Du glucose",
              "De l’aldostérone"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Mécanisme de régulation du pH en cas d’acidose."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "propriete",
          "stepTitle": "La correction de l’alcalose",
          "stepTheme": "La correction de l’alcalose",
          "stepBadge": "La correction de l’alcalose",
          "paragraphText": "En cas d’alcalose, pH supérieur à 7,4, l’élimination du dioxyde de carbone par les poumons baisse par hypoventilation.\nLes ions bicarbonate sont alors éliminés pour ramener le pH à sa valeur normale.",
          "exercise": {
            "id": "terminale_d_svt_l05_constance_milieu_interieur_p06_q4",
            "type": "mcq",
            "prompt": "En cas d’alcalose, pour ramener le pH à la normale, l’organisme élimine :",
            "options": [
              "Des ions hydrogène supplémentaires",
              "Des ions bicarbonate",
              "Du sodium uniquement",
              "De l’eau uniquement"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Mécanisme de régulation du pH en cas d’alcalose."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "piege",
          "stepTitle": "La valeur normale du pH plasmatique",
          "stepTheme": "La valeur normale du pH plasmatique",
          "stepBadge": "La valeur normale du pH plasmatique",
          "paragraphText": "Piège : placer la valeur normale du pH plasmatique à 7 ou à 8.\nLa leçon compare l’acidose et l’alcalose à la valeur normale de 7,4, à laquelle les régulations ramènent le pH.",
          "exercise": {
            "id": "terminale_d_svt_l05_constance_milieu_interieur_p06_q5",
            "type": "mcq",
            "prompt": "La valeur normale du pH plasmatique visée par les régulations est :",
            "options": [
              "6,4",
              "7,0",
              "7,4",
              "8,0"
            ],
            "correctAnswerIndex": 2,
            "explanation": "Seuil répété dans les deux cas de régulation du pH."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "exemple",
          "stepTitle": "Le système tampon permanent",
          "stepTheme": "Le système tampon permanent",
          "stepBadge": "Le système tampon permanent",
          "paragraphText": "En permanence, un système tampon relie le dioxyde de carbone et l’eau à l’acide carbonique, lui-même en équilibre avec les ions bicarbonate et les ions hydrogène.\nIl complète l’action des poumons et des reins dans la stabilité du pH.",
          "exercise": {
            "id": "terminale_d_svt_l05_constance_milieu_interieur_p06_q6",
            "type": "mcq",
            "prompt": "Le système tampon permanent associe notamment :",
            "options": [
              "Le glucose et le glycogène",
              "Le dioxyde de carbone, l’eau, l’acide carbonique, les bicarbonates et les ions hydrogène",
              "La rénine et l’angiotensine",
              "L’ADH et l’aldostérone"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Équation du système tampon présentée dans la régulation du pH."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier pH et homéostasie",
          "stepTheme": "Retenir : relier pH et homéostasie",
          "stepBadge": "Retenir : relier pH et homéostasie",
          "paragraphText": "L'organisme maintient son milieu intérieur constant.\nAvant de continuer, vérifie que tu sais relier chaque élément à ce qui lui correspond, de tête.",
          "exercise": {
            "id": "terminale_d_svt_l05_constance_milieu_interieur_p06_relier",
            "type": "match",
            "prompt": "Régulation du pH et homéostasie : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "Homéostasie",
                "right": "Constance du milieu intérieur"
              },
              {
                "left": "pH normal du plasma",
                "right": "7,4"
              },
              {
                "left": "Acidose",
                "right": "Hyperventilation pour éliminer le CO₂"
              },
              {
                "left": "Alcalose",
                "right": "Hypoventilation"
              }
            ],
            "explanation": "L'homéostasie est l'ensemble des régulations qui maintiennent la constance du milieu intérieur. Le pH plasmatique normal est 7,4. En acidose (pH < 7,4), les poumons éliminent plus de CO₂ par hyperventilation ; en alcalose (pH > 7,4), ils en éliminent moins par hypoventilation."
          }
        }
      ],
      "exercises": [
        {
          "id": "terminale_d_svt_l05_constance_milieu_interieur_p06_q1",
          "type": "mcq",
          "prompt": "L’homéostasie désigne :",
          "options": [
            "La production de l’urine primitive",
            "La constance du milieu intérieur maintenue par des régulations",
            "La seule régulation du sodium",
            "L’arrêt des échanges cellulaires"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Définition donnée à la fin de la partie sur la régulation du sodium et du pH."
        },
        {
          "id": "terminale_d_svt_l05_constance_milieu_interieur_p06_q2",
          "type": "mcq",
          "prompt": "Les cellules du corps puisent leur nourriture et rejettent leurs déchets dans :",
          "options": [
            "L’urine définitive",
            "Le milieu intérieur",
            "Le bassinet",
            "Le hyaloplasme seulement"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Définition du milieu intérieur à la fin de la partie sur le pH."
        },
        {
          "id": "terminale_d_svt_l05_constance_milieu_interieur_p06_q3",
          "type": "mcq",
          "prompt": "En cas d’acidose, les reins participent à la correction en éliminant dans l’urine :",
          "options": [
            "Des ions bicarbonate",
            "Des ions hydrogène",
            "Du glucose",
            "De l’aldostérone"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Mécanisme de régulation du pH en cas d’acidose."
        },
        {
          "id": "terminale_d_svt_l05_constance_milieu_interieur_p06_q4",
          "type": "mcq",
          "prompt": "En cas d’alcalose, pour ramener le pH à la normale, l’organisme élimine :",
          "options": [
            "Des ions hydrogène supplémentaires",
            "Des ions bicarbonate",
            "Du sodium uniquement",
            "De l’eau uniquement"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Mécanisme de régulation du pH en cas d’alcalose."
        },
        {
          "id": "terminale_d_svt_l05_constance_milieu_interieur_p06_q5",
          "type": "mcq",
          "prompt": "La valeur normale du pH plasmatique visée par les régulations est :",
          "options": [
            "6,4",
            "7,0",
            "7,4",
            "8,0"
          ],
          "correctAnswerIndex": 2,
          "explanation": "Seuil répété dans les deux cas de régulation du pH."
        },
        {
          "id": "terminale_d_svt_l05_constance_milieu_interieur_p06_q6",
          "type": "mcq",
          "prompt": "Le système tampon permanent associe notamment :",
          "options": [
            "Le glucose et le glycogène",
            "Le dioxyde de carbone, l’eau, l’acide carbonique, les bicarbonates et les ions hydrogène",
            "La rénine et l’angiotensine",
            "L’ADH et l’aldostérone"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Équation du système tampon présentée dans la régulation du pH."
        },
        {
          "id": "terminale_d_svt_l05_constance_milieu_interieur_p06_relier",
          "type": "match",
          "prompt": "Régulation du pH et homéostasie : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "Homéostasie",
              "right": "Constance du milieu intérieur"
            },
            {
              "left": "pH normal du plasma",
              "right": "7,4"
            },
            {
              "left": "Acidose",
              "right": "Hyperventilation pour éliminer le CO₂"
            },
            {
              "left": "Alcalose",
              "right": "Hypoventilation"
            }
          ],
          "explanation": "L'homéostasie est l'ensemble des régulations qui maintiennent la constance du milieu intérieur. Le pH plasmatique normal est 7,4. En acidose (pH < 7,4), les poumons éliminent plus de CO₂ par hyperventilation ; en alcalose (pH > 7,4), ils en éliminent moins par hypoventilation."
        }
      ]
    }
  ]
};
