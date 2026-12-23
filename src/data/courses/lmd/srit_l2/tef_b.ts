import type { CurriculumChapter } from '../../../../lib/curriculum/types';
import { makePoint, qcm, relier, relierStep, trou, vraiFaux } from '../entd_l2/_helpers';
import { chaines, circuit, relation } from './_figures';

const C3 = 'lmd_srit_l2_tef_ch3';
const C4 = 'lmd_srit_l2_tef_ch4';
const SOURCE = 'SRIT L2 — Techniques d’expression française';

const FIG = {
  schema: circuit(
    'Les facteurs de la communication (schéma de Jakobson)',
    'L’émetteur adresse un message au récepteur, grâce à un code commun et par un canal, à propos d’un contexte ; le feedback revient vers l’émetteur.',
    {
      largeur: 440,
      hauteur: 280,
      elems: [
        { k: 'fleche', a: [118, 120], b: [168, 120] },
        { k: 'fleche', a: [272, 120], b: [322, 120] },
        { k: 'fil', pts: [[375, 142], [375, 250], [65, 250]] },
        { k: 'fleche', a: [65, 250], b: [65, 144], color: 'orange' },
        { k: 'texte', x: 220, y: 266, s: 'feedback (rétroaction) : le récepteur répond', color: 'orange', size: 10.5, bold: true },
        { k: 'boite', x: 65, y: 120, w: 104, h: 44, label: 'Émetteur', sub: 'destinateur', color: 'blue' },
        { k: 'boite', x: 220, y: 120, w: 104, h: 44, label: 'Message', sub: 'le contenu', color: 'violet' },
        { k: 'boite', x: 375, y: 120, w: 104, h: 44, label: 'Récepteur', sub: 'destinataire', color: 'green' },
        { k: 'boite', x: 220, y: 42, w: 170, h: 40, label: 'Contexte (référent)', sub: 'ce dont on parle', color: 'slate' },
        { k: 'boite', x: 140, y: 200, w: 130, h: 40, label: 'Code', sub: 'langue, symboles', color: 'slate' },
        { k: 'boite', x: 300, y: 200, w: 130, h: 40, label: 'Canal (contact)', sub: 'voix, papier, réseau', color: 'slate' },
      ],
    },
  ),
  nonVerbal: relation(
    'Les composantes de la communication non verbale',
    'Le corps parle aussi : il peut confirmer les mots… ou les contredire.',
    ['Composante', 'Ce qu’elle montre', 'Exemple'],
    [
      ['Expression du visage', 'joie, stress, colère, étonnement', 'un sourire crispé'],
      ['Gestes et postures', 'ouverture, fermeture, assurance', 'bras croisés'],
      ['Regard', 'attention, gêne, franchise', 'regarder le public'],
      ['Proxémie', 'la distance entre les personnes', 'trop près = malaise'],
      ['Paralangage', 'ton, timbre, intensité, débit de la voix', 'voix tremblante'],
      ['Apparence', 'tenue, signes symboliques', 'tenue adaptée à un entretien'],
    ],
  ),
  types: relation(
    'Les types de communication selon les participants',
    'Qui parle à qui ? La réponse détermine le type de communication.',
    ['Type', 'Participants', 'Caractéristique', 'Exemple'],
    [
      ['Intrapersonnelle', 'soi avec soi', 'émetteur = récepteur', 'se motiver avant un exposé'],
      ['Interpersonnelle', 'deux personnes', 'échange réversible, influence mutuelle', 'entretien enseignant-étudiant'],
      ['De groupe', 'un émetteur, un groupe défini', 'même message pour tous, interactions limitées', 'réunion d’équipe'],
      ['De masse', 'un émetteur, un public immense et anonyme', 'diffusion rapide, réactions peu visibles', 'flash d’information télévisé'],
      ['Extrapersonnelle', 'un humain et un animal', 'surtout non verbale', 'dresser un chien'],
    ],
  ),
  verbal: chaines(
    'Verbal et non verbal',
    'Deux canaux qui fonctionnent ensemble.',
    ['Verbal', 'Non verbal'],
    [
      ['la parole (oral)\net l’écrit', 'visage, gestes,\nposture, regard'],
      ['vocabulaire, syntaxe,\nstyle, clarté', 'distance (proxémie),\nvoix (paralangage)'],
      ['structuré, explicite,\nintentionnel', 'souvent spontané,\nparfois involontaire'],
    ],
    ['blue', 'orange'],
  ),
  fonctions: relation(
    'Les six fonctions du langage (Jakobson)',
    'Chaque fonction est centrée sur un facteur de la communication.',
    ['Fonction', 'Centrée sur', 'Marques', 'Exemple'],
    [
      ['Expressive (émotive)', 'l’émetteur', '« je », exclamations, interjections', '« Je suis épuisé ! »'],
      ['Conative', 'le récepteur', '« tu / vous », impératif, questions', '« Rendez le devoir demain. »'],
      ['Référentielle (informative)', 'le contexte', '3e personne, indicatif, phrases déclaratives', '« Le cours commence à 8 h. »'],
      ['Poétique', 'le message', 'sonorités, figures de style, jeux de mots', 'un slogan, un proverbe'],
      ['Métalinguistique', 'le code', '« c’est-à-dire », définitions', '« Que signifie ce mot ? »'],
      ['Phatique', 'le canal', 'mots de contact', '« Allô ? Vous m’entendez ? »'],
    ],
  ),
  outils: relation(
    'Les outils de communication',
    'Le bon outil dépend du public (interne ou externe), de l’urgence et du besoin de trace.',
    ['Famille', 'Outils', 'Usage'],
    [
      ['Traditionnels', 'presse, radio, télévision, affiches, brochures, cartes de visite', 'toucher un large public, laisser un support'],
      ['Événementiels', 'conférences, journées portes ouvertes, salons', 'rencontrer le public'],
      ['Numériques internes', 'messagerie instantanée, visioconférence, intranet, lettre d’information interne', 'informer et coordonner les équipes'],
      ['Numériques externes', 'site web, blog, e-mail, réseaux sociaux, SMS', 'informer les clients, se faire connaître'],
      ['Collaboratifs', 'plateformes d’équipe, partage de documents, gestion de projet (tableaux de tâches)', 'travailler ensemble à distance'],
      ['Bureautique', 'traitement de texte, tableur, messagerie et agenda', 'rédiger, calculer, organiser'],
    ],
  ),
  choixOutil: chaines(
    'Choisir le bon outil',
    'Trois questions avant d’envoyer un message.',
    ['Besoin', 'Outil adapté'],
    [
      ['urgent et court', 'SMS, appel,\nmessagerie instantanée'],
      ['officiel, à conserver', 'e-mail, courrier,\nnote de service'],
      ['discussion à plusieurs\nà distance', 'visioconférence'],
      ['suivi d’un projet\nen équipe', 'plateforme de gestion\nde projet'],
      ['grand public', 'site web, réseaux\nsociaux, médias'],
    ],
    ['violet', 'green'],
  ),
};

