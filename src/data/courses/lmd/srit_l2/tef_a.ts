import type { CurriculumChapter } from '../../../../lib/curriculum/types';
import { makePoint, qcm, relier, relierStep, trou, vraiFaux } from '../entd_l2/_helpers';
import { chaines, processus, relation } from './_figures';

const C1 = 'lmd_srit_l2_tef_ch1';
const C2 = 'lmd_srit_l2_tef_ch2';
const SOURCE = 'SRIT L2 — Techniques d’expression française';

const FIG = {
  comprendre: chaines(
    'Comprendre un texte avant de le résumer',
    'Deux lectures : la première pour l’idée maîtresse, la seconde pour construire le sens.',
    ['Élément', 'Question à se poser', 'Où le chercher'],
    [
      ['Thème', 'de quoi parle-t-on ?', 'titre, premières\nlignes, mots répétés'],
      ['Thèse', 'quelle opinion\nl’auteur défend-il ?', 'début, fin, ou tout\nau long du texte'],
      ['Structure', 'comment les idées\ns’enchaînent-elles ?', 'paragraphes,\nconnecteurs logiques'],
      ['Visée', 'que veut obtenir\nl’auteur du lecteur ?', 'ton, conclusion,\nappels au lecteur'],
    ],
    ['blue', 'violet', 'green'],
  ),
  essentiel: relation(
    'L’essentiel et l’accessoire',
    'On garde les idées qui font avancer le raisonnement ; on supprime ce qui les illustre ou les répète.',
    ['On garde (essentiel)', 'On supprime (accessoire)'],
    [
      ['la thèse et les arguments', 'les exemples et les anecdotes'],
      ['les articulations logiques (cause, opposition, conséquence)', 'les développements explicatifs'],
      ['la conclusion de l’auteur', 'les répétitions et les redondances'],
      ['les mots clés sans bon synonyme', 'les périphrases, les énumérations, les citations'],
    ],
  ),
  condenser: relation(
    'Condenser sans trahir',
    'Des procédés grammaticaux pour dire la même chose en moins de mots.',
    ['Procédé', 'Avant', 'Après'],
    [
      ['Nominalisation', 'Parce que les prix ont augmenté, les ventes ont baissé.', 'La hausse des prix a fait baisser les ventes.'],
      ['Pronominalisation', 'Les jeunes développeurs… ces jeunes développeurs…', 'Les jeunes développeurs… ils…'],
      ['Mot générique', 'les ordinateurs, les tablettes et les téléphones', 'les appareils numériques'],
      ['Connecteur', 'Il y a une conséquence à cela, c’est que…', 'donc…'],
    ],
  ),
  methode: processus(
    'La méthode du résumé',
    'Comprendre, sélectionner, reformuler, rédiger, puis compter et vérifier.',
    {
      direction: 'vertical',
      steps: [
        { label: '1. Lire deux fois : thème, thèse, structure, visée', kind: 'start', color: 'blue' },
        { label: '2. Repérer les idées essentielles de chaque partie', kind: 'process', color: 'violet' },
        { label: '3. Reformuler avec ses propres mots (même énonciation)', kind: 'process', color: 'green' },
        { label: '4. Rédiger dans l’ordre du texte, avec les connecteurs', kind: 'process', color: 'orange' },
        { label: 'Nombre de mots dans la marge de 10 % ?', kind: 'decision', color: 'orange', branchLabel: 'non : condenser ou compléter' },
        { label: '5. Relire (sens, orthographe) et indiquer le nombre de mots', kind: 'end', color: 'slate' },
      ],
    },
  ),
  comptage: relation(
    'Compter les mots d’un résumé',
    'La convention la plus courante : est un mot tout ce qui se trouve entre deux espaces, ou entre une espace et une apostrophe ou un trait d’union.',
    ['Cas', 'Exemple', 'Nombre de mots'],
    [
      ['Élision', 'l’homme', '2'],
      ['Mot composé', 'c’est-à-dire', '4'],
      ['Nombre en chiffres', '2026', '1'],
      ['Sigle', 'ONU', '1'],
      ['Marge de tolérance', 'résumé demandé en 100 mots', 'de 90 à 110 mots'],
    ],
  ),
  resumeVsSynthese: relation(
    'Résumé ou synthèse ?',
    'Deux exercices de réduction, mais pas du tout la même démarche.',
    ['', 'Résumé', 'Synthèse de documents'],
    [
      ['Support', 'un seul texte', 'deux à quatre documents sur un même thème'],
      ['Plan', 'celui du texte', 'un plan nouveau, construit par thèmes'],
      ['Énonciation', 'celle de l’auteur (je, nous…)', 'neutre : on cite les auteurs'],
      ['But', 'réduire fidèlement', 'confronter les points de vue'],
      ['Usage', 'contraction de texte', 'note de synthèse, revue de littérature d’un mémoire'],
    ],
  ),
  analyse: relation(
    'Le tableau de confrontation (exemple : le télétravail)',
    'Une ligne par idée, une colonne par document : les convergences et les divergences sautent aux yeux.',
    ['Idée', 'Document 1 (article)', 'Document 2 (enquête)', 'Document 3 (graphique)'],
    [
      ['Gain de temps', 'moins de trajets', 'cité par 7 salariés sur 10', '—'],
      ['Productivité', 'en hausse', 'variable selon les métiers', 'hausse puis stabilité'],
      ['Isolement', '—', 'principal inconvénient', '—'],
      ['Conditions', 'bon équipement', 'connexion fiable', 'règles claires'],
    ],
  ),
  plans: chaines(
    'Trois plans possibles pour une synthèse',
    'Le plan est thématique : chaque partie croise plusieurs documents.',
    ['Plan', 'Partie I', 'Partie II', 'Partie III'],
    [
      ['Dialectique', 'ce sur quoi\nles documents\ns’accordent', 'les nuances et\nles désaccords', 'le dépassement\nou les perspectives'],
      ['Analytique', 'les causes', 'les conséquences', 'les solutions'],
      ['Thématique', 'un premier\naspect du thème', 'un deuxième\naspect', 'un troisième\naspect'],
    ],
    ['slate', 'blue', 'violet', 'green'],
  ),
  introSynthese: chaines(
    'L’introduction de la synthèse',
    'Brève, elle prépare le lecteur en quatre temps.',
    ['Étape', 'Contenu'],
    [
      ['Accroche', 'remettre le thème\nen contexte'],
      ['Présentation\ndu corpus', 'nombre, nature, auteurs,\ndates, thème commun'],
      ['Problématique', 'la question centrale que\nles documents examinent'],
      ['Annonce du plan', 'les grands axes retenus'],
    ],
    ['blue', 'green'],
  ),
};

