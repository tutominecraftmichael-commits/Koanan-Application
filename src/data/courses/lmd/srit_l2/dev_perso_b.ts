import type { CurriculumChapter } from '../../../../lib/curriculum/types';
import { makePoint, qcm, relier, relierStep, trou, vraiFaux } from '../entd_l2/_helpers';
import { chaines, circuit, etoile, relation } from './_figures';

const C3 = 'lmd_srit_l2_dev_perso_ch3';
const C4 = 'lmd_srit_l2_dev_perso_ch4';
const SOURCE = 'SRIT L2 — Développement personnel';

const FIG = {
  smart: relation(
    'La méthode SMART',
    'Cinq critères pour transformer un souhait vague en objectif que l’on peut atteindre et suivre.',
    ['Lettre', 'Critère', 'Question à se poser', 'Exemple (course à pied)'],
    [
      ['S', 'Spécifique', 'Quoi exactement ? Qui, où, pourquoi ?', 'courir 5 km sans m’arrêter'],
      ['M', 'Mesurable', 'Comment saurai-je que j’avance ?', '3 sorties par semaine, distance notée'],
      ['A', 'Atteignable', 'Mes ressources et mon niveau le permettent-ils ?', 'en bonne santé, quelques bases'],
      ['R', 'Réaliste (pertinent)', 'Est-ce cohérent avec mes priorités et mon emploi du temps ?', 'compatible avec mes cours'],
      ['T', 'Temporellement défini', 'Pour quand ? Quelles étapes intermédiaires ?', 'd’ici 3 mois, une étape par mois'],
    ],
  ),
  vagueSmart: chaines(
    'Du souhait vague à l’objectif SMART',
    'Le même projet, reformulé pour pouvoir être suivi.',
    ['Souhait vague', 'Objectif SMART'],
    [
      ['« être meilleur\nen anglais »', 'niveau B2 à l’oral dans 1 an,\n1 cours par semaine'],
      ['« lire davantage »', '20 pages chaque soir\npendant 2 mois'],
      ['« mieux coder »', 'finir un cours de Python\net 3 mini-projets d’ici juin'],
    ],
    ['orange', 'green'],
  ),
  pomodoro: circuit(
    'Un cycle de la méthode Pomodoro',
    'Quatre périodes de travail concentré séparées par de courtes pauses, puis une pause longue (largeurs proportionnelles à la durée).',
    {
      largeur: 440,
      hauteur: 190,
      elems: [
        { k: 'texte', x: 220, y: 28, s: '1 pomodoro = 25 min de travail sans aucune distraction', color: 'blue', size: 11, bold: true },
        { k: 'boite', x: 54.5, y: 80, w: 75, h: 44, label: '25 min', sub: 'travail', color: 'blue' },
        { k: 'boite', x: 99.5, y: 80, w: 15, h: 44, label: '5', color: 'green' },
        { k: 'boite', x: 144.5, y: 80, w: 75, h: 44, label: '25 min', sub: 'travail', color: 'blue' },
        { k: 'boite', x: 189.5, y: 80, w: 15, h: 44, label: '5', color: 'green' },
        { k: 'boite', x: 234.5, y: 80, w: 75, h: 44, label: '25 min', sub: 'travail', color: 'blue' },
        { k: 'boite', x: 279.5, y: 80, w: 15, h: 44, label: '5', color: 'green' },
        { k: 'boite', x: 324.5, y: 80, w: 75, h: 44, label: '25 min', sub: 'travail', color: 'blue' },
        { k: 'boite', x: 392, y: 80, w: 60, h: 44, label: 'pause', sub: '15–30 min', color: 'orange' },
        { k: 'texte', x: 189.5, y: 122, s: 'pauses courtes de 5 min', color: 'green', size: 10.5, bold: true },
        { k: 'fil', pts: [[17, 138], [17, 146], [362, 146], [362, 138]] },
        { k: 'texte', x: 189.5, y: 164, s: '4 pomodoros, puis une pause longue', color: 'slate', size: 11, bold: true },
      ],
    },
  ),
  energie: chaines(
    'Placer ses tâches selon son énergie',
    'On repère ses pics d’énergie pendant une semaine, puis on y place les tâches difficiles.',
    ['Moment', 'Tâches adaptées'],
    [
      ['pic d’énergie\n(souvent le matin)', 'tâches difficiles :\ncoder, rédiger, réviser'],
      ['énergie moyenne', 'exercices, travail\nen groupe'],
      ['creux d’énergie\n(souvent l’après-midi)', 'tâches simples : e-mails,\nclassement, relecture'],
    ],
    ['violet', 'green'],
  ),
  bujo: relation(
    'Le bullet journal : structure et symboles',
    'Un carnet organisé en index, pages mensuelles et pages quotidiennes, avec des symboles rapides.',
    ['Élément', 'Rôle'],
    [
      ['Index', 'page du début qui liste le contenu du carnet'],
      ['Journal mensuel', 'double page : tâches et événements du mois'],
      ['Journal quotidien', 'tâches, rendez-vous et notes du jour'],
      ['• (point)', 'une tâche à faire'],
      ['× (croix)', 'une tâche terminée'],
      ['> (flèche)', 'une tâche migrée, reportée plus tard'],
      ['○ (rond) et – (tiret)', 'un événement, une note'],
    ],
  ),
  direNon: chaines(
    'Le « non » assertif',
    'Protéger son temps sans abîmer la relation.',
    ['Étape', 'Exemple'],
    [
      ['1. évaluer la demande\npar rapport à ses priorités', '« Est-ce urgent pour moi ?\nAi-je le temps ? »'],
      ['2. répondre clairement\net avec respect', '« Je ne peux pas aujourd’hui,\nj’ai un rendu à finir. »'],
      ['3. proposer, si possible,\nune autre piste', '« Je peux t’aider jeudi,\nou demande à Awa. »'],
    ],
    ['blue', 'green'],
  ),
  leader: etoile(
    'Les compétences du leader',
    'Diriger ne suffit pas : le leader écoute, inspire, montre l’exemple et fait grandir l’équipe.',
    'Leader',
    [
      { label: 'Écouter\nactivement', color: 'blue' },
      { label: 'Inspirer\net motiver', color: 'violet' },
      { label: 'Montrer\nl’exemple', color: 'green' },
      { label: 'Soutenir\nl’équipe', color: 'orange' },
      { label: 'Créer la\nconfiance', color: 'blue' },
      { label: 'Reconnaître\nles efforts', color: 'violet' },
    ],
  ),
  confiance: relation(
    'Construire une équipe soudée',
    'Quatre attitudes du leader et leur traduction concrète.',
    ['Attitude', 'Actions concrètes'],
    [
      ['Soutenir', 'entretiens individuels, formation ou mentorat, retours qui valorisent les forces'],
      ['Faire collaborer', 'points réguliers, travail en binômes, séances de recherche d’idées en groupe'],
      ['Être transparent', 'partager les informations même difficiles, admettre ses erreurs, assumer ses décisions'],
      ['Reconnaître', 'remercier, féliciter en réunion, célébrer les objectifs atteints'],
    ],
  ),
  sandwich: chaines(
    'La critique en sandwich',
    'Un point positif, une critique précise avec une suggestion, puis un encouragement.',
    ['Couche', 'Exemple pour un rapport'],
    [
      ['1. point positif\nsincère', '« Ton rapport est bien\nstructuré, les idées sont claires. »'],
      ['2. critique précise\n+ suggestion', '« Quelques données du tableau 2\nsont à vérifier. »'],
      ['3. encouragement', '« Avec ces ajustements, il sera\nencore plus convaincant. »'],
    ],
    ['green', 'blue'],
  ),
  jeTu: relation(
    'Message « tu » ou message « je »',
    'Le « tu » accuse et ferme le dialogue ; le « je » parle de son ressenti et invite à coopérer.',
    ['Message « tu » (accuse)', 'Message « je » (ouvre)'],
    [
      ['« Tu n’as pas respecté le planning. »', '« J’ai l’impression qu’on a pris du retard ; j’aimerais qu’on revoie les étapes ensemble. »'],
      ['« Ta méthode ne marche pas. »', '« Je vois ton idée ; j’ai une approche un peu différente, pouvons-nous comparer ? »'],
      ['« Tu ne fais jamais rien. »', '« Je me sens seul sur ce module ; j’aimerais qu’on se le répartisse. »'],
    ],
  ),
};

