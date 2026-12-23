import type { CurriculumChapter } from '../../../../lib/curriculum/types';
import { makePoint, qcm, relier, relierStep, trou, vraiFaux } from '../entd_l2/_helpers';
import { chaines, emboites, etoile, relation } from './_figures';

const C5 = 'lmd_srit_l2_dev_perso_ch5';
const SOURCE = 'SRIT L2 — Développement personnel';

const FIG = {
  resilience: etoile(
    'Les ressources de la résilience',
    'Rebondir après un échec s’apprend : six appuis à cultiver.',
    'Résilience',
    [
      { label: 'Accepter\nses erreurs', color: 'blue' },
      { label: 'Apprendre de\nl’expérience', color: 'violet' },
      { label: 'Stratégies face\nà l’adversité', color: 'green' },
      { label: 'Optimisme\nréaliste', color: 'orange' },
      { label: 'Patience et\npersévérance', color: 'blue' },
      { label: 'Souvenir des\nréussites passées', color: 'violet' },
    ],
  ),
  erreurPersonne: relation(
    'L’erreur n’est pas la personne',
    'Une erreur est un événement, pas une étiquette définitive.',
    ['Pensée qui juge la personne', 'Pensée qui regarde l’événement'],
    [
      ['« Je suis nul. »', '« J’ai raté cette présentation ; je peux comprendre pourquoi. »'],
      ['« Je ne serai jamais développeur. »', '« Ce projet a échoué ; il m’apprend à mieux tester mon code. »'],
      ['« Je suis un échec. »', '« Cet échec ne définit pas ma valeur. »'],
    ],
  ),
  analyse: chaines(
    'Apprendre d’un échec en trois temps',
    'On analyse, on identifie ce qu’il faut améliorer, puis on s’engage sur une action.',
    ['Étape', 'Exemple : stage refusé'],
    [
      ['1. analyser ce qui a\nmarché ou non', 'CV clair, mais entretien\nmal préparé'],
      ['2. identifier la\ncompétence à travailler', 'présenter ses projets\nen 2 minutes'],
      ['3. prendre un\nengagement concret', 'répéter son pitch avec\nun ami chaque semaine'],
    ],
    ['violet', 'green'],
  ),
  optimisme: chaines(
    'Trois techniques pour cultiver l’optimisme',
    'L’optimisme réaliste ne nie pas les difficultés : il cherche les solutions.',
    ['Technique', 'En pratique'],
    [
      ['la gratitude', 'noter chaque soir trois\nchoses positives'],
      ['la visualisation\ndu succès', 's’imaginer franchir\nl’obstacle'],
      ['la reformulation', 'transformer une pensée\nnégative en pensée utile'],
    ],
    ['orange', 'blue'],
  ),
  zones: emboites(
    'Zone de confort, zone d’apprentissage, zone de panique',
    'On progresse en sortant de sa zone de confort par petits défis, sans sauter jusqu’à la panique.',
    [
      { label: 'Zone de panique', sub: 'défi trop brutal : on bloque', color: 'red' },
      { label: 'Zone d’apprentissage', sub: 'défis progressifs : on grandit', color: 'green' },
      { label: 'Zone de confort', sub: 'habitudes, routine, sécurité', color: 'blue' },
    ],
  ),
  controle: chaines(
    'Le lâcher-prise : trier ce qui dépend de moi',
    'On met son énergie là où l’on peut agir.',
    ['Ne dépend pas de moi', 'Dépend de moi'],
    [
      ['le nouveau logiciel\nimposé par l’entreprise', 'me former et apprendre\nses fonctions'],
      ['la date de l’examen', 'mon planning de révision'],
      ['la décision du recruteur', 'la qualité de ma\npréparation'],
    ],
    ['slate', 'green'],
  ),
  changement: relation(
    'Accompagner un changement',
    'Quatre attitudes pour traverser une période de transition.',
    ['Attitude', 'Ce que l’on fait', 'Exemple'],
    [
      ['Curiosité', 'se demander ce que le changement peut apporter', 'se renseigner sur la nouvelle méthode de travail'],
      ['Accepter l’inconfort', 'se rappeler que l’inconfort est normal et passager', 'les premières semaines d’un nouveau stage'],
      ['Objectifs SMART', 'se fixer des étapes courtes et datées', 'maîtriser les nouvelles procédures d’ici la fin du mois'],
      ['Compétences transférables', 'repérer ce que l’on sait déjà faire', 'communication, organisation, résolution de problèmes'],
    ],
  ),
};

