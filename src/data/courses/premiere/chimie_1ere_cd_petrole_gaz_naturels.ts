import type { CurriculumChapter } from '../../../lib/curriculum/types';

// Leçon reprise de ecole-ci.org — « Pétrole et gaz naturels » (format v2 : mini-leçons de 5 à 8 étapes).
// Source : ecole-ci.org — « Pétrole et gaz naturels » (document PDF officiel, Physique-Chimie 1ère CD, lot P08)
export const CHIMIE_1ERE_CD_L04_PETROLE_GAZ_NATURELS: CurriculumChapter = {
  "id": "premiere_c_chimie_l04_petrole_gaz_naturels",
  "subjectId": "physique_chimie",
  "gradeLevel": "premiere_c",
  "alsoForGrades": [
    "premiere_d"
  ],
  "order": 4,
  "title": "Leçon 4 : Pétrole et gaz naturels",
  "summary": "Le pétrole et les gaz naturels naissent de la décomposition lente de matières organiques : on étudie leur composition, les opérations du raffinage (fractionnement, craquage, reformage), l'utilité de leurs produits dérivés et leur impact sur l'environnement.",
  "contentVersion": 2,
  "source": "ecole-ci.org — « Pétrole et gaz naturels » (document PDF officiel, Physique-Chimie 1ère CD, lot P08)",
  "points": [
    {
      "id": "premiere_c_chimie_l04_petrole_gaz_naturels_p01",
      "order": 1,
      "title": "Origine et composition du pétrole et des gaz naturels",
      "summary": "Formation à partir de matières organiques décomposées et composition en hydrocarbures.",
      "conceptExplanation": "Le pétrole et les gaz naturels sont formés par la décomposition des matières organiques animales ou végétales.\nCes débris se déposent au fond des océans, des mers et des lacs. Ils constituent les sédiments organiques et s'enfouissent progressivement lors des plissements de l'écorce terrestre.\nÀ l'abri de l'oxygène de l'air et sous l'action des bactéries, ces sédiments se décomposent très lentement et se transforment en hydrocarbures : soit à l'état gazeux, les gaz naturels, soit à l'état liquide, le pétrole.\nLe pétrole formé est un mélange essentiellement composé d'hydrocarbures saturés, les alcanes, souvent d'hydrocarbures aromatiques, mais rarement d'hydrocarbures insaturés. Les gaz naturels, quant à eux, sont à 90 % constitués de méthane.",
      "keyRule": "Matières organiques enfouies, décomposition lente à l'abri de l'air sous l'action des bactéries : gaz naturels surtout méthane, pétrole surtout alcanes.",
      "formulas": [
        {
          "name": "Constituant principal des gaz naturels",
          "formula": "\\mathrm{CH_4}",
          "note": "Le méthane représente 90 % des gaz naturels."
        }
      ],
      "workedExample": {
        "title": "De la matière organique au pétrole",
        "statement": "Résume, dans l'ordre, les étapes de formation du pétrole, depuis les débris d'êtres vivants jusqu'aux hydrocarbures.",
        "methodSteps": [
          "Des débris de matières organiques animales ou végétales se déposent au fond des océans, des mers et des lacs.",
          "Ces sédiments organiques s'enfouissent progressivement lors des plissements de l'écorce terrestre.",
          "À l'abri de l'oxygène de l'air, sous l'action des bactéries, ils se décomposent très lentement en hydrocarbures."
        ],
        "conclusion": "On obtient des hydrocarbures gazeux, les gaz naturels, ou liquides, le pétrole."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "definition",
          "stepTitle": "L'origine organique du pétrole",
          "stepTheme": "L'origine organique du pétrole",
          "stepBadge": "L'origine organique du pétrole",
          "paragraphText": "• Origine du pétrole et des gaz naturels : la décomposition des matières organiques animales ou végétales.\nCes débris forment les sédiments organiques au fond des océans, des mers et des lacs.",
          "exercise": {
            "id": "premiere_c_chimie_l04_petrole_gaz_naturels_p01_q1",
            "type": "mcq",
            "prompt": "Le pétrole et les gaz naturels proviennent de :",
            "options": [
              "La décomposition de matières organiques animales ou végétales",
              "La fusion de roches volcaniques",
              "La solidification du magma uniquement",
              "La synthèse en laboratoire"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Le pétrole et les gaz naturels viennent de la décomposition lente de matières organiques (animales ou végétales) enfouies."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "propriete",
          "stepTitle": "Les conditions de la transformation",
          "stepTheme": "Les conditions de la transformation",
          "stepBadge": "Les conditions de la transformation",
          "paragraphText": "Les sédiments organiques s'enfouissent lors des plissements de l'écorce terrestre.\nÀ l'abri de l'oxygène de l'air et sous l'action des bactéries, ils se décomposent très lentement en hydrocarbures.",
          "exercise": {
            "id": "premiere_c_chimie_l04_petrole_gaz_naturels_p01_q2",
            "type": "mcq",
            "prompt": "La transformation des sédiments organiques en hydrocarbures se fait :",
            "options": [
              "Rapidement, au contact de l'air",
              "Sous l'action de la lumière du soleil",
              "Très lentement, à l'abri de l'oxygène de l'air et sous l'action des bactéries",
              "Par combustion dans les profondeurs"
            ],
            "correctAnswerIndex": 2,
            "explanation": "La transformation se fait très lentement, à l'abri de l'oxygène de l'air et sous l'action des bactéries."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "propriete",
          "stepTitle": "La composition du pétrole",
          "stepTheme": "La composition du pétrole",
          "stepBadge": "La composition du pétrole",
          "paragraphText": "Le pétrole est un mélange essentiellement composé d'hydrocarbures saturés, les alcanes.\nIl contient souvent des hydrocarbures aromatiques, mais rarement des hydrocarbures insaturés.",
          "exercise": {
            "id": "premiere_c_chimie_l04_petrole_gaz_naturels_p01_q3",
            "type": "mcq",
            "prompt": "Le pétrole est essentiellement composé :",
            "options": [
              "D'hydrocarbures insaturés",
              "D'hydrocarbures saturés, les alcanes",
              "De composés oxygénés",
              "D'eau et de sels minéraux"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Le pétrole contient surtout des alcanes (hydrocarbures saturés), souvent des aromatiques, rarement des insaturés."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "propriete",
          "stepTitle": "La composition des gaz naturels",
          "stepTheme": "La composition des gaz naturels",
          "stepBadge": "La composition des gaz naturels",
          "paragraphText": "Les gaz naturels sont les hydrocarbures à l'état gazeux issus de la même décomposition.\nIls sont à 90 % constitués de méthane, $\\mathrm{CH_4}$.",
          "exercise": {
            "id": "premiere_c_chimie_l04_petrole_gaz_naturels_p01_q4",
            "type": "mcq",
            "prompt": "Les gaz naturels sont constitués à 90 % de :",
            "options": [
              "Propane",
              "Butane",
              "Dioxyde de carbone",
              "Méthane"
            ],
            "correctAnswerIndex": 3,
            "explanation": "Les gaz naturels sont constitués à 90 % de méthane CH₄."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "piege",
          "stepTitle": "Pétrole liquide, gaz naturels gazeux",
          "stepTheme": "Pétrole liquide, gaz naturels gazeux",
          "stepBadge": "Pétrole liquide, gaz naturels gazeux",
          "paragraphText": "Piège : pétrole et gaz naturels ont la même origine, mais pas le même état.\nOn distingue les hydrocarbures à l'état gazeux, les gaz naturels, de ceux à l'état liquide, le pétrole.",
          "exercise": {
            "id": "premiere_c_chimie_l04_petrole_gaz_naturels_p01_q5",
            "type": "mcq",
            "prompt": "Le pétrole et les gaz naturels ont la même origine. Le pétrole correspond aux hydrocarbures à l'état :",
            "options": [
              "Gazeux",
              "Liquide",
              "Solide",
              "Plasma"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Le pétrole est la fraction liquide ; les gaz naturels sont la fraction gazeuse."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "exemple",
          "stepTitle": "Les sédiments organiques",
          "stepTheme": "Les sédiments organiques",
          "stepBadge": "Les sédiments organiques",
          "paragraphText": "Les débris organiques se déposent au fond des océans, des mers et des lacs.\nIls y constituent ce que l'on appelle les sédiments organiques, point de départ de la formation.",
          "exercise": {
            "id": "premiere_c_chimie_l04_petrole_gaz_naturels_p01_q6",
            "type": "mcq",
            "prompt": "On appelle sédiments organiques :",
            "options": [
              "Les débris de matières organiques déposés au fond des océans, mers et lacs",
              "Les roches rejetées par les volcans",
              "Les résidus du raffinage",
              "Les produits dérivés du pétrole"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Les sédiments organiques sont les débris de matières organiques déposés au fond des océans, des mers et des lacs."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier l'origine du pétrole",
          "stepTheme": "Retenir : relier l'origine du pétrole",
          "stepBadge": "Retenir : relier l'origine du pétrole",
          "paragraphText": "Des débris organiques enfouis pendant des millions d'années.\nAvant de continuer, vérifie que tu sais relier chaque élément à ce qui lui correspond, de tête.",
          "exercise": {
            "id": "premiere_c_chimie_l04_petrole_gaz_naturels_p01_relier",
            "type": "match",
            "prompt": "Origine et composition du pétrole et des gaz naturels : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "Origine du pétrole",
                "right": "Matières organiques décomposées"
              },
              {
                "left": "Conditions de la transformation",
                "right": "À l'abri de l'air, avec des bactéries"
              },
              {
                "left": "Constituant principal des gaz naturels",
                "right": "Le méthane"
              },
              {
                "left": "Constituants principaux du pétrole",
                "right": "Les alcanes"
              }
            ],
            "explanation": "Pétrole et gaz naturels viennent de matières organiques animales ou végétales, déposées en sédiments puis enfouies et décomposées lentement à l'abri de l'air sous l'action des bactéries. Les gaz naturels sont à 90 % du méthane ; le pétrole, liquide, est surtout fait d'alcanes."
          }
        }
      ],
      "exercises": [
        {
          "id": "premiere_c_chimie_l04_petrole_gaz_naturels_p01_q1",
          "type": "mcq",
          "prompt": "Le pétrole et les gaz naturels proviennent de :",
          "options": [
            "La décomposition de matières organiques animales ou végétales",
            "La fusion de roches volcaniques",
            "La solidification du magma uniquement",
            "La synthèse en laboratoire"
          ],
          "correctAnswerIndex": 0,
          "explanation": "Le pétrole et les gaz naturels viennent de la décomposition lente de matières organiques (animales ou végétales) enfouies."
        },
        {
          "id": "premiere_c_chimie_l04_petrole_gaz_naturels_p01_q2",
          "type": "mcq",
          "prompt": "La transformation des sédiments organiques en hydrocarbures se fait :",
          "options": [
            "Rapidement, au contact de l'air",
            "Sous l'action de la lumière du soleil",
            "Très lentement, à l'abri de l'oxygène de l'air et sous l'action des bactéries",
            "Par combustion dans les profondeurs"
          ],
          "correctAnswerIndex": 2,
          "explanation": "La transformation se fait très lentement, à l'abri de l'oxygène de l'air et sous l'action des bactéries."
        },
        {
          "id": "premiere_c_chimie_l04_petrole_gaz_naturels_p01_q3",
          "type": "mcq",
          "prompt": "Le pétrole est essentiellement composé :",
          "options": [
            "D'hydrocarbures insaturés",
            "D'hydrocarbures saturés, les alcanes",
            "De composés oxygénés",
            "D'eau et de sels minéraux"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Le pétrole contient surtout des alcanes (hydrocarbures saturés), souvent des aromatiques, rarement des insaturés."
        },
        {
          "id": "premiere_c_chimie_l04_petrole_gaz_naturels_p01_q4",
          "type": "mcq",
          "prompt": "Les gaz naturels sont constitués à 90 % de :",
          "options": [
            "Propane",
            "Butane",
            "Dioxyde de carbone",
            "Méthane"
          ],
          "correctAnswerIndex": 3,
          "explanation": "Les gaz naturels sont constitués à 90 % de méthane CH₄."
        },
        {
          "id": "premiere_c_chimie_l04_petrole_gaz_naturels_p01_q5",
          "type": "mcq",
          "prompt": "Le pétrole et les gaz naturels ont la même origine. Le pétrole correspond aux hydrocarbures à l'état :",
          "options": [
            "Gazeux",
            "Liquide",
            "Solide",
            "Plasma"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Le pétrole est la fraction liquide ; les gaz naturels sont la fraction gazeuse."
        },
        {
          "id": "premiere_c_chimie_l04_petrole_gaz_naturels_p01_q6",
          "type": "mcq",
          "prompt": "On appelle sédiments organiques :",
          "options": [
            "Les débris de matières organiques déposés au fond des océans, mers et lacs",
            "Les roches rejetées par les volcans",
            "Les résidus du raffinage",
            "Les produits dérivés du pétrole"
          ],
          "correctAnswerIndex": 0,
          "explanation": "Les sédiments organiques sont les débris de matières organiques déposés au fond des océans, des mers et des lacs."
        },
        {
          "id": "premiere_c_chimie_l04_petrole_gaz_naturels_p01_relier",
          "type": "match",
          "prompt": "Origine et composition du pétrole et des gaz naturels : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "Origine du pétrole",
              "right": "Matières organiques décomposées"
            },
            {
              "left": "Conditions de la transformation",
              "right": "À l'abri de l'air, avec des bactéries"
            },
            {
              "left": "Constituant principal des gaz naturels",
              "right": "Le méthane"
            },
            {
              "left": "Constituants principaux du pétrole",
              "right": "Les alcanes"
            }
          ],
          "explanation": "Pétrole et gaz naturels viennent de matières organiques animales ou végétales, déposées en sédiments puis enfouies et décomposées lentement à l'abri de l'air sous l'action des bactéries. Les gaz naturels sont à 90 % du méthane ; le pétrole, liquide, est surtout fait d'alcanes."
        }
      ]
    },
    {
      "id": "premiere_c_chimie_l04_petrole_gaz_naturels_p02",
      "order": 2,
      "title": "Le raffinage et le fractionnement du pétrole",
      "summary": "Le pétrole brut, inutilisable tel quel, est séparé par distillation fractionnée dans une colonne à plateaux.",
      "conceptExplanation": "Le pétrole est un mélange inutilisable à l'état brut. Il faut donc le fractionner par distillation et traiter chimiquement les fractions obtenues par les opérations de craquage et de reformage pour obtenir les produits recherchés.\nL'ensemble de ces opérations est appelé raffinage.\nLe fractionnement du pétrole, ou distillation fractionnée, consiste à séparer les différents constituants du pétrole selon leurs températures d'ébullition, dans une tour appelée colonne à plateaux.\nLe fractionnement a pour but de transformer le pétrole brut en produits utilisables.",
      "keyRule": "Raffinage = fractionnement + craquage + reformage ; le fractionnement trie les constituants selon leur température d'ébullition dans une colonne à plateaux.",
      "formulas": [],
      "workedExample": {
        "title": "Expliquer le fractionnement",
        "statement": "Explique en quoi consiste le fractionnement du pétrole brut et dis pourquoi cette opération est nécessaire.",
        "methodSteps": [
          "Le pétrole brut est chauffé et introduit dans une colonne à plateaux.",
          "Ses constituants se séparent selon leurs températures d'ébullition.",
          "Cette séparation est nécessaire parce que le pétrole est un mélange inutilisable à l'état brut."
        ],
        "conclusion": "Le fractionnement transforme le pétrole brut en fractions, donc en produits utilisables."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "definition",
          "stepTitle": "Le raffinage",
          "stepTheme": "Le raffinage",
          "stepBadge": "Le raffinage",
          "paragraphText": "• Raffinage : ensemble des opérations qui traitent le pétrole brut, c'est-à-dire le fractionnement et les traitements chimiques des fractions, craquage et reformage.\nIl permet d'obtenir les produits recherchés à partir du pétrole brut.",
          "exercise": {
            "id": "premiere_c_chimie_l04_petrole_gaz_naturels_p02_q1",
            "type": "mcq",
            "prompt": "Le raffinage du pétrole désigne :",
            "options": [
              "L'extraction du pétrole du sous-sol",
              "La vente des produits dérivés",
              "Le transport du pétrole par bateau",
              "L'ensemble des opérations de fractionnement et de traitement chimique du pétrole brut"
            ],
            "correctAnswerIndex": 3,
            "explanation": "Le raffinage regroupe le fractionnement et les traitements chimiques des fractions : craquage et reformage."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "definition",
          "stepTitle": "Le fractionnement",
          "stepTheme": "Le fractionnement",
          "stepBadge": "Le fractionnement",
          "paragraphText": "• Fractionnement (ou distillation fractionnée) : séparation des différents constituants du pétrole selon leurs températures d'ébullition.\nCette opération se fait dans une tour appelée colonne à plateaux.",
          "exercise": {
            "id": "premiere_c_chimie_l04_petrole_gaz_naturels_p02_q2",
            "type": "mcq",
            "prompt": "Le fractionnement du pétrole consiste à séparer ses constituants selon :",
            "options": [
              "Leur masse",
              "Leur couleur",
              "Leurs températures d'ébullition",
              "Leur odeur"
            ],
            "correctAnswerIndex": 2,
            "explanation": "Chaque constituant se condense à un niveau de la colonne correspondant à sa température d'ébullition."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "propriete",
          "stepTitle": "La colonne à plateaux",
          "stepTheme": "La colonne à plateaux",
          "stepBadge": "La colonne à plateaux",
          "paragraphText": "Le fractionnement se réalise dans une tour appelée colonne à plateaux.\nC'est dans cette colonne que les différentes fractions du pétrole sont recueillies séparément.",
          "exercise": {
            "id": "premiere_c_chimie_l04_petrole_gaz_naturels_p02_q3",
            "type": "mcq",
            "prompt": "Le fractionnement du pétrole a lieu dans :",
            "options": [
              "Un chalumeau",
              "Une colonne à plateaux",
              "Un ballon de laboratoire uniquement",
              "Une cuve de fermentation"
            ],
            "correctAnswerIndex": 1,
            "explanation": "La tour de distillation fractionnée s'appelle une colonne à plateaux."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "propriete",
          "stepTitle": "Pourquoi fractionner ?",
          "stepTheme": "Pourquoi fractionner ?",
          "stepBadge": "Pourquoi fractionner ?",
          "paragraphText": "Le pétrole est un mélange inutilisable à l'état brut.\nLe fractionnement a pour but de le transformer en produits utilisables.",
          "exercise": {
            "id": "premiere_c_chimie_l04_petrole_gaz_naturels_p02_q4",
            "type": "mcq",
            "prompt": "Le fractionnement du pétrole brut est nécessaire parce que :",
            "options": [
              "Le pétrole brut est trop pur",
              "Le pétrole est un mélange inutilisable à l'état brut",
              "Le pétrole contient trop d'eau uniquement",
              "Les alcanes sont absents du pétrole"
            ],
            "correctAnswerIndex": 1,
            "explanation": "À l'état brut, le mélange ne peut pas être utilisé tel quel : il faut séparer ses constituants."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "piege",
          "stepTitle": "Fractionnement ou traitement chimique ?",
          "stepTheme": "Fractionnement ou traitement chimique ?",
          "stepBadge": "Fractionnement ou traitement chimique ?",
          "paragraphText": "Piège : le fractionnement seul ne change pas la nature chimique des molécules, il les trie.\nLes transformations chimiques des fractions relèvent des autres opérations du raffinage, le craquage et le reformage.",
          "exercise": {
            "id": "premiere_c_chimie_l04_petrole_gaz_naturels_p02_q5",
            "type": "mcq",
            "prompt": "Le fractionnement du pétrole est une opération qui, avant tout :",
            "options": [
              "Transforme les grosses molécules en petites",
              "Modifie la structure des hydrocarbures",
              "Sépare les constituants selon leur température d'ébullition",
              "Améliore l'indice d'octane"
            ],
            "correctAnswerIndex": 2,
            "explanation": "Le fractionnement est une séparation physique par distillation ; craquage et reformage sont les traitements chimiques."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "exemple",
          "stepTitle": "Les trois opérations du raffinage",
          "stepTheme": "Les trois opérations du raffinage",
          "stepBadge": "Les trois opérations du raffinage",
          "paragraphText": "Au cours du raffinage du pétrole brut, on effectue trois opérations.\nCe sont le fractionnement, le craquage et le reformage.",
          "exercise": {
            "id": "premiere_c_chimie_l04_petrole_gaz_naturels_p02_q6",
            "type": "mcq",
            "prompt": "Les trois opérations effectuées au cours du raffinage du pétrole brut sont :",
            "options": [
              "Le fractionnement, le craquage et le reformage",
              "Le forage, le transport et la vente",
              "La combustion, la chloration et l'hydratation",
              "La polymérisation, la distillation et la fermentation"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Le raffinage associe le fractionnement (séparation) et deux traitements chimiques : le craquage et le reformage."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier le raffinage",
          "stepTheme": "Retenir : relier le raffinage",
          "stepBadge": "Retenir : relier le raffinage",
          "paragraphText": "Le pétrole brut est inutilisable tel quel.\nAvant de continuer, vérifie que tu sais relier chaque élément à ce qui lui correspond, de tête.",
          "exercise": {
            "id": "premiere_c_chimie_l04_petrole_gaz_naturels_p02_relier",
            "type": "match",
            "prompt": "Le raffinage et le fractionnement du pétrole : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "Raffinage",
                "right": "Fractionnement, craquage et reformage"
              },
              {
                "left": "Fractionnement",
                "right": "Trier selon la température d'ébullition"
              },
              {
                "left": "Lieu du fractionnement",
                "right": "La colonne à plateaux"
              },
              {
                "left": "Effet du fractionnement sur les molécules",
                "right": "Aucun changement chimique"
              }
            ],
            "explanation": "Le raffinage comprend trois opérations : fractionnement, craquage et reformage. Le fractionnement (distillation fractionnée) sépare les constituants selon leur température d'ébullition, dans une colonne à plateaux. Il trie les molécules sans les transformer ; craquage et reformage, eux, sont chimiques."
          }
        }
      ],
      "exercises": [
        {
          "id": "premiere_c_chimie_l04_petrole_gaz_naturels_p02_q1",
          "type": "mcq",
          "prompt": "Le raffinage du pétrole désigne :",
          "options": [
            "L'extraction du pétrole du sous-sol",
            "La vente des produits dérivés",
            "Le transport du pétrole par bateau",
            "L'ensemble des opérations de fractionnement et de traitement chimique du pétrole brut"
          ],
          "correctAnswerIndex": 3,
          "explanation": "Le raffinage regroupe le fractionnement et les traitements chimiques des fractions : craquage et reformage."
        },
        {
          "id": "premiere_c_chimie_l04_petrole_gaz_naturels_p02_q2",
          "type": "mcq",
          "prompt": "Le fractionnement du pétrole consiste à séparer ses constituants selon :",
          "options": [
            "Leur masse",
            "Leur couleur",
            "Leurs températures d'ébullition",
            "Leur odeur"
          ],
          "correctAnswerIndex": 2,
          "explanation": "Chaque constituant se condense à un niveau de la colonne correspondant à sa température d'ébullition."
        },
        {
          "id": "premiere_c_chimie_l04_petrole_gaz_naturels_p02_q3",
          "type": "mcq",
          "prompt": "Le fractionnement du pétrole a lieu dans :",
          "options": [
            "Un chalumeau",
            "Une colonne à plateaux",
            "Un ballon de laboratoire uniquement",
            "Une cuve de fermentation"
          ],
          "correctAnswerIndex": 1,
          "explanation": "La tour de distillation fractionnée s'appelle une colonne à plateaux."
        },
        {
          "id": "premiere_c_chimie_l04_petrole_gaz_naturels_p02_q4",
          "type": "mcq",
          "prompt": "Le fractionnement du pétrole brut est nécessaire parce que :",
          "options": [
            "Le pétrole brut est trop pur",
            "Le pétrole est un mélange inutilisable à l'état brut",
            "Le pétrole contient trop d'eau uniquement",
            "Les alcanes sont absents du pétrole"
          ],
          "correctAnswerIndex": 1,
          "explanation": "À l'état brut, le mélange ne peut pas être utilisé tel quel : il faut séparer ses constituants."
        },
        {
          "id": "premiere_c_chimie_l04_petrole_gaz_naturels_p02_q5",
          "type": "mcq",
          "prompt": "Le fractionnement du pétrole est une opération qui, avant tout :",
          "options": [
            "Transforme les grosses molécules en petites",
            "Modifie la structure des hydrocarbures",
            "Sépare les constituants selon leur température d'ébullition",
            "Améliore l'indice d'octane"
          ],
          "correctAnswerIndex": 2,
          "explanation": "Le fractionnement est une séparation physique par distillation ; craquage et reformage sont les traitements chimiques."
        },
        {
          "id": "premiere_c_chimie_l04_petrole_gaz_naturels_p02_q6",
          "type": "mcq",
          "prompt": "Les trois opérations effectuées au cours du raffinage du pétrole brut sont :",
          "options": [
            "Le fractionnement, le craquage et le reformage",
            "Le forage, le transport et la vente",
            "La combustion, la chloration et l'hydratation",
            "La polymérisation, la distillation et la fermentation"
          ],
          "correctAnswerIndex": 0,
          "explanation": "Le raffinage associe le fractionnement (séparation) et deux traitements chimiques : le craquage et le reformage."
        },
        {
          "id": "premiere_c_chimie_l04_petrole_gaz_naturels_p02_relier",
          "type": "match",
          "prompt": "Le raffinage et le fractionnement du pétrole : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "Raffinage",
              "right": "Fractionnement, craquage et reformage"
            },
            {
              "left": "Fractionnement",
              "right": "Trier selon la température d'ébullition"
            },
            {
              "left": "Lieu du fractionnement",
              "right": "La colonne à plateaux"
            },
            {
              "left": "Effet du fractionnement sur les molécules",
              "right": "Aucun changement chimique"
            }
          ],
          "explanation": "Le raffinage comprend trois opérations : fractionnement, craquage et reformage. Le fractionnement (distillation fractionnée) sépare les constituants selon leur température d'ébullition, dans une colonne à plateaux. Il trie les molécules sans les transformer ; craquage et reformage, eux, sont chimiques."
        }
      ]
    },
    {
      "id": "premiere_c_chimie_l04_petrole_gaz_naturels_p03",
      "order": 3,
      "title": "Le craquage et le reformage",
      "summary": "Transformer les hydrocarbures lourds en légers, ou modifier une structure sans changer le nombre de carbones.",
      "conceptExplanation": "Le craquage permet de transformer des hydrocarbures lourds en hydrocarbures légers.\nLe reformage consiste à modifier la structure d'un hydrocarbure sans modifier son nombre d'atomes de carbone. Cette opération se pratique sur les alcanes des essences légères afin d'améliorer leur indice d'octane.\nL'indice d'octane mesure la résistance à l'auto-allumage d'un carburant, c'est-à-dire l'allumage sans l'intervention de la bougie.\nExemple de craquage, celui du butane : une première réaction, pour 60 %, donne le méthylpropène et le dihydrogène ; une seconde, pour 40 %, donne le propène et le méthane.",
      "keyRule": "Craquage : lourds deviennent légers, le nombre de carbones diminue ; reformage : la structure change, mais le nombre de carbones reste le même.",
      "formulas": [
        {
          "name": "Craquage du butane, première réaction",
          "formula": "\\mathrm{C_4H_{10} \\longrightarrow C_4H_8 + H_2}",
          "note": "Produit principal : le méthylpropène, pour 60 %."
        },
        {
          "name": "Craquage du butane, seconde réaction",
          "formula": "\\mathrm{C_4H_{10} \\longrightarrow C_3H_6 + CH_4}",
          "note": "Produits : le propène et le méthane, pour 40 %."
        }
      ],
      "workedExample": {
        "title": "Pourcentages en masse des produits du craquage du butane",
        "statement": "Le craquage du butane C₄H₁₀ donne, pour 60 %, du méthylpropène C₄H₈ et du dihydrogène H₂, et pour 40 %, du propène C₃H₆ et du méthane CH₄. Détermine le pourcentage en masse du méthylpropène parmi les produits (M en g/mol : C₄H₁₀ = 58 ; C₄H₈ = 56 ; H₂ = 2 ; C₃H₆ = 42 ; CH₄ = 16).",
        "methodSteps": [
          "La masse molaire du butane $\\mathrm{C_4H_{10}}$ vaut $58\\ \\mathrm{g/mol}$ et celle du méthylpropène $\\mathrm{C_4H_8}$ vaut $56\\ \\mathrm{g/mol}$.",
          "Pour la première réaction, la masse de méthylpropène rapportée à la masse de butane transformé selon cette voie fait intervenir la proportion de 60 %.",
          "Le calcul de la solution donne $57{,}93\\ \\%$."
        ],
        "conclusion": "Le méthylpropène représente $57{,}93\\ \\%$ en masse des produits ; la solution complète donne aussi $2{,}07\\ \\%$ de dihydrogène, $28{,}96\\ \\%$ de propène et $11{,}03\\ \\%$ de méthane."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "definition",
          "stepTitle": "Le craquage",
          "stepTheme": "Le craquage",
          "stepBadge": "Le craquage",
          "paragraphText": "• Craquage : opération qui permet de transformer des hydrocarbures lourds en hydrocarbures légers.\nElle casse les grosses molécules en molécules plus petites, plus demandées.",
          "exercise": {
            "id": "premiere_c_chimie_l04_petrole_gaz_naturels_p03_q1",
            "type": "mcq",
            "prompt": "Le craquage permet de transformer :",
            "options": [
              "Des hydrocarbures lourds en hydrocarbures légers",
              "Des hydrocarbures légers en hydrocarbures lourds",
              "Des alcanes en eau",
              "Du pétrole en gaz naturels uniquement"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Le craquage casse des molécules lourdes en molécules plus légères."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "definition",
          "stepTitle": "Le reformage",
          "stepTheme": "Le reformage",
          "stepBadge": "Le reformage",
          "paragraphText": "• Reformage : opération qui consiste à modifier la structure d'un hydrocarbure sans modifier son nombre d'atomes de carbone.\nIl se pratique sur les alcanes des essences légères.",
          "exercise": {
            "id": "premiere_c_chimie_l04_petrole_gaz_naturels_p03_q2",
            "type": "mcq",
            "prompt": "Le reformage consiste à :",
            "options": [
              "Casser un hydrocarbure en deux",
              "Ajouter des atomes de carbone à un hydrocarbure",
              "Modifier la structure d'un hydrocarbure sans changer son nombre d'atomes de carbone",
              "Séparer les constituants du pétrole"
            ],
            "correctAnswerIndex": 2,
            "explanation": "Le point clé du reformage est la conservation du nombre d'atomes de carbone."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "propriete",
          "stepTitle": "Améliorer l'indice d'octane",
          "stepTheme": "Améliorer l'indice d'octane",
          "stepBadge": "Améliorer l'indice d'octane",
          "paragraphText": "Le reformage se pratique sur les alcanes des essences légères afin d'améliorer leur indice d'octane.\nCet indice mesure la résistance à l'auto-allumage d'un carburant.",
          "exercise": {
            "id": "premiere_c_chimie_l04_petrole_gaz_naturels_p03_q3",
            "type": "mcq",
            "prompt": "L'indice d'octane d'un carburant mesure :",
            "options": [
              "Sa température d'ébullition",
              "Sa résistance à l'auto-allumage",
              "Sa proportion de méthane",
              "Sa masse volumique"
            ],
            "correctAnswerIndex": 1,
            "explanation": "L'indice d'octane mesure la résistance à l'auto-allumage, c'est-à-dire à l'allumage sans l'intervention de la bougie."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "propriete",
          "stepTitle": "Les deux réactions de craquage du butane",
          "stepTheme": "Les deux réactions de craquage du butane",
          "stepBadge": "Les deux réactions de craquage du butane",
          "paragraphText": "Le craquage du butane donne lieu à deux réactions.\nLa première, pour 60 %, conduit au méthylpropène et au dihydrogène ; la seconde, pour 40 %, au propène et au méthane.",
          "exercise": {
            "id": "premiere_c_chimie_l04_petrole_gaz_naturels_p03_q4",
            "type": "mcq",
            "prompt": "Le craquage du butane C₄H₁₀ se fait selon deux réactions. La seconde, C₄H₁₀ → C₃H₆ + CH₄, donne :",
            "options": [
              "Du méthylpropène et du dihydrogène",
              "De l'éthylène et de l'éthane",
              "Du propène et du méthane",
              "Du butène et de l'eau"
            ],
            "correctAnswerIndex": 2,
            "explanation": "Son équation est $\\mathrm{C_4H_{10} \\longrightarrow C_3H_6 + CH_4}$ : propène et méthane."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "piege",
          "stepTitle": "Craquage ou reformage ?",
          "stepTheme": "Craquage ou reformage ?",
          "stepBadge": "Craquage ou reformage ?",
          "paragraphText": "Piège : obtenir un hydrocarbure plus léger n'est pas un reformage, car le nombre de carbones a diminué.\nLe reformage conserve le nombre d'atomes de carbone ; le craquage le réduit.",
          "exercise": {
            "id": "premiere_c_chimie_l04_petrole_gaz_naturels_p03_q5",
            "type": "mcq",
            "prompt": "Une opération transforme un hydrocarbure lourd en hydrocarbures plus légers. C'est :",
            "options": [
              "Un reformage",
              "Un craquage",
              "Un fractionnement",
              "Une distillation"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Passer de lourds à légers, c'est exactement la définition du craquage."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "exemple",
          "stepTitle": "Le résultat chiffré du craquage du butane",
          "stepTheme": "Le résultat chiffré du craquage du butane",
          "stepBadge": "Le résultat chiffré du craquage du butane",
          "paragraphText": "Pour 1 mol de butane (58 g) : 0,6 mol donne 33,6 g de méthylpropène et 1,2 g de dihydrogène ; 0,4 mol donne 16,8 g de propène et 6,4 g de méthane.\nLe produit majoritaire est le méthylpropène, avec 33,6/58 ≈ $57{,}93\\ \\%$ de la masse des produits.",
          "exercise": {
            "id": "premiere_c_chimie_l04_petrole_gaz_naturels_p03_q6",
            "type": "mcq",
            "prompt": "Le craquage de 1 mol de butane (58 g) donne 0,6 mol de méthylpropène (M = 56 g/mol) et des produits secondaires. Le pourcentage en masse du méthylpropène parmi les produits est de :",
            "options": [
              "$11{,}03\\ \\%$",
              "$28{,}96\\ \\%$",
              "$2{,}07\\ \\%$",
              "$57{,}93\\ \\%$"
            ],
            "correctAnswerIndex": 3,
            "explanation": "Le méthylpropène, produit de la voie à 60 %, est majoritaire ; $2{,}07\\ \\%$ est le dihydrogène, $28{,}96\\ \\%$ le propène et $11{,}03\\ \\%$ le méthane."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier craquage et reformage",
          "stepTheme": "Retenir : relier craquage et reformage",
          "stepBadge": "Retenir : relier craquage et reformage",
          "paragraphText": "Le craquage casse, le reformage réorganise.\nAvant de continuer, vérifie que tu sais relier chaque élément à ce qui lui correspond, de tête.",
          "exercise": {
            "id": "premiere_c_chimie_l04_petrole_gaz_naturels_p03_relier",
            "type": "match",
            "prompt": "Le craquage et le reformage (exemple : craquage du butane, 60 % puis 40 %) : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "Craquage",
                "right": "Hydrocarbures lourds en légers"
              },
              {
                "left": "Reformage",
                "right": "Change la structure, même nombre de C"
              },
              {
                "left": "But du reformage",
                "right": "Améliorer l'indice d'octane"
              },
              {
                "left": "Craquage du butane, réaction à 40 %",
                "right": "Propène et méthane"
              }
            ],
            "explanation": "Le craquage transforme des hydrocarbures lourds en légers : le nombre de carbones diminue. Le reformage modifie la structure sans changer le nombre de carbones, pour améliorer l'indice d'octane des essences. Butane : 60 % donnent méthylpropène + dihydrogène, 40 % donnent propène + méthane."
          }
        }
      ],
      "exercises": [
        {
          "id": "premiere_c_chimie_l04_petrole_gaz_naturels_p03_q1",
          "type": "mcq",
          "prompt": "Le craquage permet de transformer :",
          "options": [
            "Des hydrocarbures lourds en hydrocarbures légers",
            "Des hydrocarbures légers en hydrocarbures lourds",
            "Des alcanes en eau",
            "Du pétrole en gaz naturels uniquement"
          ],
          "correctAnswerIndex": 0,
          "explanation": "Le craquage casse des molécules lourdes en molécules plus légères."
        },
        {
          "id": "premiere_c_chimie_l04_petrole_gaz_naturels_p03_q2",
          "type": "mcq",
          "prompt": "Le reformage consiste à :",
          "options": [
            "Casser un hydrocarbure en deux",
            "Ajouter des atomes de carbone à un hydrocarbure",
            "Modifier la structure d'un hydrocarbure sans changer son nombre d'atomes de carbone",
            "Séparer les constituants du pétrole"
          ],
          "correctAnswerIndex": 2,
          "explanation": "Le point clé du reformage est la conservation du nombre d'atomes de carbone."
        },
        {
          "id": "premiere_c_chimie_l04_petrole_gaz_naturels_p03_q3",
          "type": "mcq",
          "prompt": "L'indice d'octane d'un carburant mesure :",
          "options": [
            "Sa température d'ébullition",
            "Sa résistance à l'auto-allumage",
            "Sa proportion de méthane",
            "Sa masse volumique"
          ],
          "correctAnswerIndex": 1,
          "explanation": "L'indice d'octane mesure la résistance à l'auto-allumage, c'est-à-dire à l'allumage sans l'intervention de la bougie."
        },
        {
          "id": "premiere_c_chimie_l04_petrole_gaz_naturels_p03_q4",
          "type": "mcq",
          "prompt": "Le craquage du butane C₄H₁₀ se fait selon deux réactions. La seconde, C₄H₁₀ → C₃H₆ + CH₄, donne :",
          "options": [
            "Du méthylpropène et du dihydrogène",
            "De l'éthylène et de l'éthane",
            "Du propène et du méthane",
            "Du butène et de l'eau"
          ],
          "correctAnswerIndex": 2,
          "explanation": "Son équation est $\\mathrm{C_4H_{10} \\longrightarrow C_3H_6 + CH_4}$ : propène et méthane."
        },
        {
          "id": "premiere_c_chimie_l04_petrole_gaz_naturels_p03_q5",
          "type": "mcq",
          "prompt": "Une opération transforme un hydrocarbure lourd en hydrocarbures plus légers. C'est :",
          "options": [
            "Un reformage",
            "Un craquage",
            "Un fractionnement",
            "Une distillation"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Passer de lourds à légers, c'est exactement la définition du craquage."
        },
        {
          "id": "premiere_c_chimie_l04_petrole_gaz_naturels_p03_q6",
          "type": "mcq",
          "prompt": "Le craquage de 1 mol de butane (58 g) donne 0,6 mol de méthylpropène (M = 56 g/mol) et des produits secondaires. Le pourcentage en masse du méthylpropène parmi les produits est de :",
          "options": [
            "$11{,}03\\ \\%$",
            "$28{,}96\\ \\%$",
            "$2{,}07\\ \\%$",
            "$57{,}93\\ \\%$"
          ],
          "correctAnswerIndex": 3,
          "explanation": "Le méthylpropène, produit de la voie à 60 %, est majoritaire ; $2{,}07\\ \\%$ est le dihydrogène, $28{,}96\\ \\%$ le propène et $11{,}03\\ \\%$ le méthane."
        },
        {
          "id": "premiere_c_chimie_l04_petrole_gaz_naturels_p03_relier",
          "type": "match",
          "prompt": "Le craquage et le reformage (exemple : craquage du butane, 60 % puis 40 %) : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "Craquage",
              "right": "Hydrocarbures lourds en légers"
            },
            {
              "left": "Reformage",
              "right": "Change la structure, même nombre de C"
            },
            {
              "left": "But du reformage",
              "right": "Améliorer l'indice d'octane"
            },
            {
              "left": "Craquage du butane, réaction à 40 %",
              "right": "Propène et méthane"
            }
          ],
          "explanation": "Le craquage transforme des hydrocarbures lourds en légers : le nombre de carbones diminue. Le reformage modifie la structure sans changer le nombre de carbones, pour améliorer l'indice d'octane des essences. Butane : 60 % donnent méthylpropène + dihydrogène, 40 % donnent propène + méthane."
        }
      ]
    },
    {
      "id": "premiere_c_chimie_l04_petrole_gaz_naturels_p04",
      "order": 4,
      "title": "L'utilité de quelques produits dérivés du pétrole",
      "summary": "Carburants, solvants, bitumes et huiles à la base de médicaments, plastiques, détergents et fibres synthétiques.",
      "conceptExplanation": "Des produits tels que les carburants, les solvants, les bitumes et les huiles de graissage sont utilisés pour le fonctionnement des moteurs, la fabrication de médicaments, de produits agrochimiques, de matières plastiques, de détergents et de fibres synthétiques.\nQuelques exemples d'importance : les carburants fournissent l'énergie nécessaire au fonctionnement des moteurs, les produits de dégraissage des métaux permettent d'éliminer les graisses, et les matières plastiques sont largement utilisées comme mobilier domestique, emballages et tuyauteries.\nDe plus, les gaz de pétrole liquéfiés, butane et propane, servent à la cuisson et au chauffage domestique, le bitume sert surtout à la construction routière et la pétrochimie fournit plastiques, détergents, caoutchoucs, adhésifs et médicaments.",
      "keyRule": "Un produit dérivé ne sert pas qu'à brûler : carburants pour les moteurs, mais aussi plastiques, médicaments, détergents, fibres synthétiques et bitumes pour les routes.",
      "formulas": [],
      "workedExample": {
        "title": "Importance de trois produits dérivés",
        "statement": "Cite trois produits dérivés du pétrole et montre l'importance de chacun pour les consommateurs.",
        "methodSteps": [
          "Premier produit : les carburants, qui fournissent l'énergie nécessaire au fonctionnement des moteurs.",
          "Deuxième produit : les produits de dégraissage des métaux, qui permettent d'éliminer les graisses.",
          "Troisième produit : les matières plastiques, utilisées comme mobilier domestique, emballages et tuyauteries."
        ],
        "conclusion": "Chaque produit dérivé répond à un besoin précis des consommateurs : énergie, nettoyage des métaux ou objets du quotidien."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "definition",
          "stepTitle": "Les produits dérivés du pétrole",
          "stepTheme": "Les produits dérivés du pétrole",
          "stepBadge": "Les produits dérivés du pétrole",
          "paragraphText": "• Produits dérivés du pétrole : produits obtenus à partir du pétrole brut après raffinage.\nExemples : les carburants, les solvants, les bitumes et les huiles de graissage.",
          "exercise": {
            "id": "premiere_c_chimie_l04_petrole_gaz_naturels_p04_q1",
            "type": "mcq",
            "prompt": "Parmi les produits suivants, lequel est un dérivé du pétrole ?",
            "options": [
              "Les bitumes",
              "Le sucre de canne",
              "Le ciment uniquement",
              "Le verre"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Les bitumes sont des dérivés du pétrole, comme les carburants, les solvants et les huiles de graissage."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "propriete",
          "stepTitle": "À quoi servent ces produits ?",
          "stepTheme": "À quoi servent ces produits ?",
          "stepBadge": "À quoi servent ces produits ?",
          "paragraphText": "Les produits dérivés servent au fonctionnement des moteurs et à la fabrication de nombreux objets.\nExemples : les médicaments, les produits agrochimiques, les matières plastiques, les détergents et les fibres synthétiques.",
          "exercise": {
            "id": "premiere_c_chimie_l04_petrole_gaz_naturels_p04_q2",
            "type": "mcq",
            "prompt": "Les produits dérivés du pétrole servent notamment à fabriquer :",
            "options": [
              "Uniquement des carburants",
              "Des médicaments, des matières plastiques et des détergents",
              "Seulement des routes",
              "Aucun produit du quotidien"
            ],
            "correctAnswerIndex": 1,
            "explanation": "La leçon insiste sur la diversité des fabrications issues des produits dérivés."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "propriete",
          "stepTitle": "Le rôle des carburants",
          "stepTheme": "Le rôle des carburants",
          "stepBadge": "Le rôle des carburants",
          "paragraphText": "Les carburants fournissent l'énergie nécessaire au fonctionnement des moteurs.\nC'est leur principale importance pour les consommateurs.",
          "exercise": {
            "id": "premiere_c_chimie_l04_petrole_gaz_naturels_p04_q3",
            "type": "mcq",
            "prompt": "Pour les consommateurs, les carburants sont importants parce qu'ils :",
            "options": [
              "Éliminent les graisses des métaux",
              "Servent d'emballages",
              "Fournissent l'énergie nécessaire au fonctionnement des moteurs",
              "Remplacent les médicaments"
            ],
            "correctAnswerIndex": 2,
            "explanation": "Chaque produit a son rôle : l'énergie des moteurs revient aux carburants."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "exemple",
          "stepTitle": "Les matières plastiques au quotidien",
          "stepTheme": "Les matières plastiques au quotidien",
          "stepBadge": "Les matières plastiques au quotidien",
          "paragraphText": "Les matières plastiques sont largement utilisées comme mobilier domestique, emballages et tuyauteries.\nLe plastique est omniprésent, par exemple dans les emballages, le numérique et les jouets.",
          "exercise": {
            "id": "premiere_c_chimie_l04_petrole_gaz_naturels_p04_q4",
            "type": "mcq",
            "prompt": "Les matières plastiques issues du pétrole sont utilisées notamment comme :",
            "options": [
              "Carburants pour avions uniquement",
              "Engrais uniquement",
              "Produits de dégraissage uniquement",
              "Mobilier domestique, emballages et tuyauteries"
            ],
            "correctAnswerIndex": 3,
            "explanation": "Les matières plastiques servent de mobilier domestique, d'emballages et de tuyauteries."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "piege",
          "stepTitle": "Reconnaître les dérivés du pétrole",
          "stepTheme": "Reconnaître les dérivés du pétrole",
          "stepBadge": "Reconnaître les dérivés du pétrole",
          "paragraphText": "Piège : tous les produits chimiques ne sont pas des dérivés du pétrole.\nLe bitume, le gasoil et l'essence sont des dérivés ; l'acide sulfurique, l'acide nitrique et l'alcool éthylique n'en sont pas.",
          "exercise": {
            "id": "premiere_c_chimie_l04_petrole_gaz_naturels_p04_q5",
            "type": "mcq",
            "prompt": "Lequel de ces produits n'est pas un dérivé du pétrole ?",
            "options": [
              "Le gasoil",
              "L'acide sulfurique",
              "L'essence",
              "Le bitume"
            ],
            "correctAnswerIndex": 1,
            "explanation": "L'acide sulfurique est rangé dans les « autres produits » ; gasoil, essence et bitume sont des dérivés du pétrole."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "exemple",
          "stepTitle": "Les gaz de pétrole liquéfiés",
          "stepTheme": "Les gaz de pétrole liquéfiés",
          "stepBadge": "Les gaz de pétrole liquéfiés",
          "paragraphText": "Les GPL, gaz de pétrole liquéfiés comme le butane et le propane, sont issus du raffinage.\nIls sont utilisés en bouteilles pour la cuisson des aliments et le chauffage domestique.",
          "exercise": {
            "id": "premiere_c_chimie_l04_petrole_gaz_naturels_p04_q6",
            "type": "mcq",
            "prompt": "Les gaz de pétrole liquéfiés, butane et propane, sont utilisés en bouteilles pour :",
            "options": [
              "La cuisson des aliments et le chauffage domestique",
              "La fabrication du verre",
              "Le dégraissage des métaux uniquement",
              "La soudure au chalumeau"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Les GPL (butane, propane) sont utilisés en bouteilles pour la cuisson des aliments et le chauffage domestique."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier les produits dérivés",
          "stepTheme": "Retenir : relier les produits dérivés",
          "stepBadge": "Retenir : relier les produits dérivés",
          "paragraphText": "Le pétrole ne sert pas qu'à brûler.\nAvant de continuer, vérifie que tu sais relier chaque produit à son usage, de tête.",
          "exercise": {
            "id": "premiere_c_chimie_l04_petrole_gaz_naturels_p04_relier",
            "type": "match",
            "prompt": "L'utilité de quelques produits dérivés du pétrole : relie chaque produit à son usage.",
            "pairs": [
              {
                "left": "Carburants",
                "right": "Faire fonctionner les moteurs"
              },
              {
                "left": "Bitume",
                "right": "Revêtement des routes"
              },
              {
                "left": "Matières plastiques",
                "right": "Emballages et tuyauteries"
              },
              {
                "left": "GPL (butane, propane)",
                "right": "Gaz en bouteilles pour cuisiner"
              }
            ],
            "explanation": "Les produits dérivés du pétrole sont obtenus après raffinage. Les carburants (essence, gasoil) font fonctionner les moteurs ; le bitume recouvre les routes ; les plastiques servent d'emballages, de tuyauteries et de mobilier. Les GPL, butane et propane, sont vendus en bouteilles pour la cuisine. Il y a aussi des médicaments, détergents et fibres."
          }
        }
      ],
      "exercises": [
        {
          "id": "premiere_c_chimie_l04_petrole_gaz_naturels_p04_q1",
          "type": "mcq",
          "prompt": "Parmi les produits suivants, lequel est un dérivé du pétrole ?",
          "options": [
            "Les bitumes",
            "Le sucre de canne",
            "Le ciment uniquement",
            "Le verre"
          ],
          "correctAnswerIndex": 0,
          "explanation": "Les bitumes sont des dérivés du pétrole, comme les carburants, les solvants et les huiles de graissage."
        },
        {
          "id": "premiere_c_chimie_l04_petrole_gaz_naturels_p04_q2",
          "type": "mcq",
          "prompt": "Les produits dérivés du pétrole servent notamment à fabriquer :",
          "options": [
            "Uniquement des carburants",
            "Des médicaments, des matières plastiques et des détergents",
            "Seulement des routes",
            "Aucun produit du quotidien"
          ],
          "correctAnswerIndex": 1,
          "explanation": "La leçon insiste sur la diversité des fabrications issues des produits dérivés."
        },
        {
          "id": "premiere_c_chimie_l04_petrole_gaz_naturels_p04_q3",
          "type": "mcq",
          "prompt": "Pour les consommateurs, les carburants sont importants parce qu'ils :",
          "options": [
            "Éliminent les graisses des métaux",
            "Servent d'emballages",
            "Fournissent l'énergie nécessaire au fonctionnement des moteurs",
            "Remplacent les médicaments"
          ],
          "correctAnswerIndex": 2,
          "explanation": "Chaque produit a son rôle : l'énergie des moteurs revient aux carburants."
        },
        {
          "id": "premiere_c_chimie_l04_petrole_gaz_naturels_p04_q4",
          "type": "mcq",
          "prompt": "Les matières plastiques issues du pétrole sont utilisées notamment comme :",
          "options": [
            "Carburants pour avions uniquement",
            "Engrais uniquement",
            "Produits de dégraissage uniquement",
            "Mobilier domestique, emballages et tuyauteries"
          ],
          "correctAnswerIndex": 3,
          "explanation": "Les matières plastiques servent de mobilier domestique, d'emballages et de tuyauteries."
        },
        {
          "id": "premiere_c_chimie_l04_petrole_gaz_naturels_p04_q5",
          "type": "mcq",
          "prompt": "Lequel de ces produits n'est pas un dérivé du pétrole ?",
          "options": [
            "Le gasoil",
            "L'acide sulfurique",
            "L'essence",
            "Le bitume"
          ],
          "correctAnswerIndex": 1,
          "explanation": "L'acide sulfurique est rangé dans les « autres produits » ; gasoil, essence et bitume sont des dérivés du pétrole."
        },
        {
          "id": "premiere_c_chimie_l04_petrole_gaz_naturels_p04_q6",
          "type": "mcq",
          "prompt": "Les gaz de pétrole liquéfiés, butane et propane, sont utilisés en bouteilles pour :",
          "options": [
            "La cuisson des aliments et le chauffage domestique",
            "La fabrication du verre",
            "Le dégraissage des métaux uniquement",
            "La soudure au chalumeau"
          ],
          "correctAnswerIndex": 0,
          "explanation": "Les GPL (butane, propane) sont utilisés en bouteilles pour la cuisson des aliments et le chauffage domestique."
        },
        {
          "id": "premiere_c_chimie_l04_petrole_gaz_naturels_p04_relier",
          "type": "match",
          "prompt": "L'utilité de quelques produits dérivés du pétrole : relie chaque produit à son usage.",
          "pairs": [
            {
              "left": "Carburants",
              "right": "Faire fonctionner les moteurs"
            },
            {
              "left": "Bitume",
              "right": "Revêtement des routes"
            },
            {
              "left": "Matières plastiques",
              "right": "Emballages et tuyauteries"
            },
            {
              "left": "GPL (butane, propane)",
              "right": "Gaz en bouteilles pour cuisiner"
            }
          ],
          "explanation": "Les produits dérivés du pétrole sont obtenus après raffinage. Les carburants (essence, gasoil) font fonctionner les moteurs ; le bitume recouvre les routes ; les plastiques servent d'emballages, de tuyauteries et de mobilier. Les GPL, butane et propane, sont vendus en bouteilles pour la cuisine. Il y a aussi des médicaments, détergents et fibres."
        }
      ]
    },
    {
      "id": "premiere_c_chimie_l04_petrole_gaz_naturels_p05",
      "order": 5,
      "title": "L'impact environnemental des produits pétroliers",
      "summary": "Marées noires, pollutions liées aux combustibles et caractère non renouvelable du pétrole.",
      "conceptExplanation": "Le mauvais transport des produits pétroliers entraîne souvent des pollutions écologiques telles que des marées noires.\nLes produits dérivés ont aussi un impact : les combustibles produisent du dioxyde de carbone, tandis que les insecticides et les produits phytosanitaires polluent l'environnement et appauvrissent les sols.\nEnfin, le pétrole est une ressource non renouvelable : il met plusieurs millions d'années à se former, alors que sa consommation actuelle est supérieure à sa production et que les réserves mondiales ne sont pas illimitées.",
      "keyRule": "Le pétrole pollue quand il se répand (marées noires), quand il brûle (dioxyde de carbone) et il s'épuise : c'est une ressource non renouvelable.",
      "formulas": [],
      "workedExample": {
        "title": "Impact de quelques produits dérivés",
        "statement": "Indique l'impact sur l'environnement de quelques produits dérivés du pétrole : les combustibles, les insecticides et les produits phytosanitaires.",
        "methodSteps": [
          "On cite d'abord un produit transporté : un accident de transport peut provoquer une marée noire.",
          "On cite ensuite les combustibles, dont l'utilisation produit du dioxyde de carbone.",
          "On cite enfin les insecticides et les produits phytosanitaires, qui polluent l'environnement et appauvrissent les sols."
        ],
        "conclusion": "Les impacts sont variés : pollutions écologiques accidentelles, émissions des combustibles et pollution des sols."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "definition",
          "stepTitle": "Les marées noires",
          "stepTheme": "Les marées noires",
          "stepBadge": "Les marées noires",
          "paragraphText": "• Marée noire : pollution écologique provoquée par le déversement de produits pétroliers, souvent lors de leur mauvais transport.\nC'est l'impact environnemental cité dans le cours.",
          "exercise": {
            "id": "premiere_c_chimie_l04_petrole_gaz_naturels_p05_q1",
            "type": "mcq",
            "prompt": "Le mauvais transport des produits pétroliers entraîne souvent :",
            "options": [
              "Des pluies acides uniquement",
              "La formation de nouveau pétrole",
              "Une amélioration des sols",
              "Des marées noires"
            ],
            "correctAnswerIndex": 3,
            "explanation": "Le texte du cours nomme explicitement les marées noires comme pollution écologique liée au transport."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "propriete",
          "stepTitle": "L'impact des produits phytosanitaires",
          "stepTheme": "L'impact des produits phytosanitaires",
          "stepBadge": "L'impact des produits phytosanitaires",
          "paragraphText": "Les insecticides et les produits phytosanitaires ont un impact précis.\nIls polluent l'environnement et appauvrissent les sols.",
          "exercise": {
            "id": "premiere_c_chimie_l04_petrole_gaz_naturels_p05_q2",
            "type": "mcq",
            "prompt": "Les insecticides et les produits phytosanitaires, dérivés du pétrole :",
            "options": [
              "Enrichissent durablement les sols",
              "Ne polluent pas",
              "Polluent l'environnement et appauvrissent les sols",
              "Provoquent des marées noires"
            ],
            "correctAnswerIndex": 2,
            "explanation": "Ces produits polluent l'environnement et appauvrissent les sols."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "propriete",
          "stepTitle": "Une ressource non renouvelable",
          "stepTheme": "Une ressource non renouvelable",
          "stepBadge": "Une ressource non renouvelable",
          "paragraphText": "Le pétrole met plusieurs millions d'années à se former.\nC'est pour cela qu'on le présente comme une ressource non renouvelable.",
          "exercise": {
            "id": "premiere_c_chimie_l04_petrole_gaz_naturels_p05_q3",
            "type": "mcq",
            "prompt": "Le pétrole est qualifié de ressource non renouvelable parce que :",
            "options": [
              "Il ne peut pas être transporté",
              "Il met plusieurs millions d'années à se former",
              "Il ne contient pas d'alcanes",
              "Il n'est plus utilisé"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Son temps de formation, des millions d'années, est sans commune mesure avec le rythme de sa consommation."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "propriete",
          "stepTitle": "Consommation et réserves",
          "stepTheme": "Consommation et réserves",
          "stepBadge": "Consommation et réserves",
          "paragraphText": "La consommation de pétrole est aujourd'hui supérieure à la production.\nLes hommes puisent dans les réserves mondiales, qui ne sont pas illimitées et se vident progressivement.",
          "exercise": {
            "id": "premiere_c_chimie_l04_petrole_gaz_naturels_p05_q4",
            "type": "mcq",
            "prompt": "Comme la consommation de pétrole dépasse la production, les réserves mondiales de pétrole :",
            "options": [
              "Sont illimitées",
              "Augmentent chaque année",
              "Ne sont pas illimitées et se vident progressivement",
              "Ont déjà disparu depuis longtemps"
            ],
            "correctAnswerIndex": 2,
            "explanation": "Les réserves de pétrole sont limitées et se vident, car la consommation dépasse la production."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "piege",
          "stepTitle": "Brûler un combustible a aussi un impact",
          "stepTheme": "Brûler un combustible a aussi un impact",
          "stepBadge": "Brûler un combustible a aussi un impact",
          "paragraphText": "Piège : limiter l'impact du pétrole aux accidents de transport oublie l'usage normal des produits.\nLes combustibles produisent aussi du dioxyde de carbone en brûlant.",
          "exercise": {
            "id": "premiere_c_chimie_l04_petrole_gaz_naturels_p05_q5",
            "type": "mcq",
            "prompt": "En brûlant, les combustibles dérivés du pétrole ont pour impact la production de :",
            "options": [
              "Dioxygène",
              "Dioxyde de carbone",
              "Méthane uniquement",
              "Vapeur d'eau uniquement"
            ],
            "correctAnswerIndex": 1,
            "explanation": "La combustion des produits pétroliers produit du dioxyde de carbone, un gaz à effet de serre."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "exemple",
          "stepTitle": "Le pétrole omniprésent au quotidien",
          "stepTheme": "Le pétrole omniprésent au quotidien",
          "stepBadge": "Le pétrole omniprésent au quotidien",
          "paragraphText": "Le pétrole est omniprésent dans nos vies, souvent sous forme transformée.\nOn le retrouve dans les transports, les plastiques, le chauffage, l'électricité au fioul et la construction routière au bitume.",
          "exercise": {
            "id": "premiere_c_chimie_l04_petrole_gaz_naturels_p05_q6",
            "type": "mcq",
            "prompt": "Quel secteur utilise le bitume issu du pétrole ?",
            "options": [
              "La construction routière",
              "La médecine uniquement",
              "La parfumerie uniquement",
              "L'alimentation humaine"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Le secteur de la construction routière utilise l'essentiel de la production mondiale de bitume."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier l'impact du pétrole",
          "stepTheme": "Retenir : relier l'impact du pétrole",
          "stepBadge": "Retenir : relier l'impact du pétrole",
          "paragraphText": "Le pétrole pollue et s'épuise.\nAvant de continuer, vérifie que tu sais relier chaque élément à ce qui lui correspond, de tête.",
          "exercise": {
            "id": "premiere_c_chimie_l04_petrole_gaz_naturels_p05_relier",
            "type": "match",
            "prompt": "L'impact environnemental des produits pétroliers : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "Marée noire",
                "right": "Produits pétroliers déversés en mer"
              },
              {
                "left": "Combustion des carburants",
                "right": "Rejette du dioxyde de carbone"
              },
              {
                "left": "Ressource non renouvelable",
                "right": "Met des millions d'années à se former"
              },
              {
                "left": "Produits phytosanitaires",
                "right": "Appauvrissent les sols"
              }
            ],
            "explanation": "Le pétrole pollue quand il se répand (marées noires lors du transport) et quand il brûle (dioxyde de carbone). Les produits phytosanitaires polluent et appauvrissent les sols. Le pétrole met des millions d'années à se former : c'est une ressource non renouvelable, consommée plus vite qu'elle n'est produite."
          }
        }
      ],
      "exercises": [
        {
          "id": "premiere_c_chimie_l04_petrole_gaz_naturels_p05_q1",
          "type": "mcq",
          "prompt": "Le mauvais transport des produits pétroliers entraîne souvent :",
          "options": [
            "Des pluies acides uniquement",
            "La formation de nouveau pétrole",
            "Une amélioration des sols",
            "Des marées noires"
          ],
          "correctAnswerIndex": 3,
          "explanation": "Le texte du cours nomme explicitement les marées noires comme pollution écologique liée au transport."
        },
        {
          "id": "premiere_c_chimie_l04_petrole_gaz_naturels_p05_q2",
          "type": "mcq",
          "prompt": "Les insecticides et les produits phytosanitaires, dérivés du pétrole :",
          "options": [
            "Enrichissent durablement les sols",
            "Ne polluent pas",
            "Polluent l'environnement et appauvrissent les sols",
            "Provoquent des marées noires"
          ],
          "correctAnswerIndex": 2,
          "explanation": "Ces produits polluent l'environnement et appauvrissent les sols."
        },
        {
          "id": "premiere_c_chimie_l04_petrole_gaz_naturels_p05_q3",
          "type": "mcq",
          "prompt": "Le pétrole est qualifié de ressource non renouvelable parce que :",
          "options": [
            "Il ne peut pas être transporté",
            "Il met plusieurs millions d'années à se former",
            "Il ne contient pas d'alcanes",
            "Il n'est plus utilisé"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Son temps de formation, des millions d'années, est sans commune mesure avec le rythme de sa consommation."
        },
        {
          "id": "premiere_c_chimie_l04_petrole_gaz_naturels_p05_q4",
          "type": "mcq",
          "prompt": "Comme la consommation de pétrole dépasse la production, les réserves mondiales de pétrole :",
          "options": [
            "Sont illimitées",
            "Augmentent chaque année",
            "Ne sont pas illimitées et se vident progressivement",
            "Ont déjà disparu depuis longtemps"
          ],
          "correctAnswerIndex": 2,
          "explanation": "Les réserves de pétrole sont limitées et se vident, car la consommation dépasse la production."
        },
        {
          "id": "premiere_c_chimie_l04_petrole_gaz_naturels_p05_q5",
          "type": "mcq",
          "prompt": "En brûlant, les combustibles dérivés du pétrole ont pour impact la production de :",
          "options": [
            "Dioxygène",
            "Dioxyde de carbone",
            "Méthane uniquement",
            "Vapeur d'eau uniquement"
          ],
          "correctAnswerIndex": 1,
          "explanation": "La combustion des produits pétroliers produit du dioxyde de carbone, un gaz à effet de serre."
        },
        {
          "id": "premiere_c_chimie_l04_petrole_gaz_naturels_p05_q6",
          "type": "mcq",
          "prompt": "Quel secteur utilise le bitume issu du pétrole ?",
          "options": [
            "La construction routière",
            "La médecine uniquement",
            "La parfumerie uniquement",
            "L'alimentation humaine"
          ],
          "correctAnswerIndex": 0,
          "explanation": "Le secteur de la construction routière utilise l'essentiel de la production mondiale de bitume."
        },
        {
          "id": "premiere_c_chimie_l04_petrole_gaz_naturels_p05_relier",
          "type": "match",
          "prompt": "L'impact environnemental des produits pétroliers : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "Marée noire",
              "right": "Produits pétroliers déversés en mer"
            },
            {
              "left": "Combustion des carburants",
              "right": "Rejette du dioxyde de carbone"
            },
            {
              "left": "Ressource non renouvelable",
              "right": "Met des millions d'années à se former"
            },
            {
              "left": "Produits phytosanitaires",
              "right": "Appauvrissent les sols"
            }
          ],
          "explanation": "Le pétrole pollue quand il se répand (marées noires lors du transport) et quand il brûle (dioxyde de carbone). Les produits phytosanitaires polluent et appauvrissent les sols. Le pétrole met des millions d'années à se former : c'est une ressource non renouvelable, consommée plus vite qu'elle n'est produite."
        }
      ]
    }
  ]
};
