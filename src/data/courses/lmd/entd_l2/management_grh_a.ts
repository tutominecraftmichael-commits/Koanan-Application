import type { CurriculumChapter } from '../../../../lib/curriculum/types';
import { makePoint, qcm, relier, relierStep, trou, vraiFaux } from './_helpers';
import { chaines, echanges, emboites, entonnoir, etoile, matrice, processus, pyramide } from './_figures';

const C1 = 'lmd_entd_l2_management_grh_ch1';
const C2 = 'lmd_entd_l2_management_grh_ch2';

// Schémas dessinés par le code : contenu de la carte, jamais les données de la question.
const FIG = {
  // ---- Chapitre 1 ----
  adequation: echanges('La GRH en une phrase', 'Procédures, politiques et mesures cherchent la meilleure adéquation entre les besoins et les ressources humaines.', [
    { gauche: 'Besoins de\nl’organisation', droite: 'Ressources\nhumaines', aller: 'adéquation', retour: 'procédures, politiques, mesures', couleurs: ['blue', 'green'] },
  ]),
  doubleObjectif: chaines(
    'Le double objectif de la fonction RH',
    'Les deux efficacités se tiennent : l’une sans l’autre ne dure pas.',
    ['Efficacité économique', 'Efficacité sociale'],
    [
      ['compétences nécessaires\nau moindre coût', 'rémunération, conditions\nde travail, évolution'],
      ['performance de\nl’entreprise', 'reconnaissance et\nbon climat social'],
    ],
    ['blue', 'green'],
  ),
  typologie: pyramide('Cinq catégories d’objectifs RH', 'Du plus stratégique au plus humain.', {
    style: 'stack',
    layers: [
      { badge: '1', title: 'Stratégique', subtitle: 'aligner la GRH sur la stratégie, performance', color: 'violet' },
      { badge: '2', title: 'Opérationnel', subtitle: 'talents, compétences, administration du personnel', color: 'blue' },
      { badge: '3', title: 'Sociaux et réglementaires', subtitle: 'respect du droit du travail, relations sociales', color: 'slate' },
      { badge: '4', title: 'Transformation', subtitle: 'digitalisation, télétravail, flex office', color: 'orange' },
      { badge: '5', title: 'Humain et éthique', subtitle: 'qualité de vie au travail, diversité et inclusion', color: 'green' },
    ],
  }),
  social: matrice('Le social, le droit et l’éthique', 'Deux catégories souvent confondues.', {
    topLeft: { title: 'Conformité (sociaux et réglementaires)', items: ['Appliquer le droit du travail', 'Respecter les obligations sociales'], color: 'slate' },
    topRight: { title: 'Relations sociales (sociaux et réglementaires)', items: ['Prévenir et gérer les conflits'], color: 'blue' },
    bottomLeft: { title: 'QVT (humain et éthique)', items: ['Prévenir burn-out et harcèlement', 'Ergonomie, bien-être'], color: 'green' },
    bottomRight: { title: 'Diversité (humain et éthique)', items: ['Égalité professionnelle', 'Lutte contre la discrimination'], color: 'orange' },
  }),
  responsabilites: etoile(
    'Les responsabilités de la fonction RH',
    'Six domaines où la fonction RH répond de ses choix.',
    'Fonction RH',
    [
      { label: 'Stratégique', color: 'violet' },
      { label: 'Juridique et\nréglementaire', color: 'slate' },
      { label: 'Sociale et\néthique', color: 'green' },
      { label: 'Opérationnelle', color: 'blue' },
      { label: 'Financière', color: 'orange' },
      { label: 'En cas\nde crise', color: 'slate' },
    ],
    'blue',
  ),
  missions: etoile(
    'Les sept domaines de mission',
    'Chaque domaine a ses activités et ses outils numériques.',
    'Missions RH',
    [
      { label: 'Administration\ndu personnel', color: 'slate' },
      { label: 'Emplois et\ncompétences', color: 'violet' },
      { label: 'Recrutement\net intégration', color: 'blue' },
      { label: 'Rémunération', color: 'orange' },
      { label: 'Formation\net carrières', color: 'green' },
      { label: 'Relations\nsociales et QVT', color: 'slate' },
      { label: 'Pilotage et\nGRH digitale', color: 'violet' },
    ],
    'blue',
  ),
  outils: chaines(
    'Un domaine, ses outils numériques',
    'Quelques exemples tirés du tableau des missions.',
    ['Domaine', 'Outil numérique'],
    [
      ['Administration du personnel', 'SIRH, coffre-fort numérique,\nsignature électronique'],
      ['Recrutement et intégration', 'job boards, réseaux pro,\nlogiciel de suivi (ATS)'],
      ['Rémunération', 'logiciel de paie,\nbulletin dématérialisé'],
      ['Formation et carrières', 'e-learning, MOOC,\nentretien annuel en ligne'],
    ],
    ['slate', 'blue'],
  ),
  adminVsGrh: chaines(
    'Administration du personnel ou GRH ?',
    'Le passage d’une logique de réaction à une logique d’anticipation.',
    ['Critère', 'Administration', 'GRH'],
    [
      ['Le personnel', 'substituable', 'actif spécifique'],
      ['Mode d’action', 'réaction', 'anticipation'],
      ['La main-d’œuvre', 'variable\nd’ajustement', 'variable\nstratégique'],
      ['Le responsable', 'chef du\npersonnel', 'DRH membre\nde la direction'],
    ],
    ['slate', 'orange', 'green'],
  ),
  acteurs: chaines(
    'Les acteurs de la fonction RH',
    'La fonction RH ne se limite pas au service RH.',
    ['Acteurs internes', 'Acteurs externes'],
    [
      ['direction générale', 'inspection du travail'],
      ['DRH et son équipe', 'organisme de sécurité sociale'],
      ['managers opérationnels', 'fonds de formation\nprofessionnelle'],
      ['salariés et\nreprésentants du personnel', 'cabinets, éditeurs de SIRH,\nécoles et universités'],
    ],
    ['blue', 'violet'],
  ),
  organigramme: processus('Un organigramme RH type', 'La direction générale décide de créer la DRH ; l’assistant du DRH n’a pas de responsabilité hiérarchique.', {
    direction: 'vertical',
    steps: [
      { label: 'Direction générale : vision stratégique', kind: 'start', color: 'violet' },
      { label: 'DRH (avec un assistant sans pouvoir hiérarchique)', kind: 'process', color: 'blue' },
      { label: 'Services : recrutement, paie, formation…', kind: 'end', color: 'green' },
    ],
  }),
  roles: matrice('Les quatre rôles de la fonction RH', 'Deux axes : court ou long terme, processus ou personnes.', {
    topLeft: { title: 'Partenaire stratégique', items: ['Long terme + processus', 'Aligner la GRH sur la stratégie'], color: 'violet' },
    topRight: { title: 'Agent du changement', items: ['Long terme + personnes', 'Accompagner les transformations'], color: 'orange' },
    bottomLeft: { title: 'Expert administratif', items: ['Court terme + processus', 'Paie, contrats, SIRH'], color: 'slate' },
    bottomRight: { title: 'Champion des salariés', items: ['Court terme + personnes', 'Écoute, engagement'], color: 'green' },
  }),
  activites: chaines(
    'Deux familles d’activités',
    'Administrer applique les règles ; gérer prévoit et décide.',
    ['Administration du personnel', 'Gestion du personnel'],
    [
      ['dispositions légales,\ndocuments obligatoires', 'prévision des besoins,\nrecrutement'],
      ['administration des\nrémunérations', 'évaluation des postes\net des personnes'],
      ['calcul des charges\nsociales', 'promotions, mutations,\nbudget des coûts'],
    ],
    ['slate', 'blue'],
  ),
  metierEmploiPoste: emboites('Métier, emploi, poste', 'Du plus général (le métier existe sans l’entreprise) au plus précis (une place dans une structure).', [
    { label: 'Métier', sub: 'ex. cybersécurité', color: 'violet' },
    { label: 'Emploi', sub: 'ex. analyste SOC', color: 'blue' },
    { label: 'Poste', sub: 'analyste SOC\nde la DSI d’une banque', color: 'green' },
  ]),
  qualites: etoile(
    'Les qualités d’un responsable RH',
    'Quatre familles de qualités.',
    'Responsable\nRH',
    [
      { label: 'Stratégiques\nvision, anticipation', color: 'violet' },
      { label: 'Techniques et\nnumériques\ndroit, données', color: 'blue' },
      { label: 'Humaines\nécoute, négociation', color: 'green' },
      { label: 'Leadership\net éthique\nchangement', color: 'orange' },
    ],
    'slate',
  ),

  // ---- Chapitre 2 ----
  objectifsRecrut: etoile(
    'Pourquoi recruter ?',
    'Le recrutement approvisionne l’entreprise en potentiel humain.',
    'Recrutement',
    [
      { label: 'Rajeunir\nle personnel', color: 'blue' },
      { label: 'Renforcer les\ncompétences', color: 'violet' },
      { label: 'Améliorer\nles résultats', color: 'green' },
      { label: 'Augmenter la\nbanque de\ncandidats', color: 'orange' },
    ],
    'slate',
  ),
  enjeux: chaines(
    'Les cinq enjeux du recrutement',
    'Un mauvais recrutement coûte deux fois : le départ, puis un nouveau recrutement.',
    ['Enjeu', 'Ce qui est en jeu'],
    [
      ['Économique', 'temps, argent, productivité'],
      ['Stratégique', 'capacité à innover demain'],
      ['Organisationnel', 'insertion dans l’équipe'],
      ['Juridique', 'non-discrimination, contrat'],
      ['Image', 'marque employeur'],
    ],
    ['slate', 'blue'],
  ),
  motifs: chaines(
    'Les motifs de recrutement',
    'Remplacer quelqu’un ou répondre à un besoin nouveau.',
    ['Vacance de poste', 'Nouveaux besoins'],
    [
      ['départs : démission,\nretraite, licenciement', 'nouvelle structure,\ndéveloppement'],
      ['mouvements internes :\npromotion, mutation', 'nouveaux objectifs'],
      ['absences longues :\nmaternité, maladie', 'hausse du volume\nde travail'],
    ],
    ['orange', 'green'],
  ),
  interneExterne: matrice('Recrutement interne ou externe ?', 'Inventorier les deux colonnes permet de justifier son choix.', {
    topLeft: { title: 'Interne : avantages', items: ['Motivation des agents', 'Coût réduit', 'Investissement rentabilisé'], color: 'green' },
    topRight: { title: 'Interne : risques', items: ['Peu de créativité', 'Jalousie envers les promus'], color: 'orange' },
    bottomLeft: { title: 'Externe : avantages', items: ['Idées nouvelles', 'Nouvelles méthodes', 'Diversité des compétences'], color: 'blue' },
    bottomRight: { title: 'Externe : risques', items: ['Dépenses plus élevées', 'Salariés découragés', 'Climat social dégradé'], color: 'slate' },
  }),
  processus4: pyramide('Le processus de recrutement en 4 étapes', 'Treize opérations, que l’entreprise ne suit pas toujours toutes.', {
    style: 'stack',
    layers: [
      { badge: '1', title: 'Définir le besoin', subtitle: 'demande, décision, poste, profil', color: 'violet' },
      { badge: '2', title: 'Rechercher les candidats', subtitle: 'prospection interne, puis externe', color: 'blue' },
      { badge: '3', title: 'Sélectionner', subtitle: 'tri, questionnaire, entretiens, tests', color: 'orange' },
      { badge: '4', title: 'Concrétiser', subtitle: 'décision, contrat, intégration', color: 'green' },
    ],
  }),
  decision: processus('De la demande à la décision', 'Le service RH vérifie l’opportunité avant d’augmenter les effectifs.', {
    direction: 'vertical',
    steps: [
      { label: 'Le manager envoie une demande de recrutement', kind: 'start', color: 'blue' },
      { label: 'Les autres solutions ont-elles été écartées ?', kind: 'decision', color: 'violet', branchLabel: 'Non', branchTarget: 'mobilité, réorganisation…' },
      { label: 'Décision de recruter : analyse du poste', kind: 'end', color: 'green' },
    ],
  }),
  fichePoste: etoile(
    'Ce que précise la définition du poste',
    'Une description proche de la réalité, complète et objective.',
    'Poste à\npourvoir',
    [
      { label: 'Formation', color: 'blue' },
      { label: 'Expérience', color: 'violet' },
      { label: 'Qualités de\npersonnalité', color: 'green' },
      { label: 'Fourchette de\nrémunération', color: 'orange' },
      { label: 'Conditions\net outils', color: 'slate' },
    ],
    'blue',
  ),
  ficheFonction: chaines(
    'Les trois rubriques de la fiche de fonction',
    'Elle traduit le poste en profil recherché.',
    ['Rubrique', 'Contenu'],
    [
      ['Mission confiée', 'buts, finalités,\nniveau hiérarchique'],
      ['Compétences', 'transverses et\nspécifiques au poste'],
      ['Profil du candidat', 'savoir agir, vouloir agir,\npouvoir agir'],
    ],
    ['violet', 'blue'],
  ),
  agir: chaines(
    'Le profil en trois verbes',
    'Savoir, vouloir et pouvoir : trois questions sur le candidat.',
    ['Dimension', 'Question posée'],
    [
      ['Savoir agir', 'que doit-il savoir\net savoir-faire ?'],
      ['Vouloir agir', 'quelle motivation\nattend-on ?'],
      ['Pouvoir agir', 'quel type de\npersonnalité ?'],
    ],
    ['green', 'slate'],
  ),
  outilsBesoin: chaines(
    'Définir le besoin : papier ou numérique',
    'Les quatre premières opérations et leurs outils.',
    ['Opération', 'Outil classique', 'Version numérique'],
    [
      ['Demande', 'formulaire', 'formulaire\ndans le SIRH'],
      ['Décision', 'tableau des effectifs,\nbudget masse salariale', 'tableau de\nbord RH'],
      ['Poste', 'fiche de poste', 'modèles du SIRH'],
      ['Profil', 'référentiel de\ncompétences', 'cartographie des\ncompétences'],
    ],
    ['slate', 'orange', 'blue'],
  ),
  canauxInternes: chaines(
    'Les canaux internes',
    'Mutation, promotion, rétrogradation : chacun a son revers.',
    ['Canal', 'Avantage', 'Inconvénient'],
    [
      ['Mutation', 'connaissances\ndiversifiées', 'coût de\nl’entraînement'],
      ['Promotion', 'motivation,\nresponsabilités', 'pas de sang\nneuf, tensions'],
      ['Rétrogradation', 'sécurité\nde l’emploi', 'perte de\nmotivation'],
    ],
    ['slate', 'green', 'orange'],
  ),
  promotion: matrice('La promotion interne en balance', 'Elle réduit les risques, mais peut priver l’entreprise d’un regard neuf.', {
    topLeft: { title: 'Avantages', items: ['Intégration plus courte', 'Coût externe économisé'], color: 'green' },
    topRight: { title: 'Avantages (suite)', items: ['Salariés stimulés', 'Risque d’erreur réduit'], color: 'green' },
    bottomLeft: { title: 'Limites', items: ['Juge le passé plus que l’aptitude'], color: 'orange' },
    bottomRight: { title: 'Limites (suite)', items: ['Rivalités, pas de regard neuf'], color: 'orange' },
  }),
  annonce: chaines(
    'Une bonne annonce de recrutement',
    'Quatre contenus pour quatre objectifs ; certaines mentions sont interdites.',
    ['Contenu', 'Objectif'],
    [
      ['l’entreprise', 'être vu'],
      ['le poste', 'être lu'],
      ['le profil recherché', 'être compris'],
      ['les avantages', 'être incitatif'],
    ],
    ['blue', 'green'],
  ),
  canauxExternes: etoile(
    'Les canaux de recherche externe',
    'Internet a changé leur importance relative.',
    'Candidats\nexternes',
    [
      { label: 'Candidatures\nspontanées', color: 'blue' },
      { label: 'Annonce,\nsite carrière', color: 'violet' },
      { label: 'Réseaux\nsociaux', color: 'green' },
      { label: 'Approche\ndirecte', color: 'orange' },
      { label: 'Stages,\ncooptation', color: 'slate' },
      { label: 'CDD ou intérim\nvers CDI', color: 'blue' },
    ],
    'slate',
  ),
  tri: entonnoir(
    'De la candidature à l’embauche',
    'Exemple de la carte : sur 200 candidatures, environ 90 % disparaissent dès le tri des CV.',
    [
      { label: 'Candidatures reçues', color: 'blue' },
      { label: 'Tri des CV', color: 'violet' },
      { label: 'Entretiens et tests', color: 'orange' },
      { label: 'Décision', color: 'green' },
    ],
    [
      { apres: 0, text: '200' },
      { apres: 1, text: 'environ 20' },
    ],
  ),
  typesEdr: matrice('Quatre formes d’entretien', 'Le face-à-face reste le plus utilisé.', {
    topLeft: { title: 'Face-à-face', items: ['Un recruteur, un candidat'], color: 'blue' },
    topRight: { title: 'Plusieurs intervieweurs', items: ['Jury au-delà de deux'], color: 'violet' },
    bottomLeft: { title: 'Mise en situation', items: ['« Que feriez-vous si… ? »'], color: 'orange' },
    bottomRight: { title: 'Plusieurs candidats', items: ['Équipe, écoute, leadership'], color: 'green' },
  }),
  techniques: chaines(
    'D’autres techniques de sélection',
    'Les simulations sont sérieuses ; l’ésotérisme n’a pas de fondement.',
    ['Technique', 'Principe'],
    [
      ['Centre d’évaluation', 'simulations observées\npar des évaluateurs formés'],
      ['Test analogique', 'traiter une avalanche\nde mails en 1 à 2 h'],
      ['Jeux de rôle', 'serious games,\nescape games'],
      ['Algorithmes, chatbots', 'apprentissage\nautomatique'],
      ['Ésotérisme', 'astrologie, numérologie :\nsans fondement'],
    ],
    ['slate', 'blue'],
  ),
  concretisation: processus('Concrétiser le recrutement', 'La décision est collective ; l’embauche est matérialisée par écrit.', {
    direction: 'vertical',
    steps: [
      { label: 'Réunion de synthèse : décision collective', kind: 'start', color: 'violet' },
      { label: 'Négociation de la rémunération (équité interne)', kind: 'process', color: 'blue' },
      { label: 'Contrat de travail et déclaration sociale', kind: 'process', color: 'slate' },
      { label: 'Accueil, tutorat, intégration', kind: 'end', color: 'green' },
    ],
  }),
  coutRecrut: chaines(
    'Le coût d’un recrutement (en FCFA)',
    'Exemple de la carte : 300 000 + 500 000 + 100 000 + 200 000 = 1 100 000 FCFA.',
    ['Frais de recrutement', 'Coûts d’intégration', 'Total'],
    [['annonces 300 000\nhonoraires 500 000\ndéplacements 100 000', 'temps des\ncollègues\n200 000', '1 100 000']],
    ['orange', 'blue', 'green'],
  ),
};

