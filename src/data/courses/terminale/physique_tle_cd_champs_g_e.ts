import type { CurriculumChapter } from '../../../lib/curriculum/types';

// Leçon reprise de ecole-ci.org — « Leçon 4 : Mouvements dans les champs g et E uniformes » (Terminale C/D ; format v2 : mini-leçons de 5 à 8 étapes).
// Source : https://lyc.ecole-ci.org/course/view.php?id=1339
export const PHYSIQUE_TLE_CD_L04_CHAMPS_G_E: CurriculumChapter = {
  "id": "terminale_c_physique_l04_champs_g_e",
  "subjectId": "physique_chimie",
  "gradeLevel": "terminale_c",
  "alsoForGrades": [
    "terminale_d"
  ],
  "order": 4,
  "title": "Leçon 4 : Mouvements dans les champs g et E uniformes",
  "summary": "Après la notion de champ uniforme, on établit les équations horaires et la trajectoire parabolique d'un projectile dans le champ de pesanteur, puis le mouvement d'une particule chargée dans un champ électrostatique uniforme et son application à l'oscilloscope.",
  "contentVersion": 2,
  "source": "https://lyc.ecole-ci.org/course/view.php?id=1339",
  "points": [
    {
      "id": "terminale_c_physique_l04_champs_g_e_p01",
      "order": 1,
      "title": "La notion de champ uniforme",
      "summary": "Un champ est uniforme si son vecteur a même direction, même sens et même intensité en tout point d'une région.",
      "conceptExplanation": "Un champ est uniforme dans une région de l'espace si les caractéristiques du vecteur-champ (direction, sens, intensité) sont les mêmes en tout point de cette région.\nDeux exemples structurent la leçon : dans une région au voisinage de la Terre, le champ de pesanteur g peut être considéré comme uniforme ; entre les armatures d'un condensateur plan chargé, le champ électrostatique E est uniforme.\nAttention : une norme constante ne suffit pas pour conclure à l'uniformité — il faut aussi la direction et le sens constants.",
      "keyRule": "Champ uniforme = vecteur-champ identique (direction, sens, intensité) en tout point de la région.",
      "formulas": [
        {
          "name": "Exemples de champs uniformes",
          "formula": "\\vec{g} \\text{ au voisinage de la Terre ; } \\vec{E} \\text{ entre les armatures d'un condensateur plan}",
          "note": "Les deux exemples de champs uniformes de la leçon."
        }
      ],
      "workedExample": {
        "title": "Vrai ou faux sur le champ uniforme",
        "statement": "« Un champ électrostatique E est uniforme si sa norme est constante » et « un champ est uniforme si ses caractéristiques sont les mêmes en tout point de l'espace » : vrai ou faux ?",
        "methodSteps": [
          "La première affirmation est fausse : la norme constante ne suffit pas.",
          "Il faut même direction, même sens et même valeur en tout point.",
          "La seconde affirmation est donc vraie."
        ],
        "conclusion": "La première affirmation est fausse : une norme constante ne suffit pas, la direction et le sens doivent aussi être les mêmes. La seconde est vraie : c'est la définition d'un champ uniforme."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "definition",
          "stepTitle": "La définition d'un champ uniforme",
          "stepTheme": "La définition d'un champ uniforme",
          "stepBadge": "La définition d'un champ uniforme",
          "paragraphText": "• Champ uniforme : champ dont le vecteur-champ a les mêmes caractéristiques (direction, sens, intensité) en tout point d'une région de l'espace.\nLes lignes de champ d'un champ uniforme sont des droites parallèles et équidistantes.",
          "exercise": {
            "id": "terminale_c_physique_l04_champs_g_e_p01_q1",
            "type": "mcq",
            "prompt": "Un champ est uniforme dans une région si son vecteur-champ y a, en tout point :",
            "options": [
              "Même direction, même sens et même intensité",
              "Seulement la même norme",
              "Seulement la même direction",
              "Une intensité proportionnelle à la distance"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Uniforme signifie que le vecteur-champ est le même partout : même direction, même sens et même intensité."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "piege",
          "stepTitle": "Piège : la norme constante ne suffit pas",
          "stepTheme": "Piège : la norme constante ne suffit pas",
          "stepBadge": "Piège : la norme constante ne suffit pas",
          "paragraphText": "L'affirmation « un champ électrostatique est uniforme si sa norme est constante » est fausse.\nUn champ peut garder la même norme en tout point tout en changeant de direction (par exemple autour d'une charge ponctuelle) : il n'est alors pas uniforme.",
          "exercise": {
            "id": "terminale_c_physique_l04_champs_g_e_p01_q2",
            "type": "mcq",
            "prompt": "« Un champ est uniforme si sa norme est constante » : cette affirmation est :",
            "options": [
              "Vraie",
              "Fausse : il faut aussi même direction et même sens en tout point",
              "Vraie seulement pour le champ de pesanteur",
              "Fausse car la norme doit varier"
            ],
            "correctAnswerIndex": 1,
            "explanation": "L'uniformité porte sur les trois caractéristiques du vecteur : une norme constante ne suffit pas."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "propriete",
          "stepTitle": "Le champ de pesanteur au voisinage de la Terre",
          "stepTheme": "Le champ de pesanteur au voisinage de la Terre",
          "stepBadge": "Le champ de pesanteur au voisinage de la Terre",
          "paragraphText": "À l'échelle d'une expérience locale, les variations du champ de pesanteur sont négligeables.\nOn le considère donc comme uniforme au voisinage de la Terre : vertical, dirigé vers le bas, d'intensité g constante.",
          "exercise": {
            "id": "terminale_c_physique_l04_champs_g_e_p01_q3",
            "type": "mcq",
            "prompt": "Au voisinage de la Terre, le champ de pesanteur peut être considéré comme :",
            "options": [
              "Nul",
              "Radial et variable",
              "Uniforme",
              "Horizontal"
            ],
            "correctAnswerIndex": 2,
            "explanation": "Localement, g garde même direction (verticale), même sens (vers le bas) et même intensité : il est uniforme."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "propriete",
          "stepTitle": "Le champ entre les armatures d'un condensateur plan",
          "stepTheme": "Le champ entre les armatures d'un condensateur plan",
          "stepBadge": "Le champ entre les armatures d'un condensateur plan",
          "paragraphText": "Entre les armatures d'un condensateur plan chargé, le champ électrostatique est uniforme.\nC'est le dispositif utilisé dans toute la suite de la leçon pour dévier les particules chargées, et dans l'oscilloscope.",
          "exercise": {
            "id": "terminale_c_physique_l04_champs_g_e_p01_q4",
            "type": "mcq",
            "prompt": "Le champ électrostatique est uniforme :",
            "options": [
              "Autour d'une charge ponctuelle",
              "Près d'un fil chargé",
              "Uniquement dans le vide",
              "Entre les armatures d'un condensateur plan chargé"
            ],
            "correctAnswerIndex": 3,
            "explanation": "Entre les armatures d'un condensateur plan chargé, le champ électrostatique est le même en tout point : il est uniforme."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "definition",
          "stepTitle": "Deux mouvements à comparer",
          "stepTheme": "Deux mouvements à comparer",
          "stepBadge": "Deux mouvements à comparer",
          "paragraphText": "Fil conducteur : le mouvement d'un projectile dans le champ de pesanteur uniforme est indépendant de sa masse.\nCe n'est pas le cas d'une particule chargée dans un champ électrostatique uniforme.",
          "exercise": {
            "id": "terminale_c_physique_l04_champs_g_e_p01_q5",
            "type": "mcq",
            "prompt": "Le mouvement indépendant de la masse de l'objet est celui :",
            "options": [
              "Du projectile dans le champ de pesanteur uniforme",
              "De la particule chargée dans le champ électrostatique",
              "Des deux",
              "D'aucun des deux"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Pour le projectile a = g ; pour la particule a = (q/m)·E, qui contient la masse."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "propriete",
          "stepTitle": "Le mouvement d'une particule chargée dépend de sa masse",
          "stepTheme": "Le mouvement d'une particule chargée dépend de sa masse",
          "stepBadge": "Le mouvement d'une particule chargée dépend de sa masse",
          "paragraphText": "Le mouvement du centre d'inertie d'une particule chargée dans un champ électrostatique dépend de sa masse.\nEn effet, son accélération a = (q/m)·E fait intervenir le rapport charge sur masse.",
          "exercise": {
            "id": "terminale_c_physique_l04_champs_g_e_p01_q6",
            "type": "mcq",
            "prompt": "Le mouvement d'une particule chargée dans un champ électrostatique uniforme dépend de sa masse car :",
            "options": [
              "Son poids est prépondérant",
              "Son accélération vaut (q/m)·E",
              "Le champ dépend de la masse",
              "Sa charge dépend de la masse"
            ],
            "correctAnswerIndex": 1,
            "explanation": "a = qE/m contient explicitement m au dénominateur : le mouvement dépend de la masse (et de la charge)."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier les idées clés",
          "stepTheme": "Retenir : relier les idées clés",
          "stepBadge": "Retenir : relier les idées clés",
          "paragraphText": "Cette mini-leçon a posé ce qu'est un champ uniforme et pourquoi g et E ne se comportent pas pareil.\nAvant de continuer, vérifie que tu sais relier chaque situation à ce qui la caractérise, de tête.",
          "exercise": {
            "id": "terminale_c_physique_l04_champs_g_e_p01_relier",
            "type": "match",
            "prompt": "Champs uniformes : relie chaque situation à ce qui la caractérise.",
            "pairs": [
              {
                "left": "Champ uniforme",
                "right": "Même direction, sens et intensité partout"
              },
              {
                "left": "Entre les armatures d'un condensateur plan",
                "right": "Champ électrostatique E uniforme"
              },
              {
                "left": "Projectile dans le champ g",
                "right": "Mouvement indépendant de la masse"
              },
              {
                "left": "Particule chargée dans le champ E",
                "right": "Mouvement qui dépend de q/m"
              }
            ],
            "explanation": "Un champ est uniforme si son vecteur est le même (direction, sens, intensité) en tout point ; c'est le cas de E entre les armatures d'un condensateur plan. Un projectile a une accélération g indépendante de sa masse, alors qu'une particule chargée a a = (q/m)·E."
          }
        }
      ],
      "exercises": [
        {
          "id": "terminale_c_physique_l04_champs_g_e_p01_q1",
          "type": "mcq",
          "prompt": "Un champ est uniforme dans une région si son vecteur-champ y a, en tout point :",
          "options": [
            "Même direction, même sens et même intensité",
            "Seulement la même norme",
            "Seulement la même direction",
            "Une intensité proportionnelle à la distance"
          ],
          "correctAnswerIndex": 0,
          "explanation": "Uniforme signifie que le vecteur-champ est le même partout : même direction, même sens et même intensité."
        },
        {
          "id": "terminale_c_physique_l04_champs_g_e_p01_q2",
          "type": "mcq",
          "prompt": "« Un champ est uniforme si sa norme est constante » : cette affirmation est :",
          "options": [
            "Vraie",
            "Fausse : il faut aussi même direction et même sens en tout point",
            "Vraie seulement pour le champ de pesanteur",
            "Fausse car la norme doit varier"
          ],
          "correctAnswerIndex": 1,
          "explanation": "L'uniformité porte sur les trois caractéristiques du vecteur : une norme constante ne suffit pas."
        },
        {
          "id": "terminale_c_physique_l04_champs_g_e_p01_q3",
          "type": "mcq",
          "prompt": "Au voisinage de la Terre, le champ de pesanteur peut être considéré comme :",
          "options": [
            "Nul",
            "Radial et variable",
            "Uniforme",
            "Horizontal"
          ],
          "correctAnswerIndex": 2,
          "explanation": "Localement, g garde même direction (verticale), même sens (vers le bas) et même intensité : il est uniforme."
        },
        {
          "id": "terminale_c_physique_l04_champs_g_e_p01_q4",
          "type": "mcq",
          "prompt": "Le champ électrostatique est uniforme :",
          "options": [
            "Autour d'une charge ponctuelle",
            "Près d'un fil chargé",
            "Uniquement dans le vide",
            "Entre les armatures d'un condensateur plan chargé"
          ],
          "correctAnswerIndex": 3,
          "explanation": "Entre les armatures d'un condensateur plan chargé, le champ électrostatique est le même en tout point : il est uniforme."
        },
        {
          "id": "terminale_c_physique_l04_champs_g_e_p01_q5",
          "type": "mcq",
          "prompt": "Le mouvement indépendant de la masse de l'objet est celui :",
          "options": [
            "Du projectile dans le champ de pesanteur uniforme",
            "De la particule chargée dans le champ électrostatique",
            "Des deux",
            "D'aucun des deux"
          ],
          "correctAnswerIndex": 0,
          "explanation": "Pour le projectile a = g ; pour la particule a = (q/m)·E, qui contient la masse."
        },
        {
          "id": "terminale_c_physique_l04_champs_g_e_p01_q6",
          "type": "mcq",
          "prompt": "Le mouvement d'une particule chargée dans un champ électrostatique uniforme dépend de sa masse car :",
          "options": [
            "Son poids est prépondérant",
            "Son accélération vaut (q/m)·E",
            "Le champ dépend de la masse",
            "Sa charge dépend de la masse"
          ],
          "correctAnswerIndex": 1,
          "explanation": "a = qE/m contient explicitement m au dénominateur : le mouvement dépend de la masse (et de la charge)."
        },
        {
          "id": "terminale_c_physique_l04_champs_g_e_p01_relier",
          "type": "match",
          "prompt": "Champs uniformes : relie chaque situation à ce qui la caractérise.",
          "pairs": [
            {
              "left": "Champ uniforme",
              "right": "Même direction, sens et intensité partout"
            },
            {
              "left": "Entre les armatures d'un condensateur plan",
              "right": "Champ électrostatique E uniforme"
            },
            {
              "left": "Projectile dans le champ g",
              "right": "Mouvement indépendant de la masse"
            },
            {
              "left": "Particule chargée dans le champ E",
              "right": "Mouvement qui dépend de q/m"
            }
          ],
          "explanation": "Un champ est uniforme si son vecteur est le même (direction, sens, intensité) en tout point ; c'est le cas de E entre les armatures d'un condensateur plan. Un projectile a une accélération g indépendante de sa masse, alors qu'une particule chargée a a = (q/m)·E."
        }
      ]
    },
    {
      "id": "terminale_c_physique_l04_champs_g_e_p02",
      "order": 2,
      "title": "Le projectile : accélération et équations horaires",
      "summary": "Soumis à son seul poids, le projectile a une accélération égale à g ; son mouvement est plan et sa vitesse horizontale constante.",
      "conceptExplanation": "On étudie le projectile dans le référentiel terrestre supposé galiléen, en négligeant les frottements de l'air devant son poids.\nLe théorème du centre d'inertie donne P = m·a, donc a = g : l'accélération est verticale, constante, indépendante de la masse.\nLancé avec une vitesse v₀ faisant l'angle α avec l'horizontale, le projectile a pour composantes : vx = v₀·cos α (constante) et vz = −g·t + v₀·sin α.\nLes équations horaires sont alors x(t) = (v₀·cos α)·t et z(t) = −½·g·t² + (v₀·sin α)·t : le mouvement se déroule dans le plan vertical contenant v₀.",
      "keyRule": "Projectile : a = g ; le mouvement horizontal est uniforme, le mouvement vertical est uniformément varié.",
      "formulas": [
        {
          "name": "Équations horaires du projectile",
          "formula": "x = (v_0 \\cos\\alpha) \\times t \\quad ; \\quad z = -\\frac{1}{2} g t^2 + (v_0 \\sin\\alpha) t",
          "note": "L'origine est le point de lancement, Oz vertical ascendant."
        },
        {
          "name": "Composantes de la vitesse",
          "formula": "v_x = v_0 \\cos\\alpha \\quad ; \\quad v_z = -g t + v_0 \\sin\\alpha",
          "note": "vx est constante : pas d'accélération horizontale."
        }
      ],
      "workedExample": {
        "title": "Deux lancers à comparer",
        "statement": "Détermine les équations horaires puis l'équation cartésienne pour (a) un projectile lancé à la hauteur h avec l'angle α, (b) un projectile lancé horizontalement depuis la hauteur h.",
        "methodSteps": [
          "Cas (a) : z = −½·g·t² + (v₀·sin α)·t + h, et la trajectoire contient le terme en x·tan α et la hauteur h.",
          "Cas (b) : vitesse initiale horizontale : x = v₀·t et z = −½·g·t² + h.",
          "Dans les deux cas, la trajectoire s'obtient en éliminant t entre x(t) et z(t)."
        ],
        "conclusion": "(a) Avec l'origine au sol sous le point de lancement : x = (v₀·cos α)·t et z = −½·g·t² + (v₀·sin α)·t + h, d'où z = −(g/(2v₀²cos²α))·x² + x·tan α + h. (b) Lancer horizontal (α = 0) : x = v₀·t et z = −½·g·t² + h, d'où z = −(g/(2v₀²))·x² + h."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "propriete",
          "stepTitle": "L'accélération vaut g",
          "stepTheme": "L'accélération vaut g",
          "stepBadge": "L'accélération vaut g",
          "paragraphText": "Le projectile n'est soumis qu'à son poids (frottements négligés).\nLe théorème du centre d'inertie donne a = g : une accélération verticale, dirigée vers le bas, d'intensité constante.",
          "exercise": {
            "id": "terminale_c_physique_l04_champs_g_e_p02_q1",
            "type": "mcq",
            "prompt": "L'accélération d'un projectile en chute libre (frottements négligés) est :",
            "options": [
              "Égale au vecteur champ de pesanteur g",
              "Nulle",
              "Égale à sa vitesse",
              "Proportionnelle à sa masse"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Le projectile n'est soumis qu'à son poids : P = m·a donne a = g, quel que soit le projectile."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "piege",
          "stepTitle": "Piège : l'accélération ne dépend pas de la masse",
          "stepTheme": "Piège : l'accélération ne dépend pas de la masse",
          "stepBadge": "Piège : l'accélération ne dépend pas de la masse",
          "paragraphText": "Faut-il croire que « l'accélération du centre d'inertie d'un point mobile en chute libre dépend de sa masse » ? Non, c'est faux.\nLa masse se simplifie dans m·a = m·g : deux projectiles différents ont la même accélération, donc le même mouvement à conditions initiales égales.",
          "exercise": {
            "id": "terminale_c_physique_l04_champs_g_e_p02_q2",
            "type": "mcq",
            "prompt": "Deux projectiles de masses différentes, lancés dans les mêmes conditions, ont pendant leur vol :",
            "options": [
              "Des accélérations proportionnelles à leurs masses",
              "La même accélération g et le même mouvement",
              "Des trajectoires différentes",
              "Des portées proportionnelles à leurs masses"
            ],
            "correctAnswerIndex": 1,
            "explanation": "m·a = m·g donne a = g : la masse se simplifie, donc deux projectiles lancés dans les mêmes conditions ont le même mouvement."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "propriete",
          "stepTitle": "Le mouvement horizontal est uniforme",
          "stepTheme": "Le mouvement horizontal est uniforme",
          "stepBadge": "Le mouvement horizontal est uniforme",
          "paragraphText": "Aucune force n'a de composante horizontale : ax = 0.\nLa composante vx = v₀·cos α reste donc constante pendant tout le vol, et x = (v₀·cos α)·t.",
          "exercise": {
            "id": "terminale_c_physique_l04_champs_g_e_p02_q3",
            "type": "mcq",
            "prompt": "Pendant le vol d'un projectile, la composante horizontale de sa vitesse :",
            "options": [
              "Augmente régulièrement",
              "Diminue régulièrement",
              "Reste constante, égale à v₀·cos α",
              "S'annule au sommet"
            ],
            "correctAnswerIndex": 2,
            "explanation": "ax = 0 implique vx constante : le mouvement projeté sur Ox est rectiligne uniforme."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "propriete",
          "stepTitle": "Le mouvement vertical est uniformément varié",
          "stepTheme": "Le mouvement vertical est uniformément varié",
          "stepBadge": "Le mouvement vertical est uniformément varié",
          "paragraphText": "Sur l'axe vertical, az = −g (Oz ascendant) : la composante vz = −g·t + v₀·sin α diminue régulièrement.\nElle s'annule au sommet de la trajectoire, puis devient négative pendant la descente.",
          "exercise": {
            "id": "terminale_c_physique_l04_champs_g_e_p02_q4",
            "type": "mcq",
            "prompt": "Au sommet de la trajectoire d'un projectile, la composante verticale de la vitesse est :",
            "options": [
              "Maximale",
              "Égale à v₀·sin α",
              "Égale à l'accélération",
              "Nulle"
            ],
            "correctAnswerIndex": 3,
            "explanation": "vz = −g·t + v₀·sin α s'annule à l'instant tS du sommet, mais vx subsiste : la vitesse totale n'est pas nulle."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "methode",
          "stepTitle": "Le mouvement est plan",
          "stepTheme": "Le mouvement est plan",
          "stepBadge": "Le mouvement est plan",
          "paragraphText": "La composante de la position perpendiculaire au plan (Oxz) reste nulle : y = 0 à tout instant.\nLe projectile décrit donc sa trajectoire dans le plan vertical qui contient le vecteur vitesse initial.",
          "exercise": {
            "id": "terminale_c_physique_l04_champs_g_e_p02_q5",
            "type": "mcq",
            "prompt": "La trajectoire d'un projectile lancé dans le champ de pesanteur est contenue dans :",
            "options": [
              "Le plan vertical contenant le vecteur vitesse initial",
              "Un plan horizontal",
              "Un plan incliné à 45°",
              "Aucun plan : elle est gauche"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Aucune force n'agit perpendiculairement au plan vertical contenant v₀ : y = 0 à tout instant, le mouvement est plan."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "propriete",
          "stepTitle": "Le cas du lancer horizontal",
          "stepTheme": "Le cas du lancer horizontal",
          "stepBadge": "Le cas du lancer horizontal",
          "paragraphText": "Dans le cas (b) de l'activité, le projectile est lancé horizontalement (α = 0) depuis la hauteur h.\nSes équations deviennent x = v₀·t et z = −½·g·t² + h : il tombe en décrivant une demi-parabole.",
          "exercise": {
            "id": "terminale_c_physique_l04_champs_g_e_p02_q6",
            "type": "mcq",
            "prompt": "Pour un projectile lancé horizontalement depuis la hauteur h, l'équation horaire verticale est :",
            "options": [
              "z = v₀·t + h",
              "z = −½·g·t² + h",
              "z = ½·g·t² + h",
              "z = h, constante"
            ],
            "correctAnswerIndex": 1,
            "explanation": "La composante initiale verticale est nulle : il ne reste que le terme de chute −½·g·t² et la hauteur initiale h."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier les mouvements du projectile",
          "stepTheme": "Retenir : relier les mouvements du projectile",
          "stepBadge": "Retenir : relier les mouvements du projectile",
          "paragraphText": "Le mouvement d'un projectile se décompose en deux mouvements simples.\nAvant de continuer, vérifie que tu sais ce que donne chacun, de tête.",
          "exercise": {
            "id": "terminale_c_physique_l04_champs_g_e_p02_relier",
            "type": "match",
            "prompt": "Projectile lancé avec une vitesse v₀ faisant l'angle α avec l'horizontale : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "Accélération du projectile",
                "right": "a = g"
              },
              {
                "left": "Mouvement horizontal",
                "right": "Uniforme : vx = v₀·cos α"
              },
              {
                "left": "Mouvement vertical",
                "right": "Uniformément varié : vz = −g·t + v₀·sin α"
              },
              {
                "left": "Lancer horizontal depuis la hauteur h",
                "right": "x = v₀·t et z = −½·g·t² + h"
              }
            ],
            "explanation": "Seul le poids agit : a = g. Horizontalement, ax = 0 : vx = v₀·cos α reste constante. Verticalement, az = −g : vz = −g·t + v₀·sin α. Pour un lancer horizontal (α = 0) depuis h : x = v₀·t et z = −½·g·t² + h."
          }
        }
      ],
      "exercises": [
        {
          "id": "terminale_c_physique_l04_champs_g_e_p02_q1",
          "type": "mcq",
          "prompt": "L'accélération d'un projectile en chute libre (frottements négligés) est :",
          "options": [
            "Égale au vecteur champ de pesanteur g",
            "Nulle",
            "Égale à sa vitesse",
            "Proportionnelle à sa masse"
          ],
          "correctAnswerIndex": 0,
          "explanation": "Le projectile n'est soumis qu'à son poids : P = m·a donne a = g, quel que soit le projectile."
        },
        {
          "id": "terminale_c_physique_l04_champs_g_e_p02_q2",
          "type": "mcq",
          "prompt": "Deux projectiles de masses différentes, lancés dans les mêmes conditions, ont pendant leur vol :",
          "options": [
            "Des accélérations proportionnelles à leurs masses",
            "La même accélération g et le même mouvement",
            "Des trajectoires différentes",
            "Des portées proportionnelles à leurs masses"
          ],
          "correctAnswerIndex": 1,
          "explanation": "m·a = m·g donne a = g : la masse se simplifie, donc deux projectiles lancés dans les mêmes conditions ont le même mouvement."
        },
        {
          "id": "terminale_c_physique_l04_champs_g_e_p02_q3",
          "type": "mcq",
          "prompt": "Pendant le vol d'un projectile, la composante horizontale de sa vitesse :",
          "options": [
            "Augmente régulièrement",
            "Diminue régulièrement",
            "Reste constante, égale à v₀·cos α",
            "S'annule au sommet"
          ],
          "correctAnswerIndex": 2,
          "explanation": "ax = 0 implique vx constante : le mouvement projeté sur Ox est rectiligne uniforme."
        },
        {
          "id": "terminale_c_physique_l04_champs_g_e_p02_q4",
          "type": "mcq",
          "prompt": "Au sommet de la trajectoire d'un projectile, la composante verticale de la vitesse est :",
          "options": [
            "Maximale",
            "Égale à v₀·sin α",
            "Égale à l'accélération",
            "Nulle"
          ],
          "correctAnswerIndex": 3,
          "explanation": "vz = −g·t + v₀·sin α s'annule à l'instant tS du sommet, mais vx subsiste : la vitesse totale n'est pas nulle."
        },
        {
          "id": "terminale_c_physique_l04_champs_g_e_p02_q5",
          "type": "mcq",
          "prompt": "La trajectoire d'un projectile lancé dans le champ de pesanteur est contenue dans :",
          "options": [
            "Le plan vertical contenant le vecteur vitesse initial",
            "Un plan horizontal",
            "Un plan incliné à 45°",
            "Aucun plan : elle est gauche"
          ],
          "correctAnswerIndex": 0,
          "explanation": "Aucune force n'agit perpendiculairement au plan vertical contenant v₀ : y = 0 à tout instant, le mouvement est plan."
        },
        {
          "id": "terminale_c_physique_l04_champs_g_e_p02_q6",
          "type": "mcq",
          "prompt": "Pour un projectile lancé horizontalement depuis la hauteur h, l'équation horaire verticale est :",
          "options": [
            "z = v₀·t + h",
            "z = −½·g·t² + h",
            "z = ½·g·t² + h",
            "z = h, constante"
          ],
          "correctAnswerIndex": 1,
          "explanation": "La composante initiale verticale est nulle : il ne reste que le terme de chute −½·g·t² et la hauteur initiale h."
        },
        {
          "id": "terminale_c_physique_l04_champs_g_e_p02_relier",
          "type": "match",
          "prompt": "Projectile lancé avec une vitesse v₀ faisant l'angle α avec l'horizontale : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "Accélération du projectile",
              "right": "a = g"
            },
            {
              "left": "Mouvement horizontal",
              "right": "Uniforme : vx = v₀·cos α"
            },
            {
              "left": "Mouvement vertical",
              "right": "Uniformément varié : vz = −g·t + v₀·sin α"
            },
            {
              "left": "Lancer horizontal depuis la hauteur h",
              "right": "x = v₀·t et z = −½·g·t² + h"
            }
          ],
          "explanation": "Seul le poids agit : a = g. Horizontalement, ax = 0 : vx = v₀·cos α reste constante. Verticalement, az = −g : vz = −g·t + v₀·sin α. Pour un lancer horizontal (α = 0) depuis h : x = v₀·t et z = −½·g·t² + h."
        }
      ]
    },
    {
      "id": "terminale_c_physique_l04_champs_g_e_p03",
      "order": 3,
      "title": "Trajectoire du projectile : parabole, flèche et portée",
      "summary": "La trajectoire est une parabole ; la flèche vaut v₀²sin²α/(2g) et la portée v₀²sin(2α)/g, maximale à 45°.",
      "conceptExplanation": "En éliminant le temps entre x(t) et z(t), on obtient l'équation cartésienne de la trajectoire : z = −(g/(2·v₀²·cos²α))·x² + x·tan α — celle d'une parabole.\nAu sommet S, vz = 0 à l'instant tS = v₀·sin α/g, et la hauteur maximale (la flèche) vaut ZS = v₀²·sin²α/(2g).\nLa portée est la distance entre le point de lancement O et le point de chute P sur l'horizontale : xP = v₀²·sin(2α)/g.\nLa portée est maximale pour sin(2α) = 1, c'est-à-dire pour un angle de tir α = 45°.",
      "keyRule": "Parabole : flèche en v₀²sin²α/(2g), portée en v₀²sin(2α)/g, portée maximale à α = 45°.",
      "formulas": [
        {
          "name": "Flèche (hauteur maximale)",
          "formula": "Z_S = \\frac{v_0^2 \\sin^2\\alpha}{2g}",
          "note": "Atteinte à l'instant tS = v₀·sin α/g, quand vz = 0."
        },
        {
          "name": "Portée horizontale",
          "formula": "x_P = \\frac{v_0^2 \\sin 2\\alpha}{g}",
          "note": "Maximale pour α = 45°."
        },
        {
          "name": "Équation de la trajectoire",
          "formula": "z = -\\frac{g}{2 v_0^2 \\cos^2\\alpha} x^2 + x \\tan\\alpha",
          "note": "Équation d'une parabole tournée vers le bas."
        }
      ],
      "workedExample": {
        "title": "Un projectile lancé à 200 m/s sous 20°",
        "statement": "Un projectile de masse 860 g est lancé à v₀ = 200 m/s sous l'angle α = 20° au-dessus de l'horizontale (g = 9,8 N/kg, frottements négligés). Détermine la hauteur atteinte, la durée du lancer jusqu'au retour à l'altitude de départ et la vitesse au point d'impact.",
        "methodSteps": [
          "Flèche : h = v₀²·sin²α/(2g) = 238,7 m.",
          "Durée totale du vol : tp = 2·v₀·sin α/g = 13,96 s.",
          "À l'impact, vz a repris la valeur −v₀·sin α : la vitesse vaut donc vp = v₀ = 200 m/s."
        ],
        "conclusion": "h = v₀²·sin²α/(2g) = 200² × sin²20° / 19,6 ≈ 238,7 m ; durée tp = 2·v₀·sin α/g = 2 × 200 × 0,342 / 9,8 ≈ 13,96 s ; au retour à la même altitude, la vitesse vaut vp = v₀ = 200 m/s."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "propriete",
          "stepTitle": "La trajectoire est une parabole",
          "stepTheme": "La trajectoire est une parabole",
          "stepBadge": "La trajectoire est une parabole",
          "paragraphText": "L'équation cartésienne z(x) est du second degré en x : la trajectoire est une parabole.\nSon coefficient dominant est négatif : la parabole est tournée vers le bas.",
          "exercise": {
            "id": "terminale_c_physique_l04_champs_g_e_p03_q1",
            "type": "mcq",
            "prompt": "La trajectoire d'un projectile dans le champ de pesanteur uniforme est :",
            "options": [
              "Une parabole",
              "Un arc de cercle",
              "Une droite inclinée",
              "Une ellipse"
            ],
            "correctAnswerIndex": 0,
            "explanation": "z(x) contient un terme en x² : c'est l'équation d'une parabole."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "methode",
          "stepTitle": "Obtenir l'équation cartésienne",
          "stepTheme": "Obtenir l'équation cartésienne",
          "stepBadge": "Obtenir l'équation cartésienne",
          "paragraphText": "Méthode : on tire t de l'équation x(t), soit t = x/(v₀·cos α).\nOn reporte ensuite cette expression dans z(t) pour obtenir z en fonction de x seul.",
          "exercise": {
            "id": "terminale_c_physique_l04_champs_g_e_p03_q2",
            "type": "mcq",
            "prompt": "Pour établir l'équation cartésienne de la trajectoire, on :",
            "options": [
              "Dérive z(t) par rapport à t",
              "Élimine le temps t entre x(t) et z(t)",
              "Pose x = z",
              "Intègre l'accélération deux fois"
            ],
            "correctAnswerIndex": 1,
            "explanation": "On élimine le temps : t = x/(v₀ cos α) est reporté dans z(t)."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "propriete",
          "stepTitle": "La flèche : hauteur maximale",
          "stepTheme": "La flèche : hauteur maximale",
          "stepBadge": "La flèche : hauteur maximale",
          "paragraphText": "Le sommet est atteint quand vz = 0, à l'instant tS = v₀·sin α/g.\nLa hauteur maximale vaut alors ZS = v₀²·sin²α/(2g).",
          "exercise": {
            "id": "terminale_c_physique_l04_champs_g_e_p03_q3",
            "type": "mcq",
            "prompt": "La hauteur maximale atteinte par un projectile vaut :",
            "options": [
              "$v_0^2/(2g)$ dans tous les cas",
              "$v_0 \\sin\\alpha/g$",
              "$v_0^2 \\sin^2\\alpha/(2g)$",
              "$v_0^2 \\sin 2\\alpha/g$"
            ],
            "correctAnswerIndex": 2,
            "explanation": "C'est la flèche ZS = v₀²·sin²α/(2g) ; l'expression v₀²·sin 2α/g est celle de la portée, pas de la hauteur."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "propriete",
          "stepTitle": "La portée et l'angle optimal de 45°",
          "stepTheme": "La portée et l'angle optimal de 45°",
          "stepBadge": "La portée et l'angle optimal de 45°",
          "paragraphText": "La portée est la distance entre le point de lancement et le point de chute sur l'horizontale : xP = v₀²·sin(2α)/g.\nElle est maximale pour sin(2α) = 1, soit α = 45°.",
          "exercise": {
            "id": "terminale_c_physique_l04_champs_g_e_p03_q4",
            "type": "mcq",
            "prompt": "À vitesse initiale fixée, la portée d'un projectile est maximale pour un angle de tir de :",
            "options": [
              "20°",
              "30°",
              "60°",
              "45°"
            ],
            "correctAnswerIndex": 3,
            "explanation": "sin(2α) est maximal (= 1) pour 2α = 90°, donc α = 45°."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "exemple",
          "stepTitle": "Hauteur et durée d'un vol",
          "stepTheme": "Hauteur et durée d'un vol",
          "stepBadge": "Hauteur et durée d'un vol",
          "paragraphText": "Exemple : pour v₀ = 200 m/s et α = 20° (g = 9,8 N/kg), on obtient une flèche de 238,7 m.\nLa durée totale du lancer, jusqu'au point de chute à l'altitude de départ, vaut tp = 13,96 s.",
          "exercise": {
            "id": "terminale_c_physique_l04_champs_g_e_p03_q5",
            "type": "mcq",
            "prompt": "Un projectile est lancé à v₀ = 200 m/s sous un angle α = 20° (g = 9,8 N/kg, frottements négligés). La hauteur maximale atteinte au-dessus du point de lancement vaut environ :",
            "options": [
              "238,7 m",
              "23,87 m",
              "2 500 m",
              "866 m"
            ],
            "correctAnswerIndex": 0,
            "explanation": "h = v₀²·sin²α/(2g) = 40 000 × 0,117 / 19,6 ≈ 238,7 m."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "propriete",
          "stepTitle": "La vitesse à l'impact égale la vitesse initiale",
          "stepTheme": "La vitesse à l'impact égale la vitesse initiale",
          "stepBadge": "La vitesse à l'impact égale la vitesse initiale",
          "paragraphText": "Au point de chute situé à la même altitude que le lancement, vz a repris la valeur initiale au signe près.\nOn a donc vp = v₀ : par exemple, un projectile lancé à 200 m/s retombe avec la même vitesse de 200 m/s.",
          "exercise": {
            "id": "terminale_c_physique_l04_champs_g_e_p03_q6",
            "type": "mcq",
            "prompt": "Un projectile retombe au sol à la même altitude que son point de lancement : sa vitesse à l'impact vaut :",
            "options": [
              "0 m/s",
              "La même valeur qu'à son lancement, v₀",
              "Le double de v₀",
              "√2 fois v₀"
            ],
            "correctAnswerIndex": 1,
            "explanation": "vx est constante et vz reprend la même valeur au signe près : vp = v₀ (par symétrie du mouvement, ou par conservation de l'énergie)."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier les formules de la trajectoire",
          "stepTheme": "Retenir : relier les formules de la trajectoire",
          "stepBadge": "Retenir : relier les formules de la trajectoire",
          "paragraphText": "Trajectoire, flèche et portée reviennent dans presque tous les sujets sur le projectile.\nAvant de continuer, vérifie que tu associes chaque grandeur à sa formule, de tête.",
          "exercise": {
            "id": "terminale_c_physique_l04_champs_g_e_p03_relier",
            "type": "match",
            "prompt": "Projectile lancé à v₀ sous l'angle α : relie chaque grandeur à son expression.",
            "pairs": [
              {
                "left": "Forme de la trajectoire",
                "right": "Parabole tournée vers le bas"
              },
              {
                "left": "Flèche ZS (hauteur maximale)",
                "right": "v₀²·sin²α/(2g)"
              },
              {
                "left": "Portée xP",
                "right": "v₀²·sin(2α)/g"
              },
              {
                "left": "Angle de portée maximale",
                "right": "α = 45°"
              }
            ],
            "explanation": "z(x) est du second degré avec un coefficient négatif : parabole tournée vers le bas. La flèche vaut ZS = v₀²·sin²α/(2g) ; la portée xP = v₀²·sin(2α)/g est maximale quand sin(2α) = 1, soit α = 45°."
          }
        }
      ],
      "exercises": [
        {
          "id": "terminale_c_physique_l04_champs_g_e_p03_q1",
          "type": "mcq",
          "prompt": "La trajectoire d'un projectile dans le champ de pesanteur uniforme est :",
          "options": [
            "Une parabole",
            "Un arc de cercle",
            "Une droite inclinée",
            "Une ellipse"
          ],
          "correctAnswerIndex": 0,
          "explanation": "z(x) contient un terme en x² : c'est l'équation d'une parabole."
        },
        {
          "id": "terminale_c_physique_l04_champs_g_e_p03_q2",
          "type": "mcq",
          "prompt": "Pour établir l'équation cartésienne de la trajectoire, on :",
          "options": [
            "Dérive z(t) par rapport à t",
            "Élimine le temps t entre x(t) et z(t)",
            "Pose x = z",
            "Intègre l'accélération deux fois"
          ],
          "correctAnswerIndex": 1,
          "explanation": "On élimine le temps : t = x/(v₀ cos α) est reporté dans z(t)."
        },
        {
          "id": "terminale_c_physique_l04_champs_g_e_p03_q3",
          "type": "mcq",
          "prompt": "La hauteur maximale atteinte par un projectile vaut :",
          "options": [
            "$v_0^2/(2g)$ dans tous les cas",
            "$v_0 \\sin\\alpha/g$",
            "$v_0^2 \\sin^2\\alpha/(2g)$",
            "$v_0^2 \\sin 2\\alpha/g$"
          ],
          "correctAnswerIndex": 2,
          "explanation": "C'est la flèche ZS = v₀²·sin²α/(2g) ; l'expression v₀²·sin 2α/g est celle de la portée, pas de la hauteur."
        },
        {
          "id": "terminale_c_physique_l04_champs_g_e_p03_q4",
          "type": "mcq",
          "prompt": "À vitesse initiale fixée, la portée d'un projectile est maximale pour un angle de tir de :",
          "options": [
            "20°",
            "30°",
            "60°",
            "45°"
          ],
          "correctAnswerIndex": 3,
          "explanation": "sin(2α) est maximal (= 1) pour 2α = 90°, donc α = 45°."
        },
        {
          "id": "terminale_c_physique_l04_champs_g_e_p03_q5",
          "type": "mcq",
          "prompt": "Un projectile est lancé à v₀ = 200 m/s sous un angle α = 20° (g = 9,8 N/kg, frottements négligés). La hauteur maximale atteinte au-dessus du point de lancement vaut environ :",
          "options": [
            "238,7 m",
            "23,87 m",
            "2 500 m",
            "866 m"
          ],
          "correctAnswerIndex": 0,
          "explanation": "h = v₀²·sin²α/(2g) = 40 000 × 0,117 / 19,6 ≈ 238,7 m."
        },
        {
          "id": "terminale_c_physique_l04_champs_g_e_p03_q6",
          "type": "mcq",
          "prompt": "Un projectile retombe au sol à la même altitude que son point de lancement : sa vitesse à l'impact vaut :",
          "options": [
            "0 m/s",
            "La même valeur qu'à son lancement, v₀",
            "Le double de v₀",
            "√2 fois v₀"
          ],
          "correctAnswerIndex": 1,
          "explanation": "vx est constante et vz reprend la même valeur au signe près : vp = v₀ (par symétrie du mouvement, ou par conservation de l'énergie)."
        },
        {
          "id": "terminale_c_physique_l04_champs_g_e_p03_relier",
          "type": "match",
          "prompt": "Projectile lancé à v₀ sous l'angle α : relie chaque grandeur à son expression.",
          "pairs": [
            {
              "left": "Forme de la trajectoire",
              "right": "Parabole tournée vers le bas"
            },
            {
              "left": "Flèche ZS (hauteur maximale)",
              "right": "v₀²·sin²α/(2g)"
            },
            {
              "left": "Portée xP",
              "right": "v₀²·sin(2α)/g"
            },
            {
              "left": "Angle de portée maximale",
              "right": "α = 45°"
            }
          ],
          "explanation": "z(x) est du second degré avec un coefficient négatif : parabole tournée vers le bas. La flèche vaut ZS = v₀²·sin²α/(2g) ; la portée xP = v₀²·sin(2α)/g est maximale quand sin(2α) = 1, soit α = 45°."
        }
      ]
    },
    {
      "id": "terminale_c_physique_l04_champs_g_e_p04",
      "order": 4,
      "title": "Le champ électrique uniforme et la force électrostatique",
      "summary": "Entre les plaques d'un condensateur plan, E = U/d, perpendiculaire aux plaques, des potentiels décroissants ; une charge q y subit F = q·E.",
      "conceptExplanation": "Un condensateur plan chargé crée entre ses armatures un champ électrostatique uniforme E.\nLe vecteur E est perpendiculaire aux armatures et dirigé dans le sens des potentiels décroissants, de l'armature positive vers l'armature négative.\nSa norme vaut E = U/d, où U est la tension entre les armatures et d leur distance ; par exemple, U = 120 V et d = 3 cm donnent E = 4000 V/m.\nUne particule de charge q placée dans ce champ subit la force électrostatique F = q·E : dans le même sens que E si q > 0, en sens opposé si q < 0.",
      "keyRule": "E = U/d (V/m), perpendiculaire aux plaques, du + vers le − ; F = q·E.",
      "formulas": [
        {
          "name": "Champ dans un condensateur plan",
          "formula": "E = \\frac{U}{d}",
          "note": "U en volts, d en mètres : E s'exprime en V/m."
        },
        {
          "name": "Force électrostatique",
          "formula": "\\vec{F} = q \\times \\vec{E}",
          "note": "Même sens que E si q > 0, sens opposé si q < 0."
        }
      ],
      "workedExample": {
        "title": "Le champ entre les plaques d'un oscilloscope",
        "statement": "Entre les armatures horizontales P et P' distantes de d = 3 cm, on établit la tension UPP' = 120 V. Donne les caractéristiques du vecteur champ E.",
        "methodSteps": [
          "Direction : perpendiculaire aux armatures.",
          "Sens : de l'armature P vers l'armature P', c'est-à-dire des potentiels décroissants puisque UPP' > 0.",
          "Norme : E = U/d, soit 4000 V/m."
        ],
        "conclusion": "E⃗ est perpendiculaire aux armatures, dirigé de P (potentiel le plus élevé, car UPP' > 0) vers P', et sa norme vaut E = U/d = 120 / 0,03 = 4 000 V/m."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "propriete",
          "stepTitle": "La norme du champ : E = U/d",
          "stepTheme": "La norme du champ : E = U/d",
          "stepBadge": "La norme du champ : E = U/d",
          "paragraphText": "La norme du champ entre les armatures se calcule par E = U/d.\nPlus les armatures sont proches ou la tension élevée, plus le champ est intense.",
          "exercise": {
            "id": "terminale_c_physique_l04_champs_g_e_p04_q1",
            "type": "mcq",
            "prompt": "Le champ électrique entre les armatures d'un condensateur plan soumis à la tension U, distantes de d, vaut :",
            "options": [
              "$E = U/d$",
              "$E = U \\times d$",
              "$E = d/U$",
              "$E = U^2/d$"
            ],
            "correctAnswerIndex": 0,
            "explanation": "E = U/d : par exemple, U = 120 V et d = 3 cm = 0,03 m donnent E = 4 000 V/m."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "propriete",
          "stepTitle": "Direction et sens du vecteur E",
          "stepTheme": "Direction et sens du vecteur E",
          "stepBadge": "Direction et sens du vecteur E",
          "paragraphText": "Le vecteur E est perpendiculaire aux armatures.\nSon sens va des potentiels élevés vers les potentiels faibles : de l'armature chargée positivement vers l'armature négative.",
          "exercise": {
            "id": "terminale_c_physique_l04_champs_g_e_p04_q2",
            "type": "mcq",
            "prompt": "Entre les armatures d'un condensateur plan, le vecteur champ E est dirigé :",
            "options": [
              "Parallèlement aux armatures",
              "Des potentiels décroissants, de l'armature positive vers l'armature négative",
              "De l'armature négative vers la positive",
              "Dans le sens du mouvement des électrons"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Le champ va dans le sens des potentiels décroissants : de l'armature positive vers l'armature négative."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "propriete",
          "stepTitle": "La force électrostatique F = q·E",
          "stepTheme": "La force électrostatique F = q·E",
          "stepBadge": "La force électrostatique F = q·E",
          "paragraphText": "Une charge q dans le champ subit la force F = q·E.\nPour une charge positive, F est colinéaire à E et de même sens ; pour un électron (q = −e), F est de sens opposé à E.",
          "exercise": {
            "id": "terminale_c_physique_l04_champs_g_e_p04_q3",
            "type": "mcq",
            "prompt": "Un électron placé dans un champ électrique E subit une force :",
            "options": [
              "Dans le même sens que E",
              "Nulle",
              "De sens opposé à E, car sa charge est négative",
              "Perpendiculaire à E"
            ],
            "correctAnswerIndex": 2,
            "explanation": "F = q·E avec q = −e < 0 : la force est anti-parallèle au champ."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "exemple",
          "stepTitle": "Le champ de la situation : 4000 V/m",
          "stepTheme": "Le champ de la situation : 4000 V/m",
          "stepBadge": "Le champ de la situation : 4000 V/m",
          "paragraphText": "Exemple : la tension entre les plaques déflectrices d'un oscilloscope vaut 120 V et leur distance 3 cm.\nOn calcule E = U/d = 4000 V/m : un champ uniforme qui dévie les électrons.",
          "exercise": {
            "id": "terminale_c_physique_l04_champs_g_e_p04_q4",
            "type": "mcq",
            "prompt": "Pour U = 120 V entre des plaques distantes de 3 cm, le champ vaut :",
            "options": [
              "40 V/m",
              "360 V/m",
              "1 200 V/m",
              "4 000 V/m"
            ],
            "correctAnswerIndex": 3,
            "explanation": "E = U/d = 120 / 0,03 = 4 000 V/m (d converti en mètres)."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "piege",
          "stepTitle": "Convertir d en mètres",
          "stepTheme": "Convertir d en mètres",
          "stepBadge": "Convertir d en mètres",
          "paragraphText": "Piège de calcul récurrent : la distance d doit être convertie en mètres avant d'appliquer E = U/d.\nAvec d = 3 cm laissé en centimètres, on trouverait 40 V/m au lieu de 4000 V/m.",
          "exercise": {
            "id": "terminale_c_physique_l04_champs_g_e_p04_q5",
            "type": "mcq",
            "prompt": "Dans le calcul de E = U/d, la distance d = 3 cm doit être saisie comme :",
            "options": [
              "0,03 m",
              "3 m",
              "0,3 m",
              "30 m"
            ],
            "correctAnswerIndex": 0,
            "explanation": "3 cm = 0,03 m : c'est la conversion qui donne E = 4000 V/m pour 120 V."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "propriete",
          "stepTitle": "Le poids de l'électron est négligeable",
          "stepTheme": "Le poids de l'électron est négligeable",
          "stepBadge": "Le poids de l'électron est négligeable",
          "paragraphText": "Dans les dispositifs étudiés, le poids d'un électron est négligeable devant la force électrostatique.\nOn ne retient donc que F = q·E dans le bilan des forces.",
          "exercise": {
            "id": "terminale_c_physique_l04_champs_g_e_p04_q6",
            "type": "mcq",
            "prompt": "Dans l'étude du mouvement d'un électron entre les plaques d'un condensateur, on néglige :",
            "options": [
              "La force électrostatique",
              "Son poids, très faible devant la force électrostatique",
              "Sa charge",
              "Le champ électrique"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Le poids d'un électron (environ 10⁻²⁹ N) est négligeable devant la force électrostatique : on ne retient que F = q·E."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier les caractéristiques de E et de F",
          "stepTheme": "Retenir : relier les caractéristiques de E et de F",
          "stepBadge": "Retenir : relier les caractéristiques de E et de F",
          "paragraphText": "Le champ entre deux plaques et la force qu'il exerce se décrivent en quelques règles.\nAvant de continuer, vérifie que tu les associes correctement, de tête.",
          "exercise": {
            "id": "terminale_c_physique_l04_champs_g_e_p04_relier",
            "type": "match",
            "prompt": "Condensateur plan (tension U, distance d entre les plaques) : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "Valeur du champ E",
                "right": "E = U/d (d en mètres)"
              },
              {
                "left": "Sens de E",
                "right": "De la plaque + vers la plaque −"
              },
              {
                "left": "Force sur une charge q",
                "right": "F = q·E"
              },
              {
                "left": "Force sur un électron",
                "right": "De sens opposé à E"
              }
            ],
            "explanation": "E = U/d, avec d converti en mètres ; E est perpendiculaire aux plaques et va de la plaque positive vers la plaque négative. Une charge q subit F = q·E : pour un électron (q = −e), F est opposée à E."
          }
        }
      ],
      "exercises": [
        {
          "id": "terminale_c_physique_l04_champs_g_e_p04_q1",
          "type": "mcq",
          "prompt": "Le champ électrique entre les armatures d'un condensateur plan soumis à la tension U, distantes de d, vaut :",
          "options": [
            "$E = U/d$",
            "$E = U \\times d$",
            "$E = d/U$",
            "$E = U^2/d$"
          ],
          "correctAnswerIndex": 0,
          "explanation": "E = U/d : par exemple, U = 120 V et d = 3 cm = 0,03 m donnent E = 4 000 V/m."
        },
        {
          "id": "terminale_c_physique_l04_champs_g_e_p04_q2",
          "type": "mcq",
          "prompt": "Entre les armatures d'un condensateur plan, le vecteur champ E est dirigé :",
          "options": [
            "Parallèlement aux armatures",
            "Des potentiels décroissants, de l'armature positive vers l'armature négative",
            "De l'armature négative vers la positive",
            "Dans le sens du mouvement des électrons"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Le champ va dans le sens des potentiels décroissants : de l'armature positive vers l'armature négative."
        },
        {
          "id": "terminale_c_physique_l04_champs_g_e_p04_q3",
          "type": "mcq",
          "prompt": "Un électron placé dans un champ électrique E subit une force :",
          "options": [
            "Dans le même sens que E",
            "Nulle",
            "De sens opposé à E, car sa charge est négative",
            "Perpendiculaire à E"
          ],
          "correctAnswerIndex": 2,
          "explanation": "F = q·E avec q = −e < 0 : la force est anti-parallèle au champ."
        },
        {
          "id": "terminale_c_physique_l04_champs_g_e_p04_q4",
          "type": "mcq",
          "prompt": "Pour U = 120 V entre des plaques distantes de 3 cm, le champ vaut :",
          "options": [
            "40 V/m",
            "360 V/m",
            "1 200 V/m",
            "4 000 V/m"
          ],
          "correctAnswerIndex": 3,
          "explanation": "E = U/d = 120 / 0,03 = 4 000 V/m (d converti en mètres)."
        },
        {
          "id": "terminale_c_physique_l04_champs_g_e_p04_q5",
          "type": "mcq",
          "prompt": "Dans le calcul de E = U/d, la distance d = 3 cm doit être saisie comme :",
          "options": [
            "0,03 m",
            "3 m",
            "0,3 m",
            "30 m"
          ],
          "correctAnswerIndex": 0,
          "explanation": "3 cm = 0,03 m : c'est la conversion qui donne E = 4000 V/m pour 120 V."
        },
        {
          "id": "terminale_c_physique_l04_champs_g_e_p04_q6",
          "type": "mcq",
          "prompt": "Dans l'étude du mouvement d'un électron entre les plaques d'un condensateur, on néglige :",
          "options": [
            "La force électrostatique",
            "Son poids, très faible devant la force électrostatique",
            "Sa charge",
            "Le champ électrique"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Le poids d'un électron (environ 10⁻²⁹ N) est négligeable devant la force électrostatique : on ne retient que F = q·E."
        },
        {
          "id": "terminale_c_physique_l04_champs_g_e_p04_relier",
          "type": "match",
          "prompt": "Condensateur plan (tension U, distance d entre les plaques) : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "Valeur du champ E",
              "right": "E = U/d (d en mètres)"
            },
            {
              "left": "Sens de E",
              "right": "De la plaque + vers la plaque −"
            },
            {
              "left": "Force sur une charge q",
              "right": "F = q·E"
            },
            {
              "left": "Force sur un électron",
              "right": "De sens opposé à E"
            }
          ],
          "explanation": "E = U/d, avec d converti en mètres ; E est perpendiculaire aux plaques et va de la plaque positive vers la plaque négative. Une charge q subit F = q·E : pour un électron (q = −e), F est opposée à E."
        }
      ]
    },
    {
      "id": "terminale_c_physique_l04_champs_g_e_p05",
      "order": 5,
      "title": "Le mouvement d'une particule chargée dans un champ uniforme",
      "summary": "a = (q/m)·E : la particule décrit une parabole entre les plaques, comme un projectile dans le champ de pesanteur.",
      "conceptExplanation": "Une particule de charge q et de masse m pénètre en O entre les armatures avec la vitesse v₀ perpendiculaire au champ ; son poids est négligé devant la force électrostatique.\nLe théorème du centre d'inertie donne a = (q/m)·E : l'accélération est constante, portée par la direction du champ.\nLes équations horaires sont alors x = v₀·t et y = (q·E/(2m))·t², d'où la trajectoire y = (q·E/(2·m·v₀²))·x² : une parabole, exactement comme le projectile avec g remplacé par (q/m)·E.\nAprès la sortie du condensateur, plus aucune force ne s'exerce : la particule poursuit en ligne droite à vitesse constante jusqu'à l'écran.",
      "keyRule": "Particule chargée : a = (q/m)·E, trajectoire parabolique entre les plaques, droite après la sortie.",
      "formulas": [
        {
          "name": "Accélération de la particule",
          "formula": "\\vec{a} = \\frac{q}{m} \\vec{E}",
          "note": "Constante : le mouvement est uniformément varié selon la direction du champ."
        },
        {
          "name": "Trajectoire entre les plaques",
          "formula": "y = \\frac{qE}{2 m v_0^2} x^2",
          "note": "Parabole, analogue à celle du projectile."
        }
      ],
      "workedExample": {
        "title": "Un électron dévié puis envoyé vers un écran",
        "statement": "Un électron (v₀ = 1,30 × 10⁷ m/s) pénètre entre les armatures de longueur l = 5 cm, distantes de d = 2 cm, sous la tension UAB = 100 V ; l'écran est à D = 20 cm. Nomme les forces entre les armatures, puis entre le condensateur et l'écran.",
        "methodSteps": [
          "Entre les armatures : la seule force retenue est la force électrostatique F = q·E.",
          "Entre le condensateur et l'écran : aucune force ne s'exerce.",
          "Le déplacement vertical à la sortie du condensateur vaut yM = 6,5 mm."
        ],
        "conclusion": "Entre les armatures, l'électron n'est soumis qu'à la force électrostatique F⃗ = −e·E⃗ (son poids est négligeable). Entre le condensateur et l'écran, il n'est soumis à aucune force : son mouvement y est rectiligne uniforme."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "propriete",
          "stepTitle": "L'accélération vaut (q/m)·E",
          "stepTheme": "L'accélération vaut (q/m)·E",
          "stepBadge": "L'accélération vaut (q/m)·E",
          "paragraphText": "Le théorème du centre d'inertie appliqué à la particule donne q·E = m·a.\nDonc a = (q/m)·E : une accélération constante, dans la direction du champ, dont le sens dépend du signe de q.",
          "exercise": {
            "id": "terminale_c_physique_l04_champs_g_e_p05_q1",
            "type": "mcq",
            "prompt": "L'accélération d'une particule de charge q et de masse m dans un champ électrique uniforme vaut :",
            "options": [
              "$a = (q/m) \\times E$",
              "$a = q \\times E \\times m$",
              "$a = E/q$",
              "$a = g$ dans tous les cas"
            ],
            "correctAnswerIndex": 0,
            "explanation": "q·E = m·a donne a = (q/m)·E, l'analogue de a = g pour le projectile."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "propriete",
          "stepTitle": "Une trajectoire parabolique entre les plaques",
          "stepTheme": "Une trajectoire parabolique entre les plaques",
          "stepBadge": "Une trajectoire parabolique entre les plaques",
          "paragraphText": "Les équations horaires combinent un mouvement uniforme le long de v₀ et un mouvement uniformément varié le long du champ.\nL'élimination du temps donne y proportionnel à x² : la trajectoire entre les plaques est un arc de parabole.",
          "exercise": {
            "id": "terminale_c_physique_l04_champs_g_e_p05_q2",
            "type": "mcq",
            "prompt": "Entre les plaques du condensateur, la trajectoire de la particule chargée est :",
            "options": [
              "Un arc de cercle",
              "Un arc de parabole",
              "Une droite parallèle aux plaques",
              "Une hélice"
            ],
            "correctAnswerIndex": 1,
            "explanation": "y = (qE/(2mv₀²))·x² : même forme que la trajectoire du projectile, un arc de parabole."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "propriete",
          "stepTitle": "Après la sortie : mouvement rectiligne uniforme",
          "stepTheme": "Après la sortie : mouvement rectiligne uniforme",
          "stepBadge": "Après la sortie : mouvement rectiligne uniforme",
          "paragraphText": "Entre le condensateur et l'écran, aucune force ne s'exerce sur l'électron.\nSon mouvement y est donc rectiligne et uniforme, avec la vitesse acquise à la sortie des plaques.",
          "exercise": {
            "id": "terminale_c_physique_l04_champs_g_e_p05_q3",
            "type": "mcq",
            "prompt": "Après sa sortie du condensateur, avant de frapper l'écran, l'électron a un mouvement :",
            "options": [
              "Toujours parabolique",
              "Circulaire uniforme",
              "Rectiligne uniforme, car aucune force ne s'exerce",
              "Rectiligne accéléré"
            ],
            "correctAnswerIndex": 2,
            "explanation": "Hors du condensateur, aucune force ne s'exerce (poids négligé) : par le principe de l'inertie, le mouvement est rectiligne uniforme."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "exemple",
          "stepTitle": "Le déplacement vertical à la sortie des plaques",
          "stepTheme": "Le déplacement vertical à la sortie des plaques",
          "stepBadge": "Le déplacement vertical à la sortie des plaques",
          "paragraphText": "Exemple : un électron (v₀ = 1,30 × 10⁷ m/s) traverse des plaques de longueur l = 5 cm, distantes de d = 2 cm, sous U = 100 V.\nÀ la sortie, x = l = 5 cm, et le déplacement vertical vaut yM = eUl²/(2m·d·v₀²) ≈ 6,5 mm.",
          "exercise": {
            "id": "terminale_c_physique_l04_champs_g_e_p05_q4",
            "type": "mcq",
            "prompt": "Un électron (e = 1,6 × 10⁻¹⁹ C ; m = 9,1 × 10⁻³¹ kg) entre à v₀ = 1,30 × 10⁷ m/s entre deux plaques de longueur l = 5 cm, distantes de d = 2 cm, sous U = 100 V. Son déplacement vertical à la sortie vaut :",
            "options": [
              "6,5 cm",
              "4,55 cm",
              "2,27 cm",
              "6,5 mm"
            ],
            "correctAnswerIndex": 3,
            "explanation": "yM = e·U·l²/(2·m·d·v₀²) = (1,6 × 10⁻¹⁹ × 100 × 0,05²) / (2 × 9,1 × 10⁻³¹ × 0,02 × (1,3 × 10⁷)²) ≈ 6,5 × 10⁻³ m = 6,5 mm."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "piege",
          "stepTitle": "Le sens de la déviation dépend du signe de q",
          "stepTheme": "Le sens de la déviation dépend du signe de q",
          "stepBadge": "Le sens de la déviation dépend du signe de q",
          "paragraphText": "Piège : la déviation se fait dans le sens de la force, donc dans le sens de E pour une charge positive.\nUn électron, de charge négative, est dévié en sens inverse du vecteur E.",
          "exercise": {
            "id": "terminale_c_physique_l04_champs_g_e_p05_q5",
            "type": "mcq",
            "prompt": "Dans un condensateur, un électron est dévié :",
            "options": [
              "En sens opposé au vecteur E",
              "Dans le sens du vecteur E",
              "Perpendiculairement à E",
              "Il n'est jamais dévié"
            ],
            "correctAnswerIndex": 0,
            "explanation": "a = (q/m)·E avec q < 0 : l'accélération, donc la déviation, est anti-parallèle à E."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "methode",
          "stepTitle": "L'analogie avec le projectile",
          "stepTheme": "L'analogie avec le projectile",
          "stepBadge": "L'analogie avec le projectile",
          "paragraphText": "La démarche de résolution est identique à celle du projectile : bilan des forces, théorème du centre d'inertie, équations horaires, élimination du temps.\nSeule l'accélération change : (q/m)·E au lieu de g — et elle dépend de la particule.",
          "exercise": {
            "id": "terminale_c_physique_l04_champs_g_e_p05_q6",
            "type": "mcq",
            "prompt": "L'étude de la particule chargée dans E suit la même démarche que celle du projectile, avec pour accélération :",
            "options": [
              "g à la place de (q/m)·E",
              "(q/m)·E à la place de g",
              "v₀ à la place de g",
              "E seul, sans rapport à la masse"
            ],
            "correctAnswerIndex": 1,
            "explanation": "C'est le parallèle construit par toute la leçon : mêmes étapes, accélération différente."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier les étapes du mouvement",
          "stepTheme": "Retenir : relier les étapes du mouvement",
          "stepBadge": "Retenir : relier les étapes du mouvement",
          "paragraphText": "Une particule chargée qui traverse un condensateur plan passe par deux mouvements différents.\nAvant de continuer, vérifie que tu sais les reconnaître, de tête.",
          "exercise": {
            "id": "terminale_c_physique_l04_champs_g_e_p05_relier",
            "type": "match",
            "prompt": "Particule de charge q et de masse m entrant entre les plaques d'un condensateur : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "Accélération entre les plaques",
                "right": "a = (q/m)·E"
              },
              {
                "left": "Trajectoire entre les plaques",
                "right": "Portion de parabole"
              },
              {
                "left": "Après la sortie des plaques",
                "right": "Mouvement rectiligne uniforme"
              },
              {
                "left": "Électron (charge négative)",
                "right": "Dévié dans le sens opposé à E"
              }
            ],
            "explanation": "Le TCI donne q·E = m·a, soit a = (q/m)·E, constante : la trajectoire entre les plaques est parabolique. Après la sortie, aucune force : mouvement rectiligne uniforme. La déviation suit la force, donc un électron est dévié en sens inverse de E."
          }
        }
      ],
      "exercises": [
        {
          "id": "terminale_c_physique_l04_champs_g_e_p05_q1",
          "type": "mcq",
          "prompt": "L'accélération d'une particule de charge q et de masse m dans un champ électrique uniforme vaut :",
          "options": [
            "$a = (q/m) \\times E$",
            "$a = q \\times E \\times m$",
            "$a = E/q$",
            "$a = g$ dans tous les cas"
          ],
          "correctAnswerIndex": 0,
          "explanation": "q·E = m·a donne a = (q/m)·E, l'analogue de a = g pour le projectile."
        },
        {
          "id": "terminale_c_physique_l04_champs_g_e_p05_q2",
          "type": "mcq",
          "prompt": "Entre les plaques du condensateur, la trajectoire de la particule chargée est :",
          "options": [
            "Un arc de cercle",
            "Un arc de parabole",
            "Une droite parallèle aux plaques",
            "Une hélice"
          ],
          "correctAnswerIndex": 1,
          "explanation": "y = (qE/(2mv₀²))·x² : même forme que la trajectoire du projectile, un arc de parabole."
        },
        {
          "id": "terminale_c_physique_l04_champs_g_e_p05_q3",
          "type": "mcq",
          "prompt": "Après sa sortie du condensateur, avant de frapper l'écran, l'électron a un mouvement :",
          "options": [
            "Toujours parabolique",
            "Circulaire uniforme",
            "Rectiligne uniforme, car aucune force ne s'exerce",
            "Rectiligne accéléré"
          ],
          "correctAnswerIndex": 2,
          "explanation": "Hors du condensateur, aucune force ne s'exerce (poids négligé) : par le principe de l'inertie, le mouvement est rectiligne uniforme."
        },
        {
          "id": "terminale_c_physique_l04_champs_g_e_p05_q4",
          "type": "mcq",
          "prompt": "Un électron (e = 1,6 × 10⁻¹⁹ C ; m = 9,1 × 10⁻³¹ kg) entre à v₀ = 1,30 × 10⁷ m/s entre deux plaques de longueur l = 5 cm, distantes de d = 2 cm, sous U = 100 V. Son déplacement vertical à la sortie vaut :",
          "options": [
            "6,5 cm",
            "4,55 cm",
            "2,27 cm",
            "6,5 mm"
          ],
          "correctAnswerIndex": 3,
          "explanation": "yM = e·U·l²/(2·m·d·v₀²) = (1,6 × 10⁻¹⁹ × 100 × 0,05²) / (2 × 9,1 × 10⁻³¹ × 0,02 × (1,3 × 10⁷)²) ≈ 6,5 × 10⁻³ m = 6,5 mm."
        },
        {
          "id": "terminale_c_physique_l04_champs_g_e_p05_q5",
          "type": "mcq",
          "prompt": "Dans un condensateur, un électron est dévié :",
          "options": [
            "En sens opposé au vecteur E",
            "Dans le sens du vecteur E",
            "Perpendiculairement à E",
            "Il n'est jamais dévié"
          ],
          "correctAnswerIndex": 0,
          "explanation": "a = (q/m)·E avec q < 0 : l'accélération, donc la déviation, est anti-parallèle à E."
        },
        {
          "id": "terminale_c_physique_l04_champs_g_e_p05_q6",
          "type": "mcq",
          "prompt": "L'étude de la particule chargée dans E suit la même démarche que celle du projectile, avec pour accélération :",
          "options": [
            "g à la place de (q/m)·E",
            "(q/m)·E à la place de g",
            "v₀ à la place de g",
            "E seul, sans rapport à la masse"
          ],
          "correctAnswerIndex": 1,
          "explanation": "C'est le parallèle construit par toute la leçon : mêmes étapes, accélération différente."
        },
        {
          "id": "terminale_c_physique_l04_champs_g_e_p05_relier",
          "type": "match",
          "prompt": "Particule de charge q et de masse m entrant entre les plaques d'un condensateur : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "Accélération entre les plaques",
              "right": "a = (q/m)·E"
            },
            {
              "left": "Trajectoire entre les plaques",
              "right": "Portion de parabole"
            },
            {
              "left": "Après la sortie des plaques",
              "right": "Mouvement rectiligne uniforme"
            },
            {
              "left": "Électron (charge négative)",
              "right": "Dévié dans le sens opposé à E"
            }
          ],
          "explanation": "Le TCI donne q·E = m·a, soit a = (q/m)·E, constante : la trajectoire entre les plaques est parabolique. Après la sortie, aucune force : mouvement rectiligne uniforme. La déviation suit la force, donc un électron est dévié en sens inverse de E."
        }
      ]
    },
    {
      "id": "terminale_c_physique_l04_champs_g_e_p06",
      "order": 6,
      "title": "Déviation, déflexion et oscilloscope",
      "summary": "La déviation angulaire et la déflexion sur l'écran sont proportionnelles à la tension de déviation : c'est le principe de l'oscilloscope.",
      "conceptExplanation": "À la sortie des plaques, la trajectoire de la particule fait un angle α avec sa direction initiale : c'est la déviation (angulaire), donnée par tan α = q·E·l/(m·v₀²), où l est la longueur des plaques.\nLa déflexion électrostatique Y est la distance entre le point d'impact P sur l'écran et le point d'impact O' sans déviation ; elle vaut Y = (q·l·D/(m·d·v₀²))·U : elle est proportionnelle à la tension U appliquée aux plaques.\nC'est le principe de l'oscilloscope. Exemple : des électrons accélérés sous U₀ = 1,27 kV arrivent avec l'énergie cinétique Ec = e·U₀ = 2,03 × 10⁻¹⁶ J et la vitesse v₀ = 2,11 × 10⁷ m/s ; avec des plaques de 8 cm distantes de 3 cm, ils sortent du condensateur si U < 356,1 V, et pour U = 120 V avec un écran à 18 cm, la déflexion vaut Y = 2,27 cm.",
      "keyRule": "Déflexion Y proportionnelle à la tension U des plaques : mesurer Y, c'est mesurer U (oscilloscope).",
      "formulas": [
        {
          "name": "Déviation angulaire",
          "formula": "\\tan\\alpha = \\frac{q E l}{m v_0^2}",
          "note": "l est la longueur des plaques déflectrices."
        },
        {
          "name": "Déflexion sur l'écran",
          "formula": "Y = \\frac{q l D}{m d v_0^2} \\times U",
          "note": "Proportionnelle à la tension U : principe de l'oscilloscope."
        }
      ],
      "workedExample": {
        "title": "La déflexion du spot d'un oscilloscope",
        "statement": "Les électrons sont accélérés sous |U₀| = 1,27 kV, déviés par des plaques de longueur l = 8 cm distantes de d = 3 cm sous UPP' = 120 V, et l'écran est à L = 18 cm du centre des plaques. Calcule la déflexion Y du spot.",
        "methodSteps": [
          "Accélération : Ec = e·U₀ = 2,03 × 10⁻¹⁶ J, d'où v₀ = 2,11 × 10⁷ m/s.",
          "La condition de sortie du condensateur est vérifiée car 120 V < 356,1 V.",
          "Y = (e·L·l/(m·d·v₀²))·U donne Y = 2,27 × 10⁻² m, soit 2,27 cm."
        ],
        "conclusion": "Ec = e·U₀ = 1,6 × 10⁻¹⁹ × 1 270 ≈ 2,03 × 10⁻¹⁶ J, d'où v₀ = √(2Ec/m) ≈ 2,11 × 10⁷ m/s. Les électrons sortent des plaques si U < 356,1 V (condition remplie pour 120 V). Y = e·l·L·U/(m·d·v₀²) ≈ 2,27 × 10⁻² m = 2,27 cm."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "definition",
          "stepTitle": "La déviation angulaire α",
          "stepTheme": "La déviation angulaire α",
          "stepBadge": "La déviation angulaire α",
          "paragraphText": "• Déviation : angle formé par les directions des vecteurs vitesses d'entrée v₀ et de sortie vS de la particule.\nElle est donnée par tan α = q·E·l/(m·v₀²).",
          "exercise": {
            "id": "terminale_c_physique_l04_champs_g_e_p06_q1",
            "type": "mcq",
            "prompt": "La déviation angulaire α d'une particule à la sortie des plaques est l'angle entre :",
            "options": [
              "Les deux plaques",
              "Le champ E et la plaque positive",
              "La vitesse d'entrée v₀ et la vitesse de sortie vS",
              "La trajectoire et l'écran"
            ],
            "correctAnswerIndex": 2,
            "explanation": "La déviation est l'angle entre la vitesse d'entrée v₀ et la vitesse de sortie vS de la particule."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "definition",
          "stepTitle": "La déflexion électrostatique Y",
          "stepTheme": "La déflexion électrostatique Y",
          "stepBadge": "La déflexion électrostatique Y",
          "paragraphText": "• Déflexion électrostatique : distance Y = O'P entre le point d'impact réel P sur l'écran et le point d'impact O' qu'aurait la particule sans déviation.\nC'est le déplacement du spot lumineux sur l'écran de l'oscilloscope.",
          "exercise": {
            "id": "terminale_c_physique_l04_champs_g_e_p06_q2",
            "type": "mcq",
            "prompt": "La déflexion électrostatique Y mesure :",
            "options": [
              "L'angle de sortie des plaques",
              "La distance entre le point d'impact dévié P et le point d'impact non dévié O' sur l'écran",
              "La longueur des plaques",
              "La tension d'accélération"
            ],
            "correctAnswerIndex": 1,
            "explanation": "La déflexion est la distance Y = O'P, sur l'écran, entre le point d'impact dévié et le point d'impact sans déviation."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "propriete",
          "stepTitle": "La déflexion est proportionnelle à la tension",
          "stepTheme": "La déflexion est proportionnelle à la tension",
          "stepBadge": "La déflexion est proportionnelle à la tension",
          "paragraphText": "Propriété essentielle : la déflexion subie par un faisceau d'électrons à la sortie d'un condensateur est proportionnelle à la tension appliquée aux plaques déflectrices.\nConséquence pratique : en mesurant Y sur l'écran, l'oscilloscope mesure la tension inconnue.",
          "exercise": {
            "id": "terminale_c_physique_l04_champs_g_e_p06_q3",
            "type": "mcq",
            "prompt": "Si la tension appliquée aux plaques déflectrices double, la déflexion Y :",
            "options": [
              "Est divisée par deux",
              "Ne change pas",
              "Est multipliée par quatre",
              "Double"
            ],
            "correctAnswerIndex": 3,
            "explanation": "Y = (q·l·D/(m·d·v₀²))·U est proportionnelle à U : si U double, Y double."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "exemple",
          "stepTitle": "L'énergie des électrons accélérés : Ec = e·U₀",
          "stepTheme": "L'énergie des électrons accélérés : Ec = e·U₀",
          "stepBadge": "L'énergie des électrons accélérés : Ec = e·U₀",
          "paragraphText": "Les électrons émis sans vitesse par la cathode sont accélérés par la tension U₀ = VA − VC > 0 : ils sont attirés par l'anode.\nLe théorème de l'énergie cinétique donne Ec = e·U₀ = 2,03 × 10⁻¹⁶ J pour U₀ = 1,27 kV, soit v₀ = 2,11 × 10⁷ m/s.",
          "exercise": {
            "id": "terminale_c_physique_l04_champs_g_e_p06_q4",
            "type": "mcq",
            "prompt": "L'énergie cinétique d'un électron accéléré sans vitesse initiale sous la tension U₀ vaut :",
            "options": [
              "Ec = e·U₀",
              "Ec = m·U₀",
              "Ec = e/U₀",
              "Ec = 0, car il part sans vitesse"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Théorème de l'énergie cinétique : Ec − 0 = W(F⃗) = e·U₀."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "propriete",
          "stepTitle": "La condition de sortie du condensateur",
          "stepTheme": "La condition de sortie du condensateur",
          "stepBadge": "La condition de sortie du condensateur",
          "paragraphText": "Pour sortir des plaques sans les heurter, la déviation verticale de l'électron à l'abscisse l doit rester inférieure à la demi-distance des plaques.\nExemple : pour des électrons de vitesse 2,11 × 10⁷ m/s et des plaques de 8 cm distantes de 3 cm, cela impose une tension de déviation inférieure à 356,1 V.",
          "exercise": {
            "id": "terminale_c_physique_l04_champs_g_e_p06_q5",
            "type": "mcq",
            "prompt": "Des électrons de vitesse v₀ = 2,11 × 10⁷ m/s entrent au milieu de deux plaques de longueur l = 8 cm, distantes de d = 3 cm. Ils sortent du condensateur sans heurter les plaques si la tension de déviation vérifie :",
            "options": [
              "U > 1,27 kV",
              "U < 356,1 V",
              "U = 120 V exactement",
              "Aucune condition n'est nécessaire"
            ],
            "correctAnswerIndex": 1,
            "explanation": "La condition y(l) < d/2 donne U < d²·m·v₀²/(e·l²) ≈ 356,1 V ; une tension de 120 V la satisfait."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "exemple",
          "stepTitle": "La déflexion de la situation : Y = 2,27 cm",
          "stepTheme": "La déflexion de la situation : Y = 2,27 cm",
          "stepBadge": "La déflexion de la situation : Y = 2,27 cm",
          "paragraphText": "Exemple : avec des électrons de vitesse 2,11 × 10⁷ m/s, L = 18 cm, l = 8 cm, d = 3 cm et U = 120 V, on obtient Y = 2,27 cm.\nC'est le déplacement du spot sur l'écran fluorescent de l'oscilloscope.",
          "exercise": {
            "id": "terminale_c_physique_l04_champs_g_e_p06_q6",
            "type": "mcq",
            "prompt": "Des électrons de vitesse v₀ = 2,11 × 10⁷ m/s sont déviés par des plaques de longueur l = 8 cm, distantes de d = 3 cm, sous U = 120 V ; l'écran est à L = 18 cm du centre des plaques. La déflexion du spot vaut :",
            "options": [
              "2,27 cm",
              "6,5 mm",
              "14,57°",
              "356,1 V"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Y = e·l·L·U/(m·d·v₀²) = (1,6 × 10⁻¹⁹ × 0,08 × 0,18 × 120) / (9,1 × 10⁻³¹ × 0,03 × (2,11 × 10⁷)²) ≈ 2,27 × 10⁻² m."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier les grandeurs de l'oscilloscope",
          "stepTheme": "Retenir : relier les grandeurs de l'oscilloscope",
          "stepBadge": "Retenir : relier les grandeurs de l'oscilloscope",
          "paragraphText": "Déviation, déflexion et accélération des électrons : chaque grandeur a sa formule.\nAvant de continuer, vérifie que tu sais ce que représente chacune, de tête.",
          "exercise": {
            "id": "terminale_c_physique_l04_champs_g_e_p06_relier",
            "type": "match",
            "prompt": "Oscilloscope : relie chaque expression à ce qu'elle représente.",
            "pairs": [
              {
                "left": "tan α = q·E·l/(m·v₀²)",
                "right": "La déviation angulaire"
              },
              {
                "left": "Y = O'P sur l'écran",
                "right": "La déflexion électrostatique"
              },
              {
                "left": "Y proportionnelle à U",
                "right": "Le principe de l'oscilloscope"
              },
              {
                "left": "Ec = e·U₀",
                "right": "L'énergie des électrons accélérés"
              }
            ],
            "explanation": "La déviation est l'angle entre v₀ et la vitesse de sortie : tan α = q·E·l/(m·v₀²). La déflexion Y = O'P est le déplacement du spot ; elle est proportionnelle à la tension U des plaques, ce qui permet de mesurer U. Le TEC donne Ec = e·U₀ pour des électrons accélérés sous U₀."
          }
        }
      ],
      "exercises": [
        {
          "id": "terminale_c_physique_l04_champs_g_e_p06_q1",
          "type": "mcq",
          "prompt": "La déviation angulaire α d'une particule à la sortie des plaques est l'angle entre :",
          "options": [
            "Les deux plaques",
            "Le champ E et la plaque positive",
            "La vitesse d'entrée v₀ et la vitesse de sortie vS",
            "La trajectoire et l'écran"
          ],
          "correctAnswerIndex": 2,
          "explanation": "La déviation est l'angle entre la vitesse d'entrée v₀ et la vitesse de sortie vS de la particule."
        },
        {
          "id": "terminale_c_physique_l04_champs_g_e_p06_q2",
          "type": "mcq",
          "prompt": "La déflexion électrostatique Y mesure :",
          "options": [
            "L'angle de sortie des plaques",
            "La distance entre le point d'impact dévié P et le point d'impact non dévié O' sur l'écran",
            "La longueur des plaques",
            "La tension d'accélération"
          ],
          "correctAnswerIndex": 1,
          "explanation": "La déflexion est la distance Y = O'P, sur l'écran, entre le point d'impact dévié et le point d'impact sans déviation."
        },
        {
          "id": "terminale_c_physique_l04_champs_g_e_p06_q3",
          "type": "mcq",
          "prompt": "Si la tension appliquée aux plaques déflectrices double, la déflexion Y :",
          "options": [
            "Est divisée par deux",
            "Ne change pas",
            "Est multipliée par quatre",
            "Double"
          ],
          "correctAnswerIndex": 3,
          "explanation": "Y = (q·l·D/(m·d·v₀²))·U est proportionnelle à U : si U double, Y double."
        },
        {
          "id": "terminale_c_physique_l04_champs_g_e_p06_q4",
          "type": "mcq",
          "prompt": "L'énergie cinétique d'un électron accéléré sans vitesse initiale sous la tension U₀ vaut :",
          "options": [
            "Ec = e·U₀",
            "Ec = m·U₀",
            "Ec = e/U₀",
            "Ec = 0, car il part sans vitesse"
          ],
          "correctAnswerIndex": 0,
          "explanation": "Théorème de l'énergie cinétique : Ec − 0 = W(F⃗) = e·U₀."
        },
        {
          "id": "terminale_c_physique_l04_champs_g_e_p06_q5",
          "type": "mcq",
          "prompt": "Des électrons de vitesse v₀ = 2,11 × 10⁷ m/s entrent au milieu de deux plaques de longueur l = 8 cm, distantes de d = 3 cm. Ils sortent du condensateur sans heurter les plaques si la tension de déviation vérifie :",
          "options": [
            "U > 1,27 kV",
            "U < 356,1 V",
            "U = 120 V exactement",
            "Aucune condition n'est nécessaire"
          ],
          "correctAnswerIndex": 1,
          "explanation": "La condition y(l) < d/2 donne U < d²·m·v₀²/(e·l²) ≈ 356,1 V ; une tension de 120 V la satisfait."
        },
        {
          "id": "terminale_c_physique_l04_champs_g_e_p06_q6",
          "type": "mcq",
          "prompt": "Des électrons de vitesse v₀ = 2,11 × 10⁷ m/s sont déviés par des plaques de longueur l = 8 cm, distantes de d = 3 cm, sous U = 120 V ; l'écran est à L = 18 cm du centre des plaques. La déflexion du spot vaut :",
          "options": [
            "2,27 cm",
            "6,5 mm",
            "14,57°",
            "356,1 V"
          ],
          "correctAnswerIndex": 0,
          "explanation": "Y = e·l·L·U/(m·d·v₀²) = (1,6 × 10⁻¹⁹ × 0,08 × 0,18 × 120) / (9,1 × 10⁻³¹ × 0,03 × (2,11 × 10⁷)²) ≈ 2,27 × 10⁻² m."
        },
        {
          "id": "terminale_c_physique_l04_champs_g_e_p06_relier",
          "type": "match",
          "prompt": "Oscilloscope : relie chaque expression à ce qu'elle représente.",
          "pairs": [
            {
              "left": "tan α = q·E·l/(m·v₀²)",
              "right": "La déviation angulaire"
            },
            {
              "left": "Y = O'P sur l'écran",
              "right": "La déflexion électrostatique"
            },
            {
              "left": "Y proportionnelle à U",
              "right": "Le principe de l'oscilloscope"
            },
            {
              "left": "Ec = e·U₀",
              "right": "L'énergie des électrons accélérés"
            }
          ],
          "explanation": "La déviation est l'angle entre v₀ et la vitesse de sortie : tan α = q·E·l/(m·v₀²). La déflexion Y = O'P est le déplacement du spot ; elle est proportionnelle à la tension U des plaques, ce qui permet de mesurer U. Le TEC donne Ec = e·U₀ pour des électrons accélérés sous U₀."
        }
      ]
    }
  ]
};
