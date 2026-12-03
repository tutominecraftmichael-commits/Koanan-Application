import type { CurriculumChapter } from '../../../lib/curriculum/types';

// Leçon reprise de ecole-ci.org — « Les figures de style » (format v2 : mini-leçons de 5 à 8 étapes).
// Source : https://lyc.ecole-ci.org/course/view.php?id=543
export const FR_TLE_PL_L05_FIGURES_STYLE: CurriculumChapter = {
  "id": "terminale_a1_francais_pl_l05_figures_style",
  "subjectId": "francais",
  "gradeLevel": "terminale_a1",
  "alsoForGrades": [
    "terminale_a2",
    "terminale_c",
    "terminale_d"
  ],
  "order": 5,
  "title": "Leçon 5 : Les figures de style",
  "summary": "Séduits par l'art oratoire d'un écrivain invité, les élèves de Terminale s'organisent, à partir de textes courts, pour identifier, analyser et utiliser en contexte les figures de style qui rendent le discours plus expressif.",
  "contentVersion": 2,
  "source": "https://lyc.ecole-ci.org/course/view.php?id=543",
  "points": [
    {
      "id": "terminale_a1_francais_pl_l05_figures_style_p01",
      "order": 1,
      "title": "Les figures d'analogie et de substitution",
      "summary": "Définir la figure de style et reconnaître métaphore, allégorie, métonymie et synecdoque.",
      "conceptExplanation": "Une figure de style est un procédé qui consiste à rendre ce que l'on veut dire plus expressif, plus impressionnant, plus convaincant, plus séduisant. Elle est utilisée en littérature, dans les beaux discours mais aussi dans le langage courant.\nOn dit qu'il y a figure par analogie lorsque l'écrivain crée des images en établissant un rapprochement entre deux réalités. La métaphore est une comparaison sans outil de comparaison, dont les termes sont pris au sens figuré. L'allégorie est la personnification d'une idée abstraite ; elle se reconnaît très souvent par l'emploi d'une majuscule.\nLes figures de substitution comportent deux termes qui peuvent se substituer l'un à l'autre. La métonymie remplace un mot par un autre mot selon un lien logique, par une relation analogique. La synecdoque consiste à désigner la partie pour le tout et le tout pour la partie, la matière pour l'objet et le particulier pour le général.",
      "keyRule": "Analogie : l'image rapproche deux réalités (métaphore sans outil de comparaison, allégorie avec majuscule) ; substitution : un terme en remplace un autre lié logiquement (métonymie, synecdoque).",
      "formulas": [],
      "workedExample": {
        "title": "Analyser une métaphore",
        "statement": "Analyse la figure dans ce vers de Victor Hugo : « Cette faucille d'or dans le champ des étoiles ».",
        "methodSteps": [
          "On repère une image : la lune est présentée comme une faucille d'or et le ciel comme un champ.",
          "Aucun outil de comparaison (comme, tel, semblable à) n'apparaît dans l'expression.",
          "Les termes sont pris au sens figuré : la faucille désigne la lune et le champ désigne le ciel.",
          "Il s'agit donc d'une métaphore, comparaison sans outil de comparaison."
        ],
        "conclusion": "Sans outil de comparaison et avec des termes au sens figuré, l'expression est une métaphore."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "definition",
          "stepTitle": "La figure de style",
          "stepTheme": "La figure de style",
          "stepBadge": "La figure de style",
          "paragraphText": "• Figure de style : procédé qui consiste à rendre ce que l'on veut dire plus expressif, plus impressionnant, plus convaincant, plus séduisant.\nElle est utilisée en littérature, dans les beaux discours mais aussi dans le langage courant.",
          "exercise": {
            "id": "terminale_a1_francais_pl_l05_figures_style_p01_q1",
            "type": "mcq",
            "prompt": "Une figure de style est un procédé qui sert à :",
            "options": [
              "Rendre le propos plus expressif, impressionnant, convaincant et séduisant",
              "Supprimer toutes les images d'un texte",
              "Rendre le propos plus neutre et plus plat",
              "Remplacer la grammaire dans un discours"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Une figure de style rend ce que l'on veut dire plus expressif, plus impressionnant, plus convaincant, plus séduisant."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "definition",
          "stepTitle": "La métaphore",
          "stepTheme": "La métaphore",
          "stepBadge": "La métaphore",
          "paragraphText": "• Métaphore : comparaison sans outil de comparaison, dont les termes sont pris au sens figuré.\nExemple : « Cette faucille d'or dans le champ des étoiles », où la faucille désigne la lune et le champ le ciel.",
          "exercise": {
            "id": "terminale_a1_francais_pl_l05_figures_style_p01_q2",
            "type": "mcq",
            "prompt": "La métaphore se définit comme :",
            "options": [
              "Une comparaison avec l'outil comme",
              "La personnification d'une idée abstraite",
              "Une comparaison sans outil de comparaison, au sens figuré",
              "Le remplacement d'un mot par un mot lié logiquement"
            ],
            "correctAnswerIndex": 2,
            "explanation": "La métaphore est une comparaison sans outil de comparaison (pas de « comme »), les termes étant pris au sens figuré."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "definition",
          "stepTitle": "L'allégorie",
          "stepTheme": "L'allégorie",
          "stepBadge": "L'allégorie",
          "paragraphText": "• Allégorie : personnification d'une idée abstraite.\nElle se reconnaît très souvent par l'emploi d'une majuscule, comme dans « Hiver, vous n'êtes qu'un vilain ! » de Charles d'Orléans, où Hiver et Eté reçoivent des caractères humains : vilain et gentil.",
          "exercise": {
            "id": "terminale_a1_francais_pl_l05_figures_style_p01_q3",
            "type": "mcq",
            "prompt": "On reconnaît souvent l'allégorie à :",
            "options": [
              "L'absence totale de majuscule",
              "L'emploi d'une majuscule et l'attribution de caractères humains à une idée abstraite",
              "La répétition d'un mot en début de phrase",
              "L'exagération d'une idée"
            ],
            "correctAnswerIndex": 1,
            "explanation": "L'allégorie personnifie une idée abstraite : elle se reconnaît souvent à la majuscule et aux caractères humains qu'on lui prête (vilain, gentil)."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "definition",
          "stepTitle": "La métonymie",
          "stepTheme": "La métonymie",
          "stepBadge": "La métonymie",
          "paragraphText": "• Métonymie : figure de substitution qui remplace un mot par un autre mot selon un lien logique.\nExemple : « La table douze s'impatiente », où il faut entendre la personne assise à la table numéro 12, et non la table elle-même.",
          "exercise": {
            "id": "terminale_a1_francais_pl_l05_figures_style_p01_q4",
            "type": "mcq",
            "prompt": "Dans « La table douze s'impatiente », la métonymie désigne :",
            "options": [
              "La table elle-même qui bouge",
              "Un plat servi à cette table",
              "Un numéro écrit sur le mur",
              "La personne assise à la table numéro 12"
            ],
            "correctAnswerIndex": 3,
            "explanation": "C'est la personne assise à la table numéro 12 qui s'impatiente : le mot « table » la remplace par un lien logique."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "definition",
          "stepTitle": "La synecdoque",
          "stepTheme": "La synecdoque",
          "stepBadge": "La synecdoque",
          "paragraphText": "• Synecdoque : figure qui consiste à désigner la partie pour le tout et le tout pour la partie, la matière pour l'objet et le particulier pour le général.\nExemple : « La France a gagné par 2 à 0 contre l'Italie », où le pays désigne son équipe.",
          "exercise": {
            "id": "terminale_a1_francais_pl_l05_figures_style_p01_q5",
            "type": "mcq",
            "prompt": "La synecdoque consiste à désigner :",
            "options": [
              "Deux termes contradictoires dans une même expression",
              "La partie pour le tout et le tout pour la partie",
              "Une idée par son contraire atténué",
              "Un mot répété en début de vers"
            ],
            "correctAnswerIndex": 1,
            "explanation": "La synecdoque désigne la partie pour le tout, le tout pour la partie, la matière pour l'objet, le particulier pour le général."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "piege",
          "stepTitle": "Métaphore ou allégorie",
          "stepTheme": "Métaphore ou allégorie",
          "stepBadge": "Métaphore ou allégorie",
          "paragraphText": "Piège : confondre métaphore et allégorie dans « Et tes mains, feuilles de l'automne ».\nLes mains sont assimilées à des feuilles sans outil de comparaison : c'est une métaphore, et non une allégorie, car aucune idée abstraite n'est personnifiée avec une majuscule.",
          "exercise": {
            "id": "terminale_a1_francais_pl_l05_figures_style_p01_q6",
            "type": "mcq",
            "prompt": "Dans « Et tes mains, feuilles de l'automne », la figure est :",
            "options": [
              "Une allégorie",
              "Une métonymie",
              "Une métaphore",
              "Une synecdoque"
            ],
            "correctAnswerIndex": 2,
            "explanation": "Les mains sont comparées à des feuilles de l'automne sans outil de comparaison et au sens figuré : c'est une métaphore."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "exemple",
          "stepTitle": "Une décision de l'Elysée",
          "stepTheme": "Une décision de l'Elysée",
          "stepBadge": "Une décision de l'Elysée",
          "paragraphText": "Exemple : « C'est une décision de l'Elysée ».\nLe lieu, l'Elysée, remplace les personnes qui y décident : un terme en substitue un autre selon un lien logique, c'est une métonymie.",
          "exercise": {
            "id": "terminale_a1_francais_pl_l05_figures_style_p01_q7",
            "type": "mcq",
            "prompt": "Dans « C'est une décision de l'Elysée », la figure de style est :",
            "options": [
              "Une métaphore",
              "Une allégorie",
              "Une hyperbole",
              "Une métonymie"
            ],
            "correctAnswerIndex": 3,
            "explanation": "Le lieu Elysée remplace les décideurs qui s'y trouvent : substitution selon un lien logique, donc métonymie."
          }
        },
        {
          "stepNumber": 8,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier analogie et substitution",
          "stepTheme": "Retenir : relier analogie et substitution",
          "stepBadge": "Retenir : relier analogie et substitution",
          "paragraphText": "Une figure rapproche deux réalités ou remplace un mot par un autre.\nAvant de continuer, vérifie que tu sais relier chaque figure à sa définition, de tête.",
          "exercise": {
            "id": "terminale_a1_francais_pl_l05_figures_style_p01_relier",
            "type": "match",
            "prompt": "Figures d'analogie et de substitution : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "Métaphore",
                "right": "Comparaison sans outil de comparaison"
              },
              {
                "left": "Allégorie",
                "right": "Idée abstraite personnifiée, souvent avec majuscule"
              },
              {
                "left": "« C'est une décision de l'Elysée »",
                "right": "Métonymie : le lieu pour les personnes"
              },
              {
                "left": "Synecdoque",
                "right": "La partie pour le tout, ou l'inverse"
              }
            ],
            "explanation": "La métaphore compare sans outil de comparaison. L'allégorie personnifie une idée abstraite, souvent avec une majuscule. La métonymie remplace un mot par un autre lié logiquement : l'Elysée pour ceux qui y décident. La synecdoque désigne la partie pour le tout ou le tout pour la partie."
          }
        }
      ],
      "exercises": [
        {
          "id": "terminale_a1_francais_pl_l05_figures_style_p01_q1",
          "type": "mcq",
          "prompt": "Une figure de style est un procédé qui sert à :",
          "options": [
            "Rendre le propos plus expressif, impressionnant, convaincant et séduisant",
            "Supprimer toutes les images d'un texte",
            "Rendre le propos plus neutre et plus plat",
            "Remplacer la grammaire dans un discours"
          ],
          "correctAnswerIndex": 0,
          "explanation": "Une figure de style rend ce que l'on veut dire plus expressif, plus impressionnant, plus convaincant, plus séduisant."
        },
        {
          "id": "terminale_a1_francais_pl_l05_figures_style_p01_q2",
          "type": "mcq",
          "prompt": "La métaphore se définit comme :",
          "options": [
            "Une comparaison avec l'outil comme",
            "La personnification d'une idée abstraite",
            "Une comparaison sans outil de comparaison, au sens figuré",
            "Le remplacement d'un mot par un mot lié logiquement"
          ],
          "correctAnswerIndex": 2,
          "explanation": "La métaphore est une comparaison sans outil de comparaison (pas de « comme »), les termes étant pris au sens figuré."
        },
        {
          "id": "terminale_a1_francais_pl_l05_figures_style_p01_q3",
          "type": "mcq",
          "prompt": "On reconnaît souvent l'allégorie à :",
          "options": [
            "L'absence totale de majuscule",
            "L'emploi d'une majuscule et l'attribution de caractères humains à une idée abstraite",
            "La répétition d'un mot en début de phrase",
            "L'exagération d'une idée"
          ],
          "correctAnswerIndex": 1,
          "explanation": "L'allégorie personnifie une idée abstraite : elle se reconnaît souvent à la majuscule et aux caractères humains qu'on lui prête (vilain, gentil)."
        },
        {
          "id": "terminale_a1_francais_pl_l05_figures_style_p01_q4",
          "type": "mcq",
          "prompt": "Dans « La table douze s'impatiente », la métonymie désigne :",
          "options": [
            "La table elle-même qui bouge",
            "Un plat servi à cette table",
            "Un numéro écrit sur le mur",
            "La personne assise à la table numéro 12"
          ],
          "correctAnswerIndex": 3,
          "explanation": "C'est la personne assise à la table numéro 12 qui s'impatiente : le mot « table » la remplace par un lien logique."
        },
        {
          "id": "terminale_a1_francais_pl_l05_figures_style_p01_q5",
          "type": "mcq",
          "prompt": "La synecdoque consiste à désigner :",
          "options": [
            "Deux termes contradictoires dans une même expression",
            "La partie pour le tout et le tout pour la partie",
            "Une idée par son contraire atténué",
            "Un mot répété en début de vers"
          ],
          "correctAnswerIndex": 1,
          "explanation": "La synecdoque désigne la partie pour le tout, le tout pour la partie, la matière pour l'objet, le particulier pour le général."
        },
        {
          "id": "terminale_a1_francais_pl_l05_figures_style_p01_q6",
          "type": "mcq",
          "prompt": "Dans « Et tes mains, feuilles de l'automne », la figure est :",
          "options": [
            "Une allégorie",
            "Une métonymie",
            "Une métaphore",
            "Une synecdoque"
          ],
          "correctAnswerIndex": 2,
          "explanation": "Les mains sont comparées à des feuilles de l'automne sans outil de comparaison et au sens figuré : c'est une métaphore."
        },
        {
          "id": "terminale_a1_francais_pl_l05_figures_style_p01_q7",
          "type": "mcq",
          "prompt": "Dans « C'est une décision de l'Elysée », la figure de style est :",
          "options": [
            "Une métaphore",
            "Une allégorie",
            "Une hyperbole",
            "Une métonymie"
          ],
          "correctAnswerIndex": 3,
          "explanation": "Le lieu Elysée remplace les décideurs qui s'y trouvent : substitution selon un lien logique, donc métonymie."
        },
        {
          "id": "terminale_a1_francais_pl_l05_figures_style_p01_relier",
          "type": "match",
          "prompt": "Figures d'analogie et de substitution : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "Métaphore",
              "right": "Comparaison sans outil de comparaison"
            },
            {
              "left": "Allégorie",
              "right": "Idée abstraite personnifiée, souvent avec majuscule"
            },
            {
              "left": "« C'est une décision de l'Elysée »",
              "right": "Métonymie : le lieu pour les personnes"
            },
            {
              "left": "Synecdoque",
              "right": "La partie pour le tout, ou l'inverse"
            }
          ],
          "explanation": "La métaphore compare sans outil de comparaison. L'allégorie personnifie une idée abstraite, souvent avec une majuscule. La métonymie remplace un mot par un autre lié logiquement : l'Elysée pour ceux qui y décident. La synecdoque désigne la partie pour le tout ou le tout pour la partie."
        }
      ]
    },
    {
      "id": "terminale_a1_francais_pl_l05_figures_style_p02",
      "order": 2,
      "title": "Les figures d'amplification et d'atténuation",
      "summary": "Reconnaître hyperbole et gradation, qui amplifient, puis litote et euphémisme, qui atténuent.",
      "conceptExplanation": "Les figures d'amplification consistent à amplifier, renforcer, exagérer ou insister sur une idée. L'hyperbole consiste à exagérer une pensée, une idée : elle met en valeur, magnifie, glorifie, impressionne et émeut, grâce aux superlatifs, au lexique de l'intensité et de la quantité, à certains préfixes et suffixes comme maxi ou issime, et à la métaphore. La gradation est une suite de mots ou groupes de mots de même nature selon une progression (gradation ascendante) ou une régression (gradation descendante) ; elle amène progressivement l'idée qui constitue son point culminant afin de la mettre en valeur.\nLes figures d'atténuation consistent à atténuer l'expression d'une idée. La litote est une atténuation d'une idée pour la rendre plus expressive : elle peut traduire la pudeur, l'humilité ou la crainte de gêner. L'euphémisme est un adoucissement de l'expression d'une réalité grossière ou brutale : il permet de respecter les règles de bienséance et de ne pas choquer.",
      "keyRule": "Amplifier : hyperbole (exagérer) et gradation (progresser vers un point culminant) ; atténuer : litote (dire moins pour suggérer plus) et euphémisme (adoucir une réalité brutale).",
      "formulas": [],
      "workedExample": {
        "title": "Repérer une hyperbole chez Bernard Dadié",
        "statement": "Dans l'extrait de « Je vous remercie mon Dieu » de Bernard Dadié, repère une hyperbole : « Trente-six épées ont transpercé mon coeur ».",
        "methodSteps": [
          "On lit le vers : trente-six épées auraient transpercé un seul coeur.",
          "Le nombre et l'image dépassent la réalité possible : l'idée de la douleur est exagérée.",
          "L'exagération sert à mettre en valeur l'intensité de la souffrance exprimée.",
          "La figure est donc une hyperbole."
        ],
        "conclusion": "L'exagération de la douleur par les trente-six épées fait de ce vers une hyperbole."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "definition",
          "stepTitle": "Les figures d'amplification",
          "stepTheme": "Les figures d'amplification",
          "stepBadge": "Les figures d'amplification",
          "paragraphText": "• Figures d'amplification : figures qui consistent à amplifier, renforcer, exagérer ou insister sur une idée.\nL'hyperbole et la gradation en font partie.",
          "exercise": {
            "id": "terminale_a1_francais_pl_l05_figures_style_p02_q1",
            "type": "mcq",
            "prompt": "Les figures d'amplification consistent à :",
            "options": [
              "Atténuer l'expression d'une idée",
              "Amplifier, renforcer, exagérer ou insister sur une idée",
              "Opposer deux idées dans une phrase",
              "Réorganiser la syntaxe d'une phrase"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Les figures d'amplification, comme l'hyperbole et la gradation, amplifient, renforcent, exagèrent ou insistent sur une idée."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "definition",
          "stepTitle": "L'hyperbole",
          "stepTheme": "L'hyperbole",
          "stepBadge": "L'hyperbole",
          "paragraphText": "• Hyperbole : figure qui consiste à exagérer une pensée, une idée.\nExemples : « Je suis mort de honte », « Je t'ai appelé mille fois », « Elle a versé un torrent de larmes ».",
          "exercise": {
            "id": "terminale_a1_francais_pl_l05_figures_style_p02_q2",
            "type": "mcq",
            "prompt": "L'hyperbole consiste à :",
            "options": [
              "Dire le contraire de ce que l'on pense",
              "Associer deux termes contradictoires",
              "Exagérer une pensée ou une idée",
              "Répéter un mot en début de phrase"
            ],
            "correctAnswerIndex": 2,
            "explanation": "L'hyperbole exagère une pensée ou une idée, pour mettre en valeur, impressionner et émouvoir."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "propriete",
          "stepTitle": "Les procédés de l'hyperbole",
          "stepTheme": "Les procédés de l'hyperbole",
          "stepBadge": "Les procédés de l'hyperbole",
          "paragraphText": "L'hyperbole utilise les superlatifs absolus et relatifs, le lexique de l'intensité et de la quantité, certains préfixes et suffixes comme maxi et issime, et la métaphore.\nExemple : « Cette femme est sublimissime », avec le suffixe issime.",
          "exercise": {
            "id": "terminale_a1_francais_pl_l05_figures_style_p02_q3",
            "type": "mcq",
            "prompt": "Parmi les procédés de l'hyperbole, on trouve :",
            "options": [
              "La négation du contraire",
              "Les termes minorants comme un peu",
              "La périphrase uniquement",
              "Les superlatifs et le suffixe issime"
            ],
            "correctAnswerIndex": 3,
            "explanation": "L'hyperbole s'appuie sur les superlatifs, le lexique de l'intensité et de la quantité, des préfixes et suffixes comme maxi- et -issime, et la métaphore."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "definition",
          "stepTitle": "La gradation",
          "stepTheme": "La gradation",
          "stepBadge": "La gradation",
          "paragraphText": "• Gradation : suite de mots ou groupes de mots de même nature selon une progression ou une régression.\nExemples : « Je suis perdu, je suis assassiné, on m'a coupé la gorge » (gradation ascendante) et la suite grimpé, glissé, tombé (gradation descendante).",
          "exercise": {
            "id": "terminale_a1_francais_pl_l05_figures_style_p02_q4",
            "type": "mcq",
            "prompt": "La gradation ascendante se reconnaît à :",
            "options": [
              "Une suite de mots de même nature en progression vers un point culminant",
              "Une suite de mots en régression constante",
              "Un seul mot répété sans changement",
              "L'absence de toute progression"
            ],
            "correctAnswerIndex": 0,
            "explanation": "La gradation suit une progression (ascendante) ou une régression (descendante) pour amener l'idée à son point culminant et la mettre en valeur."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "definition",
          "stepTitle": "La litote et l'euphémisme",
          "stepTheme": "La litote et l'euphémisme",
          "stepBadge": "La litote et l'euphémisme",
          "paragraphText": "• Litote : atténuation d'une idée pour la rendre plus expressive, par exemple « Ce n'est pas mal » pour dire que c'est très bien.\n• Euphémisme : adoucissement de l'expression d'une réalité grossière ou brutale, par exemple « Il nous a quitté hier » ou « Les non-voyants ».",
          "exercise": {
            "id": "terminale_a1_francais_pl_l05_figures_style_p02_q5",
            "type": "mcq",
            "prompt": "L'euphémisme se définit comme :",
            "options": [
              "Une exagération d'une réalité brutale",
              "Un adoucissement de l'expression d'une réalité grossière ou brutale",
              "Une atténuation par la négation du contraire",
              "Une progression vers un point culminant"
            ],
            "correctAnswerIndex": 1,
            "explanation": "L'euphémisme adoucit une réalité grossière ou brutale, pour respecter la bienséance et ne pas choquer."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "piege",
          "stepTitle": "Litote ou euphémisme",
          "stepTheme": "Litote ou euphémisme",
          "stepBadge": "Litote ou euphémisme",
          "paragraphText": "Piège : « Ce n'est pas mal » n'est pas un euphémisme.\nC'est une litote : on atténue l'idée en niant son contraire, pour la rendre plus expressive. L'euphémisme, lui, adoucit une réalité brutale, comme « Il nous a quitté hier » pour annoncer un décès.",
          "exercise": {
            "id": "terminale_a1_francais_pl_l05_figures_style_p02_q6",
            "type": "mcq",
            "prompt": "Dans « Ce n'est pas mal », employé pour dire que c'est très bien, la figure est :",
            "options": [
              "Un euphémisme",
              "Une hyperbole",
              "Une litote",
              "Une gradation"
            ],
            "correctAnswerIndex": 2,
            "explanation": "« Ce n'est pas mal » nie le contraire de ce que l'on veut dire (« c'est très bien ») : c'est une litote."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "exemple",
          "stepTitle": "Un torrent de larmes",
          "stepTheme": "Un torrent de larmes",
          "stepBadge": "Un torrent de larmes",
          "paragraphText": "Exemple d'hyperbole : « Elle a versé un torrent de larmes ».\nLa quantité de larmes est exagérée par l'image du torrent, ce qui impressionne et émeut le lecteur.",
          "exercise": {
            "id": "terminale_a1_francais_pl_l05_figures_style_p02_q7",
            "type": "mcq",
            "prompt": "Dans « Elle a versé un torrent de larmes », la figure est :",
            "options": [
              "Une litote",
              "Un euphémisme",
              "Une synecdoque",
              "Une hyperbole"
            ],
            "correctAnswerIndex": 3,
            "explanation": "La quantité de larmes est exagérée par l'image du torrent : c'est une hyperbole, qui passe ici par une métaphore de quantité."
          }
        },
        {
          "stepNumber": 8,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier amplification et atténuation",
          "stepTheme": "Retenir : relier amplification et atténuation",
          "stepBadge": "Retenir : relier amplification et atténuation",
          "paragraphText": "Certaines figures grossissent l'idée, d'autres l'adoucissent.\nAvant de continuer, vérifie que tu sais relier chaque figure à sa définition, de tête.",
          "exercise": {
            "id": "terminale_a1_francais_pl_l05_figures_style_p02_relier",
            "type": "match",
            "prompt": "Figures d'amplification et d'atténuation : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "Hyperbole",
                "right": "Exagérer une idée"
              },
              {
                "left": "Gradation",
                "right": "Progression vers un point culminant"
              },
              {
                "left": "« Ce n'est pas mal »",
                "right": "Litote"
              },
              {
                "left": "Euphémisme",
                "right": "Adoucir une réalité brutale"
              }
            ],
            "explanation": "L'hyperbole exagère (« un torrent de larmes ») ; la gradation fait progresser des mots de même nature. La litote dit moins pour suggérer plus : « Ce n'est pas mal » veut dire « c'est très bien ». L'euphémisme adoucit une réalité brutale."
          }
        }
      ],
      "exercises": [
        {
          "id": "terminale_a1_francais_pl_l05_figures_style_p02_q1",
          "type": "mcq",
          "prompt": "Les figures d'amplification consistent à :",
          "options": [
            "Atténuer l'expression d'une idée",
            "Amplifier, renforcer, exagérer ou insister sur une idée",
            "Opposer deux idées dans une phrase",
            "Réorganiser la syntaxe d'une phrase"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Les figures d'amplification, comme l'hyperbole et la gradation, amplifient, renforcent, exagèrent ou insistent sur une idée."
        },
        {
          "id": "terminale_a1_francais_pl_l05_figures_style_p02_q2",
          "type": "mcq",
          "prompt": "L'hyperbole consiste à :",
          "options": [
            "Dire le contraire de ce que l'on pense",
            "Associer deux termes contradictoires",
            "Exagérer une pensée ou une idée",
            "Répéter un mot en début de phrase"
          ],
          "correctAnswerIndex": 2,
          "explanation": "L'hyperbole exagère une pensée ou une idée, pour mettre en valeur, impressionner et émouvoir."
        },
        {
          "id": "terminale_a1_francais_pl_l05_figures_style_p02_q3",
          "type": "mcq",
          "prompt": "Parmi les procédés de l'hyperbole, on trouve :",
          "options": [
            "La négation du contraire",
            "Les termes minorants comme un peu",
            "La périphrase uniquement",
            "Les superlatifs et le suffixe issime"
          ],
          "correctAnswerIndex": 3,
          "explanation": "L'hyperbole s'appuie sur les superlatifs, le lexique de l'intensité et de la quantité, des préfixes et suffixes comme maxi- et -issime, et la métaphore."
        },
        {
          "id": "terminale_a1_francais_pl_l05_figures_style_p02_q4",
          "type": "mcq",
          "prompt": "La gradation ascendante se reconnaît à :",
          "options": [
            "Une suite de mots de même nature en progression vers un point culminant",
            "Une suite de mots en régression constante",
            "Un seul mot répété sans changement",
            "L'absence de toute progression"
          ],
          "correctAnswerIndex": 0,
          "explanation": "La gradation suit une progression (ascendante) ou une régression (descendante) pour amener l'idée à son point culminant et la mettre en valeur."
        },
        {
          "id": "terminale_a1_francais_pl_l05_figures_style_p02_q5",
          "type": "mcq",
          "prompt": "L'euphémisme se définit comme :",
          "options": [
            "Une exagération d'une réalité brutale",
            "Un adoucissement de l'expression d'une réalité grossière ou brutale",
            "Une atténuation par la négation du contraire",
            "Une progression vers un point culminant"
          ],
          "correctAnswerIndex": 1,
          "explanation": "L'euphémisme adoucit une réalité grossière ou brutale, pour respecter la bienséance et ne pas choquer."
        },
        {
          "id": "terminale_a1_francais_pl_l05_figures_style_p02_q6",
          "type": "mcq",
          "prompt": "Dans « Ce n'est pas mal », employé pour dire que c'est très bien, la figure est :",
          "options": [
            "Un euphémisme",
            "Une hyperbole",
            "Une litote",
            "Une gradation"
          ],
          "correctAnswerIndex": 2,
          "explanation": "« Ce n'est pas mal » nie le contraire de ce que l'on veut dire (« c'est très bien ») : c'est une litote."
        },
        {
          "id": "terminale_a1_francais_pl_l05_figures_style_p02_q7",
          "type": "mcq",
          "prompt": "Dans « Elle a versé un torrent de larmes », la figure est :",
          "options": [
            "Une litote",
            "Un euphémisme",
            "Une synecdoque",
            "Une hyperbole"
          ],
          "correctAnswerIndex": 3,
          "explanation": "La quantité de larmes est exagérée par l'image du torrent : c'est une hyperbole, qui passe ici par une métaphore de quantité."
        },
        {
          "id": "terminale_a1_francais_pl_l05_figures_style_p02_relier",
          "type": "match",
          "prompt": "Figures d'amplification et d'atténuation : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "Hyperbole",
              "right": "Exagérer une idée"
            },
            {
              "left": "Gradation",
              "right": "Progression vers un point culminant"
            },
            {
              "left": "« Ce n'est pas mal »",
              "right": "Litote"
            },
            {
              "left": "Euphémisme",
              "right": "Adoucir une réalité brutale"
            }
          ],
          "explanation": "L'hyperbole exagère (« un torrent de larmes ») ; la gradation fait progresser des mots de même nature. La litote dit moins pour suggérer plus : « Ce n'est pas mal » veut dire « c'est très bien ». L'euphémisme adoucit une réalité brutale."
        }
      ]
    },
    {
      "id": "terminale_a1_francais_pl_l05_figures_style_p03",
      "order": 3,
      "title": "Les figures d'opposition et de construction",
      "summary": "Reconnaître oxymore et antithèse, qui opposent, puis anaphore et chiasme, qui construisent la phrase.",
      "conceptExplanation": "Les figures d'opposition établissent un rapport d'opposition entre deux ou plusieurs éléments distincts. L'oxymore consiste à associer deux termes contradictoires dans une même expression, comme « Cette obscure clarté qui tombe des étoiles » de Corneille. L'antithèse consiste à rapprocher deux idées ou deux expressions fortement opposées dans une ou plusieurs phrases.\nLes figures de construction portent sur la réorganisation de la syntaxe. L'anaphore est la répétition d'un mot ou d'une expression en début de vers ou de phrases successifs : c'est une forme d'insistance pour attirer l'attention du lecteur sur l'objet visé. Le chiasme dispose deux groupes de mots qui se répondent dans un ordre inversé (structure A B B A), comme « Plus l'offenseur est cher et plus grande est l'offense » ; c'est aussi une forme d'insistance.",
      "keyRule": "Opposition : deux éléments contradictoires rapprochés (oxymore dans une même expression, antithèse entre idées) ; construction : la syntaxe est réorganisée (anaphore en début de phrases, chiasme en croisement A B B A).",
      "formulas": [],
      "workedExample": {
        "title": "Identifier un oxymore chez Corneille",
        "statement": "Analyse la figure dans ce vers de Pierre Corneille : « Cette obscure clarté qui tombe des étoiles ».",
        "methodSteps": [
          "On repère deux termes dans la même expression : obscure et clarté.",
          "Ces deux termes sont contradictoires : l'obscurité s'oppose à la clarté.",
          "Leur association dans une même expression crée un effet de surprise.",
          "Il s'agit donc d'un oxymore."
        ],
        "conclusion": "Deux termes contradictoires associés dans une même expression forment un oxymore."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "definition",
          "stepTitle": "Les figures d'opposition",
          "stepTheme": "Les figures d'opposition",
          "stepBadge": "Les figures d'opposition",
          "paragraphText": "• Figures d'opposition : figures qui établissent un rapport d'opposition entre deux ou plusieurs éléments distincts.\nL'oxymore et l'antithèse en font partie.",
          "exercise": {
            "id": "terminale_a1_francais_pl_l05_figures_style_p03_q1",
            "type": "mcq",
            "prompt": "Les figures d'opposition établissent :",
            "options": [
              "Un rapport d'analogie entre deux réalités",
              "Un rapport d'opposition entre deux ou plusieurs éléments distincts",
              "Une progression vers un point culminant",
              "Une atténuation de l'idée"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Les figures d'opposition, comme l'oxymore et l'antithèse, établissent un rapport d'opposition entre des éléments distincts."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "definition",
          "stepTitle": "L'oxymore",
          "stepTheme": "L'oxymore",
          "stepBadge": "L'oxymore",
          "paragraphText": "• Oxymore : association de deux termes contradictoires dans une même expression.\nExemples : « Cette obscure clarté qui tombe des étoiles » (Corneille) et « Le soleil noir de la mélancolie » (Nerval).",
          "exercise": {
            "id": "terminale_a1_francais_pl_l05_figures_style_p03_q2",
            "type": "mcq",
            "prompt": "L'oxymore consiste à :",
            "options": [
              "Rapprocher deux idées opposées dans plusieurs phrases",
              "Répéter un mot en début de vers successifs",
              "Associer deux termes contradictoires dans une même expression",
              "Exagérer une idée"
            ],
            "correctAnswerIndex": 2,
            "explanation": "L'oxymore associe deux termes contradictoires, comme obscure et clarté, dans une même expression."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "definition",
          "stepTitle": "L'antithèse",
          "stepTheme": "L'antithèse",
          "stepBadge": "L'antithèse",
          "paragraphText": "• Antithèse : procédé qui consiste à rapprocher deux idées ou deux expressions fortement opposées dans une ou plusieurs phrases.\nExemple : « Un homme qui me hait près d'un homme qui m'aime », où haïr et aimer s'opposent.",
          "exercise": {
            "id": "terminale_a1_francais_pl_l05_figures_style_p03_q3",
            "type": "mcq",
            "prompt": "L'antithèse consiste à rapprocher :",
            "options": [
              "Deux idées ou expressions fortement opposées",
              "Un mot et son contraire atténué",
              "La partie et le tout",
              "Des mots de même nature en progression"
            ],
            "correctAnswerIndex": 0,
            "explanation": "L'antithèse rapproche deux idées ou expressions fortement opposées, dans une ou plusieurs phrases."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "definition",
          "stepTitle": "L'anaphore",
          "stepTheme": "L'anaphore",
          "stepBadge": "L'anaphore",
          "paragraphText": "• Anaphore : répétition d'un mot ou d'une expression en début de vers ou de phrases successifs.\nExemple : « Afrique mon Afrique, Afrique des fiers guerriers, Afrique que chante ma grand-mère » (David Diop), insistance sur le continent africain.",
          "exercise": {
            "id": "terminale_a1_francais_pl_l05_figures_style_p03_q4",
            "type": "mcq",
            "prompt": "L'anaphore est la répétition d'un mot ou d'une expression :",
            "options": [
              "En fin de chaque phrase uniquement",
              "Au milieu d'un seul vers",
              "Dans une même expression contradictoire",
              "En début de vers ou de phrases successifs"
            ],
            "correctAnswerIndex": 3,
            "explanation": "L'anaphore répète un mot en début de vers ou de phrases successifs : c'est une forme d'insistance sur l'objet visé."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "definition",
          "stepTitle": "Le chiasme : un croisement A B B A",
          "stepTheme": "Le chiasme : un croisement A B B A",
          "stepBadge": "Le chiasme : un croisement A B B A",
          "paragraphText": "• Chiasme : deux groupes de mots qui se répondent dans un ordre inversé (structure A B B A) ; c'est une forme d'insistance.\nExemple : « Plus l'offenseur est cher et plus grande est l'offense ». À ne pas confondre avec la reprise en chaîne du dernier mot d'un groupe au début du suivant (« Le sang de ta sueur, la sueur de ton travail, le travail de l'esclavage… »), appelée concaténation.",
          "exercise": {
            "id": "terminale_a1_francais_pl_l05_figures_style_p03_q5",
            "type": "mcq",
            "prompt": "Le chiasme est :",
            "options": [
              "Un croisement de deux groupes de mots qui se répondent en ordre inversé (A B B A)",
              "La négation du contraire de ce que l'on veut dire",
              "La personnification d'une idée abstraite",
              "L'adoucissement d'une réalité brutale"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Le chiasme croise les termes : cher / grande, offenseur / offense, selon le schéma A B B A."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "piege",
          "stepTitle": "Oxymore ou antithèse",
          "stepTheme": "Oxymore ou antithèse",
          "stepBadge": "Oxymore ou antithèse",
          "paragraphText": "Piège : « Cocody est tout petit. C'est là sa vraie grandeur » n'est pas un oxymore.\nPetit et grandeur s'opposent d'une phrase à l'autre, et non dans une même expression : c'est une antithèse.",
          "exercise": {
            "id": "terminale_a1_francais_pl_l05_figures_style_p03_q6",
            "type": "mcq",
            "prompt": "Dans « Cocody est tout petit. C'est là sa vraie grandeur », la figure est :",
            "options": [
              "Un oxymore",
              "Une antithèse",
              "Une anaphore",
              "Un chiasme"
            ],
            "correctAnswerIndex": 1,
            "explanation": "L'opposition petit contre grandeur se déploie entre deux phrases : antithèse. L'oxymore associe les contraires dans une même expression."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "exemple",
          "stepTitle": "Paris outragé, Paris brisé",
          "stepTheme": "Paris outragé, Paris brisé",
          "stepBadge": "Paris outragé, Paris brisé",
          "paragraphText": "Exemple : « Paris outragé ! Paris brisé ! Paris martyrisé ! Mais Paris libéré ! » (de Gaulle, 1944).\nLe mot Paris est répété en début de phrases successives pour insister.",
          "exercise": {
            "id": "terminale_a1_francais_pl_l05_figures_style_p03_q7",
            "type": "mcq",
            "prompt": "Dans « Paris outragé ! Paris brisé ! Paris martyrisé ! Mais Paris libéré ! », la figure de construction est :",
            "options": [
              "Le chiasme",
              "La litote",
              "L'anaphore",
              "La métonymie"
            ],
            "correctAnswerIndex": 2,
            "explanation": "Paris est répété en début de phrases successives : c'est une anaphore."
          }
        },
        {
          "stepNumber": 8,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier opposition et construction",
          "stepTheme": "Retenir : relier opposition et construction",
          "stepBadge": "Retenir : relier opposition et construction",
          "paragraphText": "Certaines figures opposent, d'autres réorganisent la phrase.\nAvant de continuer, vérifie que tu sais relier chaque figure à sa définition, de tête.",
          "exercise": {
            "id": "terminale_a1_francais_pl_l05_figures_style_p03_relier",
            "type": "match",
            "prompt": "Figures d'opposition et de construction : relie chaque figure à sa définition.",
            "pairs": [
              {
                "left": "Oxymore",
                "right": "Termes contraires dans une même expression"
              },
              {
                "left": "Antithèse",
                "right": "Idées fortement opposées rapprochées"
              },
              {
                "left": "Anaphore",
                "right": "Répétition en début de vers ou de phrase"
              },
              {
                "left": "Chiasme",
                "right": "Structure croisée A B B A"
              }
            ],
            "explanation": "L'oxymore unit deux termes contradictoires dans une même expression (« obscure clarté ») ; l'antithèse oppose des idées, parfois d'une phrase à l'autre. L'anaphore répète un mot en tête de vers ou de phrases. Le chiasme croise les termes : A B B A."
          }
        }
      ],
      "exercises": [
        {
          "id": "terminale_a1_francais_pl_l05_figures_style_p03_q1",
          "type": "mcq",
          "prompt": "Les figures d'opposition établissent :",
          "options": [
            "Un rapport d'analogie entre deux réalités",
            "Un rapport d'opposition entre deux ou plusieurs éléments distincts",
            "Une progression vers un point culminant",
            "Une atténuation de l'idée"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Les figures d'opposition, comme l'oxymore et l'antithèse, établissent un rapport d'opposition entre des éléments distincts."
        },
        {
          "id": "terminale_a1_francais_pl_l05_figures_style_p03_q2",
          "type": "mcq",
          "prompt": "L'oxymore consiste à :",
          "options": [
            "Rapprocher deux idées opposées dans plusieurs phrases",
            "Répéter un mot en début de vers successifs",
            "Associer deux termes contradictoires dans une même expression",
            "Exagérer une idée"
          ],
          "correctAnswerIndex": 2,
          "explanation": "L'oxymore associe deux termes contradictoires, comme obscure et clarté, dans une même expression."
        },
        {
          "id": "terminale_a1_francais_pl_l05_figures_style_p03_q3",
          "type": "mcq",
          "prompt": "L'antithèse consiste à rapprocher :",
          "options": [
            "Deux idées ou expressions fortement opposées",
            "Un mot et son contraire atténué",
            "La partie et le tout",
            "Des mots de même nature en progression"
          ],
          "correctAnswerIndex": 0,
          "explanation": "L'antithèse rapproche deux idées ou expressions fortement opposées, dans une ou plusieurs phrases."
        },
        {
          "id": "terminale_a1_francais_pl_l05_figures_style_p03_q4",
          "type": "mcq",
          "prompt": "L'anaphore est la répétition d'un mot ou d'une expression :",
          "options": [
            "En fin de chaque phrase uniquement",
            "Au milieu d'un seul vers",
            "Dans une même expression contradictoire",
            "En début de vers ou de phrases successifs"
          ],
          "correctAnswerIndex": 3,
          "explanation": "L'anaphore répète un mot en début de vers ou de phrases successifs : c'est une forme d'insistance sur l'objet visé."
        },
        {
          "id": "terminale_a1_francais_pl_l05_figures_style_p03_q5",
          "type": "mcq",
          "prompt": "Le chiasme est :",
          "options": [
            "Un croisement de deux groupes de mots qui se répondent en ordre inversé (A B B A)",
            "La négation du contraire de ce que l'on veut dire",
            "La personnification d'une idée abstraite",
            "L'adoucissement d'une réalité brutale"
          ],
          "correctAnswerIndex": 0,
          "explanation": "Le chiasme croise les termes : cher / grande, offenseur / offense, selon le schéma A B B A."
        },
        {
          "id": "terminale_a1_francais_pl_l05_figures_style_p03_q6",
          "type": "mcq",
          "prompt": "Dans « Cocody est tout petit. C'est là sa vraie grandeur », la figure est :",
          "options": [
            "Un oxymore",
            "Une antithèse",
            "Une anaphore",
            "Un chiasme"
          ],
          "correctAnswerIndex": 1,
          "explanation": "L'opposition petit contre grandeur se déploie entre deux phrases : antithèse. L'oxymore associe les contraires dans une même expression."
        },
        {
          "id": "terminale_a1_francais_pl_l05_figures_style_p03_q7",
          "type": "mcq",
          "prompt": "Dans « Paris outragé ! Paris brisé ! Paris martyrisé ! Mais Paris libéré ! », la figure de construction est :",
          "options": [
            "Le chiasme",
            "La litote",
            "L'anaphore",
            "La métonymie"
          ],
          "correctAnswerIndex": 2,
          "explanation": "Paris est répété en début de phrases successives : c'est une anaphore."
        },
        {
          "id": "terminale_a1_francais_pl_l05_figures_style_p03_relier",
          "type": "match",
          "prompt": "Figures d'opposition et de construction : relie chaque figure à sa définition.",
          "pairs": [
            {
              "left": "Oxymore",
              "right": "Termes contraires dans une même expression"
            },
            {
              "left": "Antithèse",
              "right": "Idées fortement opposées rapprochées"
            },
            {
              "left": "Anaphore",
              "right": "Répétition en début de vers ou de phrase"
            },
            {
              "left": "Chiasme",
              "right": "Structure croisée A B B A"
            }
          ],
          "explanation": "L'oxymore unit deux termes contradictoires dans une même expression (« obscure clarté ») ; l'antithèse oppose des idées, parfois d'une phrase à l'autre. L'anaphore répète un mot en tête de vers ou de phrases. Le chiasme croise les termes : A B B A."
        }
      ]
    },
    {
      "id": "terminale_a1_francais_pl_l05_figures_style_p04",
      "order": 4,
      "title": "Identifier les figures de style en contexte",
      "summary": "Identifier chaque figure dans une phrase, en repérant d'abord son procédé.",
      "conceptExplanation": "Voici douze phrases classées selon les familles étudiées. Les figures d'image : « Elle a des cheveux de soie » est une métaphore ; « Le temps est un grand consolateur » est une allégorie ; « Rabat organise les festivités » et « Paris s'éveille » sont des métonymies. Les figures d'amplification et d'atténuation : « Une avalanche de cadeaux » est une hyperbole ; « Le feu a brûlé des arbustes, des champs, puis la colline entière » est une gradation ascendante ; « Il n'est plus » est un euphémisme ; « Ce n'est pas mauvais » est une litote.\nLes figures d'opposition et de construction : « Le soleil noir de la mélancolie » est un oxymore ; « Un homme qui me hait près d'un homme qui m'aime » est une antithèse ; la répétition de Paris en début de phrases est une anaphore ; « Plus l'offenseur est cher et plus grande est l'offense » est un chiasme. Identifier une figure suppose donc de repérer d'abord son procédé : image, exagération, atténuation, opposition ou construction.",
      "keyRule": "Pour identifier une figure, cherche d'abord le procédé : image sans outil, substitution, exagération, atténuation, opposition ou répétition organisée.",
      "formulas": [],
      "workedExample": {
        "title": "Classer deux phrases",
        "statement": "Identifie les figures dans : « Une avalanche de cadeaux » et « Il n'est plus ».",
        "methodSteps": [
          "Première phrase : la quantité de cadeaux est exagérée par l'image de l'avalanche, qui amplifie l'idée.",
          "C'est donc une hyperbole, figure d'amplification.",
          "Deuxième phrase : la mort est dite de façon adoucie, sans le mot brutal.",
          "C'est donc un euphémisme, figure d'atténuation."
        ],
        "conclusion": "« Une avalanche de cadeaux » : hyperbole (la quantité est exagérée). « Il n'est plus » : euphémisme (la mort est dite avec douceur)."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "exemple",
          "stepTitle": "Des cheveux de soie",
          "stepTheme": "Des cheveux de soie",
          "stepBadge": "Des cheveux de soie",
          "paragraphText": "« Elle a des cheveux de soie » est une métaphore.\nLes cheveux sont assimilés à la soie, sans outil de comparaison et au sens figuré.",
          "exercise": {
            "id": "terminale_a1_francais_pl_l05_figures_style_p04_q1",
            "type": "mcq",
            "prompt": "Dans « Elle a des cheveux de soie », la figure est :",
            "options": [
              "Une allégorie",
              "Une métaphore",
              "Une métonymie",
              "Une litote"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Les cheveux sont assimilés à la soie sans outil de comparaison : c'est une métaphore."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "exemple",
          "stepTitle": "Le temps consolateur",
          "stepTheme": "Le temps consolateur",
          "stepBadge": "Le temps consolateur",
          "paragraphText": "« Le temps est un grand consolateur » est une allégorie.\nLe temps, idée abstraite, reçoit un comportement humain : consoler.",
          "exercise": {
            "id": "terminale_a1_francais_pl_l05_figures_style_p04_q2",
            "type": "mcq",
            "prompt": "Dans « Le temps est un grand consolateur », la figure est :",
            "options": [
              "Une hyperbole",
              "Une antithèse",
              "Une allégorie",
              "Un euphémisme"
            ],
            "correctAnswerIndex": 2,
            "explanation": "Le temps, idée abstraite, est personnifié : il console comme un humain. C'est une allégorie."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "exemple",
          "stepTitle": "Rabat organise les festivités",
          "stepTheme": "Rabat organise les festivités",
          "stepBadge": "Rabat organise les festivités",
          "paragraphText": "« Rabat organise les festivités à l'occasion de la fête du trône » est une métonymie.\nLa capitale, Rabat, remplace les autorités qui y siègent et qui organisent réellement les festivités.",
          "exercise": {
            "id": "terminale_a1_francais_pl_l05_figures_style_p04_q3",
            "type": "mcq",
            "prompt": "Dans « Rabat organise les festivités », la figure est :",
            "options": [
              "Une métonymie",
              "Une gradation",
              "Un oxymore",
              "Une anaphore"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Le lieu (Rabat) remplace les personnes qui y agissent, par un lien logique : c'est une métonymie."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "definition",
          "stepTitle": "Repérer le procédé avant le nom",
          "stepTheme": "Repérer le procédé avant le nom",
          "stepBadge": "Repérer le procédé avant le nom",
          "paragraphText": "Méthode tirée de l'ensemble des séances : avant de nommer la figure, repère le procédé à l'oeuvre.\nImage sans outil de comparaison, substitution logique, exagération, atténuation, opposition ou répétition organisée : chaque procédé renvoie à une famille précise.",
          "exercise": {
            "id": "terminale_a1_francais_pl_l05_figures_style_p04_q4",
            "type": "mcq",
            "prompt": "Pour identifier une figure de style, la première étape consiste à :",
            "options": [
              "Compter les syllabes du vers",
              "Traduire la phrase dans une autre langue",
              "Supprimer toutes les images",
              "Repérer le procédé : image, substitution, exagération, atténuation, opposition ou construction"
            ],
            "correctAnswerIndex": 3,
            "explanation": "La démarche des trois séances part toujours du procédé : c'est lui qui permet de nommer la figure sans la confondre avec une autre."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "piege",
          "stepTitle": "Ce n'est pas mauvais",
          "stepTheme": "Ce n'est pas mauvais",
          "stepBadge": "Ce n'est pas mauvais",
          "paragraphText": "Piège : « Ce n'est pas mauvais » ressemble à une simple négation.\nC'est en fait une litote : on atténue l'idée en niant son contraire, pour suggérer qu'en réalité c'est bien, voire très bien.",
          "exercise": {
            "id": "terminale_a1_francais_pl_l05_figures_style_p04_q5",
            "type": "mcq",
            "prompt": "Dans « Ce n'est pas mauvais », employé pour dire que c'est bon, la figure est :",
            "options": [
              "Un euphémisme",
              "Une litote",
              "Une hyperbole",
              "Une synecdoque"
            ],
            "correctAnswerIndex": 1,
            "explanation": "On nie le contraire de ce que l'on pense pour atténuer l'éloge : c'est une litote."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "exemple",
          "stepTitle": "Le feu et la colline entière",
          "stepTheme": "Le feu et la colline entière",
          "stepBadge": "Le feu et la colline entière",
          "paragraphText": "« Le feu a brûlé des arbustes, des champs, puis la colline entière » est une gradation ascendante.\nLes éléments brûlés grandissent progressivement : arbustes, champs, puis la colline entière, point culminant.",
          "exercise": {
            "id": "terminale_a1_francais_pl_l05_figures_style_p04_q6",
            "type": "mcq",
            "prompt": "Dans « Le feu a brûlé des arbustes, des champs, puis la colline entière », la figure est :",
            "options": [
              "Une gradation ascendante",
              "Une gradation descendante",
              "Une antithèse",
              "Un chiasme"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Arbustes, champs, colline entière : une suite de même nature en progression vers un point culminant, c'est une gradation ascendante."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "exemple",
          "stepTitle": "Plus l'offenseur est cher",
          "stepTheme": "Plus l'offenseur est cher",
          "stepBadge": "Plus l'offenseur est cher",
          "paragraphText": "« Plus l'offenseur est cher et plus grande est l'offense » (Corneille) est un chiasme.\nLes termes se croisent d'une proposition à l'autre (cher / grande, offenseur / offense), en forme d'insistance.",
          "exercise": {
            "id": "terminale_a1_francais_pl_l05_figures_style_p04_q7",
            "type": "mcq",
            "prompt": "Dans « Plus l'offenseur est cher et plus grande est l'offense », la figure est :",
            "options": [
              "Une anaphore",
              "Une métaphore",
              "Une allégorie",
              "Un chiasme"
            ],
            "correctAnswerIndex": 3,
            "explanation": "Les termes se répondent en ordre inversé (A B B A) : c'est un chiasme."
          }
        },
        {
          "stepNumber": 8,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier les figures en contexte",
          "stepTheme": "Retenir : relier les figures en contexte",
          "stepBadge": "Retenir : relier les figures en contexte",
          "paragraphText": "Pour nommer une figure, on repère d'abord le procédé.\nAvant de continuer, vérifie que tu sais relier chaque phrase à sa figure, de tête.",
          "exercise": {
            "id": "terminale_a1_francais_pl_l05_figures_style_p04_relier",
            "type": "match",
            "prompt": "Identifier les figures de style en contexte : relie chaque phrase à sa figure.",
            "pairs": [
              {
                "left": "« Elle a des cheveux de soie »",
                "right": "Métaphore"
              },
              {
                "left": "« Le temps est un grand consolateur »",
                "right": "Allégorie"
              },
              {
                "left": "« des arbustes, des champs, puis la colline entière »",
                "right": "Gradation ascendante"
              },
              {
                "left": "« Plus l'offenseur est cher et plus grande est l'offense »",
                "right": "Chiasme"
              }
            ],
            "explanation": "Les cheveux sont assimilés à la soie sans outil : métaphore. Le temps, idée abstraite, console : allégorie. Les éléments brûlés grandissent : gradation ascendante. Chez Corneille, offenseur / cher et grande / offense se croisent : chiasme."
          }
        }
      ],
      "exercises": [
        {
          "id": "terminale_a1_francais_pl_l05_figures_style_p04_q1",
          "type": "mcq",
          "prompt": "Dans « Elle a des cheveux de soie », la figure est :",
          "options": [
            "Une allégorie",
            "Une métaphore",
            "Une métonymie",
            "Une litote"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Les cheveux sont assimilés à la soie sans outil de comparaison : c'est une métaphore."
        },
        {
          "id": "terminale_a1_francais_pl_l05_figures_style_p04_q2",
          "type": "mcq",
          "prompt": "Dans « Le temps est un grand consolateur », la figure est :",
          "options": [
            "Une hyperbole",
            "Une antithèse",
            "Une allégorie",
            "Un euphémisme"
          ],
          "correctAnswerIndex": 2,
          "explanation": "Le temps, idée abstraite, est personnifié : il console comme un humain. C'est une allégorie."
        },
        {
          "id": "terminale_a1_francais_pl_l05_figures_style_p04_q3",
          "type": "mcq",
          "prompt": "Dans « Rabat organise les festivités », la figure est :",
          "options": [
            "Une métonymie",
            "Une gradation",
            "Un oxymore",
            "Une anaphore"
          ],
          "correctAnswerIndex": 0,
          "explanation": "Le lieu (Rabat) remplace les personnes qui y agissent, par un lien logique : c'est une métonymie."
        },
        {
          "id": "terminale_a1_francais_pl_l05_figures_style_p04_q4",
          "type": "mcq",
          "prompt": "Pour identifier une figure de style, la première étape consiste à :",
          "options": [
            "Compter les syllabes du vers",
            "Traduire la phrase dans une autre langue",
            "Supprimer toutes les images",
            "Repérer le procédé : image, substitution, exagération, atténuation, opposition ou construction"
          ],
          "correctAnswerIndex": 3,
          "explanation": "La démarche des trois séances part toujours du procédé : c'est lui qui permet de nommer la figure sans la confondre avec une autre."
        },
        {
          "id": "terminale_a1_francais_pl_l05_figures_style_p04_q5",
          "type": "mcq",
          "prompt": "Dans « Ce n'est pas mauvais », employé pour dire que c'est bon, la figure est :",
          "options": [
            "Un euphémisme",
            "Une litote",
            "Une hyperbole",
            "Une synecdoque"
          ],
          "correctAnswerIndex": 1,
          "explanation": "On nie le contraire de ce que l'on pense pour atténuer l'éloge : c'est une litote."
        },
        {
          "id": "terminale_a1_francais_pl_l05_figures_style_p04_q6",
          "type": "mcq",
          "prompt": "Dans « Le feu a brûlé des arbustes, des champs, puis la colline entière », la figure est :",
          "options": [
            "Une gradation ascendante",
            "Une gradation descendante",
            "Une antithèse",
            "Un chiasme"
          ],
          "correctAnswerIndex": 0,
          "explanation": "Arbustes, champs, colline entière : une suite de même nature en progression vers un point culminant, c'est une gradation ascendante."
        },
        {
          "id": "terminale_a1_francais_pl_l05_figures_style_p04_q7",
          "type": "mcq",
          "prompt": "Dans « Plus l'offenseur est cher et plus grande est l'offense », la figure est :",
          "options": [
            "Une anaphore",
            "Une métaphore",
            "Une allégorie",
            "Un chiasme"
          ],
          "correctAnswerIndex": 3,
          "explanation": "Les termes se répondent en ordre inversé (A B B A) : c'est un chiasme."
        },
        {
          "id": "terminale_a1_francais_pl_l05_figures_style_p04_relier",
          "type": "match",
          "prompt": "Identifier les figures de style en contexte : relie chaque phrase à sa figure.",
          "pairs": [
            {
              "left": "« Elle a des cheveux de soie »",
              "right": "Métaphore"
            },
            {
              "left": "« Le temps est un grand consolateur »",
              "right": "Allégorie"
            },
            {
              "left": "« des arbustes, des champs, puis la colline entière »",
              "right": "Gradation ascendante"
            },
            {
              "left": "« Plus l'offenseur est cher et plus grande est l'offense »",
              "right": "Chiasme"
            }
          ],
          "explanation": "Les cheveux sont assimilés à la soie sans outil : métaphore. Le temps, idée abstraite, console : allégorie. Les éléments brûlés grandissent : gradation ascendante. Chez Corneille, offenseur / cher et grande / offense se croisent : chiasme."
        }
      ]
    }
  ]
};
