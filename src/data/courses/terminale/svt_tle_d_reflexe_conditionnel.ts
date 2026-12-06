import type { CurriculumChapter } from '../../../lib/curriculum/types';

// Leçon reprise de ecole-ci.org — « Leçon 1 : Le reflexe conditionnel » (format v2 : mini-leçons de 5 à 8 étapes).
// Source : https://lyc.ecole-ci.org/course/view.php?id=2891
export const SVT_TLE_D_L01_REFLEXE_CONDITIONNEL: CurriculumChapter = {
  "id": "terminale_d_svt_l01_reflexe_conditionnel",
  "subjectId": "svt",
  "gradeLevel": "terminale_d",
  "alsoForGrades": [],
  "order": 1,
  "title": "Leçon 1 : Le reflexe conditionnel",
  "summary": "À partir des expériences de Pavlov sur la salivation du chien, on montre que les réflexes conditionnels se mettent en place par apprentissage, selon un mécanisme qui crée une nouvelle liaison nerveuse entre deux aires cérébrales.",
  "contentVersion": 2,
  "source": "https://lyc.ecole-ci.org/course/view.php?id=2891",
  "points": [
    {
      "id": "terminale_d_svt_l01_reflexe_conditionnel_p01",
      "order": 1,
      "title": "L’expérience de Pavlov : les quatre phases du conditionnement",
      "summary": "Suivre les quatre phases de l’expérience de Pavlov, du stimulus neutre au réflexe acquis.",
      "conceptExplanation": "Les expériences de Pavlov consistent à présenter à un chien enfermé dans une cage deux stimuli, le son et la viande, isolés ou combinés.\nÀ la 1ère phase, on fait écouter un son de métronome au chien et il ne salive pas.\nÀ la 2ème phase, on donne un morceau de viande au chien et il salive.\nÀ la 3ème phase, on fait écouter le son puis on donne la viande, et le chien salive : cette opération est répétée plusieurs fois.\nÀ la 4ème phase, on fait écouter seulement le son et le chien salive.",
      "keyRule": "Son seul au départ : pas de salivation ; son répété avec la viande, puis son seul : salivation — la répétition de l’association crée le réflexe.",
      "formulas": [],
      "workedExample": {
        "title": "Compléter un texte sur la mise en place d'un réflexe acquis",
        "statement": "Un chien salive à la vue de la viande, mais ne salive pas au son du métronome. Après association répétée des deux stimuli, le son seul déclenche la salivation. Complète le texte avec les mots : absolu, inné, sans saliver, neutre, associe, seul, réflexe acquis, stimulus conditionnel.",
        "methodSteps": [
          "La viande déclenche naturellement la salivation : c’est un stimulus absolu et le réflexe correspondant est inné.",
          "Le son, au départ, laisse le chien sans saliver : c’est un stimulus neutre.",
          "On associe les deux stimuli, le son précédant le don de viande, plusieurs fois.",
          "À la longue, le son seul déclenche la salivation : le réflexe obtenu est un réflexe acquis et le son est devenu un stimulus conditionnel."
        ],
        "conclusion": "La viande est un stimulus absolu : elle déclenche un réflexe inné. Le chien entend le métronome sans saliver : le son est un stimulus neutre. Si l'on associe plusieurs fois le son et la viande, le son seul finit par faire saliver : c'est un réflexe acquis, et le son est devenu un stimulus conditionnel."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "definition",
          "stepTitle": "La première phase : le son seul",
          "stepTheme": "La première phase : le son seul",
          "stepBadge": "La première phase : le son seul",
          "paragraphText": "À la 1ère phase de l’expérience de Pavlov, on fait écouter un son de métronome au chien.\nRésultat : le chien ne salive pas.",
          "exercise": {
            "id": "terminale_d_svt_l01_reflexe_conditionnel_p01_q1",
            "type": "mcq",
            "prompt": "À la 1ère phase de l’expérience de Pavlov (son de métronome seul), le chien :",
            "options": [
              "Salive abondamment",
              "Ne salive pas",
              "Salive un peu puis s’arrête",
              "Aboie sans saliver"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Le résultat indiqué dans la leçon est clair : à la 1ère phase, le chien ne salive pas au son du métronome."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "propriete",
          "stepTitle": "La deuxième phase : la viande seule",
          "stepTheme": "La deuxième phase : la viande seule",
          "stepBadge": "La deuxième phase : la viande seule",
          "paragraphText": "À la 2ème phase, on donne un morceau de viande au chien.\nRésultat : le chien salive, car la viande agit sur ses glandes salivaires.",
          "exercise": {
            "id": "terminale_d_svt_l01_reflexe_conditionnel_p01_q2",
            "type": "mcq",
            "prompt": "À la 2ème phase (viande seule), le chien :",
            "options": [
              "Ne salive pas",
              "Dresse seulement les oreilles",
              "Salive",
              "Refuse la viande"
            ],
            "correctAnswerIndex": 2,
            "explanation": "La viande placée dans la gueule du chien déclenche la salivation : c’est le réflexe inné de salivation."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "methode",
          "stepTitle": "La troisième phase : l’association répétée",
          "stepTheme": "La troisième phase : l’association répétée",
          "stepBadge": "La troisième phase : l’association répétée",
          "paragraphText": "À la 3ème phase, on fait écouter le son de métronome au chien puis on lui donne un morceau de viande, et il salive.\nCette opération est répétée plusieurs fois : c’est la phase d’apprentissage.",
          "exercise": {
            "id": "terminale_d_svt_l01_reflexe_conditionnel_p01_q3",
            "type": "mcq",
            "prompt": "La 3ème phase de l’expérience consiste à :",
            "options": [
              "Présenter le son seul, une seule fois",
              "Associer le son puis la viande, plusieurs fois",
              "Donner la viande sans aucun son",
              "Supprimer toute stimulation"
            ],
            "correctAnswerIndex": 1,
            "explanation": "L’association son plus viande, répétée plusieurs fois, est la phase d’apprentissage du conditionnement."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "propriete",
          "stepTitle": "La quatrième phase : le son seul déclenche la salivation",
          "stepTheme": "La quatrième phase : le son seul déclenche la salivation",
          "stepBadge": "La quatrième phase : le son seul déclenche la salivation",
          "paragraphText": "À la 4ème phase, on fait écouter seulement le son du métronome au chien et il salive.\nLe son, qui était inefficace au départ, est devenu capable de déclencher seul la réponse.",
          "exercise": {
            "id": "terminale_d_svt_l01_reflexe_conditionnel_p01_q4",
            "type": "mcq",
            "prompt": "À la 4ème phase (son seul, après apprentissage), le chien :",
            "options": [
              "Ne salive toujours pas",
              "Salive seulement si la viande est visible",
              "Attend la viande sans saliver",
              "Salive au son seul"
            ],
            "correctAnswerIndex": 3,
            "explanation": "Après l’apprentissage, le son seul provoque la salivation : le conditionnement est installé."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "piege",
          "stepTitle": "Ne pas confondre les phases",
          "stepTheme": "Ne pas confondre les phases",
          "stepBadge": "Ne pas confondre les phases",
          "paragraphText": "Piège : à la 1ère et à la 4ème phase, le stimulus présenté est le même, le son seul, mais la réponse est opposée.\nLa différence vient de la phase d’association répétée qui s’est déroulée entre les deux.",
          "exercise": {
            "id": "terminale_d_svt_l01_reflexe_conditionnel_p01_q5",
            "type": "mcq",
            "prompt": "Entre la 1ère phase (son seul sans salivation) et la 4ème phase (son seul avec salivation), il y a eu :",
            "options": [
              "Une seule présentation de la viande",
              "L’association répétée du son et de la viande",
              "Un changement de son",
              "Une opération du chien"
            ],
            "correctAnswerIndex": 1,
            "explanation": "C’est la répétition de l’association des deux stimuli qui transforme la réponse au son seul."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "exemple",
          "stepTitle": "Des comportements appris avec le temps",
          "stepTheme": "Des comportements appris avec le temps",
          "stepBadge": "Des comportements appris avec le temps",
          "paragraphText": "Des activités réussies comme la conduite, la nage, l'écriture et la lecture apparaissent avec le temps, par apprentissage.\nCes comportements sont des réflexes conditionnels.",
          "exercise": {
            "id": "terminale_d_svt_l01_reflexe_conditionnel_p01_q6",
            "type": "mcq",
            "prompt": "Quel comportement est un exemple de réflexe conditionnel, acquis avec le temps ?",
            "options": [
              "La salivation devant la viande",
              "Le retrait de la main devant une flamme",
              "La conduite automobile apprise avec le temps",
              "La contraction de la pupille à la lumière"
            ],
            "correctAnswerIndex": 2,
            "explanation": "La situation cite la conduite, la nage, l’écriture et la lecture comme des comportements apparus avec le temps, qualifiés de réflexes conditionnels."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier les phases de Pavlov",
          "stepTheme": "Retenir : relier les phases de Pavlov",
          "stepBadge": "Retenir : relier les phases de Pavlov",
          "paragraphText": "L'expérience de Pavlov se déroule en quatre phases.\nAvant de continuer, vérifie que tu sais relier chaque phase à son résultat, de tête.",
          "exercise": {
            "id": "terminale_d_svt_l01_reflexe_conditionnel_p01_relier",
            "type": "match",
            "prompt": "Expérience de Pavlov sur le chien : relie chaque phase à son résultat.",
            "pairs": [
              {
                "left": "1re phase : son seul",
                "right": "Pas de salivation"
              },
              {
                "left": "2e phase : viande seule",
                "right": "Salivation naturelle"
              },
              {
                "left": "3e phase : son puis viande, répétés",
                "right": "Association des deux stimuli"
              },
              {
                "left": "4e phase : son seul",
                "right": "Le chien salive"
              }
            ],
            "explanation": "Au début, le son seul ne fait pas saliver le chien, alors que la viande le fait. On répète ensuite l'association son puis viande. À la fin, le son seul suffit à déclencher la salivation : la répétition de l'association a créé un réflexe conditionnel."
          }
        }
      ],
      "exercises": [
        {
          "id": "terminale_d_svt_l01_reflexe_conditionnel_p01_q1",
          "type": "mcq",
          "prompt": "À la 1ère phase de l’expérience de Pavlov (son de métronome seul), le chien :",
          "options": [
            "Salive abondamment",
            "Ne salive pas",
            "Salive un peu puis s’arrête",
            "Aboie sans saliver"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Le résultat indiqué dans la leçon est clair : à la 1ère phase, le chien ne salive pas au son du métronome."
        },
        {
          "id": "terminale_d_svt_l01_reflexe_conditionnel_p01_q2",
          "type": "mcq",
          "prompt": "À la 2ème phase (viande seule), le chien :",
          "options": [
            "Ne salive pas",
            "Dresse seulement les oreilles",
            "Salive",
            "Refuse la viande"
          ],
          "correctAnswerIndex": 2,
          "explanation": "La viande placée dans la gueule du chien déclenche la salivation : c’est le réflexe inné de salivation."
        },
        {
          "id": "terminale_d_svt_l01_reflexe_conditionnel_p01_q3",
          "type": "mcq",
          "prompt": "La 3ème phase de l’expérience consiste à :",
          "options": [
            "Présenter le son seul, une seule fois",
            "Associer le son puis la viande, plusieurs fois",
            "Donner la viande sans aucun son",
            "Supprimer toute stimulation"
          ],
          "correctAnswerIndex": 1,
          "explanation": "L’association son plus viande, répétée plusieurs fois, est la phase d’apprentissage du conditionnement."
        },
        {
          "id": "terminale_d_svt_l01_reflexe_conditionnel_p01_q4",
          "type": "mcq",
          "prompt": "À la 4ème phase (son seul, après apprentissage), le chien :",
          "options": [
            "Ne salive toujours pas",
            "Salive seulement si la viande est visible",
            "Attend la viande sans saliver",
            "Salive au son seul"
          ],
          "correctAnswerIndex": 3,
          "explanation": "Après l’apprentissage, le son seul provoque la salivation : le conditionnement est installé."
        },
        {
          "id": "terminale_d_svt_l01_reflexe_conditionnel_p01_q5",
          "type": "mcq",
          "prompt": "Entre la 1ère phase (son seul sans salivation) et la 4ème phase (son seul avec salivation), il y a eu :",
          "options": [
            "Une seule présentation de la viande",
            "L’association répétée du son et de la viande",
            "Un changement de son",
            "Une opération du chien"
          ],
          "correctAnswerIndex": 1,
          "explanation": "C’est la répétition de l’association des deux stimuli qui transforme la réponse au son seul."
        },
        {
          "id": "terminale_d_svt_l01_reflexe_conditionnel_p01_q6",
          "type": "mcq",
          "prompt": "Quel comportement est un exemple de réflexe conditionnel, acquis avec le temps ?",
          "options": [
            "La salivation devant la viande",
            "Le retrait de la main devant une flamme",
            "La conduite automobile apprise avec le temps",
            "La contraction de la pupille à la lumière"
          ],
          "correctAnswerIndex": 2,
          "explanation": "La situation cite la conduite, la nage, l’écriture et la lecture comme des comportements apparus avec le temps, qualifiés de réflexes conditionnels."
        },
        {
          "id": "terminale_d_svt_l01_reflexe_conditionnel_p01_relier",
          "type": "match",
          "prompt": "Expérience de Pavlov sur le chien : relie chaque phase à son résultat.",
          "pairs": [
            {
              "left": "1re phase : son seul",
              "right": "Pas de salivation"
            },
            {
              "left": "2e phase : viande seule",
              "right": "Salivation naturelle"
            },
            {
              "left": "3e phase : son puis viande, répétés",
              "right": "Association des deux stimuli"
            },
            {
              "left": "4e phase : son seul",
              "right": "Le chien salive"
            }
          ],
          "explanation": "Au début, le son seul ne fait pas saliver le chien, alors que la viande le fait. On répète ensuite l'association son puis viande. À la fin, le son seul suffit à déclencher la salivation : la répétition de l'association a créé un réflexe conditionnel."
        }
      ]
    },
    {
      "id": "terminale_d_svt_l01_reflexe_conditionnel_p02",
      "order": 2,
      "title": "Stimulus neutre, stimulus absolu et stimulus conditionnel",
      "summary": "Distinguer les trois types de stimulus et le réflexe inné du réflexe conditionnel.",
      "conceptExplanation": "À la 1ère phase, le son est inefficace : il n’a aucune action sur les glandes salivaires, c’est un stimulus neutre.\nÀ la 2ème phase, la viande agit sur les glandes salivaires : c’est un réflexe inné ou réflexe inconditionnel, et la viande est un stimulus inconditionnel ou stimulus absolu.\nÀ la 4ème phase, le son devient un stimulus conditionnel et la salivation obtenue est un réflexe conditionnel ou réflexe acquis.\nUn réflexe conditionnel est une réaction déclenchée par un stimulus qui n’a pas habituellement d’action sur la fonction considérée ; il se met en place à la suite d’un apprentissage.",
      "keyRule": "Neutre au départ, absolu par nature, conditionnel après apprentissage : le statut d’un stimulus se lit dans la réponse qu’il déclenche.",
      "formulas": [],
      "workedExample": {
        "title": "Définir stimulus conditionnel et réflexe conditionnel",
        "statement": "Définis les notions de stimulus conditionnel et de réflexe conditionnel.",
        "methodSteps": [
          "Un stimulus conditionnel est un stimulus qui, neutre au départ, provoque une réaction réflexe après apprentissage.",
          "Un réflexe conditionnel ou réflexe acquis est une réaction déclenchée par un stimulus qui n’a habituellement pas d’action sur la fonction considérée, par exemple la salivation.",
          "Les deux notions supposent donc un apprentissage préalable."
        ],
        "conclusion": "Un stimulus conditionnel est un stimulus d'abord neutre qui, après avoir été associé plusieurs fois à un stimulus absolu, déclenche seul la réponse. Un réflexe conditionnel est une réaction acquise par apprentissage, déclenchée par ce stimulus conditionnel."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "definition",
          "stepTitle": "Le stimulus neutre",
          "stepTheme": "Le stimulus neutre",
          "stepBadge": "Le stimulus neutre",
          "paragraphText": "• Stimulus neutre : stimulus inefficace, qui n’a aucune action sur la fonction considérée.\nDans l’expérience de Pavlov, le son du métronome est neutre au départ car il ne déclenche pas la salivation.",
          "exercise": {
            "id": "terminale_d_svt_l01_reflexe_conditionnel_p02_q1",
            "type": "mcq",
            "prompt": "Un stimulus neutre est un stimulus qui :",
            "options": [
              "Déclenche toujours la réponse attendue",
              "Est fabriqué par l’expérimentateur",
              "N’a aucune action sur la fonction considérée",
              "Devient absolu après apprentissage"
            ],
            "correctAnswerIndex": 2,
            "explanation": "Le son ne salive pas au départ car il est inefficace sur les glandes salivaires : c’est la définition du stimulus neutre dans la leçon."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "definition",
          "stepTitle": "Le stimulus absolu ou inconditionnel",
          "stepTheme": "Le stimulus absolu ou inconditionnel",
          "stepBadge": "Le stimulus absolu ou inconditionnel",
          "paragraphText": "• Stimulus absolu (ou stimulus inconditionnel) : stimulus efficace qui déclenche naturellement la réponse.\nLa viande est le stimulus absolu du réflexe de salivation.",
          "exercise": {
            "id": "terminale_d_svt_l01_reflexe_conditionnel_p02_q2",
            "type": "mcq",
            "prompt": "La viande, dans le réflexe de salivation, est :",
            "options": [
              "Un stimulus neutre",
              "Un stimulus conditionnel",
              "Un effecteur",
              "Un stimulus absolu ou inconditionnel"
            ],
            "correctAnswerIndex": 3,
            "explanation": "La viande agit naturellement sur les glandes salivaires : c’est un stimulus inconditionnel, dit aussi stimulus absolu."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "definition",
          "stepTitle": "Le réflexe inné ou inconditionnel",
          "stepTheme": "Le réflexe inné ou inconditionnel",
          "stepBadge": "Le réflexe inné ou inconditionnel",
          "paragraphText": "• Réflexe inné (ou réflexe inconditionnel) : réaction naturelle déclenchée par le stimulus absolu, sans apprentissage.\nLa salivation provoquée par la viande dans la gueule du chien en est l’exemple de la leçon.",
          "exercise": {
            "id": "terminale_d_svt_l01_reflexe_conditionnel_p02_q3",
            "type": "mcq",
            "prompt": "Le réflexe inné se distingue parce qu’il :",
            "options": [
              "Nécessite un long apprentissage",
              "Se produit naturellement, sans apprentissage, sous l’effet du stimulus absolu",
              "Disparaît dès la première répétition",
              "Fait intervenir un stimulus neutre"
            ],
            "correctAnswerIndex": 1,
            "explanation": "La salivation à la viande est présente dès le départ, sans apprentissage : c’est un réflexe inné ou inconditionnel."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "definition",
          "stepTitle": "Le stimulus conditionnel et le réflexe acquis",
          "stepTheme": "Le stimulus conditionnel et le réflexe acquis",
          "stepBadge": "Le stimulus conditionnel et le réflexe acquis",
          "paragraphText": "• Stimulus conditionnel : stimulus neutre au départ qui, après apprentissage, provoque une réaction réflexe.\nLa réaction obtenue est un réflexe conditionnel ou réflexe acquis.",
          "exercise": {
            "id": "terminale_d_svt_l01_reflexe_conditionnel_p02_q4",
            "type": "mcq",
            "prompt": "Après apprentissage, le son du métronome est devenu :",
            "options": [
              "Un stimulus absolu",
              "Un stimulus neutre",
              "Un stimulus conditionnel",
              "Un centre nerveux"
            ],
            "correctAnswerIndex": 2,
            "explanation": "Le son, neutre au départ, provoque la salivation après apprentissage : il est devenu un stimulus conditionnel."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "piege",
          "stepTitle": "Le même son change de statut",
          "stepTheme": "Le même son change de statut",
          "stepBadge": "Le même son change de statut",
          "paragraphText": "Piège : le son n’est pas conditionnel par nature.\nIl est neutre avant l’apprentissage et ne devient conditionnel qu’après l’association répétée avec le stimulus absolu.",
          "exercise": {
            "id": "terminale_d_svt_l01_reflexe_conditionnel_p02_q5",
            "type": "mcq",
            "prompt": "Le son du métronome est un stimulus conditionnel :",
            "options": [
              "Dès la première écoute",
              "Seulement après l’apprentissage par association avec la viande",
              "Uniquement quand la viande est présente",
              "Chez tous les chiens sans exception et sans dressage"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Le statut conditionnel s’acquiert : il suppose l’association répétée du son avec le stimulus absolu."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "exemple",
          "stepTitle": "À quoi sert le réflexe conditionnel",
          "stepTheme": "À quoi sert le réflexe conditionnel",
          "stepBadge": "À quoi sert le réflexe conditionnel",
          "paragraphText": "D’après la leçon, le réflexe conditionnel permet le dressage des animaux.\nIl développe aussi l’automatisme et l’éducation.",
          "exercise": {
            "id": "terminale_d_svt_l01_reflexe_conditionnel_p02_q6",
            "type": "mcq",
            "prompt": "D’après la leçon, le réflexe conditionnel permet notamment :",
            "options": [
              "De supprimer les réflexes innés",
              "D’arrêter la salivation",
              "Le dressage des animaux et le développement de l’automatisme",
              "De remplacer les organes des sens"
            ],
            "correctAnswerIndex": 2,
            "explanation": "La leçon indique que le réflexe conditionnel permet le dressage des animaux, développe l’automatisme et développe l’éducation."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier les types de stimuli",
          "stepTheme": "Retenir : relier les types de stimuli",
          "stepBadge": "Retenir : relier les types de stimuli",
          "paragraphText": "Le statut d'un stimulus dépend de la réponse qu'il déclenche.\nAvant de continuer, vérifie que tu sais relier chaque mot à sa définition, de tête.",
          "exercise": {
            "id": "terminale_d_svt_l01_reflexe_conditionnel_p02_relier",
            "type": "match",
            "prompt": "Stimuli et réflexes : relie chaque mot à ce qui lui correspond.",
            "pairs": [
              {
                "left": "Stimulus neutre",
                "right": "Sans action sur la fonction étudiée"
              },
              {
                "left": "Stimulus absolu",
                "right": "Déclenche naturellement la réponse"
              },
              {
                "left": "Stimulus conditionnel",
                "right": "Efficace après apprentissage"
              },
              {
                "left": "Réflexe inné",
                "right": "Réponse naturelle, sans apprentissage"
              }
            ],
            "explanation": "Un stimulus neutre (le son au départ) n'a aucune action. Un stimulus absolu (la viande) déclenche naturellement la réponse : c'est le réflexe inné. Après apprentissage, le stimulus neutre devient conditionnel et déclenche un réflexe acquis."
          }
        }
      ],
      "exercises": [
        {
          "id": "terminale_d_svt_l01_reflexe_conditionnel_p02_q1",
          "type": "mcq",
          "prompt": "Un stimulus neutre est un stimulus qui :",
          "options": [
            "Déclenche toujours la réponse attendue",
            "Est fabriqué par l’expérimentateur",
            "N’a aucune action sur la fonction considérée",
            "Devient absolu après apprentissage"
          ],
          "correctAnswerIndex": 2,
          "explanation": "Le son ne salive pas au départ car il est inefficace sur les glandes salivaires : c’est la définition du stimulus neutre dans la leçon."
        },
        {
          "id": "terminale_d_svt_l01_reflexe_conditionnel_p02_q2",
          "type": "mcq",
          "prompt": "La viande, dans le réflexe de salivation, est :",
          "options": [
            "Un stimulus neutre",
            "Un stimulus conditionnel",
            "Un effecteur",
            "Un stimulus absolu ou inconditionnel"
          ],
          "correctAnswerIndex": 3,
          "explanation": "La viande agit naturellement sur les glandes salivaires : c’est un stimulus inconditionnel, dit aussi stimulus absolu."
        },
        {
          "id": "terminale_d_svt_l01_reflexe_conditionnel_p02_q3",
          "type": "mcq",
          "prompt": "Le réflexe inné se distingue parce qu’il :",
          "options": [
            "Nécessite un long apprentissage",
            "Se produit naturellement, sans apprentissage, sous l’effet du stimulus absolu",
            "Disparaît dès la première répétition",
            "Fait intervenir un stimulus neutre"
          ],
          "correctAnswerIndex": 1,
          "explanation": "La salivation à la viande est présente dès le départ, sans apprentissage : c’est un réflexe inné ou inconditionnel."
        },
        {
          "id": "terminale_d_svt_l01_reflexe_conditionnel_p02_q4",
          "type": "mcq",
          "prompt": "Après apprentissage, le son du métronome est devenu :",
          "options": [
            "Un stimulus absolu",
            "Un stimulus neutre",
            "Un stimulus conditionnel",
            "Un centre nerveux"
          ],
          "correctAnswerIndex": 2,
          "explanation": "Le son, neutre au départ, provoque la salivation après apprentissage : il est devenu un stimulus conditionnel."
        },
        {
          "id": "terminale_d_svt_l01_reflexe_conditionnel_p02_q5",
          "type": "mcq",
          "prompt": "Le son du métronome est un stimulus conditionnel :",
          "options": [
            "Dès la première écoute",
            "Seulement après l’apprentissage par association avec la viande",
            "Uniquement quand la viande est présente",
            "Chez tous les chiens sans exception et sans dressage"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Le statut conditionnel s’acquiert : il suppose l’association répétée du son avec le stimulus absolu."
        },
        {
          "id": "terminale_d_svt_l01_reflexe_conditionnel_p02_q6",
          "type": "mcq",
          "prompt": "D’après la leçon, le réflexe conditionnel permet notamment :",
          "options": [
            "De supprimer les réflexes innés",
            "D’arrêter la salivation",
            "Le dressage des animaux et le développement de l’automatisme",
            "De remplacer les organes des sens"
          ],
          "correctAnswerIndex": 2,
          "explanation": "La leçon indique que le réflexe conditionnel permet le dressage des animaux, développe l’automatisme et développe l’éducation."
        },
        {
          "id": "terminale_d_svt_l01_reflexe_conditionnel_p02_relier",
          "type": "match",
          "prompt": "Stimuli et réflexes : relie chaque mot à ce qui lui correspond.",
          "pairs": [
            {
              "left": "Stimulus neutre",
              "right": "Sans action sur la fonction étudiée"
            },
            {
              "left": "Stimulus absolu",
              "right": "Déclenche naturellement la réponse"
            },
            {
              "left": "Stimulus conditionnel",
              "right": "Efficace après apprentissage"
            },
            {
              "left": "Réflexe inné",
              "right": "Réponse naturelle, sans apprentissage"
            }
          ],
          "explanation": "Un stimulus neutre (le son au départ) n'a aucune action. Un stimulus absolu (la viande) déclenche naturellement la réponse : c'est le réflexe inné. Après apprentissage, le stimulus neutre devient conditionnel et déclenche un réflexe acquis."
        }
      ]
    },
    {
      "id": "terminale_d_svt_l01_reflexe_conditionnel_p03",
      "order": 3,
      "title": "Le mécanisme : la nouvelle liaison nerveuse et le trajet de l’influx",
      "summary": "Expliquer la création d’une liaison entre l’aire auditive et l’aire gustative et le trajet de l’influx nerveux.",
      "conceptExplanation": "L’aliment est un excitant naturel qui stimule les terminaisons nerveuses de la langue ; l’influx qui en résulte est transmis au centre de salivation qui déclenche la libération de la salive par les glandes salivaires.\nLorsqu’on associe le son à la viande, il s’établit une nouvelle liaison entre l’aire auditive et l’aire gustative.\nCette nouvelle liaison permet au son de stimuler l’aire gustative puis de provoquer la sécrétion salivaire.\nLes organes intervenant sont : un récepteur sensitif comme l’oreille, le cerveau et la moelle épinière comme centres nerveux, et les glandes salivaires comme effecteurs.",
      "keyRule": "Le cœur du mécanisme est la nouvelle liaison nerveuse entre l’aire du stimulus neutre et l’aire du stimulus absolu, dans les hémisphères cérébraux.",
      "formulas": [],
      "workedExample": {
        "title": "Classer les structures du trajet de l'influx",
        "statement": "Classe les éléments suivants selon leur rôle dans le réflexe conditionnel (récepteur, voies nerveuses, centres nerveux, effecteur) : oreille interne, neurone d’association, nouvelle liaison nerveuse, neurone moteur, neurone sensitif, aire auditive, bulbe rachidien, aire gustative, glandes salivaires.",
        "methodSteps": [
          "Récepteur : l’oreille interne capte le son.",
          "Structures nerveuses : neurone d’association, nouvelle liaison nerveuse, neurone moteur et neurone sensitif assurent la transmission.",
          "Centres nerveux : aire auditive, bulbe rachidien et aire gustative traitent le message.",
          "Effecteur : les glandes salivaires produisent la réponse, la salive."
        ],
        "conclusion": "Récepteur : l'oreille interne. Conducteurs : le neurone sensitif, la nouvelle liaison nerveuse, le neurone d'association et le neurone moteur. Centres : l'aire auditive, l'aire gustative et le bulbe rachidien. Effecteur : les glandes salivaires."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "definition",
          "stepTitle": "La nouvelle liaison nerveuse",
          "stepTheme": "La nouvelle liaison nerveuse",
          "stepBadge": "La nouvelle liaison nerveuse",
          "paragraphText": "• Nouvelle liaison nerveuse : liaison qui s’établit, pendant l’apprentissage, entre l’aire auditive et l’aire gustative.\nElle permet ensuite au son de stimuler l’aire gustative et de provoquer la sécrétion salivaire.",
          "exercise": {
            "id": "terminale_d_svt_l01_reflexe_conditionnel_p03_q1",
            "type": "mcq",
            "prompt": "La nouvelle liaison créée pendant l’apprentissage relie :",
            "options": [
              "L’oreille aux glandes salivaires",
              "L’aire auditive à l’aire gustative",
              "La moelle épinière à la langue",
              "Le bulbe rachidien à l’oreille"
            ],
            "correctAnswerIndex": 1,
            "explanation": "La leçon précise qu’il s’établit une nouvelle liaison entre l’aire auditive et l’aire gustative."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "propriete",
          "stepTitle": "Le trajet dans le réflexe inné de salivation",
          "stepTheme": "Le trajet dans le réflexe inné de salivation",
          "stepBadge": "Le trajet dans le réflexe inné de salivation",
          "paragraphText": "L’aliment stimule les terminaisons nerveuses de la langue.\nL’influx résultant est transmis au centre de salivation, qui déclenche la libération de la salive par les glandes salivaires.",
          "exercise": {
            "id": "terminale_d_svt_l01_reflexe_conditionnel_p03_q2",
            "type": "mcq",
            "prompt": "Dans le réflexe inné de salivation, l’influx né sur la langue est transmis :",
            "options": [
              "Directement aux glandes salivaires sans centre",
              "Au centre de salivation, qui déclenche la libération de la salive",
              "À l’aire auditive",
              "À l’aire visuelle"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Le centre de salivation reçoit l’influx venu de la langue et commande la sécrétion par les glandes salivaires."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "definition",
          "stepTitle": "Récepteur, centres et effecteur",
          "stepTheme": "Récepteur, centres et effecteur",
          "stepBadge": "Récepteur, centres et effecteur",
          "paragraphText": "Dans le réflexe conditionnel de salivation, les organes cités par la leçon sont :\n• Récepteur sensitif : l’oreille.\n• Centres nerveux : le cerveau et la moelle épinière, relais entre le cerveau et l’effecteur.\n• Effecteurs : les glandes salivaires.",
          "exercise": {
            "id": "terminale_d_svt_l01_reflexe_conditionnel_p03_q3",
            "type": "mcq",
            "prompt": "Dans le réflexe conditionnel de salivation de Pavlov, l’effecteur est :",
            "options": [
              "L’oreille",
              "Le cerveau",
              "La moelle épinière",
              "Les glandes salivaires"
            ],
            "correctAnswerIndex": 3,
            "explanation": "Les glandes salivaires produisent la réponse, la salive : ce sont les effecteurs, l’oreille étant le récepteur."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "methode",
          "stepTitle": "Le trajet de l’influx",
          "stepTheme": "Le trajet de l’influx",
          "stepBadge": "Le trajet de l’influx",
          "paragraphText": "Méthode : suivre le message du récepteur vers l’effecteur en passant par les centres.\nPour le son devenu conditionnel : oreille, aire auditive, nouvelle liaison, aire gustative, centre salivaire, puis glandes salivaires.",
          "exercise": {
            "id": "terminale_d_svt_l01_reflexe_conditionnel_p03_q4",
            "type": "mcq",
            "prompt": "Dans le trajet du réflexe conditionnel auditif, le message passe, après l’aire auditive, par :",
            "options": [
              "La nouvelle liaison vers l’aire gustative",
              "Directement les glandes salivaires sans relais",
              "L’aire visuelle",
              "La langue"
            ],
            "correctAnswerIndex": 0,
            "explanation": "C’est la nouvelle liaison entre l’aire auditive et l’aire gustative qui permet au son de déclencher la salivation."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "piege",
          "stepTitle": "Le centre salivaire est dans le bulbe",
          "stepTheme": "Le centre salivaire est dans le bulbe",
          "stepBadge": "Le centre salivaire est dans le bulbe",
          "paragraphText": "Piège : confondre le lieu de la nouvelle liaison et le centre de salivation.\nLa nouvelle liaison se forme dans les hémisphères cérébraux, entre les aires, tandis que le centre salivaire est situé dans le bulbe rachidien.",
          "exercise": {
            "id": "terminale_d_svt_l01_reflexe_conditionnel_p03_q5",
            "type": "mcq",
            "prompt": "Le centre nerveux de la salivation, par lequel la nourriture agit sur les glandes salivaires, est situé :",
            "options": [
              "Dans l’oreille",
              "Dans la glande salivaire",
              "Dans le bulbe",
              "Dans la langue"
            ],
            "correctAnswerIndex": 2,
            "explanation": "La nourriture agit sur les glandes salivaires par l'intermédiaire du centre salivaire, situé dans le bulbe rachidien."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "exemple",
          "stepTitle": "Le cas du sifflet",
          "stepTheme": "Le cas du sifflet",
          "stepBadge": "Le cas du sifflet",
          "paragraphText": "Exemple : pour un chien, la nourriture est un stimulus absolu et un sifflet un stimulus neutre.\nAprès association répétée, le sifflet seul fait saliver le chien grâce à la nouvelle liaison devenue fonctionnelle.",
          "exercise": {
            "id": "terminale_d_svt_l01_reflexe_conditionnel_p03_q6",
            "type": "mcq",
            "prompt": "Un chien a été conditionné en associant plusieurs fois un sifflet (stimulus neutre) à la nourriture. Désormais, le sifflet seul le fait saliver. Cela signifie que :",
            "options": [
              "Le sifflet est devenu un stimulus absolu",
              "La nouvelle liaison entre l’aire auditive et l’aire gustative est fonctionnelle",
              "Le chien a faim à chaque sifflement sans apprentissage",
              "Les glandes salivaires fonctionnent seules"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Le sifflet seul fait saliver car une nouvelle liaison nerveuse, entre l'aire auditive et l'aire gustative, est devenue fonctionnelle."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier le trajet de l'influx",
          "stepTheme": "Retenir : relier le trajet de l'influx",
          "stepBadge": "Retenir : relier le trajet de l'influx",
          "paragraphText": "Le réflexe conditionnel repose sur une nouvelle liaison dans le cerveau.\nAvant de continuer, vérifie que tu sais relier chaque élément à ce qui lui correspond, de tête.",
          "exercise": {
            "id": "terminale_d_svt_l01_reflexe_conditionnel_p03_relier",
            "type": "match",
            "prompt": "Mécanisme du réflexe conditionnel de salivation au son : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "Récepteur du son",
                "right": "L'oreille"
              },
              {
                "left": "Nouvelle liaison nerveuse",
                "right": "Entre aire auditive et aire gustative"
              },
              {
                "left": "Centre de salivation",
                "right": "Dans le bulbe rachidien"
              },
              {
                "left": "Effecteur",
                "right": "Les glandes salivaires"
              }
            ],
            "explanation": "Le son est capté par l'oreille. Pendant l'apprentissage, une nouvelle liaison nerveuse se crée dans les hémisphères cérébraux entre l'aire auditive et l'aire gustative. Le message gagne le centre de salivation du bulbe, qui commande les glandes salivaires."
          }
        }
      ],
      "exercises": [
        {
          "id": "terminale_d_svt_l01_reflexe_conditionnel_p03_q1",
          "type": "mcq",
          "prompt": "La nouvelle liaison créée pendant l’apprentissage relie :",
          "options": [
            "L’oreille aux glandes salivaires",
            "L’aire auditive à l’aire gustative",
            "La moelle épinière à la langue",
            "Le bulbe rachidien à l’oreille"
          ],
          "correctAnswerIndex": 1,
          "explanation": "La leçon précise qu’il s’établit une nouvelle liaison entre l’aire auditive et l’aire gustative."
        },
        {
          "id": "terminale_d_svt_l01_reflexe_conditionnel_p03_q2",
          "type": "mcq",
          "prompt": "Dans le réflexe inné de salivation, l’influx né sur la langue est transmis :",
          "options": [
            "Directement aux glandes salivaires sans centre",
            "Au centre de salivation, qui déclenche la libération de la salive",
            "À l’aire auditive",
            "À l’aire visuelle"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Le centre de salivation reçoit l’influx venu de la langue et commande la sécrétion par les glandes salivaires."
        },
        {
          "id": "terminale_d_svt_l01_reflexe_conditionnel_p03_q3",
          "type": "mcq",
          "prompt": "Dans le réflexe conditionnel de salivation de Pavlov, l’effecteur est :",
          "options": [
            "L’oreille",
            "Le cerveau",
            "La moelle épinière",
            "Les glandes salivaires"
          ],
          "correctAnswerIndex": 3,
          "explanation": "Les glandes salivaires produisent la réponse, la salive : ce sont les effecteurs, l’oreille étant le récepteur."
        },
        {
          "id": "terminale_d_svt_l01_reflexe_conditionnel_p03_q4",
          "type": "mcq",
          "prompt": "Dans le trajet du réflexe conditionnel auditif, le message passe, après l’aire auditive, par :",
          "options": [
            "La nouvelle liaison vers l’aire gustative",
            "Directement les glandes salivaires sans relais",
            "L’aire visuelle",
            "La langue"
          ],
          "correctAnswerIndex": 0,
          "explanation": "C’est la nouvelle liaison entre l’aire auditive et l’aire gustative qui permet au son de déclencher la salivation."
        },
        {
          "id": "terminale_d_svt_l01_reflexe_conditionnel_p03_q5",
          "type": "mcq",
          "prompt": "Le centre nerveux de la salivation, par lequel la nourriture agit sur les glandes salivaires, est situé :",
          "options": [
            "Dans l’oreille",
            "Dans la glande salivaire",
            "Dans le bulbe",
            "Dans la langue"
          ],
          "correctAnswerIndex": 2,
          "explanation": "La nourriture agit sur les glandes salivaires par l'intermédiaire du centre salivaire, situé dans le bulbe rachidien."
        },
        {
          "id": "terminale_d_svt_l01_reflexe_conditionnel_p03_q6",
          "type": "mcq",
          "prompt": "Un chien a été conditionné en associant plusieurs fois un sifflet (stimulus neutre) à la nourriture. Désormais, le sifflet seul le fait saliver. Cela signifie que :",
          "options": [
            "Le sifflet est devenu un stimulus absolu",
            "La nouvelle liaison entre l’aire auditive et l’aire gustative est fonctionnelle",
            "Le chien a faim à chaque sifflement sans apprentissage",
            "Les glandes salivaires fonctionnent seules"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Le sifflet seul fait saliver car une nouvelle liaison nerveuse, entre l'aire auditive et l'aire gustative, est devenue fonctionnelle."
        },
        {
          "id": "terminale_d_svt_l01_reflexe_conditionnel_p03_relier",
          "type": "match",
          "prompt": "Mécanisme du réflexe conditionnel de salivation au son : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "Récepteur du son",
              "right": "L'oreille"
            },
            {
              "left": "Nouvelle liaison nerveuse",
              "right": "Entre aire auditive et aire gustative"
            },
            {
              "left": "Centre de salivation",
              "right": "Dans le bulbe rachidien"
            },
            {
              "left": "Effecteur",
              "right": "Les glandes salivaires"
            }
          ],
          "explanation": "Le son est capté par l'oreille. Pendant l'apprentissage, une nouvelle liaison nerveuse se crée dans les hémisphères cérébraux entre l'aire auditive et l'aire gustative. Le message gagne le centre de salivation du bulbe, qui commande les glandes salivaires."
        }
      ]
    },
    {
      "id": "terminale_d_svt_l01_reflexe_conditionnel_p04",
      "order": 4,
      "title": "Les conditions de mise en place du réflexe conditionnel",
      "summary": "Énumérer les conditions nécessaires : hémisphères, organes intègres, vigilance, stimuli efficaces et ordre de présentation.",
      "conceptExplanation": "La mise en place du réflexe conditionnel nécessite certaines conditions : la présence des hémisphères cérébraux de l’animal ; des organes intègres, en bon état ; l’état de vigilance de l’animal, avec absence de stress et de gêne ; l’efficacité des stimuli, intéressants, précis et doux ; l’ordre de présentation des stimuli, le stimulus neutre choisi devant précéder le stimulus absolu.\nLe réflexe conditionnel, une fois installé, doit être entretenu pour éviter sa disparition ou extinction, car il n’est pas immuable ou définitif.\nLes activités d’application confirment que la mise en place nécessite obligatoirement le cerveau et que les aires intervenantes sont dans les hémisphères cérébraux.",
      "keyRule": "Sans cerveau fonctionnel, sans organes intègres et sans ordre neutre puis absolu, pas de conditionnement durable.",
      "formulas": [],
      "workedExample": {
        "title": "Vrai ou faux sur les conditions du réflexe conditionnel",
        "statement": "Vérifie ces trois affirmations : un stimulus neutre n'apporte pas naturellement la réponse attendue ; le réflexe conditionnel est toujours obtenu à la suite d'un apprentissage ; la mise en place du réflexe conditionnel nécessite obligatoirement le cerveau.",
        "methodSteps": [
          "Un stimulus neutre n’apporte pas naturellement la réponse que l’on attend .",
          "Le réflexe conditionnel est toujours obtenu à la suite d’un apprentissage : proposition retenue.",
          "La mise en place du réflexe conditionnel nécessite obligatoirement le cerveau et ses aires sont dans les hémisphères cérébraux : propositions retenues."
        ],
        "conclusion": "Les trois affirmations sont vraies : un stimulus neutre ne provoque pas seul la réponse ; le réflexe conditionnel est acquis par apprentissage ; sa mise en place exige les hémisphères cérébraux, où se forme la nouvelle liaison."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "definition",
          "stepTitle": "La présence des hémisphères cérébraux",
          "stepTheme": "La présence des hémisphères cérébraux",
          "stepBadge": "La présence des hémisphères cérébraux",
          "paragraphText": "Première condition citée par la leçon : la présence des hémisphères cérébraux de l’animal.\nC’est là que se trouvent les aires reliées par la nouvelle liaison nerveuse.",
          "exercise": {
            "id": "terminale_d_svt_l01_reflexe_conditionnel_p04_q1",
            "type": "mcq",
            "prompt": "La mise en place du réflexe conditionnel nécessite obligatoirement :",
            "options": [
              "La moelle épinière seule",
              "Le cerveau, avec ses hémisphères cérébraux",
              "Aucun centre nerveux",
              "Uniquement les glandes salivaires"
            ],
            "correctAnswerIndex": 1,
            "explanation": "La nouvelle liaison se forme entre des aires des hémisphères cérébraux : le cerveau est indispensable."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "propriete",
          "stepTitle": "Des organes intègres et un animal vigilant",
          "stepTheme": "Des organes intègres et un animal vigilant",
          "stepBadge": "Des organes intègres et un animal vigilant",
          "paragraphText": "Autres conditions de la leçon : des organes intègres, en bon état.\nL’animal doit aussi être en état de vigilance, sans stress ni gêne.",
          "exercise": {
            "id": "terminale_d_svt_l01_reflexe_conditionnel_p04_q2",
            "type": "mcq",
            "prompt": "Parmi ces propositions, laquelle est une condition de mise en place d'un réflexe conditionnel chez un animal ?",
            "options": [
              "L’animal doit être endormi",
              "L’animal doit être stressé pour mieux apprendre",
              "Les organes doivent être intègres et l’animal vigilant, sans stress",
              "Les stimuli doivent être douloureux"
            ],
            "correctAnswerIndex": 2,
            "explanation": "La leçon exige des organes intègres et l’état de vigilance de l’animal, avec absence de stress et de gêne."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "methode",
          "stepTitle": "L’ordre de présentation des stimuli",
          "stepTheme": "L’ordre de présentation des stimuli",
          "stepBadge": "L’ordre de présentation des stimuli",
          "paragraphText": "Condition d’ordre : le stimulus neutre choisi doit précéder le stimulus absolu.\nDans l’expérience de Pavlov, on fait donc écouter le son avant de donner la viande.",
          "exercise": {
            "id": "terminale_d_svt_l01_reflexe_conditionnel_p04_q3",
            "type": "mcq",
            "prompt": "Pour conditionner le chien, le stimulus neutre doit être présenté :",
            "options": [
              "Après le stimulus absolu",
              "En même temps, sans ordre précis",
              "Avant le stimulus absolu",
              "Seulement après la salivation"
            ],
            "correctAnswerIndex": 2,
            "explanation": "La leçon impose que le stimulus neutre précède le stimulus absolu pendant l’apprentissage."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "propriete",
          "stepTitle": "L’efficacité des stimuli",
          "stepTheme": "L’efficacité des stimuli",
          "stepBadge": "L’efficacité des stimuli",
          "paragraphText": "Les stimuli utilisés doivent être efficaces : intéressants, précis et doux.\nUn stimulus absolu provoque toujours une réaction, quelle que soit la période d'apprentissage.",
          "exercise": {
            "id": "terminale_d_svt_l01_reflexe_conditionnel_p04_q4",
            "type": "mcq",
            "prompt": "D’après la leçon, les stimuli du conditionnement doivent être :",
            "options": [
              "Vagues et changeants à chaque essai",
              "Intéressants, précis et doux",
              "Toujours différents",
              "Présentés au hasard"
            ],
            "correctAnswerIndex": 1,
            "explanation": "L’efficacité des stimuli, intéressants, précis et doux, est l’une des conditions énumérées par la leçon."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "piege",
          "stepTitle": "Le stimulus neutre ne doit pas suivre l’absolu",
          "stepTheme": "Le stimulus neutre ne doit pas suivre l’absolu",
          "stepBadge": "Le stimulus neutre ne doit pas suivre l’absolu",
          "paragraphText": "Piège : affirmer que le stimulus neutre doit toujours suivre le stimulus absolu pendant le conditionnement.\nC'est faux : il doit le précéder, sinon l'association ne se fait pas dans le bon sens.",
          "exercise": {
            "id": "terminale_d_svt_l01_reflexe_conditionnel_p04_q5",
            "type": "mcq",
            "prompt": "L’affirmation « le stimulus neutre doit toujours suivre le stimulus absolu pendant le conditionnement » est :",
            "options": [
              "Vraie, c’est la règle de la leçon",
              "Fausse, le neutre doit précéder l’absolu",
              "Vraie seulement chez le chien",
              "Sans rapport avec le conditionnement"
            ],
            "correctAnswerIndex": 1,
            "explanation": "L'ordre correct est : stimulus neutre d'abord, stimulus absolu ensuite."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "exemple",
          "stepTitle": "Les organes sensoriels du conditionnement de Pavlov",
          "stepTheme": "Les organes sensoriels du conditionnement de Pavlov",
          "stepBadge": "Les organes sensoriels du conditionnement de Pavlov",
          "paragraphText": "Dans le conditionnement de salivation de Pavlov, deux organes sensoriels interviennent.\nLa langue perçoit la viande et l'oreille perçoit le son.",
          "exercise": {
            "id": "terminale_d_svt_l01_reflexe_conditionnel_p04_q6",
            "type": "mcq",
            "prompt": "Dans le réflexe acquis de salivation de Pavlov, les organes sensoriels qui interviennent sont :",
            "options": [
              "Le nez et la langue",
              "Le nez et l’oreille",
              "La langue et l’oreille",
              "Les yeux et la langue"
            ],
            "correctAnswerIndex": 2,
            "explanation": "La viande agit sur la langue (goût) et le son sur l'oreille : ce sont les deux organes sensoriels mis en jeu."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier les conditions du conditionnement",
          "stepTheme": "Retenir : relier les conditions du conditionnement",
          "stepBadge": "Retenir : relier les conditions du conditionnement",
          "paragraphText": "Un réflexe conditionnel ne s'installe que dans certaines conditions.\nAvant de continuer, vérifie que tu sais relier chaque élément à ce qui lui correspond, de tête.",
          "exercise": {
            "id": "terminale_d_svt_l01_reflexe_conditionnel_p04_relier",
            "type": "match",
            "prompt": "Conditions de mise en place du réflexe conditionnel : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "Siège des aires sensorielles",
                "right": "Les hémisphères cérébraux"
              },
              {
                "left": "Ordre des stimuli",
                "right": "Le neutre avant l'absolu"
              },
              {
                "left": "État de l'animal",
                "right": "Vigilant, sans stress"
              },
              {
                "left": "Qualité des stimuli",
                "right": "Intéressants, précis et doux"
              }
            ],
            "explanation": "Le conditionnement exige des hémisphères cérébraux présents, siège des aires sensorielles, et des organes intègres. L'animal doit être vigilant et sans stress. Le stimulus neutre doit précéder l'absolu, et les stimuli doivent être intéressants, précis et doux."
          }
        }
      ],
      "exercises": [
        {
          "id": "terminale_d_svt_l01_reflexe_conditionnel_p04_q1",
          "type": "mcq",
          "prompt": "La mise en place du réflexe conditionnel nécessite obligatoirement :",
          "options": [
            "La moelle épinière seule",
            "Le cerveau, avec ses hémisphères cérébraux",
            "Aucun centre nerveux",
            "Uniquement les glandes salivaires"
          ],
          "correctAnswerIndex": 1,
          "explanation": "La nouvelle liaison se forme entre des aires des hémisphères cérébraux : le cerveau est indispensable."
        },
        {
          "id": "terminale_d_svt_l01_reflexe_conditionnel_p04_q2",
          "type": "mcq",
          "prompt": "Parmi ces propositions, laquelle est une condition de mise en place d'un réflexe conditionnel chez un animal ?",
          "options": [
            "L’animal doit être endormi",
            "L’animal doit être stressé pour mieux apprendre",
            "Les organes doivent être intègres et l’animal vigilant, sans stress",
            "Les stimuli doivent être douloureux"
          ],
          "correctAnswerIndex": 2,
          "explanation": "La leçon exige des organes intègres et l’état de vigilance de l’animal, avec absence de stress et de gêne."
        },
        {
          "id": "terminale_d_svt_l01_reflexe_conditionnel_p04_q3",
          "type": "mcq",
          "prompt": "Pour conditionner le chien, le stimulus neutre doit être présenté :",
          "options": [
            "Après le stimulus absolu",
            "En même temps, sans ordre précis",
            "Avant le stimulus absolu",
            "Seulement après la salivation"
          ],
          "correctAnswerIndex": 2,
          "explanation": "La leçon impose que le stimulus neutre précède le stimulus absolu pendant l’apprentissage."
        },
        {
          "id": "terminale_d_svt_l01_reflexe_conditionnel_p04_q4",
          "type": "mcq",
          "prompt": "D’après la leçon, les stimuli du conditionnement doivent être :",
          "options": [
            "Vagues et changeants à chaque essai",
            "Intéressants, précis et doux",
            "Toujours différents",
            "Présentés au hasard"
          ],
          "correctAnswerIndex": 1,
          "explanation": "L’efficacité des stimuli, intéressants, précis et doux, est l’une des conditions énumérées par la leçon."
        },
        {
          "id": "terminale_d_svt_l01_reflexe_conditionnel_p04_q5",
          "type": "mcq",
          "prompt": "L’affirmation « le stimulus neutre doit toujours suivre le stimulus absolu pendant le conditionnement » est :",
          "options": [
            "Vraie, c’est la règle de la leçon",
            "Fausse, le neutre doit précéder l’absolu",
            "Vraie seulement chez le chien",
            "Sans rapport avec le conditionnement"
          ],
          "correctAnswerIndex": 1,
          "explanation": "L'ordre correct est : stimulus neutre d'abord, stimulus absolu ensuite."
        },
        {
          "id": "terminale_d_svt_l01_reflexe_conditionnel_p04_q6",
          "type": "mcq",
          "prompt": "Dans le réflexe acquis de salivation de Pavlov, les organes sensoriels qui interviennent sont :",
          "options": [
            "Le nez et la langue",
            "Le nez et l’oreille",
            "La langue et l’oreille",
            "Les yeux et la langue"
          ],
          "correctAnswerIndex": 2,
          "explanation": "La viande agit sur la langue (goût) et le son sur l'oreille : ce sont les deux organes sensoriels mis en jeu."
        },
        {
          "id": "terminale_d_svt_l01_reflexe_conditionnel_p04_relier",
          "type": "match",
          "prompt": "Conditions de mise en place du réflexe conditionnel : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "Siège des aires sensorielles",
              "right": "Les hémisphères cérébraux"
            },
            {
              "left": "Ordre des stimuli",
              "right": "Le neutre avant l'absolu"
            },
            {
              "left": "État de l'animal",
              "right": "Vigilant, sans stress"
            },
            {
              "left": "Qualité des stimuli",
              "right": "Intéressants, précis et doux"
            }
          ],
          "explanation": "Le conditionnement exige des hémisphères cérébraux présents, siège des aires sensorielles, et des organes intègres. L'animal doit être vigilant et sans stress. Le stimulus neutre doit précéder l'absolu, et les stimuli doivent être intéressants, précis et doux."
        }
      ]
    },
    {
      "id": "terminale_d_svt_l01_reflexe_conditionnel_p05",
      "order": 5,
      "title": "Extinction et caractéristiques du réflexe conditionnel",
      "summary": "Montrer, avec l’expérience de la souris, que le réflexe acquis est temporaire et non stéréotypé.",
      "conceptExplanation": "Exemple : une souris fléchit la patte sous l'effet d'un courant électrique, stimulus absolu, tandis que la lumière est un stimulus neutre.\nDu 5e au 9e essai, la lumière suivie du courant provoque la flexion : c'est la phase d'apprentissage, avec création d'une nouvelle liaison entre l'aire optique et l'aire motrice.\nDu 10e au 13e essai, la lumière seule provoque la flexion : la lumière est devenue un stimulus conditionnel.\nÀ partir du 14e essai, il n'y a plus de flexion car la liaison n'est pas entretenue et disparaît : c'est l'extinction.\nOn en dégage deux caractéristiques : le réflexe conditionnel est temporaire et il n'est pas stéréotypé.",
      "keyRule": "Un réflexe acquis non entretenu s’éteint : temporaire et non stéréotypé, voilà ses deux caractéristiques à retenir.",
      "formulas": [],
      "workedExample": {
        "title": "Analyser les essais de la souris",
        "statement": "Une souris fléchit la patte sous l’effet du courant électrique. Après des essais associant lumière puis courant, la lumière seule provoque la flexion, puis, aux derniers essais, ne la provoque plus. Explique la disparition finale de la réponse.",
        "methodSteps": [
          "La lumière est au départ un stimulus neutre et le courant un stimulus absolu.",
          "L’association répétée crée une nouvelle liaison entre l’aire optique et l’aire motrice : phase d’apprentissage.",
          "La lumière seule devient alors efficace : c’est le réflexe conditionnel installé.",
          "Aux essais 14 et 15, la liaison non entretenue disparaît : c’est l’extinction."
        ],
        "conclusion": "Sans renforcement par le courant, la nouvelle liaison entre l'aire optique et l'aire motrice n'est plus entretenue et disparaît : c'est l'extinction. Le réflexe conditionnel est donc temporaire et n'est pas stéréotypé."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "definition",
          "stepTitle": "L’extinction du réflexe conditionnel",
          "stepTheme": "L’extinction du réflexe conditionnel",
          "stepBadge": "L’extinction du réflexe conditionnel",
          "paragraphText": "• Extinction : disparition du réflexe conditionnel lorsque la nouvelle liaison n’est pas entretenue.\nDans l’expérience de la souris, à partir du 14e essai, la lumière seule ne provoque plus la flexion de la patte.",
          "exercise": {
            "id": "terminale_d_svt_l01_reflexe_conditionnel_p05_q1",
            "type": "mcq",
            "prompt": "L’extinction du réflexe conditionnel correspond à :",
            "options": [
              "Un renforcement du réflexe",
              "La disparition du réflexe faute d’entretien de la liaison",
              "L’apparition d’un nouveau stimulus absolu",
              "La destruction de l’effecteur"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Aux derniers essais, la liaison non entretenue disparaît : la réponse s'éteint, c'est l'extinction."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "propriete",
          "stepTitle": "Un réflexe temporaire",
          "stepTheme": "Un réflexe temporaire",
          "stepBadge": "Un réflexe temporaire",
          "paragraphText": "Le réflexe conditionnel est temporaire : il doit être entretenu ou renforcé pour éviter son extinction.\nLa leçon le dit dès les conditions de mise en place : il n’est pas immuable ou définitif.",
          "exercise": {
            "id": "terminale_d_svt_l01_reflexe_conditionnel_p05_q2",
            "type": "mcq",
            "prompt": "Le réflexe conditionnel doit être entretenu parce qu’il est :",
            "options": [
              "Définitif et immuable",
              "Temporaire et peut disparaître",
              "Indépendant de l’apprentissage",
              "Toujours stéréotypé"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Le réflexe conditionnel est temporaire : s'il n'est pas entretenu, il disparaît."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "propriete",
          "stepTitle": "Un réflexe non stéréotypé",
          "stepTheme": "Un réflexe non stéréotypé",
          "stepBadge": "Un réflexe non stéréotypé",
          "paragraphText": "Deuxième caractéristique : le réflexe conditionnel n'est pas stéréotypé.\nIl varie selon l'apprentissage et l'entretien, contrairement à une réponse toujours identique.",
          "exercise": {
            "id": "terminale_d_svt_l01_reflexe_conditionnel_p05_q3",
            "type": "mcq",
            "prompt": "Une souris a appris à fléchir la patte à la lumière seule, puis cette réaction a disparu aux derniers essais faute de renforcement. Les deux caractéristiques de cette réaction acquise sont :",
            "options": [
              "Permanente et stéréotypée",
              "Temporaire et non stéréotypée",
              "Innée et définitive",
              "Rapide et involontaire au sens inné"
            ],
            "correctAnswerIndex": 1,
            "explanation": "La réaction a disparu (temporaire) et dépend de l'apprentissage (non stéréotypée)."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "methode",
          "stepTitle": "Associer phases et réactions",
          "stepTheme": "Associer phases et réactions",
          "stepBadge": "Associer phases et réactions",
          "paragraphText": "Chaque phase d'un conditionnement correspond à une réaction de l'animal.\nAcquisition : l'animal réagit au stimulus neutre devenu conditionnel ; extinction : la réaction diminue et finit par disparaître ; début d'expérience : l'animal est indifférent au stimulus neutre ; apprentissage : l'animal réagit à toutes les répétitions de l'association.",
          "exercise": {
            "id": "terminale_d_svt_l01_reflexe_conditionnel_p05_q4",
            "type": "mcq",
            "prompt": "Pendant la phase d’extinction, la réaction de l’animal au stimulus conditionnel :",
            "options": [
              "Augmente à chaque essai",
              "Reste maximale",
              "Diminue et finit par disparaître",
              "Apparaît pour la première fois"
            ],
            "correctAnswerIndex": 2,
            "explanation": "Pendant l'extinction, la réaction diminue puis disparaît."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "piege",
          "stepTitle": "Confondre acquisition et début d’expérience",
          "stepTheme": "Confondre acquisition et début d’expérience",
          "stepBadge": "Confondre acquisition et début d’expérience",
          "paragraphText": "Piège : au début de l'expérience, l'animal est indifférent au stimulus neutre.\nCe n'est qu'à l'acquisition qu'il réagit au stimulus neutre devenu conditionnel.",
          "exercise": {
            "id": "terminale_d_svt_l01_reflexe_conditionnel_p05_q5",
            "type": "mcq",
            "prompt": "Au début de l’expérience de conditionnement, l’animal est, face au stimulus neutre :",
            "options": [
              "En pleine extinction",
              "Indifférent",
              "Conditionné",
              "En train de saliver au stimulus seul"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Au début de l'expérience, le stimulus est encore neutre : l'animal y est indifférent."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "exemple",
          "stepTitle": "La baisse des gouttes de salive",
          "stepTheme": "La baisse des gouttes de salive",
          "stepBadge": "La baisse des gouttes de salive",
          "paragraphText": "Exemple : après l'association lumière blanche et viande, la lumière seule donne d'abord 15 gouttes de salive chez un chien.\nPuis le nombre de gouttes diminue progressivement jusqu'à 0 lorsque la lumière est présentée seule de façon répétée sans viande.",
          "exercise": {
            "id": "terminale_d_svt_l01_reflexe_conditionnel_p05_q6",
            "type": "mcq",
            "prompt": "Un chien conditionné à la lumière blanche donne 15 gouttes de salive à la lumière seule ; si l'on répète la lumière sans jamais donner de viande, le nombre de gouttes diminue jusqu'à 0. Cette diminution illustre :",
            "options": [
              "L’apprentissage initial",
              "Le caractère temporaire du réflexe conditionnel, qui s’éteint",
              "Un réflexe inné",
              "L’action d’un nouveau stimulus absolu"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Sans entretien (pas de viande), le réflexe conditionnel s'éteint : il est temporaire."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier les caractéristiques du réflexe acquis",
          "stepTheme": "Retenir : relier les caractéristiques du réflexe acquis",
          "stepBadge": "Retenir : relier les caractéristiques du réflexe acquis",
          "paragraphText": "Le réflexe conditionnel n'est pas éternel.\nAvant de continuer, vérifie que tu sais relier chaque élément à ce qui lui correspond, de tête.",
          "exercise": {
            "id": "terminale_d_svt_l01_reflexe_conditionnel_p05_relier",
            "type": "match",
            "prompt": "Extinction et caractéristiques du réflexe conditionnel : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "Extinction",
                "right": "Disparition faute d'entretien"
              },
              {
                "left": "Réflexe temporaire",
                "right": "Doit être entretenu ou renforcé"
              },
              {
                "left": "Réflexe non stéréotypé",
                "right": "Varie selon l'apprentissage"
              },
              {
                "left": "Début de l'expérience",
                "right": "Animal indifférent au stimulus neutre"
              }
            ],
            "explanation": "Si la nouvelle liaison n'est pas entretenue, le réflexe conditionnel disparaît : c'est l'extinction. Il est donc temporaire, et non stéréotypé car il varie selon l'apprentissage. Au début, l'animal est indifférent au stimulus neutre ; il n'y réagit qu'après l'acquisition."
          }
        }
      ],
      "exercises": [
        {
          "id": "terminale_d_svt_l01_reflexe_conditionnel_p05_q1",
          "type": "mcq",
          "prompt": "L’extinction du réflexe conditionnel correspond à :",
          "options": [
            "Un renforcement du réflexe",
            "La disparition du réflexe faute d’entretien de la liaison",
            "L’apparition d’un nouveau stimulus absolu",
            "La destruction de l’effecteur"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Aux derniers essais, la liaison non entretenue disparaît : la réponse s'éteint, c'est l'extinction."
        },
        {
          "id": "terminale_d_svt_l01_reflexe_conditionnel_p05_q2",
          "type": "mcq",
          "prompt": "Le réflexe conditionnel doit être entretenu parce qu’il est :",
          "options": [
            "Définitif et immuable",
            "Temporaire et peut disparaître",
            "Indépendant de l’apprentissage",
            "Toujours stéréotypé"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Le réflexe conditionnel est temporaire : s'il n'est pas entretenu, il disparaît."
        },
        {
          "id": "terminale_d_svt_l01_reflexe_conditionnel_p05_q3",
          "type": "mcq",
          "prompt": "Une souris a appris à fléchir la patte à la lumière seule, puis cette réaction a disparu aux derniers essais faute de renforcement. Les deux caractéristiques de cette réaction acquise sont :",
          "options": [
            "Permanente et stéréotypée",
            "Temporaire et non stéréotypée",
            "Innée et définitive",
            "Rapide et involontaire au sens inné"
          ],
          "correctAnswerIndex": 1,
          "explanation": "La réaction a disparu (temporaire) et dépend de l'apprentissage (non stéréotypée)."
        },
        {
          "id": "terminale_d_svt_l01_reflexe_conditionnel_p05_q4",
          "type": "mcq",
          "prompt": "Pendant la phase d’extinction, la réaction de l’animal au stimulus conditionnel :",
          "options": [
            "Augmente à chaque essai",
            "Reste maximale",
            "Diminue et finit par disparaître",
            "Apparaît pour la première fois"
          ],
          "correctAnswerIndex": 2,
          "explanation": "Pendant l'extinction, la réaction diminue puis disparaît."
        },
        {
          "id": "terminale_d_svt_l01_reflexe_conditionnel_p05_q5",
          "type": "mcq",
          "prompt": "Au début de l’expérience de conditionnement, l’animal est, face au stimulus neutre :",
          "options": [
            "En pleine extinction",
            "Indifférent",
            "Conditionné",
            "En train de saliver au stimulus seul"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Au début de l'expérience, le stimulus est encore neutre : l'animal y est indifférent."
        },
        {
          "id": "terminale_d_svt_l01_reflexe_conditionnel_p05_q6",
          "type": "mcq",
          "prompt": "Un chien conditionné à la lumière blanche donne 15 gouttes de salive à la lumière seule ; si l'on répète la lumière sans jamais donner de viande, le nombre de gouttes diminue jusqu'à 0. Cette diminution illustre :",
          "options": [
            "L’apprentissage initial",
            "Le caractère temporaire du réflexe conditionnel, qui s’éteint",
            "Un réflexe inné",
            "L’action d’un nouveau stimulus absolu"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Sans entretien (pas de viande), le réflexe conditionnel s'éteint : il est temporaire."
        },
        {
          "id": "terminale_d_svt_l01_reflexe_conditionnel_p05_relier",
          "type": "match",
          "prompt": "Extinction et caractéristiques du réflexe conditionnel : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "Extinction",
              "right": "Disparition faute d'entretien"
            },
            {
              "left": "Réflexe temporaire",
              "right": "Doit être entretenu ou renforcé"
            },
            {
              "left": "Réflexe non stéréotypé",
              "right": "Varie selon l'apprentissage"
            },
            {
              "left": "Début de l'expérience",
              "right": "Animal indifférent au stimulus neutre"
            }
          ],
          "explanation": "Si la nouvelle liaison n'est pas entretenue, le réflexe conditionnel disparaît : c'est l'extinction. Il est donc temporaire, et non stéréotypé car il varie selon l'apprentissage. Au début, l'animal est indifférent au stimulus neutre ; il n'y réagit qu'après l'acquisition."
        }
      ]
    },
    {
      "id": "terminale_d_svt_l01_reflexe_conditionnel_p06",
      "order": 6,
      "title": "Précision du conditionnement : le chien et le chimpanzé",
      "summary": "Comparer la réponse généralisée du chien et la réponse précise du chimpanzé aux éclairs de couleurs différentes.",
      "conceptExplanation": "Exemple : un chien conditionné à saliver à un éclair de lumière blanche salive ensuite de la même façon, 10 gouttes par 30 secondes, quelle que soit la couleur de l'éclair : blanche, bleue, verte ou rouge.\nUn chimpanzé conditionné par le même stimulus de départ ne réagit qu'à la lumière blanche, avec 10 gouttes, et donne 0 goutte pour les lumières bleue, verte et rouge.\nLe trajet du réflexe mis en jeu passe par les yeux, le nerf optique, l'aire visuelle, la nouvelle liaison nerveuse, l'aire gustative, les fibres gustatives, le centre salivaire du bulbe rachidien, puis les glandes salivaires.",
      "keyRule": "Même conditionnement au départ, précision différente ensuite : le chimpanzé ne répond qu’au stimulus exact du dressage.",
      "formulas": [],
      "workedExample": {
        "title": "Comparer un chien et un chimpanzé conditionnés",
        "statement": "Un chien et un chimpanzé sont conditionnés à saliver à un éclair de lumière blanche. On leur présente ensuite des éclairs blancs, bleus, verts et rouges : le chien donne 10 gouttes de salive pour chaque couleur ; le chimpanzé donne 10 gouttes pour le blanc et 0 pour les autres couleurs. Analyse ces résultats.",
        "methodSteps": [
          "Chez le chien, le nombre de gouttes de salive reste de 10 par 30 secondes quelle que soit la couleur présentée.",
          "Chez le chimpanzé, seules les présentations de lumière blanche donnent 10 gouttes ; les autres couleurs donnent 0 goutte.",
          "Le chien répond donc à tous les éclairs, tandis que le chimpanzé ne réagit qu’au stimulus utilisé lors du dressage."
        ],
        "conclusion": "Le chien réagit de la même façon à toutes les couleurs : son conditionnement est généralisé. Le chimpanzé ne réagit qu'à la lumière blanche, le stimulus exact du dressage : son conditionnement est plus précis."
      },
      "structuredSteps": [
        {
          "stepNumber": 1,
          "stepKind": "definition",
          "stepTitle": "Le stimulus conditionnel de départ",
          "stepTheme": "Le stimulus conditionnel de départ",
          "stepBadge": "Le stimulus conditionnel de départ",
          "paragraphText": "Exemple : on conditionne un chien et un chimpanzé avec un éclair de lumière blanche d'une durée de 1 seconde, associé à la nourriture.\nC'est à ce stimulus que les deux animaux ont été conditionnés.",
          "exercise": {
            "id": "terminale_d_svt_l01_reflexe_conditionnel_p06_q1",
            "type": "mcq",
            "prompt": "Pour conditionner un chien et un chimpanzé à saliver, on associe à la nourriture un éclair de lumière blanche d'une seconde. Le stimulus utilisé pour conditionner les deux animaux est :",
            "options": [
              "Un son de métronome",
              "Un éclair de lumière blanche",
              "Un courant électrique",
              "Un morceau de viande"
            ],
            "correctAnswerIndex": 1,
            "explanation": "L’énoncé précise que les deux animaux ont été conditionnés avec un éclair de lumière blanche."
          }
        },
        {
          "stepNumber": 2,
          "stepKind": "propriete",
          "stepTitle": "La réponse du chien à toutes les couleurs",
          "stepTheme": "La réponse du chien à toutes les couleurs",
          "stepBadge": "La réponse du chien à toutes les couleurs",
          "paragraphText": "Chez le chien, les éclairs bleu, vert et rouge donnent le même résultat que l’éclair blanc.\nOn mesure 10 gouttes de salive par 30 secondes pour chaque couleur.",
          "exercise": {
            "id": "terminale_d_svt_l01_reflexe_conditionnel_p06_q2",
            "type": "mcq",
            "prompt": "Chez le chien conditionné, un éclair de lumière rouge provoque :",
            "options": [
              "0 goutte de salive",
              "5 gouttes de salive",
              "10 gouttes de salive, comme la lumière blanche",
              "Une salivation seulement après plusieurs essais"
            ],
            "correctAnswerIndex": 2,
            "explanation": "Chez le chien, la lumière rouge donne 10 gouttes de salive par 30 secondes, comme les autres couleurs."
          }
        },
        {
          "stepNumber": 3,
          "stepKind": "propriete",
          "stepTitle": "La réponse du chimpanzé limitée au stimulus de dressage",
          "stepTheme": "La réponse du chimpanzé limitée au stimulus de dressage",
          "stepBadge": "La réponse du chimpanzé limitée au stimulus de dressage",
          "paragraphText": "Chez le chimpanzé, la lumière bleue, la lumière verte et la lumière rouge donnent 0 goutte de salive.\nSeule la lumière blanche, stimulus du dressage, donne 10 gouttes.",
          "exercise": {
            "id": "terminale_d_svt_l01_reflexe_conditionnel_p06_q3",
            "type": "mcq",
            "prompt": "Chez le chimpanzé conditionné, un éclair de lumière verte provoque :",
            "options": [
              "10 gouttes de salive",
              "0 goutte de salive",
              "Autant de salive que la lumière blanche",
              "Une salivation retardée"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Chez le chimpanzé, les lumières bleue, verte et rouge donnent 0 goutte de salive : seule la lumière du dressage déclenche la réponse."
          }
        },
        {
          "stepNumber": 4,
          "stepKind": "methode",
          "stepTitle": "Comparer deux tableaux de résultats",
          "stepTheme": "Comparer deux tableaux de résultats",
          "stepBadge": "Comparer deux tableaux de résultats",
          "paragraphText": "Méthode : comparer, ligne par ligne, le nombre de gouttes de salive pour chaque couleur chez les deux animaux.\nLa comparaison fait apparaître une réponse identique pour toutes les couleurs chez le chien et une réponse unique à la lumière blanche chez le chimpanzé.",
          "exercise": {
            "id": "terminale_d_svt_l01_reflexe_conditionnel_p06_q4",
            "type": "mcq",
            "prompt": "La comparaison des deux tableaux montre que :",
            "options": [
              "Les deux animaux répondent à toutes les couleurs",
              "Les deux animaux ne répondent à aucune couleur",
              "Le chien répond à toutes les couleurs, le chimpanzé seulement à la lumière blanche",
              "Le chimpanzé répond à toutes les couleurs, le chien seulement à la blanche"
            ],
            "correctAnswerIndex": 2,
            "explanation": "Le chien salive de la même façon pour toutes les couleurs ; le chimpanzé ne salive qu'au stimulus du dressage, la lumière blanche."
          }
        },
        {
          "stepNumber": 5,
          "stepKind": "piege",
          "stepTitle": "Ne pas attribuer au chimpanzé la réponse du chien",
          "stepTheme": "Ne pas attribuer au chimpanzé la réponse du chien",
          "stepBadge": "Ne pas attribuer au chimpanzé la réponse du chien",
          "paragraphText": "Piège : lire seulement le premier tableau et conclure que tout animal conditionné répond à n’importe quel éclair coloré.\nLe second tableau contredit cette généralisation pour le chimpanzé.",
          "exercise": {
            "id": "terminale_d_svt_l01_reflexe_conditionnel_p06_q5",
            "type": "mcq",
            "prompt": "Affirmer « après conditionnement à la lumière blanche, l’animal salive à toutes les couleurs » est :",
            "options": [
              "Vrai pour le chien et pour le chimpanzé",
              "Vrai pour le chien, faux pour le chimpanzé d’après les tableaux",
              "Faux pour les deux animaux",
              "Impossible à vérifier avec ces résultats"
            ],
            "correctAnswerIndex": 1,
            "explanation": "Les tableaux montrent la réponse à toutes les couleurs chez le chien seulement ; le chimpanzé ne répond qu’à la lumière blanche."
          }
        },
        {
          "stepNumber": 6,
          "stepKind": "exemple",
          "stepTitle": "Le trajet visuel du réflexe de salivation",
          "stepTheme": "Le trajet visuel du réflexe de salivation",
          "stepBadge": "Le trajet visuel du réflexe de salivation",
          "paragraphText": "Dans un réflexe conditionné à la lumière, l'influx passe par les yeux, récepteurs, puis le nerf optique et l'aire visuelle du cortex cérébral.\nLa nouvelle liaison nerveuse relie ensuite l'aire visuelle à l'aire gustative, avant le centre salivaire du bulbe rachidien et les glandes salivaires, effecteurs.",
          "exercise": {
            "id": "terminale_d_svt_l01_reflexe_conditionnel_p06_q6",
            "type": "mcq",
            "prompt": "Dans ce réflexe conditionné à la lumière, le récepteur est :",
            "options": [
              "L’oreille",
              "La langue",
              "Les yeux",
              "Les glandes salivaires"
            ],
            "correctAnswerIndex": 2,
            "explanation": "Le stimulus est lumineux : il est capté par les yeux, récepteurs ; les glandes salivaires sont les effecteurs."
          }
        },
        {
          "stepNumber": 7,
          "stepKind": "methode",
          "stepTitle": "Retenir : relier chien et chimpanzé",
          "stepTheme": "Retenir : relier chien et chimpanzé",
          "stepBadge": "Retenir : relier chien et chimpanzé",
          "paragraphText": "Deux animaux conditionnés de la même façon ne répondent pas avec la même précision.\nAvant de continuer, vérifie que tu sais relier chaque élément à ce qui lui correspond, de tête.",
          "exercise": {
            "id": "terminale_d_svt_l01_reflexe_conditionnel_p06_relier",
            "type": "match",
            "prompt": "Chien et chimpanzé conditionnés avec un éclair blanc de 1 s et de la nourriture : relie chaque élément à ce qui lui correspond.",
            "pairs": [
              {
                "left": "Chien et éclair bleu, vert ou rouge",
                "right": "Il salive comme avec le blanc"
              },
              {
                "left": "Chimpanzé et éclair coloré",
                "right": "0 goutte de salive"
              },
              {
                "left": "Chimpanzé et éclair blanc",
                "right": "Il salive"
              },
              {
                "left": "Récepteur de l'éclair",
                "right": "Les yeux"
              }
            ],
            "explanation": "Le chien conditionné à l'éclair blanc salive aussi pour les éclairs bleu, vert et rouge. Le chimpanzé ne salive que pour l'éclair blanc, 0 goutte pour les couleurs : son conditionnement est plus précis. L'éclair est capté par les yeux, puis le message passe par le nerf optique et l'aire visuelle."
          }
        }
      ],
      "exercises": [
        {
          "id": "terminale_d_svt_l01_reflexe_conditionnel_p06_q1",
          "type": "mcq",
          "prompt": "Pour conditionner un chien et un chimpanzé à saliver, on associe à la nourriture un éclair de lumière blanche d'une seconde. Le stimulus utilisé pour conditionner les deux animaux est :",
          "options": [
            "Un son de métronome",
            "Un éclair de lumière blanche",
            "Un courant électrique",
            "Un morceau de viande"
          ],
          "correctAnswerIndex": 1,
          "explanation": "L’énoncé précise que les deux animaux ont été conditionnés avec un éclair de lumière blanche."
        },
        {
          "id": "terminale_d_svt_l01_reflexe_conditionnel_p06_q2",
          "type": "mcq",
          "prompt": "Chez le chien conditionné, un éclair de lumière rouge provoque :",
          "options": [
            "0 goutte de salive",
            "5 gouttes de salive",
            "10 gouttes de salive, comme la lumière blanche",
            "Une salivation seulement après plusieurs essais"
          ],
          "correctAnswerIndex": 2,
          "explanation": "Chez le chien, la lumière rouge donne 10 gouttes de salive par 30 secondes, comme les autres couleurs."
        },
        {
          "id": "terminale_d_svt_l01_reflexe_conditionnel_p06_q3",
          "type": "mcq",
          "prompt": "Chez le chimpanzé conditionné, un éclair de lumière verte provoque :",
          "options": [
            "10 gouttes de salive",
            "0 goutte de salive",
            "Autant de salive que la lumière blanche",
            "Une salivation retardée"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Chez le chimpanzé, les lumières bleue, verte et rouge donnent 0 goutte de salive : seule la lumière du dressage déclenche la réponse."
        },
        {
          "id": "terminale_d_svt_l01_reflexe_conditionnel_p06_q4",
          "type": "mcq",
          "prompt": "La comparaison des deux tableaux montre que :",
          "options": [
            "Les deux animaux répondent à toutes les couleurs",
            "Les deux animaux ne répondent à aucune couleur",
            "Le chien répond à toutes les couleurs, le chimpanzé seulement à la lumière blanche",
            "Le chimpanzé répond à toutes les couleurs, le chien seulement à la blanche"
          ],
          "correctAnswerIndex": 2,
          "explanation": "Le chien salive de la même façon pour toutes les couleurs ; le chimpanzé ne salive qu'au stimulus du dressage, la lumière blanche."
        },
        {
          "id": "terminale_d_svt_l01_reflexe_conditionnel_p06_q5",
          "type": "mcq",
          "prompt": "Affirmer « après conditionnement à la lumière blanche, l’animal salive à toutes les couleurs » est :",
          "options": [
            "Vrai pour le chien et pour le chimpanzé",
            "Vrai pour le chien, faux pour le chimpanzé d’après les tableaux",
            "Faux pour les deux animaux",
            "Impossible à vérifier avec ces résultats"
          ],
          "correctAnswerIndex": 1,
          "explanation": "Les tableaux montrent la réponse à toutes les couleurs chez le chien seulement ; le chimpanzé ne répond qu’à la lumière blanche."
        },
        {
          "id": "terminale_d_svt_l01_reflexe_conditionnel_p06_q6",
          "type": "mcq",
          "prompt": "Dans ce réflexe conditionné à la lumière, le récepteur est :",
          "options": [
            "L’oreille",
            "La langue",
            "Les yeux",
            "Les glandes salivaires"
          ],
          "correctAnswerIndex": 2,
          "explanation": "Le stimulus est lumineux : il est capté par les yeux, récepteurs ; les glandes salivaires sont les effecteurs."
        },
        {
          "id": "terminale_d_svt_l01_reflexe_conditionnel_p06_relier",
          "type": "match",
          "prompt": "Chien et chimpanzé conditionnés avec un éclair blanc de 1 s et de la nourriture : relie chaque élément à ce qui lui correspond.",
          "pairs": [
            {
              "left": "Chien et éclair bleu, vert ou rouge",
              "right": "Il salive comme avec le blanc"
            },
            {
              "left": "Chimpanzé et éclair coloré",
              "right": "0 goutte de salive"
            },
            {
              "left": "Chimpanzé et éclair blanc",
              "right": "Il salive"
            },
            {
              "left": "Récepteur de l'éclair",
              "right": "Les yeux"
            }
          ],
          "explanation": "Le chien conditionné à l'éclair blanc salive aussi pour les éclairs bleu, vert et rouge. Le chimpanzé ne salive que pour l'éclair blanc, 0 goutte pour les couleurs : son conditionnement est plus précis. L'éclair est capté par les yeux, puis le message passe par le nerf optique et l'aire visuelle."
        }
      ]
    }
  ]
};