export const TEF_CH1: CurriculumChapter = {
  id: C1,
  subjectId: 'lmd_tef',
  gradeLevel: 'lmd_srit_l2',
  order: 1,
  title: 'Chapitre 1 — Le résumé de texte',
  summary:
    'Comprendre un texte (thème, thèse, structure, visée), sélectionner les idées essentielles, les reformuler en condensant, puis rédiger un résumé fidèle, dans l’ordre du texte et dans le nombre de mots imposé.',
  contentVersion: 2,
  source: `${SOURCE}, partie I, chapitre 1`,
  points: [
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C1}_p1`,
      order: 1,
      title: 'Comprendre le texte : thème, thèse, structure, visée',
      summary: 'Lire un texte deux fois pour en dégager le thème, la thèse, la structure et la visée argumentative, avant toute rédaction.',
      conceptExplanation:
        "On ne résume bien que ce que l’on a **compris**. La méthode commence donc par **deux lectures**.\n\n" +
        "• **Première lecture**, attentive et sans prendre de notes : dégager l’**idée maîtresse**.\n" +
        "• **Seconde lecture** : construire le sens en repérant quatre éléments.\n\n" +
        "**Le thème** : le **sujet** du texte, ce dont on parle (par exemple « l’intelligence artificielle dans le génie logiciel »).\n\n" +
        "**La thèse** : l’**opinion** que l’auteur défend et justifie par des arguments ; c’est l’idée **directrice** du texte. Elle peut être formulée en une ou deux phrases **au début**, n’apparaître qu’**à la fin** après l’analyse du problème, ou n’être écrite nulle part mais **explicitée tout au long** du texte. Pour éviter les **contresens**, on la formule soi-même **au brouillon**.\n\n" +
        "**La structure** : l’**enchaînement logique** des idées. On découpe le texte en **parties** (ou séquences) qui forment chacune une unité de sens, et l’on donne un **titre** à chaque partie. Les **connecteurs** (mais, donc, en effet, cependant, ainsi) et les changements de paragraphe aident à repérer les coupures.\n\n" +
        "**La visée argumentative** : l’**objectif** de l’auteur, le message qu’il veut faire passer (convaincre, alerter, critiquer, informer).\n\n" +
        "Attention : le **thème** est un sujet neutre (un groupe nominal) ; la **thèse** est une prise de position (une phrase avec un verbe qui affirme).",
      keyRule:
        'Deux lectures avant de résumer. Thème = de quoi l’on parle ; thèse = l’opinion défendue (au début, à la fin ou diffuse : la formuler au brouillon) ; structure = parties titrées et connecteurs ; visée = ce que l’auteur veut obtenir.',
      workedExample: {
        title: 'Analyser un court texte',
        statement:
          'Texte : « L’intelligence artificielle (IA) est en constante évolution, révolutionnant ainsi de nombreux domaines, y compris le génie logiciel. Les algorithmes d’apprentissage automatique permettent d’automatiser des tâches complexes, d’améliorer la qualité des logiciels et de créer des applications innovantes. Cependant, l’IA soulève des questions éthiques concernant la prise de décision autonome des machines, ce qui révèle ses limites et orientera les recherches des années à venir. » Dégager thème, thèse, structure et visée.',
        methodSteps: [
          'Thème : l’intelligence artificielle dans le génie logiciel.',
          'Thèse : l’IA transforme profondément le génie logiciel, mais son autonomie pose des problèmes éthiques.',
          'Structure : deux parties séparées par « Cependant » : I. les apports (automatisation, qualité, innovation) ; II. les limites (questions éthiques, recherches futures).',
          'Visée : informer le lecteur tout en le mettant en garde.',
        ],
        conclusion: 'Le connecteur « Cependant » est la charnière du texte : le résumé devra garder cette opposition.',
        visualSchema: FIG.comprendre,
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Thème',
          stepTitle: 'De quoi parle le texte ?',
          paragraphText:
            '• Le **thème** est le sujet du texte.\n' +
            '• Il s’exprime par un groupe nominal neutre.\n' +
            '• Exemple : « le télétravail », « la cybersécurité ».',
          visualSchema: FIG.comprendre,
          exercise: qcm(
            'lmd_srit_l2_tef_ch1_p1_q1',
            'Texte : « Les réseaux sociaux occupent une place croissante dans la vie des étudiants. S’ils facilitent l’entraide, ils dévorent aussi un temps précieux. » Quel est le thème de ce texte ?',
            [
              'Les réseaux sociaux dans la vie des étudiants',
              'Les réseaux sociaux doivent être interdits',
              'L’entraide est indispensable',
              'Les étudiants manquent de temps pour dormir',
            ],
            0,
            'Le thème est le sujet, exprimé de façon neutre ; « doivent être interdits » serait une thèse, et ce n’est pas celle du texte.',
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Thèse',
          stepTitle: 'L’opinion défendue',
          paragraphText:
            '• La **thèse** est une prise de position.\n' +
            '• Elle peut être au début, à la fin, ou diffuse.\n' +
            '• On la formule soi-même au brouillon.',
          exercise: qcm(
            'lmd_srit_l2_tef_ch1_p1_q2',
            'Texte : « On croit souvent que le code d’un débutant doit être parfait. Pourtant, chaque erreur corrigée apprend davantage qu’une réussite immédiate. Se tromper fait donc partie de l’apprentissage. » Où se trouve la thèse et que dit-elle ?',
            [
              'À la fin : se tromper fait partie de l’apprentissage',
              'Au début : le code d’un débutant doit être parfait',
              'Nulle part : le texte n’a pas de thèse',
              'Au milieu : la réussite immédiate est la meilleure',
            ],
            0,
            'La première phrase présente une opinion répandue que l’auteur réfute ; sa thèse est la conclusion annoncée par « donc ».',
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Structure',
          stepTitle: 'Découper et titrer',
          paragraphText:
            '• Repérer les connecteurs (mais, cependant, donc, ainsi).\n' +
            '• Découper le texte en parties qui ont chacune un sens.\n' +
            '• Donner un titre à chaque partie.',
          exercise: trou(
            'lmd_srit_l2_tef_ch1_p1_q3',
            'Dans un texte qui présente d’abord les avantages d’une technologie puis ses dangers, le connecteur qui marque souvent la charnière entre les deux parties est « ___ ».',
            ['cependant', 'en effet', 'par exemple', 'de plus'],
            0,
            '« Cependant » introduit une opposition : il fait passer des avantages aux dangers. « En effet » explique, « par exemple » illustre, « de plus » ajoute.',
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Visée',
          stepTitle: 'Ce que veut l’auteur',
          paragraphText:
            '• La **visée** est l’objectif de l’auteur.\n' +
            '• Convaincre, alerter, critiquer, informer.\n' +
            '• Elle se lit dans le ton et la conclusion.',
          exercise: qcm(
            'lmd_srit_l2_tef_ch1_p1_q4',
            'Texte : « Chaque jour, des milliers de mots de passe sont volés. Ne réutilisez jamais le même mot de passe : un seul vol suffirait à ouvrir tous vos comptes. » Quelle est la visée de ce texte ?',
            [
              'Alerter le lecteur et le pousser à changer ses habitudes',
              'Raconter une histoire amusante',
              'Décrire le fonctionnement d’un ordinateur',
              'Faire l’éloge des pirates informatiques',
            ],
            0,
            'Le constat inquiétant et l’impératif « Ne réutilisez jamais » montrent que l’auteur veut alerter et faire agir.',
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Thème ou thèse',
          stepTitle: 'Ne pas les confondre',
          paragraphText:
            '• **Thème** : un sujet neutre (groupe nominal).\n' +
            '• **Thèse** : une affirmation discutable (phrase avec un verbe).\n' +
            '• « L’IA » est un thème ; « l’IA menace l’emploi » est une thèse.',
          exercise: vraiFaux(
            'lmd_srit_l2_tef_ch1_p1_q5',
            '« Le travail à distance » est une thèse.',
            false,
            'C’est un thème : un sujet neutre. « Le travail à distance rend les salariés plus efficaces » serait une thèse.',
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'exemple',
          stepBadge: 'Exemple',
          stepTheme: 'Lecture',
          stepTitle: 'Deux lectures, deux rôles',
          paragraphText:
            '• 1re lecture : sans notes, saisir l’idée maîtresse.\n' +
            '• 2e lecture : thème, thèse, structure, visée.\n' +
            '• Ensuite seulement, on sélectionne les idées.',
          exercise: qcm(
            'lmd_srit_l2_tef_ch1_p1_q6',
            'Un étudiant commence à rédiger son résumé dès la première lecture, en suivant le texte phrase par phrase. Quel risque court-il ?',
            [
              'Faire un contresens faute d’avoir compris la thèse et la structure',
              'Écrire un résumé trop personnel',
              'Dépasser forcément la marge de mots',
              'Aucun risque : c’est la bonne méthode',
            ],
            0,
            'Sans vue d’ensemble, on peut prendre une idée secondaire pour l’essentielle ou inverser la pensée de l’auteur.',
          ),
        },
        relierStep(
          7,
          'comprendre un texte',
          'Associe chaque notion à sa définition.',
          relier(
            'lmd_srit_l2_tef_ch1_p1_q7',
            'Relie chaque notion à sa définition.',
            [
              ['Thème', 'le sujet du texte'],
              ['Thèse', 'l’opinion défendue'],
              ['Structure', 'l’enchaînement des idées'],
              ['Visée', 'l’objectif de l’auteur'],
            ],
            'Ces quatre repères guident toute la suite du résumé.',
          ),
        ),
      ],
    }),
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C1}_p2`,
      order: 2,
      title: 'Sélectionner et reformuler les idées essentielles',
      summary: 'Distinguer l’essentiel de l’accessoire, puis reformuler avec ses propres mots grâce à la nominalisation, la pronominalisation, les termes génériques et les connecteurs, sans changer l’énonciation.',
      conceptExplanation:
        "**Sélectionner** : dans chaque partie délimitée, on repère les **idées essentielles** (idée essentielle 1, idée essentielle 2…) : la thèse, les arguments, les articulations logiques et la conclusion.\n\n" +
        "On **passe sous silence l’accessoire** : les **exemples**, les anecdotes, les développements explicatifs, les **répétitions** (redondances), les **périphrases**, les énumérations, les citations, les renseignements de détail.\n\n" +
        "**Reformuler** : on réécrit les idées essentielles **avec ses propres mots**, en **condensant** sans **altérer le sens**. Procédés utiles :\n" +
        "• la **nominalisation** : transformer une proposition en nom (« parce que les prix ont augmenté » → « la hausse des prix ») ;\n" +
        "• la **pronominalisation** : remplacer un groupe déjà nommé par un pronom ;\n" +
        "• le **terme générique** : remplacer une énumération par un mot qui l’englobe (« ordinateurs, tablettes, téléphones » → « appareils numériques ») ;\n" +
        "• le **connecteur logique** : un seul mot (donc, mais, car) à la place d’une longue tournure.\n\n" +
        "Règles à respecter :\n" +
        "• garder la **même énonciation** que le texte : mêmes **pronoms** (si l’auteur dit « je », le résumé dit « je ») et mêmes **temps** ;\n" +
        "• on peut reprendre quelques **mots clés** du texte qui n’ont pas de bon synonyme (un terme technique, par exemple), mais pas des phrases entières ;\n" +
        "• éviter les phrases maladroites ou trop longues.",
      keyRule:
        'Garder : thèse, arguments, liens logiques, conclusion. Supprimer : exemples, répétitions, périphrases, énumérations, citations. Condenser par nominalisation, pronominalisation, terme générique, connecteur. Même énonciation (pronoms, temps) ; mots clés techniques permis, pas de phrases recopiées.',
      workedExample: {
        title: 'Condenser une phrase',
        statement:
          'Phrase du texte : « Nous constatons que, depuis que les entreprises installent des logiciels de gestion, des progiciels comptables et des outils de suivi des stocks, les employés passent beaucoup moins de temps à faire des saisies répétitives, comme recopier des factures. » La réduire au tiers environ.',
        methodSteps: [
          'Repérer l’idée essentielle : l’informatisation des entreprises réduit les tâches répétitives.',
          'Supprimer l’exemple « comme recopier des factures ».',
          'Remplacer l’énumération par un terme générique : « les logiciels de gestion ».',
          'Nominaliser « depuis que les entreprises installent » → « l’informatisation des entreprises » ; garder « nous » (énonciation de l’auteur).',
          'Résultat : « Nous constatons que l’informatisation des entreprises réduit les saisies répétitives. »',
        ],
        conclusion: 'De 38 mots environ, on passe à une douzaine, sans rien perdre du sens.',
        visualSchema: FIG.condenser,
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Essentiel',
          stepTitle: 'Ce que l’on garde',
          paragraphText:
            '• La thèse et les arguments.\n' +
            '• Les liens logiques (cause, opposition, conséquence).\n' +
            '• La conclusion de l’auteur.',
          visualSchema: FIG.essentiel,
          exercise: qcm(
            'lmd_srit_l2_tef_ch1_p2_q1',
            'Texte : « Le sport améliore la concentration. Ainsi, mon voisin, qui court chaque matin, réussit mieux ses examens. Il faut donc encourager les étudiants à pratiquer une activité physique. » Quel passage est accessoire et disparaîtra du résumé ?',
            [
              'L’exemple du voisin qui court chaque matin',
              'Le sport améliore la concentration',
              'Il faut encourager les étudiants à faire du sport',
              'Le lien « donc » entre l’argument et la conclusion',
            ],
            0,
            'L’exemple illustre l’argument sans rien y ajouter ; l’argument, la conclusion et le lien logique sont essentiels.',
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Nominalisation',
          stepTitle: 'Transformer en nom',
          paragraphText:
            '• Une proposition devient un groupe nominal.\n' +
            '• « Les prix ont augmenté » → « la hausse des prix ».\n' +
            '• On gagne des mots sans perdre le sens.',
          visualSchema: FIG.condenser,
          exercise: trou(
            'lmd_srit_l2_tef_ch1_p2_q2',
            'Par nominalisation, « parce que le réseau est tombé en panne, les cours en ligne ont été annulés » devient : « ___ du réseau a entraîné l’annulation des cours en ligne ».',
            ['La panne', 'Le fait que tombe', 'Parce que', 'Les cours'],
            0,
            '« Le réseau est tombé en panne » devient le nom « la panne du réseau ».',
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Terme générique',
          stepTitle: 'Remplacer une énumération',
          paragraphText:
            '• Trouver le mot qui englobe tous les éléments.\n' +
            '• « Word, Excel et PowerPoint » → « les logiciels de bureautique ».\n' +
            '• L’énumération disparaît, l’idée reste.',
          exercise: qcm(
            'lmd_srit_l2_tef_ch1_p2_q3',
            'Quel terme générique peut remplacer l’énumération « les virus, les vers, les chevaux de Troie et les rançongiciels » dans un résumé ?',
            ['les logiciels malveillants', 'les ordinateurs', 'les antivirus', 'les pirates'],
            0,
            'Tous ces éléments sont des programmes nuisibles : « logiciels malveillants » les englobe.',
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Énonciation',
          stepTitle: 'Garder les pronoms et les temps',
          paragraphText:
            '• Si l’auteur dit « je », le résumé dit « je ».\n' +
            '• On garde les temps du texte.\n' +
            '• On ne transforme pas le texte en discours rapporté.',
          exercise: vraiFaux(
            'lmd_srit_l2_tef_ch1_p2_q4',
            'Texte : « Je pense que l’école doit enseigner la programmation dès le primaire. » Dans le résumé, il faut écrire : « L’auteur pense que l’école doit enseigner la programmation. »',
            false,
            'Le résumé garde l’énonciation du texte : « Je pense que… ». On n’écrit jamais « l’auteur pense ».',
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Mots clés',
          stepTitle: 'Ce que l’on peut reprendre',
          paragraphText:
            '• Les mots clés sans bon synonyme (termes techniques).\n' +
            '• Jamais des phrases entières recopiées.\n' +
            '• Le reste est reformulé avec ses propres mots.',
          exercise: qcm(
            'lmd_srit_l2_tef_ch1_p2_q5',
            'Dans un texte sur la sécurité informatique, quel mot peut-on reprendre tel quel dans le résumé ?',
            [
              '« chiffrement », terme technique sans bon synonyme',
              'la première phrase du texte, recopiée entièrement',
              'une citation de l’auteur entre guillemets',
              'tout le dernier paragraphe',
            ],
            0,
            'On peut garder un mot clé technique ; recopier des phrases ou des paragraphes n’est pas reformuler.',
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'exemple',
          stepBadge: 'Exemple',
          stepTheme: 'Reformuler',
          stepTitle: 'Une phrase condensée',
          paragraphText:
            '• Garder l’idée, supprimer l’exemple.\n' +
            '• Nominaliser, généraliser.\n' +
            '• Vérifier que le sens est intact.',
          exercise: qcm(
            'lmd_srit_l2_tef_ch1_p2_q6',
            'Phrase : « Nous voyons que, comme les smartphones, les tablettes et les ordinateurs portables sont devenus bon marché, beaucoup d’étudiants peuvent désormais suivre des cours en ligne. » Quelle reformulation est la meilleure ?',
            [
              'Nous voyons que la baisse du prix des appareils numériques ouvre les cours en ligne à beaucoup d’étudiants.',
              'L’auteur voit que les smartphones sont bon marché.',
              'Les étudiants aiment les tablettes et les ordinateurs portables.',
              'Nous voyons que les cours en ligne sont chers.',
            ],
            0,
            'Elle garde l’énonciation (« nous »), nominalise la cause, généralise l’énumération et conserve le sens ; les autres trahissent le texte.',
          ),
        },
        relierStep(
          7,
          'la reformulation',
          'Associe chaque procédé à son effet.',
          relier(
            'lmd_srit_l2_tef_ch1_p2_q7',
            'Relie chaque procédé à son effet.',
            [
              ['Nominalisation', 'une proposition devient un nom'],
              ['Terme générique', 'remplace une énumération'],
              ['Pronominalisation', 'un pronom évite une répétition'],
              ['Connecteur', 'un mot exprime le lien logique'],
            ],
            'Ces procédés réduisent le nombre de mots sans trahir la pensée de l’auteur.',
          ),
        ),
      ],
    }),
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C1}_p3`,
      order: 3,
      title: 'Rédiger le résumé et respecter le nombre de mots',
      summary: 'Rédiger un résumé fidèle (ordre du texte, connecteurs, aucun commentaire, pas de « l’auteur dit »), compter les mots selon la convention et respecter la marge de tolérance.',
      conceptExplanation:
        "Le travail préparatoire terminé, on rédige. Le résumé doit respecter le **mouvement de la pensée** de l’auteur et faire apparaître son **fil conducteur**.\n\n" +
        "**Règles de rédaction**\n" +
        "• **Fidélité** au fond et à la forme : l’**ordre** des idées, les **temps** verbaux, l’**énonciation**.\n" +
        "• **Articulation logique** : garder les connecteurs (mais, donc, car, en effet) qui montrent les liens entre les idées.\n" +
        "• **Pas de formules extérieures** : jamais « selon l’auteur », « dans ce texte, l’auteur dit que… ».\n" +
        "• **Aucun commentaire personnel**, même si l’on n’est pas d’accord avec l’auteur.\n" +
        "• Le plan du résumé suit **le plan du texte** ; on peut toutefois **regrouper** des éléments dispersés qui développent une même idée (l’auteur y revient plus loin pour la renforcer).\n" +
        "• Soigner l’organisation en paragraphes, la ponctuation, l’orthographe et la grammaire.\n\n" +
        "**Le nombre de mots**\n" +
        "• On respecte une **marge de tolérance** autour du nombre demandé : en général **10 % en plus ou en moins** (100 mots demandés : de 90 à 110 mots).\n" +
        "• Le nombre de mots utilisés est **indiqué à la fin** du résumé, entre parenthèses.\n" +
        "• Convention la plus courante : est un mot tout ce qui se trouve entre deux espaces, ou entre une espace et une **apostrophe** ou un **trait d’union**. Ainsi « l’homme » compte **2** mots, « c’est-à-dire » **4** mots ; un **nombre en chiffres** et un **sigle** comptent pour **1** mot.\n\n" +
        "**Pénalités** fréquentes : sortir de la marge, ajouter un commentaire, changer l’ordre des idées, recopier le texte, ou fausser le nombre de mots annoncé.",
      keyRule:
        'Fidélité (ordre, temps, énonciation), connecteurs gardés, ni « selon l’auteur » ni commentaire personnel, plan du texte (regroupements permis). Marge habituelle ± 10 % ; nombre de mots indiqué à la fin. Un mot = entre deux espaces, ou espace et apostrophe / trait d’union (l’homme = 2 ; c’est-à-dire = 4 ; nombre, sigle = 1).',
      workedExample: {
        title: 'Résumer le texte sur l’intelligence artificielle en 25 mots',
        statement:
          'Résumer en trois phrases et en 25 mots environ le texte : « L’intelligence artificielle est en constante évolution, révolutionnant de nombreux domaines, y compris le génie logiciel. Les algorithmes d’apprentissage automatique permettent d’automatiser des tâches complexes, d’améliorer la qualité des logiciels et de créer des applications innovantes. Cependant, l’IA soulève des questions éthiques concernant la prise de décision autonome des machines. »',
        methodSteps: [
          'Idées essentielles : l’IA transforme le génie logiciel ; elle automatise, améliore et innove ; mais son autonomie pose des questions éthiques.',
          'Rédaction : « L’intelligence artificielle transforme le génie logiciel. Elle automatise les tâches complexes, améliore la qualité et innove. Mais l’autonomie des machines soulève des questions éthiques. »',
          'Comptage : L’ (1) intelligence (2) artificielle (3) transforme (4) le (5) génie (6) logiciel (7) Elle (8) automatise (9) les (10) tâches (11) complexes (12) améliore (13) la (14) qualité (15) et (16) innove (17) Mais (18) l’ (19) autonomie (20) des (21) machines (22) soulève (23) des (24) questions (25) éthiques (26).',
          'Marge : 25 ± 10 % → de 23 à 27 mots (on arrondit vers l’intérieur de la marge) ; 26 mots conviennent. On écrit « (26 mots) » à la fin.',
        ],
        conclusion: 'Trois phrases, l’opposition « Mais » conservée, aucun commentaire : le résumé est fidèle et dans la marge.',
        visualSchema: FIG.comptage,
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Fidélité',
          stepTitle: 'Suivre la pensée de l’auteur',
          paragraphText:
            '• Même ordre des idées que le texte.\n' +
            '• Mêmes temps, même énonciation.\n' +
            '• Les connecteurs montrent le fil conducteur.',
          visualSchema: FIG.methode,
          exercise: qcm(
            'lmd_srit_l2_tef_ch1_p3_q1',
            'Un texte présente d’abord un problème, puis ses causes, enfin des solutions. Dans quel ordre le résumé doit-il présenter ces idées ?',
            ['Problème, causes, solutions', 'Solutions, causes, problème', 'Causes, solutions, problème', 'Dans l’ordre que l’on préfère'],
            0,
            'Le résumé respecte l’ordre et le mouvement de la pensée de l’auteur.',
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Commentaire',
          stepTitle: 'Ni « selon l’auteur », ni avis personnel',
          paragraphText:
            '• Pas de « l’auteur dit que », « dans ce texte ».\n' +
            '• Aucun jugement, même en désaccord.\n' +
            '• On parle à la place de l’auteur, sans s’ajouter.',
          exercise: qcm(
            'lmd_srit_l2_tef_ch1_p3_q2',
            'Laquelle de ces phrases est fautive dans un résumé ?',
            [
              'Selon l’auteur, l’IA va remplacer les développeurs, ce qui me paraît exagéré.',
              'L’IA va remplacer une partie du travail des développeurs.',
              'Les développeurs devront donc se former à l’IA.',
              'Mais cette évolution comporte des risques.',
            ],
            0,
            'Elle cumule deux fautes : la formule « selon l’auteur » et un commentaire personnel.',
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Marge',
          stepTitle: 'Calculer la marge de tolérance',
          paragraphText:
            '• Prendre 10 % du nombre demandé.\n' +
            '• L’enlever et l’ajouter au nombre demandé.\n' +
            '• Exemple : 100 mots → de 90 à 110 mots.',
          exercise: qcm(
            'lmd_srit_l2_tef_ch1_p3_q3',
            'On demande un résumé de 120 mots, avec une marge de tolérance de 10 %. Entre combien de mots le résumé doit-il se situer ?',
            ['Entre 108 et 132 mots', 'Entre 110 et 130 mots', 'Entre 100 et 140 mots', 'Exactement 120 mots'],
            0,
            '10 % de 120 = 12 ; 120 − 12 = 108 et 120 + 12 = 132.',
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Comptage',
          stepTitle: 'Qu’est-ce qu’un mot ?',
          paragraphText:
            '• Ce qui est entre deux espaces.\n' +
            '• Ou entre une espace et une apostrophe ou un trait d’union.\n' +
            '• Un nombre en chiffres ou un sigle : 1 mot.',
          visualSchema: FIG.comptage,
          exercise: qcm(
            'lmd_srit_l2_tef_ch1_p3_q4',
            'Selon la convention du cours, combien de mots compte la phrase « L’étudiant relit son texte » ?',
            ['5', '4', '6', '3'],
            0,
            'L’ (1) étudiant (2) relit (3) son (4) texte (5) : l’apostrophe sépare deux mots.',
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Regrouper',
          stepTitle: 'Quand l’auteur revient sur une idée',
          paragraphText:
            '• Le plan du résumé suit celui du texte.\n' +
            '• Mais si une idée est reprise plus loin pour la renforcer,\n' +
            '• on peut regrouper ses éléments dispersés.',
          exercise: vraiFaux(
            'lmd_srit_l2_tef_ch1_p3_q5',
            'Si l’auteur reprend au dernier paragraphe une idée déjà exposée au début pour la renforcer, on peut réunir ces éléments en une seule phrase du résumé.',
            true,
            'Le résumé suit le plan du texte dans ses grandes lignes, mais on peut regrouper les éléments dispersés d’une même idée.',
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'exemple',
          stepBadge: 'Exemple',
          stepTheme: 'Fin du résumé',
          stepTitle: 'Annoncer le nombre de mots',
          paragraphText:
            '• Compter honnêtement ses mots.\n' +
            '• Écrire le total entre parenthèses à la fin.\n' +
            '• Un total faux est sanctionné.',
          exercise: trou(
            'lmd_srit_l2_tef_ch1_p3_q6',
            'À la fin du résumé, le candidat indique ___.',
            ['le nombre de mots utilisés', 'son opinion sur le texte', 'le nom de l’auteur', 'le titre de chaque partie'],
            0,
            'Le nombre de mots doit figurer à la fin, par exemple « (98 mots) ».',
          ),
        },
        relierStep(
          7,
          'la rédaction du résumé',
          'Associe chaque cas au nombre de mots qu’il représente.',
          relier(
            'lmd_srit_l2_tef_ch1_p3_q7',
            'Relie chaque élément au nombre de mots qu’il compte.',
            [
              ['« l’ordinateur »', '2 mots'],
              ['« c’est-à-dire »', '4 mots'],
              ['« UNESCO »', '1 mot'],
              ['« Il n’a pas codé »', '5 mots'],
            ],
            'Il (1) n’ (2) a (3) pas (4) codé (5) : l’apostrophe sépare « n’ » de « a ».',
          ),
        ),
      ],
    }),
  ],
};

export const TEF_CH2: CurriculumChapter = {
  id: C2,
  subjectId: 'lmd_tef',
  gradeLevel: 'lmd_srit_l2',
  order: 2,
  title: 'Chapitre 2 — La synthèse de documents',
  summary:
    'Distinguer la synthèse du résumé, analyser un corpus de documents (thème commun, idées, problématique, convergences et divergences), construire un plan thématique, puis rédiger l’introduction, le développement et la conclusion.',
  contentVersion: 2,
  source: `${SOURCE}, partie I, chapitre 2`,
  points: [
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C2}_p1`,
      order: 1,
      title: 'Qu’est-ce qu’une synthèse ? Analyser le corpus',
      summary: 'Définir la synthèse de documents, la distinguer du résumé, puis analyser le corpus : thème commun, idées de chaque document, tableau de confrontation et problématique.',
      conceptExplanation:
        "La **synthèse de documents** consiste à tirer l’essentiel de **plusieurs documents** (en général **deux à quatre**) portant sur un **même thème**, à les **confronter** et à les restituer dans un **discours neutre, logique et cohérent**. Les documents peuvent être des textes (administratifs, informatifs, critiques, littéraires) ou des **visuels** (dessins, graphiques, schémas, photographies, tableaux).\n\n" +
        "C’est une compétence directement utile pour la **revue de littérature** d’un mémoire : faire l’état des lieux des études déjà menées sur un thème.\n\n" +
        "**Synthèse et résumé** : le **résumé** réduit **un seul texte**, en suivant son plan et en gardant son énonciation ; la **synthèse** **compare** et **combine** plusieurs documents selon un **plan nouveau**, en citant chaque auteur, sans **aucun avis personnel** ni information extérieure au dossier.\n\n" +
        "**Les étapes de l’analyse**\n" +
        "1. **Première lecture** de tous les documents : identifier le **thème commun**, et lire attentivement la **consigne**.\n" +
        "2. **Deuxième lecture** : surligner les idées importantes qui reviennent (une couleur par idée), ou mieux, dresser un **tableau de confrontation** : une colonne par document, une ligne par idée, avec les références.\n" +
        "3. **Reformuler** les idées de chaque document avec ses propres mots.\n" +
        "4. Formuler la **problématique** : la question centrale que pose le dossier. On part de ce que les documents ont **en commun**, puis on la **nuance** par ce qui les **oppose**. On vérifie qu’elle est cohérente avec leur contenu.\n" +
        "5. **Confronter** les idées : points de **convergence** (accord), de **divergence** (désaccord), de **complémentarité** (un document ajoute un aspect que les autres n’abordent pas).",
      keyRule:
        'Synthèse = 2 à 4 documents sur un thème, confrontés dans un discours neutre et un plan nouveau (pas d’avis personnel). Résumé = un seul texte, son plan. Analyse : thème commun, tableau de confrontation (documents × idées), reformulation, problématique, convergences / divergences / complémentarités.',
      workedExample: {
        title: 'Analyser un dossier sur le télétravail',
        statement:
          'Dossier : document 1, un article qui vante le gain de temps et la hausse de la productivité ; document 2, une enquête où 7 salariés sur 10 apprécient la fin des trajets mais où l’isolement est le principal inconvénient ; document 3, un graphique montrant une productivité en hausse puis stable. Analyser ce corpus.',
        methodSteps: [
          'Thème commun : le télétravail et ses effets sur les salariés.',
          'Tableau de confrontation : gain de temps (doc. 1 et 2), productivité (doc. 1, 2 et 3), isolement (doc. 2), conditions de réussite (les trois).',
          'Convergence : tous constatent des gains (temps, productivité). Divergence ou nuance : la productivité n’augmente pas partout (doc. 2) ni indéfiniment (doc. 3). Complémentarité : seul le doc. 2 aborde l’isolement.',
          'Problématique : le télétravail améliore-t-il vraiment le travail des salariés, et à quelles conditions ?',
        ],
        conclusion: 'Le tableau fait apparaître les grands axes du futur plan avant même de rédiger.',
        visualSchema: FIG.analyse,
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Synthèse',
          stepTitle: 'Plusieurs documents, un discours',
          paragraphText:
            '• Deux à quatre documents sur un même thème.\n' +
            '• Textes ou visuels (graphiques, tableaux, photos).\n' +
            '• Un discours neutre, logique, cohérent.',
          visualSchema: FIG.resumeVsSynthese,
          exercise: qcm(
            'lmd_srit_l2_tef_ch2_p1_q1',
            'Quelle est la principale différence entre un résumé et une synthèse de documents ?',
            [
              'Le résumé réduit un seul texte ; la synthèse confronte plusieurs documents selon un plan nouveau',
              'Le résumé est plus long que la synthèse',
              'La synthèse permet de donner son avis, le résumé non',
              'Il n’y a aucune différence',
            ],
            0,
            'La synthèse compare et combine plusieurs documents ; elle reste neutre, comme le résumé.',
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Neutralité',
          stepTitle: 'Rien que le dossier',
          paragraphText:
            '• Aucun avis personnel.\n' +
            '• Aucune information extérieure au dossier.\n' +
            '• On cite les auteurs : « selon l’enquête », « le graphique montre ».',
          exercise: vraiFaux(
            'lmd_srit_l2_tef_ch2_p1_q2',
            'Dans une synthèse de documents, on peut ajouter des exemples personnels pour enrichir le dossier.',
            false,
            'La synthèse ne contient que les idées des documents du dossier, présentées de façon neutre.',
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Tableau',
          stepTitle: 'Le tableau de confrontation',
          paragraphText:
            '• Une colonne par document.\n' +
            '• Une ligne par idée.\n' +
            '• Les cases vides montrent ce qu’un document n’aborde pas.',
          visualSchema: FIG.analyse,
          exercise: qcm(
            'lmd_srit_l2_tef_ch2_p1_q3',
            'Pourquoi dresser un tableau avec une colonne par document et une ligne par idée ?',
            [
              'Pour repérer d’un coup d’œil les accords, les désaccords et les idées propres à un seul document',
              'Pour recopier les documents en entier',
              'Pour compter les mots de chaque document',
              'Pour classer les documents par date uniquement',
            ],
            0,
            'Le tableau croise documents et idées : il prépare directement la confrontation et le plan.',
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Problématique',
          stepTitle: 'La question centrale',
          paragraphText:
            '• Partir de ce que les documents ont en commun.\n' +
            '• La nuancer par ce qui les oppose.\n' +
            '• Vérifier qu’elle colle au contenu du dossier.',
          exercise: qcm(
            'lmd_srit_l2_tef_ch2_p1_q4',
            'Trois documents parlent des réseaux sociaux : l’un vante l’entraide entre étudiants, l’autre dénonce la perte de temps, le troisième propose des règles d’usage. Quelle problématique convient ?',
            [
              'Les réseaux sociaux sont-ils un atout ou un frein pour les étudiants, et comment bien les utiliser ?',
              'Quand les réseaux sociaux ont-ils été inventés ?',
              'Combien coûte un smartphone ?',
              'Faut-il apprendre à programmer ?',
            ],
            0,
            'Elle part du thème commun et intègre l’opposition (atout ou frein) ainsi que l’apport du troisième document (bien les utiliser).',
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Complémentarité',
          stepTitle: 'Ni accord, ni désaccord',
          paragraphText:
            '• **Convergence** : les documents disent la même chose.\n' +
            '• **Divergence** : ils s’opposent.\n' +
            '• **Complémentarité** : l’un ajoute un aspect que les autres n’abordent pas.',
          exercise: trou(
            'lmd_srit_l2_tef_ch2_p1_q5',
            'Seul un document du dossier aborde le coût du télétravail pour l’entreprise, sans contredire les autres : c’est une relation de ___.',
            ['complémentarité', 'divergence', 'convergence', 'contresens'],
            0,
            'Il ajoute un aspect nouveau sans s’opposer aux autres : il les complète.',
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'exemple',
          stepBadge: 'Exemple',
          stepTheme: 'Mémoire',
          stepTitle: 'À quoi sert la synthèse ?',
          paragraphText:
            '• Faire la revue de littérature d’un mémoire.\n' +
            '• Rédiger une note de synthèse au travail.\n' +
            '• Préparer une décision à partir de plusieurs sources.',
          exercise: qcm(
            'lmd_srit_l2_tef_ch2_p1_q6',
            'Un étudiant de master doit présenter, au début de son mémoire, ce que les chercheurs ont déjà écrit sur son sujet. Quelle compétence mobilise-t-il ?',
            ['La synthèse de documents (revue de littérature)', 'Le résumé d’un seul texte', 'La lettre de motivation', 'La note de service'],
            0,
            'La revue de littérature est l’état des lieux des études déjà réalisées : c’est une synthèse de plusieurs sources.',
          ),
        },
        relierStep(
          7,
          'l’analyse du corpus',
          'Associe chaque notion à sa définition.',
          relier(
            'lmd_srit_l2_tef_ch2_p1_q7',
            'Relie chaque notion à sa définition.',
            [
              ['Corpus', 'l’ensemble des documents du dossier'],
              ['Problématique', 'la question centrale du dossier'],
              ['Convergence', 'les documents sont d’accord'],
              ['Divergence', 'les documents s’opposent'],
            ],
            'Une analyse soignée rend la rédaction presque mécanique.',
          ),
        ),
      ],
    }),
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C2}_p2`,
      order: 2,
      title: 'Construire le plan de la synthèse',
      summary: 'Bâtir un plan thématique (jamais document par document) : dialectique, analytique (causes, conséquences, solutions) ou par catégories, avec des titres de parties.',
      conceptExplanation:
        "Le **plan** naît de l’analyse : on regroupe les idées du tableau de confrontation en **deux ou trois grands axes**, et l’on donne un **titre** et des **sous-titres** à chaque partie.\n\n" +
        "**Règle d’or** : le plan est **thématique**, **jamais document par document**. Chaque partie mélange plusieurs documents : on ne consacre pas une partie au document 1, une autre au document 2, ce qui serait une suite de résumés et non une synthèse.\n\n" +
        "**Trois types de plans**\n" +
        "• **Dialectique** (thèse, antithèse, synthèse) : I. ce sur quoi les documents s’accordent ; II. les nuances, les limites, les désaccords ; III. le dépassement ou les perspectives.\n" +
        "• **Analytique** : I. les **causes** ; II. les **conséquences** ; III. les **solutions**.\n" +
        "• **Thématique** (par catégories) : chaque partie traite un aspect du thème (par exemple : aspects économiques, sociaux, techniques).\n\n" +
        "Le plan courant d’une synthèse :\n" +
        "• **Partie 1** : les **idées communes**, l’axe majeur, reformulées avec neutralité ;\n" +
        "• **Partie 2** : les **points complémentaires** ou secondaires, qui enrichissent ou nuancent ;\n" +
        "• **Partie 3** (si le dossier s’y prête) : les **divergences** ou les **perspectives**, quand les documents ne sont pas d’accord ou montrent une évolution.\n\n" +
        "Le plan doit **répondre à la problématique** : chaque partie apporte un élément de réponse.",
      keyRule:
        'Plan thématique en 2 ou 3 parties titrées, jamais document par document ; chaque partie croise plusieurs documents. Plans : dialectique (accords / nuances / perspectives), analytique (causes / conséquences / solutions), thématique (aspects). Le plan répond à la problématique.',
      workedExample: {
        title: 'Bâtir le plan du dossier sur le télétravail',
        statement:
          'Problématique : le télétravail améliore-t-il vraiment le travail des salariés, et à quelles conditions ? Idées du tableau : gain de temps (doc. 1, 2), productivité en hausse (doc. 1, 3) mais variable (doc. 2), isolement (doc. 2), conditions : équipement, connexion, règles (doc. 1, 2, 3). Proposer un plan.',
        methodSteps: [
          'Partie I — Des bénéfices reconnus : gain de temps et productivité (doc. 1, 2, 3).',
          'Partie II — Des limites : productivité inégale selon les métiers et dans le temps, isolement (doc. 2, 3).',
          'Partie III — Des conditions de réussite : équipement, connexion fiable, règles claires (doc. 1, 2, 3).',
          'Vérification : chaque partie mélange plusieurs documents et répond à une partie de la problématique.',
        ],
        conclusion: 'C’est un plan dialectique : bénéfices, limites, puis dépassement par les conditions de réussite.',
        visualSchema: FIG.plans,
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Plan',
          stepTitle: 'Un plan par thèmes',
          paragraphText:
            '• Deux ou trois grands axes.\n' +
            '• Un titre et des sous-titres pour chaque partie.\n' +
            '• Chaque partie croise plusieurs documents.',
          visualSchema: FIG.plans,
          exercise: qcm(
            'lmd_srit_l2_tef_ch2_p2_q1',
            'Un étudiant consacre sa partie I au document 1, sa partie II au document 2 et sa partie III au document 3. Que lui reprocher ?',
            [
              'Il juxtapose des résumés au lieu de confronter les documents par thèmes',
              'Rien : c’est le plan attendu',
              'Il aurait dû commencer par le document 3',
              'Il aurait dû faire quatre parties',
            ],
            0,
            'Le plan d’une synthèse est thématique : chaque partie réunit les idées de plusieurs documents.',
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Analytique',
          stepTitle: 'Causes, conséquences, solutions',
          paragraphText:
            '• Adapté aux dossiers qui décrivent un problème.\n' +
            '• I. Causes. II. Conséquences. III. Solutions.\n' +
            '• Chaque partie s’appuie sur plusieurs documents.',
          exercise: trou(
            'lmd_srit_l2_tef_ch2_p2_q2',
            'Pour un dossier sur la cybercriminalité qui explique ses origines, ses effets sur les entreprises et les moyens de s’en protéger, le plan le plus adapté est le plan ___.',
            ['analytique', 'document par document', 'biographique', 'alphabétique'],
            0,
            'Origines, effets, protection correspondent exactement au plan analytique : causes, conséquences, solutions.',
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Dialectique',
          stepTitle: 'Accords, nuances, perspectives',
          paragraphText:
            '• I. Ce sur quoi les documents s’accordent.\n' +
            '• II. Les limites et les désaccords.\n' +
            '• III. Le dépassement, les perspectives.',
          exercise: qcm(
            'lmd_srit_l2_tef_ch2_p2_q3',
            'Les documents d’un dossier sur l’IA à l’école reconnaissent tous ses apports, mais s’opposent sur ses risques, et l’un propose un usage encadré. Quel plan choisir ?',
            [
              'Un plan dialectique : apports reconnus, risques discutés, usage encadré',
              'Un plan document par document',
              'Un plan qui ne parle que des apports',
              'Aucun plan : il suffit de recopier les documents',
            ],
            0,
            'Accord, désaccord, puis dépassement : c’est la structure dialectique.',
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Construction',
          stepTitle: 'Du tableau au plan',
          paragraphText:
            '• Regrouper les lignes du tableau en grands axes.\n' +
            '• Ordonner : idées communes, compléments, divergences.\n' +
            '• Vérifier que le plan répond à la problématique.',
          exercise: qcm(
            'lmd_srit_l2_tef_ch2_p2_q4',
            'Par quelle partie commence le plus souvent le développement d’une synthèse ?',
            [
              'Les idées communes à plusieurs documents (l’axe majeur)',
              'Les détails propres à un seul document',
              'L’avis personnel du candidat',
              'La biographie des auteurs',
            ],
            0,
            'On présente d’abord ce que les documents partagent, puis les compléments et les divergences.',
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Problématique',
          stepTitle: 'Un plan qui répond',
          paragraphText:
            '• Chaque partie apporte une réponse partielle.\n' +
            '• Un plan hors sujet ne sauve pas une bonne analyse.\n' +
            '• Les titres doivent dire une idée, pas un numéro de document.',
          exercise: vraiFaux(
            'lmd_srit_l2_tef_ch2_p2_q5',
            '« Partie I : le document 1 » est un bon titre de partie pour une synthèse.',
            false,
            'Un titre de partie annonce une idée (« Des bénéfices reconnus ») qui réunit plusieurs documents.',
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'exemple',
          stepBadge: 'Exemple',
          stepTheme: 'Thématique',
          stepTitle: 'Un plan par aspects',
          paragraphText:
            '• Chaque partie traite un aspect du thème.\n' +
            '• Exemple : économique, social, technique.\n' +
            '• Utile quand les documents ne s’opposent pas.',
          exercise: qcm(
            'lmd_srit_l2_tef_ch2_p2_q6',
            'Trois documents décrivent la fibre optique, sans se contredire : l’un sous l’angle du coût, l’autre de la vitesse, le troisième de l’accès dans les campagnes. Quel plan convient le mieux ?',
            [
              'Un plan thématique : aspects économiques, techniques, territoriaux',
              'Un plan dialectique avec une partie de désaccords',
              'Un plan document par document',
              'Un plan alphabétique',
            ],
            0,
            'Sans opposition entre les documents, un plan par aspects du thème est le plus naturel.',
          ),
        },
        relierStep(
          7,
          'les plans',
          'Associe chaque plan à ses parties.',
          relier(
            'lmd_srit_l2_tef_ch2_p2_q7',
            'Relie chaque type de plan à ses parties.',
            [
              ['Plan dialectique', 'accords, nuances, perspectives'],
              ['Plan analytique', 'causes, conséquences, solutions'],
              ['Plan thématique', 'un aspect du thème par partie'],
              ['Plan à éviter', 'un document par partie'],
            ],
            'Le bon plan est celui qui répond le plus clairement à la problématique.',
          ),
        ),
      ],
    }),
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C2}_p3`,
      order: 3,
      title: 'Rédiger la synthèse : introduction, développement, conclusion',
      summary: 'Rédiger l’introduction (accroche, présentation du corpus, problématique, annonce du plan), un développement qui croise les documents avec des transitions, une conclusion-bilan, et soigner la présentation de la copie.',
      conceptExplanation:
        "**L’introduction**, brève, comprend quatre temps :\n" +
        "1. une **accroche** qui remet le thème en contexte et éveille l’intérêt ;\n" +
        "2. la **présentation du corpus** : nombre et nature des documents (article, enquête, graphique…), auteurs et dates (le **paratexte**), thème commun ;\n" +
        "3. la **problématique** ;\n" +
        "4. l’**annonce du plan**.\n\n" +
        "**Le développement** suit le plan. Chaque paragraphe :\n" +
        "• **commence par l’idée** qu’il développe (phrase d’ouverture) ;\n" +
        "• **se réfère à plusieurs documents** qui l’étayent, en les citant : « l’article et l’enquête s’accordent sur… », « le graphique nuance ce constat… » ;\n" +
        "• montre les **liens** de convergence, de divergence ou de complémentarité.\n" +
        "Les parties sont reliées par des **transitions** (une phrase qui résume la partie précédente et annonce la suivante). Le discours reste **neutre** : on rapporte les points de vue sans les juger.\n\n" +
        "**La conclusion**, courte, fait un **bilan objectif** sans **reprendre le plan** : elle rappelle l’idée générale du dossier (accord, désaccord, complémentarité ou incertitude des documents), en souligne la **portée** ou la **limite**, et peut **ouvrir** sur une question plus large.\n\n" +
        "**Présentation et langue** : copie aérée (deux lignes sautées avant et après le développement, une ligne entre les parties). La langue est évaluée : selon un barème courant, on retire jusqu’à **4 points** pour les fautes (par exemple 2 points de 10 à 19 fautes, 3 points de 20 à 29, 4 points au-delà).",
      keyRule:
        'Introduction : accroche, présentation du corpus (nature, auteurs, dates, thème), problématique, annonce du plan. Développement : idée en tête de paragraphe, plusieurs documents cités, transitions, neutralité. Conclusion : bilan sans reprendre le plan, portée ou limite, ouverture. Copie aérée ; langue sanctionnée.',
      workedExample: {
        title: 'Rédiger l’introduction et un paragraphe de la synthèse sur le télétravail',
        statement:
          'À partir du dossier et du plan sur le télétravail (bénéfices, limites, conditions), rédiger l’introduction et le premier paragraphe de la partie I.',
        methodSteps: [
          'Accroche : « Longtemps marginal, le travail à domicile s’est généralisé avec les outils numériques. »',
          'Corpus : « Un article de presse, une enquête menée auprès de salariés et un graphique sur la productivité examinent ce phénomène. »',
          'Problématique et plan : « Le télétravail améliore-t-il vraiment le travail des salariés ? Si ses bénéfices sont reconnus, il a ses limites et suppose certaines conditions. »',
          'Paragraphe I : « Les documents s’accordent d’abord sur le temps gagné : l’article souligne la fin des trajets, et l’enquête indique que 7 salariés sur 10 l’apprécient. Le graphique confirme en outre une hausse de la productivité. »',
        ],
        conclusion: 'Chaque phrase du paragraphe annonce une idée et la fait porter par plusieurs documents cités.',
        visualSchema: FIG.introSynthese,
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Introduction',
          stepTitle: 'Quatre temps',
          paragraphText:
            '• Accroche.\n' +
            '• Présentation du corpus.\n' +
            '• Problématique.\n' +
            '• Annonce du plan.',
          visualSchema: FIG.introSynthese,
          exercise: qcm(
            'lmd_srit_l2_tef_ch2_p3_q1',
            'Quel élément ne figure pas dans l’introduction d’une synthèse de documents ?',
            [
              'L’avis personnel du candidat sur le thème',
              'La présentation des documents du dossier',
              'La problématique',
              'L’annonce du plan',
            ],
            0,
            'La synthèse reste neutre du début à la fin : aucune opinion personnelle, même dans l’introduction.',
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Corpus',
          stepTitle: 'Présenter les documents',
          paragraphText:
            '• Nombre et nature (article, enquête, graphique…).\n' +
            '• Auteurs et dates : le **paratexte**.\n' +
            '• Le thème qu’ils ont en commun.',
          exercise: trou(
            'lmd_srit_l2_tef_ch2_p3_q2',
            'Les informations qui accompagnent un document (auteur, titre, source, date) forment le ___.',
            ['paratexte', 'corps du texte', 'plan', 'résumé'],
            0,
            'Le paratexte est tout ce qui entoure le texte et permet de le présenter dans l’introduction.',
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Paragraphe',
          stepTitle: 'Une idée, plusieurs documents',
          paragraphText:
            '• Ouvrir le paragraphe par l’idée.\n' +
            '• La faire porter par plusieurs documents cités.\n' +
            '• Marquer l’accord, la nuance ou le désaccord.',
          exercise: qcm(
            'lmd_srit_l2_tef_ch2_p3_q3',
            'Quelle phrase est la mieux construite pour un paragraphe de synthèse ?',
            [
              'Les documents s’accordent sur l’essor du paiement mobile : l’article le décrit et le graphique le chiffre, tandis que l’enquête en signale les risques.',
              'Le document 1 dit beaucoup de choses intéressantes.',
              'Je pense que le paiement mobile est la meilleure invention du siècle.',
              'Le paiement mobile, c’est bien.',
            ],
            0,
            'Elle énonce une idée, la fait porter par plusieurs documents et marque une nuance, sans avis personnel.',
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Transition',
          stepTitle: 'Relier les parties',
          paragraphText:
            '• Une phrase qui clôt la partie précédente.\n' +
            '• Et annonce la suivante.\n' +
            '• Elle rend le discours logique et cohérent.',
          exercise: qcm(
            'lmd_srit_l2_tef_ch2_p3_q4',
            'Quelle phrase est une bonne transition entre une partie sur les bénéfices du télétravail et une partie sur ses limites ?',
            [
              'Ces bénéfices, réels, ne doivent cependant pas masquer certaines limites que soulignent les documents.',
              'Passons maintenant au document 2.',
              'Fin de la première partie.',
              'Je n’aime pas le télétravail.',
            ],
            0,
            'Elle résume la partie qui s’achève et annonce la suivante, avec un connecteur d’opposition.',
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Conclusion',
          stepTitle: 'Un bilan, pas un résumé du plan',
          paragraphText:
            '• Rappeler l’idée générale du dossier.\n' +
            '• Souligner sa portée ou sa limite.\n' +
            '• Ne pas réécrire le plan ; ouvrir éventuellement.',
          exercise: vraiFaux(
            'lmd_srit_l2_tef_ch2_p3_q5',
            'La conclusion d’une synthèse doit reprendre une par une toutes les parties du plan.',
            false,
            'Elle fait un bilan objectif sans reprendre le plan : accord, désaccord, complémentarité ou incertitude du dossier.',
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'exemple',
          stepBadge: 'Exemple',
          stepTheme: 'Langue',
          stepTitle: 'La copie compte aussi',
          paragraphText:
            '• Copie aérée : lignes sautées entre les parties.\n' +
            '• Les fautes coûtent des points.\n' +
            '• Barème courant : 2 points de 10 à 19 fautes, 3 de 20 à 29, 4 au-delà.',
          exercise: qcm(
            'lmd_srit_l2_tef_ch2_p3_q6',
            'Avec le barème courant (2 points retirés de 10 à 19 fautes, 3 de 20 à 29, 4 au-delà), combien de points perd une copie de synthèse notée 15 sur 20 qui contient 24 fautes ?',
            ['3 points : la note devient 12', '2 points : la note devient 13', '4 points : la note devient 11', 'Aucun point'],
            0,
            '24 fautes se situent entre 20 et 29 : on retire 3 points, 15 − 3 = 12.',
          ),
        },
        relierStep(
          7,
          'la rédaction de la synthèse',
          'Associe chaque partie à son contenu.',
          relier(
            'lmd_srit_l2_tef_ch2_p3_q7',
            'Relie chaque élément à son contenu.',
            [
              ['Accroche', 'remet le thème en contexte'],
              ['Annonce du plan', 'présente les grands axes'],
              ['Transition', 'relie deux parties'],
              ['Conclusion', 'bilan objectif du dossier'],
            ],
            'Introduction, développement et conclusion forment un tout neutre et cohérent.',
          ),
        ),
      ],
    }),
  ],
};