export const TEF_CH3: CurriculumChapter = {
  id: C3,
  subjectId: 'lmd_tef',
  gradeLevel: 'lmd_srit_l2',
  order: 3,
  title: 'Chapitre 3 — Les types et les facteurs de la communication',
  summary:
    'Définir la communication, distinguer communication verbale et non verbale, reconnaître les communications intrapersonnelle, interpersonnelle, de groupe, de masse et extrapersonnelle, puis analyser une situation avec les facteurs de Jakobson et le feedback.',
  contentVersion: 2,
  source: `${SOURCE}, partie II, chapitre 1`,
  points: [
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C3}_p1`,
      order: 1,
      title: 'Communication verbale et non verbale',
      summary: 'Définir la communication, décrire la communication verbale (oral, écrit) et non verbale (visage, gestes, regard, proxémie, paralangage, apparence) et repérer leurs contradictions.',
      conceptExplanation:
        "La **communication** est l’ensemble des actions ou interactions qui visent à **transmettre un message** ou à **échanger des informations** d’un **émetteur** vers un **récepteur**. Elle passe par la **parole** et par des **signes non verbaux**.\n\n" +
        "**La communication verbale** repose sur les **signes linguistiques** : la **parole** (communication orale) et l’**écriture** (communication écrite). Elle transmet l’information de façon **structurée**, **explicite** et généralement **intentionnelle**. Elle mobilise le **vocabulaire**, la **syntaxe**, le ton, le rythme, le style et la clarté. Exemples : une conversation, un communiqué, un e-mail professionnel, un exposé.\n\n" +
        "**La communication non verbale** est le **langage du corps** :\n" +
        "• l’**expression du visage** (joie, stress, colère, étonnement) ;\n" +
        "• les **gestes** et les **postures** ;\n" +
        "• le **regard** ;\n" +
        "• la **distance** entre les interlocuteurs : la **proxémie** ;\n" +
        "• la **voix** (ton, timbre, intensité, débit) : le **paralangage** ;\n" +
        "• la **tenue**, l’apparence, les signes symboliques (couleurs, accessoires).\n\n" +
        "Le non verbal peut **renforcer** ou **contredire** le verbal : un étudiant qui dit « j’ai compris » avec un visage qui exprime le doute envoie deux messages opposés, et c’est souvent le non verbal que l’on croit.\n\n" +
        "On cite souvent la « règle de **Mehrabian** » (1967) : 7 % pour les mots, 38 % pour la voix, 55 % pour le visage. Attention : ces chiffres viennent d’expériences sur l’expression des **sentiments**, quand les mots et le ton se **contredisent** ; ils ne signifient pas que les mots ne comptent que pour 7 % dans toute communication. Retenons l’idée : quand le corps contredit les paroles, il pèse plus lourd qu’elles.",
      keyRule:
        'Communication = transmettre un message d’un émetteur à un récepteur. Verbal : parole et écrit (structuré, explicite). Non verbal : visage, gestes, posture, regard, proxémie (distance), paralangage (voix), apparence. Le non verbal peut contredire le verbal ; Mehrabian (7 / 38 / 55 %) ne vaut que pour les sentiments exprimés de façon contradictoire.',
      workedExample: {
        title: 'Analyser une soutenance',
        statement:
          'Pendant la soutenance de son projet, un étudiant dit « je suis très sûr de mes résultats », mais il parle d’une voix basse et rapide, fixe ses chaussures et se tient loin du jury, les bras croisés. Analyser sa communication et le conseiller.',
        methodSteps: [
          'Verbal : un message d’assurance, clair et explicite.',
          'Non verbal : voix basse et rapide (paralangage), regard fuyant, bras croisés (posture fermée), grande distance (proxémie).',
          'Le non verbal contredit le verbal : le jury perçoit le doute plutôt que l’assurance.',
          'Conseils : regarder le jury, parler plus lentement et plus fort, garder une posture ouverte, s’approcher légèrement.',
        ],
        conclusion: 'Pour convaincre, le corps doit dire la même chose que les mots.',
        visualSchema: FIG.nonVerbal,
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Communication',
          stepTitle: 'Transmettre un message',
          paragraphText:
            '• D’un émetteur vers un récepteur.\n' +
            '• Par la parole, l’écrit ou des signes non verbaux.\n' +
            '• Pour informer, échanger, agir.',
          visualSchema: FIG.verbal,
          exercise: qcm(
            'lmd_srit_l2_tef_ch3_p1_q1',
            'Lequel de ces exemples relève de la communication verbale ?',
            ['Un e-mail professionnel', 'Un sourire', 'Un haussement d’épaules', 'La distance entre deux interlocuteurs'],
            0,
            'L’e-mail utilise des signes linguistiques écrits ; les trois autres sont non verbaux.',
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Non verbal',
          stepTitle: 'Le langage du corps',
          paragraphText:
            '• Visage, gestes, posture, regard.\n' +
            '• **Proxémie** : la distance entre les personnes.\n' +
            '• **Paralangage** : le ton, le timbre, l’intensité de la voix.',
          visualSchema: FIG.nonVerbal,
          exercise: trou(
            'lmd_srit_l2_tef_ch3_p1_q2',
            'L’étude de la distance que les personnes gardent entre elles quand elles communiquent s’appelle la ___.',
            ['proxémie', 'syntaxe', 'pronominalisation', 'problématique'],
            0,
            'La proxémie étudie l’usage de l’espace et des distances dans la communication.',
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Paralangage',
          stepTitle: 'La voix porte un message',
          paragraphText:
            '• Le ton, le débit, l’intensité, le timbre.\n' +
            '• Une même phrase peut sembler aimable ou agressive.\n' +
            '• C’est le paralangage.',
          exercise: qcm(
            'lmd_srit_l2_tef_ch3_p1_q3',
            'Un responsable dit « Très bien, merci » d’un ton sec et ironique. Quel élément de la communication change le sens de sa phrase ?',
            ['Le paralangage (le ton de la voix)', 'Le vocabulaire', 'L’orthographe', 'La syntaxe'],
            0,
            'Les mots sont aimables, mais le ton les contredit : c’est le paralangage qui donne le vrai sens.',
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Cohérence',
          stepTitle: 'Accorder le corps et les mots',
          paragraphText:
            '• Vérifier que le non verbal confirme le verbal.\n' +
            '• En cas de contradiction, on croit plutôt le corps.\n' +
            '• En entretien : regard, posture ouverte, voix posée.',
          exercise: qcm(
            'lmd_srit_l2_tef_ch3_p1_q4',
            'Un étudiant affirme « j’ai tout compris » mais fronce les sourcils et a l’air perdu. Que perçoit le plus probablement l’enseignant ?',
            [
              'Qu’il n’a pas vraiment compris, car son visage contredit ses paroles',
              'Qu’il a parfaitement compris, puisqu’il l’a dit',
              'Qu’il est en colère contre l’enseignant',
              'Rien : le visage ne transmet aucun message',
            ],
            0,
            'Quand le non verbal contredit le verbal, l’interlocuteur se fie le plus souvent au non verbal.',
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Mehrabian',
          stepTitle: 'Une règle souvent mal citée',
          paragraphText:
            '• 7 % mots, 38 % voix, 55 % visage.\n' +
            '• Valable pour des **sentiments** exprimés de façon **contradictoire**.\n' +
            '• Pas pour toute communication : un cours ou un e-mail repose surtout sur les mots.',
          exercise: vraiFaux(
            'lmd_srit_l2_tef_ch3_p1_q5',
            'D’après Mehrabian, dans toute communication, y compris un exposé technique, les mots ne comptent que pour 7 % du message.',
            false,
            'Ses chiffres portent sur l’expression des sentiments quand mots et ton se contredisent ; les généraliser à toute communication est une erreur courante.',
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'exemple',
          stepBadge: 'Exemple',
          stepTheme: 'Entretien',
          stepTitle: 'Le non verbal en entretien d’embauche',
          paragraphText:
            '• Tenue adaptée au poste.\n' +
            '• Regard franc, poignée de main ou salut assuré.\n' +
            '• Posture droite et ouverte, voix claire.',
          exercise: qcm(
            'lmd_srit_l2_tef_ch3_p1_q6',
            'Lors d’un entretien d’embauche, quelle attitude non verbale donne la meilleure impression ?',
            [
              'Regarder le recruteur, se tenir droit et parler d’une voix posée',
              'Croiser les bras et regarder son téléphone',
              'S’asseoir de travers et parler très vite',
              'Éviter le regard du recruteur',
            ],
            0,
            'Regard, posture ouverte et voix posée montrent l’assurance et l’intérêt pour le poste.',
          ),
        },
        relierStep(
          7,
          'le verbal et le non verbal',
          'Associe chaque notion à sa définition.',
          relier(
            'lmd_srit_l2_tef_ch3_p1_q7',
            'Relie chaque notion à sa définition.',
            [
              ['Communication verbale', 'parole et écrit'],
              ['Proxémie', 'distance entre les interlocuteurs'],
              ['Paralangage', 'ton et intensité de la voix'],
              ['Posture', 'position du corps'],
            ],
            'Un bon communicant fait concorder ce qu’il dit et ce que montre son corps.',
          ),
        ),
      ],
    }),
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C3}_p2`,
      order: 2,
      title: 'Les types de communication selon les participants',
      summary: 'Reconnaître les communications intrapersonnelle, interpersonnelle, de groupe, de masse et extrapersonnelle, avec leurs caractéristiques.',
      conceptExplanation:
        "Selon **qui communique avec qui**, on distingue plusieurs types de communication.\n\n" +
        "**La communication intrapersonnelle** se passe **à l’intérieur** d’une personne qui réfléchit, raisonne, imagine, s’évalue ou prend une décision : elle est **à la fois émetteur et récepteur**. Elle façonne la confiance en soi et la gestion des émotions, et **prépare** souvent la communication avec les autres (« que vais-je dire ? comment ? »). Exemple : un étudiant qui se parle intérieurement pour se motiver avant un exposé.\n\n" +
        "**La communication interpersonnelle** se fait **entre deux personnes**, en **face à face** ou de façon **médiatisée** (téléphone, messagerie, e-mail), par la parole ou par des signes. Elle se caractérise par :\n" +
        "• une **interaction réversible** : les interlocuteurs échangent tour à tour les rôles d’émetteur et de récepteur ;\n" +
        "• une **influence mutuelle** : chaque réaction modifie la suite de l’échange ;\n" +
        "• une forte **dimension relationnelle** : émotions, intentions, attitudes.\n\n" +
        "**La communication de groupe** : un émetteur s’adresse à un **groupe défini** (formel ou informel) qui partage un contexte ou un but. Le même message arrive à **tous en même temps** ; les interactions existent mais sont **limitées** par la taille du groupe. Exemples : une réunion d’équipe, un briefing, un groupe de discussion de travail.\n\n" +
        "**La communication de masse** : un émetteur unique touche un public **immense et anonyme** grâce aux **médias** (télévision, radio, presse, plateformes numériques à grande audience). Diffusion **très rapide**, message **contrôlé** par l’émetteur, récepteurs **non identifiables**, réaction du public **ni immédiate ni toujours observable**. Exemples : une conférence de presse ministérielle, une campagne nationale de vaccination, un flash d’information.\n\n" +
        "**La communication extrapersonnelle** : entre un être humain et un **animal** ; elle repose surtout sur des **signes non verbaux** (gestes, voix) et peut apporter réconfort ou compagnie. Exemple : un dresseur qui guide un cheval par des gestes.",
      keyRule:
        'Intrapersonnelle : avec soi-même (émetteur = récepteur). Interpersonnelle : à deux, réversible, influence mutuelle, relationnelle. De groupe : un émetteur, un groupe défini, interactions limitées. De masse : médias, public immense et anonyme, rapide, réactions peu visibles. Extrapersonnelle : humain et animal, surtout non verbale.',
      workedExample: {
        title: 'Classer les communications d’une journée',
        statement:
          'Une étudiante en informatique (1) se répète avant de partir « tu vas réussir cette démonstration » ; (2) explique son code à un camarade qui lui pose des questions ; (3) présente son projet à son équipe de cinq personnes ; (4) voit passer à la télévision une campagne nationale sur la sécurité routière ; (5) le soir, rassure son chien par la voix et des caresses. Classer chaque situation.',
        methodSteps: [
          '(1) Elle se parle à elle-même → **intrapersonnelle**.',
          '(2) Échange à deux, rôles qui s’inversent → **interpersonnelle**.',
          '(3) Un message pour un groupe défini → **de groupe**.',
          '(4) Un émetteur, un public immense et anonyme, un média → **de masse**.',
          '(5) Avec un animal, par des signes non verbaux → **extrapersonnelle**.',
        ],
        conclusion: 'La question clé : combien de récepteurs, sont-ils identifiables et peuvent-ils répondre ?',
        visualSchema: FIG.types,
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Intrapersonnelle',
          stepTitle: 'Se parler à soi-même',
          paragraphText:
            '• La même personne est émetteur et récepteur.\n' +
            '• Réflexion, raisonnement, décision, auto-évaluation.\n' +
            '• Elle prépare la communication avec les autres.',
          visualSchema: FIG.types,
          exercise: qcm(
            'lmd_srit_l2_tef_ch3_p2_q1',
            'Avant un entretien, un candidat se demande intérieurement comment présenter son stage le plus clairement possible. De quel type de communication s’agit-il ?',
            ['Intrapersonnelle', 'Interpersonnelle', 'De masse', 'Extrapersonnelle'],
            0,
            'Il est à la fois émetteur et récepteur de sa réflexion : communication intrapersonnelle.',
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Interpersonnelle',
          stepTitle: 'À deux, chacun son tour',
          paragraphText:
            '• **Réversible** : on échange les rôles.\n' +
            '• **Influence mutuelle** : chaque réaction oriente la suite.\n' +
            '• Face à face ou médiatisée (téléphone, messagerie).',
          exercise: trou(
            'lmd_srit_l2_tef_ch3_p2_q2',
            'Dans une conversation à deux, les interlocuteurs jouent tour à tour le rôle d’émetteur et de récepteur : on dit que l’interaction est ___.',
            ['réversible', 'anonyme', 'intrapersonnelle', 'unilatérale'],
            0,
            'La réversibilité des rôles caractérise la communication interpersonnelle.',
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Groupe',
          stepTitle: 'Un message pour un groupe défini',
          paragraphText:
            '• Un émetteur, plusieurs récepteurs connus.\n' +
            '• Le même message pour tous, en même temps.\n' +
            '• Interactions limitées par la taille du groupe.',
          exercise: qcm(
            'lmd_srit_l2_tef_ch3_p2_q3',
            'Le chef de projet annonce le nouveau planning aux huit développeurs de son équipe lors de la réunion du lundi. De quel type de communication s’agit-il ?',
            ['De groupe', 'De masse', 'Intrapersonnelle', 'Extrapersonnelle'],
            0,
            'Un émetteur s’adresse à un groupe défini qui partage un même projet : communication de groupe.',
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Masse',
          stepTitle: 'Groupe ou masse ?',
          paragraphText:
            '• Récepteurs **identifiables** et en nombre limité → groupe.\n' +
            '• Public **immense et anonyme**, via un média → masse.\n' +
            '• Dans la masse, la réaction du public est peu visible.',
          exercise: qcm(
            'lmd_srit_l2_tef_ch3_p2_q4',
            'Un ministère diffuse à la radio et à la télévision un message invitant toute la population à se faire vacciner. De quel type de communication s’agit-il ?',
            ['De masse', 'De groupe', 'Interpersonnelle', 'Intrapersonnelle'],
            0,
            'Un émetteur unique touche, par les médias, un public immense et anonyme : communication de masse.',
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Médiatisée',
          stepTitle: 'Un téléphone ne fait pas une masse',
          paragraphText:
            '• Un appel ou un message privé reste interpersonnel.\n' +
            '• C’est le **nombre** et l’**anonymat** des récepteurs qui comptent.\n' +
            '• Pas l’outil utilisé.',
          exercise: vraiFaux(
            'lmd_srit_l2_tef_ch3_p2_q5',
            'Un échange de messages privés entre deux collègues sur une messagerie instantanée est une communication de masse, puisqu’il passe par un outil numérique.',
            false,
            'Il n’y a que deux interlocuteurs identifiés : c’est une communication interpersonnelle médiatisée.',
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'exemple',
          stepBadge: 'Exemple',
          stepTheme: 'Extrapersonnelle',
          stepTitle: 'Communiquer avec un animal',
          paragraphText:
            '• Entre un humain et une autre espèce.\n' +
            '• Surtout des gestes, la voix, le toucher.\n' +
            '• Réconfort, compagnie, dressage.',
          exercise: qcm(
            'lmd_srit_l2_tef_ch3_p2_q6',
            'Un maître-chien guide son chien de recherche par des gestes de la main et quelques ordres brefs. De quel type de communication s’agit-il ?',
            ['Extrapersonnelle', 'Intrapersonnelle', 'De masse', 'De groupe'],
            0,
            'La communication entre un humain et un animal, fondée surtout sur le non verbal, est extrapersonnelle.',
          ),
        },
        relierStep(
          7,
          'les types de communication',
          'Associe chaque situation à son type.',
          relier(
            'lmd_srit_l2_tef_ch3_p2_q7',
            'Relie chaque situation au type de communication.',
            [
              ['Se motiver intérieurement', 'intrapersonnelle'],
              ['Un entretien à deux', 'interpersonnelle'],
              ['Une réunion de service', 'de groupe'],
              ['Un journal télévisé', 'de masse'],
            ],
            'Le nombre de récepteurs et leur possibilité de répondre font la différence.',
          ),
        ),
      ],
    }),
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C3}_p3`,
      order: 3,
      title: 'Les facteurs de la communication et le feedback',
      summary: 'Identifier dans une situation les six facteurs de Jakobson (émetteur, récepteur, message, code, canal, contexte), le feedback et les bruits qui gênent la transmission.',
      conceptExplanation:
        "Pour transmettre un message, plusieurs **facteurs** entrent en jeu. Le linguiste **Roman Jakobson** en distingue six :\n" +
        "• l’**émetteur** (ou destinateur) : celui qui produit le message ; il doit le rendre **clair**, en tenant compte du récepteur et du contexte ;\n" +
        "• le **récepteur** (ou destinataire) : celui qui le reçoit et l’**interprète** selon ses propres références ;\n" +
        "• le **message** : le contenu, l’information ou l’idée transmise ;\n" +
        "• le **code** : le système de signes **commun** aux deux (une langue comme le français, un langage comme les symboles mathématiques, un langage de programmation, des images) ;\n" +
        "• le **canal** (ou contact) : le moyen physique ou technique de transmission (la voix et l’air, le papier, le téléphone, le réseau) ;\n" +
        "• le **contexte** (ou référent) : la situation, la réalité dont parle le message, qui lui donne son sens.\n\n" +
        "On y ajoute le **feedback** (ou **rétroaction**), notion venue de la cybernétique : la réponse du récepteur, qui permet à l’émetteur de savoir si le message a été **reçu et compris**, et d’**ajuster** sa communication.\n\n" +
        "Enfin, tout ce qui perturbe la transmission s’appelle un **bruit** : un bruit **physique** (vacarme, mauvaise connexion), **sémantique** (un mot technique que le récepteur ne connaît pas : le code n’est plus commun), **psychologique** (fatigue, préjugé, stress).\n\n" +
        "Analyser une situation de communication, c’est répondre à six questions : **qui** parle, **à qui**, pour dire **quoi**, avec quel **code**, par quel **canal**, à propos de quoi (**contexte**) — puis vérifier le **retour**.",
      keyRule:
        'Six facteurs (Jakobson) : émetteur, récepteur, message, code (système de signes commun), canal (moyen de transmission), contexte ou référent (ce dont on parle). Feedback : la réponse du récepteur qui permet d’ajuster. Bruits physiques, sémantiques, psychologiques.',
      workedExample: {
        title: 'Analyser un e-mail d’assistance',
        statement:
          'Le technicien informatique d’une entreprise envoie à tous les salariés un e-mail en français : « Une mise à jour du pare-feu aura lieu ce soir ; redémarrez vos postes avant de partir. » Plusieurs salariés répondent « c’est quoi un pare-feu ? ». Identifier les facteurs et le problème.',
        methodSteps: [
          'Émetteur : le technicien. Récepteurs : les salariés. Message : la mise à jour et la consigne de redémarrage.',
          'Code : la langue française (et un vocabulaire technique). Canal : la messagerie électronique. Contexte : la sécurité du réseau de l’entreprise.',
          'Feedback : les questions des salariés montrent que le message n’est pas entièrement compris.',
          'Problème : un bruit sémantique, le mot « pare-feu » ne fait pas partie du code commun. Correction : expliquer le terme ou simplifier le message.',
        ],
        conclusion: 'Le feedback a révélé le bruit ; l’émetteur peut ajuster son message.',
        visualSchema: FIG.schema,
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Facteurs',
          stepTitle: 'Six facteurs',
          paragraphText:
            '• Émetteur, récepteur, message.\n' +
            '• Code, canal, contexte (référent).\n' +
            '• Plus le feedback, le retour du récepteur.',
          visualSchema: FIG.schema,
          exercise: qcm(
            'lmd_srit_l2_tef_ch3_p3_q1',
            'Une enseignante explique au tableau, en français, le fonctionnement d’une boucle à ses étudiants. Quel est le code utilisé ?',
            ['La langue française', 'Le tableau', 'Les étudiants', 'Le fonctionnement d’une boucle'],
            0,
            'Le code est le système de signes commun ; le tableau et la voix sont le canal, les étudiants les récepteurs, la boucle le contexte.',
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Canal',
          stepTitle: 'Le moyen de transmission',
          paragraphText:
            '• Le canal relie physiquement émetteur et récepteur.\n' +
            '• Voix, papier, téléphone, réseau, écran.\n' +
            '• S’il est coupé, rien ne passe.',
          exercise: trou(
            'lmd_srit_l2_tef_ch3_p3_q2',
            'Dans une visioconférence, la connexion internet joue le rôle de ___ de la communication.',
            ['canal', 'code', 'référent', 'message'],
            0,
            'La connexion est le moyen technique qui transporte le message : c’est le canal.',
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Feedback',
          stepTitle: 'La rétroaction',
          paragraphText:
            '• La réponse du récepteur à l’émetteur.\n' +
            '• Elle montre si le message est compris.\n' +
            '• Elle permet d’ajuster la communication.',
          exercise: qcm(
            'lmd_srit_l2_tef_ch3_p3_q3',
            'À la fin de son exposé, un étudiant demande au public : « Avez-vous des questions ? » et reformule un passage mal compris. À quoi sert cette démarche ?',
            [
              'À obtenir un feedback et à ajuster son message',
              'À changer de code',
              'À couper le canal',
              'À devenir récepteur pour toujours',
            ],
            0,
            'Les questions du public sont un feedback : l’émetteur vérifie la compréhension et corrige.',
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Analyse',
          stepTitle: 'Six questions à poser',
          paragraphText:
            '• Qui ? À qui ? Quoi ?\n' +
            '• Avec quel code ? Par quel canal ?\n' +
            '• À propos de quoi ? Puis : quel retour ?',
          exercise: qcm(
            'lmd_srit_l2_tef_ch3_p3_q4',
            'Un client envoie un SMS à sa banque pour signaler la perte de sa carte. Quel est le contexte (référent) de ce message ?',
            ['La perte de la carte bancaire du client', 'Le téléphone', 'La banque', 'La langue utilisée'],
            0,
            'Le contexte est la réalité dont parle le message ; le téléphone est le canal, la banque le récepteur.',
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Bruit',
          stepTitle: 'Quand le code n’est pas commun',
          paragraphText:
            '• Bruit **physique** : vacarme, connexion coupée.\n' +
            '• Bruit **sémantique** : un mot inconnu du récepteur.\n' +
            '• Bruit **psychologique** : stress, fatigue, préjugé.',
          exercise: qcm(
            'lmd_srit_l2_tef_ch3_p3_q5',
            'Un développeur explique à un client que « l’API renvoie une erreur 500 côté serveur », et le client ne comprend rien. Quel type de bruit gêne la communication ?',
            ['Un bruit sémantique', 'Un bruit physique', 'Une coupure du canal', 'Aucun bruit'],
            0,
            'Le vocabulaire technique ne fait pas partie du code du client : c’est un bruit sémantique.',
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'exemple',
          stepBadge: 'Exemple',
          stepTheme: 'Adapter',
          stepTitle: 'Adapter son message au récepteur',
          paragraphText:
            '• Choisir un code que le récepteur maîtrise.\n' +
            '• Choisir un canal fiable.\n' +
            '• Vérifier par le feedback.',
          exercise: vraiFaux(
            'lmd_srit_l2_tef_ch3_p3_q6',
            'Pour être compris d’un public non spécialiste, un informaticien doit adapter son code, par exemple en expliquant les termes techniques.',
            true,
            'L’émetteur tient compte du récepteur : un code commun évite le bruit sémantique.',
          ),
        },
        relierStep(
          7,
          'les facteurs de la communication',
          'Associe chaque facteur à son exemple dans un appel téléphonique.',
          relier(
            'lmd_srit_l2_tef_ch3_p3_q7',
            'Relie chaque facteur à son exemple.',
            [
              ['Émetteur', 'la personne qui appelle'],
              ['Canal', 'la ligne téléphonique'],
              ['Code', 'la langue parlée'],
              ['Feedback', 'la réponse de l’interlocuteur'],
            ],
            'Chaque facteur peut être la source d’un malentendu : on les vérifie un par un.',
          ),
        ),
      ],
    }),
  ],
};

export const TEF_CH4: CurriculumChapter = {
  id: C4,
  subjectId: 'lmd_tef',
  gradeLevel: 'lmd_srit_l2',
  order: 4,
  title: 'Chapitre 4 — Les fonctions et les outils de la communication',
  summary:
    'Reconnaître les six fonctions du langage de Jakobson (expressive, conative, référentielle, poétique, métalinguistique, phatique) et leurs marques, identifier la fonction dominante d’un message, puis choisir les outils de communication adaptés.',
  contentVersion: 2,
  source: `${SOURCE}, partie II, chapitres 3 et 4`,
  points: [
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C4}_p1`,
      order: 1,
      title: 'Les fonctions expressive, conative et référentielle',
      summary: 'Reconnaître la fonction expressive (centrée sur l’émetteur), conative (sur le récepteur) et référentielle (sur le contexte) grâce à leurs marques.',
      conceptExplanation:
        "Pour **Roman Jakobson**, chaque facteur de la communication correspond à une **fonction du langage** : la raison pour laquelle on parle. Dans un message, l’une d’elles **domine** souvent.\n\n" +
        "**La fonction expressive** (ou **émotive**) est centrée sur l’**émetteur** : il exprime ses **émotions**, ses **jugements**, ses **sentiments**. Marques : la **première personne** (« je », « mon »), les **exclamations**, les **interjections** (« hélas », « ah »), les adjectifs qui jugent (« magnifique », « décevant »). On la trouve dans la poésie lyrique, le journal intime, un avis personnel.\n\n" +
        "**La fonction conative** est centrée sur le **récepteur** : l’émetteur veut **agir sur lui**, attirer son attention, le **convaincre**, le faire **adhérer** ou le faire **agir**. Marques : la **deuxième personne** (« tu », « vous »), l’**impératif**, les **questions** adressées, l’**apostrophe** (« Chers étudiants, … »). On la trouve dans la publicité, les consignes, les discours, les sermons.\n\n" +
        "**La fonction référentielle** (ou **informative**, ou dénotative) est centrée sur le **contexte** (le référent) : elle **décrit la réalité**, **informe** objectivement (lieu, date, personne, fait). Marques : la **troisième personne**, les phrases **déclaratives**, le mode **indicatif**, un vocabulaire précis et neutre. On la trouve dans les articles de presse, les textes scientifiques, les notices, les comptes rendus.",
      keyRule:
        'Expressive (émotive) : centrée sur l’émetteur ; « je », exclamations, interjections, jugements. Conative : centrée sur le récepteur ; « tu / vous », impératif, questions, apostrophe ; faire agir ou convaincre. Référentielle (informative) : centrée sur le contexte ; 3e personne, déclaratif, indicatif ; informer objectivement.',
      workedExample: {
        title: 'Identifier la fonction de trois messages',
        statement:
          '(1) « Quelle joie ! J’ai enfin terminé mon application ! » (2) « Inscrivez-vous avant vendredi pour participer au hackathon. » (3) « Le hackathon se déroulera du 10 au 12 mai, dans l’amphithéâtre principal. » Identifier la fonction dominante de chaque message.',
        methodSteps: [
          '(1) Exclamations, « je » et une émotion → fonction **expressive**.',
          '(2) Impératif « Inscrivez-vous », adressé au lecteur → fonction **conative**.',
          '(3) Troisième personne, indicatif, date et lieu, aucun jugement → fonction **référentielle**.',
        ],
        conclusion: 'On regarde sur quel facteur le message est centré : soi, l’autre, ou la réalité décrite.',
        visualSchema: FIG.fonctions,
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Fonctions',
          stepTitle: 'Pourquoi parle-t-on ?',
          paragraphText:
            '• Chaque fonction est centrée sur un facteur.\n' +
            '• Un message peut en avoir plusieurs.\n' +
            '• On cherche la fonction **dominante**.',
          visualSchema: FIG.fonctions,
          exercise: qcm(
            'lmd_srit_l2_tef_ch4_p1_q1',
            'Sur quel facteur de la communication la fonction conative est-elle centrée ?',
            ['Le récepteur', 'L’émetteur', 'Le code', 'Le canal'],
            0,
            'La fonction conative cherche à agir sur le récepteur : le convaincre ou le faire agir.',
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Expressive',
          stepTitle: 'L’émetteur exprime ce qu’il ressent',
          paragraphText:
            '• Première personne : « je », « mon ».\n' +
            '• Exclamations, interjections.\n' +
            '• Adjectifs de jugement.',
          exercise: qcm(
            'lmd_srit_l2_tef_ch4_p1_q2',
            '« Hélas ! Je suis vraiment déçu par cette mise à jour. » Quelle fonction domine dans ce message ?',
            ['Expressive', 'Conative', 'Référentielle', 'Phatique'],
            0,
            'L’interjection « Hélas », l’exclamation et le « je » qui exprime une déception marquent la fonction expressive.',
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Conative',
          stepTitle: 'Faire agir le récepteur',
          paragraphText:
            '• Deuxième personne : « tu », « vous ».\n' +
            '• Impératif, questions, apostrophe.\n' +
            '• Publicités, consignes, discours.',
          exercise: trou(
            'lmd_srit_l2_tef_ch4_p1_q3',
            'Le mode verbal le plus caractéristique de la fonction conative est ___.',
            ['l’impératif', 'l’indicatif passé', 'le participe', 'l’infinitif passé'],
            0,
            'L’impératif donne un ordre ou un conseil au récepteur : « Vérifiez », « Envoyez ».',
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Référentielle',
          stepTitle: 'Informer objectivement',
          paragraphText:
            '• Troisième personne, phrases déclaratives.\n' +
            '• Indicatif, faits, dates, lieux.\n' +
            '• Articles de presse, textes scientifiques, notices.',
          exercise: qcm(
            'lmd_srit_l2_tef_ch4_p1_q4',
            '« Le serveur sera arrêté le samedi 14 de 2 h à 4 h pour maintenance. » Quelle fonction domine dans ce message ?',
            ['Référentielle', 'Expressive', 'Poétique', 'Métalinguistique'],
            0,
            'Le message décrit objectivement un fait (date, heure, raison), à la troisième personne et à l’indicatif.',
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Question',
          stepTitle: 'Toutes les questions ne sont pas conatives',
          paragraphText:
            '• Une question qui cherche à faire agir → conative.\n' +
            '• Une question sur le sens d’un mot → métalinguistique.\n' +
            '• Une question qui vérifie le contact (« Allô ? ») → phatique.',
          exercise: vraiFaux(
            'lmd_srit_l2_tef_ch4_p1_q5',
            '« Vous m’entendez ? », dit au début d’une visioconférence, relève surtout de la fonction conative.',
            false,
            'La question sert à vérifier que le canal fonctionne : c’est la fonction phatique.',
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'exemple',
          stepBadge: 'Exemple',
          stepTheme: 'Publicité',
          stepTitle: 'Plusieurs fonctions dans un message',
          paragraphText:
            '• Une publicité informe ET pousse à acheter.\n' +
            '• La fonction dominante est celle du but principal.\n' +
            '• Ici : faire agir le client.',
          exercise: qcm(
            'lmd_srit_l2_tef_ch4_p1_q6',
            '« Nouveau forfait 50 Go à 5 000 F : abonnez-vous dès aujourd’hui ! » Quelle est la fonction dominante de ce message publicitaire ?',
            [
              'Conative : il pousse le lecteur à s’abonner',
              'Expressive : l’émetteur dit ce qu’il ressent',
              'Métalinguistique : il explique un mot',
              'Phatique : il vérifie le contact',
            ],
            0,
            'Le message informe (prix, volume), mais son but est de faire agir le lecteur, par l’impératif « abonnez-vous ».',
          ),
        },
        relierStep(
          7,
          'les trois premières fonctions',
          'Associe chaque message à sa fonction.',
          relier(
            'lmd_srit_l2_tef_ch4_p1_q7',
            'Relie chaque message à sa fonction dominante.',
            [
              ['« Quel bonheur, j’ai réussi ! »', 'expressive'],
              ['« Envoyez votre rapport avant midi. »', 'conative'],
              ['« La réunion a lieu à 10 h. »', 'référentielle'],
              ['« Ce logiciel est génial ! » (avis du locuteur)', 'jugement de l’émetteur'],
            ],
            'Repérer les pronoms et le mode des verbes suffit souvent à trouver la fonction.',
          ),
        ),
      ],
    }),
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C4}_p2`,
      order: 2,
      title: 'Les fonctions poétique, métalinguistique et phatique',
      summary: 'Reconnaître la fonction poétique (centrée sur le message), métalinguistique (sur le code) et phatique (sur le canal), puis identifier la fonction dominante de n’importe quel message.',
      conceptExplanation:
        "**La fonction poétique** est centrée sur le **message lui-même** : on soigne sa **forme** pour le plaisir **esthétique**, la forme comptant autant que le contenu. Marques : **sonorités** (rimes, répétitions de sons), **rythme**, **figures de style** (métaphore, comparaison, jeux de mots), **proverbes**. On la trouve dans la poésie, les chansons, les **slogans** publicitaires.\n\n" +
        "**La fonction métalinguistique** est centrée sur le **code** : le langage parle **du langage**. On **définit** un terme, on **explique** le sens d’un mot, on **reformule** pour être compris. Marques : « c’est-à-dire », « en d’autres termes », « signifie », « on appelle… », les définitions. On la trouve dans les dictionnaires, les cours, les mémoires, les thèses.\n\n" +
        "**La fonction phatique** est centrée sur le **canal** (le contact) : elle sert à **établir**, **maintenir** ou **vérifier** le contact, sans transmettre d’information nouvelle. Marques : « Allô ? », « Vous m’entendez ? », « Bonjour », « Hein ? », « Pardon ? », « Bon… ».\n\n" +
        "**Méthode pour trouver la fonction dominante** : se demander sur quoi le message met l’accent.\n" +
        "• sur **soi** (émotions) → expressive ;\n" +
        "• sur **l’autre** (le faire agir) → conative ;\n" +
        "• sur **la réalité** (informer) → référentielle ;\n" +
        "• sur **sa propre forme** (beauté, jeux de sons) → poétique ;\n" +
        "• sur **les mots** eux-mêmes (expliquer) → métalinguistique ;\n" +
        "• sur **le contact** → phatique.",
      keyRule:
        'Poétique : centrée sur le message (sonorités, rythme, figures, slogans). Métalinguistique : centrée sur le code (définir, « c’est-à-dire », expliquer un mot). Phatique : centrée sur le canal (établir ou vérifier le contact : « Allô ? »). Fonction dominante : chercher où porte l’accent.',
      workedExample: {
        title: 'Analyser le début d’un appel au service client',
        statement:
          'Un client appelle son fournisseur d’accès : « Allô ? Vous m’entendez ? … Bon. Ma box clignote en rouge, c’est-à-dire que le voyant “Internet” ne reste pas allumé. Réparez-la vite, s’il vous plaît ! » Identifier les fonctions présentes.',
        methodSteps: [
          '« Allô ? Vous m’entendez ? Bon. » → **phatique** : vérifier le contact.',
          '« Ma box clignote en rouge » → **référentielle** : décrire un fait.',
          '« c’est-à-dire que le voyant… » → **métalinguistique** : expliquer ce qu’il veut dire.',
          '« Réparez-la vite, s’il vous plaît ! » → **conative** : faire agir le technicien.',
        ],
        conclusion: 'Un même message enchaîne plusieurs fonctions ; la dominante est ici conative, car le but de l’appel est d’obtenir une réparation.',
        visualSchema: FIG.fonctions,
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Poétique',
          stepTitle: 'Soigner la forme du message',
          paragraphText:
            '• Sonorités, rythme, rimes.\n' +
            '• Figures de style, jeux de mots, proverbes.\n' +
            '• Poésie, chansons, slogans.',
          exercise: qcm(
            'lmd_srit_l2_tef_ch4_p2_q1',
            'Le slogan « Un clic, un déclic » joue sur la répétition des sons. Quelle fonction domine ?',
            ['Poétique', 'Phatique', 'Métalinguistique', 'Référentielle'],
            0,
            'L’accent est mis sur la forme du message (sonorités, jeu de mots) : fonction poétique.',
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Métalinguistique',
          stepTitle: 'Parler des mots',
          paragraphText:
            '• Définir, expliquer, reformuler.\n' +
            '• « c’est-à-dire », « en d’autres termes », « signifie ».\n' +
            '• Dictionnaires, cours, mémoires.',
          exercise: trou(
            'lmd_srit_l2_tef_ch4_p2_q2',
            '« Un algorithme, c’est-à-dire une suite finie d’instructions, permet de résoudre un problème. » Le passage introduit par « c’est-à-dire » relève de la fonction ___.',
            ['métalinguistique', 'phatique', 'expressive', 'conative'],
            0,
            'Le message explique le sens d’un mot du code : fonction métalinguistique.',
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Phatique',
          stepTitle: 'Établir et garder le contact',
          paragraphText:
            '• « Allô ? », « Vous m’entendez ? », « Bonjour ».\n' +
            '• Aucune information nouvelle.\n' +
            '• On vérifie que le canal fonctionne.',
          exercise: qcm(
            'lmd_srit_l2_tef_ch4_p2_q3',
            'Au début d’une réunion en ligne, l’animateur dit : « Est-ce que tout le monde me voit et m’entend bien ? » Quelle fonction domine ?',
            ['Phatique', 'Poétique', 'Référentielle', 'Expressive'],
            0,
            'Il vérifie que le contact (le canal) fonctionne avant de commencer : fonction phatique.',
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Dominante',
          stepTitle: 'Où porte l’accent ?',
          paragraphText:
            '• Soi → expressive ; l’autre → conative ; la réalité → référentielle.\n' +
            '• La forme → poétique ; les mots → métalinguistique.\n' +
            '• Le contact → phatique.',
          exercise: qcm(
            'lmd_srit_l2_tef_ch4_p2_q4',
            'Un étudiant demande à son enseignant : « Que veut dire le mot “récursivité” ? » Quelle fonction domine ?',
            ['Métalinguistique', 'Conative', 'Phatique', 'Poétique'],
            0,
            'La question porte sur le sens d’un mot du code : fonction métalinguistique.',
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Proverbe',
          stepTitle: 'Le proverbe et le slogan',
          paragraphText:
            '• Un proverbe a une forme travaillée (rythme, image).\n' +
            '• Il relève de la fonction poétique.\n' +
            '• Même s’il donne aussi un conseil.',
          exercise: vraiFaux(
            'lmd_srit_l2_tef_ch4_p2_q5',
            'Le proverbe « Petit à petit, l’oiseau fait son nid » relève notamment de la fonction poétique, par son rythme et son image.',
            true,
            'Sa forme est travaillée (rythme, répétition, image) : la fonction poétique y est très présente.',
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'exemple',
          stepBadge: 'Exemple',
          stepTheme: 'Mémoire',
          stepTitle: 'Les fonctions d’un mémoire',
          paragraphText:
            '• Surtout référentielle : présenter des faits et des résultats.\n' +
            '• Souvent métalinguistique : définir les concepts.\n' +
            '• Jamais familière ni trop expressive.',
          exercise: qcm(
            'lmd_srit_l2_tef_ch4_p2_q6',
            'Dans un mémoire de fin d’études, un chapitre commence par : « Nous appelons “cloud computing” la fourniture de ressources informatiques à distance. » Quelle fonction domine dans cette phrase ?',
            ['Métalinguistique', 'Phatique', 'Expressive', 'Poétique'],
            0,
            '« Nous appelons… » introduit une définition : le message porte sur le code.',
          ),
        },
        relierStep(
          7,
          'les six fonctions',
          'Associe chaque fonction au facteur sur lequel elle est centrée.',
          relier(
            'lmd_srit_l2_tef_ch4_p2_q7',
            'Relie chaque fonction à son facteur.',
            [
              ['Poétique', 'le message'],
              ['Métalinguistique', 'le code'],
              ['Phatique', 'le canal'],
              ['Référentielle', 'le contexte'],
            ],
            'Avec expressive (émetteur) et conative (récepteur), on retrouve les six facteurs de Jakobson.',
          ),
        ),
      ],
    }),
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C4}_p3`,
      order: 3,
      title: 'Les outils de communication',
      summary: 'Distinguer les outils traditionnels et numériques, internes et externes, connaître les outils de l’étudiant en informatique et choisir l’outil adapté à chaque situation.',
      conceptExplanation:
        "Les **outils de communication** sont les moyens qui servent à transmettre des messages. On distingue :\n\n" +
        "**Les outils traditionnels**\n" +
        "• les **médias de masse** : presse écrite, radio, télévision, cinéma ;\n" +
        "• les **supports imprimés** : affiches, prospectus, brochures, cartes de visite ;\n" +
        "• la **communication événementielle** : conférences, journées portes ouvertes, salons, objets publicitaires.\n\n" +
        "**Les outils numériques**\n" +
        "• pour la communication **interne** (vers le personnel) : **messagerie instantanée**, **visioconférence** et webinaires, **intranet**, outils **collaboratifs** de partage de documents, **lettre d’information interne** ;\n" +
        "• pour la communication **externe** (vers les clients, le public) : **site web** et blog, **e-mail** (messages ciblés, campagnes), **réseaux sociaux** (visibilité, interaction), **SMS** (messages courts et urgents) ;\n" +
        "• les **outils de création** de visuels (logiciels de mise en page et de design).\n\n" +
        "**Les outils de l’étudiant en informatique** : la **bureautique** (traitement de texte pour les rapports, tableur pour les données, messagerie et agenda), les **plateformes collaboratives** (discussion, appels, visioconférence, partage de fichiers), le **groupware** (espaces de travail partagés : documents, messagerie, agendas), les **outils de gestion de projet** (tableaux de tâches, suivi des tickets) pour suivre l’avancement d’un logiciel, et plus largement les **TIC** : internet, réseaux sociaux, téléphones intelligents.\n\n" +
        "**Choisir l’outil** : on se demande **à qui** l’on s’adresse (interne ou externe, une personne ou un public), si c’est **urgent**, et s’il faut **garder une trace** officielle. Un message urgent et court passe par un appel ou un SMS ; une information officielle à conserver, par e-mail ou par courrier ; une discussion à plusieurs à distance, par visioconférence.\n\n" +
        "**L’e-mail professionnel** : un **objet** précis, une formule d’appel (« Madame, Monsieur, »), un message court et structuré, une formule de politesse, une **signature** (nom, fonction, coordonnées) ; pas de langage familier ni d’abréviations de messagerie.",
      keyRule:
        'Traditionnels : médias de masse, imprimés, événementiel. Numériques internes : messagerie instantanée, visioconférence, intranet, outils collaboratifs ; externes : site web, e-mail, réseaux sociaux, SMS. Choisir selon le public, l’urgence et le besoin de trace. E-mail professionnel : objet précis, formules, signature, pas de familiarité.',
      workedExample: {
        title: 'Choisir les outils d’un projet étudiant',
        statement:
          'Une équipe de quatre étudiants développe une application pour une association. Ils doivent : (1) se répartir les tâches et suivre leur avancement ; (2) se réunir chaque semaine alors qu’ils habitent loin les uns des autres ; (3) envoyer à l’association un point officiel sur le projet ; (4) prévenir un membre qu’une démonstration est avancée d’une heure. Choisir un outil pour chaque besoin.',
        methodSteps: [
          '(1) Une plateforme de gestion de projet (tableau de tâches) : chacun voit qui fait quoi.',
          '(2) La visioconférence : réunion à plusieurs, à distance.',
          '(3) Un e-mail professionnel avec un rapport en pièce jointe : officiel et conservé.',
          '(4) Un appel ou un SMS : court et urgent.',
        ],
        conclusion: 'Chaque besoin a son outil ; envoyer une information urgente par e-mail ou un rapport officiel par SMS serait une erreur de choix.',
        visualSchema: FIG.choixOutil,
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Familles',
          stepTitle: 'Traditionnels et numériques',
          paragraphText:
            '• Traditionnels : presse, radio, télévision, affiches.\n' +
            '• Numériques : e-mail, messagerie, site web, réseaux sociaux.\n' +
            '• Les deux se complètent.',
          visualSchema: FIG.outils,
          exercise: qcm(
            'lmd_srit_l2_tef_ch4_p3_q1',
            'Lequel de ces outils est un outil de communication traditionnel ?',
            ['Une affiche', 'Un intranet', 'Une visioconférence', 'Un réseau social'],
            0,
            'L’affiche est un support imprimé ; les trois autres sont numériques.',
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Interne ou externe',
          stepTitle: 'Vers le personnel ou vers le public',
          paragraphText:
            '• **Interne** : intranet, messagerie d’équipe, lettre interne.\n' +
            '• **Externe** : site web, réseaux sociaux, relations presse.\n' +
            '• Le destinataire fait la différence.',
          exercise: trou(
            'lmd_srit_l2_tef_ch4_p3_q2',
            'Un site réservé aux salariés, où l’entreprise publie ses procédures et ses actualités internes, s’appelle un ___.',
            ['intranet', 'blog public', 'flyer', 'communiqué de presse'],
            0,
            'L’intranet est le réseau interne de l’entreprise, accessible au seul personnel.',
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Choix',
          stepTitle: 'Public, urgence, trace',
          paragraphText:
            '• Urgent et court → appel, SMS.\n' +
            '• Officiel, à conserver → e-mail, courrier.\n' +
            '• Discussion à distance → visioconférence.',
          visualSchema: FIG.choixOutil,
          exercise: qcm(
            'lmd_srit_l2_tef_ch4_p3_q3',
            'Un responsable doit transmettre à un client une proposition commerciale chiffrée qui servira de référence en cas de désaccord. Quel outil choisir ?',
            ['Un e-mail professionnel avec le document en pièce jointe', 'Un message vocal informel', 'Un message sur un réseau social public', 'Une discussion de couloir'],
            0,
            'Le document doit être officiel et conservé : l’e-mail laisse une trace écrite datée.',
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Collaboration',
          stepTitle: 'Les outils du travail en équipe',
          paragraphText:
            '• Plateformes collaboratives : discussion, appels, partage de fichiers.\n' +
            '• Groupware : documents, messagerie, agendas partagés.\n' +
            '• Gestion de projet : tableaux de tâches, suivi des tickets.',
          exercise: qcm(
            'lmd_srit_l2_tef_ch4_p3_q4',
            'Une équipe de développeurs veut voir, pour chaque fonctionnalité de son logiciel, qui s’en occupe et où en est le travail. Quel outil lui convient le mieux ?',
            [
              'Une plateforme de gestion de projet avec un tableau de tâches',
              'Une affiche dans le couloir',
              'Un flash d’information à la radio',
              'Une carte de visite',
            ],
            0,
            'Les outils de gestion de projet suivent l’avancement des tâches et facilitent la communication dans l’équipe.',
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'E-mail',
          stepTitle: 'L’e-mail professionnel n’est pas un SMS',
          paragraphText:
            '• Un objet précis.\n' +
            '• Formule d’appel, message structuré, formule de politesse.\n' +
            '• Une signature ; ni familiarité ni abréviations.',
          exercise: qcm(
            'lmd_srit_l2_tef_ch4_p3_q5',
            'Lequel de ces objets d’e-mail convient à une demande de stage envoyée à une entreprise ?',
            [
              'Candidature à un stage de développeur web (juin à août)',
              'slt cc',
              'urgent !!!',
              'sans objet',
            ],
            0,
            'L’objet doit dire précisément de quoi il s’agit ; les autres sont familiers ou vides.',
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'exemple',
          stepBadge: 'Exemple',
          stepTheme: 'Visibilité',
          stepTitle: 'Se faire connaître',
          paragraphText:
            '• Site web : présenter l’entreprise.\n' +
            '• Réseaux sociaux : interagir, gagner en visibilité.\n' +
            '• E-mail et SMS : messages ciblés.',
          exercise: vraiFaux(
            'lmd_srit_l2_tef_ch4_p3_q6',
            'Pour faire connaître une nouvelle application auprès du grand public, les réseaux sociaux et le site web sont des outils de communication externe adaptés.',
            true,
            'Ils s’adressent au public extérieur et permettent d’accroître la visibilité.',
          ),
        },
        relierStep(
          7,
          'les outils',
          'Associe chaque besoin à l’outil adapté.',
          relier(
            'lmd_srit_l2_tef_ch4_p3_q7',
            'Relie chaque besoin à l’outil adapté.',
            [
              ['Prévenir d’un retard dans 10 minutes', 'appel ou SMS'],
              ['Réunir une équipe dispersée', 'visioconférence'],
              ['Informer tout le personnel', 'intranet'],
              ['Toucher le grand public', 'réseaux sociaux'],
            ],
            'Un bon communicant choisit l’outil avant d’écrire le message.',
          ),
        ),
      ],
    }),
  ],
};