export const DP_CH5: CurriculumChapter = {
  id: C5,
  subjectId: 'lmd_dev_perso',
  gradeLevel: 'lmd_srit_l2',
  order: 5,
  title: 'Chapitre 5 — Résilience et adaptation au changement',
  summary:
    'Développer la résilience face aux échecs (accepter ses erreurs, apprendre de l’expérience, gérer l’adversité), cultiver l’optimisme, la persévérance et le souvenir de ses réussites, puis accueillir le changement : lâcher-prise, sortie de la zone de confort, curiosité et objectifs.',
  contentVersion: 2,
  source: `${SOURCE}, module 5`,
  points: [
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C5}_p1`,
      order: 1,
      title: 'Rebondir après un échec',
      summary: 'Définir la résilience, accepter ses erreurs (auto-compassion, distinguer l’erreur de la personne, analyse objective), apprendre de ses échecs et mettre en place des stratégies face à l’adversité.',
      conceptExplanation:
        "La **résilience** est la capacité à **rebondir** après un échec ou une épreuve. Elle repose sur l’**acceptation des erreurs**, la capacité à **apprendre de ses expériences** et des **stratégies** pour faire face à l’adversité. Elle **s’apprend** et se renforce avec la pratique.\n\n" +
        "**1. Accepter ses erreurs pour avancer.** L’erreur fait partie de tout apprentissage. Trois techniques :\n" +
        "• l’**auto-compassion** : se pardonner, éviter de se critiquer excessivement, se parler comme on parlerait à un ami ;\n" +
        "• **distinguer l’erreur de la personne** : l’erreur est un **événement**, pas une **étiquette définitive** (« j’ai raté cette présentation » et non « je suis nul ») ;\n" +
        "• **revoir les circonstances avec objectivité** : quels éléments **extérieurs** (temps, matériel) et **intérieurs** (préparation, stress) ont joué ?\n\n" +
        "**2. Apprendre de ses échecs** pour ne pas les répéter :\n" +
        "• **analyser** objectivement ce qui a fonctionné et ce qui n’a pas fonctionné (prendre des notes, utiliser une grille) ;\n" +
        "• **identifier** les compétences ou les attitudes à améliorer ;\n" +
        "• prendre des **engagements concrets** pour appliquer les leçons. Exemple : une promotion refusée pour un manque d’organisation conduit à suivre une formation en gestion de projet.\n\n" +
        "**3. Gérer l’adversité** :\n" +
        "• pratiquer la **pleine conscience** pour rester ancré dans le présent et réduire le stress ;\n" +
        "• se fixer des **objectifs intermédiaires** et réalistes, qui reconstruisent la confiance pas à pas ;\n" +
        "• **s’entourer** de personnes positives (amis, mentors) pour trouver soutien et conseils.",
      keyRule:
        'Résilience = rebondir après un échec ; elle s’apprend. Accepter : auto-compassion, l’erreur est un événement et non une étiquette, analyse objective des causes. Apprendre : analyser, identifier ce qu’il faut améliorer, s’engager concrètement. Adversité : pleine conscience, objectifs intermédiaires, entourage positif.',
      workedExample: {
        title: 'Un projet de fin d’année refusé',
        statement:
          'L’application de gestion de bibliothèque de Ruth a été refusée par le jury : elle plantait pendant la démonstration. Ruth se dit : « Je suis nulle en développement, je devrais arrêter. » Elle dispose de deux mois pour représenter son projet. Appliquer les étapes de la résilience.',
        methodSteps: [
          'Auto-compassion et distinction : « Ma démonstration a échoué ; cela ne fait pas de moi une mauvaise développeuse. »',
          'Analyse objective : interface appréciée par le jury ; plantage dû à des données non vérifiées et à aucun test avant la démonstration.',
          'Compétence à travailler et engagement : apprendre à écrire des tests et valider toutes les saisies ; une répétition complète une semaine avant.',
          'Adversité : objectifs intermédiaires (tests du module de prêt la première semaine…) et l’aide d’un camarade plus avancé.',
        ],
        conclusion: 'L’échec devient un plan d’action ; Ruth représente un projet plus solide.',
        visualSchema: FIG.analyse,
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Résilience',
          stepTitle: 'Rebondir',
          paragraphText:
            '• La capacité à se relever après un échec.\n' +
            '• Accepter, apprendre, s’adapter.\n' +
            '• Elle s’apprend et se renforce.',
          visualSchema: FIG.resilience,
          exercise: qcm(
            `${C5}_p1_q1`,
            'Qu’est-ce que la résilience ?',
            [
              'La capacité à rebondir après un échec et à en tirer des leçons',
              'Le fait de ne jamais échouer',
              'Le refus de reconnaître ses erreurs',
              'Un talent que l’on a ou que l’on n’a pas, sans possibilité de progresser',
            ],
            0,
            'La résilience est la capacité à se relever et à apprendre d’une épreuve ; elle se développe.',
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Auto-compassion',
          stepTitle: 'Se traiter comme un ami',
          paragraphText:
            '• Se pardonner ses erreurs.\n' +
            '• Éviter la critique excessive de soi.\n' +
            '• L’erreur est un événement, pas une étiquette.',
          visualSchema: FIG.erreurPersonne,
          exercise: qcm(
            `${C5}_p1_q2`,
            'Après une mauvaise note en thermodynamique, quelle pensée traduit l’auto-compassion ?',
            [
              '« Cette note est décevante, mais elle ne définit pas ma valeur ; je vais voir ce qui m’a manqué. »',
              '« Je suis stupide, je ne comprendrai jamais rien. »',
              '« C’est entièrement la faute du professeur. »',
              '« Peu importe, je n’ouvrirai plus ce cours. »',
            ],
            0,
            'L’auto-compassion reconnaît la déception sans se dévaloriser et ouvre sur l’analyse.',
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Apprendre',
          stepTitle: 'Analyser, identifier, s’engager',
          paragraphText:
            '• Ce qui a marché, ce qui n’a pas marché.\n' +
            '• La compétence ou l’attitude à améliorer.\n' +
            '• Un engagement concret et daté.',
          visualSchema: FIG.analyse,
          exercise: trou(
            `${C5}_p1_q3`,
            'Pour apprendre d’un échec, on analyse ce qui s’est passé, on identifie ce qu’il faut améliorer, puis on prend un ___ concret.',
            ['engagement', 'congé', 'reproche', 'risque inutile'],
            0,
            'L’engagement concret transforme la leçon en changement réel.',
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Objectivité',
          stepTitle: 'Causes extérieures et intérieures',
          paragraphText:
            '• Extérieures : délais, matériel, contexte.\n' +
            '• Intérieures : préparation, organisation, stress.\n' +
            '• On agit sur celles qui dépendent de soi.',
          exercise: qcm(
            `${C5}_p1_q4`,
            'Un étudiant a raté une soutenance : la salle était bruyante, mais il n’avait pas répété et a dépassé son temps. Quelle analyse est la plus objective et la plus utile ?',
            [
              'Le bruit a gêné, mais l’absence de répétition et le dépassement de temps dépendent de lui : il répétera chronomètre en main',
              'Tout est la faute du bruit',
              'Tout est de sa faute, il est incapable',
              'Il ne faut surtout pas y repenser',
            ],
            0,
            'L’analyse objective distingue causes extérieures et intérieures, et retient ce sur quoi l’on peut agir.',
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Accepter',
          stepTitle: 'Accepter n’est pas se résigner',
          paragraphText:
            '• Accepter : reconnaître l’erreur sans se juger.\n' +
            '• Se résigner : abandonner.\n' +
            '• L’acceptation prépare l’action.',
          exercise: vraiFaux(
            `${C5}_p1_q5`,
            'Accepter ses erreurs signifie renoncer à s’améliorer.',
            false,
            'Accepter, c’est prendre du recul sans se juger ; c’est justement le point de départ de l’amélioration.',
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'exemple',
          stepBadge: 'Exemple',
          stepTheme: 'Adversité',
          stepTitle: 'Ne pas rester seul',
          paragraphText:
            '• Parler de ses difficultés à un ami ou un mentor.\n' +
            '• Se fixer des objectifs intermédiaires.\n' +
            '• Garder un rituel de calme : respiration, pleine conscience.',
          exercise: qcm(
            `${C5}_p1_q6`,
            'Après un échec à un concours, quelle stratégie aide le plus à gérer l’adversité ?',
            [
              'Se fixer des objectifs intermédiaires et en parler à des personnes qui encouragent et conseillent',
              'S’isoler et ne plus en parler à personne',
              'Viser immédiatement trois concours plus difficiles',
              'Se répéter que l’on n’y arrivera jamais',
            ],
            0,
            'Objectifs intermédiaires et entourage positif reconstruisent la confiance progressivement.',
          ),
        },
        relierStep(
          7,
          'la résilience',
          'Associe chaque technique à son exemple.',
          relier(
            `${C5}_p1_q7`,
            'Relie chaque technique à son exemple.',
            [
              ['Auto-compassion', 'se pardonner une erreur'],
              ['Distinguer erreur et personne', '« J’ai raté », pas « je suis nul »'],
              ['Engagement concret', 'répéter chaque semaine'],
              ['Entourage positif', 'demander conseil à un mentor'],
            ],
            'Chaque échec devient une étape d’apprentissage.',
          ),
        ),
      ],
    }),
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C5}_p2`,
      order: 2,
      title: 'Optimisme, persévérance et réussites passées',
      summary: 'Transformer les défis en objectifs de croissance, cultiver l’optimisme (gratitude, visualisation, reformulation), faire preuve de patience et de persévérance, et s’appuyer sur ses réussites passées.',
      conceptExplanation:
        "**Transformer les défis en objectifs de croissance.** Un esprit résilient ne voit pas l’échec comme une **fin**, mais comme une **étape** du progrès. On **redéfinit** l’échec comme un élément naturel de l’apprentissage, on se fixe des **objectifs d’apprentissage** (acquérir une compétence, une habitude) et l’on **revalorise** les expériences difficiles en repérant ce qu’elles nous ont appris (persévérance, analyse, gestion du risque).\n\n" +
        "**Cultiver l’optimisme.** L’optimisme est un facteur clé de la résilience : il aide à **trouver des solutions** et à garder le moral. Trois techniques :\n" +
        "• la **gratitude** : noter chaque jour **trois choses positives**, même simples (« le soutien de mes proches », « j’ai appris quelque chose cette semaine ») ;\n" +
        "• la **visualisation** du succès : s’imaginer surmonter l’obstacle et atteindre l’objectif ;\n" +
        "• la **reformulation** des pensées négatives en pensées **encourageantes et réalistes**.\n" +
        "L’optimisme utile est **réaliste** : il ne nie pas les difficultés, il cherche comment les dépasser.\n\n" +
        "**Patience et persévérance.** La résilience demande du **temps**. On se fixe de **petits objectifs réguliers** (par exemple 10 mots de vocabulaire par jour, soit 70 par semaine), on **reconnaît chaque progrès** et l’on fait des **pauses** pour se ressourcer.\n\n" +
        "**S’appuyer sur ses réussites passées.** Se rappeler les épreuves déjà surmontées renforce la confiance en période de doute : faire la **liste** de ses succès et des défis surmontés, **visualiser** une réussite marquante face à un nouvel obstacle, tenir un **journal de résilience** où l’on note chaque obstacle franchi et la leçon apprise.",
      keyRule:
        'Défi = objectif de croissance : redéfinir l’échec, objectifs d’apprentissage. Optimisme réaliste : gratitude (3 choses positives par jour), visualisation, reformulation. Persévérance : petits objectifs réguliers, célébrer les progrès, pauses. Réussites passées : liste des succès, visualisation, journal de résilience.',
      workedExample: {
        title: 'Un semestre difficile',
        statement:
          'Jean a échoué à deux matières au premier semestre. Il se décourage : « Je n’ai jamais réussi quoi que ce soit. » Pourtant, il a obtenu son baccalauréat avec mention et a réparé seul le réseau Wi-Fi de sa famille. Comment l’aider à rebondir ?',
        methodSteps: [
          'Réussites passées : lister le baccalauréat, le réseau réparé, ses autres matières validées. Sa phrase « jamais rien réussi » est fausse.',
          'Défi en objectif de croissance : « Je vais apprendre à mieux planifier mes révisions. »',
          'Persévérance : petits objectifs réguliers (un chapitre par semaine dans chaque matière à rattraper), en cochant chaque étape.',
          'Optimisme : chaque soir, noter trois choses positives ; visualiser la réussite du rattrapage.',
        ],
        conclusion: 'Jean retrouve des preuves de ses capacités et un chemin concret pour avancer.',
        visualSchema: FIG.optimisme,
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Croissance',
          stepTitle: 'L’échec comme étape',
          paragraphText:
            '• Un échec n’est pas une fin.\n' +
            '• C’est une étape vers l’amélioration.\n' +
            '• On en tire des objectifs d’apprentissage.',
          exercise: qcm(
            `${C5}_p2_q1`,
            'Un étudiant dont la petite entreprise de création de sites a fermé se dit : « J’ai appris à démarcher des clients et à gérer un budget ; je vais me former au marketing digital. » Quelle attitude adopte-t-il ?',
            [
              'Il transforme son échec en objectif de croissance',
              'Il nie son échec',
              'Il abandonne tout projet',
              'Il rejette la faute sur ses clients',
            ],
            0,
            'Il repère ce que l’expérience lui a appris et se fixe un nouvel objectif d’apprentissage.',
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Optimisme',
          stepTitle: 'Gratitude, visualisation, reformulation',
          paragraphText:
            '• Gratitude : trois choses positives chaque jour.\n' +
            '• Visualiser la réussite.\n' +
            '• Reformuler les pensées négatives.',
          visualSchema: FIG.optimisme,
          exercise: trou(
            `${C5}_p2_q2`,
            'Noter chaque soir trois choses positives de sa journée est un exercice de ___.',
            ['gratitude', 'procrastination', 'migration', 'proxémie'],
            0,
            'La gratitude oriente l’attention vers ce qui va bien et entretient un état d’esprit positif.',
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Persévérance',
          stepTitle: 'Avancer pas à pas',
          paragraphText:
            '• De petits objectifs réguliers.\n' +
            '• Reconnaître et célébrer chaque progrès.\n' +
            '• Faire des pauses pour se ressourcer.',
          exercise: qcm(
            `${C5}_p2_q3`,
            'Une étudiante veut apprendre l’anglais technique en apprenant 15 mots nouveaux par jour. Combien de mots aura-t-elle appris au bout de 4 semaines si elle tient ce rythme chaque jour ?',
            ['420 mots', '60 mots', '105 mots', '300 mots'],
            0,
            '4 semaines font 28 jours ; 28 × 15 = 420 mots. De petits objectifs quotidiens produisent de grands résultats.',
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Réussites passées',
          stepTitle: 'Se rappeler qu’on a déjà réussi',
          paragraphText:
            '• Lister ses succès et les défis surmontés.\n' +
            '• Visualiser une réussite marquante.\n' +
            '• Tenir un journal de résilience.',
          exercise: qcm(
            `${C5}_p2_q4`,
            'Qu’écrit-on dans un journal de résilience ?',
            [
              'Chaque obstacle surmonté et la leçon qu’on en a tirée',
              'Uniquement les échecs, pour ne pas les oublier',
              'La liste des tâches du jour',
              'Les défauts des autres',
            ],
            0,
            'Le journal de résilience rassemble les preuves que l’on sait surmonter les difficultés.',
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Optimisme réaliste',
          stepTitle: 'Positif ne veut pas dire aveugle',
          paragraphText:
            '• L’optimisme ne nie pas les difficultés.\n' +
            '• Il cherche comment les dépasser.\n' +
            '• « Tout ira bien sans rien faire » n’est pas de l’optimisme.',
          exercise: vraiFaux(
            `${C5}_p2_q5`,
            'Être optimiste, c’est penser que tout se réglera tout seul, sans avoir besoin d’agir.',
            false,
            'L’optimisme utile est réaliste : il reconnaît la difficulté et pousse à chercher des solutions.',
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'exemple',
          stepBadge: 'Exemple',
          stepTheme: 'Visualisation',
          stepTitle: 'S’imaginer réussir',
          paragraphText:
            '• Fermer les yeux, imaginer la scène réussie.\n' +
            '• Les gestes, les mots, le résultat.\n' +
            '• Puis préparer concrètement.',
          exercise: qcm(
            `${C5}_p2_q6`,
            'Avant son entretien de rattrapage, Lucie s’imagine en train d’expliquer calmement son projet et de répondre aux questions du jury. Quelle technique utilise-t-elle ?',
            ['La visualisation du succès', 'La migration des tâches', 'La méthode Pomodoro', 'La critique en sandwich'],
            0,
            'Visualiser la réussite renforce la confiance et prépare mentalement à l’épreuve.',
          ),
        },
        relierStep(
          7,
          'l’optimisme et la persévérance',
          'Associe chaque technique à son exemple.',
          relier(
            `${C5}_p2_q7`,
            'Relie chaque technique à son exemple.',
            [
              ['Gratitude', 'trois choses positives par jour'],
              ['Visualisation', 's’imaginer réussir'],
              ['Persévérance', 'un petit objectif chaque jour'],
              ['Journal de résilience', 'noter les obstacles franchis'],
            ],
            'Ces habitudes entretiennent la motivation dans les périodes difficiles.',
          ),
        ),
      ],
    }),
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C5}_p3`,
      order: 3,
      title: 'Accueillir le changement et sortir de sa zone de confort',
      summary: 'Pratiquer le lâcher-prise (agir sur ce qui dépend de soi), sortir de sa zone de confort par petits défis, cultiver la curiosité, accepter l’inconfort temporaire, revoir ses changements passés, se fixer des objectifs et s’appuyer sur ses compétences transférables.',
      conceptExplanation:
        "Accepter le **changement** (nouveau logiciel, nouvelle organisation, nouveau stage) favorise le développement personnel et professionnel. Cela demande de **lâcher prise** et d’**oser sortir de sa zone de confort**.\n\n" +
        "**Le lâcher-prise** consiste à renoncer à **tout contrôler** et à accepter que certaines situations nous échappent. On **concentre son énergie sur ce qui dépend de soi** et l’on laisse de côté ce qui n’en dépend pas ; on voit le changement comme une **expérience enrichissante** plutôt que comme une menace. Exemple : l’entreprise impose un nouveau logiciel ; on ne choisit pas l’outil, mais on choisit de **l’apprendre**.\n\n" +
        "**La zone de confort** regroupe nos **habitudes**, nos **routines** et nos **certitudes**. Elle rassure, mais **limite** les occasions d’apprendre. On en sort par de **petits défis progressifs** : c’est la **zone d’apprentissage**. Un défi trop brutal fait basculer dans la **zone de panique**, où l’on se bloque. On s’aide d’**affirmations positives** et du **soutien** de personnes qui ont déjà relevé ce défi.\n\n" +
        "**Cultiver la curiosité** : se demander « Qu’est-ce que ce changement peut m’apporter ? Quelles compétences pourrais-je développer ? », se **documenter**, adopter un esprit d’**explorateur**.\n\n" +
        "**Accepter l’inconfort temporaire** : tout apprentissage est inconfortable au début ; l’inconfort **diminue avec la pratique**. On fixe des **attentes réalistes** et l’on utilise la respiration profonde contre l’anxiété.\n\n" +
        "**Revoir ses changements passés** (déménagement, entrée à l’université) : lister ce qu’ils nous ont appris rappelle que le changement est souvent source de **croissance**.\n\n" +
        "**Se fixer des objectifs** courts et **SMART** (« comprendre les nouvelles procédures d’ici la fin du mois ») et **réévaluer** régulièrement ses progrès.\n\n" +
        "**Renforcer sa confiance** en repérant ses **compétences transférables** (communication, organisation, résolution de problèmes), en **visualisant** une adaptation réussie et en pratiquant l’**auto-encouragement**.",
      keyRule:
        'Lâcher-prise : agir sur ce qui dépend de soi, accepter le reste. Zone de confort → zone d’apprentissage par petits défis (pas de saut jusqu’à la panique). Curiosité, inconfort accepté comme passager, leçons des changements passés, objectifs SMART courts, compétences transférables et auto-encouragement.',
      workedExample: {
        title: 'Un stage dans une nouvelle ville',
        statement:
          'Ange obtient un stage de six mois en administration de serveurs Linux dans une autre ville. Il n’a jamais vécu seul et n’a utilisé que Windows. Il est tenté de refuser. Comment l’aider à accueillir ce changement ?',
        methodSteps: [
          'Lâcher-prise : il ne choisit pas le système utilisé par l’entreprise, mais il peut se former à Linux dès maintenant.',
          'Zone d’apprentissage : petits défis progressifs (installer Linux sur un vieux PC, puis apprendre dix commandes, puis configurer un serveur web).',
          'Curiosité et inconfort : « Que vais-je apprendre ? » ; les premières semaines seront déstabilisantes, c’est normal et passager.',
          'Changements passés et compétences transférables : il s’est adapté à l’université ; il sait déjà résoudre des problèmes et communiquer.',
          'Objectif SMART : « Maîtriser les commandes de base de Linux d’ici le début du stage, dans un mois. »',
        ],
        conclusion: 'Le changement devient un projet préparé plutôt qu’une menace.',
        visualSchema: FIG.zones,
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Lâcher-prise',
          stepTitle: 'Agir sur ce qui dépend de soi',
          paragraphText:
            '• Renoncer à tout contrôler.\n' +
            '• Mettre son énergie là où l’on peut agir.\n' +
            '• Voir le changement comme une expérience.',
          visualSchema: FIG.controle,
          exercise: qcm(
            `${C5}_p3_q1`,
            'L’université change le logiciel de gestion des notes et des emplois du temps. Quelle attitude relève du lâcher-prise ?',
            [
              'Accepter le nouvel outil et prendre le temps d’apprendre à l’utiliser',
              'Refuser de l’ouvrir et continuer à réclamer l’ancien',
              'Passer ses journées à se plaindre du changement',
              'Abandonner ses études',
            ],
            0,
            'On ne contrôle pas le choix de l’outil, mais on contrôle la façon de s’y adapter.',
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Zones',
          stepTitle: 'Confort, apprentissage, panique',
          paragraphText:
            '• **Confort** : habitudes, sécurité, peu d’apprentissage.\n' +
            '• **Apprentissage** : défis progressifs, on grandit.\n' +
            '• **Panique** : défi trop brutal, on bloque.',
          visualSchema: FIG.zones,
          exercise: trou(
            `${C5}_p3_q2`,
            'Relever un défi un peu au-dessus de son niveau, ni trop facile ni trop brutal, place dans la zone d’___.',
            ['apprentissage', 'abandon', 'ennui', 'oubli'],
            0,
            'La zone d’apprentissage se situe entre la zone de confort et la zone de panique : c’est là que l’on progresse.',
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Petits défis',
          stepTitle: 'Sortir de sa zone de confort',
          paragraphText:
            '• Des défis petits et progressifs.\n' +
            '• Des affirmations positives avant de se lancer.\n' +
            '• Le soutien de personnes expérimentées.',
          exercise: qcm(
            `${C5}_p3_q3`,
            'Un étudiant timide doit, dans deux mois, animer un atelier de présentation de son club informatique. Quel plan respecte la sortie progressive de la zone de confort ?',
            [
              'Présenter d’abord une courte démonstration à trois amis, puis à son club, puis animer l’atelier',
              'Refuser l’atelier pour rester tranquille',
              'Accepter dès demain une conférence devant 500 personnes',
              'Attendre de ne plus être timide pour commencer',
            ],
            0,
            'Les étapes progressives élargissent la zone de confort sans basculer dans la panique.',
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Adaptation',
          stepTitle: 'Curiosité, objectifs, compétences',
          paragraphText:
            '• « Que peut m’apporter ce changement ? »\n' +
            '• Des objectifs SMART courts.\n' +
            '• Repérer ses compétences transférables.',
          visualSchema: FIG.changement,
          exercise: qcm(
            `${C5}_p3_q4`,
            'Une technicienne passe du support informatique à la gestion de projet. Lesquelles de ses compétences sont transférables ?',
            [
              'La communication avec les utilisateurs, l’organisation et la résolution de problèmes',
              'Aucune : elle doit tout réapprendre de zéro',
              'Uniquement sa connaissance d’un ancien logiciel',
              'Seulement sa vitesse de frappe',
            ],
            0,
            'Communication, organisation et résolution de problèmes servent dans la plupart des fonctions.',
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Inconfort',
          stepTitle: 'L’inconfort n’est pas un signal d’échec',
          paragraphText:
            '• Tout apprentissage est inconfortable au début.\n' +
            '• L’inconfort diminue avec la pratique.\n' +
            '• Il faut des attentes réalistes.',
          exercise: vraiFaux(
            `${C5}_p3_q5`,
            'Se sentir dépassé pendant les premières semaines d’un nouveau stage prouve que l’on n’est pas fait pour ce poste.',
            false,
            'L’inconfort du début est normal et passager ; il diminue à mesure que l’on se familiarise avec le nouvel environnement.',
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'exemple',
          stepBadge: 'Exemple',
          stepTheme: 'Changements passés',
          stepTitle: 'On s’est déjà adapté',
          paragraphText:
            '• Entrée à l’université, déménagement, nouveau groupe.\n' +
            '• Lister ce que ces changements ont apporté.\n' +
            '• Le changement est souvent source de croissance.',
          exercise: qcm(
            `${C5}_p3_q6`,
            'Pourquoi est-il utile de repenser aux changements que l’on a déjà vécus, comme son entrée à l’université ?',
            [
              'Pour se rappeler qu’on s’est déjà adapté et que ces transitions ont apporté de nouvelles compétences',
              'Pour regretter le passé',
              'Pour éviter tout nouveau changement',
              'Pour se comparer aux autres',
            ],
            0,
            'Revoir ses changements passés montre que l’on sait s’adapter et que le changement fait grandir.',
          ),
        },
        relierStep(
          7,
          'le changement',
          'Associe chaque notion à sa définition.',
          relier(
            `${C5}_p3_q7`,
            'Relie chaque notion à sa définition.',
            [
              ['Lâcher-prise', 'agir sur ce qui dépend de soi'],
              ['Zone de confort', 'habitudes et sécurité'],
              ['Zone d’apprentissage', 'défis progressifs'],
              ['Compétences transférables', 'savoir-faire utiles ailleurs'],
            ],
            'Accueillir le changement, c’est en faire une occasion d’apprendre.',
          ),
        ),
      ],
    }),
  ],
};