export const DP_CH3: CurriculumChapter = {
  id: C3,
  subjectId: 'lmd_dev_perso',
  gradeLevel: 'lmd_srit_l2',
  order: 3,
  title: 'Chapitre 3 — Gestion des objectifs et efficacité personnelle',
  summary:
    'Formuler des objectifs avec la méthode SMART, gérer son énergie et sa concentration (méthode Pomodoro, pics d’énergie), puis s’organiser avec le bullet journal, savoir dire non et construire une routine efficace.',
  contentVersion: 2,
  source: `${SOURCE}, module 3`,
  points: [
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C3}_p1`,
      order: 1,
      title: 'Fixer des objectifs SMART',
      summary: 'Formuler un objectif Spécifique, Mesurable, Atteignable, Réaliste (pertinent) et Temporellement défini, le découper en étapes et le suivre.',
      conceptExplanation:
        "Un objectif vague (« réussir mon année », « être en forme ») motive peu et ne se suit pas. La méthode **SMART** le rend **concret** grâce à cinq critères.\n\n" +
        "• **S — Spécifique** : clair et précis ; il répond à **quoi**, **qui**, **où**, **pourquoi**. « Être en meilleure forme » est vague ; « courir 5 km sans interruption » est spécifique.\n" +
        "• **M — Mesurable** : des **critères concrets** pour suivre les progrès (un nombre de pages, de kilomètres, d’exercices). Voir ses avancées entretient la **motivation**.\n" +
        "• **A — Atteignable** : faisable avec ses **ressources** et son **niveau** actuels ; **ambitieux** pour motiver, mais pas au point de décourager. On repère les **obstacles** (emploi du temps chargé) et les moyens de les surmonter.\n" +
        "• **R — Réaliste** (on dit aussi **pertinent**) : **cohérent** avec ses **valeurs**, ses **priorités** et ses autres engagements. Pourquoi est-ce important pour moi ? Est-ce compatible avec mes cours, mon travail ?\n" +
        "• **T — Temporellement défini** : une **échéance** (« d’ici trois mois », « le 15 décembre ») et des **délais intermédiaires**. La date crée un sentiment d’urgence qui favorise l’engagement.\n\n" +
        "**Découper et suivre.** On divise l’objectif en **sous-objectifs** avec leurs dates (2 km à la fin du premier mois, 4 km au deuxième, 5 km au troisième) et l’on fait le point **chaque mois**. Exemple pour un débutant en anglais : viser un niveau avancé en six mois serait irréaliste ; viser le niveau **B2 dans un an**, avec un cours par semaine et une pratique quotidienne, est atteignable.",
      keyRule:
        'SMART : Spécifique (quoi, qui, où, pourquoi), Mesurable (critères chiffrés), Atteignable (ressources, niveau, obstacles), Réaliste ou pertinent (valeurs, priorités, engagements), Temporellement défini (échéance + étapes). Découper en sous-objectifs datés et faire le point régulièrement.',
      workedExample: {
        title: 'Rendre SMART un objectif d’étudiant',
        statement:
          'Daniel, en Licence 2, écrit en début de semestre : « Je veux devenir bon en programmation. » Il a cours toute la journée mais dispose d’une heure chaque soir. Reformuler son objectif avec la méthode SMART.',
        methodSteps: [
          'S : « Maîtriser les bases de Python (variables, boucles, fonctions, fichiers). »',
          'M : « Terminer les 20 chapitres d’un cours en ligne et réaliser 3 mini-projets. »',
          'A : il a une heure par soir et connaît déjà l’algorithmique : c’est faisable.',
          'R : utile pour ses cours et son futur stage, compatible avec son emploi du temps.',
          'T : « D’ici la fin du semestre : 10 chapitres le premier mois, 10 le deuxième, les projets le troisième. »',
        ],
        conclusion: 'Daniel sait exactement quoi faire chaque soir et peut vérifier chaque mois s’il est dans les temps.',
        visualSchema: FIG.smart,
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'SMART',
          stepTitle: 'Cinq critères',
          paragraphText:
            '• **S**pécifique, **M**esurable, **A**tteignable.\n' +
            '• **R**éaliste (pertinent), **T**emporellement défini.\n' +
            '• Un souhait vague devient un plan.',
          visualSchema: FIG.smart,
          exercise: qcm(
            `${C3}_p1_q1`,
            'Que signifie la lettre « T » de la méthode SMART ?',
            ['Temporellement défini', 'Tranquille', 'Technique', 'Total'],
            0,
            'Un objectif SMART a une échéance précise et des étapes datées.',
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Spécifique',
          stepTitle: 'Dire exactement ce que l’on veut',
          paragraphText:
            '• Quoi, qui, où, pourquoi.\n' +
            '• « Être en forme » est vague.\n' +
            '• « Courir 5 km sans m’arrêter » est précis.',
          visualSchema: FIG.vagueSmart,
          exercise: qcm(
            `${C3}_p1_q2`,
            'Lequel de ces objectifs est le plus spécifique ?',
            [
              '« Obtenir au moins 14 sur 20 à l’examen de bases de données de juin. »',
              '« Avoir de bonnes notes. »',
              '« Travailler plus. »',
              '« Réussir dans la vie. »',
            ],
            0,
            'Il précise la matière, le résultat attendu et le moment ; les autres sont vagues.',
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Mesurable',
          stepTitle: 'Suivre ses progrès',
          paragraphText:
            '• Un critère chiffré : pages, kilomètres, exercices.\n' +
            '• On sait si l’on est en bonne voie.\n' +
            '• Voir ses progrès motive.',
          exercise: trou(
            `${C3}_p1_q3`,
            'Fixer « 20 pages de lecture chaque soir » plutôt que « lire davantage » rend l’objectif ___.',
            ['mesurable', 'flou', 'impossible', 'facultatif'],
            0,
            'Un nombre de pages permet de vérifier si l’objectif est tenu : il est mesurable.',
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Étapes',
          stepTitle: 'Découper et dater',
          paragraphText:
            '• Une échéance finale.\n' +
            '• Des sous-objectifs avec leurs propres dates.\n' +
            '• Un point régulier, par exemple chaque mois.',
          exercise: qcm(
            `${C3}_p1_q4`,
            'Une étudiante veut rédiger un mémoire de 60 pages en 3 mois, au même rythme chaque mois. Combien de pages doit-elle prévoir par mois ?',
            ['20 pages', '60 pages', '10 pages', '30 pages'],
            0,
            '60 pages réparties sur 3 mois donnent 60 divisé par 3, soit 20 pages par mois : chaque étape a son objectif chiffré.',
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Atteignable',
          stepTitle: 'Ambitieux, mais pas décourageant',
          paragraphText:
            '• Trop facile : aucune motivation.\n' +
            '• Trop dur : on abandonne.\n' +
            '• On tient compte de son niveau et de ses ressources.',
          exercise: vraiFaux(
            `${C3}_p1_q5`,
            'Pour un débutant complet en course à pied, courir un marathon dans six mois est un objectif atteignable selon la méthode SMART.',
            false,
            'Il est trop éloigné de son niveau actuel ; courir 5 ou 10 km d’abord serait un défi atteignable.',
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'exemple',
          stepBadge: 'Exemple',
          stepTheme: 'Réaliste',
          stepTitle: 'Cohérent avec sa vie',
          paragraphText:
            '• Pourquoi est-ce important pour moi ?\n' +
            '• Est-ce compatible avec mes autres engagements ?\n' +
            '• Un objectif aligné sur ses priorités tient dans la durée.',
          exercise: qcm(
            `${C3}_p1_q6`,
            'Un étudiant en période d’examens veut lancer en même temps une entreprise, apprendre deux langues et s’entraîner tous les jours. Quel critère SMART pose le plus problème ?',
            [
              'Réaliste : ses objectifs ne sont pas compatibles avec ses engagements actuels',
              'Spécifique : ses objectifs sont trop précis',
              'Mesurable : on ne peut rien compter',
              'Aucun : tout est parfait',
            ],
            0,
            'Ces objectifs entrent en conflit avec ses priorités du moment : ils ne sont pas réalistes.',
          ),
        },
        relierStep(
          7,
          'la méthode SMART',
          'Associe chaque critère à sa question.',
          relier(
            `${C3}_p1_q7`,
            'Relie chaque critère à la question qu’il pose.',
            [
              ['Spécifique', 'Quoi exactement ?'],
              ['Mesurable', 'Comment suivre mes progrès ?'],
              ['Atteignable', 'Mon niveau le permet-il ?'],
              ['Temporellement défini', 'Pour quand ?'],
            ],
            'Avec le critère Réaliste (cohérent avec mes priorités), l’objectif devient un vrai plan d’action.',
          ),
        ),
      ],
    }),
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C3}_p2`,
      order: 2,
      title: 'Gérer son énergie : la méthode Pomodoro et les pics d’énergie',
      summary: 'Comprendre l’efficacité personnelle (énergie et priorités), appliquer la méthode Pomodoro et placer ses tâches selon ses pics d’énergie.',
      conceptExplanation:
        "**L’efficacité personnelle** repose sur deux capacités : **mobiliser son énergie** et **gérer ses priorités**. On répartit ses efforts selon l’**importance** et l’**urgence** des tâches, en gardant un **équilibre** entre travail et repos. Vouloir tout faire en même temps disperse l’énergie : mieux vaut **hiérarchiser**, en travaillant d’abord sur le projet dont l’échéance est la plus proche.\n\n" +
        "**La méthode Pomodoro** alterne des périodes de **travail intense** et des **pauses courtes**, pour rester concentré sans s’épuiser :\n" +
        "• **choisir la tâche** et supprimer les distractions (téléphone en silencieux, notifications coupées) ;\n" +
        "• **travailler 25 minutes** sans interruption sur cette seule tâche : c’est un **pomodoro** ;\n" +
        "• faire une **pause de 5 minutes** (s’étirer, respirer, boire de l’eau) ;\n" +
        "• après **quatre pomodoros**, prendre une **pause longue de 15 à 30 minutes**.\n\n" +
        "**Les pics d’énergie.** Chacun a des moments de la journée où il est plus **alerte**. Pendant une semaine, on **note** ses moments de productivité, puis on **classe** ses tâches selon leur difficulté : les tâches **les plus exigeantes** (programmer, rédiger, réviser) vont dans les **pics** ; les tâches **simples** (répondre aux e-mails, classer, relire) dans les **creux**. Beaucoup de personnes sont plus concentrées le matin, mais ce n’est pas une règle : c’est **l’observation** qui décide.",
      keyRule:
        'Efficacité personnelle = énergie + priorités (importance, urgence), équilibre travail-repos. Pomodoro : 25 min de travail sans distraction, 5 min de pause ; après 4 pomodoros, pause de 15 à 30 min. Pics d’énergie : les observer une semaine, y placer les tâches difficiles, garder les creux pour les tâches simples.',
      workedExample: {
        title: 'Réviser un examen avec Pomodoro',
        statement:
          'Carine doit réviser trois chapitres d’analyse pour un examen. Elle remarque qu’elle est très concentrée entre 8 h et 11 h, et fatiguée après le déjeuner. Elle a tendance à réviser quatre heures d’affilée, le téléphone allumé. Organiser sa matinée.',
        methodSteps: [
          'Placer la révision la plus difficile (les séries) dans son pic d’énergie, dès 8 h.',
          'Téléphone en silencieux, hors de vue : aucune distraction pendant les pomodoros.',
          'Enchaîner 4 pomodoros de 25 min séparés par des pauses de 5 min, puis une pause longue de 20 min.',
          'Réserver l’après-midi, moins énergique, aux fiches de synthèse et aux exercices déjà corrigés.',
        ],
        conclusion: 'Carine travaille moins longtemps d’affilée, mais beaucoup mieux, et garde de l’énergie pour la suite.',
        visualSchema: FIG.pomodoro,
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Efficacité',
          stepTitle: 'Énergie et priorités',
          paragraphText:
            '• Répartir ses efforts selon l’importance et l’urgence.\n' +
            '• Ne pas tout faire en même temps.\n' +
            '• Garder un équilibre entre travail et repos.',
          exercise: qcm(
            `${C3}_p2_q1`,
            'Kader a trois travaux à rendre : un dans deux jours, un dans deux semaines et un dans un mois. Selon le principe d’efficacité personnelle, comment s’organiser ?',
            [
              'Travailler d’abord sur le rendu le plus proche, et planifier les autres',
              'Avancer un peu les trois en même temps, au hasard',
              'Commencer par le plus lointain, c’est moins stressant',
              'Attendre la veille de chaque rendu',
            ],
            0,
            'On hiérarchise selon l’urgence et l’importance : l’échéance la plus proche passe en premier.',
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Pomodoro',
          stepTitle: '25 minutes, puis 5 minutes',
          paragraphText:
            '• Une seule tâche, aucune distraction.\n' +
            '• 25 min de travail, 5 min de pause.\n' +
            '• Après 4 pomodoros : pause de 15 à 30 min.',
          visualSchema: FIG.pomodoro,
          exercise: qcm(
            `${C3}_p2_q2`,
            'Un étudiant enchaîne 4 pomodoros de 25 minutes séparés par 3 pauses courtes de 5 minutes. Combien de temps s’écoule-t-il entre le début du premier pomodoro et la fin du quatrième ?',
            ['115 minutes', '100 minutes', '120 minutes', '125 minutes'],
            0,
            '4 × 25 = 100 minutes de travail, plus 3 × 5 = 15 minutes de pause : 115 minutes, avant la pause longue.',
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Pauses',
          stepTitle: 'La pause fait partie du travail',
          paragraphText:
            '• Elle évite la fatigue mentale.\n' +
            '• On se lève, on s’étire, on boit de l’eau.\n' +
            '• On ne la passe pas sur les réseaux sociaux.',
          exercise: trou(
            `${C3}_p2_q3`,
            'Dans la méthode Pomodoro, après quatre périodes de travail, on prend une pause ___.',
            ['longue', 'de deux heures', 'supprimée', 'de dix secondes'],
            0,
            'Après quatre pomodoros, une pause longue de 15 à 30 minutes permet de récupérer.',
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Pics d’énergie',
          stepTitle: 'Le bon travail au bon moment',
          paragraphText:
            '• Observer ses moments de forme pendant une semaine.\n' +
            '• Tâches difficiles dans les pics.\n' +
            '• Tâches simples dans les creux.',
          visualSchema: FIG.energie,
          exercise: qcm(
            `${C3}_p2_q4`,
            'Après une semaine d’observation, Lina constate qu’elle est très concentrée le soir et fatiguée le matin. Quand doit-elle placer l’écriture de son code le plus complexe ?',
            ['Le soir, pendant son pic d’énergie', 'Le matin, comme tout le monde', 'Pendant ses pauses', 'Jamais : elle doit l’éviter'],
            0,
            'C’est son observation qui décide : les tâches exigeantes vont dans ses propres pics d’énergie.',
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Distractions',
          stepTitle: 'Un pomodoro interrompu ne compte pas',
          paragraphText:
            '• Le téléphone qui vibre casse la concentration.\n' +
            '• On coupe les notifications avant de commencer.\n' +
            '• Une idée qui surgit : on la note et on continue.',
          exercise: vraiFaux(
            `${C3}_p2_q5`,
            'Pendant un pomodoro, on peut répondre à ses messages au fur et à mesure, car cela ne prend que quelques secondes.',
            false,
            'Chaque interruption casse la concentration ; pendant les 25 minutes, on travaille sur une seule tâche, sans distraction.',
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'exemple',
          stepBadge: 'Exemple',
          stepTheme: 'Rapport',
          stepTitle: 'Rédiger par tranches',
          paragraphText:
            '• Un rapport de stage paraît énorme.\n' +
            '• En pomodoros : une partie par tranche de 25 min.\n' +
            '• L’attention reste soutenue jusqu’au bout.',
          exercise: qcm(
            `${C3}_p2_q6`,
            'Pourquoi la méthode Pomodoro aide-t-elle à rédiger un long rapport ?',
            [
              'Parce qu’elle découpe le travail en périodes courtes et concentrées, entrecoupées de pauses qui évitent l’épuisement',
              'Parce qu’elle oblige à écrire le rapport en 25 minutes',
              'Parce qu’elle supprime les pauses',
              'Parce qu’elle permet de faire plusieurs tâches à la fois',
            ],
            0,
            'L’alternance travail concentré et pauses courtes maintient l’attention et évite la fatigue mentale.',
          ),
        },
        relierStep(
          7,
          'la gestion de l’énergie',
          'Associe chaque élément à sa règle.',
          relier(
            `${C3}_p2_q7`,
            'Relie chaque élément à sa règle.',
            [
              ['Un pomodoro', '25 min de travail'],
              ['Pause courte', '5 min'],
              ['Pause longue', 'après 4 pomodoros'],
              ['Pic d’énergie', 'tâches difficiles'],
            ],
            'Concentration, pauses et bon moment : trois clés de l’efficacité personnelle.',
          ),
        ),
      ],
    }),
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C3}_p3`,
      order: 3,
      title: 'S’organiser : bullet journal, dire non et routine',
      summary: 'Tenir un bullet journal (index, journal mensuel et quotidien, symboles, migration des tâches), dire non de façon assertive et construire une routine qui associe bullet journal et Pomodoro.',
      conceptExplanation:
        "**Le bullet journal** est un système d’organisation personnel, sur un simple carnet, pour gérer ses **tâches**, ses **objectifs** et ses **notes** tout en restant **flexible**. Il comprend :\n" +
        "• un **index** au début, qui liste le contenu pour retrouver facilement ses notes ;\n" +
        "• un **journal mensuel** (une double page) : tâches et événements du mois, pour avoir une **vue d’ensemble** et prioriser ;\n" +
        "• un **journal quotidien** : chaque jour, les tâches, les rendez-vous et les notes ;\n" +
        "• des **symboles** rapides : un **point** pour une tâche, une **croix** quand elle est faite, une **flèche** quand elle est **reportée**, un **rond** pour un événement, un **tiret** pour une note ;\n" +
        "• la **migration** : à la fin du mois (ou du jour), on **reporte** les tâches non terminées **si elles sont toujours prioritaires**, et l’on **abandonne** les autres. On évite ainsi d’accumuler des tâches inutiles.\n\n" +
        "**Savoir dire non** protège son temps et son énergie. Le **« non » assertif** : **évaluer** la demande par rapport à ses priorités, puis **répondre clairement et avec respect** (« Je suis désolé, j’ai un projet prioritaire à terminer aujourd’hui »), en proposant si possible **une autre piste** (un autre moment, une autre personne). Dire non à une demande n’est pas rejeter la personne.\n\n" +
        "**Une routine efficace** associe les deux outils : le matin, consulter son bullet journal pour voir les **priorités du jour** ; placer des **pomodoros** sur les tâches importantes ; à midi, **faire le point** et ajuster l’après-midi ; le soir, **migrer** les tâches non faites et préparer le lendemain.",
      keyRule:
        'Bullet journal : index, journal mensuel, journal quotidien, symboles (• tâche, × faite, > reportée, ○ événement, – note), migration des tâches encore prioritaires. Non assertif : évaluer, répondre clairement et avec respect, proposer une autre piste. Routine : priorités le matin, pomodoros, point à midi, migration le soir.',
      workedExample: {
        title: 'La journée d’un étudiant en stage',
        statement:
          'Ce jeudi, Thierry doit terminer un script de sauvegarde pour son tuteur, préparer une présentation pour vendredi et répondre à une dizaine d’e-mails. À 10 h, un collègue lui demande de l’aider à installer un logiciel « tout de suite », ce qui n’est pas urgent. Organiser sa journée.',
        methodSteps: [
          'Matin : il ouvre son bullet journal ; trois points : script (priorité), présentation, e-mails.',
          'Il consacre ses pomodoros du matin au script, puis à la présentation.',
          'À 10 h, « non » assertif : « Je ne peux pas maintenant, je termine un script pour mon tuteur ; je peux t’aider demain à 14 h. »',
          'Après-midi : les e-mails. Le soir : croix sur les tâches faites, flèche sur ce qui reste, à migrer vers vendredi.',
        ],
        conclusion: 'La journée suit les priorités, et rien n’est oublié grâce à la migration.',
        visualSchema: FIG.bujo,
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Bullet journal',
          stepTitle: 'Un carnet pour tout organiser',
          paragraphText:
            '• Index, journal mensuel, journal quotidien.\n' +
            '• Tâches, événements et notes.\n' +
            '• Simple et flexible.',
          visualSchema: FIG.bujo,
          exercise: qcm(
            `${C3}_p3_q1`,
            'Dans un bullet journal, à quoi sert l’index placé au début du carnet ?',
            [
              'À lister le contenu pour retrouver facilement ses notes',
              'À noter les tâches du jour',
              'À dessiner les événements du mois',
              'À rien : il est décoratif',
            ],
            0,
            'L’index est la table des matières du carnet.',
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Migration',
          stepTitle: 'Reporter seulement ce qui compte',
          paragraphText:
            '• À la fin du jour ou du mois : relire les tâches non faites.\n' +
            '• Les reporter si elles sont encore prioritaires.\n' +
            '• Abandonner les autres.',
          exercise: trou(
            `${C3}_p3_q2`,
            'Reporter vers le mois suivant une tâche non terminée mais toujours prioritaire s’appelle la ___.',
            ['migration', 'procrastination', 'suppression', 'délégation'],
            0,
            'La migration évite d’oublier les tâches importantes et de traîner les tâches inutiles.',
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Dire non',
          stepTitle: 'Le « non » assertif',
          paragraphText:
            '• Évaluer la demande selon ses priorités.\n' +
            '• Répondre clairement et avec respect.\n' +
            '• Proposer une autre piste si possible.',
          visualSchema: FIG.direNon,
          exercise: qcm(
            `${C3}_p3_q3`,
            'La veille d’un examen, un ami vous demande de l’aider à déménager tout l’après-midi. Quelle réponse est un « non » assertif ?',
            [
              '« Je ne peux pas demain, j’ai mon examen ; je peux venir t’aider samedi matin. »',
              '« D’accord… » (puis vous révisez toute la nuit en lui en voulant)',
              '« Tu ne penses qu’à toi, débrouille-toi ! »',
              'Ne pas répondre à son message',
            ],
            0,
            'La réponse est claire, respectueuse et propose une alternative ; les autres sont passives ou agressives.',
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Routine',
          stepTitle: 'Une journée en quatre temps',
          paragraphText:
            '• Matin : lire les priorités du jour.\n' +
            '• Pomodoros sur les tâches importantes.\n' +
            '• Midi : faire le point ; soir : migrer et préparer demain.',
          exercise: qcm(
            `${C3}_p3_q4`,
            'Dans une routine qui associe bullet journal et Pomodoro, que fait-on en fin de journée ?',
            [
              'On reporte les tâches non faites et l’on prépare celles du lendemain',
              'On efface tout le carnet',
              'On commence une nouvelle tâche difficile',
              'On ne regarde plus le carnet',
            ],
            0,
            'Le soir, on migre les tâches restantes et l’on planifie le lendemain.',
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Non',
          stepTitle: 'Dire non n’est pas rejeter la personne',
          paragraphText:
            '• On refuse une demande, pas la relation.\n' +
            '• Tout accepter mène à l’épuisement.\n' +
            '• Un refus clair est plus honnête qu’un oui forcé.',
          exercise: vraiFaux(
            `${C3}_p3_q5`,
            'Accepter toutes les demandes de ses collègues est la meilleure façon de rester efficace et apprécié.',
            false,
            'Tout accepter disperse l’énergie et fait négliger ses priorités ; un refus clair et respectueux protège son travail.',
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'exemple',
          stepBadge: 'Exemple',
          stepTheme: 'Symboles',
          stepTitle: 'Lire une page quotidienne',
          paragraphText:
            '• Point : tâche à faire.\n' +
            '• Croix : tâche faite ; flèche : tâche reportée.\n' +
            '• Rond : événement ; tiret : note.',
          exercise: qcm(
            `${C3}_p3_q6`,
            'Dans son bullet journal, Sarah a dessiné une flèche devant « finir le TP de réseaux ». Que signifie ce symbole ?',
            ['La tâche a été reportée à plus tard', 'La tâche est terminée', 'C’est un événement', 'C’est une simple note'],
            0,
            'La flèche indique une tâche migrée, reportée vers un autre jour ou un autre mois.',
          ),
        },
        relierStep(
          7,
          'l’organisation',
          'Associe chaque élément à son rôle.',
          relier(
            `${C3}_p3_q7`,
            'Relie chaque élément à son rôle.',
            [
              ['Index', 'retrouver ses notes'],
              ['Journal mensuel', 'vue d’ensemble du mois'],
              ['Migration', 'reporter les tâches prioritaires'],
              ['Non assertif', 'protéger son temps'],
            ],
            'S’organiser, c’est voir ses priorités et protéger le temps qu’on leur consacre.',
          ),
        ),
      ],
    }),
  ],
};

export const DP_CH4: CurriculumChapter = {
  id: C4,
  subjectId: 'lmd_dev_perso',
  gradeLevel: 'lmd_srit_l2',
  order: 4,
  title: 'Chapitre 4 — Leadership et travail en équipe',
  summary:
    'Développer un leadership fondé sur l’écoute, la motivation, l’exemple, le soutien, la confiance et la reconnaissance, puis communiquer de façon constructive en équipe : respect, critique en sandwich, message « je », non verbal et prise de recul.',
  contentVersion: 2,
  source: `${SOURCE}, module 4`,
  points: [
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C4}_p1`,
      order: 1,
      title: 'Le leader écoute, inspire et montre l’exemple',
      summary: 'Comprendre que le leadership ne se limite pas à diriger : écouter activement l’équipe, inspirer et motiver (vision, reconnaissance, autonomie) et influencer positivement par l’exemple.',
      conceptExplanation:
        "Le **leadership** ne se limite pas à **diriger** ou à donner des ordres. Un bon leader **inspire** et **soutient** son équipe ; il exerce une **influence positive**. Trois compétences de base :\n\n" +
        "**1. L’écoute active.** Le leader comprend les **besoins**, les **préoccupations** et les **idées** de l’équipe. Il pose des **questions ouvertes** (« Peux-tu nous en dire plus sur ton idée ? »), **reformule** pour montrer qu’il a compris, et **observe le non verbal** pour repérer les émotions non dites. Chacun sent que sa contribution compte.\n\n" +
        "**2. Inspirer et motiver.** Le leader transmet une **vision claire** et **aligne** les objectifs de chacun sur ceux de l’équipe :\n" +
        "• il **partage la vision** et les objectifs globaux, pour donner du **sens** aux tâches quotidiennes ;\n" +
        "• il **reconnaît les succès**, même les petites victoires ;\n" +
        "• il **encourage l’autonomie** et l’initiative en montrant sa **confiance** dans les compétences de chacun.\n\n" +
        "**3. L’influence positive par l’exemple.** Plutôt que d’**imposer**, le leader **montre** les comportements qu’il attend : il est **exemplaire** (intégrité, respect, professionnalisme), encourage une **communication ouverte** et soutient le **développement** de chacun. Un leader qui exige la ponctualité arrive lui-même **à l’heure**.\n\n" +
        "On distingue ainsi le **chef**, qui tient son pouvoir de sa **position** et donne des ordres, du **leader**, que l’on suit parce qu’il **inspire confiance**. Un bon responsable cherche à être les deux.",
      keyRule:
        'Leadership = inspirer et soutenir, pas seulement diriger. Écoute active (questions ouvertes, reformulation, non verbal) ; inspirer et motiver (vision et sens, reconnaissance des succès, autonomie) ; influence positive par l’exemple (intégrité, respect, ponctualité).',
      workedExample: {
        title: 'Un chef de projet étudiant',
        statement:
          'Jonathan est désigné chef d’un projet de groupe : développer une application de réservation de salles en six semaines. À la deuxième semaine, deux membres semblent démotivés et l’un d’eux ne parle jamais en réunion. Jonathan arrive souvent en retard. Comment exercer un vrai leadership ?',
        methodSteps: [
          'Montrer l’exemple : arriver à l’heure avant d’exiger la ponctualité des autres.',
          'Écouter : interroger le membre silencieux par une question ouverte (« Comment vois-tu l’écran de réservation ? ») et reformuler sa réponse.',
          'Donner du sens : rappeler que l’application servira vraiment aux étudiants et sera présentée au jury.',
          'Reconnaître et responsabiliser : féliciter la maquette déjà faite, confier à chacun un module qu’il pilote en autonomie.',
        ],
        conclusion: 'L’équipe suit Jonathan parce qu’il écoute, donne du sens et applique lui-même ce qu’il demande.',
        visualSchema: FIG.leader,
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Leadership',
          stepTitle: 'Inspirer, pas seulement diriger',
          paragraphText:
            '• Écouter, motiver, influencer positivement.\n' +
            '• Le chef tient son pouvoir de sa position.\n' +
            '• Le leader est suivi parce qu’il inspire confiance.',
          visualSchema: FIG.leader,
          exercise: qcm(
            `${C4}_p1_q1`,
            'Quelle phrase décrit le mieux un leader ?',
            [
              'Une personne qui inspire et soutient son équipe, et que l’on suit par confiance',
              'Une personne qui donne des ordres sans jamais écouter',
              'La personne la plus âgée du groupe',
              'Celle qui fait tout le travail à la place des autres',
            ],
            0,
            'Le leadership repose sur l’écoute, la motivation et l’influence positive, pas seulement sur l’autorité.',
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Écouter',
          stepTitle: 'Donner la parole à chacun',
          paragraphText:
            '• Questions ouvertes aux membres discrets.\n' +
            '• Reformuler leurs idées.\n' +
            '• Observer le non verbal : hésitation, gêne.',
          exercise: qcm(
            `${C4}_p1_q2`,
            'En réunion, une développeuse semble hésiter à présenter son idée. Que peut faire le leader ?',
            [
              'Lui poser une question ouverte : « Peux-tu nous en dire plus sur ta solution ? »',
              'Passer au point suivant pour ne pas perdre de temps',
              'Lui dire de parler plus fort',
              'Présenter lui-même une autre idée',
            ],
            0,
            'La question ouverte l’invite à développer et montre que son avis compte.',
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Motiver',
          stepTitle: 'Vision, reconnaissance, autonomie',
          paragraphText:
            '• Partager la vision : le sens du travail.\n' +
            '• Reconnaître les succès, même petits.\n' +
            '• Faire confiance : encourager l’initiative.',
          exercise: trou(
            `${C4}_p1_q3`,
            'En expliquant à quoi servira le projet, le leader partage une ___ qui donne du sens au travail de chacun.',
            ['vision', 'sanction', 'rumeur', 'punition'],
            0,
            'Partager la vision et les objectifs globaux donne du sens aux tâches quotidiennes.',
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Exemple',
          stepTitle: 'Montrer plutôt qu’imposer',
          paragraphText:
            '• Intégrité, respect, professionnalisme.\n' +
            '• Appliquer soi-même les règles demandées.\n' +
            '• L’équipe imite ce qu’elle voit.',
          exercise: qcm(
            `${C4}_p1_q4`,
            'Un responsable demande à son équipe de documenter chaque fonction, mais ne documente jamais son propre code. Quel principe ne respecte-t-il pas ?',
            ['L’influence positive par l’exemple', 'L’écoute active', 'La méthode SMART', 'La migration des tâches'],
            0,
            'Le leader doit montrer les comportements qu’il attend ; sinon, ses consignes perdent leur force.',
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Autorité',
          stepTitle: 'Le titre ne suffit pas',
          paragraphText:
            '• Être nommé chef ne rend pas leader.\n' +
            '• L’équipe suit celui qui écoute et montre l’exemple.\n' +
            '• Un leader peut aussi émerger sans titre.',
          exercise: vraiFaux(
            `${C4}_p1_q5`,
            'Il suffit d’être nommé chef d’équipe pour être un bon leader.',
            false,
            'Le leadership se gagne par l’écoute, la motivation et l’exemple, pas par le seul titre.',
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'exemple',
          stepBadge: 'Exemple',
          stepTheme: 'Échéance serrée',
          stepTitle: 'Remotiver une équipe',
          paragraphText:
            '• Rappeler l’importance du projet.\n' +
            '• Féliciter le travail déjà fait.\n' +
            '• Demander : « Comment nous aider mutuellement ? »',
          exercise: qcm(
            `${C4}_p1_q6`,
            'À deux semaines d’une échéance difficile, l’équipe est fatiguée. Quelle action du leader est la plus motivante ?',
            [
              'Réunir l’équipe, rappeler l’enjeu du projet, féliciter le travail accompli et chercher ensemble comment s’entraider',
              'Menacer de sanctions ceux qui seront en retard',
              'Ne rien dire pour ne pas stresser l’équipe',
              'Refaire seul le travail des autres',
            ],
            0,
            'Donner du sens, reconnaître les efforts et impliquer l’équipe nourrit la motivation.',
          ),
        },
        relierStep(
          7,
          'le leadership',
          'Associe chaque compétence à son action.',
          relier(
            `${C4}_p1_q7`,
            'Relie chaque compétence à son action.',
            [
              ['Écouter', 'poser des questions ouvertes'],
              ['Inspirer', 'partager la vision'],
              ['Motiver', 'reconnaître les petites victoires'],
              ['Montrer l’exemple', 'appliquer ses propres règles'],
            ],
            'Ces compétences font du responsable quelqu’un que l’on suit volontiers.',
          ),
        ),
      ],
    }),
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C4}_p2`,
      order: 2,
      title: 'Soutenir l’équipe, créer la confiance et reconnaître les efforts',
      summary: 'Soutenir chaque membre, favoriser la collaboration et l’entraide, cultiver la confiance par la transparence et pratiquer la reconnaissance et la gratitude.',
      conceptExplanation:
        "**Soutenir l’équipe.** Le leader fait preuve d’**empathie** et aide chacun à surmonter ses difficultés :\n" +
        "• il propose un **accompagnement** : formation, conseils, **mentorat** avec un collègue expérimenté ;\n" +
        "• il donne des **retours constructifs** qui valorisent les **forces** et aident à améliorer les points faibles ;\n" +
        "• il prend le temps d’**entretiens individuels** pour comprendre les aspirations et les besoins de chacun.\n\n" +
        "**Favoriser la collaboration.** La réussite dépend d’un **climat de coopération** : des **moments d’échange réguliers** pour partager idées et avancées, des projets en **binômes** ou en **petits groupes**, un environnement d’**entraide** où chacun ose demander ou proposer de l’aide. Une séance de **recherche d’idées en groupe** (*brainstorming*) où « chaque point de vue est précieux » stimule la participation.\n\n" +
        "**Cultiver la confiance et la transparence.** La confiance est le **socle** du leadership. Le leader **partage les informations importantes**, même quand la situation est **difficile** ; il reste **ouvert aux retours** ; il **assume** ses décisions et **admet ses erreurs**, ce qui montre son humilité. Face à un projet en difficulté, il explique la situation, ses causes et les solutions envisagées, et associe l’équipe à leur recherche.\n\n" +
        "**Pratiquer la reconnaissance.** Un leader **reconnaissant** remercie régulièrement, **félicite publiquement** les réussites individuelles et collectives, et **célèbre** les objectifs atteints. La reconnaissance nourrit la **motivation** et le **sentiment d’appartenance**.",
      keyRule:
        'Soutenir : accompagnement (formation, mentorat), retours constructifs, entretiens individuels. Collaborer : échanges réguliers, binômes, entraide, recherche d’idées en groupe. Confiance : transparence même dans les difficultés, ouverture aux retours, assumer ses décisions et ses erreurs. Reconnaissance : remercier, féliciter publiquement, célébrer.',
      workedExample: {
        title: 'Un projet qui prend du retard',
        statement:
          'L’équipe de Prisca développe un site pour une association. Le serveur choisi par Prisca s’avère trop lent, ce qui retarde le projet de deux semaines. Un développeur débutant est en difficulté sur la base de données. L’équipe commence à s’inquiéter. Que doit faire Prisca ?',
        methodSteps: [
          'Transparence : réunir l’équipe, expliquer le retard et ses causes, sans cacher la situation.',
          'Assumer : « Le choix du serveur était le mien, je me suis trompée ; voici ce que je propose. »',
          'Collaborer : chercher ensemble les solutions (changer d’hébergement, réorganiser le planning).',
          'Soutenir : proposer au débutant de travailler en binôme avec la personne la plus à l’aise en SQL.',
          'Reconnaître : remercier l’équipe pour ses efforts et célébrer la mise en ligne.',
        ],
        conclusion: 'En étant honnête et en impliquant chacun, Prisca transforme une difficulté en renforcement de la confiance.',
        visualSchema: FIG.confiance,
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Soutien',
          stepTitle: 'Aider chacun à progresser',
          paragraphText:
            '• Formation, conseils, mentorat.\n' +
            '• Retours qui valorisent les forces.\n' +
            '• Entretiens individuels.',
          visualSchema: FIG.confiance,
          exercise: qcm(
            `${C4}_p2_q1`,
            'Un membre de l’équipe bloque depuis plusieurs jours sur une partie technique. Quelle réaction du leader relève du soutien ?',
            [
              'Prévoir un échange en tête-à-tête et lui proposer un mentorat avec un collègue expérimenté',
              'Le critiquer devant toute l’équipe',
              'Retirer la tâche sans rien dire',
              'Attendre qu’il se débrouille seul',
            ],
            0,
            'Le leader soutenant écoute les besoins et propose un accompagnement concret.',
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Collaboration',
          stepTitle: 'Un climat d’entraide',
          paragraphText:
            '• Des points d’échange réguliers.\n' +
            '• Travail en binômes ou petits groupes.\n' +
            '• Chacun ose demander de l’aide.',
          exercise: trou(
            `${C4}_p2_q2`,
            'Une séance où l’équipe produit librement un maximum d’idées, sans les juger, s’appelle une séance de ___.',
            ['brainstorming', 'sanction', 'migration', 'notation'],
            0,
            'Le brainstorming (recherche d’idées en groupe) encourage chacun à participer.',
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Transparence',
          stepTitle: 'Dire les choses, même difficiles',
          paragraphText:
            '• Partager les informations importantes.\n' +
            '• Assumer ses décisions.\n' +
            '• Admettre ses erreurs : preuve d’humilité.',
          exercise: qcm(
            `${C4}_p2_q3`,
            'Un projet rencontre un problème grave qui risque de retarder la livraison. Quelle attitude renforce la confiance de l’équipe ?',
            [
              'Expliquer franchement la situation et chercher les solutions avec l’équipe',
              'Cacher le problème en espérant qu’il se règle seul',
              'Accuser un membre de l’équipe',
              'Annoncer que tout va bien',
            ],
            0,
            'La transparence, même dans les moments difficiles, est le socle de la confiance.',
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Reconnaissance',
          stepTitle: 'Remercier et célébrer',
          paragraphText:
            '• Remercier, même pour les petites actions.\n' +
            '• Féliciter publiquement en réunion.\n' +
            '• Célébrer les objectifs atteints.',
          exercise: qcm(
            `${C4}_p2_q4`,
            'Après la réussite d’un projet, quelle action renforce le plus le sentiment d’appartenance de l’équipe ?',
            [
              'Organiser un moment convivial pour remercier chacun de sa contribution',
              'Passer directement au projet suivant sans rien dire',
              'Remercier uniquement le leader',
              'Signaler seulement les erreurs commises',
            ],
            0,
            'Célébrer et remercier publiquement motive et renforce l’esprit d’équipe.',
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Erreurs',
          stepTitle: 'Admettre une erreur ne fait pas perdre l’autorité',
          paragraphText:
            '• Cacher une erreur détruit la confiance.\n' +
            '• L’assumer montre l’exemple.\n' +
            '• L’équipe ose alors signaler ses propres erreurs.',
          exercise: vraiFaux(
            `${C4}_p2_q5`,
            'Un leader ne doit jamais reconnaître ses erreurs devant l’équipe, sinon il perd toute autorité.',
            false,
            'Assumer ses erreurs montre l’humilité et renforce la confiance ; l’équipe ose ensuite être transparente aussi.',
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'exemple',
          stepBadge: 'Exemple',
          stepTheme: 'Retour constructif',
          stepTitle: 'Valoriser les forces',
          paragraphText:
            '• Commencer par ce qui marche.\n' +
            '• Puis le point à améliorer, avec une piste.\n' +
            '• La personne progresse sans se décourager.',
          exercise: qcm(
            `${C4}_p2_q6`,
            'Quel retour du leader valorise les forces tout en aidant à progresser ?',
            [
              '« Ton interface est claire et agréable ; pour la prochaine version, ajoute des messages d’erreur quand un champ est vide. »',
              '« Ton travail est mauvais, recommence tout. »',
              '« C’est bien. » (sans autre précision)',
              '« Les autres font mieux que toi. »',
            ],
            0,
            'Le retour constructif cite une force précise, puis un point d’amélioration avec une piste concrète.',
          ),
        },
        relierStep(
          7,
          'l’esprit d’équipe',
          'Associe chaque attitude à son exemple.',
          relier(
            `${C4}_p2_q7`,
            'Relie chaque attitude à son exemple.',
            [
              ['Soutenir', 'proposer un mentorat'],
              ['Faire collaborer', 'travailler en binômes'],
              ['Être transparent', 'expliquer un retard franchement'],
              ['Reconnaître', 'féliciter en réunion'],
            ],
            'Soutien, collaboration, transparence et reconnaissance soudent une équipe.',
          ),
        ),
      ],
    }),
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C4}_p3`,
      order: 3,
      title: 'Communiquer de façon constructive en équipe',
      summary: 'Communiquer avec respect, écouter activement, formuler une critique en sandwich, encourager le dialogue ouvert, soigner son non verbal, préférer le message « je » au message « tu » et prendre du recul avant de répondre.',
      conceptExplanation:
        "**Communiquer avec respect** : un langage **courtois**, sans mots blessants ni jugements personnels ; un **ton** et des **gestes** bienveillants ; **reconnaître le point de vue de l’autre** avant de présenter le sien. Au lieu de « Ta méthode ne marche pas », on dit : « Je vois ce que tu veux dire ; j’ai une approche un peu différente, pouvons-nous comparer ? »\n\n" +
        "**Écouter activement** : écouter **pour comprendre**, pas pour répondre ; laisser l’autre finir ; **reformuler** (« Si je comprends bien, tu es inquiet pour les délais ? »).\n\n" +
        "**Formuler une critique de façon positive** avec la **méthode sandwich** :\n" +
        "• un **point positif** sincère ;\n" +
        "• la **critique**, portant sur un **comportement précis** (pas sur la personne), avec une **suggestion concrète** ;\n" +
        "• un **encouragement** final.\n\n" +
        "**Encourager le dialogue ouvert** : chacun peut parler sans crainte d’être **interrompu** ou **critiqué** ; on accueille positivement les questions et les idées nouvelles.\n\n" +
        "**Soigner son non verbal** : posture **ouverte** (bras décroisés), **contact visuel** bienveillant, **voix calme et posée**. Il doit être **cohérent** avec les mots.\n\n" +
        "**Clarifier ses intentions et parler en « je »** : annoncer un **but constructif** (« Je veux qu’on trouve une solution ensemble ») ; préférer le **message « je »**, qui exprime son ressenti, au **message « tu »**, qui **accuse** : « J’ai l’impression qu’on a pris du retard sur le planning » plutôt que « Tu n’as pas respecté le planning ».\n\n" +
        "**Prendre du recul** : en cas de tension, **respirer** et compter jusqu’à dix, **noter** ses idées, ou **reporter** la discussion : « Merci pour ton retour ; j’aimerais y réfléchir et en reparler demain. »",
      keyRule:
        'Communication constructive : respect (ton, mots, point de vue de l’autre), écoute active, critique en sandwich (positif, critique précise + suggestion, encouragement), dialogue ouvert, non verbal cohérent, message « je » plutôt que « tu », recul avant de répondre en cas de tension.',
      workedExample: {
        title: 'Un module rendu en retard',
        statement:
          'Dans le projet de Rachel, Éric a rendu son module d’authentification avec trois jours de retard, ce qui a bloqué les tests. Rachel est agacée et a envie de lui écrire : « Tu bloques toute l’équipe, comme d’habitude ! » Proposer une communication constructive.',
        methodSteps: [
          'Prendre du recul : attendre d’être calme avant de lui parler.',
          'Clarifier son intention : « Je voudrais qu’on trouve ensemble comment éviter ce blocage la prochaine fois. »',
          'Sandwich : « Ton module fonctionne très bien et le code est propre. Le retard de trois jours a bloqué les tests ; pourrais-tu prévenir dès qu’une tâche risque de déborder ? Avec ça, notre organisation sera parfaite. »',
          'Message « je » et écoute : « J’ai été stressée par l’échéance » ; puis écouter ses raisons et reformuler.',
        ],
        conclusion: 'Rachel obtient un changement concret sans humilier Éric ni abîmer la relation.',
        visualSchema: FIG.sandwich,
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Respect',
          stepTitle: 'Le socle de l’échange',
          paragraphText:
            '• Langage courtois, sans jugement personnel.\n' +
            '• Ton et gestes bienveillants.\n' +
            '• Reconnaître le point de vue de l’autre d’abord.',
          exercise: qcm(
            `${C4}_p3_q1`,
            'Vous n’êtes pas d’accord avec l’architecture proposée par un collègue. Quelle formulation est respectueuse ?',
            [
              '« Je comprends ton choix ; j’ai une autre idée, pouvons-nous comparer les deux ? »',
              '« Ton architecture est nulle. »',
              '« N’importe qui verrait que c’est faux. »',
              '« On fera comme je dis. »',
            ],
            0,
            'On reconnaît d’abord le point de vue de l’autre, puis on propose le sien sans jugement.',
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Sandwich',
          stepTitle: 'Positif, critique, encouragement',
          paragraphText:
            '• Un point positif sincère.\n' +
            '• La critique : un fait précis + une suggestion.\n' +
            '• Un encouragement pour finir.',
          visualSchema: FIG.sandwich,
          exercise: trou(
            `${C4}_p3_q2`,
            'La méthode qui place une critique entre un point positif et un encouragement s’appelle la critique en ___.',
            ['sandwich', 'escalier', 'miroir', 'cascade'],
            0,
            'Comme un sandwich : positif, critique, positif.',
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Message « je »',
          stepTitle: 'Parler de soi plutôt qu’accuser',
          paragraphText:
            '• « Tu » accuse et ferme le dialogue.\n' +
            '• « Je » exprime un ressenti et invite à coopérer.\n' +
            '• Annoncer un but constructif.',
          visualSchema: FIG.jeTu,
          exercise: qcm(
            `${C4}_p3_q3`,
            'Quelle phrase est un message « je » constructif ?',
            [
              '« J’ai l’impression qu’on a pris du retard ; j’aimerais qu’on revoie le planning ensemble. »',
              '« Tu ne respectes jamais rien. »',
              '« Tu as encore tout gâché. »',
              '« Vous êtes tous en retard par votre faute. »',
            ],
            0,
            'Le message « je » exprime un ressenti et propose une solution commune, sans accuser.',
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Recul',
          stepTitle: 'Ne pas répondre à chaud',
          paragraphText:
            '• Respirer, compter jusqu’à dix.\n' +
            '• Noter ses idées avant de parler.\n' +
            '• Reporter la discussion si besoin.',
          exercise: qcm(
            `${C4}_p3_q4`,
            'Un collègue critique votre travail de façon abrupte devant l’équipe et vous sentez la colère monter. Quelle réponse permet de prendre du recul ?',
            [
              '« Merci pour ton retour ; j’aimerais y réfléchir et en reparler avec toi demain. »',
              '« Et toi, tu crois que ton travail est meilleur ? »',
              'Quitter la salle en claquant la porte',
              'Ne plus jamais lui adresser la parole',
            ],
            0,
            'Reporter la discussion évite une réaction à chaud et permet une réponse plus constructive.',
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Critique précise',
          stepTitle: 'Le comportement, pas la personne',
          paragraphText:
            '• « Tu es négligent » vise la personne.\n' +
            '• « Trois valeurs du tableau sont fausses » vise un fait.\n' +
            '• Une critique vague ne permet pas de progresser.',
          exercise: vraiFaux(
            `${C4}_p3_q5`,
            'Dans une critique en sandwich, la partie centrale peut rester vague, du type « ton travail manque de sérieux ».',
            false,
            'La critique doit porter sur un comportement précis et proposer une suggestion concrète, sinon la personne ne sait pas quoi améliorer.',
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'exemple',
          stepBadge: 'Exemple',
          stepTheme: 'Dialogue ouvert',
          stepTitle: 'Inviter chacun à parler',
          paragraphText:
            '• « Nous aimerions beaucoup connaître ton avis. »\n' +
            '• Accueillir positivement les idées nouvelles.\n' +
            '• Posture ouverte, voix calme.',
          exercise: qcm(
            `${C4}_p3_q6`,
            'Quelle attitude favorise le mieux un dialogue ouvert pendant une réunion d’équipe ?',
            [
              'Inviter les plus discrets à s’exprimer et accueillir chaque idée sans la juger d’emblée',
              'Couper la parole dès qu’une idée semble mauvaise',
              'Croiser les bras et soupirer pendant les interventions',
              'Ne laisser parler que le responsable',
            ],
            0,
            'Un climat où chacun parle sans crainte d’être interrompu ou jugé favorise le dialogue.',
          ),
        },
        relierStep(
          7,
          'la communication constructive',
          'Associe chaque technique à son exemple.',
          relier(
            `${C4}_p3_q7`,
            'Relie chaque technique à son exemple.',
            [
              ['Message « je »', '« J’ai l’impression que… »'],
              ['Critique en sandwich', 'positif, critique, encouragement'],
              ['Prendre du recul', 'en reparler demain'],
              ['Non verbal ouvert', 'bras décroisés, regard bienveillant'],
            ],
            'Respect, précision et calme rendent les échanges utiles, même dans le désaccord.',
          ),
        ),
      ],
    }),
  ],
};