// ==========================================================================
// CHAPITRE 1 : LA FONCTION RESSOURCES HUMAINES
// ==========================================================================
export const MANAGEMENT_GRH_CH1: CurriculumChapter = {
  id: C1,
  subjectId: 'lmd_management_grh',
  gradeLevel: 'lmd_entd_l2',
  order: 1,
  title: 'Chapitre 1 — Présentation de la fonction ressources humaines',
  summary:
    "Définir la GRH et son double objectif, connaître la typologie des objectifs et les responsabilités de la fonction RH, ses missions et ses acteurs, les quatre rôles du DRH, la différence entre métier, emploi et poste, et les qualités d’un responsable RH.",
  contentVersion: 2,
  source: 'ENTD L2 — Management et gestion des ressources humaines, chapitre 1',
  points: [
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C1}_p1`,
      order: 1,
      title: 'La GRH : définition, objectifs et responsabilités',
      summary:
        "Définir la gestion des ressources humaines, connaître son double objectif (économique et social), les cinq catégories d’objectifs RH et les responsabilités de la fonction.",
      conceptExplanation:
        "Les défis économiques, sociaux et technologiques poussent l’entreprise à soigner le management de ses ressources humaines : bien mobiliser les personnes donne un avantage compétitif déterminant (Becker, 1960). La fonction « personnel » s’est ainsi transformée en fonction « ressources humaines », grâce aux apports de l’école classique, de l’école des relations humaines et de l’école moderne.\n\n" +
        "La gestion des ressources humaines (GRH) est l’ensemble des procédures, des politiques et des mesures mises en œuvre pour obtenir la meilleure adéquation possible entre les besoins et les ressources humaines d’une organisation.\n\n" +
        "La fonction RH poursuit un double objectif. L’efficacité économique : disposer des compétences nécessaires au moindre coût et améliorer la performance de l’entreprise. L’efficacité sociale : répondre aux attentes des salariés (rémunération, conditions de travail, évolution, reconnaissance) et maintenir un bon climat social.\n\n" +
        "Ces objectifs se classent en cinq catégories. Stratégiques : aligner la GRH sur la stratégie globale, optimiser la performance. Opérationnels : gestion des talents (recrutement, GPEC, plan de carrière), développement des compétences, administration du personnel (contrats, paie, déclarations sociales et fiscales, automatisation par le SIRH). Sociaux et réglementaires : conformité au droit du travail et aux obligations sociales, relations sociales (prévenir et gérer les conflits). Transformation : digitalisation RH, nouvelles formes de travail (télétravail, coworking, flex office). Humains et éthiques : qualité de vie au travail (prévenir les risques psychosociaux comme le burn-out et le harcèlement, améliorer l’ergonomie), diversité et inclusion (égalité professionnelle, lutte contre la discrimination).\n\n" +
        "La responsabilité de la fonction RH est stratégique, juridique et réglementaire, sociale et éthique, opérationnelle, financière, et s’étend à la gestion des crises (restructuration, crise sanitaire ou sociale).",
      keyRule:
        "La GRH cherche l’adéquation entre besoins et ressources humaines ; elle vise à la fois l’efficacité économique (compétences au moindre coût) et l’efficacité sociale (attentes des salariés, climat social).",
      workedExample: {
        title: 'Classer des actions RH par catégorie d’objectifs',
        statement:
          "Une entreprise de services prend quatre décisions : (1) elle installe un logiciel qui automatise la paie ; (2) elle autorise deux jours de télétravail par semaine ; (3) elle lance une campagne contre le harcèlement ; (4) elle révise son plan de recrutement pour soutenir l’ouverture d’un nouveau marché. Classer chaque décision.",
        methodSteps: [
          "(1) Automatiser la paie relève de l’administration du personnel : objectif opérationnel.",
          "(2) Le télétravail est une nouvelle forme de travail : objectif de transformation.",
          "(3) Prévenir le harcèlement relève de la qualité de vie au travail : objectif humain et éthique.",
          "(4) Adapter les recrutements à la stratégie : objectif stratégique.",
        ],
        conclusion:
          "Une même fonction RH agit sur plusieurs plans à la fois : stratégie, opérations, transformation et dimension humaine.",
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'La GRH',
          stepTitle: 'Définir la gestion des ressources humaines',
          paragraphText:
            "La **GRH** est l’ensemble des procédures, des politiques et des mesures mises en œuvre pour une meilleure adéquation possible entre les besoins et les ressources humaines d’une organisation.\n" +
            "• **Pourquoi** : bien mobiliser les personnes donne un avantage compétitif déterminant.\n" +
            "• **Histoire** : la fonction « personnel » est devenue fonction « ressources humaines ».",
          visualSchema: FIG.adequation,
          exercise: qcm(
            `${C1}_p1_q1`,
            "Quelle définition correspond le mieux à la gestion des ressources humaines ?",
            [
              "Le calcul mensuel des salaires et des cotisations",
              "L’ensemble des procédures, politiques et mesures visant la meilleure adéquation entre besoins et ressources humaines",
              "La sélection des fournisseurs de matériel de bureau",
              "Le contrôle des comptes de l’entreprise par un auditeur",
            ],
            1,
            "La GRH vise l’adéquation entre les besoins de l’organisation et ses ressources humaines ; la paie n’en est qu’une partie.",
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'propriete',
          stepBadge: 'Objectifs',
          stepTheme: 'Double objectif',
          stepTitle: 'Connaître le double objectif de la fonction RH',
          paragraphText:
            "La fonction RH poursuit deux efficacités à la fois.\n" +
            "• **Efficacité économique** : disposer des compétences nécessaires au moindre coût et améliorer la performance.\n" +
            "• **Efficacité sociale** : répondre aux attentes des salariés (rémunération, conditions de travail, évolution, reconnaissance) et maintenir un bon climat social.",
          visualSchema: FIG.doubleObjectif,
          exercise: trou(
            `${C1}_p1_q2`,
            "Améliorer les conditions de travail et maintenir un bon climat social relève de l’efficacité ___.",
            ['sociale', 'économique', 'fiscale', 'commerciale'],
            0,
            "Répondre aux attentes des salariés et préserver le climat social, c’est l’efficacité sociale.",
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'propriete',
          stepBadge: 'Typologie',
          stepTheme: 'Cinq catégories',
          stepTitle: 'Classer les objectifs de la fonction RH',
          paragraphText:
            "Cinq catégories d’objectifs :\n" +
            "• **Stratégiques** : aligner la GRH sur la stratégie, optimiser la performance.\n" +
            "• **Opérationnels** : talents, compétences, administration du personnel (contrats, paie, déclarations).\n" +
            "• **Sociaux et réglementaires** : conformité au droit du travail, relations sociales.\n" +
            "• **Transformation** : digitalisation RH, télétravail, coworking, flex office.\n" +
            "• **Humains et éthiques** : qualité de vie au travail, diversité et inclusion.",
          visualSchema: FIG.typologie,
          exercise: qcm(
            `${C1}_p1_q3`,
            "Une banque réorganise ses bureaux en flex office (pas de bureau attitré) et généralise le travail hybride. À quelle catégorie d’objectifs RH cela appartient-il ?",
            ['Stratégique', 'Opérationnel', 'Transformation', 'Sociaux et réglementaires'],
            2,
            "Les nouvelles formes de travail (télétravail, coworking, flex office) relèvent des objectifs de transformation.",
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'exemple',
          stepBadge: 'Distinguer',
          stepTheme: 'Social et éthique',
          stepTitle: 'Ne pas confondre conformité et qualité de vie au travail',
          paragraphText:
            "Deux catégories voisines :\n" +
            "• **Sociaux et réglementaires** : appliquer le droit du travail, respecter les obligations sociales, prévenir et gérer les conflits sociaux.\n" +
            "• **Humains et éthiques** : qualité de vie au travail (QVT : prévenir les risques psychosociaux, burn-out et harcèlement, améliorer l’ergonomie) ; diversité et inclusion (égalité professionnelle, lutte contre la discrimination).",
          visualSchema: FIG.social,
          exercise: vraiFaux(
            `${C1}_p1_q4`,
            "Vrai ou faux : lancer un programme de prévention du burn-out relève des objectifs humains et éthiques de la fonction RH.",
            true,
            "La prévention des risques psychosociaux (burn-out, harcèlement) fait partie de la qualité de vie au travail, objectif humain et éthique.",
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'propriete',
          stepBadge: 'Responsabilités',
          stepTheme: 'Six domaines',
          stepTitle: 'Connaître les responsabilités de la fonction RH',
          paragraphText:
            "La fonction RH a une responsabilité :\n" +
            "• **stratégique**, **juridique et réglementaire**, **sociale et éthique** ;\n" +
            "• **opérationnelle** et **financière** ;\n" +
            "• **en cas de crise** : restructuration, crise sanitaire ou sociale.",
          visualSchema: FIG.responsabilites,
          exercise: qcm(
            `${C1}_p1_q5`,
            "Une entreprise ferme une usine et doit accompagner 150 salariés touchés par la restructuration. Quelle responsabilité de la fonction RH est d’abord en jeu ?",
            ['La responsabilité en cas de crise', 'La responsabilité commerciale', 'La responsabilité technique', 'La responsabilité comptable'],
            0,
            "Gérer une restructuration, comme une crise sanitaire ou sociale, relève de la responsabilité de la fonction RH en cas de crise.",
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Moindre coût',
          stepTitle: 'Ne pas réduire la GRH à la baisse des coûts',
          paragraphText:
            "« Au moindre coût » ne veut pas dire « au plus bas coût à tout prix ».\n" +
            "• **Équilibre** : l’efficacité économique ne tient pas sans l’efficacité sociale.\n" +
            "• **Risque** : des salariés insatisfaits partent ou se démotivent, ce qui finit par coûter plus cher.",
          exercise: vraiFaux(
            `${C1}_p1_q6`,
            "Vrai ou faux : la fonction RH a un seul objectif, disposer des compétences nécessaires au moindre coût.",
            false,
            "Elle poursuit un double objectif : efficacité économique ET efficacité sociale (attentes des salariés, climat social).",
          ),
        },
        relierStep(
          7,
          'les objectifs RH',
          "Chaque catégorie d’objectifs RH a son domaine.\nAvant de continuer, vérifie que tu sais relier chaque catégorie à un exemple, de tête.",
          relier(
            `${C1}_p1_relier`,
            "Objectifs RH : relie chaque catégorie à un exemple.",
            [
              ['Stratégique', 'Aligner la GRH sur la stratégie'],
              ['Opérationnel', 'Gérer les contrats et la paie'],
              ['Transformation', 'Mettre en place le télétravail'],
              ['Humain et éthique', 'Prévenir le harcèlement'],
            ],
            "Stratégie, opérations, transformation et dimension humaine sont quatre des cinq catégories d’objectifs RH (la cinquième : sociaux et réglementaires).",
          ),
        ),
      ],
    }),

    // ------------------------------------------------------------------------
    makePoint({
      id: `${C1}_p2`,
      order: 2,
      title: 'Missions, acteurs et organisation de la fonction RH',
      summary:
        "Connaître les sept domaines de mission de la fonction RH et leurs outils numériques, distinguer administration du personnel et GRH, identifier les acteurs internes et externes et lire un organigramme RH.",
      conceptExplanation:
        "La fonction RH couvre sept domaines de mission, chacun avec ses activités et ses outils numériques. Administration du personnel : contrats, dossiers du personnel, déclarations sociales, congés, absences (SIRH, coffre-fort numérique, signature électronique). Gestion des emplois et des compétences : fiches de poste, référentiels, prévision des besoins (cartographie des compétences, tableaux de bord). Recrutement et intégration : définition du besoin, sourcing, sélection, accueil (job boards, réseaux professionnels, logiciels de suivi des candidatures appelés ATS). Rémunération : politique salariale, paie, avantages, reconnaissance (logiciel de paie, bulletin dématérialisé). Formation et carrières : plan de formation, évaluation, mobilité, talents (e-learning, MOOC, entretien annuel en ligne). Relations sociales et QVT : dialogue social, santé et sécurité, conditions de travail (baromètres sociaux en ligne, outils de travail à distance). Pilotage et GRH digitale : indicateurs RH, audit social, protection des données (people analytics, IA, tableaux de bord).\n\n" +
        "La GRH se distingue de l’ancienne administration de la main-d’œuvre. Dans l’administration du personnel, le personnel est substituable, on agit par réaction, la main-d’œuvre est une variable d’ajustement et le responsable est un chef du personnel. Dans la GRH, le personnel est un actif spécifique, on agit par anticipation, la main-d’œuvre est une variable stratégique et le DRH est membre de la direction.\n\n" +
        "Les acteurs internes sont la direction générale, le DRH et son équipe, les managers opérationnels, les salariés et les représentants du personnel. Les acteurs externes sont l’inspection du travail, l’organisme de sécurité sociale (caisse de prévoyance sociale), le fonds de développement de la formation professionnelle, les cabinets de recrutement, de conseil RH et les éditeurs de SIRH, les écoles et universités.\n\n" +
        "La création d’une direction des ressources humaines dépend de la volonté de la direction générale, chargée de la vision stratégique. Le DRH dispose d’un assistant sans responsabilité hiérarchique ; des services (recrutement, paie, formation…) peuvent être créés avec chacun un responsable.",
      keyRule:
        "Sept domaines de mission ; la GRH anticipe et voit le personnel comme un actif stratégique, là où l’administration du personnel réagissait ; les acteurs RH sont internes (DG, DRH, managers, salariés, représentants) et externes (inspection du travail, sécurité sociale, fonds de formation, cabinets, écoles).",
      workedExample: {
        title: 'Rattacher des tâches à un domaine de mission',
        statement:
          "Une chargée RH note ses tâches de la semaine : (1) mettre à jour la fiche de poste d’un comptable ; (2) publier une offre sur un job board ; (3) envoyer les bulletins de paie dématérialisés ; (4) lancer un baromètre social en ligne. À quel domaine appartient chaque tâche ?",
        methodSteps: [
          "(1) Fiche de poste : gestion des emplois et des compétences.",
          "(2) Offre sur un job board : recrutement et intégration.",
          "(3) Bulletins de paie : rémunération.",
          "(4) Baromètre social : relations sociales et QVT.",
        ],
        conclusion:
          "Chaque tâche relève d’un domaine précis, et presque toutes passent aujourd’hui par un outil numérique.",
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Missions',
          stepTheme: 'Sept domaines',
          stepTitle: 'Connaître les domaines de mission de la fonction RH',
          paragraphText:
            "Sept domaines de mission :\n" +
            "• **Administration du personnel** : contrats, dossiers, déclarations sociales, congés, absences.\n" +
            "• **Emplois et compétences** : fiches de poste, référentiels, prévision des besoins (GPEC).\n" +
            "• **Recrutement et intégration** : besoin, sourcing, sélection, accueil.\n" +
            "• **Rémunération** : politique salariale, paie, avantages.\n" +
            "• **Formation et carrières** : plan de formation, évaluation, mobilité, talents.\n" +
            "• **Relations sociales et QVT** : dialogue social, santé, sécurité.\n" +
            "• **Pilotage et GRH digitale** : indicateurs, audit social, protection des données.",
          visualSchema: FIG.missions,
          exercise: qcm(
            `${C1}_p2_q1`,
            "Rédiger les fiches de poste, tenir un référentiel des compétences et prévoir les besoins futurs en personnel relève de quel domaine de mission ?",
            [
              'L’administration du personnel',
              'La gestion des emplois et des compétences',
              'Les relations sociales et la QVT',
              'La rémunération',
            ],
            1,
            "Fiches de poste, référentiels et prévision des besoins (GPEC) forment la gestion des emplois et des compétences.",
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'exemple',
          stepBadge: 'Outils',
          stepTheme: 'Outils numériques',
          stepTitle: 'Associer chaque domaine à ses outils numériques',
          paragraphText:
            "Chaque domaine a ses outils numériques :\n" +
            "• **Administration** : SIRH, coffre-fort numérique, signature électronique.\n" +
            "• **Recrutement** : job boards, réseaux professionnels, logiciels de suivi des candidatures (ATS).\n" +
            "• **Rémunération** : logiciel de paie, bulletin dématérialisé.\n" +
            "• **Formation** : e-learning, MOOC, entretien annuel en ligne.\n" +
            "• **Pilotage** : people analytics, IA, tableaux de bord.",
          visualSchema: FIG.outils,
          exercise: trou(
            `${C1}_p2_q2`,
            "Le logiciel qui suit les candidatures, de leur réception jusqu’à la décision, s’appelle un ___.",
            ['ATS', 'MOOC', 'tableur', 'intranet'],
            0,
            "L’ATS (logiciel de suivi des candidatures) trie les CV et gère les étapes du recrutement.",
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'propriete',
          stepBadge: 'Comparaison',
          stepTheme: 'Administration ou GRH',
          stepTitle: 'Distinguer administration du personnel et GRH',
          paragraphText:
            "Deux visions du personnel :\n" +
            "• **Administration de la main-d’œuvre** : personnel substituable, action par réaction, main-d’œuvre variable d’ajustement, chef du personnel.\n" +
            "• **GRH** : personnel actif spécifique, action par anticipation, main-d’œuvre variable stratégique, DRH membre de la direction.",
          visualSchema: FIG.adminVsGrh,
          exercise: qcm(
            `${C1}_p2_q3`,
            "Dans une logique de gestion des ressources humaines (et non d’administration du personnel), comment la main-d’œuvre est-elle considérée ?",
            ['Comme une variable d’ajustement', 'Comme une variable stratégique', 'Comme une charge à supprimer', 'Comme un personnel interchangeable'],
            1,
            "La GRH voit le personnel comme un actif spécifique et une variable stratégique ; l’administration du personnel le voyait comme une variable d’ajustement.",
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'propriete',
          stepBadge: 'Acteurs',
          stepTheme: 'Internes et externes',
          stepTitle: 'Identifier les acteurs de la fonction RH',
          paragraphText:
            "La fonction RH ne se limite pas au service RH.\n" +
            "• **Internes** : direction générale, DRH et son équipe, managers opérationnels, salariés, représentants du personnel.\n" +
            "• **Externes** : inspection du travail, organisme de sécurité sociale, fonds de développement de la formation professionnelle, cabinets de recrutement et de conseil RH, éditeurs de SIRH, écoles et universités.",
          visualSchema: FIG.acteurs,
          exercise: vraiFaux(
            `${C1}_p2_q4`,
            "Vrai ou faux : les managers opérationnels sont des acteurs internes de la fonction RH.",
            true,
            "Les managers recrutent, évaluent et accompagnent leurs équipes au quotidien : ce sont des acteurs internes de la GRH.",
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'exemple',
          stepBadge: 'Application',
          stepTheme: 'Acteurs externes',
          stepTitle: 'Savoir à quel acteur externe s’adresser',
          paragraphText:
            "Quelques acteurs externes et leur rôle :\n" +
            "• **Inspection du travail** : contrôle l’application du droit du travail.\n" +
            "• **Organisme de sécurité sociale** : reçoit les déclarations et les cotisations sociales.\n" +
            "• **Fonds de formation professionnelle** : finance une partie des formations.\n" +
            "• **Cabinets** : recrutement, conseil ; **éditeurs** : logiciels SIRH.",
          exercise: qcm(
            `${C1}_p2_q5`,
            "Une entreprise embauche un nouveau salarié et doit le déclarer pour qu’il soit couvert (retraite, accidents du travail). Vers quel acteur externe se tourne-t-elle ?",
            ['Un éditeur de SIRH', 'L’organisme de sécurité sociale', 'Une université', 'Un cabinet de recrutement'],
            1,
            "La déclaration du salarié et les cotisations sociales se font auprès de l’organisme de sécurité sociale.",
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'piege',
          stepBadge: 'Organigramme',
          stepTheme: 'La DRH',
          stepTitle: 'Lire un organigramme de la fonction RH',
          paragraphText:
            "L’organisation de la DRH :\n" +
            "• **Création** : elle dépend de la volonté de la direction générale, chargée de la vision stratégique.\n" +
            "• **Assistant du DRH** : il n’a aucune responsabilité hiérarchique.\n" +
            "• **Services** : recrutement, paie, formation…, chacun avec un responsable.",
          visualSchema: FIG.organigramme,
          exercise: trou(
            `${C1}_p2_q6`,
            "Dans l’organigramme d’une DRH, l’assistant du DRH ne détient aucune responsabilité ___.",
            ['hiérarchique', 'administrative', 'de classement', 'de secrétariat'],
            0,
            "L’assistant aide le DRH mais ne commande personne : il n’a pas de responsabilité hiérarchique.",
          ),
        },
        relierStep(
          7,
          'les domaines de mission',
          "Chaque domaine de mission a ses outils.\nAvant de continuer, vérifie que tu sais relier chaque domaine à un outil, de tête.",
          relier(
            `${C1}_p2_relier`,
            "Missions RH : relie chaque domaine à un outil numérique.",
            [
              ['Recrutement', 'Logiciel de suivi des candidatures'],
              ['Rémunération', 'Bulletin de paie dématérialisé'],
              ['Formation', 'Plateforme d’e-learning'],
              ['Pilotage', 'Tableaux de bord et people analytics'],
            ],
            "ATS pour le recrutement, bulletin dématérialisé pour la paie, e-learning pour la formation, tableaux de bord pour le pilotage.",
          ),
        ),
      ],
    }),

    // ------------------------------------------------------------------------
    makePoint({
      id: `${C1}_p3`,
      order: 3,
      title: 'Rôles du DRH, activités, métier, emploi, poste et qualités',
      summary:
        "Connaître les quatre rôles de la fonction RH, distinguer les activités d’administration et de gestion du personnel, différencier métier, emploi et poste, et citer les qualités d’un responsable RH.",
      conceptExplanation:
        "La fonction RH tient quatre rôles en même temps, selon deux axes : le court ou le long terme, et le centrage sur les processus ou sur les personnes. À long terme et sur les processus, elle est partenaire stratégique : elle aligne la GRH sur la stratégie de l’entreprise. À long terme et sur les personnes, elle est agent du changement : elle accompagne les transformations, notamment digitales. À court terme et sur les processus, elle est expert administratif : elle gère efficacement la paie, les contrats, le SIRH. À court terme et sur les personnes, elle est champion des salariés : elle écoute les salariés et veille à leur engagement.\n\n" +
        "Ses activités se rangent en deux familles. L’administration du personnel applique les dispositions légales et conventionnelles, enregistre et suit les données individuelles, tient les documents obligatoires, entretient les relations avec l’inspection du travail, administre les rémunérations, calcule les charges sociales et les avantages sociaux. La gestion du personnel prévoit les besoins quantitatifs et qualitatifs, recrute, évalue les postes et les personnes, décide des promotions et mutations, suit les rémunérations, budgétise les coûts de personnel et cherche à les alléger.\n\n" +
        "Trois mots à ne pas confondre. Le métier est un ensemble de compétences mobilisées pour exercer un emploi ; il existe indépendamment de toute entreprise (data, cybersécurité, marketing digital). L’emploi est un ensemble de postes similaires dans différentes entreprises ou dans la même (data analyst, analyste SOC, community manager). Le poste est la place occupée par un salarié dans la structure d’une entreprise, avec un rôle précis (analyste SOC de la direction des systèmes d’information d’une banque).\n\n" +
        "Un responsable RH a besoin de quatre familles de qualités. Stratégiques : vision d’ensemble, anticipation des métiers qui apparaissent ou disparaissent, culture économique et financière. Techniques et numériques : maîtrise du droit du travail (contrat, télétravail, droit à la déconnexion), culture digitale (SIRH, e-recrutement, e-learning, IA), lecture des données (tableaux de bord : absentéisme, turnover, masse salariale), vigilance sur la protection des données personnelles. Humaines et relationnelles : écoute, communication, négociation et médiation avec les délégués et les syndicats, intelligence émotionnelle. Leadership et éthique : conduite du changement, apprentissage continu, confidentialité et équité (y compris face aux biais des algorithmes), exemplarité.",
      keyRule:
        "Quatre rôles (partenaire stratégique, agent du changement, expert administratif, champion des salariés) ; métier ⊃ emploi ⊃ poste ; quatre familles de qualités : stratégiques, techniques et numériques, humaines, leadership et éthique.",
      workedExample: {
        title: 'Reconnaître le rôle tenu par le DRH',
        statement:
          "Dans la même semaine, une DRH (1) présente au comité de direction les compétences nécessaires au plan stratégique ; (2) accompagne les équipes dans l’adoption d’un nouveau logiciel ; (3) corrige une erreur dans la paie ; (4) reçoit une salariée qui se plaint de sa charge de travail. Quel rôle tient-elle à chaque fois ?",
        methodSteps: [
          "(1) Long terme, processus : partenaire stratégique.",
          "(2) Long terme, personnes : agent du changement.",
          "(3) Court terme, processus : expert administratif.",
          "(4) Court terme, personnes : champion des salariés.",
        ],
        conclusion:
          "Les quatre rôles se tiennent en même temps ; il suffit de croiser l’horizon (court ou long terme) et le centre d’attention (processus ou personnes).",
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Rôles',
          stepTheme: 'Quatre rôles',
          stepTitle: 'Connaître les quatre rôles de la fonction RH',
          paragraphText:
            "Deux axes croisés donnent quatre rôles :\n" +
            "• **Partenaire stratégique** (long terme, processus) : aligner la GRH sur la stratégie.\n" +
            "• **Agent du changement** (long terme, personnes) : accompagner les transformations, notamment digitales.\n" +
            "• **Expert administratif** (court terme, processus) : paie, contrats, SIRH.\n" +
            "• **Champion des salariés** (court terme, personnes) : écoute, engagement.",
          visualSchema: FIG.roles,
          exercise: qcm(
            `${C1}_p3_q1`,
            "Une DRH organise des ateliers pour aider les salariés à adopter un nouveau logiciel de gestion et lever leurs résistances. Quel rôle tient-elle ?",
            ['Expert administratif', 'Champion des salariés', 'Agent du changement', 'Partenaire stratégique'],
            2,
            "Accompagner une transformation (ici digitale) auprès des personnes, sur la durée, c’est le rôle d’agent du changement.",
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Les deux axes',
          stepTitle: 'Placer chaque rôle sur les deux axes',
          paragraphText:
            "Pour trouver un rôle, pose deux questions :\n" +
            "• **Horizon** : court terme (quotidien) ou long terme (stratégie) ?\n" +
            "• **Centre** : les processus (règles, outils) ou les personnes ?\n" +
            "L’expert administratif est au court terme et aux processus ; le champion des salariés au court terme et aux personnes.",
          exercise: vraiFaux(
            `${C1}_p3_q2`,
            "Vrai ou faux : le rôle d’expert administratif est centré sur les personnes et le long terme.",
            false,
            "L’expert administratif est centré sur les processus (paie, contrats, SIRH) et le court terme.",
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'propriete',
          stepBadge: 'Activités',
          stepTheme: 'Deux familles',
          stepTitle: 'Distinguer administration et gestion du personnel',
          paragraphText:
            "Deux familles d’activités :\n" +
            "• **Administration du personnel** : appliquer les dispositions légales, tenir les documents obligatoires, relations avec l’inspection du travail, administrer les rémunérations, calculer les charges sociales.\n" +
            "• **Gestion du personnel** : prévoir les besoins quantitatifs et qualitatifs, recruter, évaluer postes et personnes, promotions et mutations, budgétiser et alléger les coûts de personnel.",
          visualSchema: FIG.activites,
          exercise: qcm(
            `${C1}_p3_q3`,
            "Laquelle de ces activités relève de la gestion du personnel (et non de l’administration du personnel) ?",
            [
              'Tenir les registres imposés par la réglementation',
              'Calculer les charges sociales du mois',
              'Prévoir les besoins quantitatifs et qualitatifs en personnel',
              'Enregistrer l’adresse d’un nouveau salarié',
            ],
            2,
            "Prévoir les besoins est une activité de gestion ; tenir les registres, calculer les charges et enregistrer les données sont des activités d’administration.",
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'definition',
          stepBadge: 'Terminologie',
          stepTheme: 'Métier, emploi, poste',
          stepTitle: 'Différencier métier, emploi et poste',
          paragraphText:
            "Trois niveaux, du plus large au plus précis :\n" +
            "• **Métier** : ensemble de compétences pour exercer un emploi ; il existe sans l’entreprise (ex. cybersécurité).\n" +
            "• **Emploi** : ensemble de postes similaires, dans une ou plusieurs entreprises (ex. analyste SOC).\n" +
            "• **Poste** : place précise d’un salarié dans une structure (ex. analyste SOC de la DSI d’une banque).",
          visualSchema: FIG.metierEmploiPoste,
          exercise: trou(
            `${C1}_p3_q4`,
            "« Community manager chargé des pages d’une compagnie d’assurance, au sein de sa direction marketing » désigne un ___.",
            ['poste', 'métier', 'secteur', 'diplôme'],
            0,
            "La place précise d’un salarié, avec son rôle dans une structure donnée, est un poste.",
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'exemple',
          stepBadge: 'Application',
          stepTheme: 'Exemples',
          stepTitle: 'Classer des exemples de métiers et d’emplois',
          paragraphText:
            "Exemples de la terminologie :\n" +
            "• **Métiers** : data, développement logiciel, cybersécurité, marketing digital, commerce électronique, RH digitales.\n" +
            "• **Emplois** : data analyst, développeur web et mobile, community manager, responsable e-commerce, chargé de SIRH.\n" +
            "• **Postes** : chaque emploi, une fois placé dans une entreprise et une direction précises.",
          exercise: qcm(
            `${C1}_p3_q5`,
            "Le « commerce électronique », pris en général et indépendamment de toute entreprise, est :",
            ['Un poste', 'Un emploi', 'Un métier', 'Un service'],
            2,
            "Le métier existe indépendamment de toute entreprise ; responsable e-commerce serait un emploi, et ce même emploi dans une entreprise précise, un poste.",
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'propriete',
          stepBadge: 'Qualités',
          stepTheme: 'Quatre familles',
          stepTitle: 'Citer les qualités d’un responsable RH',
          paragraphText:
            "Quatre familles de qualités :\n" +
            "• **Stratégiques** : vision d’ensemble, anticipation (cœur de la GPEC), culture économique.\n" +
            "• **Techniques et numériques** : droit du travail, culture digitale, lecture des données, vigilance sur les données personnelles.\n" +
            "• **Humaines** : écoute, communication, négociation, intelligence émotionnelle.\n" +
            "• **Leadership et éthique** : conduite du changement, apprentissage continu, confidentialité, exemplarité.",
          visualSchema: FIG.qualites,
          exercise: qcm(
            `${C1}_p3_q6`,
            "Un responsable RH construit un tableau de bord (absentéisme, turnover, masse salariale) pour fonder ses décisions sur des faits. Quelle famille de qualités mobilise-t-il ?",
            ['Les qualités humaines et relationnelles', 'Les qualités techniques et numériques', 'Les qualités de leadership', 'Aucune, c’est le travail du comptable'],
            1,
            "La lecture des données (tableaux de bord RH) fait partie des qualités techniques et numériques.",
          ),
        },
        relierStep(
          7,
          'les rôles du DRH',
          "Chaque rôle combine un horizon et un centre d’attention.\nAvant de continuer, vérifie que tu sais relier chaque rôle à son action type, de tête.",
          relier(
            `${C1}_p3_relier`,
            "Rôles de la fonction RH : relie chaque rôle à son action type.",
            [
              ['Partenaire stratégique', 'Aligner la GRH sur la stratégie'],
              ['Agent du changement', 'Accompagner la transformation digitale'],
              ['Expert administratif', 'Gérer la paie et les contrats'],
              ['Champion des salariés', 'Écouter et engager les salariés'],
            ],
            "Long terme : partenaire stratégique (processus) et agent du changement (personnes) ; court terme : expert administratif (processus) et champion des salariés (personnes).",
          ),
        ),
      ],
    }),
  ],
};

// ==========================================================================
// CHAPITRE 2 : LE RECRUTEMENT ET L’INTÉGRATION DU PERSONNEL
// ==========================================================================
export const MANAGEMENT_GRH_CH2: CurriculumChapter = {
  id: C2,
  subjectId: 'lmd_management_grh',
  gradeLevel: 'lmd_entd_l2',
  order: 2,
  title: 'Chapitre 2 — Le recrutement et l’intégration du personnel',
  summary:
    "Définir le recrutement, ses objectifs, ses enjeux, ses motifs et ses types, puis suivre le processus complet : définir le besoin, rechercher les candidats, les sélectionner, décider, accueillir et intégrer, et calculer le coût d’un recrutement.",
  contentVersion: 2,
  source: 'ENTD L2 — Management et gestion des ressources humaines, chapitre 2',
  points: [
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C2}_p1`,
      order: 1,
      title: 'Le recrutement : objectifs, enjeux, motifs et types',
      summary:
        "Définir le recrutement, citer ses objectifs et ses cinq enjeux, classer les motifs de recrutement et comparer recrutement interne et externe.",
      conceptExplanation:
        "Le recrutement est l’acte ou le processus qui consiste à approvisionner une entreprise en potentiel humain pour pourvoir des postes vacants ou nouvellement créés. Longtemps rudimentaires, les méthodes se sont affinées avec l’évolution économique, technologique et sociale.\n\n" +
        "Ses objectifs : rajeunir le personnel, renforcer le niveau de compétences, gérer le personnel en quantité et en qualité, améliorer la qualité du service, les résultats et les performances individuelles et collectives, attirer des candidats et augmenter la banque de candidats.\n\n" +
        "Cinq enjeux. Économique : un recrutement mobilise temps et argent (annonces, cabinet, entretiens) ; un mauvais recrutement entraîne un départ, un nouveau recrutement et une perte de productivité. Stratégique : les compétences recrutées aujourd’hui conditionnent la capacité à innover demain. Organisationnel : le nouveau salarié doit s’insérer dans une équipe, une culture et des méthodes. Juridique : le Code du travail encadre le recrutement (non-discrimination, contrat, formalités d’embauche). Image : la manière de traiter les candidats, même non retenus, construit la marque employeur.\n\n" +
        "Les motifs se classent en deux catégories. La vacance de poste, définitive ou provisoire : départs (décès, licenciement, retraite, démission, départ négocié), mouvements internes (promotion, mutation, rétrogradation), absences particulières (formation longue, maladie longue, congé de maternité, mise à disponibilité, détachement). Selon le cas, on recrute de façon temporaire, à temps partiel ou définitive. L’apparition de nouveaux besoins : nouvelles structures (restructuration ou développement), nouveaux objectifs, hausse du volume de travail.\n\n" +
        "Deux types de recrutement. Le recrutement interne fait appel à des salariés déjà en poste : il motive, coûte moins cher et rentabilise l’investissement fait dans la personne, mais il freine la créativité et peut susciter la jalousie envers les promus. Le recrutement externe fait entrer des personnes extérieures : il apporte des idées et des méthodes nouvelles et diversifie les compétences, mais il coûte plus cher, peut décourager les salariés en poste, favoriser des clans ou des départs, et dégrader le climat social. Faire l’inventaire des deux permet de justifier objectivement son choix.",
      keyRule:
        "Recruter, c’est approvisionner l’entreprise en potentiel humain ; on recrute pour une vacance de poste (définitive ou provisoire) ou pour un besoin nouveau, en interne (motivant, moins cher) ou en externe (idées nouvelles, plus cher).",
      workedExample: {
        title: 'Identifier le motif et choisir le type de recrutement',
        statement:
          "Une entreprise de logistique fait face à deux situations : (1) sa responsable comptable part en congé de maternité pour plusieurs mois ; (2) elle ouvre un entrepôt dans une nouvelle ville et cherche un chef d’entrepôt capable d’introduire des méthodes modernes de gestion des stocks. Quel est le motif de chaque recrutement, et quel type de recrutement privilégier dans le second cas ?",
        methodSteps: [
          "(1) Congé de maternité : vacance de poste provisoire ; on recrute de façon temporaire pour assurer la continuité.",
          "(2) Ouverture d’un entrepôt : apparition d’un nouveau besoin (développement de l’entreprise).",
          "Pour des méthodes nouvelles, le recrutement externe est plus adapté : il apporte des idées et des pratiques nouvelles.",
        ],
        conclusion:
          "Le motif détermine la durée du recrutement ; les avantages et inconvénients de chaque type orientent le choix entre interne et externe.",
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Le recrutement',
          stepTitle: 'Définir le recrutement et ses objectifs',
          paragraphText:
            "Le **recrutement** est l’acte ou le processus qui consiste à approvisionner une entreprise en potentiel humain pour pourvoir des postes vacants ou nouvellement créés.\n" +
            "• **Objectifs** : rajeunir le personnel, renforcer les compétences, améliorer le service et les résultats, attirer des candidats et augmenter la banque de candidats.",
          visualSchema: FIG.objectifsRecrut,
          exercise: qcm(
            `${C2}_p1_q1`,
            "Parmi ces propositions, laquelle est un objectif du recrutement ?",
            [
              'Réduire le nombre de candidats disponibles',
              'Renforcer le niveau de compétences de l’entreprise',
              'Supprimer les entretiens d’évaluation',
              'Diminuer la qualité du service pour baisser les coûts',
            ],
            1,
            "Le recrutement vise notamment à renforcer le niveau de compétences et à augmenter la banque de candidats.",
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'propriete',
          stepBadge: 'Enjeux',
          stepTheme: 'Cinq enjeux',
          stepTitle: 'Connaître les enjeux du recrutement',
          paragraphText:
            "Cinq enjeux :\n" +
            "• **Économique** : temps et argent ; un mauvais recrutement coûte un départ, un nouveau recrutement et de la productivité.\n" +
            "• **Stratégique** : capacité à innover demain.\n" +
            "• **Organisationnel** : insertion dans l’équipe, la culture, les méthodes.\n" +
            "• **Juridique** : non-discrimination, contrat, formalités.\n" +
            "• **Image** : la marque employeur.",
          visualSchema: FIG.enjeux,
          exercise: qcm(
            `${C2}_p1_q2`,
            "Une entreprise ne répond jamais aux candidats qu’elle n’a pas retenus, et ceux-ci se plaignent sur les réseaux sociaux. Quel enjeu du recrutement est touché ?",
            ['L’enjeu d’image (marque employeur)', 'L’enjeu stratégique', 'L’enjeu fiscal', 'L’enjeu organisationnel'],
            0,
            "La manière de traiter tous les candidats, même non retenus, construit la réputation de l’employeur : c’est l’enjeu d’image.",
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'propriete',
          stepBadge: 'Motifs',
          stepTheme: 'Deux catégories',
          stepTitle: 'Classer les motifs de recrutement',
          paragraphText:
            "Deux catégories de motifs :\n" +
            "• **Vacance de poste** (définitive ou provisoire) : départs (démission, retraite, licenciement, décès), mouvements internes (promotion, mutation), absences longues (maternité, maladie, formation).\n" +
            "• **Nouveaux besoins** : nouvelle structure, nouveaux objectifs, hausse du volume de travail.",
          visualSchema: FIG.motifs,
          exercise: trou(
            `${C2}_p1_q3`,
            "Le congé de maladie de longue durée d’un technicien crée une vacance de poste ___.",
            ['provisoire', 'définitive', 'collective', 'externe'],
            0,
            "Le technicien reviendra : la vacance est provisoire, d’où un recrutement temporaire.",
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'exemple',
          stepBadge: 'Application',
          stepTheme: 'Nouveaux besoins',
          stepTitle: 'Reconnaître un recrutement pour besoin nouveau',
          paragraphText:
            "Un besoin nouveau n’a pas de titulaire à remplacer.\n" +
            "• **Exemples** : une nouvelle agence, un nouveau service, un nouvel objectif commercial, une forte hausse des commandes.\n" +
            "• **Contre-exemple** : remplacer une salariée qui démissionne est une vacance de poste.",
          exercise: qcm(
            `${C2}_p1_q4`,
            "Une banque ouvre une nouvelle agence et doit recruter 6 conseillers clientèle. Quel est le motif de ce recrutement ?",
            ['Une vacance de poste définitive', 'Une vacance de poste provisoire', 'L’apparition de nouveaux besoins', 'Une rétrogradation'],
            2,
            "La création d’une nouvelle structure (développement de l’entreprise) fait apparaître des besoins nouveaux.",
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'propriete',
          stepBadge: 'Types',
          stepTheme: 'Interne ou externe',
          stepTitle: 'Comparer recrutement interne et externe',
          paragraphText:
            "Deux types de recrutement :\n" +
            "• **Interne** (salariés déjà en poste) : motive, coûte moins, rentabilise l’investissement ; mais freine la créativité et suscite la jalousie.\n" +
            "• **Externe** (personnes extérieures) : idées et méthodes nouvelles, diversité des compétences ; mais coûte plus, peut décourager les salariés, favoriser des clans et dégrader le climat social.",
          visualSchema: FIG.interneExterne,
          exercise: vraiFaux(
            `${C2}_p1_q5`,
            "Vrai ou faux : le recrutement externe apporte des idées nouvelles, mais il augmente les dépenses de recrutement et les charges salariales.",
            true,
            "C’est exactement le compromis du recrutement externe : sang neuf contre coût plus élevé.",
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Le revers de l’interne',
          stepTitle: 'Ne pas croire le recrutement interne sans risque',
          paragraphText:
            "Moins cher et motivant, le recrutement interne a aussi un revers.\n" +
            "• **Créativité** : il peut entretenir l’absence d’innovation.\n" +
            "• **Climat** : il peut nourrir la jalousie envers les personnes promues.",
          exercise: qcm(
            `${C2}_p1_q6`,
            "Quel est un inconvénient du recrutement interne ?",
            [
              'Il coûte toujours plus cher que le recrutement externe',
              'Il peut freiner la créativité et l’innovation',
              'Il démotive systématiquement les salariés',
              'Il est interdit par le Code du travail',
            ],
            1,
            "Le recrutement interne est moins coûteux et motivant, mais il favorise l’absence de créativité et la jalousie envers les promus.",
          ),
        },
        relierStep(
          7,
          'les motifs et les types',
          "Motifs et types de recrutement se combinent.\nAvant de continuer, vérifie que tu sais relier chaque situation à sa notion, de tête.",
          relier(
            `${C2}_p1_relier`,
            "Recrutement : relie chaque situation à sa notion.",
            [
              ['Départ à la retraite', 'Vacance de poste définitive'],
              ['Congé de maternité', 'Vacance de poste provisoire'],
              ['Ouverture d’un nouveau site', 'Nouveau besoin'],
              ['Promotion d’un salarié en poste', 'Recrutement interne'],
            ],
            "La retraite libère définitivement un poste, la maternité provisoirement ; un nouveau site crée un besoin ; promouvoir un salarié est un recrutement interne.",
          ),
        ),
      ],
    }),

    // ------------------------------------------------------------------------
    makePoint({
      id: `${C2}_p2`,
      order: 2,
      title: 'Le processus de recrutement : définir le besoin',
      summary:
        "Connaître les quatre étapes du processus de recrutement, puis détailler la première : demande, décision de recruter, définition du poste et définition du profil.",
      conceptExplanation:
        "Le processus de recrutement compte quatre étapes et treize opérations, que l’entreprise ne suit pas forcément toutes. Étape 1, définition du besoin : demande de recrutement, décision de recruter, définition du poste, définition du profil. Étape 2, recherche des candidats : prospection interne, recherche externe. Étape 3, sélection : premier tri des candidatures, questionnaire, entretiens, tests d’évaluation. Étape 4, concrétisation : décision, négociation des conditions et signature du contrat, intégration et confirmation.\n\n" +
        "La demande de recrutement naît d’un départ, d’une mutation ou d’une création de poste. Le responsable hiérarchique la formule et la transmet au service RH, qui en fait un examen critique. Pour décider, le service RH vérifie l’opportunité de la demande et s’assure que les autres solutions (mobilité, réorganisation…) ont été étudiées avant d’augmenter les effectifs. Si l’on décide de recruter, on analyse en profondeur les exigences du poste.\n\n" +
        "Il ne peut y avoir de recrutement sans définition du poste. L’analyse du poste fait connaître ses objectifs, les outils et machines utilisés et les conditions de travail. La description doit être proche de la réalité, complète et objective : de sa qualité dépend le succès du recrutement. Elle précise le niveau de formation, l’expérience, les caractéristiques sociales et les qualités de personnalité requises, la fourchette de rémunération, et sert à présenter le poste aux candidats et à fixer le contrat avec un éventuel cabinet de recrutement.\n\n" +
        "La définition du profil passe par la fiche de fonction, qui a trois rubriques : la mission confiée (buts, finalités, niveau hiérarchique), les compétences nécessaires (transverses, communes aux emplois de ce niveau, et spécifiques au poste), et le profil du candidat, exprimé en savoir agir (ce qu’il doit savoir et savoir faire), vouloir agir (la motivation attendue) et pouvoir agir (le type de personnalité attendu).\n\n" +
        "Chaque opération a ses outils, classiques ou numériques : formulaire de demande ou formulaire en ligne dans le SIRH ; tableau des effectifs et budget de la masse salariale ou tableau de bord RH ; fiche de poste ou modèles de fiches dans le SIRH ; référentiel de compétences ou cartographie des compétences.",
      keyRule:
        "Quatre étapes : définir le besoin, rechercher, sélectionner, concrétiser ; on ne recrute qu’après avoir vérifié l’opportunité de la demande, puis défini le poste (réaliste et complet) et le profil (savoir, vouloir, pouvoir agir).",
      workedExample: {
        title: 'Traiter une demande de recrutement',
        statement:
          "Le chef du service client demande un agent supplémentaire parce que les appels augmentent. Le service RH constate qu’un agent du service courrier, peu chargé, a déjà travaillé au service client. Que doit faire le service RH avant de lancer un recrutement externe ?",
        methodSteps: [
          "Examiner la demande de façon critique : la hausse des appels est-elle durable ?",
          "Étudier les solutions alternatives : ici, une mutation interne de l’agent du service courrier est possible.",
          "Ne décider de recruter qu’ensuite, puis analyser le poste et définir le profil.",
        ],
        conclusion:
          "La décision de recruter n’est pas automatique : le service RH vérifie d’abord l’opportunité de la demande et les autres solutions.",
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Processus',
          stepTheme: 'Quatre étapes',
          stepTitle: 'Connaître les étapes du processus de recrutement',
          paragraphText:
            "Quatre étapes, treize opérations :\n" +
            "• **1. Définir le besoin** : demande, décision, poste, profil.\n" +
            "• **2. Rechercher les candidats** : prospection interne, recherche externe.\n" +
            "• **3. Sélectionner** : tri, questionnaire, entretiens, tests.\n" +
            "• **4. Concrétiser** : décision, contrat, intégration et confirmation.",
          visualSchema: FIG.processus4,
          exercise: qcm(
            `${C2}_p2_q1`,
            "À quelle étape du processus de recrutement appartiennent les entretiens et les tests d’évaluation ?",
            ['Définition du besoin', 'Recherche des candidats', 'Sélection des candidats', 'Concrétisation'],
            2,
            "Tri des candidatures, questionnaire, entretiens et tests forment l’étape de sélection.",
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'propriete',
          stepBadge: 'Décision',
          stepTheme: 'Demande et décision',
          stepTitle: 'Passer de la demande à la décision de recruter',
          paragraphText:
            "Deux opérations distinctes :\n" +
            "• **Demande** : le responsable hiérarchique la formule et la transmet au service RH, qui l’examine de façon critique.\n" +
            "• **Décision** : le service RH vérifie l’opportunité et s’assure que les autres solutions ont été étudiées avant d’augmenter les effectifs.",
          visualSchema: FIG.decision,
          exercise: vraiFaux(
            `${C2}_p2_q2`,
            "Vrai ou faux : dès qu’un manager transmet une demande de recrutement, le service RH doit publier une annonce.",
            false,
            "La demande fait l’objet d’un examen critique : le service RH vérifie son opportunité et les solutions alternatives avant de décider.",
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'propriete',
          stepBadge: 'Poste',
          stepTheme: 'Définir le poste',
          stepTitle: 'Définir le poste à pourvoir',
          paragraphText:
            "Pas de recrutement sans définition du poste.\n" +
            "• **Analyse du poste** : objectifs, outils et machines, conditions de travail.\n" +
            "• **Description** : proche de la réalité, complète, objective ; elle fixe formation, expérience, qualités de personnalité et fourchette de rémunération.\n" +
            "• **Usage** : présenter le poste, fixer le contrat avec un cabinet, préparer l’intégration.",
          visualSchema: FIG.fichePoste,
          exercise: trou(
            `${C2}_p2_q3`,
            "Le succès ou l’échec d’un recrutement dépend de la qualité de la description du ___.",
            ['poste', 'bureau', 'salaire', 'logo'],
            0,
            "Une description du poste complète et réaliste permet d’attirer et de choisir le bon candidat.",
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'definition',
          stepBadge: 'Profil',
          stepTheme: 'Fiche de fonction',
          stepTitle: 'Connaître les rubriques de la fiche de fonction',
          paragraphText:
            "La fiche de fonction a trois rubriques :\n" +
            "• **Mission confiée** : buts, finalités, niveau hiérarchique.\n" +
            "• **Compétences nécessaires** : transverses (communes aux emplois de ce niveau) et spécifiques au poste.\n" +
            "• **Profil du candidat** : savoir agir, vouloir agir, pouvoir agir.",
          visualSchema: FIG.ficheFonction,
          exercise: qcm(
            `${C2}_p2_q4`,
            "Dans une fiche de fonction, la rubrique qui distingue les compétences transverses et les compétences propres au poste s’appelle :",
            ['La mission confiée', 'Les compétences nécessaires', 'Le profil du candidat', 'La fourchette de rémunération'],
            1,
            "La rubrique « compétences nécessaires » sépare les compétences transverses et les compétences spécifiques au poste.",
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'propriete',
          stepBadge: 'Profil',
          stepTheme: 'Savoir, vouloir, pouvoir',
          stepTitle: 'Décrire le profil en trois dimensions',
          paragraphText:
            "Le profil du candidat se décrit en trois dimensions :\n" +
            "• **Savoir agir** : ce qu’il doit savoir et savoir faire.\n" +
            "• **Vouloir agir** : la motivation attendue.\n" +
            "• **Pouvoir agir** : le type de personnalité attendu.",
          visualSchema: FIG.agir,
          exercise: qcm(
            `${C2}_p2_q5`,
            "Le recruteur précise qu’il attend un candidat très motivé par la relation client et l’évolution vers le management. Quelle dimension du profil décrit-il ?",
            ['Le savoir agir', 'Le vouloir agir', 'Le pouvoir agir', 'La mission confiée'],
            1,
            "Les éléments de motivation attendus relèvent du vouloir agir.",
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'exemple',
          stepBadge: 'Outils',
          stepTheme: 'Classique ou numérique',
          stepTitle: 'Associer chaque opération à ses outils',
          paragraphText:
            "Les outils de la définition du besoin :\n" +
            "• **Demande** : formulaire, ou formulaire en ligne dans le SIRH avec circuit de validation.\n" +
            "• **Décision** : tableau des effectifs et budget de la masse salariale, ou tableau de bord RH.\n" +
            "• **Poste** : fiche de poste, ou modèles de fiches dans le SIRH.\n" +
            "• **Profil** : référentiel de compétences, ou cartographie des compétences.",
          visualSchema: FIG.outilsBesoin,
          exercise: trou(
            `${C2}_p2_q6`,
            "Le tableau des effectifs et le budget de la masse salariale servent surtout à prendre la ___ de recruter.",
            ['décision', 'photo', 'parole', 'route'],
            0,
            "Avant d’augmenter les effectifs, on vérifie l’effectif et le budget : ces outils servent à la décision de recruter.",
          ),
        },
        relierStep(
          7,
          'la définition du besoin',
          "La définition du besoin enchaîne quatre opérations.\nAvant de continuer, vérifie que tu sais relier chaque notion à son contenu, de tête.",
          relier(
            `${C2}_p2_relier`,
            "Définir le besoin : relie chaque notion à son contenu.",
            [
              ['Demande de recrutement', 'Formulée par le responsable hiérarchique'],
              ['Décision de recruter', 'Vérifier l’opportunité et les alternatives'],
              ['Savoir agir', 'Ce que le candidat sait et sait faire'],
              ['Pouvoir agir', 'Le type de personnalité attendu'],
            ],
            "Le manager demande, le service RH décide ; le profil se décrit en savoir, vouloir et pouvoir agir.",
          ),
        ),
      ],
    }),

    // ------------------------------------------------------------------------
    makePoint({
      id: `${C2}_p3`,
      order: 3,
      title: 'Rechercher les candidats en interne et en externe',
      summary:
        "Connaître les canaux de la prospection interne et leurs limites, puis les moyens de la recherche externe : candidatures spontanées, annonce, recrutement en ligne, réseaux sociaux, approche directe, stages, cooptation.",
      conceptExplanation:
        "Une fois le poste défini, l’entreprise informe les candidats potentiels qu’elle recrute. Les procédés dépendent de la taille de l’entreprise et du poste, et la recherche se fait sur le marché interne puis externe.\n\n" +
        "La prospection interne passe en premier : le recrutement externe n’intervient qu’à défaut de possibilité interne. Le candidat interne passe cependant les mêmes tests que le candidat externe. Trois canaux : la mutation (chances égales, connaissances diversifiées, mais coût de l’entraînement), la promotion ou avancement (rémunération plus élevée, motivation, responsabilités accrues, mais incertitude du choix, conflits, tensions, pas de sang nouveau) et la rétrogradation (sécurité de l’emploi, règlement de conflits, mais perte de motivation, rumeurs, conflits). Ce sont surtout les postes de cadres et d’agents de maîtrise qui sont proposés en interne. La promotion interne réduit le temps de formation et d’intégration, économise le coût d’un recrutement externe, stimule les salariés et réduit le risque d’erreur ; mais elle juge parfois plus les résultats passés que l’aptitude au nouveau poste, suscite des rivalités et prive l’entreprise d’un regard neuf.\n\n" +
        "La recherche externe répond au besoin de « sang nouveau », de rajeunir la pyramide des âges, ou à l’impossibilité de trouver le profil en interne. Les candidatures spontanées, en nombre croissant, mesurent l’image de l’entreprise ; elle les encourage par sa présence dans les écoles et les forums, et les reçoit souvent par son site web avec des CV préformatés. L’annonce de recrutement (presse, associations, internet) doit décrire l’entreprise, le poste, le profil et les avantages ; elle vise quatre objectifs : être vue, être lue, être comprise et être incitative. Elle ne peut pas exiger un sexe, une situation de famille, une ethnie, une nationalité, une race ou une religion déterminée. S’y ajoutent le recrutement en ligne (site carrière), les réseaux sociaux (réseaux professionnels et généralistes), l’approche directe des « chasseurs de têtes » qui contactent des personnes n’ayant pas l’intention de changer de poste, les stages (tremplin pour les jeunes diplômés), la cooptation (les salariés proposent des personnes qu’ils connaissent), la transformation de CDD ou d’intérim en CDI, les agences de placement privées et les relations personnelles.\n\n" +
        "Côté candidat, les deux outils principaux sont le curriculum vitae, qui fournit les renseignements utiles à l’employeur, et la lettre de motivation, qui explique pourquoi le candidat convient au poste ; elle s’adapte à la situation : réponse à une annonce ou candidature spontanée.",
      keyRule:
        "L’interne passe d’abord (mutation, promotion, rétrogradation), avec les mêmes tests que l’externe ; une annonce décrit entreprise, poste, profil et avantages pour être vue, lue, comprise et incitative, sans critère discriminatoire.",
      workedExample: {
        title: 'Corriger une annonce de recrutement',
        statement:
          "Une entreprise publie : « Recherche comptable, homme, marié, de religion chrétienne, 5 ans d’expérience, maîtrise d’un logiciel comptable. » Que faut-il corriger, et que manque-t-il à l’annonce ?",
        methodSteps: [
          "Supprimer les mentions interdites : le sexe, la situation de famille et la religion.",
          "Garder les critères liés au poste : l’expérience et la maîtrise du logiciel.",
          "Ajouter ce qui manque : la description de l’entreprise, du poste et des avantages (rémunération, formation).",
        ],
        conclusion:
          "Une bonne annonce décrit l’entreprise, le poste, le profil et les avantages, sans aucun critère discriminatoire.",
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'propriete',
          stepBadge: 'Interne',
          stepTheme: 'Prospection interne',
          stepTitle: 'Connaître les canaux de la prospection interne',
          paragraphText:
            "La prospection interne passe avant la recherche externe.\n" +
            "• **Mutation** : connaissances diversifiées ; coût de l’entraînement.\n" +
            "• **Promotion** : motivation, responsabilités ; tensions, pas de sang nouveau.\n" +
            "• **Rétrogradation** : sécurité de l’emploi ; perte de motivation, rumeurs.\n" +
            "• **Règle** : le candidat interne passe les mêmes tests que l’externe.",
          visualSchema: FIG.canauxInternes,
          exercise: vraiFaux(
            `${C2}_p3_q1`,
            "Vrai ou faux : un candidat interne est dispensé des tests que passent les candidats externes.",
            false,
            "Le candidat interne passe les mêmes tests que le candidat externe.",
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Promotion interne',
          stepTitle: 'Peser avantages et limites de la promotion interne',
          paragraphText:
            "La promotion interne n’est pas toujours le bon choix.\n" +
            "• **Avantages** : formation et intégration plus courtes, coût externe économisé, salariés stimulés, risque d’erreur réduit.\n" +
            "• **Limites** : elle juge parfois plus les résultats passés que l’aptitude au nouveau poste ; elle suscite des rivalités et prive d’un regard neuf.",
          visualSchema: FIG.promotion,
          exercise: qcm(
            `${C2}_p3_q2`,
            "On promeut chef d’équipe le meilleur vendeur, sans vérifier ses aptitudes à encadrer. Quelle limite de la promotion interne illustre ce cas ?",
            [
              'Elle coûte plus cher qu’un recrutement externe',
              'Elle tient compte des résultats passés plus que des aptitudes au nouveau poste',
              'Elle allonge le temps d’intégration',
              'Elle est réservée aux ouvriers',
            ],
            1,
            "Être un excellent vendeur ne garantit pas de savoir encadrer : la promotion juge parfois le passé plus que l’aptitude au nouveau poste.",
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'definition',
          stepBadge: 'Externe',
          stepTheme: 'Recherche externe',
          stepTitle: 'Savoir pourquoi chercher à l’extérieur',
          paragraphText:
            "On cherche à l’extérieur pour :\n" +
            "• **Sang nouveau** : enrichir le capital humain, rajeunir la pyramide des âges.\n" +
            "• **Profil introuvable** en interne.\n" +
            "• **Candidatures spontanées** : de plus en plus nombreuses, elles mesurent l’image de l’entreprise (écoles, forums, site web).",
          exercise: trou(
            `${C2}_p3_q3`,
            "Recruter à l’extérieur permet notamment de rajeunir la pyramide des ___.",
            ['âges', 'salaires', 'ventes', 'bureaux'],
            0,
            "Le recrutement externe apporte du sang nouveau et permet de rajeunir la pyramide des âges.",
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'propriete',
          stepBadge: 'Annonce',
          stepTheme: 'L’annonce',
          stepTitle: 'Rédiger une annonce de recrutement',
          paragraphText:
            "Une annonce efficace :\n" +
            "• **Contenu** : l’entreprise, le poste, le profil recherché, les avantages (rémunération, formation).\n" +
            "• **Objectifs** : être vue, être lue, être comprise, être incitative.\n" +
            "• **Interdits** : sexe, situation de famille, ethnie, nationalité, race ou religion déterminée.",
          visualSchema: FIG.annonce,
          exercise: vraiFaux(
            `${C2}_p3_q4`,
            "Vrai ou faux : une annonce de recrutement peut préciser « célibataire de préférence ».",
            false,
            "La situation de famille fait partie des mentions interdites dans une annonce, comme le sexe, l’ethnie ou la religion.",
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'exemple',
          stepBadge: 'Canaux',
          stepTheme: 'Canaux externes',
          stepTitle: 'Reconnaître les canaux de recherche externe',
          paragraphText:
            "Les canaux externes :\n" +
            "• **Recrutement en ligne** : site carrière de l’entreprise.\n" +
            "• **Réseaux sociaux** : professionnels et généralistes.\n" +
            "• **Approche directe** : un « chasseur de têtes » contacte une personne qui ne cherche pas à changer de poste.\n" +
            "• **Autres** : stages, cooptation, CDD ou intérim transformé en CDI, agences de placement, relations.",
          visualSchema: FIG.canauxExternes,
          exercise: qcm(
            `${C2}_p3_q5`,
            "Un cabinet identifie une directrice financière très compétente, en poste dans une autre entreprise et qui ne cherche pas d’emploi, et lui fait directement une proposition. De quel canal s’agit-il ?",
            ['La cooptation', 'La candidature spontanée', 'L’approche directe', 'L’annonce de presse'],
            2,
            "Contacter directement des personnes qui n’ont pas manifesté l’intention de changer de poste, c’est l’approche directe des chasseurs de têtes.",
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Cooptation',
          stepTitle: 'Ne pas confondre cooptation et approche directe',
          paragraphText:
            "Deux canaux proches :\n" +
            "• **Cooptation** : ce sont les salariés qui proposent des personnes qu’ils connaissent.\n" +
            "• **Approche directe** : c’est un chasseur de têtes qui contacte une personne ciblée.\n" +
            "Côté candidat : le **CV** renseigne l’employeur ; la **lettre de motivation** explique pourquoi on convient (réponse à une annonce ou lettre spontanée).",
          exercise: trou(
            `${C2}_p3_q6`,
            "Quand les salariés proposent la candidature de personnes qu’ils connaissent et qui répondent aux critères, on parle de ___.",
            ['cooptation', 'mutation', 'rétrogradation', 'approche directe'],
            0,
            "La cooptation s’appuie sur le réseau des salariés de l’entreprise.",
          ),
        },
        relierStep(
          7,
          'les canaux de recrutement',
          "Chaque canal a son principe.\nAvant de continuer, vérifie que tu sais relier chaque canal à son principe, de tête.",
          relier(
            `${C2}_p3_relier`,
            "Recherche de candidats : relie chaque canal à son principe.",
            [
              ['Mutation', 'Changer de poste dans l’entreprise'],
              ['Cooptation', 'Les salariés recommandent un proche'],
              ['Approche directe', 'Un chasseur de têtes contacte'],
              ['Candidature spontanée', 'Le candidat écrit sans annonce'],
            ],
            "Mutation (interne), cooptation (réseau des salariés), approche directe (chasseur de têtes), candidature spontanée (initiative du candidat).",
          ),
        ),
      ],
    }),

    // ------------------------------------------------------------------------
    makePoint({
      id: `${C2}_p4`,
      order: 4,
      title: 'Sélectionner, décider, accueillir et intégrer',
      summary:
        "Connaître le tri des candidatures, les buts et formes de l’entretien de recrutement, les autres techniques de sélection et leurs critiques, puis la décision, le contrat, l’accueil, l’intégration et le coût d’un recrutement.",
      conceptExplanation:
        "La sélection commence par le tri des CV : en confrontant les profils aux exigences du poste, on élimine souvent environ 90 % des candidatures à ce stade. Par exemple, sur 200 candidatures, il en reste à peu près 20. Ce tri doit éviter toute discrimination ; il s’appuie sur une grille de présélection ou sur un logiciel de suivi des candidatures (ATS) qui trie par mots-clés.\n\n" +
        "L’entretien de recrutement (EDR) cherche à prédire la performance professionnelle à partir des réponses orales du candidat. Il est utilisé dans pratiquement tous les recrutements, même quand l’entreprise utilise des tests, des algorithmes ou des chatbots. Il a un double but : informer le candidat (entreprise, stratégie, poste, perspectives) et le laisser s’exprimer (parcours, aspirations, compétences, qualités relationnelles). Les entretiens de présélection ont lieu au début ; l’entretien final sert à choisir définitivement. Quatre formes : le face-à-face (la plus utilisée), l’entretien avec plusieurs intervieweurs (un jury au-delà de deux), la mise en situation (« Que feriez-vous si… ? », « Vendez-moi cet objet ! ») et l’entretien avec plusieurs candidats (interaction, travail en équipe, leadership). Les outils de visioconférence permettent aussi des entretiens à distance, en direct ou différés.\n\n" +
        "D’autres techniques existent. Les centres d’évaluation (assessment centers) simulent des situations (vendre, négocier, animer une réunion) observées par des évaluateurs très formés. Les tests analogiques mettent en situation : le test de la « corbeille à courrier », devenu « liste des mails reçus », demande de traiter en une ou deux heures une avalanche de mails pour juger la capacité à hiérarchiser. Les jeux de rôle (serious games, escape games) testent notamment le travail en équipe. Les algorithmes et chatbots apprennent au fil des entretiens. En revanche, l’ésotérisme (morphopsychologie, chirologie, numérologie, astrologie) n’a aucun fondement scientifique. Les tests en général sont critiqués : validité limitée (forte marge d’incertitude), caractère statique (une photographie d’une personne qui évolue), fondement théorique parfois discutable, capacité prédictive limitée.\n\n" +
        "La concrétisation commence par une réunion de synthèse : la décision finale est collective, ce qui peut parfois produire le paradoxe de Condorcet (des préférences collectives incohérentes). La négociation porte surtout sur la rémunération globale, en respectant l’équité interne. L’embauche est matérialisée par une lettre d’embauche ou un contrat (CDI, CDD, contrat d’essai, d’apprentissage, à temps partiel) et par la déclaration du salarié à l’organisme de sécurité sociale ; le dossier de l’employé rassemble CV, diplômes, attestations, pièces d’état civil et d’identité, photo. Vient ensuite l’accueil, parfois avec un tuteur qui suit et conseille le nouvel arrivant, puis l’intégration, plus longue, avec des entretiens réguliers (par exemple après 3 mois, 6 mois et 1 an) et parfois un rapport d’étonnement.\n\n" +
        "Le coût du recrutement regroupe les frais de recrutement (annonces, déplacements des recruteurs, honoraires de sélection, matériel) et les coûts d’intégration (démarches administratives, temps passé par les collègues). Exemple : 300 000 FCFA d’annonces, 500 000 FCFA d’honoraires, 100 000 FCFA de déplacements et 200 000 FCFA de temps des collègues donnent 300 000 + 500 000 + 100 000 + 200 000 = 1 100 000 FCFA.",
      keyRule:
        "Le tri élimine environ 90 % des candidatures sans discrimination ; l’entretien informe et fait s’exprimer ; la décision est collective, la rémunération respecte l’équité interne ; coût du recrutement = frais de recrutement + coûts d’intégration.",
      workedExample: {
        title: 'Calculer le coût d’un recrutement',
        statement:
          "Pour recruter un responsable logistique, une entreprise a dépensé : annonces 400 000 FCFA, honoraires d’un cabinet 900 000 FCFA, déplacements 150 000 FCFA, matériel de sélection 50 000 FCFA. L’intégration a mobilisé l’équivalent de 250 000 FCFA de temps de collègues et 100 000 FCFA de démarches administratives. Calculer les frais de recrutement, les coûts d’intégration et le coût total.",
        methodSteps: [
          "Frais de recrutement : 400 000 + 900 000 + 150 000 + 50 000 = 1 500 000 FCFA.",
          "Coûts d’intégration : 250 000 + 100 000 = 350 000 FCFA.",
          "Coût total : 1 500 000 + 350 000 = 1 850 000 FCFA.",
        ],
        conclusion:
          "Le recrutement a coûté 1 850 000 FCFA ; un mauvais choix obligerait à repayer presque toute cette somme, d’où l’enjeu économique.",
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'propriete',
          stepBadge: 'Tri',
          stepTheme: 'Le tri des CV',
          stepTitle: 'Trier les candidatures',
          paragraphText:
            "La sélection commence par l’analyse des CV.\n" +
            "• **Élimination** : souvent environ 90 % des candidatures à ce stade ; sur 200 candidatures, il en reste à peu près 20.\n" +
            "• **Règle** : aucune discrimination.\n" +
            "• **Outils** : grille de présélection, logiciel de suivi des candidatures (tri par mots-clés).",
          visualSchema: FIG.tri,
          exercise: qcm(
            `${C2}_p4_q1`,
            "Une entreprise reçoit 500 candidatures et le tri des CV en élimine 90 %. Combien de candidatures restent pour la suite de la sélection ?",
            ['5', '50', '90', '450'],
            1,
            "90 % de 500 = 450 candidatures éliminées ; il en reste 500 − 450 = 50.",
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'definition',
          stepBadge: 'Entretien',
          stepTheme: 'Le but de l’EDR',
          stepTitle: 'Connaître le double but de l’entretien de recrutement',
          paragraphText:
            "L’**entretien de recrutement** (EDR) cherche à prédire la performance à partir des réponses orales du candidat ; il est utilisé dans presque tous les recrutements.\n" +
            "• **Informer le candidat** : entreprise, stratégie, poste, perspectives.\n" +
            "• **Faire parler le candidat** : parcours, aspirations, compétences, qualités relationnelles.\n" +
            "• **Moment** : présélection au début, entretien final pour choisir.",
          exercise: qcm(
            `${C2}_p4_q2`,
            "Quel est le double but de l’entretien de recrutement ?",
            [
              'Négocier le salaire et signer le contrat',
              'Informer le candidat et lui permettre de s’exprimer',
              'Tester ses connaissances par écrit et le noter',
              'Vérifier son casier judiciaire et ses diplômes',
            ],
            1,
            "L’EDR informe le candidat sur l’entreprise et le poste, et lui permet de donner le maximum d’informations sur lui.",
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'propriete',
          stepBadge: 'Formes',
          stepTheme: 'Quatre formes',
          stepTitle: 'Distinguer les formes d’entretien',
          paragraphText:
            "Quatre formes d’entretien :\n" +
            "• **Face-à-face** : un recruteur, un candidat ; la plus utilisée.\n" +
            "• **Plusieurs intervieweurs** : souvent le manager et un membre de la DRH ; jury au-delà de deux.\n" +
            "• **Mise en situation** : résoudre un problème comme en situation réelle.\n" +
            "• **Plusieurs candidats** : interaction, équipe, négociation, leadership.",
          visualSchema: FIG.typesEdr,
          exercise: qcm(
            `${C2}_p4_q3`,
            "Pendant l’entretien, le recruteur tend un stylo au candidat et lui dit : « Vendez-moi cet objet ! ». De quelle forme d’entretien s’agit-il ?",
            ['Le face-à-face classique', 'L’entretien avec plusieurs candidats', 'La mise en situation', 'Le jury'],
            2,
            "Demander au candidat d’agir comme dans une situation professionnelle réelle, c’est une mise en situation.",
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Techniques et critiques',
          stepTitle: 'Distinguer techniques sérieuses et ésotérisme',
          paragraphText:
            "Autres techniques :\n" +
            "• **Sérieuses** : centres d’évaluation, tests analogiques (traiter une avalanche de mails), jeux de rôle, algorithmes et chatbots.\n" +
            "• **Sans fondement** : morphopsychologie, chirologie, numérologie, astrologie.\n" +
            "• **Critiques des tests** : validité limitée, caractère statique, fondement parfois discutable, prédiction limitée.",
          visualSchema: FIG.techniques,
          exercise: vraiFaux(
            `${C2}_p4_q4`,
            "Vrai ou faux : la numérologie, qui déduit la personnalité de la date de naissance, est une méthode fiable pour prédire la performance d’un candidat.",
            false,
            "La numérologie relève de l’ésotérisme : elle n’a aucun fondement scientifique.",
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'propriete',
          stepBadge: 'Décision',
          stepTheme: 'Concrétisation',
          stepTitle: 'Décider, négocier et embaucher',
          paragraphText:
            "La concrétisation :\n" +
            "• **Décision** : collective, après une réunion de synthèse (risque du paradoxe de Condorcet).\n" +
            "• **Négociation** : la rémunération globale, en respectant l’équité interne.\n" +
            "• **Embauche** : lettre d’embauche ou contrat (CDI, CDD, essai, apprentissage, temps partiel), déclaration à la sécurité sociale, dossier de l’employé.",
          visualSchema: FIG.concretisation,
          exercise: trou(
            `${C2}_p4_q5`,
            "Lors de la négociation, la proposition de salaire doit tenir compte des salaires déjà versés dans l’entreprise, par souci d’équité ___.",
            ['interne', 'fiscale', 'externe', 'bancaire'],
            0,
            "L’équité interne impose de comparer la proposition aux rémunérations actuelles de l’entreprise.",
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'exemple',
          stepBadge: 'Calcul',
          stepTheme: 'Intégration et coût',
          stepTitle: 'Intégrer le salarié et calculer le coût du recrutement',
          paragraphText:
            "Après l’embauche :\n" +
            "• **Accueil** : parfois un tuteur suit et conseille le nouvel arrivant.\n" +
            "• **Intégration** : plus longue, avec des entretiens après 3 mois, 6 mois et 1 an par exemple.\n" +
            "• **Coût** = frais de recrutement (annonces, déplacements, honoraires, matériel) + coûts d’intégration (démarches, temps des collègues).\n" +
            "Exemple : 300 000 + 500 000 + 100 000 + 200 000 = 1 100 000 FCFA.",
          visualSchema: FIG.coutRecrut,
          exercise: qcm(
            `${C2}_p4_q6`,
            "À toi : annonces 250 000 FCFA, honoraires 600 000 FCFA, matériel de sélection 50 000 FCFA, temps des collègues pour l’intégration 300 000 FCFA. Quel est le coût total du recrutement ?",
            ['900 000 FCFA', '1 150 000 FCFA', '1 200 000 FCFA', '1 250 000 FCFA'],
            2,
            "Frais de recrutement : 250 000 + 600 000 + 50 000 = 900 000 ; avec l’intégration : 900 000 + 300 000 = 1 200 000 FCFA.",
          ),
        },
        relierStep(
          7,
          'la sélection',
          "Chaque technique de sélection a son principe.\nAvant de continuer, vérifie que tu sais relier chaque technique à son principe, de tête.",
          relier(
            `${C2}_p4_relier`,
            "Sélection : relie chaque technique à son principe.",
            [
              ['Tri des CV', 'Élimine environ 90 % des candidatures'],
              ['Mise en situation', 'Agir comme en situation réelle'],
              ['Test analogique', 'Traiter une avalanche de mails'],
              ['Tutorat', 'Suivre et conseiller le nouvel arrivant'],
            ],
            "Le tri des CV filtre, la mise en situation et le test analogique simulent le travail, le tuteur accompagne l’intégration.",
          ),
        ),
      ],
    }),
  ],
};
