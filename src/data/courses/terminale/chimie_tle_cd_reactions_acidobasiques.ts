import type { CurriculumChapter } from '../../../lib/curriculum/types';

// Leçon reprise de ecole-ci.org — « Leçon 10 : Réactions acido-basiques – Solutions tampons » (format v2 : mini-leçons de 5 à 8 étapes).
// Source : https://lyc.ecole-ci.org/course/view.php?id=1343
export const CHIMIE_TLE_CD_L10_REACTIONS_ACIDOBASIQUES: CurriculumChapter = {
  "id": "terminale_c_chimie_l10_reactions_acidobasiques",
  "subjectId": "physique_chimie",
  "gradeLevel": "terminale_c",
  "alsoForGrades": [
    "terminale_d"
  ],
  "order": 10,
  "title": "Leçon 10 : Réactions acido-basiques – Solutions tampons",
  "summary": "On caractérise les réactions entre acides et bases (fort/fort, faible/fort, fort/faible), on exploite les courbes de dosage pH-métrique avec l'équivalence et la demi-équivalence, puis on définit et prépare les solutions tampons.",
  "contentVersion": 2,
  "source": "https://lyc.ecole-ci.org/course/view.php?id=1343",
  "points": [
    {
      "id": "terminale_c_chimie_l10_reactions_acidobasiques_p01",
      "order": 1,
      "title": "Réaction entre un acide fort et une base forte",
      "summary": "Une réaction exothermique et totale, d'équation H₃O⁺ + OH⁻ → 2 H₂O.",
      "conceptExplanation": "Le mélange d'une solution d'acide chlorhydrique et d'une solution de soude s'échauffe (par exemple, la température passe de 20 °C à 34 °C) : la réaction entre un acide fort et une base forte est exothermique.\nElle est aussi totale : en mélangeant Va = 20 mL d'acide chlorhydrique (Ca = 10⁻² mol/L, pH = 2) et Vb = 10 mL de soude (Cb = 10⁻² mol/L), on obtient un mélange de pH = 2,5, et la quantité d'ions H₃O⁺ ayant réagi est exactement égale à la quantité d'ions OH⁻ ajoutée.\nSon équation-bilan est H₃O⁺ + OH⁻ → 2 H₂O, entre les espèces effectivement présentes.",
      "keyRule": "Acide fort + base forte : réaction totale et exothermique, équation H₃O⁺ + OH⁻ → 2 H₂O.",
      "formulas": [
        {
          "name": "Équation-bilan acide fort + base forte",
          "formula": "\\mathrm{H_3O^+ + OH^- \\rightarrow 2\\,H_2O}",
          "note": "Seule réaction à écrire : Na⁺ et Cl⁻ sont spectateurs."
        }
      ],
      "workedExample": {
        "title": "La preuve du caractère total",
        "statement": "Avant mélange : n(H₃O⁺) = Ca·Va = 2 × 10⁻⁴ mol et n(OH⁻) = Cb·Vb = 10⁻⁴ mol. Après mélange (pH = 2,5), il reste n(H₃O⁺) = 10⁻⁴ mol et n(OH⁻) ≈ 0. Que conclure ?",
        "methodSteps": [
          "Quantité de H₃O⁺ ayant réagi : 2 × 10⁻⁴ − 10⁻⁴ = 10⁻⁴ mol.",
          "C'est exactement la quantité d'ions OH⁻ ajoutée (10⁻⁴ mol).",
          "Les ions hydroxyde ont donc réagi en totalité."
        ],
        "conclusion": "Il a disparu 2 × 10⁻⁴ − 10⁻⁴ = 10⁻⁴ mol de H₃O⁺, exactement la quantité de OH⁻ ajoutée, et il ne reste pratiquement plus de OH⁻ : la réaction entre l'acide chlorhydrique et l'hydroxyde de sodium est totale."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "propriete",
          "stepTitle": "Une réaction exothermique",
          "stepTheme": "Une réaction exothermique",
          "stepBadge": "Une réaction exothermique",
          "paragraphText": "Lors du mélange des solutions de HCl et de NaOH, le thermomètre montre une élévation de température (de 20 °C à 34 °C).\nLa réaction entre un acide fort et une base forte est donc exothermique.",
          "exercise": {
            "id": "terminale_c_chimie_l10_reactions_acidobasiques_p01_q1",
            "type": "mcq",
            "prompt": "La réaction entre un acide fort et une base forte est :",
            "options": [
              "Totale et exothermique",
              "Totale et endothermique",
              "Limitée et exothermique",
              "Limitée et athermique"
            ],
            "correctAnswerIndex": 0,
            "explanation": "La température s'élève (réaction exothermique) et le réactif en défaut disparaît complètement (réaction totale)."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "propriete",
          "stepTitle": "Une réaction totale",
          "stepTheme": "Une réaction totale",
          "stepBadge": "Une réaction totale",
          "paragraphText": "L'étude quantitative du mélange montre que la quantité de matière de H₃O⁺ ayant réagi égale la quantité de matière de OH⁻ ajoutée.\nLa réaction entre un acide fort et une base forte est donc totale.",
          "exercise": {
            "id": "terminale_c_chimie_l10_reactions_acidobasiques_p01_q2",
            "type": "mcq",
            "prompt": "On mélange 20 mL d'acide chlorhydrique (10⁻² mol/L) et 10 mL de soude (10⁻² mol/L) ; le pH final vaut 2,5. La quantité d'ions OH⁻ restant après réaction est :",
            "options": [
              "Égale à celle de H₃O⁺",
              "Pratiquement nulle (≈ 10⁻¹³ mol)",
              "Égale à la quantité initiale",
              "Le double de la quantité de H₃O⁺"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Le mélange est acide (pH 2,5) : [OH⁻] = 10⁻¹⁴ / 10⁻²·⁵ ≈ 3 × 10⁻¹² mol/L dans 30 mL, soit environ 10⁻¹³ mol : les ions hydroxyde ont quasiment tous réagi."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "definition",
          "stepTitle": "L'équation-bilan entre H₃O⁺ et OH⁻",
          "stepTheme": "L'équation-bilan entre H₃O⁺ et OH⁻",
          "stepBadge": "L'équation-bilan entre H₃O⁺ et OH⁻",
          "paragraphText": "En solution, l'acide chlorhydrique est présent sous forme d'ions H₃O⁺ et la soude sous forme d'ions OH⁻ (Na⁺ et Cl⁻ sont spectateurs).\nL'équation-bilan s'écrit donc : H₃O⁺ + OH⁻ → 2 H₂O.",
          "exercise": {
            "id": "terminale_c_chimie_l10_reactions_acidobasiques_p01_q3",
            "type": "mcq",
            "prompt": "L'équation-bilan de la réaction entre l'acide chlorhydrique et la soude s'écrit :",
            "options": [
              "HCl + NaOH → NaCl + H₂O",
              "H⁺ + OH⁻ → H₂O seulement",
              "H₃O⁺ + OH⁻ → 2 H₂O",
              "Na⁺ + Cl⁻ → NaCl"
            ],
            "correctAnswerIndex": 2,
            "explanation": "On écrit la réaction entre les espèces réellement présentes : H₃O⁺ et OH⁻ ; Na⁺ et Cl⁻ sont spectateurs. D'où H₃O⁺ + OH⁻ → 2 H₂O."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "piege",
          "stepTitle": "Les ions spectateurs",
          "stepTheme": "Les ions spectateurs",
          "stepBadge": "Les ions spectateurs",
          "paragraphText": "Piège : faire réagir Na⁺ et Cl⁻ dans l'équation-bilan.\nCes ions sont présents avant et après la réaction sans être modifiés : ce sont des ions spectateurs, ils n'apparaissent pas dans l'équation.",
          "exercise": {
            "id": "terminale_c_chimie_l10_reactions_acidobasiques_p01_q4",
            "type": "mcq",
            "prompt": "Dans la réaction HCl + NaOH en solution, les ions spectateurs sont :",
            "options": [
              "H₃O⁺ et OH⁻",
              "H₃O⁺ et Cl⁻",
              "OH⁻ et Na⁺",
              "Na⁺ et Cl⁻"
            ],
            "correctAnswerIndex": 3,
            "explanation": "Na⁺ et Cl⁻ se retrouvent inchangés dans la composition du mélange à l'équivalence ; seuls H₃O⁺ et OH⁻ réagissent."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "methode",
          "stepTitle": "Le montage du dosage pH-métrique",
          "stepTheme": "Le montage du dosage pH-métrique",
          "stepBadge": "Le montage du dosage pH-métrique",
          "paragraphText": "Pour suivre l'évolution du pH, on verse la solution titrante à la burette graduée dans le bécher contenant la solution à doser.\nLe bécher, muni d'un barreau aimanté sur agitateur magnétique, contient l'électrode du pH-mètre.",
          "exercise": {
            "id": "terminale_c_chimie_l10_reactions_acidobasiques_p01_q5",
            "type": "mcq",
            "prompt": "Dans un dosage pH-métrique, on verse progressivement la solution de soude dans la solution d'acide. La solution versée progressivement se trouve :",
            "options": [
              "Dans la burette graduée",
              "Dans le bécher",
              "Dans le pH-mètre",
              "Dans une fiole jaugée"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Le schéma du dispositif expérimental place la solution de soude dans la burette et la solution d'acide dans le bécher."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "propriete",
          "stepTitle": "Après l'équivalence, une asymptote",
          "stepTheme": "Après l'équivalence, une asymptote",
          "stepBadge": "Après l'équivalence, une asymptote",
          "paragraphText": "Dans la troisième partie de la courbe pH = f(Vb), le pH varie très peu.\nLa courbe tend vers une asymptote horizontale d'équation pH = pKe + log Cb : le pH tend vers celui de la base forte versée.",
          "exercise": {
            "id": "terminale_c_chimie_l10_reactions_acidobasiques_p01_q6",
            "type": "mcq",
            "prompt": "Quand on verse un grand excès de soude, le pH du mélange tend vers :",
            "options": [
              "7",
              "Celui de la solution de soude versée, pH = pKe + log Cb",
              "0",
              "Le pKa de l'acide"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Après l'équivalence, la soude est en excès : le pH tend vers celui de la soude versée, pH = pKe + log Cb (asymptote horizontale)."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier la réaction fort/fort",
          "stepTheme": "Retenir : relier la réaction fort/fort",
          "stepBadge": "Retenir : relier la réaction fort/fort",
          "paragraphText": "La réaction entre un acide fort et une base forte a des caractères bien précis.\nAvant de continuer, vérifie que tu sais relier chaque élément à ce qui lui correspond, de tête.",
          "exercise": {
            "id": "terminale_c_chimie_l10_reactions_acidobasiques_p01_relier",
            "type": "match",
            "prompt": "Réaction acide fort + base forte : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "Équation-bilan",
                "right": "H₃O⁺ + OH⁻ → 2 H₂O"
              },
              {
                "left": "Échange de chaleur",
                "right": "Exothermique"
              },
              {
                "left": "Avancement",
                "right": "Totale"
              },
              {
                "left": "Na⁺ et Cl⁻",
                "right": "Ions spectateurs"
              }
            ],
            "explanation": "La réaction entre un acide fort et une base forte se résume à H₃O⁺ + OH⁻ → 2 H₂O ; elle est totale et exothermique (la température monte). Na⁺ et Cl⁻ ne réagissent pas : ce sont des ions spectateurs, absents de l'équation."
          }
        }
      ],
      "exercises": [
        {
          "id": "terminale_c_chimie_l10_reactions_acidobasiques_p01_q1",
          "type": "mcq",
          "prompt": "La réaction entre un acide fort et une base forte est :",
          "options": [
            "Totale et exothermique",
            "Totale et endothermique",
            "Limitée et exothermique",
            "Limitée et athermique"
          ],
          "correctAnswerIndex": 0,
          "explanation": "La température s'élève (réaction exothermique) et le réactif en défaut disparaît complètement (réaction totale)."
        },
        {
          "id": "terminale_c_chimie_l10_reactions_acidobasiques_p01_q2",
          "type": "mcq",
          "prompt": "On mélange 20 mL d'acide chlorhydrique (10⁻² mol/L) et 10 mL de soude (10⁻² mol/L) ; le pH final vaut 2,5. La quantité d'ions OH⁻ restant après réaction est :",
          "options": [
            "Égale à celle de H₃O⁺",
            "Pratiquement nulle (≈ 10⁻¹³ mol)",
            "Égale à la quantité initiale",
            "Le double de la quantité de H₃O⁺"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Le mélange est acide (pH 2,5) : [OH⁻] = 10⁻¹⁴ / 10⁻²·⁵ ≈ 3 × 10⁻¹² mol/L dans 30 mL, soit environ 10⁻¹³ mol : les ions hydroxyde ont quasiment tous réagi."
        },
        {
          "id": "terminale_c_chimie_l10_reactions_acidobasiques_p01_q3",
          "type": "mcq",
          "prompt": "L'équation-bilan de la réaction entre l'acide chlorhydrique et la soude s'écrit :",
          "options": [
            "HCl + NaOH → NaCl + H₂O",
            "H⁺ + OH⁻ → H₂O seulement",
            "H₃O⁺ + OH⁻ → 2 H₂O",
            "Na⁺ + Cl⁻ → NaCl"
          ],
          "correctAnswerIndex": 2,
          "explanation": "On écrit la réaction entre les espèces réellement présentes : H₃O⁺ et OH⁻ ; Na⁺ et Cl⁻ sont spectateurs. D'où H₃O⁺ + OH⁻ → 2 H₂O."
        },
        {
          "id": "terminale_c_chimie_l10_reactions_acidobasiques_p01_q4",
          "type": "mcq",
          "prompt": "Dans la réaction HCl + NaOH en solution, les ions spectateurs sont :",
          "options": [
            "H₃O⁺ et OH⁻",
            "H₃O⁺ et Cl⁻",
            "OH⁻ et Na⁺",
            "Na⁺ et Cl⁻"
          ],
          "correctAnswerIndex": 3,
          "explanation": "Na⁺ et Cl⁻ se retrouvent inchangés dans la composition du mélange à l'équivalence ; seuls H₃O⁺ et OH⁻ réagissent."
        },
        {
          "id": "terminale_c_chimie_l10_reactions_acidobasiques_p01_q5",
          "type": "mcq",
          "prompt": "Dans un dosage pH-métrique, on verse progressivement la solution de soude dans la solution d'acide. La solution versée progressivement se trouve :",
          "options": [
            "Dans la burette graduée",
            "Dans le bécher",
            "Dans le pH-mètre",
            "Dans une fiole jaugée"
          ],
          "correctAnswerIndex": 0,
          "explanation": "Le schéma du dispositif expérimental place la solution de soude dans la burette et la solution d'acide dans le bécher."
        },
        {
          "id": "terminale_c_chimie_l10_reactions_acidobasiques_p01_q6",
          "type": "mcq",
          "prompt": "Quand on verse un grand excès de soude, le pH du mélange tend vers :",
          "options": [
            "7",
            "Celui de la solution de soude versée, pH = pKe + log Cb",
            "0",
            "Le pKa de l'acide"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Après l'équivalence, la soude est en excès : le pH tend vers celui de la soude versée, pH = pKe + log Cb (asymptote horizontale)."
        },
        {
          "id": "terminale_c_chimie_l10_reactions_acidobasiques_p01_relier",
          "type": "match",
          "prompt": "Réaction acide fort + base forte : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "Équation-bilan",
              "right": "H₃O⁺ + OH⁻ → 2 H₂O"
            },
            {
              "left": "Échange de chaleur",
              "right": "Exothermique"
            },
            {
              "left": "Avancement",
              "right": "Totale"
            },
            {
              "left": "Na⁺ et Cl⁻",
              "right": "Ions spectateurs"
            }
          ],
          "explanation": "La réaction entre un acide fort et une base forte se résume à H₃O⁺ + OH⁻ → 2 H₂O ; elle est totale et exothermique (la température monte). Na⁺ et Cl⁻ ne réagissent pas : ce sont des ions spectateurs, absents de l'équation."
        }
      ]
    },
    {
      "id": "terminale_c_chimie_l10_reactions_acidobasiques_p02",
      "order": 2,
      "title": "L'équivalence acido-basique (acide fort – base forte)",
      "summary": "Ca·Va = Cb·VbE, point d'inflexion déterminé par les tangentes parallèles, et pH = 7 à l'équivalence.",
      "conceptExplanation": "L'équivalence acido-basique est l'état du mélange des réactifs dans les proportions stœchiométriques indiquées par l'équation-bilan.\nÀ l'équivalence, la quantité de matière d'acide introduite égale la quantité de matière de base ajoutée : Ca·Va = Cb·VbE.\nLa courbe pH = f(Vb) est croissante, comporte trois parties et présente un point d'inflexion E, le point d'équivalence, déterminé graphiquement par la méthode des tangentes parallèles ; par exemple, le saut de pH a lieu entre 19 et 21 mL.\nExemple : pour 20 mL d'acide chlorhydrique à 10⁻² mol/L dosés par la soude à 10⁻² mol/L, E a pour coordonnées VbE = 20 mL et pHE = 7 : à l'équivalence, on obtient une solution neutre de chlorure de sodium ([Na⁺] = [Cl⁻] = 5 × 10⁻³ mol/L).",
      "keyRule": "Équivalence : n(acide) = n(base), soit Ca·Va = Cb·VbE ; pour fort/fort, pHE = 7 à 25 °C.",
      "formulas": [
        {
          "name": "Relation d'équivalence",
          "formula": "C_a \\times V_a = C_b \\times V_{bE}",
          "note": "VbE est le volume de base versé à l'équivalence."
        },
        {
          "name": "Concentration du sel à l'équivalence",
          "formula": "C = \\frac{C_a V_a}{V_a + V_{bE}}",
          "note": "Pour la solution de chlorure de sodium obtenue à l'équivalence."
        }
      ],
      "workedExample": {
        "title": "Retrouver la concentration d'une soude",
        "statement": "On verse de l'acide chlorhydrique (Ca = 10⁻² mol/L) dans Vb = 50 mL de soude de concentration inconnue. Le point d'équivalence, obtenu par les tangentes parallèles, est VaE = 16,6 mL avec pHE = 7. Détermine Cb.",
        "methodSteps": [
          "À l'équivalence : Ca·VaE = Cb·Vb.",
          "Cb = Ca × VaE/Vb, avec les valeurs de l'énoncé.",
          "On obtient Cb = 3,32 × 10⁻³ mol/L."
        ],
        "conclusion": "À l'équivalence, Ca·VaE = Cb·Vb, donc Cb = Ca·VaE/Vb = 10⁻² × 16,6 / 50 ≈ 3,3 × 10⁻³ mol/L."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "definition",
          "stepTitle": "Définition de l'équivalence",
          "stepTheme": "Définition de l'équivalence",
          "stepBadge": "Définition de l'équivalence",
          "paragraphText": "• Équivalence acido-basique : état du mélange des réactifs dans les proportions stœchiométriques indiquées par l'équation-bilan de la réaction.\nNi acide ni base n'est alors en excès.",
          "exercise": {
            "id": "terminale_c_chimie_l10_reactions_acidobasiques_p02_q1",
            "type": "mcq",
            "prompt": "L'équivalence acido-basique est atteinte lorsque les réactifs sont mélangés :",
            "options": [
              "En volumes égaux",
              "Dans les proportions stœchiométriques de l'équation-bilan",
              "Avec la base en large excès",
              "À pH = 7 dans tous les cas"
            ],
            "correctAnswerIndex": 1,
            "explanation": "À l'équivalence, les réactifs sont dans les proportions stœchiométriques de l'équation-bilan : aucun n'est en excès."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "propriete",
          "stepTitle": "La relation Ca·Va = Cb·VbE",
          "stepTheme": "La relation Ca·Va = Cb·VbE",
          "stepBadge": "La relation Ca·Va = Cb·VbE",
          "paragraphText": "À l'équivalence, n(H₃O⁺) introduite égale n(OH⁻) ajoutée.\nComme n = C × V pour chaque solution, on obtient la relation d'équivalence Ca·Va = Cb·VbE.",
          "exercise": {
            "id": "terminale_c_chimie_l10_reactions_acidobasiques_p02_q2",
            "type": "mcq",
            "prompt": "À l'équivalence d'un dosage acide fort/base forte, on a la relation :",
            "options": [
              "Ca·Va = Cb·VbE",
              "Ca + Va = Cb + VbE",
              "Ca/Va = Cb/VbE",
              "Ca·VbE = Cb·Va dans tous les cas"
            ],
            "correctAnswerIndex": 0,
            "explanation": "À l'équivalence, n(acide) = n(base), et n = C × V : Ca·Va = Cb·VbE."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "methode",
          "stepTitle": "La méthode des tangentes parallèles",
          "stepTheme": "La méthode des tangentes parallèles",
          "stepBadge": "La méthode des tangentes parallèles",
          "paragraphText": "Le point d'équivalence E est le point d'inflexion de la courbe de dosage.\nOn le détermine graphiquement à l'aide de la méthode des tangentes parallèles.",
          "exercise": {
            "id": "terminale_c_chimie_l10_reactions_acidobasiques_p02_q3",
            "type": "mcq",
            "prompt": "Le point d'équivalence sur la courbe pH = f(Vb) se détermine par :",
            "options": [
              "La méthode des tangentes parallèles",
              "La lecture du pH initial",
              "Le calcul du pKa",
              "La zone de virage d'un indicateur uniquement"
            ],
            "correctAnswerIndex": 0,
            "explanation": "E est le point d'inflexion de la courbe : on le trouve par la méthode des tangentes parallèles (ou par le maximum de la dérivée dpH/dV)."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "propriete",
          "stepTitle": "Le saut de pH",
          "stepTheme": "Le saut de pH",
          "stepBadge": "Le saut de pH",
          "paragraphText": "Dans la deuxième partie de la courbe (19 mL ≤ Vb ≤ 21 mL), on observe un « saut de pH ».\nLa courbe y change de concavité et présente son point d'inflexion E.",
          "exercise": {
            "id": "terminale_c_chimie_l10_reactions_acidobasiques_p02_q4",
            "type": "mcq",
            "prompt": "Le saut de pH de la courbe fort/fort se produit :",
            "options": [
              "Au tout début du dosage",
              "Au voisinage du point d'équivalence",
              "Après un large excès de base",
              "Il n'existe pas pour ce dosage"
            ],
            "correctAnswerIndex": 1,
            "explanation": "L'analyse de la courbe place le saut entre 19 et 21 mL, autour de E (VbE = 20 mL)."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "propriete",
          "stepTitle": "pH = 7 à l'équivalence fort/fort",
          "stepTheme": "pH = 7 à l'équivalence fort/fort",
          "stepBadge": "pH = 7 à l'équivalence fort/fort",
          "paragraphText": "À l'équivalence, [H₃O⁺] = [OH⁻] = √Ke = 10⁻⁷ mol/L, donc pHE = 7 à 25 °C.\nOn obtient une solution neutre de chlorure de sodium : le pH à l'équivalence d'un dosage fort/fort est neutre.",
          "exercise": {
            "id": "terminale_c_chimie_l10_reactions_acidobasiques_p02_q5",
            "type": "mcq",
            "prompt": "À l'équivalence du dosage d'un acide fort par une base forte (25 °C), le mélange est :",
            "options": [
              "Acide",
              "Basique",
              "Neutre, de pH 7",
              "Une solution tampon"
            ],
            "correctAnswerIndex": 2,
            "explanation": "Le sel formé (NaCl) est neutre et [H₃O⁺] = [OH⁻] : pHE = 7 à 25 °C."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "piege",
          "stepTitle": "La composition à l'équivalence",
          "stepTheme": "La composition à l'équivalence",
          "stepBadge": "La composition à l'équivalence",
          "paragraphText": "À l'équivalence de l'exemple, les ions présents sont Na⁺, Cl⁻, H₃O⁺ et OH⁻, avec [Na⁺] = [Cl⁻] = 5 × 10⁻³ mol/L.\nLes concentrations de H₃O⁺ et OH⁻ sont, elles, de 10⁻⁷ mol/L seulement.",
          "exercise": {
            "id": "terminale_c_chimie_l10_reactions_acidobasiques_p02_q6",
            "type": "mcq",
            "prompt": "On dose 20 mL d'acide chlorhydrique (10⁻² mol/L) par la soude à 10⁻² mol/L ; l'équivalence est atteinte pour VbE = 20 mL. À l'équivalence, [Na⁺] et [Cl⁻] valent :",
            "options": [
              "10⁻⁷ mol/L",
              "10⁻² mol/L",
              "0 mol/L",
              "5 × 10⁻³ mol/L"
            ],
            "correctAnswerIndex": 3,
            "explanation": "[Cl⁻] = Ca·Va/(Va + VbE) = 10⁻² × 20 / 40 = 5 × 10⁻³ mol/L, et [Na⁺] a la même valeur."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier les idées de l'équivalence",
          "stepTheme": "Retenir : relier les idées de l'équivalence",
          "stepBadge": "Retenir : relier les idées de l'équivalence",
          "paragraphText": "L'équivalence est le point clé de toute courbe de dosage.\nAvant de continuer, vérifie que tu sais relier chaque élément à ce qui lui correspond, de tête.",
          "exercise": {
            "id": "terminale_c_chimie_l10_reactions_acidobasiques_p02_relier",
            "type": "match",
            "prompt": "Équivalence d'un dosage acide fort / base forte : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "Équivalence",
                "right": "Réactifs en proportions stœchiométriques"
              },
              {
                "left": "Relation d'équivalence",
                "right": "Ca·Va = Cb·VbE"
              },
              {
                "left": "Saut de pH",
                "right": "Variation brusque autour de l'équivalence"
              },
              {
                "left": "pH à l'équivalence fort/fort",
                "right": "7 à 25 °C"
              }
            ],
            "explanation": "À l'équivalence, les réactifs ont été mélangés dans les proportions de l'équation : n(H₃O⁺) = n(OH⁻), soit Ca·Va = Cb·VbE. Autour de ce point, le pH varie brusquement (saut de pH) ; pour un dosage fort/fort, pHE = 7 à 25 °C."
          }
        }
      ],
      "exercises": [
        {
          "id": "terminale_c_chimie_l10_reactions_acidobasiques_p02_q1",
          "type": "mcq",
          "prompt": "L'équivalence acido-basique est atteinte lorsque les réactifs sont mélangés :",
          "options": [
            "En volumes égaux",
            "Dans les proportions stœchiométriques de l'équation-bilan",
            "Avec la base en large excès",
            "À pH = 7 dans tous les cas"
          ],
          "correctAnswerIndex": 1,
          "explanation": "À l'équivalence, les réactifs sont dans les proportions stœchiométriques de l'équation-bilan : aucun n'est en excès."
        },
        {
          "id": "terminale_c_chimie_l10_reactions_acidobasiques_p02_q2",
          "type": "mcq",
          "prompt": "À l'équivalence d'un dosage acide fort/base forte, on a la relation :",
          "options": [
            "Ca·Va = Cb·VbE",
            "Ca + Va = Cb + VbE",
            "Ca/Va = Cb/VbE",
            "Ca·VbE = Cb·Va dans tous les cas"
          ],
          "correctAnswerIndex": 0,
          "explanation": "À l'équivalence, n(acide) = n(base), et n = C × V : Ca·Va = Cb·VbE."
        },
        {
          "id": "terminale_c_chimie_l10_reactions_acidobasiques_p02_q3",
          "type": "mcq",
          "prompt": "Le point d'équivalence sur la courbe pH = f(Vb) se détermine par :",
          "options": [
            "La méthode des tangentes parallèles",
            "La lecture du pH initial",
            "Le calcul du pKa",
            "La zone de virage d'un indicateur uniquement"
          ],
          "correctAnswerIndex": 0,
          "explanation": "E est le point d'inflexion de la courbe : on le trouve par la méthode des tangentes parallèles (ou par le maximum de la dérivée dpH/dV)."
        },
        {
          "id": "terminale_c_chimie_l10_reactions_acidobasiques_p02_q4",
          "type": "mcq",
          "prompt": "Le saut de pH de la courbe fort/fort se produit :",
          "options": [
            "Au tout début du dosage",
            "Au voisinage du point d'équivalence",
            "Après un large excès de base",
            "Il n'existe pas pour ce dosage"
          ],
          "correctAnswerIndex": 1,
          "explanation": "L'analyse de la courbe place le saut entre 19 et 21 mL, autour de E (VbE = 20 mL)."
        },
        {
          "id": "terminale_c_chimie_l10_reactions_acidobasiques_p02_q5",
          "type": "mcq",
          "prompt": "À l'équivalence du dosage d'un acide fort par une base forte (25 °C), le mélange est :",
          "options": [
            "Acide",
            "Basique",
            "Neutre, de pH 7",
            "Une solution tampon"
          ],
          "correctAnswerIndex": 2,
          "explanation": "Le sel formé (NaCl) est neutre et [H₃O⁺] = [OH⁻] : pHE = 7 à 25 °C."
        },
        {
          "id": "terminale_c_chimie_l10_reactions_acidobasiques_p02_q6",
          "type": "mcq",
          "prompt": "On dose 20 mL d'acide chlorhydrique (10⁻² mol/L) par la soude à 10⁻² mol/L ; l'équivalence est atteinte pour VbE = 20 mL. À l'équivalence, [Na⁺] et [Cl⁻] valent :",
          "options": [
            "10⁻⁷ mol/L",
            "10⁻² mol/L",
            "0 mol/L",
            "5 × 10⁻³ mol/L"
          ],
          "correctAnswerIndex": 3,
          "explanation": "[Cl⁻] = Ca·Va/(Va + VbE) = 10⁻² × 20 / 40 = 5 × 10⁻³ mol/L, et [Na⁺] a la même valeur."
        },
        {
          "id": "terminale_c_chimie_l10_reactions_acidobasiques_p02_relier",
          "type": "match",
          "prompt": "Équivalence d'un dosage acide fort / base forte : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "Équivalence",
              "right": "Réactifs en proportions stœchiométriques"
            },
            {
              "left": "Relation d'équivalence",
              "right": "Ca·Va = Cb·VbE"
            },
            {
              "left": "Saut de pH",
              "right": "Variation brusque autour de l'équivalence"
            },
            {
              "left": "pH à l'équivalence fort/fort",
              "right": "7 à 25 °C"
            }
          ],
          "explanation": "À l'équivalence, les réactifs ont été mélangés dans les proportions de l'équation : n(H₃O⁺) = n(OH⁻), soit Ca·Va = Cb·VbE. Autour de ce point, le pH varie brusquement (saut de pH) ; pour un dosage fort/fort, pHE = 7 à 25 °C."
        }
      ]
    },
    {
      "id": "terminale_c_chimie_l10_reactions_acidobasiques_p03",
      "order": 3,
      "title": "Réaction entre un acide faible et une base forte",
      "summary": "Réaction totale et exothermique entre l'acide faible et les ions OH⁻ ; à l'équivalence, la solution est basique.",
      "conceptExplanation": "La réaction entre un acide faible et une base forte est exothermique et totale, comme le montre l'étude du mélange d'acide éthanoïque et de soude de pH = 4,2 : les ions OH⁻ introduits ont quasiment tous réagi, et la quantité d'acide disparue égale celle des ions OH⁻.\nLa réaction se déroule donc entre l'acide faible et l'ion hydroxyde : AH + OH⁻ → A⁻ + H₂O, ou BH⁺ + OH⁻ → B + H₂O pour un acide de type BH⁺.\nLa courbe de dosage de l'acide éthanoïque par la soude est croissante, comporte quatre parties et deux points d'inflexion : F (demi-équivalence) et E (équivalence).\nÀ l'équivalence (VbE = 22,2 mL dans l'exemple), pHE = 8,7 : la solution est basique, car les espèces majoritaires sont CH₃COO⁻ et Na⁺, c'est-à-dire une solution d'éthanoate de sodium.",
      "keyRule": "Acide faible + base forte : réaction totale sur OH⁻ ; pH à l'équivalence > 7 car il reste la base conjuguée.",
      "formulas": [
        {
          "name": "Équation acide faible + base forte",
          "formula": "\\mathrm{AH + OH^- \\rightarrow A^- + H_2O}",
          "note": "Pour un acide de type BH⁺ : BH⁺ + OH⁻ → B + H₂O."
        },
        {
          "name": "Relation d'équivalence (acide faible dosé)",
          "formula": "C_a \\times V_a = C_b \\times V_{bE}",
          "note": "Même relation que pour un acide fort."
        }
      ],
      "workedExample": {
        "title": "Le mélange de pH = 4,2 : les ions de l'eau",
        "statement": "On verse 1 mL de soude concentrée sur 20 mL d'acide éthanoïque (Ca = 10⁻² mol/L) ; le pH du mélange vaut 4,2. Détermine [H₃O⁺] et [OH⁻] dans le mélange.",
        "methodSteps": [
          "[H₃O⁺] = 10^(−pH) = 10^(−4,2) ≈ 6,3 × 10⁻⁵ mol/L.",
          "[OH⁻] = Ke/[H₃O⁺] ≈ 1,6 × 10⁻¹⁰ mol/L.",
          "La valeur infime de [OH⁻] montre que les ions hydroxyde versés ont quasiment tous réagi."
        ],
        "conclusion": "[H₃O⁺] = 10⁻⁴·² ≈ 6,3 × 10⁻⁵ mol/L et [OH⁻] = Ke/[H₃O⁺] ≈ 1,6 × 10⁻¹⁰ mol/L. Les ions OH⁻ introduits ont quasiment tous disparu : la réaction entre l'acide éthanoïque et la soude est totale."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "propriete",
          "stepTitle": "Totale et exothermique, comme fort/fort",
          "stepTheme": "Totale et exothermique, comme fort/fort",
          "stepBadge": "Totale et exothermique, comme fort/fort",
          "paragraphText": "Le mélange d'acide éthanoïque et de soude s'accompagne d'une élévation de température.\nOn conclut que la réaction entre un acide faible et une base forte est exothermique et totale.",
          "exercise": {
            "id": "terminale_c_chimie_l10_reactions_acidobasiques_p03_q1",
            "type": "mcq",
            "prompt": "La réaction entre un acide faible et une base forte est :",
            "options": [
              "Limitée et exothermique",
              "Totale et exothermique",
              "Totale et endothermique",
              "Limitée et athermique"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Les ions OH⁻ introduits réagissent en totalité avec l'acide faible, avec dégagement de chaleur : la réaction est totale et exothermique."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "propriete",
          "stepTitle": "La réaction a lieu avec OH⁻, pas avec NaOH",
          "stepTheme": "La réaction a lieu avec OH⁻, pas avec NaOH",
          "stepBadge": "La réaction a lieu avec OH⁻, pas avec NaOH",
          "paragraphText": "La quantité de CH₃COOH disparue égale celle des OH⁻ introduits et disparus.\nLa réaction se déroule donc entre l'acide éthanoïque et l'ion hydroxyde : CH₃COOH + OH⁻ → CH₃COO⁻ + H₂O.",
          "exercise": {
            "id": "terminale_c_chimie_l10_reactions_acidobasiques_p03_q2",
            "type": "mcq",
            "prompt": "L'équation-bilan de la réaction entre l'acide éthanoïque et la soude est :",
            "options": [
              "CH₃COOH + OH⁻ → CH₃COO⁻ + H₂O",
              "CH₃COOH + Na⁺ → CH₃COONa + H⁺",
              "CH₃COOH + H₂O → CH₃COO⁻ + H₃O⁺",
              "CH₃COOH + OH⁻ ⇌ CH₃COO⁻ + H₂O (équilibre)"
            ],
            "correctAnswerIndex": 0,
            "explanation": "La réaction avec une base forte est totale : on écrit une flèche simple, entre l'acide et l'ion OH⁻ (Na⁺ est spectateur)."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "propriete",
          "stepTitle": "Le cas d'un acide de type BH⁺",
          "stepTheme": "Le cas d'un acide de type BH⁺",
          "stepBadge": "Le cas d'un acide de type BH⁺",
          "paragraphText": "Pour un acide faible de type BH⁺ (comme NH₄⁺), l'équation avec une base forte s'écrit : BH⁺ + OH⁻ → B + H₂O.\nLe produit est la base conjuguée B, neutre, et non un anion.",
          "exercise": {
            "id": "terminale_c_chimie_l10_reactions_acidobasiques_p03_q3",
            "type": "mcq",
            "prompt": "L'équation de la réaction d'un acide faible de type BH⁺ avec une base forte est :",
            "options": [
              "BH⁺ + OH⁻ → B⁻ + H₂O",
              "BH⁺ + OH⁻ ⇌ BHOH + H⁺",
              "BH⁺ + OH⁻ → B + H₂O",
              "BH⁺ + H₂O → B + H₃O⁺"
            ],
            "correctAnswerIndex": 2,
            "explanation": "La base forte arrache le proton de BH⁺ : BH⁺ + OH⁻ → B + H₂O, et le produit B est neutre."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "propriete",
          "stepTitle": "Une courbe à quatre parties et deux points d'inflexion",
          "stepTheme": "Une courbe à quatre parties et deux points d'inflexion",
          "stepBadge": "Une courbe à quatre parties et deux points d'inflexion",
          "paragraphText": "L'exploitation de la courbe de dosage de l'acide éthanoïque annonce quatre parties et deux points d'inflexion, E et F.\nF est le point de demi-équivalence et E le point d'équivalence, où se produit le saut de pH (entre 21 et 23 mL).",
          "exercise": {
            "id": "terminale_c_chimie_l10_reactions_acidobasiques_p03_q4",
            "type": "mcq",
            "prompt": "La courbe de dosage d'un acide faible par une base forte présente :",
            "options": [
              "Trois parties et un point d'inflexion",
              "Deux parties et aucun point d'inflexion",
              "Un saut de pH au tout début",
              "Quatre parties et deux points d'inflexion (E et F)"
            ],
            "correctAnswerIndex": 3,
            "explanation": "La courbe d'un dosage d'acide faible par une base forte a quatre parties et deux points d'inflexion : F (demi-équivalence) et E (équivalence)."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "propriete",
          "stepTitle": "À l'équivalence : pHE = 8,7, solution basique",
          "stepTheme": "À l'équivalence : pHE = 8,7, solution basique",
          "stepBadge": "À l'équivalence : pHE = 8,7, solution basique",
          "paragraphText": "Exemple : par la méthode des tangentes parallèles, on obtient E (VbE = 22,2 mL ; pHE = 8,7) pour le dosage de l'acide éthanoïque par la soude.\nÀ l'équivalence, le pH vaut 8,7 : la solution est donc basique.",
          "exercise": {
            "id": "terminale_c_chimie_l10_reactions_acidobasiques_p03_q5",
            "type": "mcq",
            "prompt": "À l'équivalence du dosage de l'acide éthanoïque par la soude, le pH vaut 8,7 car :",
            "options": [
              "Il reste de la soude en excès",
              "Les espèces majoritaires sont CH₃COO⁻ et Na⁺ : une solution d'éthanoate de sodium, basique",
              "Le pH à l'équivalence vaut toujours 8,7",
              "L'acide n'a pas réagi"
            ],
            "correctAnswerIndex": 1,
            "explanation": "À l'équivalence, tout l'acide est converti en sa base conjuguée CH₃COO⁻, qui rend la solution basique."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "piege",
          "stepTitle": "Le pH à l'équivalence dépend des couples",
          "stepTheme": "Le pH à l'équivalence dépend des couples",
          "stepBadge": "Le pH à l'équivalence dépend des couples",
          "paragraphText": "Récapitulatif : fort/fort → pH neutre (7) ; acide fort sur base faible → pH acide (< 7).\nEt pour un acide faible sur une base forte → pH basique (> 7), comme le 8,7 de l'acide éthanoïque.",
          "exercise": {
            "id": "terminale_c_chimie_l10_reactions_acidobasiques_p03_q6",
            "type": "mcq",
            "prompt": "Lorsqu'on fait réagir un acide fort sur une base faible, le pH à l'équivalence est :",
            "options": [
              "Acide (inférieur à 7 à 25 °C)",
              "Neutre (égal à 7)",
              "Basique (supérieur à 7)",
              "Toujours égal au pKa"
            ],
            "correctAnswerIndex": 0,
            "explanation": "À l'équivalence, il reste l'acide conjugué de la base faible (par exemple NH₄⁺), d'où un mélange acide."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier la réaction faible/forte",
          "stepTheme": "Retenir : relier la réaction faible/forte",
          "stepBadge": "Retenir : relier la réaction faible/forte",
          "paragraphText": "Doser un acide faible par une base forte donne une courbe différente.\nAvant de continuer, vérifie que tu sais relier chaque élément à ce qui lui correspond, de tête.",
          "exercise": {
            "id": "terminale_c_chimie_l10_reactions_acidobasiques_p03_relier",
            "type": "match",
            "prompt": "Réaction acide faible + base forte : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "Équation",
                "right": "AH + OH⁻ → A⁻ + H₂O"
              },
              {
                "left": "pH à l'équivalence",
                "right": "Supérieur à 7"
              },
              {
                "left": "Raison du pH basique",
                "right": "Il reste la base conjuguée A⁻"
              },
              {
                "left": "Points d'inflexion de la courbe",
                "right": "Deux : E et F"
              }
            ],
            "explanation": "La réaction AH + OH⁻ → A⁻ + H₂O est totale et exothermique. À l'équivalence, il reste la base conjuguée A⁻ : le pH est supérieur à 7 (8,7 pour l'acide éthanoïque). La courbe a quatre parties et deux points d'inflexion, E (équivalence) et F (demi-équivalence)."
          }
        }
      ],
      "exercises": [
        {
          "id": "terminale_c_chimie_l10_reactions_acidobasiques_p03_q1",
          "type": "mcq",
          "prompt": "La réaction entre un acide faible et une base forte est :",
          "options": [
            "Limitée et exothermique",
            "Totale et exothermique",
            "Totale et endothermique",
            "Limitée et athermique"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Les ions OH⁻ introduits réagissent en totalité avec l'acide faible, avec dégagement de chaleur : la réaction est totale et exothermique."
        },
        {
          "id": "terminale_c_chimie_l10_reactions_acidobasiques_p03_q2",
          "type": "mcq",
          "prompt": "L'équation-bilan de la réaction entre l'acide éthanoïque et la soude est :",
          "options": [
            "CH₃COOH + OH⁻ → CH₃COO⁻ + H₂O",
            "CH₃COOH + Na⁺ → CH₃COONa + H⁺",
            "CH₃COOH + H₂O → CH₃COO⁻ + H₃O⁺",
            "CH₃COOH + OH⁻ ⇌ CH₃COO⁻ + H₂O (équilibre)"
          ],
          "correctAnswerIndex": 0,
          "explanation": "La réaction avec une base forte est totale : on écrit une flèche simple, entre l'acide et l'ion OH⁻ (Na⁺ est spectateur)."
        },
        {
          "id": "terminale_c_chimie_l10_reactions_acidobasiques_p03_q3",
          "type": "mcq",
          "prompt": "L'équation de la réaction d'un acide faible de type BH⁺ avec une base forte est :",
          "options": [
            "BH⁺ + OH⁻ → B⁻ + H₂O",
            "BH⁺ + OH⁻ ⇌ BHOH + H⁺",
            "BH⁺ + OH⁻ → B + H₂O",
            "BH⁺ + H₂O → B + H₃O⁺"
          ],
          "correctAnswerIndex": 2,
          "explanation": "La base forte arrache le proton de BH⁺ : BH⁺ + OH⁻ → B + H₂O, et le produit B est neutre."
        },
        {
          "id": "terminale_c_chimie_l10_reactions_acidobasiques_p03_q4",
          "type": "mcq",
          "prompt": "La courbe de dosage d'un acide faible par une base forte présente :",
          "options": [
            "Trois parties et un point d'inflexion",
            "Deux parties et aucun point d'inflexion",
            "Un saut de pH au tout début",
            "Quatre parties et deux points d'inflexion (E et F)"
          ],
          "correctAnswerIndex": 3,
          "explanation": "La courbe d'un dosage d'acide faible par une base forte a quatre parties et deux points d'inflexion : F (demi-équivalence) et E (équivalence)."
        },
        {
          "id": "terminale_c_chimie_l10_reactions_acidobasiques_p03_q5",
          "type": "mcq",
          "prompt": "À l'équivalence du dosage de l'acide éthanoïque par la soude, le pH vaut 8,7 car :",
          "options": [
            "Il reste de la soude en excès",
            "Les espèces majoritaires sont CH₃COO⁻ et Na⁺ : une solution d'éthanoate de sodium, basique",
            "Le pH à l'équivalence vaut toujours 8,7",
            "L'acide n'a pas réagi"
          ],
          "correctAnswerIndex": 1,
          "explanation": "À l'équivalence, tout l'acide est converti en sa base conjuguée CH₃COO⁻, qui rend la solution basique."
        },
        {
          "id": "terminale_c_chimie_l10_reactions_acidobasiques_p03_q6",
          "type": "mcq",
          "prompt": "Lorsqu'on fait réagir un acide fort sur une base faible, le pH à l'équivalence est :",
          "options": [
            "Acide (inférieur à 7 à 25 °C)",
            "Neutre (égal à 7)",
            "Basique (supérieur à 7)",
            "Toujours égal au pKa"
          ],
          "correctAnswerIndex": 0,
          "explanation": "À l'équivalence, il reste l'acide conjugué de la base faible (par exemple NH₄⁺), d'où un mélange acide."
        },
        {
          "id": "terminale_c_chimie_l10_reactions_acidobasiques_p03_relier",
          "type": "match",
          "prompt": "Réaction acide faible + base forte : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "Équation",
              "right": "AH + OH⁻ → A⁻ + H₂O"
            },
            {
              "left": "pH à l'équivalence",
              "right": "Supérieur à 7"
            },
            {
              "left": "Raison du pH basique",
              "right": "Il reste la base conjuguée A⁻"
            },
            {
              "left": "Points d'inflexion de la courbe",
              "right": "Deux : E et F"
            }
          ],
          "explanation": "La réaction AH + OH⁻ → A⁻ + H₂O est totale et exothermique. À l'équivalence, il reste la base conjuguée A⁻ : le pH est supérieur à 7 (8,7 pour l'acide éthanoïque). La courbe a quatre parties et deux points d'inflexion, E (équivalence) et F (demi-équivalence)."
        }
      ]
    },
    {
      "id": "terminale_c_chimie_l10_reactions_acidobasiques_p04",
      "order": 4,
      "title": "Demi-équivalence, concentrations, et acide fort – base faible",
      "summary": "À la demi-équivalence, pH = pKa ; le saut de pH croît avec la concentration ; la réaction fort/faible est aussi totale.",
      "conceptExplanation": "À la demi-équivalence, le volume de base versé vaut la moitié du volume équivalent : $V_{bF} = V_{bE}/2$, soit 11,1 mL pour un volume équivalent de 22,2 mL.\nPour l'acide éthanoïque, on y lit pH = 4,8 : à la demi-équivalence, le pH de la solution est égal au pKa du couple acide/base mis en jeu, ce qui permet de déterminer graphiquement le pKa.\nL'influence des concentrations : le point d'équivalence change avec les concentrations, le point de demi-équivalence reste le même (pH = pKa), et le saut de pH augmente avec la concentration.\nLa réaction entre un acide fort et une base faible est elle aussi totale et exothermique : A⁻ + H₃O⁺ → AH + H₂O, ou B + H₃O⁺ → BH⁺ + H₂O.",
      "keyRule": "Demi-équivalence : V = VE/2 et pH = pKa — la méthode graphique pour mesurer un pKa.",
      "formulas": [
        {
          "name": "Volume à la demi-équivalence",
          "formula": "V_{bF} = \\frac{V_{bE}}{2}",
          "note": "Au point F, la moitié de l'acide a été convertie en base conjuguée."
        },
        {
          "name": "Équations acide fort + base faible",
          "formula": "\\mathrm{A^- + H_3O^+ \\rightarrow AH + H_2O} \\quad ; \\quad \\mathrm{B + H_3O^+ \\rightarrow BH^+ + H_2O}",
          "note": "Réaction totale et exothermique."
        }
      ],
      "workedExample": {
        "title": "Identifier une base faible par son pKa",
        "statement": "On dose 20 cm³ d'une base faible B inconnue par de l'acide chlorhydrique (Ca = 10⁻¹ mol/L). La courbe donne E (VaE = 20 mL ; pHE = 5,2) et, à la demi-équivalence (Va = 10 mL), pH = 9,2. Identifie B parmi les couples du tableau (pKa : éthylammonium 10,67 ; méthylammonium 10,72 ; ammonium 9,20 ; hydrogénocarbonate 10,3).",
        "methodSteps": [
          "À l'équivalence : Cb = Ca·VaE/Vb = 0,1 mol/L.",
          "À la demi-équivalence, pH = pKa du couple : pKa = 9,2.",
          "Le tableau associe le pKa 9,20 au couple ion ammonium/ammoniac."
        ],
        "conclusion": "À la demi-équivalence, pH = pKa = 9,2 : c'est le pKa du couple ammonium/ammoniac. La base faible B est l'ammoniac NH₃."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "definition",
          "stepTitle": "Le point de demi-équivalence F",
          "stepTheme": "Le point de demi-équivalence F",
          "stepBadge": "Le point de demi-équivalence F",
          "paragraphText": "• Demi-équivalence : point atteint quand le volume de base versé vaut la moitié du volume équivalent, VbF = VbE/2.\nDans l'exemple, VbE = 22,2 mL donne VbF = 11,1 mL.",
          "exercise": {
            "id": "terminale_c_chimie_l10_reactions_acidobasiques_p04_q1",
            "type": "mcq",
            "prompt": "Si le volume équivalent d'un dosage vaut 22,2 mL, le volume à la demi-équivalence vaut :",
            "options": [
              "11,1 mL",
              "22,2 mL",
              "44,4 mL",
              "5,55 mL"
            ],
            "correctAnswerIndex": 0,
            "explanation": "VbF = VbE/2 = 22,2 / 2 = 11,1 mL."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "propriete",
          "stepTitle": "À la demi-équivalence, pH = pKa",
          "stepTheme": "À la demi-équivalence, pH = pKa",
          "stepBadge": "À la demi-équivalence, pH = pKa",
          "paragraphText": "Pour le dosage de l'acide éthanoïque, on lit au point F un pH de 4,8, égal au pKa du couple CH₃COOH/CH₃COO⁻.\nÀ la demi-équivalence, la moitié de l'acide est convertie : [A] = [B], donc pH = pKa + log([B]/[A]) = pKa.",
          "exercise": {
            "id": "terminale_c_chimie_l10_reactions_acidobasiques_p04_q2",
            "type": "mcq",
            "prompt": "À la demi-équivalence d'un dosage d'acide faible, le pH de la solution est égal :",
            "options": [
              "À 7",
              "Au pKa du couple mis en jeu",
              "Au pH initial",
              "À 14 − pKa"
            ],
            "correctAnswerIndex": 1,
            "explanation": "À la demi-équivalence, [acide] = [base conjuguée], donc pH = pKa : c'est ainsi qu'on détermine graphiquement un pKa."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "propriete",
          "stepTitle": "L'effet des concentrations sur la courbe",
          "stepTheme": "L'effet des concentrations sur la courbe",
          "stepBadge": "L'effet des concentrations sur la courbe",
          "paragraphText": "En comparant les courbes pour Ca = Cb = 10⁻¹, 10⁻² et 10⁻³ mol/L, on constate trois effets.\nLe point d'équivalence change, le point de demi-équivalence reste le même, et le saut de pH augmente avec la concentration.",
          "exercise": {
            "id": "terminale_c_chimie_l10_reactions_acidobasiques_p04_q3",
            "type": "mcq",
            "prompt": "Quand la concentration des solutions augmente, le saut de pH au voisinage de l'équivalence :",
            "options": [
              "Diminue",
              "Disparaît",
              "Augmente",
              "Ne change jamais"
            ],
            "correctAnswerIndex": 2,
            "explanation": "Plus les solutions sont concentrées, plus le saut de pH est grand ; en solution très diluée, il devient à peine visible."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "piege",
          "stepTitle": "Le point de demi-équivalence ne bouge pas",
          "stepTheme": "Le point de demi-équivalence ne bouge pas",
          "stepBadge": "Le point de demi-équivalence ne bouge pas",
          "paragraphText": "Piège : croire que tout change avec la concentration.\nLe point de demi-équivalence reste le même (pH = pKa), car le pKa ne dépend que du couple et de la température.",
          "exercise": {
            "id": "terminale_c_chimie_l10_reactions_acidobasiques_p04_q4",
            "type": "mcq",
            "prompt": "Quand on change les concentrations du dosage, le point de demi-équivalence :",
            "options": [
              "Se déplace vers les pH acides",
              "Se déplace vers les pH basiques",
              "Disparaît",
              "Reste le même : pH = pKa"
            ],
            "correctAnswerIndex": 3,
            "explanation": "À la demi-équivalence, pH = pKa, qui ne dépend que du couple : seuls le point d'équivalence et le saut de pH changent avec les concentrations."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "propriete",
          "stepTitle": "Acide fort + base faible : totale et exothermique",
          "stepTheme": "Acide fort + base faible : totale et exothermique",
          "stepBadge": "Acide fort + base faible : totale et exothermique",
          "paragraphText": "La réaction entre un acide fort et une base faible a les mêmes caractéristiques : elle est totale et exothermique.\nSon équation s'écrit avec H₃O⁺ comme réactif : B + H₃O⁺ → BH⁺ + H₂O pour une base de type B.",
          "exercise": {
            "id": "terminale_c_chimie_l10_reactions_acidobasiques_p04_q5",
            "type": "mcq",
            "prompt": "L'équation-bilan de la réaction de l'ammoniac avec l'acide chlorhydrique est :",
            "options": [
              "NH₃ + H₃O⁺ → NH₄⁺ + H₂O",
              "NH₃ + H₂O ⇌ NH₄⁺ + OH⁻",
              "NH₃ + Cl⁻ → NH₂Cl + H₂",
              "NH₄⁺ + OH⁻ → NH₃ + H₂O"
            ],
            "correctAnswerIndex": 0,
            "explanation": "La base faible NH₃ capte le proton de H₃O⁺ : NH₃ + H₃O⁺ → NH₄⁺ + H₂O, réaction totale."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "exemple",
          "stepTitle": "Le dosage d'une base faible : courbe décroissante",
          "stepTheme": "Le dosage d'une base faible : courbe décroissante",
          "stepBadge": "Le dosage d'une base faible : courbe décroissante",
          "paragraphText": "Exemple : une courbe de dosage (pHE = 5,4) est décroissante, avec quatre parties et deux points d'inflexion.\nC'est le dosage d'une base faible (ici l'ammoniac) par un acide fort (l'acide chlorhydrique) : on verse l'acide, donc le pH diminue.",
          "exercise": {
            "id": "terminale_c_chimie_l10_reactions_acidobasiques_p04_q6",
            "type": "mcq",
            "prompt": "Un dosage dont la courbe est décroissante, avec un pHE de 5,4 (acide), correspond à :",
            "options": [
              "Un acide fort dosé par une base forte",
              "Une base faible dosée par un acide fort",
              "Une base forte dosée par un acide fort",
              "Un acide faible dosé par une base forte"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Courbe décroissante : on verse un acide ; équivalence acide : il reste l'acide conjugué de la base dosée, donc la base dosée est faible."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier la demi-équivalence",
          "stepTheme": "Retenir : relier la demi-équivalence",
          "stepBadge": "Retenir : relier la demi-équivalence",
          "paragraphText": "La demi-équivalence permet de mesurer un pKa sur la courbe.\nAvant de continuer, vérifie que tu sais relier chaque élément à ce qui lui correspond, de tête.",
          "exercise": {
            "id": "terminale_c_chimie_l10_reactions_acidobasiques_p04_relier",
            "type": "match",
            "prompt": "Demi-équivalence d'un dosage : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "Volume à la demi-équivalence",
                "right": "VbE/2"
              },
              {
                "left": "pH à la demi-équivalence",
                "right": "Égal au pKa"
              },
              {
                "left": "Concentrations plus faibles",
                "right": "Saut de pH moins marqué"
              },
              {
                "left": "Dosage d'une base faible par un acide fort",
                "right": "Courbe décroissante"
              }
            ],
            "explanation": "À la demi-équivalence, on a versé VbE/2 et [A] = [B] : le pH égale le pKa, quelle que soit la concentration. Diluer les solutions réduit le saut de pH. Le dosage d'une base faible par un acide fort donne une courbe décroissante."
          }
        }
      ],
      "exercises": [
        {
          "id": "terminale_c_chimie_l10_reactions_acidobasiques_p04_q1",
          "type": "mcq",
          "prompt": "Si le volume équivalent d'un dosage vaut 22,2 mL, le volume à la demi-équivalence vaut :",
          "options": [
            "11,1 mL",
            "22,2 mL",
            "44,4 mL",
            "5,55 mL"
          ],
          "correctAnswerIndex": 0,
          "explanation": "VbF = VbE/2 = 22,2 / 2 = 11,1 mL."
        },
        {
          "id": "terminale_c_chimie_l10_reactions_acidobasiques_p04_q2",
          "type": "mcq",
          "prompt": "À la demi-équivalence d'un dosage d'acide faible, le pH de la solution est égal :",
          "options": [
            "À 7",
            "Au pKa du couple mis en jeu",
            "Au pH initial",
            "À 14 − pKa"
          ],
          "correctAnswerIndex": 1,
          "explanation": "À la demi-équivalence, [acide] = [base conjuguée], donc pH = pKa : c'est ainsi qu'on détermine graphiquement un pKa."
        },
        {
          "id": "terminale_c_chimie_l10_reactions_acidobasiques_p04_q3",
          "type": "mcq",
          "prompt": "Quand la concentration des solutions augmente, le saut de pH au voisinage de l'équivalence :",
          "options": [
            "Diminue",
            "Disparaît",
            "Augmente",
            "Ne change jamais"
          ],
          "correctAnswerIndex": 2,
          "explanation": "Plus les solutions sont concentrées, plus le saut de pH est grand ; en solution très diluée, il devient à peine visible."
        },
        {
          "id": "terminale_c_chimie_l10_reactions_acidobasiques_p04_q4",
          "type": "mcq",
          "prompt": "Quand on change les concentrations du dosage, le point de demi-équivalence :",
          "options": [
            "Se déplace vers les pH acides",
            "Se déplace vers les pH basiques",
            "Disparaît",
            "Reste le même : pH = pKa"
          ],
          "correctAnswerIndex": 3,
          "explanation": "À la demi-équivalence, pH = pKa, qui ne dépend que du couple : seuls le point d'équivalence et le saut de pH changent avec les concentrations."
        },
        {
          "id": "terminale_c_chimie_l10_reactions_acidobasiques_p04_q5",
          "type": "mcq",
          "prompt": "L'équation-bilan de la réaction de l'ammoniac avec l'acide chlorhydrique est :",
          "options": [
            "NH₃ + H₃O⁺ → NH₄⁺ + H₂O",
            "NH₃ + H₂O ⇌ NH₄⁺ + OH⁻",
            "NH₃ + Cl⁻ → NH₂Cl + H₂",
            "NH₄⁺ + OH⁻ → NH₃ + H₂O"
          ],
          "correctAnswerIndex": 0,
          "explanation": "La base faible NH₃ capte le proton de H₃O⁺ : NH₃ + H₃O⁺ → NH₄⁺ + H₂O, réaction totale."
        },
        {
          "id": "terminale_c_chimie_l10_reactions_acidobasiques_p04_q6",
          "type": "mcq",
          "prompt": "Un dosage dont la courbe est décroissante, avec un pHE de 5,4 (acide), correspond à :",
          "options": [
            "Un acide fort dosé par une base forte",
            "Une base faible dosée par un acide fort",
            "Une base forte dosée par un acide fort",
            "Un acide faible dosé par une base forte"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Courbe décroissante : on verse un acide ; équivalence acide : il reste l'acide conjugué de la base dosée, donc la base dosée est faible."
        },
        {
          "id": "terminale_c_chimie_l10_reactions_acidobasiques_p04_relier",
          "type": "match",
          "prompt": "Demi-équivalence d'un dosage : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "Volume à la demi-équivalence",
              "right": "VbE/2"
            },
            {
              "left": "pH à la demi-équivalence",
              "right": "Égal au pKa"
            },
            {
              "left": "Concentrations plus faibles",
              "right": "Saut de pH moins marqué"
            },
            {
              "left": "Dosage d'une base faible par un acide fort",
              "right": "Courbe décroissante"
            }
          ],
          "explanation": "À la demi-équivalence, on a versé VbE/2 et [A] = [B] : le pH égale le pKa, quelle que soit la concentration. Diluer les solutions réduit le saut de pH. Le dosage d'une base faible par un acide fort donne une courbe décroissante."
        }
      ]
    },
    {
      "id": "terminale_c_chimie_l10_reactions_acidobasiques_p05",
      "order": 5,
      "title": "Solutions tampons : composition et propriétés",
      "summary": "Un mélange équimolaire d'un acide faible et de sa base conjuguée, de pH égal au pKa, qui résiste aux variations de pH.",
      "conceptExplanation": "Au cours d'une réaction entre un acide faible et une base forte (ou entre une base faible et un acide fort), la solution obtenue à la demi-équivalence est appelée solution tampon.\nUne solution tampon est constituée d'un mélange équimolaire d'un acide faible et de sa base conjuguée : [Acide] = [Base conjuguée] et pH = pKa du couple.\nExpérience : pour un tampon CH₃COOH/CH₃COO⁻ de pH = 4,8, après ajout de quelques gouttes de soude, le pH passe à 4,9 ; avec quelques gouttes d'acide chlorhydrique, à 4,7 ; après dilution avec quelques cm³ d'eau, à 4,82.\nUne solution tampon est donc une solution aqueuse dont le pH varie peu suite à une dilution modérée ou à l'addition modérée d'un acide ou d'une base.",
      "keyRule": "Tampon = acide faible + base conjuguée en quantités égales ; pH = pKa et pH quasi constant.",
      "formulas": [
        {
          "name": "Condition d'une solution tampon",
          "formula": "\\mathrm{[A]} = \\mathrm{[B]} \\quad \\Rightarrow \\quad \\mathrm{pH} = \\mathrm{p}K_a",
          "note": "A : acide faible ; B : sa base conjuguée, en quantités égales dans le mélange."
        }
      ],
      "workedExample": {
        "title": "L'expérience du tampon à pH = 4,8",
        "statement": "Un tampon préparé à partir de 5 mL d'acide éthanoïque et 5 mL d'éthanoate de sodium, tous deux à 10⁻² mol/L, a un pH de 4,8. Qu'observe-t-on après ajout de quelques gouttes de soude à 0,1 mol/L, puis d'acide chlorhydrique, puis d'eau ?",
        "methodSteps": [
          "Avec la soude : pH = 4,9 (augmentation de 0,1 seulement).",
          "Avec l'acide chlorhydrique : pH = 4,7 (diminution de 0,1).",
          "Avec l'eau (dilution modérée) : pH = 4,82, pratiquement inchangé."
        ],
        "conclusion": "Le pH varie très peu dans les trois cas : c'est la propriété définissant une solution tampon."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "definition",
          "stepTitle": "Composition d'une solution tampon",
          "stepTheme": "Composition d'une solution tampon",
          "stepBadge": "Composition d'une solution tampon",
          "paragraphText": "• Solution tampon : mélange équimolaire d'un acide faible et de sa base conjuguée.\nOn l'obtient notamment à la demi-équivalence d'un dosage impliquant un couple faible.",
          "exercise": {
            "id": "terminale_c_chimie_l10_reactions_acidobasiques_p05_q1",
            "type": "mcq",
            "prompt": "Une solution tampon est constituée :",
            "options": [
              "D'un mélange équimolaire d'un acide faible et de sa base conjuguée",
              "D'un acide fort seul",
              "D'une base forte seule",
              "D'un sel neutre et d'eau"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Une solution tampon contient un acide faible et sa base conjuguée en quantités égales."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "propriete",
          "stepTitle": "Le pH d'un tampon vaut le pKa",
          "stepTheme": "Le pH d'un tampon vaut le pKa",
          "stepBadge": "Le pH d'un tampon vaut le pKa",
          "paragraphText": "Comme [Acide] = [Base conjuguée], la relation pH = pKa + log([B]/[A]) donne pH = pKa.\nPour le tampon éthanoïque de l'expérience, pKa = 4,8 et le pH mesuré est bien 4,8.",
          "exercise": {
            "id": "terminale_c_chimie_l10_reactions_acidobasiques_p05_q2",
            "type": "mcq",
            "prompt": "Le pH d'une solution tampon est égal :",
            "options": [
              "À 7",
              "Au pKa du couple acide/base en présence",
              "Au pH de l'acide pur",
              "À 14 − pKa"
            ],
            "correctAnswerIndex": 1,
            "explanation": "[Acide] = [Base conjuguée] donne pH = pKa + log 1 = pKa."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "propriete",
          "stepTitle": "Résistance à l'ajout d'une base",
          "stepTheme": "Résistance à l'ajout d'une base",
          "stepBadge": "Résistance à l'ajout d'une base",
          "paragraphText": "Après l'addition de quelques gouttes de soude à 0,1 mol/L, le pH d'un tampon éthanoïque passe de 4,8 à 4,9.\nLe pH d'un tampon augmente donc peu suite à l'addition modérée d'une base.",
          "exercise": {
            "id": "terminale_c_chimie_l10_reactions_acidobasiques_p05_q3",
            "type": "mcq",
            "prompt": "On ajoute quelques gouttes de soude à 0,1 mol/L à une solution tampon CH₃COOH/CH₃COO⁻ de pH 4,8. Son pH passe à :",
            "options": [
              "12",
              "7",
              "4,9 seulement",
              "2"
            ],
            "correctAnswerIndex": 2,
            "explanation": "Le tableau des observations donne pH = 4,9 : la variation est très faible, c'est l'effet tampon."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "propriete",
          "stepTitle": "Résistance à l'ajout d'un acide et à la dilution",
          "stepTheme": "Résistance à l'ajout d'un acide et à la dilution",
          "stepBadge": "Résistance à l'ajout d'un acide et à la dilution",
          "paragraphText": "Avec quelques gouttes d'acide chlorhydrique, le pH descend seulement à 4,7 ; avec quelques cm³ d'eau, il passe à 4,82.\nLe pH d'un tampon varie donc peu aussi lors d'une dilution modérée.",
          "exercise": {
            "id": "terminale_c_chimie_l10_reactions_acidobasiques_p05_q4",
            "type": "mcq",
            "prompt": "Laquelle de ces affirmations sur une solution tampon est correcte ?",
            "options": [
              "Son pH chute fortement quand on la dilue",
              "Son pH est toujours égal à 7",
              "Elle ne contient que des espèces fortes",
              "Son pH varie peu lors d'une dilution modérée ou d'un ajout modéré d'acide ou de base"
            ],
            "correctAnswerIndex": 3,
            "explanation": "Une solution tampon résiste aux variations de pH : son pH varie peu lors d'une dilution modérée ou d'un ajout modéré d'acide ou de base."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "piege",
          "stepTitle": "« Modérée » : la limite de l'effet tampon",
          "stepTheme": "« Modérée » : la limite de l'effet tampon",
          "stepBadge": "« Modérée » : la limite de l'effet tampon",
          "paragraphText": "Piège : croire que le pH d'un tampon ne change jamais.\nL'effet tampon ne vaut que pour des ajouts et une dilution « modérés » : au-delà, l'acide ou la base du couple est épuisé et l'effet tampon disparaît.",
          "exercise": {
            "id": "terminale_c_chimie_l10_reactions_acidobasiques_p05_q5",
            "type": "mcq",
            "prompt": "L'effet tampon protège le pH seulement si les ajouts d'acide ou de base sont :",
            "options": [
              "Modérés",
              "Très importants",
              "Nuls",
              "Effectués à chaud"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Si l'on ajoute trop d'acide ou de base, l'une des deux espèces du couple est épuisée : l'effet tampon ne fonctionne que pour des ajouts modérés."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "exemple",
          "stepTitle": "La demi-équivalence du dosage de l'ammoniac est un tampon",
          "stepTheme": "La demi-équivalence du dosage de l'ammoniac est un tampon",
          "stepBadge": "La demi-équivalence du dosage de l'ammoniac est un tampon",
          "paragraphText": "Exemple : le point F (demi-équivalence) du dosage de l'ammoniac par l'acide chlorhydrique correspond à une solution tampon.\nSes propriétés : pH quasi constant lors d'ajouts modérés ou d'une dilution modérée.",
          "exercise": {
            "id": "terminale_c_chimie_l10_reactions_acidobasiques_p05_q6",
            "type": "mcq",
            "prompt": "Au point de demi-équivalence F d'un dosage impliquant un couple faible, la solution obtenue est :",
            "options": [
              "Une solution neutre",
              "Une solution tampon",
              "Un acide fort",
              "Un précipité"
            ],
            "correctAnswerIndex": 1,
            "explanation": "À la demi-équivalence, [acide] = [base conjuguée] : c'est la définition même d'une solution tampon."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier les propriétés d'un tampon",
          "stepTheme": "Retenir : relier les propriétés d'un tampon",
          "stepBadge": "Retenir : relier les propriétés d'un tampon",
          "paragraphText": "Une solution tampon garde un pH presque constant.\nAvant de continuer, vérifie que tu sais relier chaque élément à ce qui lui correspond, de tête.",
          "exercise": {
            "id": "terminale_c_chimie_l10_reactions_acidobasiques_p05_relier",
            "type": "match",
            "prompt": "Solutions tampons : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "Solution tampon",
                "right": "Acide faible et base conjuguée en quantités égales"
              },
              {
                "left": "pH d'un tampon",
                "right": "pKa du couple"
              },
              {
                "left": "Ajout modéré d'acide ou de base",
                "right": "Le pH varie très peu"
              },
              {
                "left": "Dilution modérée",
                "right": "Le pH ne change presque pas"
              }
            ],
            "explanation": "Un tampon est un mélange équimolaire d'un acide faible et de sa base conjuguée : pH = pKa. Il résiste aux ajouts modérés d'acide ou de base et à une dilution modérée ; au-delà, l'effet tampon disparaît."
          }
        }
      ],
      "exercises": [
        {
          "id": "terminale_c_chimie_l10_reactions_acidobasiques_p05_q1",
          "type": "mcq",
          "prompt": "Une solution tampon est constituée :",
          "options": [
            "D'un mélange équimolaire d'un acide faible et de sa base conjuguée",
            "D'un acide fort seul",
            "D'une base forte seule",
            "D'un sel neutre et d'eau"
          ],
          "correctAnswerIndex": 0,
          "explanation": "Une solution tampon contient un acide faible et sa base conjuguée en quantités égales."
        },
        {
          "id": "terminale_c_chimie_l10_reactions_acidobasiques_p05_q2",
          "type": "mcq",
          "prompt": "Le pH d'une solution tampon est égal :",
          "options": [
            "À 7",
            "Au pKa du couple acide/base en présence",
            "Au pH de l'acide pur",
            "À 14 − pKa"
          ],
          "correctAnswerIndex": 1,
          "explanation": "[Acide] = [Base conjuguée] donne pH = pKa + log 1 = pKa."
        },
        {
          "id": "terminale_c_chimie_l10_reactions_acidobasiques_p05_q3",
          "type": "mcq",
          "prompt": "On ajoute quelques gouttes de soude à 0,1 mol/L à une solution tampon CH₃COOH/CH₃COO⁻ de pH 4,8. Son pH passe à :",
          "options": [
            "12",
            "7",
            "4,9 seulement",
            "2"
          ],
          "correctAnswerIndex": 2,
          "explanation": "Le tableau des observations donne pH = 4,9 : la variation est très faible, c'est l'effet tampon."
        },
        {
          "id": "terminale_c_chimie_l10_reactions_acidobasiques_p05_q4",
          "type": "mcq",
          "prompt": "Laquelle de ces affirmations sur une solution tampon est correcte ?",
          "options": [
            "Son pH chute fortement quand on la dilue",
            "Son pH est toujours égal à 7",
            "Elle ne contient que des espèces fortes",
            "Son pH varie peu lors d'une dilution modérée ou d'un ajout modéré d'acide ou de base"
          ],
          "correctAnswerIndex": 3,
          "explanation": "Une solution tampon résiste aux variations de pH : son pH varie peu lors d'une dilution modérée ou d'un ajout modéré d'acide ou de base."
        },
        {
          "id": "terminale_c_chimie_l10_reactions_acidobasiques_p05_q5",
          "type": "mcq",
          "prompt": "L'effet tampon protège le pH seulement si les ajouts d'acide ou de base sont :",
          "options": [
            "Modérés",
            "Très importants",
            "Nuls",
            "Effectués à chaud"
          ],
          "correctAnswerIndex": 0,
          "explanation": "Si l'on ajoute trop d'acide ou de base, l'une des deux espèces du couple est épuisée : l'effet tampon ne fonctionne que pour des ajouts modérés."
        },
        {
          "id": "terminale_c_chimie_l10_reactions_acidobasiques_p05_q6",
          "type": "mcq",
          "prompt": "Au point de demi-équivalence F d'un dosage impliquant un couple faible, la solution obtenue est :",
          "options": [
            "Une solution neutre",
            "Une solution tampon",
            "Un acide fort",
            "Un précipité"
          ],
          "correctAnswerIndex": 1,
          "explanation": "À la demi-équivalence, [acide] = [base conjuguée] : c'est la définition même d'une solution tampon."
        },
        {
          "id": "terminale_c_chimie_l10_reactions_acidobasiques_p05_relier",
          "type": "match",
          "prompt": "Solutions tampons : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "Solution tampon",
              "right": "Acide faible et base conjuguée en quantités égales"
            },
            {
              "left": "pH d'un tampon",
              "right": "pKa du couple"
            },
            {
              "left": "Ajout modéré d'acide ou de base",
              "right": "Le pH varie très peu"
            },
            {
              "left": "Dilution modérée",
              "right": "Le pH ne change presque pas"
            }
          ],
          "explanation": "Un tampon est un mélange équimolaire d'un acide faible et de sa base conjuguée : pH = pKa. Il résiste aux ajouts modérés d'acide ou de base et à une dilution modérée ; au-delà, l'effet tampon disparaît."
        }
      ]
    },
    {
      "id": "terminale_c_chimie_l10_reactions_acidobasiques_p06",
      "order": 6,
      "title": "Préparation et intérêt des solutions tampons",
      "summary": "Trois méthodes de préparation, toutes fondées sur la demi-équivalence ou le mélange équimolaire, et des usages en chimie et en biologie.",
      "conceptExplanation": "Première méthode : mélanger un acide faible et une base forte jusqu'à la demi-équivalence, donc n(OH⁻) = n(acide)/2 ; exemple : 2 mL de soude à 0,5 mol/L dans 20 mL d'acide éthanoïque à 0,1 mol/L donnent un tampon de pH = 4,8.\nDeuxième méthode : mélanger un acide fort et une base faible jusqu'à la demi-équivalence ; exemple : 10 mL d'acide chlorhydrique à 0,4 mol/L dans 40 mL d'ammoniac à 0,2 mol/L donnent un tampon de pH = 9,2.\nTroisième méthode : mélanger directement des quantités égales d'un acide faible et de sa base conjuguée (Ca·Va = Cb·Vb) ; exemple : 750 mL d'acide méthanoïque à 0,1 mol/L et 250 mL de méthanoate de sodium à 0,3 mol/L donnent 1 L de tampon de pH = 3,8.\nIntérêt des tampons : en chimie, l'étalonnage des pH-mètres et le contrôle du pH des réactions d'oxydoréduction ; en biologie, favoriser les réactions enzymatiques et l'assimilation des nutriments par le sang.",
      "keyRule": "Préparer un tampon = obtenir [acide] = [base conjuguée], par demi-équivalence ou par mélange équimolaire direct.",
      "formulas": [
        {
          "name": "Condition de demi-équivalence (méthode 1)",
          "formula": "C_b \\times V_b = \\frac{C_a \\times V_a}{2}",
          "note": "Base forte ajoutée à un acide faible jusqu'à la demi-équivalence."
        },
        {
          "name": "Mélange équimolaire direct (méthode 3)",
          "formula": "C_a \\times V_a = C_b \\times V_b",
          "note": "Quantités égales d'acide faible et de sa base conjuguée."
        }
      ],
      "workedExample": {
        "title": "Le volume d'acide pour tamponner l'ammoniac",
        "statement": "Une solution d'ammoniac (Cb = 4 × 10⁻² mol/L, Vb = 20 mL) a un pKa de couple de 9,2. Quel volume d'acide chlorhydrique (Ca = 3 × 10⁻² mol/L) faut-il ajouter pour obtenir une solution de pH = 9,2 ?",
        "methodSteps": [
          "Un pH de 9,2, égal au pKa, correspond à la demi-équivalence : il faut convertir la moitié de l'ammoniac.",
          "Condition : Ca·Va = Cb·Vb/2.",
          "Le calcul donne Va = 13,33 mL."
        ],
        "conclusion": "On se place à la demi-équivalence (pH = pKa = 9,2) : Ca·Va = Cb·Vb/2, soit Va = (4 × 10⁻² × 20) / (2 × 3 × 10⁻²) ≈ 13,3 mL. La solution obtenue est un tampon : son pH varie peu lors d'une dilution modérée ou d'un ajout modéré d'acide ou de base."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "methode",
          "stepTitle": "Méthode 1 : acide faible + base forte à la demi-équivalence",
          "stepTheme": "Méthode 1 : acide faible + base forte à la demi-équivalence",
          "stepBadge": "Méthode 1 : acide faible + base forte à la demi-équivalence",
          "paragraphText": "On ajoute une base forte à un acide faible jusqu'à la demi-équivalence : n(OH⁻) = n(acide)/2.\nExemple : pour 20 mL d'acide éthanoïque à 0,1 mol/L, il faut Vb = 2 mL de soude à 0,5 mol/L pour un tampon de pH = 4,8 (le pKa du couple).",
          "exercise": {
            "id": "terminale_c_chimie_l10_reactions_acidobasiques_p06_q1",
            "type": "mcq",
            "prompt": "Pour préparer un tampon par la méthode 1, la quantité de base forte ajoutée doit être :",
            "options": [
              "Égale à celle de l'acide faible",
              "La moitié de celle de l'acide faible (demi-équivalence)",
              "Le double de celle de l'acide faible",
              "Nulle"
            ],
            "correctAnswerIndex": 1,
            "explanation": "On se place à la demi-équivalence : n(OH⁻) = n(acide)/2, soit Cb·Vb = Ca·Va/2."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "methode",
          "stepTitle": "Méthode 2 : acide fort + base faible à la demi-équivalence",
          "stepTheme": "Méthode 2 : acide fort + base faible à la demi-équivalence",
          "stepBadge": "Méthode 2 : acide fort + base faible à la demi-équivalence",
          "paragraphText": "On ajoute un acide fort à une base faible jusqu'à la demi-équivalence : n(H₃O⁺) = n(base)/2.\nExemple : Va = 10 mL d'acide chlorhydrique à 0,4 mol/L dans 40 mL d'ammoniac à 0,2 mol/L donnent un tampon de pH = 9,2.",
          "exercise": {
            "id": "terminale_c_chimie_l10_reactions_acidobasiques_p06_q2",
            "type": "mcq",
            "prompt": "Pour préparer un tampon de pH 9,2, on ajoute de l'acide chlorhydrique à 0,4 mol/L à 40 mL d'ammoniac à 0,2 mol/L, jusqu'à la demi-équivalence. Le volume d'acide à ajouter vaut :",
            "options": [
              "40 mL",
              "20 mL",
              "10 mL",
              "5 mL"
            ],
            "correctAnswerIndex": 2,
            "explanation": "Va = Cb·Vb/(2·Ca) = 0,2 × 40 / (2 × 0,4) = 10 mL : la moitié de l'ammoniac est convertie en NH₄⁺."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "methode",
          "stepTitle": "Méthode 3 : le mélange équimolaire direct",
          "stepTheme": "Méthode 3 : le mélange équimolaire direct",
          "stepBadge": "Méthode 3 : le mélange équimolaire direct",
          "paragraphText": "On mélange directement l'acide faible et sa base conjuguée en quantités égales : Ca·Va = Cb·Vb.\nExemple : 750 mL d'acide méthanoïque à 0,1 mol/L et 250 mL de méthanoate de sodium à 0,3 mol/L donnent 1 L de tampon de pH = 3,8, le pKa du couple.",
          "exercise": {
            "id": "terminale_c_chimie_l10_reactions_acidobasiques_p06_q3",
            "type": "mcq",
            "prompt": "On veut préparer 1 L de tampon en mélangeant de l'acide méthanoïque à 0,1 mol/L et du méthanoate de sodium à 0,3 mol/L en quantités de matière égales. Les volumes à mélanger sont :",
            "options": [
              "500 mL d'acide et 500 mL de base conjuguée",
              "250 mL d'acide et 750 mL de base conjuguée",
              "900 mL d'acide et 100 mL de base conjuguée",
              "750 mL d'acide méthanoïque et 250 mL de méthanoate de sodium"
            ],
            "correctAnswerIndex": 3,
            "explanation": "Les concentrations diffèrent (0,1 et 0,3 mol/L) : l'égalité des quantités Ca·Va = Cb·Vb donne Va = 750 mL et Vb = 250 mL."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "piege",
          "stepTitle": "Équimolaire ne veut pas dire volumes égaux",
          "stepTheme": "Équimolaire ne veut pas dire volumes égaux",
          "stepBadge": "Équimolaire ne veut pas dire volumes égaux",
          "paragraphText": "Piège illustré par la méthode 3 : si les concentrations sont différentes, les volumes à mélanger ne sont pas égaux.\nCe qui doit être égal, ce sont les quantités de matière : Ca·Va = Cb·Vb.",
          "exercise": {
            "id": "terminale_c_chimie_l10_reactions_acidobasiques_p06_q4",
            "type": "mcq",
            "prompt": "Un mélange équimolaire d'un acide et de sa base conjuguée signifie que :",
            "options": [
              "Les quantités de matière des deux espèces sont égales",
              "Les volumes sont toujours égaux",
              "Les concentrations sont toujours égales",
              "Le pH vaut 7"
            ],
            "correctAnswerIndex": 0,
            "explanation": "Équimolaire porte sur les quantités de matière ; avec des concentrations différentes, les volumes diffèrent (750 mL contre 250 mL dans l'exemple)."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "propriete",
          "stepTitle": "Intérêt des tampons en chimie",
          "stepTheme": "Intérêt des tampons en chimie",
          "stepBadge": "Intérêt des tampons en chimie",
          "paragraphText": "En chimie, les tampons servent d'abord à l'étalonnage des pH-mètres.\nIls servent aussi au contrôle du pH lors des réactions d'oxydoréduction, qui exigent un pH stable.",
          "exercise": {
            "id": "terminale_c_chimie_l10_reactions_acidobasiques_p06_q5",
            "type": "mcq",
            "prompt": "En chimie, les solutions tampons servent notamment à :",
            "options": [
              "Nettoyer la verrerie",
              "Étalonner les pH-mètres et contrôler le pH de certaines réactions",
              "Préparer des précipités",
              "Augmenter la température des réactions"
            ],
            "correctAnswerIndex": 1,
            "explanation": "En chimie, on utilise les tampons pour étalonner les pH-mètres et pour maintenir le pH de certaines réactions, comme les oxydoréductions."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "propriete",
          "stepTitle": "Intérêt des tampons en biologie",
          "stepTheme": "Intérêt des tampons en biologie",
          "stepBadge": "Intérêt des tampons en biologie",
          "paragraphText": "En biologie, les tampons maintiennent un pH stable, ce qui favorise les réactions enzymatiques.\nIls favorisent aussi l'assimilation des nutriments par le sang.",
          "exercise": {
            "id": "terminale_c_chimie_l10_reactions_acidobasiques_p06_q6",
            "type": "mcq",
            "prompt": "En biologie, l'intérêt des solutions tampons est de :",
            "options": [
              "Stériliser le sang",
              "Remplacer les médicaments",
              "Favoriser les réactions enzymatiques et l'assimilation des nutriments par le sang",
              "Colorer les solutions"
            ],
            "correctAnswerIndex": 2,
            "explanation": "Les milieux biologiques ont besoin d'un pH stable : les tampons favorisent les réactions enzymatiques et l'assimilation des nutriments par le sang."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier la préparation des tampons",
          "stepTheme": "Retenir : relier la préparation des tampons",
          "stepBadge": "Retenir : relier la préparation des tampons",
          "paragraphText": "Il existe plusieurs façons de préparer une solution tampon.\nAvant de continuer, vérifie que tu sais relier chaque élément à ce qui lui correspond, de tête.",
          "exercise": {
            "id": "terminale_c_chimie_l10_reactions_acidobasiques_p06_relier",
            "type": "match",
            "prompt": "Préparation et intérêt des solutions tampons : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "Acide faible + base forte",
                "right": "Jusqu'à la demi-équivalence"
              },
              {
                "left": "Mélange équimolaire direct",
                "right": "Ca·Va = Cb·Vb"
              },
              {
                "left": "Équimolaire",
                "right": "Mêmes quantités, pas forcément mêmes volumes"
              },
              {
                "left": "Usage au laboratoire",
                "right": "Étalonner un pH-mètre"
              }
            ],
            "explanation": "On prépare un tampon en versant une base forte sur un acide faible jusqu'à la demi-équivalence (ou un acide fort sur une base faible), ou en mélangeant directement acide et base conjuguée avec Ca·Va = Cb·Vb : ce sont les quantités qui doivent être égales, pas les volumes. Les tampons servent à étalonner les pH-mètres."
          }
        }
      ],
      "exercises": [
        {
          "id": "terminale_c_chimie_l10_reactions_acidobasiques_p06_q1",
          "type": "mcq",
          "prompt": "Pour préparer un tampon par la méthode 1, la quantité de base forte ajoutée doit être :",
          "options": [
            "Égale à celle de l'acide faible",
            "La moitié de celle de l'acide faible (demi-équivalence)",
            "Le double de celle de l'acide faible",
            "Nulle"
          ],
          "correctAnswerIndex": 1,
          "explanation": "On se place à la demi-équivalence : n(OH⁻) = n(acide)/2, soit Cb·Vb = Ca·Va/2."
        },
        {
          "id": "terminale_c_chimie_l10_reactions_acidobasiques_p06_q2",
          "type": "mcq",
          "prompt": "Pour préparer un tampon de pH 9,2, on ajoute de l'acide chlorhydrique à 0,4 mol/L à 40 mL d'ammoniac à 0,2 mol/L, jusqu'à la demi-équivalence. Le volume d'acide à ajouter vaut :",
          "options": [
            "40 mL",
            "20 mL",
            "10 mL",
            "5 mL"
          ],
          "correctAnswerIndex": 2,
          "explanation": "Va = Cb·Vb/(2·Ca) = 0,2 × 40 / (2 × 0,4) = 10 mL : la moitié de l'ammoniac est convertie en NH₄⁺."
        },
        {
          "id": "terminale_c_chimie_l10_reactions_acidobasiques_p06_q3",
          "type": "mcq",
          "prompt": "On veut préparer 1 L de tampon en mélangeant de l'acide méthanoïque à 0,1 mol/L et du méthanoate de sodium à 0,3 mol/L en quantités de matière égales. Les volumes à mélanger sont :",
          "options": [
            "500 mL d'acide et 500 mL de base conjuguée",
            "250 mL d'acide et 750 mL de base conjuguée",
            "900 mL d'acide et 100 mL de base conjuguée",
            "750 mL d'acide méthanoïque et 250 mL de méthanoate de sodium"
          ],
          "correctAnswerIndex": 3,
          "explanation": "Les concentrations diffèrent (0,1 et 0,3 mol/L) : l'égalité des quantités Ca·Va = Cb·Vb donne Va = 750 mL et Vb = 250 mL."
        },
        {
          "id": "terminale_c_chimie_l10_reactions_acidobasiques_p06_q4",
          "type": "mcq",
          "prompt": "Un mélange équimolaire d'un acide et de sa base conjuguée signifie que :",
          "options": [
            "Les quantités de matière des deux espèces sont égales",
            "Les volumes sont toujours égaux",
            "Les concentrations sont toujours égales",
            "Le pH vaut 7"
          ],
          "correctAnswerIndex": 0,
          "explanation": "Équimolaire porte sur les quantités de matière ; avec des concentrations différentes, les volumes diffèrent (750 mL contre 250 mL dans l'exemple)."
        },
        {
          "id": "terminale_c_chimie_l10_reactions_acidobasiques_p06_q5",
          "type": "mcq",
          "prompt": "En chimie, les solutions tampons servent notamment à :",
          "options": [
            "Nettoyer la verrerie",
            "Étalonner les pH-mètres et contrôler le pH de certaines réactions",
            "Préparer des précipités",
            "Augmenter la température des réactions"
          ],
          "correctAnswerIndex": 1,
          "explanation": "En chimie, on utilise les tampons pour étalonner les pH-mètres et pour maintenir le pH de certaines réactions, comme les oxydoréductions."
        },
        {
          "id": "terminale_c_chimie_l10_reactions_acidobasiques_p06_q6",
          "type": "mcq",
          "prompt": "En biologie, l'intérêt des solutions tampons est de :",
          "options": [
            "Stériliser le sang",
            "Remplacer les médicaments",
            "Favoriser les réactions enzymatiques et l'assimilation des nutriments par le sang",
            "Colorer les solutions"
          ],
          "correctAnswerIndex": 2,
          "explanation": "Les milieux biologiques ont besoin d'un pH stable : les tampons favorisent les réactions enzymatiques et l'assimilation des nutriments par le sang."
        },
        {
          "id": "terminale_c_chimie_l10_reactions_acidobasiques_p06_relier",
          "type": "match",
          "prompt": "Préparation et intérêt des solutions tampons : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "Acide faible + base forte",
              "right": "Jusqu'à la demi-équivalence"
            },
            {
              "left": "Mélange équimolaire direct",
              "right": "Ca·Va = Cb·Vb"
            },
            {
              "left": "Équimolaire",
              "right": "Mêmes quantités, pas forcément mêmes volumes"
            },
            {
              "left": "Usage au laboratoire",
              "right": "Étalonner un pH-mètre"
            }
          ],
          "explanation": "On prépare un tampon en versant une base forte sur un acide faible jusqu'à la demi-équivalence (ou un acide fort sur une base faible), ou en mélangeant directement acide et base conjuguée avec Ca·Va = Cb·Vb : ce sont les quantités qui doivent être égales, pas les volumes. Les tampons servent à étalonner les pH-mètres."
        }
      ]
    }
  ]
};
