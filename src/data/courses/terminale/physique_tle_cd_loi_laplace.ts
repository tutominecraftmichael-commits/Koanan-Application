import type { CurriculumChapter } from '../../../lib/curriculum/types';

// Leçon reprise de ecole-ci.org — « Leçon 8 : Loi de Laplace » (Terminale C/D ; format v2 : mini-leçons de 5 à 8 étapes).
// Source : https://lyc.ecole-ci.org/course/view.php?id=172
export const PHYSIQUE_TLE_CD_L08_LOI_LAPLACE: CurriculumChapter = {
  "id": "terminale_c_physique_l08_loi_laplace",
  "subjectId": "physique_chimie",
  "gradeLevel": "terminale_c",
  "alsoForGrades": [
    "terminale_d"
  ],
  "order": 8,
  "title": "Leçon 8 : Loi de Laplace",
  "summary": "Un conducteur parcouru par un courant et placé dans un champ magnétique subit la force de Laplace F = I·ℓ∧B. On détermine ses caractéristiques, sa valeur I·ℓ·B·sin α, et ses applications : balance de Cotton, roue de Barlow, haut-parleur.",
  "contentVersion": 2,
  "source": "https://lyc.ecole-ci.org/course/view.php?id=172",
  "points": [
    {
      "id": "terminale_c_physique_l08_loi_laplace_p01",
      "order": 1,
      "title": "Mise en évidence de la force de Laplace",
      "summary": "La tige de Laplace dévie et les rails de Laplace se mettent en mouvement : un conducteur parcouru par un courant dans un champ magnétique subit une force électromagnétique.",
      "conceptExplanation": "Dans l'expérience de la tige de Laplace, à la fermeture de l'interrupteur, le conducteur en cuivre placé dans un champ magnétique dévie.\nCette déviation change de sens si l'on modifie le sens du champ magnétique ou le sens du courant (changement de bornes) ; le conducteur reprend sa position si l'on supprime B ou si l'on ouvre l'interrupteur.\nDans l'expérience des rails de Laplace, une barre conductrice posée sur deux rails dans l'entrefer d'un aimant en U se met en mouvement lorsqu'elle est parcourue par un courant constant ; sa vitesse augmente avec l'intensité du courant.\nConclusion : un conducteur placé dans un champ magnétique et traversé par un courant électrique constant subit une force électromagnétique appelée force de Laplace, dont la valeur dépend de I et de B.",
      "keyRule": "Pas de courant ou pas de champ ⇒ pas de force ; inverser I ou B inverse le sens de la force.",
      "formulas": [
        {
          "name": "Conditions d'existence",
          "formula": "\\text{Force de Laplace} \\iff I \\neq 0 \\text{ et } B \\neq 0",
          "note": "Le conducteur doit être à la fois parcouru par un courant et plongé dans le champ."
        }
      ],
      "workedExample": {
        "title": "Les quatre cas de la tige OA",
        "statement": "Une tige de cuivre OA, mobile autour d'un axe, est placée dans un champ magnétique. Que se passe-t-il si : le circuit est fermé avec champ ? on intervertit les bornes ? le champ est supprimé ? le circuit est ouvert ?",
        "methodSteps": [
          "Circuit fermé et champ présent : la tige est déviée par la force de Laplace.",
          "Bornes interverties : le courant change de sens, la tige est déviée dans l'autre sens.",
          "Champ supprimé ou circuit ouvert : pas de force, la tige reste dans sa position d'équilibre verticale."
        ],
        "conclusion": "Circuit fermé avec champ : la tige dévie. Bornes interverties : elle dévie dans l'autre sens. Champ supprimé ou circuit ouvert : elle reste verticale, car il n'y a plus de force de Laplace."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "propriete",
          "stepTitle": "L'expérience de la tige de Laplace",
          "stepTheme": "L'expérience de la tige de Laplace",
          "stepBadge": "L'expérience de la tige de Laplace",
          "paragraphText": "Une tige conductrice suspendue dans un champ magnétique est traversée par un courant.\nÀ la fermeture de l'interrupteur K, on observe que le conducteur en cuivre dévie : il est donc soumis à une force.",
          "exercise": {
            "id": "terminale_c_physique_l08_loi_laplace_p01_q1",
            "type": "mcq",
            "prompt": "Dans l'expérience de la tige de Laplace, à la fermeture de l'interrupteur, on observe que :",
            "options": [
              "Le conducteur dévie",
              "Le conducteur chauffe sans bouger",
              "L'aimant se déplace",
              "Le courant s'arrête"
            ],
            "correctAnswerIndex": 0,
            "explanation": "La déviation de la tige montre qu'elle subit une force : c'est la force électromagnétique de Laplace."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "propriete",
          "stepTitle": "Le sens dépend de I et de B",
          "stepTheme": "Le sens dépend de I et de B",
          "stepBadge": "Le sens dépend de I et de B",
          "paragraphText": "La déviation change de sens si l'on modifie le sens du champ magnétique, par exemple en retournant l'aimant.\nElle change aussi de sens si l'on inverse le sens du courant en échangeant les bornes du générateur.",
          "exercise": {
            "id": "terminale_c_physique_l08_loi_laplace_p01_q2",
            "type": "mcq",
            "prompt": "La déviation de la tige de Laplace change de sens si l'on :",
            "options": [
              "Augmente seulement la longueur de la tige",
              "Inverse le sens du courant ou celui du champ magnétique",
              "Change la couleur de la tige",
              "Rapproche l'interrupteur"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Le sens de la force dépend à la fois du sens de B et du sens de I : inverser l'un des deux inverse la déviation."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "propriete",
          "stepTitle": "Sans courant ou sans champ : pas de force",
          "stepTheme": "Sans courant ou sans champ : pas de force",
          "stepBadge": "Sans courant ou sans champ : pas de force",
          "paragraphText": "Le conducteur reprend sa position si on supprime le champ B, ou si on ouvre l'interrupteur K.\nUne tige mobile autour d'un axe reste alors dans sa position d'équilibre verticale : la force de Laplace a disparu.",
          "exercise": {
            "id": "terminale_c_physique_l08_loi_laplace_p01_q3",
            "type": "mcq",
            "prompt": "La force de Laplace disparaît lorsque :",
            "options": [
              "La tige est en cuivre",
              "Le circuit est fermé",
              "On supprime le champ magnétique ou on ouvre le circuit",
              "Le courant est continu"
            ],
            "correctAnswerIndex": 2,
            "explanation": "Pour qu'il y ait une force de Laplace, il faut à la fois un courant dans le conducteur et un champ magnétique."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "propriete",
          "stepTitle": "Les rails de Laplace : la barre se met en mouvement",
          "stepTheme": "Les rails de Laplace : la barre se met en mouvement",
          "stepBadge": "Les rails de Laplace : la barre se met en mouvement",
          "paragraphText": "Deux rails horizontaux reliés à un générateur portent une barre conductrice, dans l'entrefer d'un aimant en U.\nLorsque la barre est parcourue par un courant constant, elle se met en mouvement le long des rails ; sa vitesse augmente avec l'intensité du courant.",
          "exercise": {
            "id": "terminale_c_physique_l08_loi_laplace_p01_q4",
            "type": "mcq",
            "prompt": "Dans l'expérience des rails de Laplace, la vitesse de la barre augmente lorsque :",
            "options": [
              "On éloigne l'aimant",
              "On coupe le courant",
              "On diminue l'intensité du courant",
              "On augmente l'intensité du courant"
            ],
            "correctAnswerIndex": 3,
            "explanation": "Plus l'intensité I du courant est grande, plus la force de Laplace est grande, donc plus la barre va vite."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "definition",
          "stepTitle": "La définition de la force de Laplace",
          "stepTheme": "La définition de la force de Laplace",
          "stepBadge": "La définition de la force de Laplace",
          "paragraphText": "• Force de Laplace : force électromagnétique subie par un conducteur placé dans un champ magnétique et traversé par un courant électrique constant.\nC'est la conclusion commune des expériences de la tige et des rails de Laplace.",
          "exercise": {
            "id": "terminale_c_physique_l08_loi_laplace_p01_q5",
            "type": "mcq",
            "prompt": "La force de Laplace est la force électromagnétique subie par :",
            "options": [
              "Un conducteur parcouru par un courant et placé dans un champ magnétique",
              "Un aimant immobile",
              "Un conducteur sans courant dans un champ électrique",
              "Une charge immobile"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Les expériences de la tige et des rails de Laplace montrent qu'il faut à la fois un conducteur parcouru par un courant et un champ magnétique."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "piege",
          "stepTitle": "Intervertir les bornes inverse la déviation",
          "stepTheme": "Intervertir les bornes inverse la déviation",
          "stepBadge": "Intervertir les bornes inverse la déviation",
          "paragraphText": "Une tige de cuivre OA, mobile autour d'un axe, est déviée dans un champ magnétique. On intervertit les bornes du générateur en gardant le même champ.\nLa tige est alors déviée dans l'autre sens : seul le sens du courant a changé, donc celui de la force.",
          "exercise": {
            "id": "terminale_c_physique_l08_loi_laplace_p01_q6",
            "type": "mcq",
            "prompt": "Une tige de cuivre OA, mobile autour d'un axe et parcourue par un courant, est déviée dans un champ magnétique B. On intervertit les bornes du générateur (même champ B) : la tige est :",
            "options": [
              "Déviée deux fois plus",
              "Déviée dans l'autre sens",
              "Immobile",
              "Déviée dans le même sens"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Inverser le sens du courant I inverse le sens de la force de Laplace : la tige est déviée dans l'autre sens."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier les observations",
          "stepTheme": "Retenir : relier les observations",
          "stepBadge": "Retenir : relier les observations",
          "paragraphText": "Les expériences de cette mini-leçon montrent quand la force de Laplace apparaît et comment elle change.\nAvant de continuer, vérifie que tu sais relier chaque situation à ce qu'on observe, de tête.",
          "exercise": {
            "id": "terminale_c_physique_l08_loi_laplace_p01_relier",
            "type": "match",
            "prompt": "Force de Laplace : relie chaque situation à ce qu'on observe.",
            "pairs": [
              {
                "left": "Courant nul ou champ nul",
                "right": "Aucune force de Laplace"
              },
              {
                "left": "Inverser le sens du courant",
                "right": "La force change de sens"
              },
              {
                "left": "Barre parcourue par un courant sur des rails",
                "right": "La barre se met en mouvement"
              },
              {
                "left": "Force de Laplace",
                "right": "Force sur un courant placé dans un champ B"
              }
            ],
            "explanation": "La force de Laplace s'exerce sur un conducteur parcouru par un courant dans un champ magnétique : sans courant ou sans champ, elle disparaît. Inverser I (ou B) inverse son sens. Sur les rails de Laplace, elle met la barre en mouvement."
          }
        }
      ],
      "exercises": [
        {
          "id": "terminale_c_physique_l08_loi_laplace_p01_q1",
          "type": "mcq",
          "prompt": "Dans l'expérience de la tige de Laplace, à la fermeture de l'interrupteur, on observe que :",
          "options": [
            "Le conducteur dévie",
            "Le conducteur chauffe sans bouger",
            "L'aimant se déplace",
            "Le courant s'arrête"
          ],
          "correctAnswerIndex": 0,
          "explanation": "La déviation de la tige montre qu'elle subit une force : c'est la force électromagnétique de Laplace."
        },
        {
          "id": "terminale_c_physique_l08_loi_laplace_p01_q2",
          "type": "mcq",
          "prompt": "La déviation de la tige de Laplace change de sens si l'on :",
          "options": [
            "Augmente seulement la longueur de la tige",
            "Inverse le sens du courant ou celui du champ magnétique",
            "Change la couleur de la tige",
            "Rapproche l'interrupteur"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Le sens de la force dépend à la fois du sens de B et du sens de I : inverser l'un des deux inverse la déviation."
        },
        {
          "id": "terminale_c_physique_l08_loi_laplace_p01_q3",
          "type": "mcq",
          "prompt": "La force de Laplace disparaît lorsque :",
          "options": [
            "La tige est en cuivre",
            "Le circuit est fermé",
            "On supprime le champ magnétique ou on ouvre le circuit",
            "Le courant est continu"
          ],
          "correctAnswerIndex": 2,
          "explanation": "Pour qu'il y ait une force de Laplace, il faut à la fois un courant dans le conducteur et un champ magnétique."
        },
        {
          "id": "terminale_c_physique_l08_loi_laplace_p01_q4",
          "type": "mcq",
          "prompt": "Dans l'expérience des rails de Laplace, la vitesse de la barre augmente lorsque :",
          "options": [
            "On éloigne l'aimant",
            "On coupe le courant",
            "On diminue l'intensité du courant",
            "On augmente l'intensité du courant"
          ],
          "correctAnswerIndex": 3,
          "explanation": "Plus l'intensité I du courant est grande, plus la force de Laplace est grande, donc plus la barre va vite."
        },
        {
          "id": "terminale_c_physique_l08_loi_laplace_p01_q5",
          "type": "mcq",
          "prompt": "La force de Laplace est la force électromagnétique subie par :",
          "options": [
            "Un conducteur parcouru par un courant et placé dans un champ magnétique",
            "Un aimant immobile",
            "Un conducteur sans courant dans un champ électrique",
            "Une charge immobile"
          ],
          "correctAnswerIndex": 0,
          "explanation": "Les expériences de la tige et des rails de Laplace montrent qu'il faut à la fois un conducteur parcouru par un courant et un champ magnétique."
        },
        {
          "id": "terminale_c_physique_l08_loi_laplace_p01_q6",
          "type": "mcq",
          "prompt": "Une tige de cuivre OA, mobile autour d'un axe et parcourue par un courant, est déviée dans un champ magnétique B. On intervertit les bornes du générateur (même champ B) : la tige est :",
          "options": [
            "Déviée deux fois plus",
            "Déviée dans l'autre sens",
            "Immobile",
            "Déviée dans le même sens"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Inverser le sens du courant I inverse le sens de la force de Laplace : la tige est déviée dans l'autre sens."
        },
        {
          "id": "terminale_c_physique_l08_loi_laplace_p01_relier",
          "type": "match",
          "prompt": "Force de Laplace : relie chaque situation à ce qu'on observe.",
          "pairs": [
            {
              "left": "Courant nul ou champ nul",
              "right": "Aucune force de Laplace"
            },
            {
              "left": "Inverser le sens du courant",
              "right": "La force change de sens"
            },
            {
              "left": "Barre parcourue par un courant sur des rails",
              "right": "La barre se met en mouvement"
            },
            {
              "left": "Force de Laplace",
              "right": "Force sur un courant placé dans un champ B"
            }
          ],
          "explanation": "La force de Laplace s'exerce sur un conducteur parcouru par un courant dans un champ magnétique : sans courant ou sans champ, elle disparaît. Inverser I (ou B) inverse son sens. Sur les rails de Laplace, elle met la barre en mouvement."
        }
      ]
    },
    {
      "id": "terminale_c_physique_l08_loi_laplace_p02",
      "order": 2,
      "title": "La loi de Laplace et les caractéristiques de la force",
      "summary": "F = I·ℓ∧B : point d'application au milieu du conducteur plongé, direction perpendiculaire au plan (ℓ, B), sens du trièdre direct.",
      "conceptExplanation": "Énoncé de la loi : un conducteur rectiligne de longueur ℓ, parcouru par un courant électrique constant d'intensité I et placé dans un champ magnétique uniforme B, est soumis à une force F appelée force de Laplace, d'expression vectorielle F = I·ℓ⃗ ∧ B⃗.\nSon point d'application est le milieu de la partie du conducteur placée dans le champ magnétique.\nSa direction est la perpendiculaire au plan formé par le conducteur rectiligne et le champ B.\nSon sens est tel que le trièdre (ℓ⃗, B⃗, F⃗) est direct ; on le trouve par la règle des trois doigts de la main droite : l'index indique le sens du courant I, le majeur le sens de B, alors le pouce indique le sens de F.",
      "keyRule": "Trois doigts de la main droite : index = I, majeur = B, pouce = F.",
      "formulas": [
        {
          "name": "Loi de Laplace (forme vectorielle)",
          "formula": "\\vec{F} = I \\, \\vec{\\ell} \\wedge \\vec{B}",
          "note": "Le vecteur ℓ a pour direction le conducteur et pour sens celui du courant."
        }
      ],
      "workedExample": {
        "title": "Représenter la force de Laplace",
        "statement": "Des conducteurs parcourus par des courants sont placés dans une zone de champ magnétique délimitée par un rectangle, avec B sortant (⊙) ou rentrant (⊗). Représente la force de Laplace sur chacun.",
        "methodSteps": [
          "On place l'index de la main droite dans le sens du courant I.",
          "On place le majeur dans le sens de B (sortant ou rentrant selon le symbole).",
          "Le pouce donne alors le sens de F, perpendiculaire au plan du schéma ou dans ce plan selon le cas."
        ],
        "conclusion": "Pour chaque conducteur, on applique la règle des trois doigts de la main droite : index = sens du courant, majeur = sens de B (⊙ ou ⊗), pouce = sens de F. La force est dans le plan de la figure, perpendiculaire au conducteur, et appliquée au milieu de la partie placée dans le champ."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "definition",
          "stepTitle": "L'énoncé de la loi de Laplace",
          "stepTheme": "L'énoncé de la loi de Laplace",
          "stepBadge": "L'énoncé de la loi de Laplace",
          "paragraphText": "• Loi de Laplace : un conducteur rectiligne de longueur ℓ, parcouru par un courant constant I dans un champ magnétique uniforme B, subit la force F = I·ℓ⃗ ∧ B⃗.\nLe produit vectoriel condense la direction, le sens et la valeur de la force.",
          "exercise": {
            "id": "terminale_c_physique_l08_loi_laplace_p02_q1",
            "type": "mcq",
            "prompt": "L'expression vectorielle de la force de Laplace est :",
            "options": [
              "$\\vec{F} = I \\vec{\\ell} \\wedge \\vec{B}$",
              "$\\vec{F} = q \\vec{E}$",
              "$\\vec{F} = I \\vec{\\ell} \\cdot \\vec{B}$ (produit scalaire)",
              "$\\vec{F} = \\vec{B}/(I \\ell)$"
            ],
            "correctAnswerIndex": 0,
            "explanation": "La loi de Laplace s'écrit avec un produit vectoriel : la force est perpendiculaire à ℓ⃗ et à B⃗."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "propriete",
          "stepTitle": "Le point d'application : le milieu du conducteur plongé",
          "stepTheme": "Le point d'application : le milieu du conducteur plongé",
          "stepBadge": "Le point d'application : le milieu du conducteur plongé",
          "paragraphText": "La force de Laplace s'applique au milieu de la partie du conducteur placée dans le champ magnétique.\nSi seule une portion du conducteur est dans le champ, c'est le milieu de cette portion qui compte.",
          "exercise": {
            "id": "terminale_c_physique_l08_loi_laplace_p02_q2",
            "type": "mcq",
            "prompt": "Le point d'application de la force de Laplace est :",
            "options": [
              "L'extrémité d'entrée du courant",
              "Le milieu de la partie du conducteur placée dans le champ",
              "Le centre de l'aimant",
              "Le générateur"
            ],
            "correctAnswerIndex": 1,
            "explanation": "La force s'applique au milieu de la portion du conducteur qui se trouve dans le champ magnétique."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "propriete",
          "stepTitle": "La direction : perpendiculaire au plan (conducteur, B)",
          "stepTheme": "La direction : perpendiculaire au plan (conducteur, B)",
          "stepBadge": "La direction : perpendiculaire au plan (conducteur, B)",
          "paragraphText": "La direction de F est la perpendiculaire au plan formé par le conducteur rectiligne et le vecteur B.\nC'est une conséquence directe du produit vectoriel : F est perpendiculaire à la fois à ℓ⃗ et à B⃗.",
          "exercise": {
            "id": "terminale_c_physique_l08_loi_laplace_p02_q3",
            "type": "mcq",
            "prompt": "La direction de la force de Laplace est :",
            "options": [
              "Celle du courant",
              "Celle du champ magnétique",
              "La perpendiculaire au plan formé par le conducteur et le champ B",
              "Toujours verticale"
            ],
            "correctAnswerIndex": 2,
            "explanation": "Le produit vectoriel I·ℓ⃗ ∧ B⃗ est perpendiculaire à ℓ⃗ et à B⃗, donc au plan qu'ils forment."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "methode",
          "stepTitle": "Le sens : la règle des trois doigts de la main droite",
          "stepTheme": "Le sens : la règle des trois doigts de la main droite",
          "stepBadge": "Le sens : la règle des trois doigts de la main droite",
          "paragraphText": "Règle des trois doigts de la main droite : l'index indique le sens du courant I, le majeur le sens de B.\nLe pouce indique alors le sens de F : les trois vecteurs forment un trièdre direct.",
          "exercise": {
            "id": "terminale_c_physique_l08_loi_laplace_p02_q4",
            "type": "mcq",
            "prompt": "Dans la règle des trois doigts de la main droite, le pouce indique le sens de F lorsque :",
            "options": [
              "L'index suit B et le majeur suit I",
              "L'index suit F et le majeur suit B",
              "Le pouce suit le courant",
              "L'index suit le sens du courant I et le majeur celui du champ B"
            ],
            "correctAnswerIndex": 3,
            "explanation": "Main droite : index = sens de I, majeur = sens de B, pouce = sens de F."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "propriete",
          "stepTitle": "Le trièdre (ℓ, B, F) est direct",
          "stepTheme": "Le trièdre (ℓ, B, F) est direct",
          "stepBadge": "Le trièdre (ℓ, B, F) est direct",
          "paragraphText": "Autre formulation : le sens de F est tel que le trièdre (ℓ⃗, B⃗, F⃗) est direct.\nC'est exactement ce que traduit la règle des trois doigts de la main droite, et non de la main gauche.",
          "exercise": {
            "id": "terminale_c_physique_l08_loi_laplace_p02_q5",
            "type": "mcq",
            "prompt": "Le sens de la force de Laplace est tel que le trièdre (ℓ⃗, B⃗, F⃗) est :",
            "options": [
              "Direct",
              "Indirect",
              "Plat",
              "Quelconque"
            ],
            "correctAnswerIndex": 0,
            "explanation": "F⃗ = I·ℓ⃗ ∧ B⃗ : par définition du produit vectoriel, le trièdre (ℓ⃗, B⃗, F⃗) est direct, ce que traduit la règle de la main droite."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "piege",
          "stepTitle": "La longueur utile : la partie plongée dans le champ",
          "stepTheme": "La longueur utile : la partie plongée dans le champ",
          "stepBadge": "La longueur utile : la partie plongée dans le champ",
          "paragraphText": "Piège : ℓ désigne la longueur du conducteur placée dans le champ, pas forcément sa longueur totale.\nExemple : une tige OA de 20 cm entièrement plongée dans le champ a une longueur utile ℓ = 20 cm, toute sa longueur.",
          "exercise": {
            "id": "terminale_c_physique_l08_loi_laplace_p02_q6",
            "type": "mcq",
            "prompt": "Dans la loi de Laplace, la longueur ℓ est celle :",
            "options": [
              "Du fil d'alimentation",
              "De la partie du conducteur placée dans le champ magnétique",
              "De l'aimant",
              "Du circuit entier"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Seule la portion soumise au champ subit la force : c'est elle qui fixe ℓ et le point d'application."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier les caractéristiques de F",
          "stepTheme": "Retenir : relier les caractéristiques de F",
          "stepBadge": "Retenir : relier les caractéristiques de F",
          "paragraphText": "La loi de Laplace donne toutes les caractéristiques de la force.\nAvant de continuer, vérifie que tu sais les retrouver, de tête.",
          "exercise": {
            "id": "terminale_c_physique_l08_loi_laplace_p02_relier",
            "type": "match",
            "prompt": "Loi de Laplace : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "F = I·ℓ⃗ ∧ B⃗",
                "right": "Loi de Laplace"
              },
              {
                "left": "Point d'application de F",
                "right": "Milieu de la partie placée dans le champ"
              },
              {
                "left": "Direction de F",
                "right": "Perpendiculaire au plan (conducteur, B)"
              },
              {
                "left": "Index, majeur, pouce de la main droite",
                "right": "I, B, F"
              }
            ],
            "explanation": "F = I·ℓ⃗ ∧ B⃗ s'applique au milieu de la portion plongée dans le champ, perpendiculairement au plan formé par le conducteur et B. Son sens : index = I, majeur = B, pouce = F (main droite)."
          }
        }
      ],
      "exercises": [
        {
          "id": "terminale_c_physique_l08_loi_laplace_p02_q1",
          "type": "mcq",
          "prompt": "L'expression vectorielle de la force de Laplace est :",
          "options": [
            "$\\vec{F} = I \\vec{\\ell} \\wedge \\vec{B}$",
            "$\\vec{F} = q \\vec{E}$",
            "$\\vec{F} = I \\vec{\\ell} \\cdot \\vec{B}$ (produit scalaire)",
            "$\\vec{F} = \\vec{B}/(I \\ell)$"
          ],
          "correctAnswerIndex": 0,
          "explanation": "La loi de Laplace s'écrit avec un produit vectoriel : la force est perpendiculaire à ℓ⃗ et à B⃗."
        },
        {
          "id": "terminale_c_physique_l08_loi_laplace_p02_q2",
          "type": "mcq",
          "prompt": "Le point d'application de la force de Laplace est :",
          "options": [
            "L'extrémité d'entrée du courant",
            "Le milieu de la partie du conducteur placée dans le champ",
            "Le centre de l'aimant",
            "Le générateur"
          ],
          "correctAnswerIndex": 1,
          "explanation": "La force s'applique au milieu de la portion du conducteur qui se trouve dans le champ magnétique."
        },
        {
          "id": "terminale_c_physique_l08_loi_laplace_p02_q3",
          "type": "mcq",
          "prompt": "La direction de la force de Laplace est :",
          "options": [
            "Celle du courant",
            "Celle du champ magnétique",
            "La perpendiculaire au plan formé par le conducteur et le champ B",
            "Toujours verticale"
          ],
          "correctAnswerIndex": 2,
          "explanation": "Le produit vectoriel I·ℓ⃗ ∧ B⃗ est perpendiculaire à ℓ⃗ et à B⃗, donc au plan qu'ils forment."
        },
        {
          "id": "terminale_c_physique_l08_loi_laplace_p02_q4",
          "type": "mcq",
          "prompt": "Dans la règle des trois doigts de la main droite, le pouce indique le sens de F lorsque :",
          "options": [
            "L'index suit B et le majeur suit I",
            "L'index suit F et le majeur suit B",
            "Le pouce suit le courant",
            "L'index suit le sens du courant I et le majeur celui du champ B"
          ],
          "correctAnswerIndex": 3,
          "explanation": "Main droite : index = sens de I, majeur = sens de B, pouce = sens de F."
        },
        {
          "id": "terminale_c_physique_l08_loi_laplace_p02_q5",
          "type": "mcq",
          "prompt": "Le sens de la force de Laplace est tel que le trièdre (ℓ⃗, B⃗, F⃗) est :",
          "options": [
            "Direct",
            "Indirect",
            "Plat",
            "Quelconque"
          ],
          "correctAnswerIndex": 0,
          "explanation": "F⃗ = I·ℓ⃗ ∧ B⃗ : par définition du produit vectoriel, le trièdre (ℓ⃗, B⃗, F⃗) est direct, ce que traduit la règle de la main droite."
        },
        {
          "id": "terminale_c_physique_l08_loi_laplace_p02_q6",
          "type": "mcq",
          "prompt": "Dans la loi de Laplace, la longueur ℓ est celle :",
          "options": [
            "Du fil d'alimentation",
            "De la partie du conducteur placée dans le champ magnétique",
            "De l'aimant",
            "Du circuit entier"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Seule la portion soumise au champ subit la force : c'est elle qui fixe ℓ et le point d'application."
        },
        {
          "id": "terminale_c_physique_l08_loi_laplace_p02_relier",
          "type": "match",
          "prompt": "Loi de Laplace : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "F = I·ℓ⃗ ∧ B⃗",
              "right": "Loi de Laplace"
            },
            {
              "left": "Point d'application de F",
              "right": "Milieu de la partie placée dans le champ"
            },
            {
              "left": "Direction de F",
              "right": "Perpendiculaire au plan (conducteur, B)"
            },
            {
              "left": "Index, majeur, pouce de la main droite",
              "right": "I, B, F"
            }
          ],
          "explanation": "F = I·ℓ⃗ ∧ B⃗ s'applique au milieu de la portion plongée dans le champ, perpendiculairement au plan formé par le conducteur et B. Son sens : index = I, majeur = B, pouce = F (main droite)."
        }
      ]
    },
    {
      "id": "terminale_c_physique_l08_loi_laplace_p03",
      "order": 3,
      "title": "La valeur de la force : F = I·ℓ·B·sin α",
      "summary": "F dépend de l'angle α entre le conducteur et B : maximale (I·ℓ·B) si le conducteur est perpendiculaire aux lignes de champ, nulle s'il leur est parallèle.",
      "conceptExplanation": "La valeur de la force de Laplace est F = I·ℓ·B·|sin α|, où α est l'angle entre le vecteur ℓ⃗ (direction du conducteur, sens du courant) et le vecteur B⃗.\nSi le conducteur est perpendiculaire à B, α = 90° et sin α = 1 : la force est maximale et vaut F = I·ℓ·B.\nSi le conducteur est parallèle aux lignes de champ, sin α = 0 : la force est nulle, malgré la présence du courant et du champ.\nExemple 1 : un conducteur de 0,4 m parcouru par 12 A dans un champ de 0,25 T, incliné de 30° sur les lignes de champ, subit F = 0,4 × 12 × 0,25 × sin 30° = 0,6 N. Exemple 2 : un conducteur de longueur d = 20 cm parcouru par 500 mA, perpendiculaire à un champ de 0,4 T, subit F = I·d·B = 0,04 N, et le moment de cette force par rapport à une extrémité vaut F·d/2 = 0,004 N·m.",
      "keyRule": "F = I·ℓ·B·sin α : tout est dans l'angle — 90° ⇒ F max ; 0° ⇒ F = 0.",
      "formulas": [
        {
          "name": "Valeur de la force de Laplace",
          "formula": "F = I \\ell B \\, |\\sin\\alpha|",
          "note": "α est l'angle entre le conducteur (sens du courant) et B."
        },
        {
          "name": "Cas perpendiculaire",
          "formula": "F = I \\ell B",
          "note": "Quand le conducteur est perpendiculaire aux lignes de champ (α = 90°)."
        }
      ],
      "workedExample": {
        "title": "Un conducteur incliné dans le champ",
        "statement": "Un conducteur de 0,4 m, parcouru par 12 A, est placé dans un champ uniforme de 0,25 T. Calcule la force pour un angle de 30° entre le conducteur et les lignes de champ.",
        "methodSteps": [
          "On applique F = I·ℓ·B·sin α avec les données de l'énoncé.",
          "Le produit I·ℓ·B vaut 1,2 N, et sin 30° vaut un demi.",
          "On obtient F = 0,6 N."
        ],
        "conclusion": "F = I·ℓ·B·sin 30° = 0,4 × 12 × 0,25 × 0,5 = 0,6 N. Pour un angle de 45°, la même méthode donne F = 1,2 × sin 45° ≈ 0,85 N."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "propriete",
          "stepTitle": "La formule générale",
          "stepTheme": "La formule générale",
          "stepBadge": "La formule générale",
          "paragraphText": "La norme du produit vectoriel donne F = I·ℓ·B·|sin α|.\nLa valeur absolue rappelle que l'intensité d'une force est toujours positive, quel que soit l'angle orienté.",
          "exercise": {
            "id": "terminale_c_physique_l08_loi_laplace_p03_q1",
            "type": "mcq",
            "prompt": "La valeur de la force de Laplace sur un conducteur de longueur ℓ parcouru par I dans un champ B vaut :",
            "options": [
              "$F = I \\ell B \\sin\\alpha$",
              "$F = I \\ell B \\cos\\alpha$",
              "$F = I \\ell/B$",
              "$F = I + \\ell + B$"
            ],
            "correctAnswerIndex": 0,
            "explanation": "La norme du produit vectoriel I·ℓ⃗ ∧ B⃗ vaut I·ℓ·B·sin α, α étant l'angle entre ℓ⃗ et B⃗."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "propriete",
          "stepTitle": "Le cas maximal : conducteur perpendiculaire à B",
          "stepTheme": "Le cas maximal : conducteur perpendiculaire à B",
          "stepBadge": "Le cas maximal : conducteur perpendiculaire à B",
          "paragraphText": "Pour un conducteur perpendiculaire aux lignes de champ, α = 90° et sin α = 1.\nLa force prend sa valeur maximale F = I·ℓ·B : c'est le cas de la balance de Cotton et des rails de Laplace.",
          "exercise": {
            "id": "terminale_c_physique_l08_loi_laplace_p03_q2",
            "type": "mcq",
            "prompt": "La force de Laplace est maximale lorsque le conducteur est :",
            "options": [
              "Parallèle aux lignes de champ",
              "Perpendiculaire aux lignes de champ",
              "Incliné à 45°",
              "Hors du champ"
            ],
            "correctAnswerIndex": 1,
            "explanation": "sin α est maximal (= 1) pour α = 90° : la force vaut alors I·ℓ·B."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "piege",
          "stepTitle": "Le cas nul : conducteur parallèle à B",
          "stepTheme": "Le cas nul : conducteur parallèle à B",
          "stepBadge": "Le cas nul : conducteur parallèle à B",
          "paragraphText": "Piège : si le conducteur est parallèle aux lignes de champ, α = 0 et sin α = 0.\nLa force de Laplace est alors nulle, même avec un courant élevé et un champ intense.",
          "exercise": {
            "id": "terminale_c_physique_l08_loi_laplace_p03_q3",
            "type": "mcq",
            "prompt": "Un conducteur rectiligne placé parallèlement aux lignes de champ, parcouru par un courant, subit une force de Laplace :",
            "options": [
              "Maximale",
              "Égale à I·ℓ·B",
              "Nulle",
              "Égale à son poids"
            ],
            "correctAnswerIndex": 2,
            "explanation": "F = I·ℓ·B·sin(0°) = 0 : le produit vectoriel de deux vecteurs parallèles est nul."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "exemple",
          "stepTitle": "Calcul : F = 0,6 N à 30°",
          "stepTheme": "Calcul : F = 0,6 N à 30°",
          "stepBadge": "Calcul : F = 0,6 N à 30°",
          "paragraphText": "Exemple : un conducteur de longueur ℓ = 0,4 m, parcouru par I = 12 A, est placé dans un champ B = 0,25 T ; le produit I·ℓ·B vaut 1,2 N.\nIncliné de 30° sur les lignes de champ, il subit F = 1,2 × sin 30° = 0,6 N, exactement la moitié de la valeur maximale.",
          "exercise": {
            "id": "terminale_c_physique_l08_loi_laplace_p03_q4",
            "type": "mcq",
            "prompt": "Un conducteur de longueur 0,4 m, parcouru par un courant de 12 A, est placé dans un champ uniforme de 0,25 T ; il fait un angle de 30° avec les lignes de champ. La force de Laplace vaut :",
            "options": [
              "1,2 N",
              "2,4 N",
              "0,3 N",
              "0,6 N"
            ],
            "correctAnswerIndex": 3,
            "explanation": "F = I·ℓ·B·sin 30° = 0,4 × 12 × 0,25 × 0,5 = 0,6 N."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "exemple",
          "stepTitle": "Calculer une force et son moment",
          "stepTheme": "Calculer une force et son moment",
          "stepBadge": "Calculer une force et son moment",
          "paragraphText": "Exemple : un conducteur de longueur d = 20 cm, parcouru par I = 500 mA, est perpendiculaire à un champ B = 0,4 T : F = I·d·B = 0,5 × 0,20 × 0,4 = 0,04 N.\nLe moment de cette force par rapport à une extrémité du conducteur vaut F·d/2 = 0,004 N·m, car la force s'applique au milieu.",
          "exercise": {
            "id": "terminale_c_physique_l08_loi_laplace_p03_q5",
            "type": "mcq",
            "prompt": "Un conducteur de longueur d = 20 cm, parcouru par un courant I = 500 mA, est placé perpendiculairement à un champ uniforme B = 0,4 T. La force de Laplace vaut :",
            "options": [
              "0,04 N",
              "0,4 N",
              "4 N",
              "0,004 N"
            ],
            "correctAnswerIndex": 0,
            "explanation": "F = I·d·B = 0,5 × 0,20 × 0,4 = 0,04 N. Attention : 0,004 est la valeur du moment F·d/2 (en N·m), pas celle de la force."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "propriete",
          "stepTitle": "La force croît avec I, ℓ et B",
          "stepTheme": "La force croît avec I, ℓ et B",
          "stepBadge": "La force croît avec I, ℓ et B",
          "paragraphText": "La formule montre que F est proportionnelle à chacun des trois facteurs I, ℓ et B.\nC'est cohérent avec les observations des rails de Laplace : la barre accélère davantage quand l'intensité augmente.",
          "exercise": {
            "id": "terminale_c_physique_l08_loi_laplace_p03_q6",
            "type": "mcq",
            "prompt": "Toutes choses égales par ailleurs, si l'on double à la fois I et B, la force de Laplace est multipliée par :",
            "options": [
              "2",
              "4",
              "8",
              "Elle ne change pas"
            ],
            "correctAnswerIndex": 1,
            "explanation": "F est proportionnelle à I et à B : doubler les deux facteurs quadruple la force."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier chaque cas à la valeur de F",
          "stepTheme": "Retenir : relier chaque cas à la valeur de F",
          "stepBadge": "Retenir : relier chaque cas à la valeur de F",
          "paragraphText": "Tout dépend de l'angle entre le conducteur et le champ.\nAvant de continuer, vérifie que tu sais ce que vaut la force dans chaque cas, de tête.",
          "exercise": {
            "id": "terminale_c_physique_l08_loi_laplace_p03_relier",
            "type": "match",
            "prompt": "Conducteur de longueur ℓ parcouru par I dans un champ B : relie chaque situation à la valeur de la force.",
            "pairs": [
              {
                "left": "Cas général (angle α)",
                "right": "F = I·ℓ·B·|sin α|"
              },
              {
                "left": "Conducteur perpendiculaire à B",
                "right": "F maximale : F = I·ℓ·B"
              },
              {
                "left": "Conducteur parallèle à B",
                "right": "F = 0"
              },
              {
                "left": "On double l'intensité I",
                "right": "La force double"
              }
            ],
            "explanation": "F = I·ℓ·B·|sin α| : maximale (I·ℓ·B) pour α = 90°, nulle pour α = 0 (conducteur parallèle aux lignes de champ). F est proportionnelle à I, ℓ et B : doubler I double F."
          }
        }
      ],
      "exercises": [
        {
          "id": "terminale_c_physique_l08_loi_laplace_p03_q1",
          "type": "mcq",
          "prompt": "La valeur de la force de Laplace sur un conducteur de longueur ℓ parcouru par I dans un champ B vaut :",
          "options": [
            "$F = I \\ell B \\sin\\alpha$",
            "$F = I \\ell B \\cos\\alpha$",
            "$F = I \\ell/B$",
            "$F = I + \\ell + B$"
          ],
          "correctAnswerIndex": 0,
          "explanation": "La norme du produit vectoriel I·ℓ⃗ ∧ B⃗ vaut I·ℓ·B·sin α, α étant l'angle entre ℓ⃗ et B⃗."
        },
        {
          "id": "terminale_c_physique_l08_loi_laplace_p03_q2",
          "type": "mcq",
          "prompt": "La force de Laplace est maximale lorsque le conducteur est :",
          "options": [
            "Parallèle aux lignes de champ",
            "Perpendiculaire aux lignes de champ",
            "Incliné à 45°",
            "Hors du champ"
          ],
          "correctAnswerIndex": 1,
          "explanation": "sin α est maximal (= 1) pour α = 90° : la force vaut alors I·ℓ·B."
        },
        {
          "id": "terminale_c_physique_l08_loi_laplace_p03_q3",
          "type": "mcq",
          "prompt": "Un conducteur rectiligne placé parallèlement aux lignes de champ, parcouru par un courant, subit une force de Laplace :",
          "options": [
            "Maximale",
            "Égale à I·ℓ·B",
            "Nulle",
            "Égale à son poids"
          ],
          "correctAnswerIndex": 2,
          "explanation": "F = I·ℓ·B·sin(0°) = 0 : le produit vectoriel de deux vecteurs parallèles est nul."
        },
        {
          "id": "terminale_c_physique_l08_loi_laplace_p03_q4",
          "type": "mcq",
          "prompt": "Un conducteur de longueur 0,4 m, parcouru par un courant de 12 A, est placé dans un champ uniforme de 0,25 T ; il fait un angle de 30° avec les lignes de champ. La force de Laplace vaut :",
          "options": [
            "1,2 N",
            "2,4 N",
            "0,3 N",
            "0,6 N"
          ],
          "correctAnswerIndex": 3,
          "explanation": "F = I·ℓ·B·sin 30° = 0,4 × 12 × 0,25 × 0,5 = 0,6 N."
        },
        {
          "id": "terminale_c_physique_l08_loi_laplace_p03_q5",
          "type": "mcq",
          "prompt": "Un conducteur de longueur d = 20 cm, parcouru par un courant I = 500 mA, est placé perpendiculairement à un champ uniforme B = 0,4 T. La force de Laplace vaut :",
          "options": [
            "0,04 N",
            "0,4 N",
            "4 N",
            "0,004 N"
          ],
          "correctAnswerIndex": 0,
          "explanation": "F = I·d·B = 0,5 × 0,20 × 0,4 = 0,04 N. Attention : 0,004 est la valeur du moment F·d/2 (en N·m), pas celle de la force."
        },
        {
          "id": "terminale_c_physique_l08_loi_laplace_p03_q6",
          "type": "mcq",
          "prompt": "Toutes choses égales par ailleurs, si l'on double à la fois I et B, la force de Laplace est multipliée par :",
          "options": [
            "2",
            "4",
            "8",
            "Elle ne change pas"
          ],
          "correctAnswerIndex": 1,
          "explanation": "F est proportionnelle à I et à B : doubler les deux facteurs quadruple la force."
        },
        {
          "id": "terminale_c_physique_l08_loi_laplace_p03_relier",
          "type": "match",
          "prompt": "Conducteur de longueur ℓ parcouru par I dans un champ B : relie chaque situation à la valeur de la force.",
          "pairs": [
            {
              "left": "Cas général (angle α)",
              "right": "F = I·ℓ·B·|sin α|"
            },
            {
              "left": "Conducteur perpendiculaire à B",
              "right": "F maximale : F = I·ℓ·B"
            },
            {
              "left": "Conducteur parallèle à B",
              "right": "F = 0"
            },
            {
              "left": "On double l'intensité I",
              "right": "La force double"
            }
          ],
          "explanation": "F = I·ℓ·B·|sin α| : maximale (I·ℓ·B) pour α = 90°, nulle pour α = 0 (conducteur parallèle aux lignes de champ). F est proportionnelle à I, ℓ et B : doubler I double F."
        }
      ]
    },
    {
      "id": "terminale_c_physique_l08_loi_laplace_p04",
      "order": 4,
      "title": "Application 1 : la balance de Cotton",
      "summary": "En équilibrant le moment de la force de Laplace par celui d'un poids connu, la balance de Cotton mesure la valeur d'un champ magnétique.",
      "conceptExplanation": "La balance de Cotton comprend un bras de fléau supportant un plateau et, sur l'autre bras, un circuit électrique dont une partie plonge dans le champ magnétique à mesurer.\nLes portions en arcs de cercle ont leurs forces dont les droites d'action passent par l'axe de rotation O : leurs moments sont nuls et elles n'ont aucune influence sur l'équilibre.\nÀ l'équilibre, le théorème des moments donne F·d = P·d', soit I·ℓ·B = m·g avec des bras égaux : on en tire B = m·g/(I·ℓ).\nExemple 1 : pour ℓ = 3 cm, I = 8 A, B = 0,5 T et g = 10 N/kg, la masse d'équilibre vaut m = I·ℓ·B/g = 0,012 kg. Exemple 2 : si, en faisant varier la masse, on obtient une droite I = k·m de coefficient k = 1600 A/kg avec ℓ = 2,9 cm, on en tire B = g/(k·ℓ) ≈ 0,215 T.",
      "keyRule": "Balance de Cotton : à l'équilibre, I·ℓ·B = m·g — un champ se « pèse ».",
      "formulas": [
        {
          "name": "Équilibre de la balance de Cotton",
          "formula": "I \\ell B = m g \\quad \\text{donc} \\quad B = \\frac{m g}{I \\ell}",
          "note": "Lorsque les deux bras de levier sont égaux (d = d')."
        }
      ],
      "workedExample": {
        "title": "La masse d'équilibre d'une balance de Cotton",
        "statement": "Une balance de Cotton (bras égaux) possède un conducteur actif de 3 cm traversé par 8 A, placé perpendiculairement au champ B = 0,5 T (g = 10 N/kg). Quelle masse faut-il placer dans le plateau pour équilibrer la balance ?",
        "methodSteps": [
          "À l'équilibre, le moment de la force de Laplace compense celui du poids : I·ℓ·B = m·g.",
          "On isole la masse : m = I·ℓ·B/g.",
          "L'application numérique de la solution donne m = 0,012 kg, soit 12 g."
        ],
        "conclusion": "À l'équilibre, I·ℓ·B = m·g, donc m = I·ℓ·B/g = 8 × 0,03 × 0,5 / 10 = 0,012 kg, soit 12 g."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "definition",
          "stepTitle": "L'intérêt de la balance de Cotton",
          "stepTheme": "L'intérêt de la balance de Cotton",
          "stepBadge": "L'intérêt de la balance de Cotton",
          "paragraphText": "La balance de Cotton permet de déterminer la valeur du champ magnétique B.\nOn transforme ainsi une mesure de champ en une pesée, beaucoup plus précise.",
          "exercise": {
            "id": "terminale_c_physique_l08_loi_laplace_p04_q1",
            "type": "mcq",
            "prompt": "La balance de Cotton est un dispositif qui permet de mesurer :",
            "options": [
              "La valeur d'un champ magnétique B",
              "Une intensité inconnue seulement",
              "La masse d'un aimant",
              "La température d'un conducteur"
            ],
            "correctAnswerIndex": 0,
            "explanation": "En équilibrant la force de Laplace par un poids connu, on en déduit B = m·g/(I·ℓ)."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "propriete",
          "stepTitle": "La condition d'équilibre : le théorème des moments",
          "stepTheme": "La condition d'équilibre : le théorème des moments",
          "stepBadge": "La condition d'équilibre : le théorème des moments",
          "paragraphText": "Le fléau est mobile autour d'un axe horizontal fixe : son équilibre s'écrit avec le théorème des moments.\nLa somme des moments des forces extérieures par rapport à l'axe de rotation doit être nulle.",
          "exercise": {
            "id": "terminale_c_physique_l08_loi_laplace_p04_q2",
            "type": "mcq",
            "prompt": "L'équilibre du fléau de la balance de Cotton s'écrit :",
            "options": [
              "Somme des forces = 0 uniquement",
              "Somme des moments des forces par rapport à l'axe de rotation = 0",
              "Force de Laplace = 0",
              "I = 0"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Le fléau tourne autour d'un axe fixe : à l'équilibre, la somme des moments des forces extérieures par rapport à cet axe est nulle, ∑M(Δ)(Fext) = 0."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "propriete",
          "stepTitle": "Les arcs de cercle ne comptent pas",
          "stepTheme": "Les arcs de cercle ne comptent pas",
          "stepBadge": "Les arcs de cercle ne comptent pas",
          "paragraphText": "Les portions CA et DE du circuit sont des arcs de cercle de centre O, l'axe de rotation.\nLes forces de Laplace qui s'y exercent ont des droites d'action qui passent par l'axe en O : leurs moments par rapport à l'axe sont nuls.",
          "exercise": {
            "id": "terminale_c_physique_l08_loi_laplace_p04_q3",
            "type": "mcq",
            "prompt": "Les forces de Laplace sur les arcs de cercle du circuit n'influencent pas l'équilibre car :",
            "options": [
              "Elles sont nulles",
              "Le courant n'y passe pas",
              "Leurs droites d'action rencontrent l'axe de rotation, donc leurs moments sont nuls",
              "Elles se compensent deux à deux"
            ],
            "correctAnswerIndex": 2,
            "explanation": "Une force dont la droite d'action rencontre l'axe de rotation a un moment nul par rapport à cet axe : elle n'intervient pas dans l'équilibre."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "propriete",
          "stepTitle": "La relation d'équilibre I·ℓ·B = m·g",
          "stepTheme": "La relation d'équilibre I·ℓ·B = m·g",
          "stepBadge": "La relation d'équilibre I·ℓ·B = m·g",
          "paragraphText": "Avec des bras de levier égaux (d = d'), l'égalité des moments F·d = P·d' se simplifie.\nIl reste I·ℓ·B = m·g, d'où l'expression de B en fonction de grandeurs toutes mesurables.",
          "exercise": {
            "id": "terminale_c_physique_l08_loi_laplace_p04_q4",
            "type": "mcq",
            "prompt": "À l'équilibre de la balance de Cotton (bras égaux), la relation entre les grandeurs est :",
            "options": [
              "I·ℓ·B = m/g",
              "B = I·ℓ·m·g",
              "I·ℓ = m·g·B",
              "I·ℓ·B = m·g"
            ],
            "correctAnswerIndex": 3,
            "explanation": "L'égalité des moments F·d = P·d' avec d = d' donne I·ℓ·B = m·g, d'où B = m·g/(I·ℓ)."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "exemple",
          "stepTitle": "Calcul : m = 0,012 kg",
          "stepTheme": "Calcul : m = 0,012 kg",
          "stepBadge": "Calcul : m = 0,012 kg",
          "paragraphText": "Exemple : une balance de Cotton a un conducteur actif de 3 cm, traversé par 8 A, perpendiculaire à un champ de 0,5 T (g = 10 N/kg).\nOn calcule m = I·ℓ·B/g = 0,012 kg, soit 12 grammes dans le plateau.",
          "exercise": {
            "id": "terminale_c_physique_l08_loi_laplace_p04_q5",
            "type": "mcq",
            "prompt": "Une balance de Cotton (bras égaux) possède un conducteur actif de longueur ℓ = 3 cm, traversé par I = 8 A, perpendiculaire à un champ B = 0,5 T (g = 10 N/kg). La masse à placer dans le plateau pour l'équilibrer vaut :",
            "options": [
              "0,012 kg",
              "0,12 kg",
              "1,2 kg",
              "0,0012 kg"
            ],
            "correctAnswerIndex": 0,
            "explanation": "m = I·ℓ·B/g = 8 × 0,03 × 0,5 / 10 = 0,012 kg."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "exemple",
          "stepTitle": "Mesurer B avec la courbe I = f(m)",
          "stepTheme": "Mesurer B avec la courbe I = f(m)",
          "stepBadge": "Mesurer B avec la courbe I = f(m)",
          "paragraphText": "Exemple : avec une balance de Cotton (ℓ = 2,9 cm, g = 10 N/kg), on fait varier la masse marquée et on relève I : la courbe I = f(m) est une droite passant par l'origine, de coefficient k = 1600 A/kg.\nPar identification avec I = (g/(ℓ·B))·m, on obtient B = g/(k·ℓ) ≈ 0,215 T.",
          "exercise": {
            "id": "terminale_c_physique_l08_loi_laplace_p04_q6",
            "type": "mcq",
            "prompt": "Avec une balance de Cotton (bras égaux, ℓ = 2,9 cm, g = 10 N/kg), on relève l'intensité d'équilibre I pour plusieurs masses m : la courbe I = f(m) est une droite passant par l'origine, de coefficient k = 1600 A/kg. La valeur du champ magnétique vaut :",
            "options": [
              "0,5 T",
              "0,215 T",
              "1600 T",
              "0,04 T"
            ],
            "correctAnswerIndex": 1,
            "explanation": "I·ℓ·B = m·g donne I = (g/(ℓ·B))·m, donc k = g/(ℓ·B) et B = g/(k·ℓ) = 10/(1600 × 0,029) ≈ 0,215 T."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier les idées de la balance de Cotton",
          "stepTheme": "Retenir : relier les idées de la balance de Cotton",
          "stepBadge": "Retenir : relier les idées de la balance de Cotton",
          "paragraphText": "La balance de Cotton transforme la mesure d'un champ en une pesée.\nAvant de continuer, vérifie que tu sais relier chaque élément à son rôle, de tête.",
          "exercise": {
            "id": "terminale_c_physique_l08_loi_laplace_p04_relier",
            "type": "match",
            "prompt": "Balance de Cotton (bras de levier égaux) : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "Balance de Cotton",
                "right": "Mesurer B par une pesée"
              },
              {
                "left": "I·ℓ·B = m·g",
                "right": "La condition d'équilibre"
              },
              {
                "left": "B = m·g/(I·ℓ)",
                "right": "La valeur du champ mesuré"
              },
              {
                "left": "Arcs de cercle centrés sur l'axe",
                "right": "Forces de moment nul"
              }
            ],
            "explanation": "À l'équilibre, le moment de la force de Laplace compense celui du poids de la masse marquée : I·ℓ·B = m·g, d'où B = m·g/(I·ℓ). Sur les arcs de cercle centrés sur l'axe, les forces passent par l'axe : leur moment est nul."
          }
        }
      ],
      "exercises": [
        {
          "id": "terminale_c_physique_l08_loi_laplace_p04_q1",
          "type": "mcq",
          "prompt": "La balance de Cotton est un dispositif qui permet de mesurer :",
          "options": [
            "La valeur d'un champ magnétique B",
            "Une intensité inconnue seulement",
            "La masse d'un aimant",
            "La température d'un conducteur"
          ],
          "correctAnswerIndex": 0,
          "explanation": "En équilibrant la force de Laplace par un poids connu, on en déduit B = m·g/(I·ℓ)."
        },
        {
          "id": "terminale_c_physique_l08_loi_laplace_p04_q2",
          "type": "mcq",
          "prompt": "L'équilibre du fléau de la balance de Cotton s'écrit :",
          "options": [
            "Somme des forces = 0 uniquement",
            "Somme des moments des forces par rapport à l'axe de rotation = 0",
            "Force de Laplace = 0",
            "I = 0"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Le fléau tourne autour d'un axe fixe : à l'équilibre, la somme des moments des forces extérieures par rapport à cet axe est nulle, ∑M(Δ)(Fext) = 0."
        },
        {
          "id": "terminale_c_physique_l08_loi_laplace_p04_q3",
          "type": "mcq",
          "prompt": "Les forces de Laplace sur les arcs de cercle du circuit n'influencent pas l'équilibre car :",
          "options": [
            "Elles sont nulles",
            "Le courant n'y passe pas",
            "Leurs droites d'action rencontrent l'axe de rotation, donc leurs moments sont nuls",
            "Elles se compensent deux à deux"
          ],
          "correctAnswerIndex": 2,
          "explanation": "Une force dont la droite d'action rencontre l'axe de rotation a un moment nul par rapport à cet axe : elle n'intervient pas dans l'équilibre."
        },
        {
          "id": "terminale_c_physique_l08_loi_laplace_p04_q4",
          "type": "mcq",
          "prompt": "À l'équilibre de la balance de Cotton (bras égaux), la relation entre les grandeurs est :",
          "options": [
            "I·ℓ·B = m/g",
            "B = I·ℓ·m·g",
            "I·ℓ = m·g·B",
            "I·ℓ·B = m·g"
          ],
          "correctAnswerIndex": 3,
          "explanation": "L'égalité des moments F·d = P·d' avec d = d' donne I·ℓ·B = m·g, d'où B = m·g/(I·ℓ)."
        },
        {
          "id": "terminale_c_physique_l08_loi_laplace_p04_q5",
          "type": "mcq",
          "prompt": "Une balance de Cotton (bras égaux) possède un conducteur actif de longueur ℓ = 3 cm, traversé par I = 8 A, perpendiculaire à un champ B = 0,5 T (g = 10 N/kg). La masse à placer dans le plateau pour l'équilibrer vaut :",
          "options": [
            "0,012 kg",
            "0,12 kg",
            "1,2 kg",
            "0,0012 kg"
          ],
          "correctAnswerIndex": 0,
          "explanation": "m = I·ℓ·B/g = 8 × 0,03 × 0,5 / 10 = 0,012 kg."
        },
        {
          "id": "terminale_c_physique_l08_loi_laplace_p04_q6",
          "type": "mcq",
          "prompt": "Avec une balance de Cotton (bras égaux, ℓ = 2,9 cm, g = 10 N/kg), on relève l'intensité d'équilibre I pour plusieurs masses m : la courbe I = f(m) est une droite passant par l'origine, de coefficient k = 1600 A/kg. La valeur du champ magnétique vaut :",
          "options": [
            "0,5 T",
            "0,215 T",
            "1600 T",
            "0,04 T"
          ],
          "correctAnswerIndex": 1,
          "explanation": "I·ℓ·B = m·g donne I = (g/(ℓ·B))·m, donc k = g/(ℓ·B) et B = g/(k·ℓ) = 10/(1600 × 0,029) ≈ 0,215 T."
        },
        {
          "id": "terminale_c_physique_l08_loi_laplace_p04_relier",
          "type": "match",
          "prompt": "Balance de Cotton (bras de levier égaux) : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "Balance de Cotton",
              "right": "Mesurer B par une pesée"
            },
            {
              "left": "I·ℓ·B = m·g",
              "right": "La condition d'équilibre"
            },
            {
              "left": "B = m·g/(I·ℓ)",
              "right": "La valeur du champ mesuré"
            },
            {
              "left": "Arcs de cercle centrés sur l'axe",
              "right": "Forces de moment nul"
            }
          ],
          "explanation": "À l'équilibre, le moment de la force de Laplace compense celui du poids de la masse marquée : I·ℓ·B = m·g, d'où B = m·g/(I·ℓ). Sur les arcs de cercle centrés sur l'axe, les forces passent par l'axe : leur moment est nul."
        }
      ]
    },
    {
      "id": "terminale_c_physique_l08_loi_laplace_p05",
      "order": 5,
      "title": "Applications 2 : roue de Barlow et haut-parleur",
      "summary": "La roue de Barlow tourne sous l'effet des forces de Laplace successives sur ses rayons ; le haut-parleur convertit un courant variable en vibration sonore.",
      "conceptExplanation": "La roue de Barlow est un disque de cuivre mobile autour d'un axe horizontal, dont le bas plonge dans une solution conductrice, dans le champ d'un aimant en U.\nÀ la fermeture du circuit, le rayon qui plonge dans la solution est traversé par le courant et subit la force de Laplace ; il sort de la solution, un autre rayon y pénètre, et l'ensemble tourne dans le sens de F : c'est un ancêtre du moteur électrique.\nLe haut-parleur transforme des courants électriques en ondes sonores : il est constitué d'un aimant, d'une bobine et d'une membrane solidaire de la bobine.\nLes variations du courant dans la bobine créent une force de Laplace variable qui fait vibrer la membrane, et cette vibration crée le son.",
      "keyRule": "Laplace au travail : un courant dans un champ ⇒ un mouvement (roue, membrane) — le principe du moteur et du haut-parleur.",
      "formulas": [
        {
          "name": "Principe commun",
          "formula": "\\text{Courant variable ou successif} \\Rightarrow F \\text{ de Laplace} \\Rightarrow \\text{mouvement}",
          "note": "Rotation continue pour Barlow, vibration pour le haut-parleur."
        }
      ],
      "workedExample": {
        "title": "Pourquoi la roue de Barlow tourne-t-elle en continu ?",
        "statement": "Explique le fonctionnement de la roue de Barlow après la fermeture du circuit.",
        "methodSteps": [
          "Le rayon immergé, parcouru par le courant radial dans le champ de l'aimant en U, subit une force de Laplace tangentielle.",
          "Si la force est suffisante, ce rayon sort de la solution conductrice.",
          "Le rayon suivant y pénètre à son tour et subit la même force : la rotation s'entretient, dans le sens de F."
        ],
        "conclusion": "Le rayon du disque qui plonge dans la solution conductrice est parcouru par le courant et placé dans le champ de l'aimant : il subit une force de Laplace qui fait tourner le disque. En sortant de la solution, ce rayon n'est plus parcouru par le courant et le rayon suivant prend le relais : la roue tourne en continu."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "definition",
          "stepTitle": "La constitution de la roue de Barlow",
          "stepTheme": "La constitution de la roue de Barlow",
          "stepBadge": "La constitution de la roue de Barlow",
          "paragraphText": "La roue de Barlow est un disque de cuivre mobile autour d'un axe horizontal relié à une borne du générateur.\nL'autre borne est reliée à une cuve de solution conductrice en contact avec le bas du disque, et un aimant en U crée le champ autour de cette portion basse.",
          "exercise": {
            "id": "terminale_c_physique_l08_loi_laplace_p05_q1",
            "type": "mcq",
            "prompt": "La roue de Barlow est constituée principalement :",
            "options": [
              "D'un disque de cuivre mobile autour d'un axe, plongeant dans une solution conductrice, dans le champ d'un aimant en U",
              "D'un pendule et d'un ressort",
              "De deux rails et d'une barre",
              "D'une bobine et d'une membrane"
            ],
            "correctAnswerIndex": 0,
            "explanation": "La roue de Barlow associe un disque de cuivre mobile, une cuve de solution conductrice et un aimant en U ; la bobine et la membrane sont les éléments d'un haut-parleur."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "propriete",
          "stepTitle": "Le rayon immergé subit la force de Laplace",
          "stepTheme": "Le rayon immergé subit la force de Laplace",
          "stepBadge": "Le rayon immergé subit la force de Laplace",
          "paragraphText": "Le courant traverse le disque depuis l'axe vers la cuve, le long du rayon immergé.\nCe rayon, conducteur parcouru par un courant dans un champ magnétique, est exactement dans la situation de la loi de Laplace.",
          "exercise": {
            "id": "terminale_c_physique_l08_loi_laplace_p05_q2",
            "type": "mcq",
            "prompt": "Dans la roue de Barlow, l'élément qui subit la force de Laplace est :",
            "options": [
              "L'aimant en U",
              "Le rayon du disque qui plonge dans la solution conductrice et qui est traversé par le courant",
              "L'axe de rotation",
              "La cuve"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Le rayon immergé est un conducteur parcouru par un courant dans un champ magnétique : il joue le rôle du conducteur de longueur ℓ de la loi de Laplace."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "propriete",
          "stepTitle": "Les rayons se succèdent : la rotation s'entretient",
          "stepTheme": "Les rayons se succèdent : la rotation s'entretient",
          "stepBadge": "Les rayons se succèdent : la rotation s'entretient",
          "paragraphText": "Chaque rayon, en sortant de la solution, cesse d'être parcouru par le courant ; le suivant prend sa place.\nLa force de Laplace s'exerce donc toujours sur le rayon immergé : la roue tourne continûment dans le sens de F.",
          "exercise": {
            "id": "terminale_c_physique_l08_loi_laplace_p05_q3",
            "type": "mcq",
            "prompt": "La roue de Barlow tourne de façon continue parce que :",
            "options": [
              "Le disque est parfaitement équilibré",
              "Le courant chauffe la solution",
              "Les rayons se succèdent dans la solution et chacun subit à son tour la force de Laplace",
              "L'aimant tourne avec la roue"
            ],
            "correctAnswerIndex": 2,
            "explanation": "Les rayons se suivent les uns après les autres dans la solution : la force de Laplace s'exerce toujours sur un rayon et entretient la rotation."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "definition",
          "stepTitle": "Le haut-parleur : convertir le courant en son",
          "stepTheme": "Le haut-parleur : convertir le courant en son",
          "stepBadge": "Le haut-parleur : convertir le courant en son",
          "paragraphText": "• Haut-parleur : appareil qui transforme des courants électriques en ondes sonores.\nIl est constitué d'un aimant, d'une bobine mobile et d'une membrane solidaire de la bobine.",
          "exercise": {
            "id": "terminale_c_physique_l08_loi_laplace_p05_q4",
            "type": "mcq",
            "prompt": "Un haut-parleur transforme :",
            "options": [
              "Le son en courant électrique",
              "La lumière en son",
              "La chaleur en son",
              "Des courants électriques en ondes sonores"
            ],
            "correctAnswerIndex": 3,
            "explanation": "Le haut-parleur convertit un courant électrique variable en vibration de sa membrane, donc en onde sonore."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "propriete",
          "stepTitle": "La membrane vibre sous la force de Laplace",
          "stepTheme": "La membrane vibre sous la force de Laplace",
          "stepBadge": "La membrane vibre sous la force de Laplace",
          "paragraphText": "La bobine du haut-parleur, placée dans le champ de l'aimant, est parcourue par le courant à reproduire.\nLes variations de ce courant créent une force de Laplace variable qui fait vibrer la membrane solidaire de la bobine : cette vibration crée le son.",
          "exercise": {
            "id": "terminale_c_physique_l08_loi_laplace_p05_q5",
            "type": "mcq",
            "prompt": "Dans un haut-parleur, la membrane vibre parce que :",
            "options": [
              "Les variations du courant dans la bobine créent une force de Laplace variable",
              "L'aimant chauffe l'air",
              "Un moteur fait tourner la bobine",
              "Le courant est continu et constant"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Courant variable ⇒ force de Laplace variable ⇒ vibration de la membrane ⇒ son."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "piege",
          "stepTitle": "Un courant constant ne produit pas de son",
          "stepTheme": "Un courant constant ne produit pas de son",
          "stepBadge": "Un courant constant ne produit pas de son",
          "paragraphText": "Piège : avec un courant constant, la force de Laplace sur la bobine du haut-parleur est constante.\nLa membrane se déplacerait d'une position fixe sans vibrer : c'est la variation du courant qui produit le son.",
          "exercise": {
            "id": "terminale_c_physique_l08_loi_laplace_p05_q6",
            "type": "mcq",
            "prompt": "Si la bobine d'un haut-parleur était parcourue par un courant rigoureusement constant, la membrane :",
            "options": [
              "Vibrerait de plus en plus fort",
              "Se déplacerait vers une position fixe sans vibrer (pas de son entretenu)",
              "Tournerait comme la roue de Barlow",
              "Fondrait immédiatement"
            ],
            "correctAnswerIndex": 1,
            "explanation": "La force de Laplace serait constante : pas de vibration, donc pas d'onde sonore."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier les appareils à leur principe",
          "stepTheme": "Retenir : relier les appareils à leur principe",
          "stepBadge": "Retenir : relier les appareils à leur principe",
          "paragraphText": "La force de Laplace fait tourner des roues et vibrer des membranes.\nAvant de continuer, vérifie que tu sais relier chaque situation à son effet, de tête.",
          "exercise": {
            "id": "terminale_c_physique_l08_loi_laplace_p05_relier",
            "type": "match",
            "prompt": "Applications de la force de Laplace : relie chaque situation à son effet.",
            "pairs": [
              {
                "left": "Roue de Barlow",
                "right": "Le rayon immergé est poussé : la roue tourne"
              },
              {
                "left": "Haut-parleur",
                "right": "Transforme un courant électrique en son"
              },
              {
                "left": "Courant variable dans la bobine",
                "right": "La membrane vibre"
              },
              {
                "left": "Courant constant dans la bobine",
                "right": "Aucun son"
              }
            ],
            "explanation": "Dans la roue de Barlow, le rayon immergé parcouru par le courant subit la force de Laplace, et les rayons se succèdent : la roue tourne. Dans un haut-parleur, un courant variable crée une force variable qui fait vibrer la membrane ; un courant constant ne produit aucun son."
          }
        }
      ],
      "exercises": [
        {
          "id": "terminale_c_physique_l08_loi_laplace_p05_q1",
          "type": "mcq",
          "prompt": "La roue de Barlow est constituée principalement :",
          "options": [
            "D'un disque de cuivre mobile autour d'un axe, plongeant dans une solution conductrice, dans le champ d'un aimant en U",
            "D'un pendule et d'un ressort",
            "De deux rails et d'une barre",
            "D'une bobine et d'une membrane"
          ],
          "correctAnswerIndex": 0,
          "explanation": "La roue de Barlow associe un disque de cuivre mobile, une cuve de solution conductrice et un aimant en U ; la bobine et la membrane sont les éléments d'un haut-parleur."
        },
        {
          "id": "terminale_c_physique_l08_loi_laplace_p05_q2",
          "type": "mcq",
          "prompt": "Dans la roue de Barlow, l'élément qui subit la force de Laplace est :",
          "options": [
            "L'aimant en U",
            "Le rayon du disque qui plonge dans la solution conductrice et qui est traversé par le courant",
            "L'axe de rotation",
            "La cuve"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Le rayon immergé est un conducteur parcouru par un courant dans un champ magnétique : il joue le rôle du conducteur de longueur ℓ de la loi de Laplace."
        },
        {
          "id": "terminale_c_physique_l08_loi_laplace_p05_q3",
          "type": "mcq",
          "prompt": "La roue de Barlow tourne de façon continue parce que :",
          "options": [
            "Le disque est parfaitement équilibré",
            "Le courant chauffe la solution",
            "Les rayons se succèdent dans la solution et chacun subit à son tour la force de Laplace",
            "L'aimant tourne avec la roue"
          ],
          "correctAnswerIndex": 2,
          "explanation": "Les rayons se suivent les uns après les autres dans la solution : la force de Laplace s'exerce toujours sur un rayon et entretient la rotation."
        },
        {
          "id": "terminale_c_physique_l08_loi_laplace_p05_q4",
          "type": "mcq",
          "prompt": "Un haut-parleur transforme :",
          "options": [
            "Le son en courant électrique",
            "La lumière en son",
            "La chaleur en son",
            "Des courants électriques en ondes sonores"
          ],
          "correctAnswerIndex": 3,
          "explanation": "Le haut-parleur convertit un courant électrique variable en vibration de sa membrane, donc en onde sonore."
        },
        {
          "id": "terminale_c_physique_l08_loi_laplace_p05_q5",
          "type": "mcq",
          "prompt": "Dans un haut-parleur, la membrane vibre parce que :",
          "options": [
            "Les variations du courant dans la bobine créent une force de Laplace variable",
            "L'aimant chauffe l'air",
            "Un moteur fait tourner la bobine",
            "Le courant est continu et constant"
          ],
          "correctAnswerIndex": 0,
          "explanation": "Courant variable ⇒ force de Laplace variable ⇒ vibration de la membrane ⇒ son."
        },
        {
          "id": "terminale_c_physique_l08_loi_laplace_p05_q6",
          "type": "mcq",
          "prompt": "Si la bobine d'un haut-parleur était parcourue par un courant rigoureusement constant, la membrane :",
          "options": [
            "Vibrerait de plus en plus fort",
            "Se déplacerait vers une position fixe sans vibrer (pas de son entretenu)",
            "Tournerait comme la roue de Barlow",
            "Fondrait immédiatement"
          ],
          "correctAnswerIndex": 1,
          "explanation": "La force de Laplace serait constante : pas de vibration, donc pas d'onde sonore."
        },
        {
          "id": "terminale_c_physique_l08_loi_laplace_p05_relier",
          "type": "match",
          "prompt": "Applications de la force de Laplace : relie chaque situation à son effet.",
          "pairs": [
            {
              "left": "Roue de Barlow",
              "right": "Le rayon immergé est poussé : la roue tourne"
            },
            {
              "left": "Haut-parleur",
              "right": "Transforme un courant électrique en son"
            },
            {
              "left": "Courant variable dans la bobine",
              "right": "La membrane vibre"
            },
            {
              "left": "Courant constant dans la bobine",
              "right": "Aucun son"
            }
          ],
          "explanation": "Dans la roue de Barlow, le rayon immergé parcouru par le courant subit la force de Laplace, et les rayons se succèdent : la roue tourne. Dans un haut-parleur, un courant variable crée une force variable qui fait vibrer la membrane ; un courant constant ne produit aucun son."
        }
      ]
    },
    {
      "id": "terminale_c_physique_l08_loi_laplace_p06",
      "order": 6,
      "title": "Équilibre d'une tige mobile et courants de Foucault",
      "summary": "L'équilibre des moments donne l'inclinaison d'une tige de Laplace ; les courants de Foucault expliquent des pertes d'énergie et le freinage électromagnétique.",
      "conceptExplanation": "Exemple : une tige OA (ℓ = 20 cm, m = 10 g), mobile autour d'un axe horizontal en O, entièrement plongée dans un champ B = 5 × 10⁻² T et parcourue par I = 5 A, s'équilibre inclinée d'un angle α par rapport à la verticale (g = 10 N/kg).\nLe bilan des forces comprend la réaction de l'axe, le poids et la force de Laplace ; le théorème des moments donne F = P·sin α, soit sin α = I·ℓ·B/(m·g) = 0,5, d'où α = 30°.\nAutre exemple : pour une tige de 20 g inclinée de 10°, dans un champ B = 0,5 T, dont la partie parcourue par le courant descend sur une hauteur h = 5 cm sous l'axe, le même raisonnement conduit à I = m·g·sin(2α)/(2·h·B) ≈ 1,36 A.\nLes courants de Foucault sont des courants créés dans une masse conductrice par la variation d'un champ magnétique ou par le déplacement de la masse dans un champ ; ils provoquent des pertes par effet Joule (d'où les tôles feuilletées des transformateurs) mais aussi le freinage électromagnétique sans contact des trains et poids lourds.",
      "keyRule": "Tige en équilibre : moment de F = moment du poids ; courant de Foucault = courant induit dans une masse conductrice, à l'origine des freins électromagnétiques.",
      "formulas": [
        {
          "name": "Inclinaison de la tige de Laplace",
          "formula": "\\sin\\alpha = \\frac{I \\ell B}{m g}",
          "note": "Obtenu en égalant les moments du poids et de la force de Laplace par rapport à l'axe."
        },
        {
          "name": "Courants de Foucault",
          "formula": "\\text{Courants induits dans une masse conductrice par } \\Delta B \\text{ ou par un déplacement dans } B",
          "note": "Effets : échauffement par effet Joule et forces de Laplace de freinage."
        }
      ],
      "workedExample": {
        "title": "L'inclinaison d'une tige OA à l'équilibre",
        "statement": "La tige OA, mobile autour d'un axe horizontal en O, de longueur 20 cm et de masse 10 g, est entièrement plongée dans un champ de 5 × 10⁻² T et parcourue par un courant de 5 A (g = 10 m/s²). Détermine son inclinaison α par rapport à la verticale.",
        "methodSteps": [
          "Bilan des forces : réaction du support, poids de la tige et force de Laplace.",
          "Équilibre autour de l'axe : les moments donnent F = P·sin α, avec F = I·ℓ·B et P = m·g.",
          "sin α = 0,5, donc α = 30°."
        ],
        "conclusion": "Les moments par rapport à l'axe donnent I·ℓ·B·(ℓ/2) = m·g·(ℓ/2)·sin α, soit sin α = I·ℓ·B/(m·g) = (5 × 0,20 × 5 × 10⁻²)/(0,010 × 10) = 0,5 : α = 30°."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "propriete",
          "stepTitle": "Le bilan des forces sur la tige mobile",
          "stepTheme": "Le bilan des forces sur la tige mobile",
          "stepBadge": "Le bilan des forces sur la tige mobile",
          "paragraphText": "Prenons une tige OA, mobile autour d'un axe horizontal en O, parcourue par un courant et plongée dans un champ magnétique. On dresse le bilan des forces extérieures qui s'exercent sur elle.\nOn y trouve la réaction de l'axe, le poids de la tige et la force de Laplace.",
          "exercise": {
            "id": "terminale_c_physique_l08_loi_laplace_p06_q1",
            "type": "mcq",
            "prompt": "Une tige de cuivre OA, mobile autour d'un axe horizontal en O, est parcourue par un courant et plongée dans un champ magnétique ; elle s'équilibre inclinée. Le bilan des forces qui s'exercent sur elle comprend :",
            "options": [
              "Le poids seul",
              "La réaction de l'axe, le poids et la force de Laplace",
              "La force de Laplace et les frottements seulement",
              "Le poids et la poussée d'Archimède"
            ],
            "correctAnswerIndex": 1,
            "explanation": "La tige subit la réaction de l'axe en O, son poids (en son centre de gravité) et la force de Laplace (au milieu de la partie plongée dans le champ)."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "methode",
          "stepTitle": "L'équilibre autour d'un axe fixe",
          "stepTheme": "L'équilibre autour d'un axe fixe",
          "stepBadge": "L'équilibre autour d'un axe fixe",
          "paragraphText": "Pour un solide mobile autour d'un axe fixe, l'équilibre exige deux conditions.\nLa somme des forces extérieures est nulle, et la somme de leurs moments par rapport à l'axe est nulle : c'est la seconde qui donne l'inclinaison.",
          "exercise": {
            "id": "terminale_c_physique_l08_loi_laplace_p06_q2",
            "type": "mcq",
            "prompt": "Les conditions d'équilibre d'une tige mobile autour d'un axe fixe sont :",
            "options": [
              "Somme des forces ≠ 0 et somme des moments = 0",
              "Somme des vitesses = 0",
              "Somme des forces extérieures = 0 et somme de leurs moments par rapport à l'axe = 0",
              "Force de Laplace = poids en norme uniquement"
            ],
            "correctAnswerIndex": 2,
            "explanation": "Pour un solide mobile autour d'un axe fixe à l'équilibre, la somme des forces extérieures et la somme de leurs moments par rapport à l'axe sont nulles."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "exemple",
          "stepTitle": "L'inclinaison de la tige : α = 30°",
          "stepTheme": "L'inclinaison de la tige : α = 30°",
          "stepBadge": "L'inclinaison de la tige : α = 30°",
          "paragraphText": "Les moments par rapport à l'axe conduisent à I·ℓ·B = m·g·sin α.\nExemple : avec I = 5 A, ℓ = 0,20 m, B = 5 × 10⁻² T, m = 10 g et g = 10 N/kg, sin α vaut un demi : α = 30°.",
          "exercise": {
            "id": "terminale_c_physique_l08_loi_laplace_p06_q3",
            "type": "mcq",
            "prompt": "Une tige OA de longueur 20 cm et de masse 10 g, mobile autour d'un axe horizontal en O, est entièrement plongée dans un champ B = 5 × 10⁻² T et parcourue par I = 5 A (g = 10 N/kg). Son inclinaison α par rapport à la verticale, à l'équilibre, vaut :",
            "options": [
              "10°",
              "45°",
              "60°",
              "30°"
            ],
            "correctAnswerIndex": 3,
            "explanation": "sin α = I·ℓ·B/(m·g) = 0,05/0,1 = 0,5 donne α = 30°."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "exemple",
          "stepTitle": "Retrouver le courant d'équilibre",
          "stepTheme": "Retrouver le courant d'équilibre",
          "stepBadge": "Retrouver le courant d'équilibre",
          "paragraphText": "Exemple : une tige de 20 g, mobile autour d'un axe horizontal, est plongée dans un champ B = 0,5 T ; la partie parcourue par le courant descend sur une hauteur h = 5 cm sous l'axe. Elle s'équilibre inclinée de 10°.\nL'équilibre des moments donne I = m·g·sin(2α)/(2·h·B), soit environ 1,36 A.",
          "exercise": {
            "id": "terminale_c_physique_l08_loi_laplace_p06_q4",
            "type": "mcq",
            "prompt": "Une tige de masse 20 g, mobile autour d'un axe horizontal, est plongée dans un champ B = 0,5 T ; la partie parcourue par le courant descend sur une hauteur h = 5 cm sous l'axe. L'équilibre des moments donne I = m·g·sin(2α)/(2·h·B). Pour une inclinaison α = 10°, le courant vaut environ :",
            "options": [
              "1,36 A",
              "5 A",
              "0,5 A",
              "13,6 A"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Avec m = 0,02 kg, sin 20° ≈ 0,34, h = 0,05 m et B = 0,5 T, la formule donne environ 1,36 A (et non 13,6 A : attention aux conversions en kg et en m)."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "definition",
          "stepTitle": "Les courants de Foucault",
          "stepTheme": "Les courants de Foucault",
          "stepBadge": "Les courants de Foucault",
          "paragraphText": "• Courants de Foucault : courants électriques créés dans une masse conductrice par la variation d'un champ magnétique extérieur, ou par le déplacement de cette masse dans un champ magnétique.\nIls sont une conséquence de l'induction électromagnétique.",
          "exercise": {
            "id": "terminale_c_physique_l08_loi_laplace_p06_q5",
            "type": "mcq",
            "prompt": "Les courants de Foucault sont des courants créés dans une masse conductrice par :",
            "options": [
              "Un générateur branché à la masse",
              "La variation d'un champ magnétique traversant le milieu, ou le déplacement de la masse dans un champ",
              "Le frottement de la masse",
              "Une réaction chimique"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Ce sont des courants induits : ils apparaissent quand le champ magnétique varie dans la masse conductrice ou quand celle-ci se déplace dans un champ."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "propriete",
          "stepTitle": "Freinage électromagnétique et tôles feuilletées",
          "stepTheme": "Freinage électromagnétique et tôles feuilletées",
          "stepBadge": "Freinage électromagnétique et tôles feuilletées",
          "paragraphText": "Les courants de Foucault créent des forces de Laplace qui s'opposent au déplacement : c'est le freinage électromagnétique, sans contact ni usure, des trains et des poids lourds.\nMais ils causent aussi des pertes par effet Joule dans les transformateurs : on y limite leur circulation en feuilletant les circuits magnétiques en tôles.",
          "exercise": {
            "id": "terminale_c_physique_l08_loi_laplace_p06_q6",
            "type": "mcq",
            "prompt": "Les circuits magnétiques des transformateurs sont constitués de tôles feuilletées afin de :",
            "options": [
              "Augmenter les courants de Foucault",
              "Faciliter le montage",
              "Limiter les courants de Foucault et les pertes par effet Joule qui en découlent",
              "Rendre le transformateur plus lourd"
            ],
            "correctAnswerIndex": 2,
            "explanation": "Des tôles fines et isolées entre elles empêchent les courants de Foucault de circuler dans toute la masse : les pertes par effet Joule diminuent."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier les notions clés",
          "stepTheme": "Retenir : relier les notions clés",
          "stepBadge": "Retenir : relier les notions clés",
          "paragraphText": "Équilibre d'une tige mobile et courants de Foucault terminent cette leçon.\nAvant de continuer, vérifie que tu sais relier chaque notion à ce qui lui correspond, de tête.",
          "exercise": {
            "id": "terminale_c_physique_l08_loi_laplace_p06_relier",
            "type": "match",
            "prompt": "Tige mobile et courants de Foucault : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "sin α = I·ℓ·B/(m·g)",
                "right": "Inclinaison de la tige à l'équilibre"
              },
              {
                "left": "Équilibre autour d'un axe fixe",
                "right": "Somme des moments nulle"
              },
              {
                "left": "Courants de Foucault",
                "right": "Courants induits dans une masse conductrice"
              },
              {
                "left": "Freinage électromagnétique",
                "right": "Freinage sans contact ni usure"
              }
            ],
            "explanation": "Pour une tige mobile autour d'un axe, l'équilibre exige une somme des moments nulle, d'où sin α = I·ℓ·B/(m·g). Les courants de Foucault, induits dans une masse conductrice, créent des forces qui s'opposent au mouvement : c'est le freinage électromagnétique, sans contact ni usure."
          }
        }
      ],
      "exercises": [
        {
          "id": "terminale_c_physique_l08_loi_laplace_p06_q1",
          "type": "mcq",
          "prompt": "Une tige de cuivre OA, mobile autour d'un axe horizontal en O, est parcourue par un courant et plongée dans un champ magnétique ; elle s'équilibre inclinée. Le bilan des forces qui s'exercent sur elle comprend :",
          "options": [
            "Le poids seul",
            "La réaction de l'axe, le poids et la force de Laplace",
            "La force de Laplace et les frottements seulement",
            "Le poids et la poussée d'Archimède"
          ],
          "correctAnswerIndex": 1,
          "explanation": "La tige subit la réaction de l'axe en O, son poids (en son centre de gravité) et la force de Laplace (au milieu de la partie plongée dans le champ)."
        },
        {
          "id": "terminale_c_physique_l08_loi_laplace_p06_q2",
          "type": "mcq",
          "prompt": "Les conditions d'équilibre d'une tige mobile autour d'un axe fixe sont :",
          "options": [
            "Somme des forces ≠ 0 et somme des moments = 0",
            "Somme des vitesses = 0",
            "Somme des forces extérieures = 0 et somme de leurs moments par rapport à l'axe = 0",
            "Force de Laplace = poids en norme uniquement"
          ],
          "correctAnswerIndex": 2,
          "explanation": "Pour un solide mobile autour d'un axe fixe à l'équilibre, la somme des forces extérieures et la somme de leurs moments par rapport à l'axe sont nulles."
        },
        {
          "id": "terminale_c_physique_l08_loi_laplace_p06_q3",
          "type": "mcq",
          "prompt": "Une tige OA de longueur 20 cm et de masse 10 g, mobile autour d'un axe horizontal en O, est entièrement plongée dans un champ B = 5 × 10⁻² T et parcourue par I = 5 A (g = 10 N/kg). Son inclinaison α par rapport à la verticale, à l'équilibre, vaut :",
          "options": [
            "10°",
            "45°",
            "60°",
            "30°"
          ],
          "correctAnswerIndex": 3,
          "explanation": "sin α = I·ℓ·B/(m·g) = 0,05/0,1 = 0,5 donne α = 30°."
        },
        {
          "id": "terminale_c_physique_l08_loi_laplace_p06_q4",
          "type": "mcq",
          "prompt": "Une tige de masse 20 g, mobile autour d'un axe horizontal, est plongée dans un champ B = 0,5 T ; la partie parcourue par le courant descend sur une hauteur h = 5 cm sous l'axe. L'équilibre des moments donne I = m·g·sin(2α)/(2·h·B). Pour une inclinaison α = 10°, le courant vaut environ :",
          "options": [
            "1,36 A",
            "5 A",
            "0,5 A",
            "13,6 A"
          ],
          "correctAnswerIndex": 0,
          "explanation": "Avec m = 0,02 kg, sin 20° ≈ 0,34, h = 0,05 m et B = 0,5 T, la formule donne environ 1,36 A (et non 13,6 A : attention aux conversions en kg et en m)."
        },
        {
          "id": "terminale_c_physique_l08_loi_laplace_p06_q5",
          "type": "mcq",
          "prompt": "Les courants de Foucault sont des courants créés dans une masse conductrice par :",
          "options": [
            "Un générateur branché à la masse",
            "La variation d'un champ magnétique traversant le milieu, ou le déplacement de la masse dans un champ",
            "Le frottement de la masse",
            "Une réaction chimique"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Ce sont des courants induits : ils apparaissent quand le champ magnétique varie dans la masse conductrice ou quand celle-ci se déplace dans un champ."
        },
        {
          "id": "terminale_c_physique_l08_loi_laplace_p06_q6",
          "type": "mcq",
          "prompt": "Les circuits magnétiques des transformateurs sont constitués de tôles feuilletées afin de :",
          "options": [
            "Augmenter les courants de Foucault",
            "Faciliter le montage",
            "Limiter les courants de Foucault et les pertes par effet Joule qui en découlent",
            "Rendre le transformateur plus lourd"
          ],
          "correctAnswerIndex": 2,
          "explanation": "Des tôles fines et isolées entre elles empêchent les courants de Foucault de circuler dans toute la masse : les pertes par effet Joule diminuent."
        },
        {
          "id": "terminale_c_physique_l08_loi_laplace_p06_relier",
          "type": "match",
          "prompt": "Tige mobile et courants de Foucault : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "sin α = I·ℓ·B/(m·g)",
              "right": "Inclinaison de la tige à l'équilibre"
            },
            {
              "left": "Équilibre autour d'un axe fixe",
              "right": "Somme des moments nulle"
            },
            {
              "left": "Courants de Foucault",
              "right": "Courants induits dans une masse conductrice"
            },
            {
              "left": "Freinage électromagnétique",
              "right": "Freinage sans contact ni usure"
            }
          ],
          "explanation": "Pour une tige mobile autour d'un axe, l'équilibre exige une somme des moments nulle, d'où sin α = I·ℓ·B/(m·g). Les courants de Foucault, induits dans une masse conductrice, créent des forces qui s'opposent au mouvement : c'est le freinage électromagnétique, sans contact ni usure."
        }
      ]
    }
  ]
};
