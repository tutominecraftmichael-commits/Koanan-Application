import type { CurriculumChapter } from '../../../lib/curriculum/types';

// Leçon reprise de ecole-ci.org — « Leçon 12 : Les acides α-aminés » (format v2 : mini-leçons de 5 à 8 étapes).
// Source : https://lyc.ecole-ci.org/course/view.php?id=1325
export const CHIMIE_TLE_CD_L12_ACIDES_ALPHA_AMINES: CurriculumChapter = {
  "id": "terminale_c_chimie_l12_acides_alpha_amines",
  "subjectId": "physique_chimie",
  "gradeLevel": "terminale_c",
  "alsoForGrades": [
    "terminale_d"
  ],
  "order": 12,
  "title": "Leçon 12 : Les acides α-aminés",
  "summary": "On étudie la structure et la nomenclature des acides α-aminés, leurs propriétés acido-basiques (l'amphion), la liaison peptidique, les protéines et la synthèse dirigée des dipeptides.",
  "contentVersion": 2,
  "source": "https://lyc.ecole-ci.org/course/view.php?id=1325",
  "points": [
    {
      "id": "terminale_c_chimie_l12_acides_alpha_amines_p01",
      "order": 1,
      "title": "Structure et nomenclature des acides α-aminés",
      "summary": "Une fonction acide et une fonction amine sur le même carbone ; glycine, alanine et valine.",
      "conceptExplanation": "Les acides α-aminés sont des composés organiques qui comportent une fonction acide carboxylique et une fonction amine liées au même atome de carbone.\nLeur notation générale est R–CH(NH₂)–CO₂H, où R est appelé le résidu (la chaîne latérale) de l'acide aminé.\nTrois exemples à connaître : la glycine (acide 2-aminoéthanoïque, GLY), l'alanine (acide 2-aminopropanoïque, ALA) et la valine (acide 2-amino-3-méthylbutanoïque, VAL).\nLes acides α-aminés sont les constituants des protéines, utilisés pour le fonctionnement et la construction du corps humain.",
      "keyRule": "Acide α-aminé = –CO₂H et –NH₂ sur le même carbone ; formule générale R–CH(NH₂)–CO₂H.",
      "formulas": [
        {
          "name": "Formule générale d'un acide α-aminé",
          "formula": "\\mathrm{NH_2-CH(R)-COOH}",
          "note": "R est le résidu (chaîne latérale) qui identifie l'acide aminé."
        },
        {
          "name": "La glycine (R = H)",
          "formula": "\\mathrm{H_2N-CH_2-COOH}",
          "note": "Acide 2-aminoéthanoïque, abréviation GLY."
        }
      ],
      "workedExample": {
        "title": "Nommer la valine",
        "statement": "La valine a pour formule semi-développée CH₃–CH(CH₃)–CH(NH₂)–COOH. Donne son nom systématique.",
        "methodSteps": [
          "La chaîne principale compte 4 carbones : c'est un butanoïque.",
          "La fonction amine est sur le carbone 2 (α) et un méthyle sur le carbone 3.",
          "Nom : acide 2-amino-3-méthylbutanoïque."
        ],
        "conclusion": "La chaîne principale compte 4 carbones (butanoïque), avec le groupe amine sur le carbone 2 et un méthyle sur le carbone 3 : la valine est l'acide 2-amino-3-méthylbutanoïque."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "definition",
          "stepTitle": "Deux fonctions sur le même carbone",
          "stepTheme": "Deux fonctions sur le même carbone",
          "stepBadge": "Deux fonctions sur le même carbone",
          "paragraphText": "• Acide α-aminé : composé organique comportant une fonction acide carboxylique et une fonction amine liées au même atome de carbone.\nCe carbone qui porte les deux fonctions est appelé carbone α.",
          "exercise": {
            "id": "terminale_c_chimie_l12_acides_alpha_amines_p01_q1",
            "type": "mcq",
            "prompt": "Un acide α-aminé possède :",
            "options": [
              "Une fonction acide carboxylique et une fonction amine sur le même carbone",
              "Deux fonctions acides",
              "Une fonction amine et une fonction alcool sur deux carbones différents",
              "Une fonction cétone et une fonction amine"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Dans un acide α-aminé, les deux fonctions –COOH et –NH₂ sont portées par le même carbone, le carbone α."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "definition",
          "stepTitle": "Le résidu R",
          "stepTheme": "Le résidu R",
          "stepBadge": "Le résidu R",
          "paragraphText": "Dans la notation générale R–CH(NH₂)–CO₂H, le groupe R est appelé résidu de l'acide aminé.\nC'est lui qui différencie les acides α-aminés entre eux : R = H pour la glycine, R = CH₃ pour l'alanine.",
          "exercise": {
            "id": "terminale_c_chimie_l12_acides_alpha_amines_p01_q2",
            "type": "mcq",
            "prompt": "Dans la formule générale des acides α-aminés, R désigne :",
            "options": [
              "Le groupe carboxyle",
              "Le résidu (chaîne latérale) de l'acide aminé",
              "La fonction amine",
              "Un atome d'hydrogène obligatoire"
            ],
            "correctAnswerIndex": 1,
            "explanation": "R est la partie variable de la molécule, appelée résidu : c'est elle qui distingue un acide aminé d'un autre (R = H pour la glycine, R = CH₃ pour l'alanine)."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "propriete",
          "stepTitle": "La glycine, le plus simple",
          "stepTheme": "La glycine, le plus simple",
          "stepBadge": "La glycine, le plus simple",
          "paragraphText": "La glycine correspond à R = H : sa formule semi-développée est H₂N–CH₂–COOH.\nSon nom systématique est l'acide 2-aminoéthanoïque et son abréviation est GLY.",
          "exercise": {
            "id": "terminale_c_chimie_l12_acides_alpha_amines_p01_q3",
            "type": "mcq",
            "prompt": "Le nom systématique de la glycine est :",
            "options": [
              "Acide 2-aminopropanoïque",
              "Acide aminoéthanoïque en position 1",
              "Acide 2-aminoéthanoïque",
              "Acide 2-amino-3-méthylbutanoïque"
            ],
            "correctAnswerIndex": 2,
            "explanation": "La glycine a une chaîne de 2 carbones (éthanoïque) avec le groupe amine sur le carbone 2 : c'est l'acide 2-aminoéthanoïque."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "propriete",
          "stepTitle": "L'alanine et la valine",
          "stepTheme": "L'alanine et la valine",
          "stepBadge": "L'alanine et la valine",
          "paragraphText": "L'alanine (ALA) est l'acide 2-aminopropanoïque : CH₃–CH(NH₂)–COOH.\nLa valine (VAL) est l'acide 2-amino-3-méthylbutanoïque : sa chaîne est ramifiée, avec un groupe isopropyle sur le carbone α.",
          "exercise": {
            "id": "terminale_c_chimie_l12_acides_alpha_amines_p01_q4",
            "type": "mcq",
            "prompt": "L'abréviation ALA et le nom acide 2-aminopropanoïque correspondent à :",
            "options": [
              "La glycine",
              "La valine",
              "Un dipeptide",
              "L'alanine"
            ],
            "correctAnswerIndex": 3,
            "explanation": "CH₃–CH(NH₂)–COOH a une chaîne de 3 carbones (propanoïque) avec l'amine sur le carbone 2 : c'est l'alanine, ALA."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "piege",
          "stepTitle": "Les constituants des protéines",
          "stepTheme": "Les constituants des protéines",
          "stepBadge": "Les constituants des protéines",
          "paragraphText": "Les acides α-aminés sont les constituants des protéines.",
          "exercise": {
            "id": "terminale_c_chimie_l12_acides_alpha_amines_p01_q5",
            "type": "mcq",
            "prompt": "Dans les êtres vivants, les acides α-aminés sont les constituants :",
            "options": [
              "Des protéines",
              "Des lipides uniquement",
              "De l'ADN directement",
              "Des glucides"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Les acides α-aminés s'enchaînent par des liaisons peptidiques pour former les protéines."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "propriete",
          "stepTitle": "La formule semi-développée de la glycine",
          "stepTheme": "La formule semi-développée de la glycine",
          "stepBadge": "La formule semi-développée de la glycine",
          "paragraphText": "La glycine a pour formule brute C₂H₅O₂N.\nOn en déduit sa formule semi-développée H₂N–CH₂–COOH, la seule compatible avec un acide α-aminé à deux carbones.",
          "exercise": {
            "id": "terminale_c_chimie_l12_acides_alpha_amines_p01_q6",
            "type": "mcq",
            "prompt": "La formule semi-développée de la glycine (C₂H₅O₂N) est :",
            "options": [
              "CH₃–CH(NH₂)–COOH",
              "H₂N–CH₂–COOH",
              "HO–CH₂–CH₂–NH₂",
              "CH₃–CO–NH₂"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Avec deux carbones, le carbone α porte NH₂ et COOH, et il reste R = H : H₂N–CH₂–COOH."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier les acides α-aminés",
          "stepTheme": "Retenir : relier les acides α-aminés",
          "stepBadge": "Retenir : relier les acides α-aminés",
          "paragraphText": "Les acides α-aminés sont les briques des protéines.\nAvant de continuer, vérifie que tu sais relier chaque élément à ce qui lui correspond, de tête.",
          "exercise": {
            "id": "terminale_c_chimie_l12_acides_alpha_amines_p01_relier",
            "type": "match",
            "prompt": "Acides α-aminés : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "Acide α-aminé",
                "right": "–COOH et –NH₂ sur le même carbone"
              },
              {
                "left": "Glycine",
                "right": "H₂N–CH₂–COOH (R = H)"
              },
              {
                "left": "Alanine",
                "right": "Acide 2-aminopropanoïque"
              },
              {
                "left": "Rôle biologique",
                "right": "Constituants des protéines"
              }
            ],
            "explanation": "Un acide α-aminé porte une fonction acide et une fonction amine sur le même carbone : R–CH(NH₂)–COOH. La glycine (R = H) est la plus simple ; l'alanine est l'acide 2-aminopropanoïque. Ce sont les constituants des protéines."
          }
        }
      ],
      "exercises": [
        {
          "id": "terminale_c_chimie_l12_acides_alpha_amines_p01_q1",
          "type": "mcq",
          "prompt": "Un acide α-aminé possède :",
          "options": [
            "Une fonction acide carboxylique et une fonction amine sur le même carbone",
            "Deux fonctions acides",
            "Une fonction amine et une fonction alcool sur deux carbones différents",
            "Une fonction cétone et une fonction amine"
          ],
          "correctAnswerIndex": 0,
          "explanation": "Dans un acide α-aminé, les deux fonctions –COOH et –NH₂ sont portées par le même carbone, le carbone α."
        },
        {
          "id": "terminale_c_chimie_l12_acides_alpha_amines_p01_q2",
          "type": "mcq",
          "prompt": "Dans la formule générale des acides α-aminés, R désigne :",
          "options": [
            "Le groupe carboxyle",
            "Le résidu (chaîne latérale) de l'acide aminé",
            "La fonction amine",
            "Un atome d'hydrogène obligatoire"
          ],
          "correctAnswerIndex": 1,
          "explanation": "R est la partie variable de la molécule, appelée résidu : c'est elle qui distingue un acide aminé d'un autre (R = H pour la glycine, R = CH₃ pour l'alanine)."
        },
        {
          "id": "terminale_c_chimie_l12_acides_alpha_amines_p01_q3",
          "type": "mcq",
          "prompt": "Le nom systématique de la glycine est :",
          "options": [
            "Acide 2-aminopropanoïque",
            "Acide aminoéthanoïque en position 1",
            "Acide 2-aminoéthanoïque",
            "Acide 2-amino-3-méthylbutanoïque"
          ],
          "correctAnswerIndex": 2,
          "explanation": "La glycine a une chaîne de 2 carbones (éthanoïque) avec le groupe amine sur le carbone 2 : c'est l'acide 2-aminoéthanoïque."
        },
        {
          "id": "terminale_c_chimie_l12_acides_alpha_amines_p01_q4",
          "type": "mcq",
          "prompt": "L'abréviation ALA et le nom acide 2-aminopropanoïque correspondent à :",
          "options": [
            "La glycine",
            "La valine",
            "Un dipeptide",
            "L'alanine"
          ],
          "correctAnswerIndex": 3,
          "explanation": "CH₃–CH(NH₂)–COOH a une chaîne de 3 carbones (propanoïque) avec l'amine sur le carbone 2 : c'est l'alanine, ALA."
        },
        {
          "id": "terminale_c_chimie_l12_acides_alpha_amines_p01_q5",
          "type": "mcq",
          "prompt": "Dans les êtres vivants, les acides α-aminés sont les constituants :",
          "options": [
            "Des protéines",
            "Des lipides uniquement",
            "De l'ADN directement",
            "Des glucides"
          ],
          "correctAnswerIndex": 0,
          "explanation": "Les acides α-aminés s'enchaînent par des liaisons peptidiques pour former les protéines."
        },
        {
          "id": "terminale_c_chimie_l12_acides_alpha_amines_p01_q6",
          "type": "mcq",
          "prompt": "La formule semi-développée de la glycine (C₂H₅O₂N) est :",
          "options": [
            "CH₃–CH(NH₂)–COOH",
            "H₂N–CH₂–COOH",
            "HO–CH₂–CH₂–NH₂",
            "CH₃–CO–NH₂"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Avec deux carbones, le carbone α porte NH₂ et COOH, et il reste R = H : H₂N–CH₂–COOH."
        },
        {
          "id": "terminale_c_chimie_l12_acides_alpha_amines_p01_relier",
          "type": "match",
          "prompt": "Acides α-aminés : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "Acide α-aminé",
              "right": "–COOH et –NH₂ sur le même carbone"
            },
            {
              "left": "Glycine",
              "right": "H₂N–CH₂–COOH (R = H)"
            },
            {
              "left": "Alanine",
              "right": "Acide 2-aminopropanoïque"
            },
            {
              "left": "Rôle biologique",
              "right": "Constituants des protéines"
            }
          ],
          "explanation": "Un acide α-aminé porte une fonction acide et une fonction amine sur le même carbone : R–CH(NH₂)–COOH. La glycine (R = H) est la plus simple ; l'alanine est l'acide 2-aminopropanoïque. Ce sont les constituants des protéines."
        }
      ]
    },
    {
      "id": "terminale_c_chimie_l12_acides_alpha_amines_p02",
      "order": 2,
      "title": "Propriétés acido-basiques : l'amphion ou zwitterion",
      "summary": "À l'état pur, l'acide α-aminé est un ion dipolaire ; cation en milieu acide, anion en milieu basique.",
      "conceptExplanation": "En solution aqueuse, le groupe acide carboxylique (–CO₂H) a tendance à céder un proton H⁺, alors que le groupe amine (–NH₂) a tendance à capter un proton H⁺.\nÀ l'état pur, les acides α-aminés se présentent donc sous la forme d'un ion dipolaire appelé amphion ou zwitterion : R–CH(COO⁻)(NH₃⁺).\nEn milieu acide, l'ion dipolaire se comporte comme une base : il capte un proton H⁺ et la forme prédominante est le cation R–CH(CO₂H)(NH₃⁺).\nEn milieu basique, il se comporte comme un acide : il cède un proton et la forme prédominante est l'anion R–CH(COO⁻)(NH₂).",
      "keyRule": "Zwitterion à l'état pur ; milieu très acide → cation ; milieu très basique → anion.",
      "formulas": [
        {
          "name": "L'amphion (zwitterion)",
          "formula": "\\mathrm{NH_3^+-CH(R)-COO^-}",
          "note": "Ion dipolaire : il porte une charge + et une charge −."
        },
        {
          "name": "La forme cation en milieu acide",
          "formula": "\\mathrm{NH_3^+-CH(R)-COOH}",
          "note": "Obtenue quand l'amphion capte un proton H⁺."
        }
      ],
      "workedExample": {
        "title": "L'amphion de la glycine",
        "statement": "Écris la formule chimique de l'ion dipolaire correspondant à la glycine.",
        "methodSteps": [
          "Le groupe –COOH cède son proton au groupe –NH₂ de la même molécule.",
          "On obtient ⁺H₃N–CH₂–COO⁻."
        ],
        "conclusion": "Le groupe –COOH cède son proton H⁺ au groupe –NH₂ de la même molécule : l'amphion de la glycine s'écrit H₃N⁺–CH₂–COO⁻."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "propriete",
          "stepTitle": "Deux tendances opposées dans la même molécule",
          "stepTheme": "Deux tendances opposées dans la même molécule",
          "stepBadge": "Deux tendances opposées dans la même molécule",
          "paragraphText": "En solution aqueuse, le groupe –CO₂H a tendance à céder un proton H⁺.\nInversement, le groupe –NH₂ a tendance à capter un proton H⁺ : la molécule est à la fois acide et basique.",
          "exercise": {
            "id": "terminale_c_chimie_l12_acides_alpha_amines_p02_q1",
            "type": "mcq",
            "prompt": "Dans un acide α-aminé, le groupe amine –NH₂ a tendance à :",
            "options": [
              "Céder un proton H⁺",
              "Capter un proton H⁺",
              "Céder un ion OH⁻",
              "Se transformer en groupe carboxyle"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Le groupe amine –NH₂ a un caractère basique : il capte un proton H⁺ ; le groupe –CO₂H, lui, tend à céder H⁺."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "definition",
          "stepTitle": "L'amphion ou zwitterion",
          "stepTheme": "L'amphion ou zwitterion",
          "stepBadge": "L'amphion ou zwitterion",
          "paragraphText": "• Amphion (ou zwitterion) : ion dipolaire sous lequel se présentent les acides α-aminés à l'état pur.\nIl porte simultanément une charge positive (sur NH₃⁺) et une charge négative (sur COO⁻).",
          "exercise": {
            "id": "terminale_c_chimie_l12_acides_alpha_amines_p02_q2",
            "type": "mcq",
            "prompt": "À l'état pur, un acide α-aminé se présente sous la forme :",
            "options": [
              "D'une molécule neutre sans charges",
              "D'un cation uniquement",
              "D'un ion dipolaire appelé amphion ou zwitterion",
              "D'un anion uniquement"
            ],
            "correctAnswerIndex": 2,
            "explanation": "À l'état pur, le proton de –COOH passe sur –NH₂ dans la même molécule : on obtient un ion dipolaire, l'amphion, qui porte NH₃⁺ et COO⁻."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "piege",
          "stepTitle": "Dipolaire, pas monopolaire",
          "stepTheme": "Dipolaire, pas monopolaire",
          "stepBadge": "Dipolaire, pas monopolaire",
          "paragraphText": "Piège : on lit parfois qu'un amphion est un ion monopolaire. C'est faux.\nL'amphion porte deux charges opposées (NH₃⁺ et COO⁻) : il est dipolaire, et globalement neutre.",
          "exercise": {
            "id": "terminale_c_chimie_l12_acides_alpha_amines_p02_q3",
            "type": "mcq",
            "prompt": "L'affirmation « un amphion ou zwitterion est un ion monopolaire » est :",
            "options": [
              "Vraie",
              "Vraie seulement en milieu acide",
              "Vraie seulement pour la glycine",
              "Fausse : l'amphion est un ion dipolaire"
            ],
            "correctAnswerIndex": 3,
            "explanation": "Le zwitterion porte une charge + (sur NH₃⁺) et une charge − (sur COO⁻) : il est dipolaire."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "propriete",
          "stepTitle": "En milieu acide : la forme cation",
          "stepTheme": "En milieu acide : la forme cation",
          "stepBadge": "En milieu acide : la forme cation",
          "paragraphText": "En milieu acide, l'ion dipolaire se comporte comme une base : il capte un proton H⁺ (sur COO⁻).\nLa forme prédominante est alors le cation R–CH(CO₂H)(NH₃⁺).",
          "exercise": {
            "id": "terminale_c_chimie_l12_acides_alpha_amines_p02_q4",
            "type": "mcq",
            "prompt": "En milieu très acide, un acide α-aminé existe essentiellement sous forme :",
            "options": [
              "De cation",
              "D'anion",
              "D'amphion inchangé",
              "De molécule sans azote"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Le groupe COO⁻ capte un proton : la molécule ne garde que la charge + de NH₃⁺, c'est un cation."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "propriete",
          "stepTitle": "En milieu basique : la forme anion",
          "stepTheme": "En milieu basique : la forme anion",
          "stepBadge": "En milieu basique : la forme anion",
          "paragraphText": "En milieu basique, l'ion dipolaire se comporte comme un acide : il cède un proton (celui de NH₃⁺).\nLa forme prédominante est l'anion R–CH(COO⁻)(NH₂).",
          "exercise": {
            "id": "terminale_c_chimie_l12_acides_alpha_amines_p02_q5",
            "type": "mcq",
            "prompt": "En milieu très basique, un acide α-aminé existe essentiellement sous forme :",
            "options": [
              "De cation",
              "D'anion",
              "De zwitterion uniquement",
              "De dipeptide"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Le groupe NH₃⁺ cède son proton : il ne reste que la charge − de COO⁻, c'est un anion."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "propriete",
          "stepTitle": "Un comportement amphotère",
          "stepTheme": "Un comportement amphotère",
          "stepBadge": "Un comportement amphotère",
          "paragraphText": "Grâce à ses deux groupes, l'acide α-aminé réagit avec les acides comme avec les bases.\nEn milieu acide il joue le rôle de base ; en milieu basique, le rôle d'acide.",
          "exercise": {
            "id": "terminale_c_chimie_l12_acides_alpha_amines_p02_q6",
            "type": "mcq",
            "prompt": "En milieu acide, l'ion dipolaire d'un acide α-aminé se comporte comme :",
            "options": [
              "Un acide",
              "Un oxydant",
              "Une base, car il capte un proton H⁺",
              "Un indicateur coloré"
            ],
            "correctAnswerIndex": 2,
            "explanation": "En milieu acide, l'amphion capte un proton H⁺ sur COO⁻ : capter un proton, c'est le comportement d'une base."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier les formes selon le milieu",
          "stepTheme": "Retenir : relier les formes selon le milieu",
          "stepBadge": "Retenir : relier les formes selon le milieu",
          "paragraphText": "Un acide α-aminé change de forme selon le pH du milieu.\nAvant de continuer, vérifie que tu sais laquelle domine dans chaque cas, de tête.",
          "exercise": {
            "id": "terminale_c_chimie_l12_acides_alpha_amines_p02_relier",
            "type": "match",
            "prompt": "Propriétés acido-basiques d'un acide α-aminé : relie chaque cas à la forme qui prédomine.",
            "pairs": [
              {
                "left": "À l'état pur",
                "right": "Amphion (zwitterion)"
              },
              {
                "left": "Milieu très acide",
                "right": "Cation NH₃⁺–CH(R)–COOH"
              },
              {
                "left": "Milieu très basique",
                "right": "Anion NH₂–CH(R)–COO⁻"
              },
              {
                "left": "Amphion",
                "right": "Ion dipolaire : NH₃⁺ et COO⁻"
              }
            ],
            "explanation": "À l'état pur, l'acide α-aminé est un amphion, ion dipolaire NH₃⁺–CH(R)–COO⁻. En milieu acide, il capte un proton et devient un cation ; en milieu basique, il en cède un et devient un anion : il est amphotère."
          }
        }
      ],
      "exercises": [
        {
          "id": "terminale_c_chimie_l12_acides_alpha_amines_p02_q1",
          "type": "mcq",
          "prompt": "Dans un acide α-aminé, le groupe amine –NH₂ a tendance à :",
          "options": [
            "Céder un proton H⁺",
            "Capter un proton H⁺",
            "Céder un ion OH⁻",
            "Se transformer en groupe carboxyle"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Le groupe amine –NH₂ a un caractère basique : il capte un proton H⁺ ; le groupe –CO₂H, lui, tend à céder H⁺."
        },
        {
          "id": "terminale_c_chimie_l12_acides_alpha_amines_p02_q2",
          "type": "mcq",
          "prompt": "À l'état pur, un acide α-aminé se présente sous la forme :",
          "options": [
            "D'une molécule neutre sans charges",
            "D'un cation uniquement",
            "D'un ion dipolaire appelé amphion ou zwitterion",
            "D'un anion uniquement"
          ],
          "correctAnswerIndex": 2,
          "explanation": "À l'état pur, le proton de –COOH passe sur –NH₂ dans la même molécule : on obtient un ion dipolaire, l'amphion, qui porte NH₃⁺ et COO⁻."
        },
        {
          "id": "terminale_c_chimie_l12_acides_alpha_amines_p02_q3",
          "type": "mcq",
          "prompt": "L'affirmation « un amphion ou zwitterion est un ion monopolaire » est :",
          "options": [
            "Vraie",
            "Vraie seulement en milieu acide",
            "Vraie seulement pour la glycine",
            "Fausse : l'amphion est un ion dipolaire"
          ],
          "correctAnswerIndex": 3,
          "explanation": "Le zwitterion porte une charge + (sur NH₃⁺) et une charge − (sur COO⁻) : il est dipolaire."
        },
        {
          "id": "terminale_c_chimie_l12_acides_alpha_amines_p02_q4",
          "type": "mcq",
          "prompt": "En milieu très acide, un acide α-aminé existe essentiellement sous forme :",
          "options": [
            "De cation",
            "D'anion",
            "D'amphion inchangé",
            "De molécule sans azote"
          ],
          "correctAnswerIndex": 0,
          "explanation": "Le groupe COO⁻ capte un proton : la molécule ne garde que la charge + de NH₃⁺, c'est un cation."
        },
        {
          "id": "terminale_c_chimie_l12_acides_alpha_amines_p02_q5",
          "type": "mcq",
          "prompt": "En milieu très basique, un acide α-aminé existe essentiellement sous forme :",
          "options": [
            "De cation",
            "D'anion",
            "De zwitterion uniquement",
            "De dipeptide"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Le groupe NH₃⁺ cède son proton : il ne reste que la charge − de COO⁻, c'est un anion."
        },
        {
          "id": "terminale_c_chimie_l12_acides_alpha_amines_p02_q6",
          "type": "mcq",
          "prompt": "En milieu acide, l'ion dipolaire d'un acide α-aminé se comporte comme :",
          "options": [
            "Un acide",
            "Un oxydant",
            "Une base, car il capte un proton H⁺",
            "Un indicateur coloré"
          ],
          "correctAnswerIndex": 2,
          "explanation": "En milieu acide, l'amphion capte un proton H⁺ sur COO⁻ : capter un proton, c'est le comportement d'une base."
        },
        {
          "id": "terminale_c_chimie_l12_acides_alpha_amines_p02_relier",
          "type": "match",
          "prompt": "Propriétés acido-basiques d'un acide α-aminé : relie chaque cas à la forme qui prédomine.",
          "pairs": [
            {
              "left": "À l'état pur",
              "right": "Amphion (zwitterion)"
            },
            {
              "left": "Milieu très acide",
              "right": "Cation NH₃⁺–CH(R)–COOH"
            },
            {
              "left": "Milieu très basique",
              "right": "Anion NH₂–CH(R)–COO⁻"
            },
            {
              "left": "Amphion",
              "right": "Ion dipolaire : NH₃⁺ et COO⁻"
            }
          ],
          "explanation": "À l'état pur, l'acide α-aminé est un amphion, ion dipolaire NH₃⁺–CH(R)–COO⁻. En milieu acide, il capte un proton et devient un cation ; en milieu basique, il en cède un et devient un anion : il est amphotère."
        }
      ]
    },
    {
      "id": "terminale_c_chimie_l12_acides_alpha_amines_p03",
      "order": 3,
      "title": "La liaison peptidique et les dipeptides",
      "summary": "Condensation entre –CO₂H et –NH₂ avec perte d'eau ; l'hydrolyse fait le chemin inverse.",
      "conceptExplanation": "La liaison peptidique résulte de la condensation entre le groupe carboxyle (–CO₂H) d'un acide α-aminé et le groupe amine (–NH₂) d'un autre acide α-aminé, avec élimination d'une molécule d'eau.\nLe corps obtenu est appelé un dipeptide ; par exemple, l'alanine et la glycine donnent le dipeptide ALAGLY.\nLe groupe –CO–NH– ainsi formé est appelé liaison peptidique.\nL'hydrolyse est la réaction inverse : l'hydrolyse d'un dipeptide redonne les deux acides α-aminés de départ.",
      "keyRule": "Condensation : –CO₂H + H₂N– → –CO–NH– + H₂O ; hydrolyse : le dipeptide + H₂O redonne les deux acides aminés.",
      "formulas": [
        {
          "name": "La liaison peptidique",
          "formula": "\\mathrm{-CO-NH-}",
          "note": "Groupe formé lors de la condensation de deux acides α-aminés."
        }
      ],
      "workedExample": {
        "title": "La formation du dipeptide ALAGLY",
        "statement": "L'alanine réagit avec la glycine : le groupe –CO₂H de l'alanine se condense avec le groupe –NH₂ de la glycine. Nomme le produit et la liaison formée.",
        "methodSteps": [
          "Le OH du carboxyle et un H de l'amine partent sous forme d'eau.",
          "Le produit est le dipeptide noté ALAGLY, où ALA est l'acide aminé N-terminal.",
          "La liaison créée entre le carbone du carboxyle et l'azote est la liaison peptidique –CO–NH–."
        ],
        "conclusion": "Le –CO₂H de l'alanine et le –NH₂ de la glycine se condensent en éliminant une molécule d'eau : on obtient le dipeptide ALAGLY, CH₃–CH(NH₂)–CO–NH–CH₂–COOH, et la liaison formée –CO–NH– est la liaison peptidique."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "definition",
          "stepTitle": "La condensation qui crée la liaison peptidique",
          "stepTheme": "La condensation qui crée la liaison peptidique",
          "stepBadge": "La condensation qui crée la liaison peptidique",
          "paragraphText": "• Liaison peptidique : liaison résultant de la condensation entre le groupe carboxyle d'un acide α-aminé et le groupe amine d'un autre acide α-aminé.\nLa réaction élimine une molécule d'eau.",
          "exercise": {
            "id": "terminale_c_chimie_l12_acides_alpha_amines_p03_q1",
            "type": "mcq",
            "prompt": "La liaison peptidique résulte de la condensation entre :",
            "options": [
              "Deux groupes carboxyles",
              "Le groupe carboxyle d'un acide α-aminé et le groupe amine d'un autre",
              "Deux groupes amines",
              "Un groupe carboxyle et un résidu R"
            ],
            "correctAnswerIndex": 1,
            "explanation": "La liaison peptidique se forme entre le –CO₂H d'un acide α-aminé et le –NH₂ d'un autre, avec élimination d'une molécule d'eau."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "definition",
          "stepTitle": "Le dipeptide",
          "stepTheme": "Le dipeptide",
          "stepBadge": "Le dipeptide",
          "paragraphText": "• Dipeptide : corps obtenu par la condensation de deux molécules d'acide α-aminé.\nLes deux acides aminés sont reliés par une seule liaison peptidique.",
          "exercise": {
            "id": "terminale_c_chimie_l12_acides_alpha_amines_p03_q2",
            "type": "mcq",
            "prompt": "Un dipeptide résulte de la réaction de condensation de :",
            "options": [
              "Deux molécules d'acide α-aminé",
              "Un acide α-aminé et un acide carboxylique quelconque",
              "Trois acides α-aminés",
              "Un acide α-aminé et de l'eau"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Un dipeptide vient de la condensation de deux acides α-aminés : une liaison peptidique se forme et une molécule d'eau est éliminée."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "propriete",
          "stepTitle": "Le groupe caractéristique –CO–NH–",
          "stepTheme": "Le groupe caractéristique –CO–NH–",
          "stepBadge": "Le groupe caractéristique –CO–NH–",
          "paragraphText": "Dans le dipeptide ALAGLY, CH₃–CH(NH₂)–CO–NH–CH₂–COOH, le groupe –CO–NH– est la liaison peptidique.\nC'est ce groupe qu'il faut repérer (ou entourer) dans la formule d'un dipeptide.",
          "exercise": {
            "id": "terminale_c_chimie_l12_acides_alpha_amines_p03_q3",
            "type": "mcq",
            "prompt": "Le groupe qui constitue la liaison peptidique est :",
            "options": [
              "–COOH",
              "–NH₂",
              "–CO–NH–",
              "–CH(NH₂)–"
            ],
            "correctAnswerIndex": 2,
            "explanation": "Le groupe –CO–NH– relie les deux résidus d'un dipeptide : c'est la liaison peptidique."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "propriete",
          "stepTitle": "L'eau éliminée lors de la condensation",
          "stepTheme": "L'eau éliminée lors de la condensation",
          "stepBadge": "L'eau éliminée lors de la condensation",
          "paragraphText": "L'équation de formation d'ALAGLY montre les deux acides aminés à gauche et le dipeptide plus H₂O à droite.\nLa condensation est donc une réaction de déshydratation entre les deux groupes fonctionnels.",
          "exercise": {
            "id": "terminale_c_chimie_l12_acides_alpha_amines_p03_q4",
            "type": "mcq",
            "prompt": "Lors de la formation d'un dipeptide, la petite molécule éliminée est :",
            "options": [
              "Le dioxyde de carbone",
              "L'ammoniac",
              "Le dioxygène",
              "L'eau"
            ],
            "correctAnswerIndex": 3,
            "explanation": "La condensation produit H₂O en plus du dipeptide : OH vient du carboxyle, H vient de l'amine."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "propriete",
          "stepTitle": "L'hydrolyse, réaction inverse",
          "stepTheme": "L'hydrolyse, réaction inverse",
          "stepBadge": "L'hydrolyse, réaction inverse",
          "paragraphText": "L'hydrolyse d'un dipeptide, par addition d'eau, coupe la liaison peptidique.\nElle redonne les deux acides α-aminés de départ qui ont permis d'obtenir le dipeptide.",
          "exercise": {
            "id": "terminale_c_chimie_l12_acides_alpha_amines_p03_q5",
            "type": "mcq",
            "prompt": "L'hydrolyse du dipeptide ALAGLY donne :",
            "options": [
              "L'alanine et la glycine de départ",
              "Deux molécules d'alanine",
              "De l'eau et du CO₂",
              "Un tripeptide"
            ],
            "correctAnswerIndex": 0,
            "explanation": "L'hydrolyse coupe la liaison peptidique et restitue les deux acides α-aminés initiaux : l'alanine et la glycine."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "piege",
          "stepTitle": "L'ordre compte : ALAGLY n'est pas GLYALA",
          "stepTheme": "L'ordre compte : ALAGLY n'est pas GLYALA",
          "stepBadge": "L'ordre compte : ALAGLY n'est pas GLYALA",
          "paragraphText": "Un dipeptide garde une extrémité amine libre (N-terminale) et une extrémité acide libre (C-terminale).\nSelon le sens de la condensation, on obtient deux dipeptides différents : par exemple ALA–GLY et GLY–ALA.",
          "exercise": {
            "id": "terminale_c_chimie_l12_acides_alpha_amines_p03_q6",
            "type": "mcq",
            "prompt": "La condensation de l'alanine et de la glycine peut donner deux dipeptides différents car :",
            "options": [
              "La glycine est chirale",
              "Le sens de la condensation peut être inversé (ALA–GLY ou GLY–ALA)",
              "Il se forme deux liaisons peptidiques",
              "L'eau peut être éliminée deux fois"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Selon l'acide aminé dont le –COOH réagit, on obtient ALA–GLY ou GLY–ALA : deux dipeptides isomères, de même formule brute mais d'ordre différent."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier les idées de la liaison peptidique",
          "stepTheme": "Retenir : relier les idées de la liaison peptidique",
          "stepBadge": "Retenir : relier les idées de la liaison peptidique",
          "paragraphText": "Deux acides α-aminés peuvent s'unir par une liaison peptidique.\nAvant de continuer, vérifie que tu sais relier chaque élément à ce qui lui correspond, de tête.",
          "exercise": {
            "id": "terminale_c_chimie_l12_acides_alpha_amines_p03_relier",
            "type": "match",
            "prompt": "Liaison peptidique et dipeptides : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "Liaison peptidique",
                "right": "–CO–NH–"
              },
              {
                "left": "Molécule éliminée lors de la condensation",
                "right": "H₂O"
              },
              {
                "left": "Hydrolyse d'un dipeptide",
                "right": "Redonne les deux acides α-aminés"
              },
              {
                "left": "ALAGLY et GLYALA",
                "right": "Deux dipeptides différents"
              }
            ],
            "explanation": "La condensation du –COOH d'un acide α-aminé avec le –NH₂ d'un autre forme la liaison peptidique –CO–NH– et élimine une molécule d'eau. L'hydrolyse coupe cette liaison. L'ordre compte : ALAGLY et GLYALA sont deux dipeptides différents."
          }
        }
      ],
      "exercises": [
        {
          "id": "terminale_c_chimie_l12_acides_alpha_amines_p03_q1",
          "type": "mcq",
          "prompt": "La liaison peptidique résulte de la condensation entre :",
          "options": [
            "Deux groupes carboxyles",
            "Le groupe carboxyle d'un acide α-aminé et le groupe amine d'un autre",
            "Deux groupes amines",
            "Un groupe carboxyle et un résidu R"
          ],
          "correctAnswerIndex": 1,
          "explanation": "La liaison peptidique se forme entre le –CO₂H d'un acide α-aminé et le –NH₂ d'un autre, avec élimination d'une molécule d'eau."
        },
        {
          "id": "terminale_c_chimie_l12_acides_alpha_amines_p03_q2",
          "type": "mcq",
          "prompt": "Un dipeptide résulte de la réaction de condensation de :",
          "options": [
            "Deux molécules d'acide α-aminé",
            "Un acide α-aminé et un acide carboxylique quelconque",
            "Trois acides α-aminés",
            "Un acide α-aminé et de l'eau"
          ],
          "correctAnswerIndex": 0,
          "explanation": "Un dipeptide vient de la condensation de deux acides α-aminés : une liaison peptidique se forme et une molécule d'eau est éliminée."
        },
        {
          "id": "terminale_c_chimie_l12_acides_alpha_amines_p03_q3",
          "type": "mcq",
          "prompt": "Le groupe qui constitue la liaison peptidique est :",
          "options": [
            "–COOH",
            "–NH₂",
            "–CO–NH–",
            "–CH(NH₂)–"
          ],
          "correctAnswerIndex": 2,
          "explanation": "Le groupe –CO–NH– relie les deux résidus d'un dipeptide : c'est la liaison peptidique."
        },
        {
          "id": "terminale_c_chimie_l12_acides_alpha_amines_p03_q4",
          "type": "mcq",
          "prompt": "Lors de la formation d'un dipeptide, la petite molécule éliminée est :",
          "options": [
            "Le dioxyde de carbone",
            "L'ammoniac",
            "Le dioxygène",
            "L'eau"
          ],
          "correctAnswerIndex": 3,
          "explanation": "La condensation produit H₂O en plus du dipeptide : OH vient du carboxyle, H vient de l'amine."
        },
        {
          "id": "terminale_c_chimie_l12_acides_alpha_amines_p03_q5",
          "type": "mcq",
          "prompt": "L'hydrolyse du dipeptide ALAGLY donne :",
          "options": [
            "L'alanine et la glycine de départ",
            "Deux molécules d'alanine",
            "De l'eau et du CO₂",
            "Un tripeptide"
          ],
          "correctAnswerIndex": 0,
          "explanation": "L'hydrolyse coupe la liaison peptidique et restitue les deux acides α-aminés initiaux : l'alanine et la glycine."
        },
        {
          "id": "terminale_c_chimie_l12_acides_alpha_amines_p03_q6",
          "type": "mcq",
          "prompt": "La condensation de l'alanine et de la glycine peut donner deux dipeptides différents car :",
          "options": [
            "La glycine est chirale",
            "Le sens de la condensation peut être inversé (ALA–GLY ou GLY–ALA)",
            "Il se forme deux liaisons peptidiques",
            "L'eau peut être éliminée deux fois"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Selon l'acide aminé dont le –COOH réagit, on obtient ALA–GLY ou GLY–ALA : deux dipeptides isomères, de même formule brute mais d'ordre différent."
        },
        {
          "id": "terminale_c_chimie_l12_acides_alpha_amines_p03_relier",
          "type": "match",
          "prompt": "Liaison peptidique et dipeptides : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "Liaison peptidique",
              "right": "–CO–NH–"
            },
            {
              "left": "Molécule éliminée lors de la condensation",
              "right": "H₂O"
            },
            {
              "left": "Hydrolyse d'un dipeptide",
              "right": "Redonne les deux acides α-aminés"
            },
            {
              "left": "ALAGLY et GLYALA",
              "right": "Deux dipeptides différents"
            }
          ],
          "explanation": "La condensation du –COOH d'un acide α-aminé avec le –NH₂ d'un autre forme la liaison peptidique –CO–NH– et élimine une molécule d'eau. L'hydrolyse coupe cette liaison. L'ordre compte : ALAGLY et GLYALA sont deux dipeptides différents."
        }
      ]
    },
    {
      "id": "terminale_c_chimie_l12_acides_alpha_amines_p04",
      "order": 4,
      "title": "Caractérisation de la liaison peptidique et protéines",
      "summary": "La réaction de Biuret détecte les liaisons peptidiques ; enchaîner les acides aminés mène aux protéines.",
      "conceptExplanation": "La réaction de Biuret permet de caractériser la liaison peptidique dans les molécules ayant au moins deux liaisons peptidiques.\nUn dipeptide possède encore deux groupes (amine et acide) lui permettant de former de nouvelles liaisons peptidiques avec d'autres acides α-aminés : on obtient ainsi un tripeptide, puis un tétrapeptide.\nEn poursuivant la condensation, on obtient des polypeptides, composés de plusieurs acides α-aminés reliés par des liaisons peptidiques.\nQuand le nombre d'acides α-aminés devient encore plus important, on parle de protéines ; les protéines des êtres vivants sont constituées de 22 acides aminés protéinogènes, dont 9 sont essentiels pour l'homme.",
      "keyRule": "Biuret : positif si au moins deux liaisons peptidiques ; chaîne longue d'acides aminés = protéine.",
      "formulas": [],
      "workedExample": {
        "title": "Du dipeptide à la protéine",
        "statement": "Comment passe-t-on d'un dipeptide à une protéine ?",
        "methodSteps": [
          "Le dipeptide garde une fonction amine et une fonction acide libres : il peut se condenser avec deux autres acides aminés.",
          "On obtient un tripeptide, puis un tétrapeptide, puis un polypeptide.",
          "Quand le nombre d'acides α-aminés est encore plus important, on parle de protéine."
        ],
        "conclusion": "Un dipeptide se condense avec un autre acide α-aminé pour donner un tripeptide, puis un tétrapeptide… On obtient des polypeptides, et quand la chaîne devient très longue, on parle de protéine."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "definition",
          "stepTitle": "La réaction de Biuret",
          "stepTheme": "La réaction de Biuret",
          "stepBadge": "La réaction de Biuret",
          "paragraphText": "• Réaction de Biuret : réaction qui permet de caractériser la liaison peptidique dans des molécules.\nCondition : la molécule doit posséder au moins deux liaisons peptidiques.",
          "exercise": {
            "id": "terminale_c_chimie_l12_acides_alpha_amines_p04_q1",
            "type": "mcq",
            "prompt": "La réaction de Biuret permet de caractériser :",
            "options": [
              "La fonction acide carboxylique",
              "La liaison peptidique, dans les molécules ayant au moins deux liaisons peptidiques",
              "La fonction amine libre",
              "Les acides aminés isolés"
            ],
            "correctAnswerIndex": 1,
            "explanation": "La réaction de Biuret caractérise la liaison peptidique, à condition que la molécule en possède au moins deux."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "piege",
          "stepTitle": "Un dipeptide ne suffit pas pour le test de Biuret",
          "stepTheme": "Un dipeptide ne suffit pas pour le test de Biuret",
          "stepBadge": "Un dipeptide ne suffit pas pour le test de Biuret",
          "paragraphText": "Piège : un dipeptide ne contient qu'une seule liaison peptidique.\nIl faut au minimum un tripeptide (deux liaisons) pour que la réaction de Biuret caractérise la liaison peptidique.",
          "exercise": {
            "id": "terminale_c_chimie_l12_acides_alpha_amines_p04_q2",
            "type": "mcq",
            "prompt": "La plus petite molécule pouvant donner un test de Biuret positif est :",
            "options": [
              "Un acide α-aminé",
              "Un dipeptide",
              "Un tripeptide (deux liaisons peptidiques)",
              "Une protéine uniquement"
            ],
            "correctAnswerIndex": 2,
            "explanation": "Le test de Biuret exige au moins deux liaisons peptidiques : un tripeptide en possède exactement deux, un dipeptide une seule."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "propriete",
          "stepTitle": "Tripeptides et polypeptides",
          "stepTheme": "Tripeptides et polypeptides",
          "stepBadge": "Tripeptides et polypeptides",
          "paragraphText": "En continuant la condensation à partir d'un dipeptide, on obtient un tripeptide, puis un tétrapeptide.\nLes polypeptides sont composés de plusieurs acides α-aminés reliés entre eux par des liaisons peptidiques.",
          "exercise": {
            "id": "terminale_c_chimie_l12_acides_alpha_amines_p04_q3",
            "type": "mcq",
            "prompt": "Un polypeptide est :",
            "options": [
              "Un seul acide aminé modifié",
              "Un mélange d'acides aminés sans liaisons",
              "Un dipeptide particulier",
              "Une chaîne de plusieurs acides α-aminés reliés par des liaisons peptidiques"
            ],
            "correctAnswerIndex": 3,
            "explanation": "Un polypeptide est une chaîne de plusieurs acides α-aminés reliés entre eux par des liaisons peptidiques."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "definition",
          "stepTitle": "Des polypeptides aux protéines",
          "stepTheme": "Des polypeptides aux protéines",
          "stepBadge": "Des polypeptides aux protéines",
          "paragraphText": "Quand le nombre d'acides α-aminés enchaînés devient encore plus important, on ne parle plus de polypeptides mais de protéines.\nLes protéines sont donc de très longues chaînes d'acides α-aminés.",
          "exercise": {
            "id": "terminale_c_chimie_l12_acides_alpha_amines_p04_q4",
            "type": "mcq",
            "prompt": "On parle de protéine lorsque :",
            "options": [
              "Le nombre d'acides α-aminés enchaînés devient très important",
              "La molécule contient exactement deux acides aminés",
              "La chaîne contient du soufre",
              "La molécule est un amphion"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Polypeptide et protéine ne diffèrent que par la longueur de la chaîne : on parle de protéine quand les acides aminés enchaînés sont très nombreux."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "propriete",
          "stepTitle": "22 acides aminés protéinogènes",
          "stepTheme": "22 acides aminés protéinogènes",
          "stepBadge": "22 acides aminés protéinogènes",
          "paragraphText": "Toutes les protéines des êtres vivants connus ne sont constituées que de 22 acides aminés différents, dits protéinogènes.\nUn acide aminé engagé dans une chaîne est appelé résidu d'acide aminé, et leur ordre est la séquence peptidique, déterminée par les gènes via le code génétique.",
          "exercise": {
            "id": "terminale_c_chimie_l12_acides_alpha_amines_p04_q5",
            "type": "mcq",
            "prompt": "Les protéines de tous les êtres vivants connus sont constituées de :",
            "options": [
              "22 acides aminés protéinogènes différents",
              "Des centaines d'acides aminés différents",
              "Seulement la glycine et l'alanine",
              "4 acides aminés seulement"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Les protéines du vivant n'utilisent que 22 acides aminés différents, dits protéinogènes ; leur ordre dans la chaîne fait la diversité des protéines."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "propriete",
          "stepTitle": "Les 9 acides aminés essentiels",
          "stepTheme": "Les 9 acides aminés essentiels",
          "stepBadge": "Les 9 acides aminés essentiels",
          "paragraphText": "Neuf des acides aminés protéinogènes sont dits essentiels pour l'homme : l'organisme ne sait pas les fabriquer.",
          "exercise": {
            "id": "terminale_c_chimie_l12_acides_alpha_amines_p04_q6",
            "type": "mcq",
            "prompt": "Un acide aminé est dit essentiel pour l'homme si :",
            "options": [
              "Il contient du soufre",
              "Il ne peut pas être produit par le métabolisme humain et doit venir de l'alimentation",
              "Il est présent dans toutes les protéines",
              "Il possède deux fonctions acides"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Neuf acides aminés protéinogènes sont essentiels pour l'homme : ils doivent être apportés par l'alimentation."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier peptides et protéines",
          "stepTheme": "Retenir : relier peptides et protéines",
          "stepBadge": "Retenir : relier peptides et protéines",
          "paragraphText": "Des chaînes d'acides aminés de plus en plus longues forment les protéines.\nAvant de continuer, vérifie que tu sais relier chaque élément à ce qui lui correspond, de tête.",
          "exercise": {
            "id": "terminale_c_chimie_l12_acides_alpha_amines_p04_relier",
            "type": "match",
            "prompt": "Peptides et protéines : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "Réaction de Biuret",
                "right": "Caractérise la liaison peptidique"
              },
              {
                "left": "Biuret positif",
                "right": "Au moins deux liaisons peptidiques"
              },
              {
                "left": "Acides aminés protéinogènes",
                "right": "22"
              },
              {
                "left": "Acides aminés essentiels pour l'homme",
                "right": "9"
              }
            ],
            "explanation": "La réaction de Biuret caractérise la liaison peptidique, mais il faut au moins deux liaisons (un tripeptide) : un dipeptide ne suffit pas. Les protéines du vivant sont faites de 22 acides aminés protéinogènes, dont 9 sont essentiels pour l'homme."
          }
        }
      ],
      "exercises": [
        {
          "id": "terminale_c_chimie_l12_acides_alpha_amines_p04_q1",
          "type": "mcq",
          "prompt": "La réaction de Biuret permet de caractériser :",
          "options": [
            "La fonction acide carboxylique",
            "La liaison peptidique, dans les molécules ayant au moins deux liaisons peptidiques",
            "La fonction amine libre",
            "Les acides aminés isolés"
          ],
          "correctAnswerIndex": 1,
          "explanation": "La réaction de Biuret caractérise la liaison peptidique, à condition que la molécule en possède au moins deux."
        },
        {
          "id": "terminale_c_chimie_l12_acides_alpha_amines_p04_q2",
          "type": "mcq",
          "prompt": "La plus petite molécule pouvant donner un test de Biuret positif est :",
          "options": [
            "Un acide α-aminé",
            "Un dipeptide",
            "Un tripeptide (deux liaisons peptidiques)",
            "Une protéine uniquement"
          ],
          "correctAnswerIndex": 2,
          "explanation": "Le test de Biuret exige au moins deux liaisons peptidiques : un tripeptide en possède exactement deux, un dipeptide une seule."
        },
        {
          "id": "terminale_c_chimie_l12_acides_alpha_amines_p04_q3",
          "type": "mcq",
          "prompt": "Un polypeptide est :",
          "options": [
            "Un seul acide aminé modifié",
            "Un mélange d'acides aminés sans liaisons",
            "Un dipeptide particulier",
            "Une chaîne de plusieurs acides α-aminés reliés par des liaisons peptidiques"
          ],
          "correctAnswerIndex": 3,
          "explanation": "Un polypeptide est une chaîne de plusieurs acides α-aminés reliés entre eux par des liaisons peptidiques."
        },
        {
          "id": "terminale_c_chimie_l12_acides_alpha_amines_p04_q4",
          "type": "mcq",
          "prompt": "On parle de protéine lorsque :",
          "options": [
            "Le nombre d'acides α-aminés enchaînés devient très important",
            "La molécule contient exactement deux acides aminés",
            "La chaîne contient du soufre",
            "La molécule est un amphion"
          ],
          "correctAnswerIndex": 0,
          "explanation": "Polypeptide et protéine ne diffèrent que par la longueur de la chaîne : on parle de protéine quand les acides aminés enchaînés sont très nombreux."
        },
        {
          "id": "terminale_c_chimie_l12_acides_alpha_amines_p04_q5",
          "type": "mcq",
          "prompt": "Les protéines de tous les êtres vivants connus sont constituées de :",
          "options": [
            "22 acides aminés protéinogènes différents",
            "Des centaines d'acides aminés différents",
            "Seulement la glycine et l'alanine",
            "4 acides aminés seulement"
          ],
          "correctAnswerIndex": 0,
          "explanation": "Les protéines du vivant n'utilisent que 22 acides aminés différents, dits protéinogènes ; leur ordre dans la chaîne fait la diversité des protéines."
        },
        {
          "id": "terminale_c_chimie_l12_acides_alpha_amines_p04_q6",
          "type": "mcq",
          "prompt": "Un acide aminé est dit essentiel pour l'homme si :",
          "options": [
            "Il contient du soufre",
            "Il ne peut pas être produit par le métabolisme humain et doit venir de l'alimentation",
            "Il est présent dans toutes les protéines",
            "Il possède deux fonctions acides"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Neuf acides aminés protéinogènes sont essentiels pour l'homme : ils doivent être apportés par l'alimentation."
        },
        {
          "id": "terminale_c_chimie_l12_acides_alpha_amines_p04_relier",
          "type": "match",
          "prompt": "Peptides et protéines : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "Réaction de Biuret",
              "right": "Caractérise la liaison peptidique"
            },
            {
              "left": "Biuret positif",
              "right": "Au moins deux liaisons peptidiques"
            },
            {
              "left": "Acides aminés protéinogènes",
              "right": "22"
            },
            {
              "left": "Acides aminés essentiels pour l'homme",
              "right": "9"
            }
          ],
          "explanation": "La réaction de Biuret caractérise la liaison peptidique, mais il faut au moins deux liaisons (un tripeptide) : un dipeptide ne suffit pas. Les protéines du vivant sont faites de 22 acides aminés protéinogènes, dont 9 sont essentiels pour l'homme."
        }
      ]
    },
    {
      "id": "terminale_c_chimie_l12_acides_alpha_amines_p05",
      "order": 5,
      "title": "Identifier un acide α-aminé",
      "summary": "Des pourcentages massiques à la formule brute, et de la masse d'un dipeptide au résidu R.",
      "conceptExplanation": "Exemple 1 : l'analyse d'un acide α-aminé A donne %C = 40,45 ; %H = 7,87 ; %N = 15,72, et la molécule possède deux atomes d'oxygène.\nEn écrivant la formule brute CxHyNzO₂ et en utilisant les proportions des pourcentages, on obtient x = 3, y = 7 et z = 1 : A a pour formule brute C₃H₇NO₂.\nSa formule semi-développée est donc CH₃–CH(NH₂)–CO₂H : c'est l'alanine, l'acide 2-aminopropanoïque.\nExemple 2 : un acide B inconnu forme avec la valine un dipeptide de masse molaire 188 g/mol ; le calcul donne un résidu R de masse 15 g/mol, donc R = CH₃ : B est aussi l'alanine.",
      "keyRule": "Pourcentages massiques + nombre d'oxygènes → formule brute → le seul acide α-aminé compatible.",
      "formulas": [
        {
          "name": "Formule brute de l'alanine",
          "formula": "\\mathrm{C_3H_7NO_2}",
          "note": "Déduite des pourcentages massiques %C = 40,45 ; %H = 7,87 ; %N = 15,72, avec deux atomes d'oxygène."
        }
      ],
      "workedExample": {
        "title": "Retrouver R à partir de la masse d'un dipeptide",
        "statement": "Un acide α-aminé B, de formule R–CH(NH₂)–COOH avec R alkyle saturé, forme avec la valine un dipeptide de masse molaire M = 188 g/mol. Détermine R et identifie B.",
        "methodSteps": [
          "La masse du dipeptide permet d'isoler la masse du groupe R : M(R) = 15 g/mol.",
          "Pour un alkyle saturé CnH2n+1, M(R) = 14n + 1 ; on obtient n = 1.",
          "R est le groupe méthyle CH₃–."
        ],
        "conclusion": "M(valine) = 117 g/mol. M(dipeptide) = M(B) + 117 − 18 = 188, donc M(B) = 89 g/mol. Or M(B) = M(R) + 74, d'où M(R) = 15 g/mol : R = CH₃. B est CH₃–CH(NH₂)–COOH, l'acide 2-aminopropanoïque (alanine)."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "methode",
          "stepTitle": "Partir des pourcentages massiques",
          "stepTheme": "Partir des pourcentages massiques",
          "stepBadge": "Partir des pourcentages massiques",
          "paragraphText": "Exemple : un acide α-aminé A contient en masse %C = 40,45 ; %H = 7,87 ; %N = 15,72, et deux atomes d'oxygène.\nLe reste du pourcentage (100 % moins la somme) correspond à l'oxygène.",
          "exercise": {
            "id": "terminale_c_chimie_l12_acides_alpha_amines_p05_q1",
            "type": "mcq",
            "prompt": "Un acide α-aminé A contient en masse %C = 40,45 ; %H = 7,87 ; %N = 15,72, le reste étant de l'oxygène. Le pourcentage massique d'oxygène de A vaut environ :",
            "options": [
              "35,96 %",
              "15,72 %",
              "64,04 %",
              "7,87 %"
            ],
            "correctAnswerIndex": 0,
            "explanation": "100 − (40,45 + 7,87 + 15,72) = 35,96 % : c'est la part des deux atomes d'oxygène."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "methode",
          "stepTitle": "La formule brute de A : C₃H₇NO₂",
          "stepTheme": "La formule brute de A : C₃H₇NO₂",
          "stepBadge": "La formule brute de A : C₃H₇NO₂",
          "paragraphText": "En posant la formule brute CxHyNzO₂ et en égalant les rapports aux pourcentages, on obtient x = 3, y = 7 et z = 1.\nLa formule brute de A est donc C₃H₇NO₂ (M = 89 g/mol).",
          "exercise": {
            "id": "terminale_c_chimie_l12_acides_alpha_amines_p05_q2",
            "type": "mcq",
            "prompt": "Un acide α-aminé A, de formule CxHyNzO₂, contient en masse %C = 40,45 ; %H = 7,87 ; %N = 15,72. Sa formule brute est :",
            "options": [
              "C₂H₅O₂N",
              "C₃H₇NO₂",
              "C₄H₉NO₂",
              "C₃H₇NO₃"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Avec O₂ : M = 32 / 0,3596 ≈ 89 g/mol ; x = 0,4045 × 89 / 12 = 3 ; y = 0,0787 × 89 = 7 ; z = 0,1572 × 89 / 14 = 1. C₂H₅O₂N est la formule de la glycine."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "propriete",
          "stepTitle": "A est l'alanine",
          "stepTheme": "A est l'alanine",
          "stepBadge": "A est l'alanine",
          "paragraphText": "Avec trois carbones, la seule structure d'acide α-aminé est CH₃–CH(NH₂)–CO₂H.\nA est donc l'acide 2-aminopropanoïque, c'est-à-dire l'alanine.",
          "exercise": {
            "id": "terminale_c_chimie_l12_acides_alpha_amines_p05_q3",
            "type": "mcq",
            "prompt": "Le composé A (C₃H₇NO₂) est :",
            "options": [
              "La glycine",
              "La valine",
              "L'alanine (acide 2-aminopropanoïque)",
              "Un dipeptide"
            ],
            "correctAnswerIndex": 2,
            "explanation": "Avec C₃H₇NO₂, le carbone α porte NH₂, COOH et R = CH₃ : CH₃–CH(NH₂)–COOH, l'alanine."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "propriete",
          "stepTitle": "Le partenaire B est la valine",
          "stepTheme": "Le partenaire B est la valine",
          "stepBadge": "Le partenaire B est la valine",
          "paragraphText": "Le composé B de la situation a pour formule C₄H₉–CH(NH₂)–COOH et sa chaîne carbonée possède deux ramifications.\nSa formule semi-développée montre le groupe isopropyle (CH₃)₂CH– : c'est la valine, et le dipeptide D est donc ALA–VAL avec A en position N-terminale.",
          "exercise": {
            "id": "terminale_c_chimie_l12_acides_alpha_amines_p05_q4",
            "type": "mcq",
            "prompt": "Un dipeptide D est formé de l'alanine A (en position N-terminale) et d'un acide α-aminé B de formule C₄H₉–CH(NH₂)–COOH dont la chaîne possède deux ramifications. D est formé des acides aminés :",
            "options": [
              "Glycine et alanine",
              "Alanine et glycine",
              "Valine et glycine",
              "Alanine (N-terminal) et valine"
            ],
            "correctAnswerIndex": 3,
            "explanation": "A est l'alanine, N-terminale d'après l'énoncé (III), et B est la valine à la chaîne ramifiée."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "piege",
          "stepTitle": "Retrouver un acide aminé par la masse du dipeptide",
          "stepTheme": "Retrouver un acide aminé par la masse du dipeptide",
          "stepBadge": "Retrouver un acide aminé par la masse du dipeptide",
          "paragraphText": "Exemple : l'alanine et un acide α-aminé A inconnu donnent deux dipeptides de masse molaire 188 g/mol chacun.\nOn relie la masse du dipeptide au nombre n de carbones du radical de A : 89 + M(A) − 18 = 188 donne M(A) = 117 g/mol, puis n = 3, donc un radical isopropyle.",
          "exercise": {
            "id": "terminale_c_chimie_l12_acides_alpha_amines_p05_q5",
            "type": "mcq",
            "prompt": "L'alanine (89 g/mol) et un acide α-aminé A inconnu, à radical alkyle ramifié, forment un dipeptide de masse molaire 188 g/mol. L'acide A est :",
            "options": [
              "La valine (acide 2-amino-3-méthylbutanoïque)",
              "La glycine",
              "L'alanine",
              "Un acide à chaîne droite de 5 carbones"
            ],
            "correctAnswerIndex": 0,
            "explanation": "M(A) = 188 + 18 − 89 = 117 g/mol, ce qui donne un radical ramifié à 3 carbones (isopropyle) : c'est la valine."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "methode",
          "stepTitle": "La masse d'un alkyle saturé : 14n + 1",
          "stepTheme": "La masse d'un alkyle saturé : 14n + 1",
          "stepBadge": "La masse d'un alkyle saturé : 14n + 1",
          "paragraphText": "Pour un groupe alkyle saturé CnH₂n₊₁, la masse vaut M(R) = 14n + 1 (en g/mol).\nAvec M(R) = 15 g/mol, on trouve n = 1 : R est le groupe méthyle.",
          "exercise": {
            "id": "terminale_c_chimie_l12_acides_alpha_amines_p05_q6",
            "type": "mcq",
            "prompt": "Un groupe alkyle saturé de masse 15 g/mol est :",
            "options": [
              "Le groupe éthyle",
              "Le groupe méthyle CH₃–",
              "Le groupe isopropyle",
              "Un groupe à 2 carbones"
            ],
            "correctAnswerIndex": 1,
            "explanation": "14n + 1 = 15 donne n = 1 : R est le groupe méthyle CH₃–."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier les étapes de l'identification",
          "stepTheme": "Retenir : relier les étapes de l'identification",
          "stepBadge": "Retenir : relier les étapes de l'identification",
          "paragraphText": "Identifier un acide α-aminé se fait à partir de sa composition.\nAvant de continuer, vérifie que tu sais relier chaque élément à ce qui lui correspond, de tête.",
          "exercise": {
            "id": "terminale_c_chimie_l12_acides_alpha_amines_p05_relier",
            "type": "match",
            "prompt": "Identification d'un acide α-aminé : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "Pourcentages massiques et 2 oxygènes",
                "right": "La formule brute"
              },
              {
                "left": "C₃H₇NO₂",
                "right": "L'alanine"
              },
              {
                "left": "Masse d'un alkyle saturé CₙH₂ₙ₊₁",
                "right": "14n + 1"
              },
              {
                "left": "Valine",
                "right": "Acide 2-amino-3-méthylbutanoïque"
              }
            ],
            "explanation": "Les pourcentages massiques, avec deux atomes d'oxygène, donnent la formule brute ; C₃H₇NO₂ ne correspond qu'à un seul acide α-aminé, l'alanine. Un alkyle saturé CₙH₂ₙ₊₁ a une masse de 14n + 1 g/mol. La valine est l'acide 2-amino-3-méthylbutanoïque."
          }
        }
      ],
      "exercises": [
        {
          "id": "terminale_c_chimie_l12_acides_alpha_amines_p05_q1",
          "type": "mcq",
          "prompt": "Un acide α-aminé A contient en masse %C = 40,45 ; %H = 7,87 ; %N = 15,72, le reste étant de l'oxygène. Le pourcentage massique d'oxygène de A vaut environ :",
          "options": [
            "35,96 %",
            "15,72 %",
            "64,04 %",
            "7,87 %"
          ],
          "correctAnswerIndex": 0,
          "explanation": "100 − (40,45 + 7,87 + 15,72) = 35,96 % : c'est la part des deux atomes d'oxygène."
        },
        {
          "id": "terminale_c_chimie_l12_acides_alpha_amines_p05_q2",
          "type": "mcq",
          "prompt": "Un acide α-aminé A, de formule CxHyNzO₂, contient en masse %C = 40,45 ; %H = 7,87 ; %N = 15,72. Sa formule brute est :",
          "options": [
            "C₂H₅O₂N",
            "C₃H₇NO₂",
            "C₄H₉NO₂",
            "C₃H₇NO₃"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Avec O₂ : M = 32 / 0,3596 ≈ 89 g/mol ; x = 0,4045 × 89 / 12 = 3 ; y = 0,0787 × 89 = 7 ; z = 0,1572 × 89 / 14 = 1. C₂H₅O₂N est la formule de la glycine."
        },
        {
          "id": "terminale_c_chimie_l12_acides_alpha_amines_p05_q3",
          "type": "mcq",
          "prompt": "Le composé A (C₃H₇NO₂) est :",
          "options": [
            "La glycine",
            "La valine",
            "L'alanine (acide 2-aminopropanoïque)",
            "Un dipeptide"
          ],
          "correctAnswerIndex": 2,
          "explanation": "Avec C₃H₇NO₂, le carbone α porte NH₂, COOH et R = CH₃ : CH₃–CH(NH₂)–COOH, l'alanine."
        },
        {
          "id": "terminale_c_chimie_l12_acides_alpha_amines_p05_q4",
          "type": "mcq",
          "prompt": "Un dipeptide D est formé de l'alanine A (en position N-terminale) et d'un acide α-aminé B de formule C₄H₉–CH(NH₂)–COOH dont la chaîne possède deux ramifications. D est formé des acides aminés :",
          "options": [
            "Glycine et alanine",
            "Alanine et glycine",
            "Valine et glycine",
            "Alanine (N-terminal) et valine"
          ],
          "correctAnswerIndex": 3,
          "explanation": "A est l'alanine, N-terminale d'après l'énoncé (III), et B est la valine à la chaîne ramifiée."
        },
        {
          "id": "terminale_c_chimie_l12_acides_alpha_amines_p05_q5",
          "type": "mcq",
          "prompt": "L'alanine (89 g/mol) et un acide α-aminé A inconnu, à radical alkyle ramifié, forment un dipeptide de masse molaire 188 g/mol. L'acide A est :",
          "options": [
            "La valine (acide 2-amino-3-méthylbutanoïque)",
            "La glycine",
            "L'alanine",
            "Un acide à chaîne droite de 5 carbones"
          ],
          "correctAnswerIndex": 0,
          "explanation": "M(A) = 188 + 18 − 89 = 117 g/mol, ce qui donne un radical ramifié à 3 carbones (isopropyle) : c'est la valine."
        },
        {
          "id": "terminale_c_chimie_l12_acides_alpha_amines_p05_q6",
          "type": "mcq",
          "prompt": "Un groupe alkyle saturé de masse 15 g/mol est :",
          "options": [
            "Le groupe éthyle",
            "Le groupe méthyle CH₃–",
            "Le groupe isopropyle",
            "Un groupe à 2 carbones"
          ],
          "correctAnswerIndex": 1,
          "explanation": "14n + 1 = 15 donne n = 1 : R est le groupe méthyle CH₃–."
        },
        {
          "id": "terminale_c_chimie_l12_acides_alpha_amines_p05_relier",
          "type": "match",
          "prompt": "Identification d'un acide α-aminé : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "Pourcentages massiques et 2 oxygènes",
              "right": "La formule brute"
            },
            {
              "left": "C₃H₇NO₂",
              "right": "L'alanine"
            },
            {
              "left": "Masse d'un alkyle saturé CₙH₂ₙ₊₁",
              "right": "14n + 1"
            },
            {
              "left": "Valine",
              "right": "Acide 2-amino-3-méthylbutanoïque"
            }
          ],
          "explanation": "Les pourcentages massiques, avec deux atomes d'oxygène, donnent la formule brute ; C₃H₇NO₂ ne correspond qu'à un seul acide α-aminé, l'alanine. Un alkyle saturé CₙH₂ₙ₊₁ a une masse de 14n + 1 g/mol. La valine est l'acide 2-amino-3-méthylbutanoïque."
        }
      ]
    },
    {
      "id": "terminale_c_chimie_l12_acides_alpha_amines_p06",
      "order": 6,
      "title": "La synthèse dirigée d'un dipeptide",
      "summary": "Sans protection, deux dipeptides isomères se forment ; blocages et activations permettent d'en obtenir un seul.",
      "conceptExplanation": "Quand deux acides α-aminés différents réagissent sans précaution, chaque fonction amine peut se condenser avec chaque fonction acide : on obtient deux dipeptides isomères, comme ALAGLY et GLYALA.\nPour synthétiser exclusivement un dipeptide donné, on suit ce principe : bloquer la fonction amine du premier acide et la fonction acide du second, activer la fonction acide du premier et la fonction amine du second, réaliser la condensation, puis débloquer.\nEn résumé : il faut bloquer ou désactiver les groupes qui participent aux réactions non souhaitées, et activer l'un des groupes participant à la réaction voulue.",
      "keyRule": "Synthèse exclusive = bloquer les fonctions qui ne doivent pas réagir + activer celles qui doivent réagir, puis débloquer.",
      "formulas": [],
      "workedExample": {
        "title": "Les deux dipeptides isomères ALAGLY et GLYALA",
        "statement": "Le dipeptide P1 a pour formule NH₂–CH(CH₃)–CO–NH–CH₂–CO₂H. Quels sont les acides aminés A1 et A2 utilisés, et quel est le dipeptide isomère P2 ?",
        "methodSteps": [
          "En coupant la liaison peptidique de P1, on retrouve A1 = alanine (côté N-terminal) et A2 = glycine.",
          "L'isomère P2 correspond au sens inverse : GLY–ALA, glycine en position N-terminale.",
          "Sans blocage, les deux se forment simultanément."
        ],
        "conclusion": "Le résidu CH₃–CH du côté NH₂ vient de l'alanine (A1), le résidu –CH₂– du côté CO₂H vient de la glycine (A2). L'isomère P2 s'obtient dans le sens inverse : NH₂–CH₂–CO–NH–CH(CH₃)–CO₂H (GLYALA)."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "methode",
          "stepTitle": "Retrouver A1 et A2 en coupant la liaison",
          "stepTheme": "Retrouver A1 et A2 en coupant la liaison",
          "stepBadge": "Retrouver A1 et A2 en coupant la liaison",
          "paragraphText": "Méthode : l'hydrolyse fictive du dipeptide P1, NH₂–CH(CH₃)–CO–NH–CH₂–CO₂H, redonne les deux acides de départ.\nOn trouve A1 = CH₃–CH(NH₂)–CO₂H (alanine) et A2 = NH₂–CH₂–CO₂H (glycine).",
          "exercise": {
            "id": "terminale_c_chimie_l12_acides_alpha_amines_p06_q1",
            "type": "mcq",
            "prompt": "Le dipeptide P1 a pour formule NH₂–CH(CH₃)–CO–NH–CH₂–CO₂H. Les acides aminés utilisés sont :",
            "options": [
              "A1 = alanine et A2 = glycine",
              "A1 = glycine et A2 = valine",
              "A1 = valine et A2 = glycine",
              "Deux molécules d'alanine"
            ],
            "correctAnswerIndex": 0,
            "explanation": "En coupant la liaison –CO–NH– : le résidu CH₃–CH correspond à l'alanine, le résidu –CH₂– à la glycine."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "propriete",
          "stepTitle": "Le principe de la synthèse exclusive",
          "stepTheme": "Le principe de la synthèse exclusive",
          "stepBadge": "Le principe de la synthèse exclusive",
          "paragraphText": "Pour obtenir uniquement P1 (alanine A1 en N-terminal, glycine A2 en C-terminal), on procède ainsi : blocage de la fonction amine de A1, blocage de la fonction acide de A2, activation de la fonction acide de A1, activation de la fonction amine de A2, condensation, puis déblocages.\nEn résumé : bloquer les groupes des réactions non souhaitées et activer un groupe de la réaction voulue.",
          "exercise": {
            "id": "terminale_c_chimie_l12_acides_alpha_amines_p06_q2",
            "type": "mcq",
            "prompt": "Pour obtenir un seul dipeptide déterminé, il faut :",
            "options": [
              "Chauffer fortement le mélange",
              "Bloquer ou désactiver les groupes des réactions non souhaitées et activer un groupe de la réaction voulue",
              "Utiliser un seul acide aminé",
              "Ajouter de l'eau en excès"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Sans blocage, toutes les condensations sont possibles et on obtient un mélange. Bloquer les groupes indésirables et activer ceux qui doivent réagir impose un seul dipeptide."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "piege",
          "stepTitle": "Quels groupes bloquer pour P1 ?",
          "stepTheme": "Quels groupes bloquer pour P1 ?",
          "stepBadge": "Quels groupes bloquer pour P1 ?",
          "paragraphText": "Pour P1 (A1 en position N-terminale), on bloque la fonction amine de A1 et la fonction acide de A2.\nAinsi, seul le carboxyle de A1 peut réagir avec l'amine de A2 : le sens du dipeptide est imposé.",
          "exercise": {
            "id": "terminale_c_chimie_l12_acides_alpha_amines_p06_q3",
            "type": "mcq",
            "prompt": "On veut synthétiser uniquement le dipeptide P1 = A1–A2 (alanine A1 en position N-terminale, glycine A2 en C-terminal). Les fonctions à bloquer sont :",
            "options": [
              "L'acide de A1 et l'amine de A2",
              "L'amine de A1 et l'amine de A2",
              "La fonction amine de A1 et la fonction acide de A2",
              "Aucune fonction"
            ],
            "correctAnswerIndex": 2,
            "explanation": "Le –CO₂H de A1 doit réagir avec le –NH₂ de A2 : on bloque donc les deux autres fonctions, l'amine de A1 et l'acide de A2."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "propriete",
          "stepTitle": "Activer les fonctions qui doivent réagir",
          "stepTheme": "Activer les fonctions qui doivent réagir",
          "stepBadge": "Activer les fonctions qui doivent réagir",
          "paragraphText": "En complément des blocages, on active la fonction acide de A1 et la fonction amine de A2, celles qui formeront la liaison peptidique.\nAprès la condensation, on débloque la fonction amine de A1 et la fonction acide de A2 pour obtenir le dipeptide libre.",
          "exercise": {
            "id": "terminale_c_chimie_l12_acides_alpha_amines_p06_q4",
            "type": "mcq",
            "prompt": "Les fonctions activées dans la synthèse de P1 sont :",
            "options": [
              "L'amine de A1 et l'acide de A2",
              "Les deux fonctions de A2",
              "Aucune",
              "La fonction acide de A1 et la fonction amine de A2"
            ],
            "correctAnswerIndex": 3,
            "explanation": "Ce sont exactement les deux fonctions qui doivent se condenser pour former la liaison peptidique de P1 : l'acide de A1 et l'amine de A2."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "propriete",
          "stepTitle": "Le dipeptide isomère P2",
          "stepTheme": "Le dipeptide isomère P2",
          "stepBadge": "Le dipeptide isomère P2",
          "paragraphText": "On cherche la formule du dipeptide P2, isomère de P1 (ALAGLY).\nP2 correspond au sens inverse de condensation : la glycine devient l'acide aminé N-terminal et l'alanine le C-terminal.",
          "exercise": {
            "id": "terminale_c_chimie_l12_acides_alpha_amines_p06_q5",
            "type": "mcq",
            "prompt": "Le dipeptide P2, isomère de P1 (ALAGLY), est :",
            "options": [
              "GLYALA : la glycine en position N-terminale",
              "Un tripeptide",
              "Le même que P1",
              "Un dipeptide de deux glycines"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Inverser le sens de la condensation donne l'isomère GLY–ALA : NH₂–CH₂–CO–NH–CH(CH₃)–CO₂H."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "methode",
          "stepTitle": "Identifier l'acide N-terminal d'un dipeptide",
          "stepTheme": "Identifier l'acide N-terminal d'un dipeptide",
          "stepBadge": "Identifier l'acide N-terminal d'un dipeptide",
          "paragraphText": "Exemple : pour qu'un acide α-aminé A soit N-terminal dans un dipeptide D, on bloque sa fonction amine pendant la synthèse.\nL'acide N-terminal est celui dont la fonction amine reste libre dans le dipeptide (à l'extrémité NH₂).",
          "exercise": {
            "id": "terminale_c_chimie_l12_acides_alpha_amines_p06_q6",
            "type": "mcq",
            "prompt": "L'acide α-aminé N-terminal d'un dipeptide est celui :",
            "options": [
              "Dont la fonction acide reste libre",
              "Dont la fonction amine reste libre (extrémité NH₂)",
              "Qui a la plus grande masse",
              "Qui est toujours la glycine"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Dans ALAGLY, l'alanine N-terminale garde son groupe –NH₂ libre ; son groupe –CO₂H a formé la liaison peptidique."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier les étapes de la synthèse dirigée",
          "stepTheme": "Retenir : relier les étapes de la synthèse dirigée",
          "stepBadge": "Retenir : relier les étapes de la synthèse dirigée",
          "paragraphText": "Pour obtenir un seul dipeptide, il faut diriger la synthèse.\nAvant de continuer, vérifie que tu sais relier chaque étape à son rôle, de tête.",
          "exercise": {
            "id": "terminale_c_chimie_l12_acides_alpha_amines_p06_relier",
            "type": "match",
            "prompt": "Synthèse dirigée du dipeptide ALA-GLY (alanine en N-terminal) : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "Bloquer l'amine de l'alanine",
                "right": "Elle ne réagira pas"
              },
              {
                "left": "Bloquer l'acide de la glycine",
                "right": "Il ne réagira pas"
              },
              {
                "left": "Activer l'acide de l'alanine",
                "right": "Il formera la liaison peptidique"
              },
              {
                "left": "Dernière étape",
                "right": "Débloquer les fonctions protégées"
              }
            ],
            "explanation": "Pour obtenir uniquement ALA-GLY, on bloque les fonctions qui ne doivent pas réagir (amine de l'alanine, acide de la glycine), on active celles qui doivent former la liaison (acide de l'alanine, amine de la glycine), puis on débloque les fonctions protégées."
          }
        }
      ],
      "exercises": [
        {
          "id": "terminale_c_chimie_l12_acides_alpha_amines_p06_q1",
          "type": "mcq",
          "prompt": "Le dipeptide P1 a pour formule NH₂–CH(CH₃)–CO–NH–CH₂–CO₂H. Les acides aminés utilisés sont :",
          "options": [
            "A1 = alanine et A2 = glycine",
            "A1 = glycine et A2 = valine",
            "A1 = valine et A2 = glycine",
            "Deux molécules d'alanine"
          ],
          "correctAnswerIndex": 0,
          "explanation": "En coupant la liaison –CO–NH– : le résidu CH₃–CH correspond à l'alanine, le résidu –CH₂– à la glycine."
        },
        {
          "id": "terminale_c_chimie_l12_acides_alpha_amines_p06_q2",
          "type": "mcq",
          "prompt": "Pour obtenir un seul dipeptide déterminé, il faut :",
          "options": [
            "Chauffer fortement le mélange",
            "Bloquer ou désactiver les groupes des réactions non souhaitées et activer un groupe de la réaction voulue",
            "Utiliser un seul acide aminé",
            "Ajouter de l'eau en excès"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Sans blocage, toutes les condensations sont possibles et on obtient un mélange. Bloquer les groupes indésirables et activer ceux qui doivent réagir impose un seul dipeptide."
        },
        {
          "id": "terminale_c_chimie_l12_acides_alpha_amines_p06_q3",
          "type": "mcq",
          "prompt": "On veut synthétiser uniquement le dipeptide P1 = A1–A2 (alanine A1 en position N-terminale, glycine A2 en C-terminal). Les fonctions à bloquer sont :",
          "options": [
            "L'acide de A1 et l'amine de A2",
            "L'amine de A1 et l'amine de A2",
            "La fonction amine de A1 et la fonction acide de A2",
            "Aucune fonction"
          ],
          "correctAnswerIndex": 2,
          "explanation": "Le –CO₂H de A1 doit réagir avec le –NH₂ de A2 : on bloque donc les deux autres fonctions, l'amine de A1 et l'acide de A2."
        },
        {
          "id": "terminale_c_chimie_l12_acides_alpha_amines_p06_q4",
          "type": "mcq",
          "prompt": "Les fonctions activées dans la synthèse de P1 sont :",
          "options": [
            "L'amine de A1 et l'acide de A2",
            "Les deux fonctions de A2",
            "Aucune",
            "La fonction acide de A1 et la fonction amine de A2"
          ],
          "correctAnswerIndex": 3,
          "explanation": "Ce sont exactement les deux fonctions qui doivent se condenser pour former la liaison peptidique de P1 : l'acide de A1 et l'amine de A2."
        },
        {
          "id": "terminale_c_chimie_l12_acides_alpha_amines_p06_q5",
          "type": "mcq",
          "prompt": "Le dipeptide P2, isomère de P1 (ALAGLY), est :",
          "options": [
            "GLYALA : la glycine en position N-terminale",
            "Un tripeptide",
            "Le même que P1",
            "Un dipeptide de deux glycines"
          ],
          "correctAnswerIndex": 0,
          "explanation": "Inverser le sens de la condensation donne l'isomère GLY–ALA : NH₂–CH₂–CO–NH–CH(CH₃)–CO₂H."
        },
        {
          "id": "terminale_c_chimie_l12_acides_alpha_amines_p06_q6",
          "type": "mcq",
          "prompt": "L'acide α-aminé N-terminal d'un dipeptide est celui :",
          "options": [
            "Dont la fonction acide reste libre",
            "Dont la fonction amine reste libre (extrémité NH₂)",
            "Qui a la plus grande masse",
            "Qui est toujours la glycine"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Dans ALAGLY, l'alanine N-terminale garde son groupe –NH₂ libre ; son groupe –CO₂H a formé la liaison peptidique."
        },
        {
          "id": "terminale_c_chimie_l12_acides_alpha_amines_p06_relier",
          "type": "match",
          "prompt": "Synthèse dirigée du dipeptide ALA-GLY (alanine en N-terminal) : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "Bloquer l'amine de l'alanine",
              "right": "Elle ne réagira pas"
            },
            {
              "left": "Bloquer l'acide de la glycine",
              "right": "Il ne réagira pas"
            },
            {
              "left": "Activer l'acide de l'alanine",
              "right": "Il formera la liaison peptidique"
            },
            {
              "left": "Dernière étape",
              "right": "Débloquer les fonctions protégées"
            }
          ],
          "explanation": "Pour obtenir uniquement ALA-GLY, on bloque les fonctions qui ne doivent pas réagir (amine de l'alanine, acide de la glycine), on active celles qui doivent former la liaison (acide de l'alanine, amine de la glycine), puis on débloque les fonctions protégées."
        }
      ]
    }
  ]
};
