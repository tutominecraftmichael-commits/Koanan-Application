import type { CurriculumChapter } from '../../../../lib/curriculum/types';
import { makePoint, qcm, relier, relierStep, trou, vraiFaux } from './_helpers';
import { chaines, emboites, etoile, matrice, processus, pyramide } from './_figures';

const C5 = 'lmd_entd_l2_management_grh_ch5';
const C6 = 'lmd_entd_l2_management_grh_ch6';

// Schémas dessinés par le code : contenu de la carte, jamais les données de la question.
const FIG = {
  // ---- Chapitre 5 ----
  chaine: chaines(
    'Trois activités en chaîne',
    'L’évaluation révèle les écarts, la formation les comble, la gestion des carrières valorise les acquis.',
    ['Évaluation', 'Formation', 'Carrières'],
    [['révèle écarts\net potentiels', 'comble\nles écarts', 'postes, promotions,\nmobilités']],
    ['violet', 'blue', 'green'],
  ),
  voisines: chaines(
    'La formation et ses notions voisines',
    'Avant, pendant ou tout au long de la vie professionnelle.',
    ['Notion', 'Contenu', 'Horizon'],
    [
      ['Formation initiale', 'école, université', 'avant l’emploi'],
      ['Formation continue', 'pendant la vie\nprofessionnelle', 'emploi actuel\nou futur'],
      ['Apprentissage', 'alternance centre\net entreprise', 'insertion'],
      ['Développement\ndes compétences', 'formation, tutorat,\nmobilité, projets', 'long terme'],
    ],
    ['slate', 'blue', 'green'],
  ),
  objectifsForm: chaines(
    'Les objectifs de la formation',
    'Elle sert l’organisation et la personne.',
    ['Pour l’organisation', 'Pour l’individu'],
    [
      ['compétitivité', 'estime de soi'],
      ['capacité d’encadrement', 'reconversion vers\nd’autres emplois'],
      ['perturbations,\nappartenance', 'qualité du travail'],
    ],
    ['blue', 'green'],
  ),
  motifsForm: etoile(
    'Cinq motifs de formation',
    'Ce qui déclenche une action de formation.',
    'Motifs',
    [
      { label: 'Indicateurs\nstatistiques', color: 'orange' },
      { label: 'Structure et\nperformance', color: 'blue' },
      { label: 'Adaptation', color: 'green' },
      { label: 'Image de\nmarque', color: 'violet' },
      { label: 'Publicité', color: 'slate' },
    ],
    'blue',
  ),
  typesForm: chaines(
    'Interne, intra ou inter ?',
    'Le lieu et le formateur font la différence.',
    ['Type', 'Lieu et formateur', 'Atout / limite'],
    [
      ['Interne', 'dans l’entreprise,\nformateur maison', 'peu coûteuse /\npeu de nouveauté'],
      ['Intra', 'dans l’entreprise,\nconsultant externe', 'méthodes neuves /\ncoût du consultant'],
      ['Inter', 'hors de l’entreprise,\nplusieurs entreprises', 'échanges, réseau /\ntrès coûteuse'],
    ],
    ['slate', 'blue', 'orange'],
  ),
  procedure: processus('Gérer la formation continue', 'Quatre étapes, et l’évaluation nourrit le plan suivant.', {
    direction: 'vertical',
    steps: [
      { label: '1. Analyser les besoins (organisation, collectif, individu)', kind: 'start', color: 'violet' },
      { label: '2. Élaborer le plan de formation', kind: 'process', color: 'blue' },
      { label: '3. Mettre en œuvre les actions', kind: 'process', color: 'orange' },
      { label: '4. Évaluer, puis ajuster le plan suivant', kind: 'end', color: 'green' },
    ],
  }),
  modalites: chaines(
    'Les modalités de formation',
    'Chaque modalité a son atout et sa limite.',
    ['Modalité', 'Atout', 'Limite'],
    [
      ['Sur le poste\n(tutorat)', 'concrète,\npeu coûteuse', 'dépend\ndu tuteur'],
      ['Digital learning', 'flexible, à\ngrande échelle', 'autodiscipline,\nconnexion'],
      ['Mixte (blended)', 'combine\nles avantages', 'conception\nexigeante'],
      ['Diplômante', 'qualification\nreconnue', 'durée, risque\nde départ'],
    ],
    ['slate', 'green', 'orange'],
  ),
  kirkpatrick: pyramide('Le modèle de Kirkpatrick', 'Quatre niveaux d’évaluation, du plus immédiat au plus profond.', {
    style: 'stack',
    layers: [
      { badge: '1', title: 'Réaction', subtitle: 'satisfaits ? questionnaire à chaud', color: 'slate' },
      { badge: '2', title: 'Apprentissage', subtitle: 'acquis ? test avant / après', color: 'blue' },
      { badge: '3', title: 'Comportement', subtitle: 'appliqué au poste ? à froid, 3 à 6 mois', color: 'violet' },
      { badge: '4', title: 'Résultats', subtitle: 'effet sur la performance de l’entreprise', color: 'green' },
    ],
  }),
  roi: chaines(
    'Le retour sur investissement d’une formation',
    'Exemple de la carte : (3 000 000 − 2 000 000) ÷ 2 000 000 = 50 %.',
    ['Coût', 'Gains', 'ROI'],
    [['2 000 000', '3 000 000', '1 000 000 ÷ 2 000 000\n= 50 %']],
    ['orange', 'blue', 'green'],
  ),
  couts: chaines(
    'Les coûts de la formation',
    'Directs : la formation elle-même ; indirects : tout ce qui l’entoure.',
    ['Coûts directs', 'Coûts indirects'],
    [
      ['honoraires\ndu formateur', 'transport'],
      ['matériel\npédagogique', 'hébergement,\nrepas, perdiem'],
      ['location\ndu lieu', 'salaires du service\nformation, communication'],
    ],
    ['orange', 'slate'],
  ),
  objectifsEval: chaines(
    'À quoi sert l’évaluation ?',
    'Chacun y trouve son intérêt.',
    ['Entreprise', 'Manager', 'Salarié'],
    [
      ['piloter la\nperformance', 'fixer et suivre\nles objectifs', 'savoir ce qu’on\nattend de lui'],
      ['fonder les\ndécisions RH', 'dialoguer avec\nl’équipe', 'obtenir une\nreconnaissance'],
      ['repérer les\ntalents', 'repérer les\ndifficultés tôt', 'exprimer ses\nsouhaits'],
    ],
    ['blue', 'violet', 'green'],
  ),
  evaluateurs: etoile(
    'Qui évalue ?',
    'Cinq sources possibles d’évaluation.',
    'Salarié\névalué',
    [
      { label: 'Supérieur\nhiérarchique', color: 'blue' },
      { label: 'Comité\n(3 personnes\nau moins)', color: 'violet' },
      { label: 'Collègues\n(pairs)', color: 'green' },
      { label: 'Lui-même\n(auto-évaluation)', color: 'orange' },
      { label: 'Subordonnés', color: 'slate' },
    ],
    'slate',
  ),
  smart: chaines(
    'Un objectif SMART',
    'Cinq exigences pour un objectif utile à l’évaluation.',
    ['Lettre', 'Exigence'],
    [
      ['S', 'Spécifique'],
      ['M', 'Mesurable'],
      ['A', 'Atteignable'],
      ['R', 'Réaliste'],
      ['T', 'défini dans le Temps'],
    ],
    ['violet', 'blue'],
  ),
  methodesEval: chaines(
    'Les méthodes d’évaluation',
    'De la simple note à l’avis croisé.',
    ['Méthode', 'Principe'],
    [
      ['Notation', 'note par critère\nsur une échelle'],
      ['Incidents critiques', 'faits marquants\nnotés toute l’année'],
      ['Direction par objectifs', 'objectifs négociés,\nbilan en fin de période'],
      ['Évaluation à 360°', 'supérieur, collègues,\nclients, soi-même'],
    ],
    ['slate', 'blue'],
  ),
  entretien: processus('L’entretien annuel d’évaluation', 'Six temps, du bilan aux objectifs de l’année suivante.', {
    direction: 'vertical',
    steps: [
      { label: '1. Préparation (support reçu 1 à 2 semaines avant)', kind: 'start', color: 'slate' },
      { label: '2. Bilan de la période écoulée', kind: 'process', color: 'blue' },
      { label: '3. Appréciation des compétences', kind: 'process', color: 'violet' },
      { label: '4. Objectifs de la période suivante', kind: 'process', color: 'orange' },
      { label: '5. Formation et souhaits d’évolution', kind: 'process', color: 'green' },
      { label: '6. Synthèse, signature, copie au salarié', kind: 'end', color: 'slate' },
    ],
  }),
  biais: chaines(
    'Les biais de l’évaluateur',
    'Sept pièges qui faussent le jugement.',
    ['Biais', 'Ce qui se passe'],
    [
      ['Effet de halo', 'un trait marquant\ncolore tout le reste'],
      ['Effet de récence', 'seules les dernières\nsemaines comptent'],
      ['Tendance centrale', 'tout le monde\na la moyenne'],
      ['Effet de similarité', 'on préfère ceux\nqui nous ressemblent'],
      ['Effet de contraste', 'comparé au\nprécédent évalué'],
    ],
    ['orange', 'slate'],
  ),
  carriere: chaines(
    'Deux regards sur la carrière',
    'Ce qui se voit et ce qui se vit.',
    ['Carrière objective', 'Carrière subjective'],
    [
      ['postes, promotions', 'satisfaction'],
      ['salaire, statut', 'sens, réussite perçue'],
      ['visible de l’extérieur', 'vécue par la personne'],
    ],
    ['blue', 'green'],
  ),
  promotions: chaines(
    'Les quatre promotions organisées',
    'Elles s’appuient sur la GPEC et l’évaluation du personnel.',
    ['Promotion', 'Ce qui change'],
    [
      ['Dans la catégorie', 'poste, qualification ;\nmême catégorie'],
      ['De catégorie', 'ouvrier → agent de maîtrise\n→ cadre'],
      ['De salaire', 'la rémunération,\nsans poste supérieur'],
      ['Collective', 'accord collectif pour\ntout un groupe'],
    ],
    ['violet', 'blue'],
  ),
  outilsCarriere: etoile(
    'Les outils de gestion des carrières',
    'Des outils pour prévoir et accompagner.',
    'Carrières',
    [
      { label: 'Aires de\nmobilité', color: 'blue' },
      { label: 'Entretien\nprofessionnel', color: 'green' },
      { label: 'Revue des\ntalents', color: 'violet' },
      { label: 'Plans de\nsuccession', color: 'orange' },
      { label: 'Viviers de hauts\npotentiels', color: 'slate' },
      { label: 'Bourse de\nl’emploi interne', color: 'blue' },
    ],
    'slate',
  ),
  ninebox: matrice('Performance et potentiel', 'Une lecture simplifiée de la matrice 9-box en quatre zones.', {
    topLeft: { title: 'Potentiel fort, performance faible', items: ['Accompagner, recadrer'], color: 'orange' },
    topRight: { title: 'Potentiel fort, performance forte', items: ['Talents à préparer pour les postes clés'], color: 'green' },
    bottomLeft: { title: 'Potentiel faible, performance faible', items: ['Plan d’amélioration'], color: 'slate' },
    bottomRight: { title: 'Potentiel faible, performance forte', items: ['Experts à fidéliser dans leur poste'], color: 'blue' },
  }),

  // ---- Chapitre 6 ----
  notions: emboites('Du plus large au plus précis', 'La transformation digitale englobe la GRH digitale, qui s’appuie sur le SIRH.', [
    { label: 'Transformation digitale', sub: 'toute l’organisation', color: 'slate' },
    { label: 'GRH digitale', sub: 'processus et relation RH', color: 'blue' },
    { label: 'SIRH', sub: 'logiciels, données', color: 'violet' },
    { label: 'Informatisation', sub: 'tâches existantes', color: 'green' },
  ]),
  enjeuxDigit: etoile(
    'Les enjeux de la GRH digitale',
    'Cinq gains attendus.',
    'e-GRH',
    [
      { label: 'Efficacité', color: 'blue' },
      { label: 'Qualité\nde service', color: 'green' },
      { label: 'Aide à la\ndécision', color: 'violet' },
      { label: 'Attractivité', color: 'orange' },
      { label: 'Fonction RH\nrepositionnée', color: 'slate' },
    ],
    'blue',
  ),
  sirh: etoile(
    'Les modules du SIRH',
    'Le socle qui centralise les données du personnel.',
    'SIRH',
    [
      { label: 'Gestion\nadministrative', color: 'slate' },
      { label: 'Paie', color: 'orange' },
      { label: 'Temps et\nactivités', color: 'blue' },
      { label: 'Recrutement', color: 'violet' },
      { label: 'Formation', color: 'green' },
      { label: 'Talents et\ncarrières', color: 'blue' },
      { label: 'Reporting', color: 'slate' },
    ],
    'violet',
  ),
  eRecrut: chaines(
    'Le recrutement digital',
    'De l’offre en ligne à l’entretien vidéo.',
    ['Outil', 'Usage'],
    [
      ['Sites carrières,\nplateformes d’emploi', 'publier les offres'],
      ['Réseaux sociaux', 'chercher des profils'],
      ['ATS', 'trier les CV,\ngérer les étapes'],
      ['Tests et vidéo', 'évaluer à distance'],
      ['Cooptation numérique', 'recommander\npar application'],
    ],
    ['violet', 'blue'],
  ),
  learning: chaines(
    'La formation digitale',
    'Des formats pour chaque besoin.',
    ['Outil', 'Principe'],
    [
      ['E-learning', 'modules en ligne\nà son rythme'],
      ['Classe virtuelle', 'à distance, en direct\navec un formateur'],
      ['MOOC', 'cours ouvert à\nun large public'],
      ['Mobile learning', 'contenus courts\nsur smartphone'],
      ['Plateforme LMS', 'diffuse et suit\nles formations'],
    ],
    ['green', 'blue'],
  ),
  comInterne: etoile(
    'Communication et expérience collaborateur',
    'Le numérique remplace une partie des notes de service et des réunions.',
    'Salariés',
    [
      { label: 'Intranet, réseau\nsocial d’entreprise', color: 'blue' },
      { label: 'Messagerie,\nvisioconférence', color: 'violet' },
      { label: 'Onboarding\ndigitalisé', color: 'green' },
      { label: 'Enquêtes de\nclimat social', color: 'orange' },
    ],
    'slate',
  ),
  analytics: pyramide('Quatre niveaux d’analyse des données RH', 'Du constat à la recommandation.', {
    style: 'stack',
    layers: [
      { badge: '1', title: 'Descriptif', subtitle: 'que s’est-il passé ? absentéisme par service', color: 'slate' },
      { badge: '2', title: 'Diagnostique', subtitle: 'pourquoi ? lien absentéisme et charge', color: 'blue' },
      { badge: '3', title: 'Prédictif', subtitle: 'que va-t-il se passer ? risque de départ', color: 'violet' },
      { badge: '4', title: 'Prescriptif', subtitle: 'que faut-il faire ? actions de fidélisation', color: 'green' },
    ],
  }),
  rotation: chaines(
    'Le taux de rotation du personnel',
    'Exemple de la carte : (10 + 14) ÷ 2 = 12 ; 12 ÷ 200 = 6 %.',
    ['Entrées et sorties', 'Effectif moyen', 'Taux'],
    [['10 entrées\n14 sorties', '200', '12 ÷ 200\n= 6 %']],
    ['blue', 'slate', 'green'],
  ),
  ia: matrice('L’IA en RH : usages et limites', 'L’outil aide, la décision finale reste humaine.', {
    topLeft: { title: 'Usages', items: ['Présélection des CV', 'Chatbots pour candidats'], color: 'blue' },
    topRight: { title: 'Usages (suite)', items: ['Parcours de formation', 'Prévision des départs'], color: 'blue' },
    bottomLeft: { title: 'Limites', items: ['Biais algorithmiques', 'Opacité des choix'], color: 'orange' },
    bottomRight: { title: 'Limites (suite)', items: ['Données de mauvaise qualité', 'Responsabilité humaine'], color: 'orange' },
  }),
  teletravail: matrice('Le télétravail en balance', 'Gains et risques, pour le salarié comme pour l’entreprise.', {
    topLeft: { title: 'Salarié : gains', items: ['Moins de transport', 'Autonomie, flexibilité'], color: 'green' },
    topRight: { title: 'Entreprise : gains', items: ['Économies de locaux', 'Talents éloignés'], color: 'green' },
    bottomLeft: { title: 'Salarié : risques', items: ['Isolement, surcharge', 'Vie pro et privée brouillées'], color: 'orange' },
    bottomRight: { title: 'Entreprise : risques', items: ['Cohésion fragile', 'Équipements et sécurité'], color: 'orange' },
  }),
  projet: processus('Un projet de digitalisation RH', 'Acheter un logiciel ne suffit pas : sept étapes.', {
    direction: 'vertical',
    steps: [
      { label: '1. Diagnostiquer l’existant', kind: 'start', color: 'slate' },
      { label: '2. Définir objectifs et priorités', kind: 'process', color: 'violet' },
      { label: '3. Choisir la solution, cahier des charges', kind: 'process', color: 'blue' },
      { label: '4. Fiabiliser et migrer les données', kind: 'process', color: 'blue' },
      { label: '5. Tester puis déployer (site pilote)', kind: 'process', color: 'orange' },
      { label: '6. Former les utilisateurs', kind: 'process', color: 'green' },
      { label: '7. Évaluer et améliorer', kind: 'end', color: 'green' },
    ],
  }),
  donnees: chaines(
    'Protéger les données RH',
    'Les obligations de l’employeur.',
    ['Obligation', 'En pratique'],
    [
      ['Minimiser', 'seulement les données\nnécessaires, finalité précise'],
      ['Informer', 'salariés et candidats\nsur l’usage'],
      ['Déclarer', 'formalités auprès de\nl’autorité de protection'],
      ['Sécuriser', 'accès limité aux\npersonnes habilitées'],
      ['Respecter les droits', 'accès, rectification,\nopposition'],
    ],
    ['violet', 'blue'],
  ),
};

// ==========================================================================
// CHAPITRE 5 : LA FORMATION, L’ÉVALUATION ET LA GESTION DES CARRIÈRES
// ==========================================================================
export const MANAGEMENT_GRH_CH5: CurriculumChapter = {
  id: C5,
  subjectId: 'lmd_management_grh',
  gradeLevel: 'lmd_entd_l2',
  order: 5,
  title: 'Chapitre 5 — La formation, l’évaluation et la gestion des carrières',
  summary:
    "Définir la formation continue, ses objectifs et ses motifs, l’organiser (types, procédure, modalités) et l’évaluer (Kirkpatrick, retour sur investissement, coûts), évaluer le personnel (critères, méthodes, entretien annuel, biais), puis gérer les carrières (promotions, outils, limites).",
  contentVersion: 2,
  source: 'ENTD L2 — Management et gestion des ressources humaines, chapitre 5',
  points: [
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C5}_p1`,
      order: 1,
      title: 'La formation : définitions, objectifs et motifs',
      summary:
        "Situer la formation dans la chaîne évaluation-formation-carrières, la définir, la distinguer de ses notions voisines, et connaître ses objectifs et ses cinq motifs.",
      conceptExplanation:
        "Une fois le personnel recruté et intégré, l’entreprise doit le faire progresser, car les compétences vieillissent vite, surtout avec la transformation digitale : un savoir-faire utile aujourd’hui peut être dépassé dans trois ans. Trois activités forment une chaîne : l’évaluation révèle les écarts de compétences et les potentiels, la formation comble les écarts, la gestion des carrières utilise les compétences acquises pour proposer des postes, des promotions ou des mobilités. Ensemble, elles motivent et fidélisent les talents.\n\n" +
        "Former, c’est faire acquérir des connaissances nouvelles à quelqu’un ou approfondir les siennes. La formation professionnelle continue est l’ensemble des actions organisées par l’entreprise pour permettre aux salariés d’acquérir, d’entretenir ou de développer les savoirs, savoir-faire et savoir-être utiles à leur emploi actuel ou futur. Notions voisines : la formation initiale (école, université, avant l’emploi), la formation continue (pendant la vie professionnelle), l’apprentissage (alternance entre centre de formation et entreprise, pour l’insertion) et le développement des compétences (formation, tutorat, mobilité, projets, à long terme).\n\n" +
        "Objectifs pour l’organisation : accroître sa compétitivité, améliorer sa capacité d’encadrement, préparer les salariés à faire face aux perturbations, créer un sentiment d’appartenance. Objectifs pour l’individu : accroître l’estime de soi, permettre la reconversion vers d’autres emplois, améliorer la qualité du travail.\n\n" +
        "Cinq motifs déclenchent une formation. Les indicateurs statistiques : niveau d’erreurs, accidents du travail, absentéisme, retards, plaintes de clients ou de partenaires. Les motifs structurels et de performance : structure nouvelle ou agrandie, enrichissement des tâches, responsabilités accrues. Les motifs d’adaptation : suivre l’évolution des méthodes de travail (organisation, bureautique, comptabilité, management) et des techniques (informatique, machines, outils). Les motifs d’image de marque : montrer que l’entreprise est dynamique et performante. Les motifs publicitaires : profiter de la couverture médiatique d’un événement de formation.",
      keyRule:
        "Évaluation → formation → carrières ; la formation continue développe savoirs, savoir-faire et savoir-être pour l’emploi actuel ou futur ; cinq motifs : indicateurs statistiques, structure et performance, adaptation, image, publicité.",
      workedExample: {
        title: 'Identifier le motif d’une formation',
        statement:
          "Une entreprise de distribution lance trois formations : (1) les accidents de chariots élévateurs ont doublé dans l’entrepôt ; (2) un nouveau logiciel de gestion des stocks arrive le mois prochain ; (3) l’entreprise envoie deux cadres à un séminaire très médiatisé pour montrer qu’elle fait partie des meilleures. Quel est le motif de chaque formation ?",
        methodSteps: [
          "(1) Hausse des accidents : motif lié à des indicateurs statistiques.",
          "(2) Nouveau logiciel : motif d’adaptation à l’évolution technique.",
          "(3) Montrer son dynamisme : motif d’image de marque.",
        ],
        conclusion:
          "Identifier le motif aide à choisir le bon public, le bon contenu et la bonne manière d’évaluer la formation.",
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'La formation continue',
          stepTitle: 'Définir la formation professionnelle continue',
          paragraphText:
            "La **formation professionnelle continue** est l’ensemble des actions organisées par l’entreprise pour permettre aux salariés d’acquérir, d’entretenir ou de développer les savoirs, savoir-faire et savoir-être utiles à leur emploi actuel ou futur.\n" +
            "• **Chaîne** : l’évaluation révèle les écarts, la formation les comble, la gestion des carrières valorise les acquis.",
          visualSchema: FIG.chaine,
          exercise: qcm(
            `${C5}_p1_q1`,
            "Dans la chaîne évaluation, formation, gestion des carrières, quel est le rôle de la formation ?",
            [
              'Révéler les écarts de compétences',
              'Combler les écarts de compétences',
              'Proposer des promotions',
              'Fixer les salaires',
            ],
            1,
            "L’évaluation révèle les écarts, la formation les comble, la gestion des carrières valorise les compétences acquises.",
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'propriete',
          stepBadge: 'Notions',
          stepTheme: 'Notions voisines',
          stepTitle: 'Distinguer la formation de ses notions voisines',
          paragraphText:
            "Quatre notions proches :\n" +
            "• **Formation initiale** : école, université, avant l’emploi.\n" +
            "• **Formation continue** : pendant la vie professionnelle.\n" +
            "• **Apprentissage** : alternance entre un centre de formation et l’entreprise.\n" +
            "• **Développement des compétences** : formation, tutorat, mobilité, projets, à long terme.",
          visualSchema: FIG.voisines,
          exercise: trou(
            `${C5}_p1_q2`,
            "Un jeune qui alterne entre un centre de formation et une entreprise pour s’insérer suit un ___.",
            ['apprentissage', 'MOOC', 'bilan de compétences', 'stage d’observation'],
            0,
            "L’alternance entre centre de formation et entreprise, tournée vers l’insertion, c’est l’apprentissage.",
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'propriete',
          stepBadge: 'Objectifs',
          stepTheme: 'Deux niveaux',
          stepTitle: 'Connaître les objectifs de la formation',
          paragraphText:
            "Deux niveaux d’objectifs :\n" +
            "• **Organisation** : compétitivité, capacité d’encadrement, faire face aux perturbations, sentiment d’appartenance.\n" +
            "• **Individu** : estime de soi, reconversion vers d’autres emplois, qualité du travail.",
          visualSchema: FIG.objectifsForm,
          exercise: qcm(
            `${C5}_p1_q3`,
            "« Permettre à un salarié dont l’emploi disparaît d’accéder à un autre emploi » est un objectif de formation :",
            ['Au niveau de l’organisation', 'Au niveau individuel', 'Publicitaire', 'D’image de marque'],
            1,
            "La reconversion des salariés qui perdent leur emploi est un objectif de formation au niveau individuel.",
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'propriete',
          stepBadge: 'Motifs',
          stepTheme: 'Cinq motifs',
          stepTitle: 'Connaître les motifs de formation',
          paragraphText:
            "Cinq motifs :\n" +
            "• **Indicateurs statistiques** : erreurs, accidents, absentéisme, retards, plaintes.\n" +
            "• **Structure et performance** : structure nouvelle, tâches enrichies, responsabilités accrues.\n" +
            "• **Adaptation** : nouvelles méthodes, nouvelles techniques.\n" +
            "• **Image de marque** et **publicité**.",
          visualSchema: FIG.motifsForm,
          exercise: qcm(
            `${C5}_p1_q4`,
            "Dans un centre d’appels, les réclamations des clients ont fortement augmenté ce trimestre, et la direction décide de former les conseillers. Quel est le motif ?",
            ['Un motif publicitaire', 'Un motif lié à des indicateurs statistiques', 'Un motif d’image de marque', 'Un motif structurel'],
            1,
            "Le niveau de plaintes et de réclamations est un indicateur statistique qui déclenche la formation.",
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'exemple',
          stepBadge: 'Application',
          stepTheme: 'Adaptation',
          stepTitle: 'Reconnaître un motif d’adaptation',
          paragraphText:
            "Le motif d’adaptation suit les évolutions :\n" +
            "• **des méthodes de travail** : organisation, bureautique, comptabilité, management ;\n" +
            "• **des techniques** : informatique, internet, messagerie, machines, outils.",
          exercise: trou(
            `${C5}_p1_q5`,
            "Former les comptables à un nouveau logiciel de comptabilité répond à un motif d’___.",
            ['adaptation', 'image', 'publicité', 'sanction'],
            0,
            "Suivre l’évolution technique et des méthodes de travail, c’est le motif d’adaptation.",
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Image et publicité',
          stepTitle: 'Ne pas confondre image de marque et publicité',
          paragraphText:
            "Deux motifs tournés vers l’extérieur :\n" +
            "• **Image de marque** : montrer au public que l’entreprise est dynamique et performante.\n" +
            "• **Publicité** : profiter de la couverture d’un événement par les médias pour se faire connaître à moindre coût.",
          exercise: vraiFaux(
            `${C5}_p1_q6`,
            "Vrai ou faux : une entreprise peut participer à une formation surtout parce que les médias couvrent l’événement et lui offrent une publicité presque gratuite.",
            true,
            "C’est le motif publicitaire, l’un des cinq motifs de formation cités par le cours.",
          ),
        },
        relierStep(
          7,
          'les motifs de formation',
          "Chaque formation a son déclencheur.\nAvant de continuer, vérifie que tu sais relier chaque situation à son motif, de tête.",
          relier(
            `${C5}_p1_relier`,
            "Formation : relie chaque situation à son motif.",
            [
              ['Hausse des accidents', 'Indicateurs statistiques'],
              ['Nouveau logiciel', 'Adaptation'],
              ['Nouvelle direction créée', 'Structure et performance'],
              ['Montrer son dynamisme', 'Image de marque'],
            ],
            "Les indicateurs, l’adaptation, la structure et l’image sont quatre des cinq motifs (le cinquième : la publicité).",
          ),
        ),
      ],
    }),

    // ------------------------------------------------------------------------
    makePoint({
      id: `${C5}_p2`,
      order: 2,
      title: 'Organiser et évaluer la formation',
      summary:
        "Distinguer formation interne, intra et inter-entreprises, suivre la procédure de gestion de la formation, choisir une modalité, évaluer avec le modèle de Kirkpatrick, calculer un retour sur investissement et classer les coûts.",
      conceptExplanation:
        "Trois types de formation. Interne : dans l’entreprise, avec un formateur de l’entreprise ; coût réduit, centrée sur un problème précis, elle développe la culture d’entreprise, mais apporte peu d’expériences nouvelles. Intra-entreprise : dans l’entreprise, avec un consultant extérieur qui apporte des méthodes nouvelles ; elle coûte plus cher. Inter-entreprises : des salariés de plusieurs entreprises se retrouvent dans un lieu organisé par un cabinet ou une institution ; on y échange sur les bonnes pratiques et on développe son réseau, mais elle est très coûteuse.\n\n" +
        "La procédure de gestion compte quatre étapes. 1. Analyser les besoins en comparant compétences requises et détenues, à trois niveaux : organisationnel (stratégie, changements technologiques), collectif (services ou métiers en difficulté), individuel (entretien d’évaluation, souhaits du salarié). 2. Élaborer le plan de formation : actions, publics, objectifs, calendrier, prestataires et budget ; il est arbitré par la direction et présenté aux représentants du personnel. 3. Mettre en œuvre : formateurs, modalités, logistique, convocations, présences. 4. Évaluer la formation, puis ajuster le plan suivant.\n\n" +
        "Les modalités : formation sur le poste (tutorat, compagnonnage, coaching ; concrète et peu coûteuse, mais dépend du tuteur), hors poste en présentiel (séminaires ; échanges et recul, mais coût et absence du poste), diplômante (licence, master, certificat ; qualification reconnue, mais durée et risque de départ), digital learning (e-learning, MOOC, classes virtuelles ; flexible et à grande échelle, mais autodiscipline et connexion), mixte ou blended (modules en ligne et ateliers en salle ; combine les avantages, conception plus exigeante), apprentissage informel (projets, mobilité ; ancré dans le travail, difficile à mesurer).\n\n" +
        "Le modèle de Kirkpatrick évalue à quatre niveaux. 1. Réaction : les participants sont-ils satisfaits ? (questionnaire à chaud). 2. Apprentissage : ont-ils acquis les connaissances ? (test avant et après, mise en situation). 3. Comportement : appliquent-ils les acquis au poste ? (observation, entretien avec le manager, à froid, 3 à 6 mois après). 4. Résultats : quel effet sur la performance de l’entreprise ? (qualité, productivité, accidents, chiffre d’affaires). Un cinquième niveau mesure le retour sur investissement : ROI = (gains − coût) ÷ coût × 100. Exemple : une formation coûte 2 000 000 FCFA et rapporte 3 000 000 FCFA ; ROI = (3 000 000 − 2 000 000) ÷ 2 000 000 = 50 %.\n\n" +
        "Les coûts directs sont les honoraires du formateur, le matériel pédagogique et la location du lieu ; les coûts indirects, le transport, l’hébergement et les repas, les indemnités (perdiem), la rémunération du service formation et la communication. Dans plusieurs pays, la loi oblige les entreprises à financer la formation par des taxes calculées sur la masse salariale, et un fonds public de formation professionnelle rembourse une partie des dépenses réellement engagées.",
      keyRule:
        "Interne (formateur maison), intra (consultant chez soi), inter (plusieurs entreprises) ; besoins → plan → mise en œuvre → évaluation ; Kirkpatrick : réaction, apprentissage, comportement, résultats ; ROI = (gains − coût) ÷ coût × 100.",
      workedExample: {
        title: 'Évaluer une formation à plusieurs niveaux',
        statement:
          "Une banque forme 20 conseillers à la vente de crédits pour un coût total de 6 000 000 FCFA. À la fin, 18 se disent satisfaits ; un test montre qu’ils maîtrisent les nouveaux produits ; quatre mois plus tard, leur manager constate qu’ils appliquent la méthode ; sur l’année, la marge supplémentaire attribuée à la formation est de 9 000 000 FCFA. Associer chaque constat à un niveau, puis calculer le ROI.",
        methodSteps: [
          "Satisfaction : niveau 1, réaction. Test réussi : niveau 2, apprentissage.",
          "Application constatée après quatre mois : niveau 3, comportement. Marge supplémentaire : niveau 4, résultats.",
          "ROI = (9 000 000 − 6 000 000) ÷ 6 000 000 = 3 000 000 ÷ 6 000 000 = 50 %.",
        ],
        conclusion:
          "La formation a été appréciée, apprise, appliquée et rentable : chaque niveau de Kirkpatrick apporte une preuve différente.",
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'propriete',
          stepBadge: 'Types',
          stepTheme: 'Trois types',
          stepTitle: 'Distinguer formation interne, intra et inter',
          paragraphText:
            "Trois types de formation :\n" +
            "• **Interne** : dans l’entreprise, formateur de l’entreprise ; peu coûteuse, culture d’entreprise, mais peu de nouveauté.\n" +
            "• **Intra-entreprise** : dans l’entreprise, consultant extérieur ; méthodes nouvelles, mais coût du consultant.\n" +
            "• **Inter-entreprises** : salariés de plusieurs entreprises réunis par un cabinet ; échanges, réseau, mais très coûteuse.",
          visualSchema: FIG.typesForm,
          exercise: qcm(
            `${C5}_p2_q1`,
            "Une société fait venir un consultant extérieur dans ses propres locaux pour former ses chefs d’équipe au management. De quel type de formation s’agit-il ?",
            ['Formation interne', 'Formation intra-entreprise', 'Formation inter-entreprises', 'Formation initiale'],
            1,
            "Dans l’entreprise mais avec un consultant extérieur : c’est une formation intra-entreprise.",
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Quatre étapes',
          stepTitle: 'Gérer la formation professionnelle continue',
          paragraphText:
            "Quatre étapes :\n" +
            "• **1. Analyser les besoins** : compétences requises contre détenues, aux niveaux organisationnel, collectif et individuel.\n" +
            "• **2. Élaborer le plan de formation** : actions, publics, objectifs, calendrier, prestataires, budget.\n" +
            "• **3. Mettre en œuvre** : formateurs, logistique, convocations, présences.\n" +
            "• **4. Évaluer**, puis ajuster le plan suivant.",
          visualSchema: FIG.procedure,
          exercise: trou(
            `${C5}_p2_q2`,
            "Le document qui fixe les actions, les publics, le calendrier, les prestataires et le budget de formation s’appelle le ___ de formation.",
            ['plan', 'bilan', 'contrat', 'livret'],
            0,
            "Le plan de formation est arbitré par la direction et présenté aux représentants du personnel.",
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'propriete',
          stepBadge: 'Modalités',
          stepTheme: 'Choisir une modalité',
          stepTitle: 'Choisir une modalité de formation',
          paragraphText:
            "Six modalités :\n" +
            "• **Sur le poste** : tutorat, compagnonnage, coaching.\n" +
            "• **Hors poste** : séminaires, stages.\n" +
            "• **Diplômante** : licence, master, certificat.\n" +
            "• **Digital learning** : e-learning, MOOC, classes virtuelles.\n" +
            "• **Mixte (blended)** : modules en ligne et ateliers en salle.\n" +
            "• **Informelle** : projets, mobilité, communautés de pratique.",
          visualSchema: FIG.modalites,
          exercise: qcm(
            `${C5}_p2_q3`,
            "Une formation combine des modules en ligne suivis à son rythme et deux ateliers en salle avec un formateur. Quelle modalité est utilisée ?",
            ['Le tutorat', 'La formation diplômante', 'La formation mixte (blended)', 'L’apprentissage informel'],
            2,
            "En ligne plus présentiel : c’est la formation mixte, ou blended learning.",
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'definition',
          stepBadge: 'Kirkpatrick',
          stepTheme: 'Quatre niveaux',
          stepTitle: 'Évaluer une formation avec le modèle de Kirkpatrick',
          paragraphText:
            "Quatre niveaux :\n" +
            "• **1. Réaction** : satisfaits ? (questionnaire à chaud).\n" +
            "• **2. Apprentissage** : acquis ? (test avant et après).\n" +
            "• **3. Comportement** : appliqué au poste ? (observation à froid, 3 à 6 mois après).\n" +
            "• **4. Résultats** : effet sur la performance (qualité, productivité, accidents, chiffre d’affaires).",
          visualSchema: FIG.kirkpatrick,
          exercise: qcm(
            `${C5}_p2_q4`,
            "Cinq mois après une formation à la sécurité, le chef d’atelier observe si les ouvriers portent bien leurs équipements et appliquent les consignes. Quel niveau de Kirkpatrick mesure-t-il ?",
            ['Niveau 1 : réaction', 'Niveau 2 : apprentissage', 'Niveau 3 : comportement', 'Niveau 4 : résultats'],
            2,
            "Vérifier à froid que les acquis sont appliqués au poste, c’est le niveau 3, comportement.",
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'exemple',
          stepBadge: 'Calcul',
          stepTheme: 'Retour sur investissement',
          stepTitle: 'Calculer le retour sur investissement d’une formation',
          paragraphText:
            "**ROI = (gains − coût) ÷ coût × 100.**\n" +
            "• **Exemple** : coût 2 000 000 FCFA, gains 3 000 000 FCFA : (3 000 000 − 2 000 000) ÷ 2 000 000 = 50 %.\n" +
            "• Un ROI positif signifie que la formation rapporte plus qu’elle ne coûte.",
          visualSchema: FIG.roi,
          exercise: qcm(
            `${C5}_p2_q5`,
            "À toi : une formation a coûté 4 000 000 FCFA et a permis des gains estimés à 5 000 000 FCFA. Quel est son retour sur investissement ?",
            ['20 %', '25 %', '80 %', '125 %'],
            1,
            "ROI = (5 000 000 − 4 000 000) ÷ 4 000 000 = 1 000 000 ÷ 4 000 000 = 25 %.",
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'propriete',
          stepBadge: 'Coûts',
          stepTheme: 'Directs et indirects',
          stepTitle: 'Classer les coûts de la formation',
          paragraphText:
            "Deux familles de coûts :\n" +
            "• **Directs** : honoraires du formateur, matériel pédagogique, location du lieu.\n" +
            "• **Indirects** : transport, hébergement et repas, perdiem, salaires du service formation, communication.\n" +
            "• **Financement** : dans plusieurs pays, des taxes sur la masse salariale financent la formation, et un fonds public en rembourse une partie.",
          visualSchema: FIG.couts,
          exercise: qcm(
            `${C5}_p2_q6`,
            "Les frais d’hôtel et de repas des salariés envoyés en formation dans une autre ville sont des coûts :",
            ['Directs', 'Indirects', 'Fixes de production', 'De recrutement'],
            1,
            "Hébergement et repas entourent la formation sans en être le contenu : ce sont des coûts indirects.",
          ),
        },
        relierStep(
          7,
          'le modèle de Kirkpatrick',
          "Chaque niveau de Kirkpatrick pose une question différente.\nAvant de continuer, vérifie que tu sais relier chaque niveau à sa question, de tête.",
          relier(
            `${C5}_p2_relier`,
            "Kirkpatrick : relie chaque niveau à sa question.",
            [
              ['Réaction', 'Les participants sont-ils satisfaits ?'],
              ['Apprentissage', 'Ont-ils acquis les connaissances ?'],
              ['Comportement', 'Appliquent-ils les acquis au poste ?'],
              ['Résultats', 'Quel effet sur la performance ?'],
            ],
            "Du plus immédiat (satisfaction) au plus profond (effet sur l’entreprise), puis le ROI comme cinquième niveau possible.",
          ),
        ),
      ],
    }),

    // ------------------------------------------------------------------------
    makePoint({
      id: `${C5}_p3`,
      order: 3,
      title: 'L’évaluation du personnel',
      summary:
        "Définir l’évaluation du personnel et ses objectifs, connaître les évaluateurs possibles, les critères et les objectifs SMART, les méthodes, le déroulement de l’entretien annuel et les biais de l’évaluateur.",
      conceptExplanation:
        "L’évaluation du personnel consiste à porter un jugement sur les activités d’un employé pendant une période déterminée. Ce jugement s’appuie idéalement sur des critères explicites et des normes établies, pour une opinion globale et objective sur la performance. Elle compare le rendement à une norme ou à celui d’employés en postes équivalents.\n\n" +
        "Elle sert l’entreprise (piloter la performance, fonder les décisions de rémunération, promotion et mobilité, identifier les besoins de formation, repérer les talents), le manager (fixer et suivre les objectifs, dialoguer, repérer les difficultés tôt, motiver) et le salarié (savoir ce qu’on attend de lui, obtenir une reconnaissance, exprimer ses souhaits, progresser).\n\n" +
        "Peuvent évaluer : le supérieur hiérarchique, un comité d’au moins trois personnes, les collègues ou pairs, l’employé lui-même (auto-évaluation) et les subordonnés.\n\n" +
        "De bons critères sont liés au poste, observables, mesurables autant que possible, connus du salarié à l’avance et appliqués à tous. Ils sont quantitatifs (chiffre d’affaires, volume, délais, taux d’erreur, taux de recouvrement) ou qualitatifs (qualité du travail, initiative, travail en équipe, relation client, respect des procédures). Les objectifs doivent être SMART : spécifiques, mesurables, atteignables, réalistes et définis dans le temps.\n\n" +
        "Les méthodes : notation sur une échelle (simple, mais subjective), classement (force la différenciation, mais démotive), incidents critiques (faits marquants notés toute l’année ; fondée sur des faits, mais lourde), direction par objectifs de P. Drucker (objectifs négociés puis bilan ; claire, mais difficile pour les postes peu mesurables), entretien annuel (dialogue structuré avec le supérieur direct), évaluation à 360° (avis du supérieur, des collègues, des collaborateurs, des clients et autoévaluation ; vision complète, mais coûteuse et exige la confiance), centre d’évaluation (mises en situation ; fiable pour le potentiel, mais très coûteux).\n\n" +
        "L’entretien annuel se déroule en six temps : préparation (support reçu une à deux semaines avant), bilan de la période, appréciation des compétences, objectifs de la période suivante, besoins de formation et souhaits d’évolution, synthèse et signature (une copie au salarié et aux RH).\n\n" +
        "Les biais de l’évaluateur : effet de halo (un trait marquant influence tout), effet de récence (seules les dernières semaines comptent), tendance centrale (notes moyennes pour éviter les conflits), indulgence ou sévérité systématique, effet de similarité (préférer ceux qui nous ressemblent), stéréotypes (âge, sexe, origine) et effet de contraste (comparaison avec le précédent évalué).",
      keyRule:
        "Évaluer = juger les activités sur une période avec des critères explicites, connus à l’avance et appliqués à tous ; objectifs SMART ; entretien annuel en six temps ; se méfier des biais (halo, récence, tendance centrale, similarité, contraste…).",
      workedExample: {
        title: 'Rendre un objectif SMART',
        statement:
          "Un manager fixe à une chargée de recouvrement l’objectif : « Améliorer le recouvrement. » Pourquoi cet objectif n’est-il pas SMART, et comment le réécrire ?",
        methodSteps: [
          "Il n’est ni spécifique (quoi exactement ?), ni mesurable (de combien ?), ni défini dans le temps (pour quand ?).",
          "Réécriture : « Faire passer le taux de recouvrement des factures clients de 70 % à 80 % d’ici le 31 décembre, avec le nouveau logiciel de relance. »",
          "On vérifie qu’il est atteignable et réaliste avec les moyens donnés.",
        ],
        conclusion:
          "Un objectif SMART permet un bilan objectif à l’entretien suivant et limite les biais de l’évaluateur.",
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'L’évaluation',
          stepTitle: 'Définir l’évaluation du personnel et ses objectifs',
          paragraphText:
            "L’**évaluation du personnel** consiste à porter un jugement sur les activités d’un employé pendant une période déterminée, à partir de critères explicites et de normes établies.\n" +
            "• **Entreprise** : piloter, fonder les décisions RH, repérer les talents.\n" +
            "• **Manager** : fixer et suivre les objectifs, dialoguer.\n" +
            "• **Salarié** : savoir ce qu’on attend, être reconnu, exprimer ses souhaits.",
          visualSchema: FIG.objectifsEval,
          exercise: qcm(
            `${C5}_p3_q1`,
            "Pour le salarié, quel est l’un des intérêts de l’évaluation ?",
            [
              'Savoir ce que l’on attend de lui et obtenir une reconnaissance',
              'Choisir lui-même son salaire',
              'Éviter tout objectif pour l’année suivante',
              'Évaluer seul la performance globale de l’entreprise',
            ],
            0,
            "Le salarié y apprend ce que l’on attend de lui, obtient une reconnaissance et exprime ses souhaits d’évolution.",
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'propriete',
          stepBadge: 'Évaluateurs',
          stepTheme: 'Qui évalue',
          stepTitle: 'Connaître les personnes qui évaluent',
          paragraphText:
            "Cinq sources d’évaluation :\n" +
            "• **Supérieur hiérarchique** ; **comité** d’au moins trois personnes.\n" +
            "• **Collègues (pairs)** : souvent les plus en contact avec lui.\n" +
            "• **L’employé lui-même** : il connaît ses forces et ses faiblesses.\n" +
            "• **Subordonnés** : ils évaluent leurs cadres.",
          visualSchema: FIG.evaluateurs,
          exercise: trou(
            `${C5}_p3_q2`,
            "Quand le salarié remplit lui-même une grille sur ses forces et ses faiblesses, on parle d’___.",
            ['auto-évaluation', 'évaluation par les pairs', 'évaluation à 360°', 'incident critique'],
            0,
            "L’employé qui s’évalue lui-même pratique l’auto-évaluation.",
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'propriete',
          stepBadge: 'Critères',
          stepTheme: 'SMART',
          stepTitle: 'Choisir de bons critères et des objectifs SMART',
          paragraphText:
            "De bons critères sont liés au poste, observables, mesurables, connus à l’avance et appliqués à tous.\n" +
            "• **Quantitatifs** : chiffre d’affaires, délais, taux d’erreur.\n" +
            "• **Qualitatifs** : qualité, initiative, travail en équipe, relation client.\n" +
            "• **Objectifs SMART** : Spécifiques, Mesurables, Atteignables, Réalistes, définis dans le Temps.",
          visualSchema: FIG.smart,
          exercise: qcm(
            `${C5}_p3_q3`,
            "Lequel de ces objectifs est SMART ?",
            [
              'Être plus dynamique',
              'Vendre davantage',
              'Réduire de 15 % à 5 % le taux d’erreur de saisie des commandes d’ici fin juin',
              'Faire de son mieux toute l’année',
            ],
            2,
            "Il est spécifique (erreurs de saisie), mesurable (15 % à 5 %) et daté (fin juin) ; les autres sont vagues.",
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'propriete',
          stepBadge: 'Méthodes',
          stepTheme: 'Méthodes',
          stepTitle: 'Connaître les méthodes d’évaluation',
          paragraphText:
            "Les méthodes :\n" +
            "• **Notation** sur une échelle ; **classement** du meilleur au moins bon.\n" +
            "• **Incidents critiques** : faits marquants notés toute l’année.\n" +
            "• **Direction par objectifs** (P. Drucker) : objectifs négociés, bilan en fin de période.\n" +
            "• **Entretien annuel** ; **évaluation à 360°** : avis croisés ; **centre d’évaluation** : mises en situation.",
          visualSchema: FIG.methodesEval,
          exercise: qcm(
            `${C5}_p3_q4`,
            "Une cheffe de projet est évaluée par son supérieur, ses collègues, ses collaborateurs, deux clients et par elle-même. Quelle méthode est utilisée ?",
            ['La notation', 'Le classement', 'L’évaluation à 360°', 'Les incidents critiques'],
            2,
            "Les avis croisés de toutes les personnes qui travaillent avec le salarié, plus son autoévaluation, forment l’évaluation à 360°.",
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Entretien annuel',
          stepTitle: 'Conduire l’entretien annuel',
          paragraphText:
            "Six temps :\n" +
            "• **1. Préparation** : support reçu une à deux semaines avant.\n" +
            "• **2. Bilan** de la période écoulée.\n" +
            "• **3. Appréciation** des compétences : points forts, axes de progrès.\n" +
            "• **4. Objectifs** de la période suivante.\n" +
            "• **5. Formation** et souhaits d’évolution.\n" +
            "• **6. Synthèse et signature** : copie au salarié et aux RH.",
          visualSchema: FIG.entretien,
          exercise: vraiFaux(
            `${C5}_p3_q5`,
            "Vrai ou faux : à la fin de l’entretien annuel, chacun peut ajouter ses commentaires et le salarié reçoit une copie du compte rendu.",
            true,
            "La dernière étape est la synthèse et la signature : commentaires possibles, copie au salarié et transmission aux RH.",
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Biais',
          stepTitle: 'Reconnaître les biais de l’évaluateur',
          paragraphText:
            "Sept biais :\n" +
            "• **Halo** : un trait marquant influence tous les critères.\n" +
            "• **Récence** : seules les dernières semaines comptent.\n" +
            "• **Tendance centrale** : tout le monde a la moyenne.\n" +
            "• **Indulgence ou sévérité** systématique.\n" +
            "• **Similarité** et **stéréotypes** ; **contraste** avec le précédent évalué.",
          visualSchema: FIG.biais,
          exercise: qcm(
            `${C5}_p3_q6`,
            "Un manager attribue une très mauvaise note annuelle à un comptable à cause d’une erreur commise en novembre, en oubliant onze mois de bon travail. Quel biais commet-il ?",
            ['L’effet de halo', 'L’effet de récence', 'La tendance centrale', 'L’effet de similarité'],
            1,
            "Ne retenir que les faits des dernières semaines, c’est l’effet de récence.",
          ),
        },
        relierStep(
          7,
          'les biais d’évaluation',
          "Chaque biais fausse le jugement à sa façon.\nAvant de continuer, vérifie que tu sais relier chaque biais à sa définition, de tête.",
          relier(
            `${C5}_p3_relier`,
            "Évaluation : relie chaque biais à sa définition.",
            [
              ['Effet de halo', 'Un trait marquant colore tout'],
              ['Effet de récence', 'Seuls les faits récents comptent'],
              ['Tendance centrale', 'Tout le monde a la moyenne'],
              ['Effet de contraste', 'Comparer au précédent évalué'],
            ],
            "Halo, récence, tendance centrale et contraste sont quatre biais à connaître pour évaluer de façon juste.",
          ),
        ),
      ],
    }),

    // ------------------------------------------------------------------------
    makePoint({
      id: `${C5}_p4`,
      order: 4,
      title: 'La gestion des carrières',
      summary:
        "Définir la carrière et sa gestion, distinguer carrière objective et subjective, connaître les enjeux, les politiques de promotion, les outils de gestion des carrières et leurs limites.",
      conceptExplanation:
        "La carrière est la suite des postes, fonctions et situations professionnelles occupés par une personne au cours de sa vie active. La gestion des carrières est l’ensemble des politiques et pratiques par lesquelles l’organisation prévoit et accompagne l’évolution professionnelle de ses salariés, en conciliant ses besoins et leurs aspirations. La carrière objective se voit de l’extérieur (postes, promotions, salaire, statut) ; la carrière subjective est la manière dont la personne vit son parcours (satisfaction, sens, réussite perçue).\n\n" +
        "Enjeux pour l’entreprise : anticiper les besoins, pourvoir les postes clés en interne, fidéliser les talents, réduire le turnover et les coûts de recrutement. Pour le salarié : avoir des perspectives, progresser, être reconnu, développer son employabilité. Une carrière réussie ne passe pas forcément par une promotion : on peut rester au même poste et accroître ses compétences.\n\n" +
        "Deux politiques de promotion. La promotion au coup par coup ne se pose que lorsqu’un poste se libère ; l’urgence empêche souvent d’utiliser des outils d’évaluation, d’où des échecs. La promotion organisée s’appuie sur la gestion prévisionnelle et sur un système d’évaluation. Elle prend quatre formes : dans la catégorie (changer de poste ou de qualification en restant dans la même catégorie), de catégorie (un ouvrier devient agent de maîtrise, un agent de maîtrise devient cadre), de salaire (individualiser la rémunération d’un salarié très compétent quand aucun poste supérieur n’est disponible) et collective (accord entre l’entreprise et les syndicats pour tout un groupe). Les filières professionnelles indiquent les successions de postes qui permettent de progresser.\n\n" +
        "Les outils : la GPEC, les référentiels métiers et compétences, les aires de mobilité et passerelles (métiers proches), l’entretien professionnel (distinct de l’évaluation des résultats), le bilan de compétences, la revue des talents (people review), la matrice performance-potentiel (9-box), les plans de succession (remplaçants identifiés pour chaque poste clé), les viviers de hauts potentiels et la bourse de l’emploi interne (postes publiés aux salariés avant l’externe).\n\n" +
        "Limites liées à l’individu : mal se connaître, viser trop haut, perdre confiance, trop chercher l’argent ou la sécurité, remettre à plus tard, être indécis, trop émotif, avoir peur, être trop stressé. Limites liées à la hiérarchie : absence de soutien, sentiment que les efforts sont inutiles, absence d’information (contrat psychologique non respecté), changements technologiques mal accompagnés, structure pyramidale rigide où la rétrogradation est vue comme un handicap. Difficultés actuelles : plafonnement des carrières (structures plus plates), attentes des jeunes générations (sens, équilibre, évolution rapide), risques de favoritisme et de discrimination, peu d’outils dans les PME où la carrière dépend souvent du dirigeant.",
      keyRule:
        "Carrière objective (ce qui se voit) et subjective (ce qui se vit) ; promotion au coup par coup (risquée) ou organisée (dans la catégorie, de catégorie, de salaire, collective) ; outils clés : entretien professionnel, revue des talents, 9-box, plans de succession, bourse de l’emploi.",
      workedExample: {
        title: 'Choisir une forme de promotion',
        statement:
          "Une entreprise a trois cas : (1) une excellente technicienne n’a aucun poste supérieur disponible ; (2) un agent de maîtrise devient chef de service cadre ; (3) un accord avec les syndicats revalorise tous les techniciens de maintenance. Quelle forme de promotion organisée correspond à chaque cas ?",
        methodSteps: [
          "(1) Pas de poste supérieur : on individualise sa rémunération, c’est une promotion de salaire.",
          "(2) Passage d’agent de maîtrise à cadre : promotion de catégorie.",
          "(3) Accord collectif pour tout un groupe : promotion collective.",
        ],
        conclusion:
          "La promotion organisée offre plusieurs leviers, même quand aucun poste ne se libère.",
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'La carrière',
          stepTitle: 'Définir la carrière et sa gestion',
          paragraphText:
            "• **Carrière** : suite des postes, fonctions et situations professionnelles occupés au cours de la vie active.\n" +
            "• **Gestion des carrières** : politiques et pratiques par lesquelles l’organisation prévoit et accompagne l’évolution de ses salariés, en conciliant ses besoins et leurs aspirations.\n" +
            "• **Objective** (postes, salaire, statut) ou **subjective** (satisfaction, sens, réussite perçue).",
          visualSchema: FIG.carriere,
          exercise: trou(
            `${C5}_p4_q1`,
            "La manière dont une personne vit et interprète son parcours, en termes de sens et de satisfaction, est sa carrière ___.",
            ['subjective', 'objective', 'collective', 'statutaire'],
            0,
            "La carrière subjective est vécue par la personne ; la carrière objective est visible de l’extérieur.",
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'propriete',
          stepBadge: 'Enjeux',
          stepTheme: 'Deux bénéficiaires',
          stepTitle: 'Connaître les enjeux de la gestion des carrières',
          paragraphText:
            "• **Entreprise** : anticiper les besoins, pourvoir les postes clés en interne, fidéliser les talents, réduire le turnover et les coûts de recrutement.\n" +
            "• **Salarié** : perspectives, progression, reconnaissance, employabilité.\n" +
            "• Une carrière réussie ne passe pas forcément par une promotion.",
          exercise: vraiFaux(
            `${C5}_p4_q2`,
            "Vrai ou faux : on peut réussir sa carrière en restant au même poste, en développant ses compétences, sans jamais être promu.",
            true,
            "Le cours le souligne : une personne peut acquérir et accroître ses compétences et réussir sa carrière sans promotion.",
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'propriete',
          stepBadge: 'Promotion',
          stepTheme: 'Promotion organisée',
          stepTitle: 'Distinguer les formes de promotion',
          paragraphText:
            "• **Au coup par coup** : seulement quand un poste se libère ; l’urgence fait souvent oublier les outils d’évaluation.\n" +
            "• **Organisée** (GPEC et évaluation) :\n" +
            "  – **dans la catégorie** ; – **de catégorie** (ouvrier → agent de maîtrise → cadre) ;\n" +
            "  – **de salaire** (pas de poste supérieur) ; – **collective** (accord avec les syndicats).",
          visualSchema: FIG.promotions,
          exercise: qcm(
            `${C5}_p4_q3`,
            "Un ouvrier qualifié devient agent de maîtrise après une évaluation prévue dans le plan de carrière. De quelle promotion s’agit-il ?",
            ['Promotion dans la catégorie', 'Promotion de catégorie', 'Promotion de salaire', 'Promotion collective'],
            1,
            "Passer d’ouvrier à agent de maîtrise, c’est changer de catégorie.",
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'propriete',
          stepBadge: 'Outils',
          stepTheme: 'Outils',
          stepTitle: 'Connaître les outils de gestion des carrières',
          paragraphText:
            "Les principaux outils :\n" +
            "• **Aires de mobilité** : métiers proches entre lesquels évoluer.\n" +
            "• **Entretien professionnel** : parcours et projet, distinct de l’évaluation des résultats ; **bilan de compétences**.\n" +
            "• **Revue des talents** et **matrice 9-box** (performance et potentiel).\n" +
            "• **Plans de succession**, **viviers de hauts potentiels**, **bourse de l’emploi interne**.",
          visualSchema: FIG.outilsCarriere,
          exercise: qcm(
            `${C5}_p4_q4`,
            "Une entreprise identifie dès maintenant deux remplaçants possibles pour son directeur financier, qui partira dans trois ans. Quel outil utilise-t-elle ?",
            ['La bourse de l’emploi interne', 'Le plan de succession', 'Le bilan de compétences', 'L’aire de mobilité'],
            1,
            "Identifier à l’avance un ou plusieurs remplaçants pour chaque poste clé, c’est le plan de succession.",
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'exemple',
          stepBadge: 'Application',
          stepTheme: 'Matrice 9-box',
          stepTitle: 'Lire une matrice performance-potentiel',
          paragraphText:
            "La matrice 9-box classe les salariés selon leur **performance** et leur **potentiel**. En simplifiant en quatre zones :\n" +
            "• **Fort potentiel, forte performance** : talents à préparer aux postes clés.\n" +
            "• **Faible potentiel, forte performance** : experts à fidéliser dans leur poste.\n" +
            "• **Fort potentiel, faible performance** : accompagner, recadrer.\n" +
            "• **Faible potentiel, faible performance** : plan d’amélioration.",
          visualSchema: FIG.ninebox,
          exercise: qcm(
            `${C5}_p4_q5`,
            "Lors de la revue des talents, une ingénieure dépasse tous ses objectifs et montre une forte capacité à prendre des responsabilités plus larges. Quelle orientation est la plus logique ?",
            [
              'Un plan d’amélioration de la performance',
              'La préparer à un poste clé, par exemple dans un vivier de hauts potentiels',
              'La rétrograder pour équilibrer l’équipe',
              'Ne rien changer, car la matrice ne sert qu’à noter',
            ],
            1,
            "Forte performance et fort potentiel : c’est un talent à préparer aux postes clés.",
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'piege',
          stepBadge: 'Limites',
          stepTheme: 'Limites',
          stepTitle: 'Connaître les limites de la gestion des carrières',
          paragraphText:
            "• **Côté individu** : mal se connaître, viser trop haut, perdre confiance, remettre à plus tard, être indécis, avoir peur, être trop stressé.\n" +
            "• **Côté hiérarchie** : absence de soutien et d’information, structure pyramidale rigide.\n" +
            "• **Aujourd’hui** : plafonnement des carrières, attentes des jeunes générations, risques de favoritisme, peu d’outils dans les PME.",
          exercise: qcm(
            `${C5}_p4_q6`,
            "Dans une entreprise aux structures de plus en plus plates, il y a peu de postes de direction à pourvoir. Quelle difficulté actuelle de la gestion des carrières cela illustre-t-il ?",
            ['Le plafonnement des carrières', 'La promotion collective', 'L’effet de halo', 'La formation inter-entreprises'],
            0,
            "Des structures plus plates offrent moins de postes de direction : c’est le plafonnement des carrières.",
          ),
        },
        relierStep(
          7,
          'les outils de carrière',
          "Chaque outil de carrière répond à un besoin.\nAvant de continuer, vérifie que tu sais relier chaque outil à son rôle, de tête.",
          relier(
            `${C5}_p4_relier`,
            "Carrières : relie chaque outil à son rôle.",
            [
              ['Plan de succession', 'Remplaçants prévus pour un poste clé'],
              ['Bourse de l’emploi interne', 'Postes publiés d’abord aux salariés'],
              ['Matrice 9-box', 'Croiser performance et potentiel'],
              ['Aires de mobilité', 'Métiers proches pour évoluer'],
            ],
            "Succession, bourse de l’emploi, 9-box et aires de mobilité aident à prévoir et accompagner les carrières.",
          ),
        ),
      ],
    }),
  ],
};

// ==========================================================================
// CHAPITRE 6 : LA GRH DIGITALE
// ==========================================================================
export const MANAGEMENT_GRH_CH6: CurriculumChapter = {
  id: C6,
  subjectId: 'lmd_management_grh',
  gradeLevel: 'lmd_entd_l2',
  order: 6,
  title: 'Chapitre 6 — La gestion des ressources humaines digitale',
  summary:
    "Définir la GRH digitale et ses notions voisines, connaître ses enjeux et le SIRH, les outils du recrutement, de la formation, de l’évaluation et de la communication en ligne, le pilotage par les données et l’IA, les nouvelles formes de travail, le projet de digitalisation et la protection des données.",
  contentVersion: 2,
  source: 'ENTD L2 — Management et gestion des ressources humaines, chapitre 6',
  points: [
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C6}_p1`,
      order: 1,
      title: 'La GRH digitale et le SIRH',
      summary:
        "Définir la e-GRH, la distinguer de l’informatisation, du SIRH et de la transformation digitale, connaître ses cinq enjeux, les modules du SIRH et le portail en libre-service.",
      conceptExplanation:
        "La transformation digitale touche toutes les fonctions de l’entreprise, y compris la GRH : recrutement en ligne, logiciels de paie, formation à distance, entretiens dématérialisés, analyse des données du personnel. La GRH digitale (e-GRH) désigne l’utilisation des technologies numériques pour réaliser, transformer et piloter les activités RH, au service des salariés, des managers et de la direction. Elle ne se limite pas à informatiser des tâches : elle modifie le rôle de la fonction RH, la relation entre l’entreprise et ses salariés, et les compétences attendues.\n\n" +
        "Quatre notions à distinguer. L’informatisation de la GRH automatise des tâches administratives existantes (paie, fichier du personnel). Le SIRH (système d’information RH) est l’ensemble des logiciels, bases de données et procédures qui gèrent l’information RH. La GRH digitale transforme les processus et la relation RH grâce au numérique (self-service, mobilité, données, réseaux sociaux). La transformation digitale est le changement global de l’organisation, de ses métiers et de sa culture sous l’effet du numérique.\n\n" +
        "Cinq enjeux : efficacité (moins de tâches administratives, d’erreurs et de délais), qualité de service (accès rapide des salariés à leurs bulletins, congés, formations), aide à la décision (indicateurs fiables en temps réel), attractivité (marque employeur auprès des jeunes diplômés), repositionnement de la fonction RH (plus de temps pour le conseil, le changement et la stratégie).\n\n" +
        "Le SIRH est le socle de la GRH digitale : il centralise les données du personnel et alimente les autres outils. Ses modules : gestion administrative (dossier, contrats, absences, congés), paie (salaires, cotisations sociales, impôts sur salaires, déclarations), gestion des temps et activités (pointage, horaires, heures supplémentaires, planning), recrutement (offres, suivi des candidatures), formation (plan, inscriptions, coûts), talents et carrières (entretiens, compétences, mobilité, succession), reporting (tableaux de bord, bilan social, indicateurs). Beaucoup d’entreprises ajoutent un portail en libre-service (self-service) où le salarié consulte et modifie certaines informations, pose des questions et télécharge des documents après validation du manager.",
      keyRule:
        "e-GRH = numérique pour réaliser, transformer et piloter la GRH (plus qu’informatiser) ; le SIRH, socle qui centralise les données, a sept modules : administration, paie, temps, recrutement, formation, talents, reporting.",
      workedExample: {
        title: 'Rattacher des besoins aux modules du SIRH',
        statement:
          "Une entreprise veut (1) calculer automatiquement les heures supplémentaires à partir du pointage ; (2) suivre le budget de son plan de formation ; (3) produire chaque trimestre un tableau de bord sur l’absentéisme ; (4) laisser les salariés télécharger eux-mêmes leurs attestations. Quel module ou quel dispositif répond à chaque besoin ?",
        methodSteps: [
          "(1) Pointage et heures supplémentaires : module de gestion des temps et activités.",
          "(2) Budget du plan de formation : module formation.",
          "(3) Tableau de bord d’absentéisme : module reporting.",
          "(4) Téléchargement par le salarié : portail en libre-service.",
        ],
        conclusion:
          "Le SIRH centralise les données ; chaque module les exploite pour un besoin précis.",
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'La e-GRH',
          stepTitle: 'Définir la GRH digitale',
          paragraphText:
            "La **GRH digitale** (e-GRH) est l’utilisation des technologies numériques pour réaliser, transformer et piloter les activités RH, au service des salariés, des managers et de la direction.\n" +
            "• **Plus qu’informatiser** : elle change le rôle de la fonction RH, la relation avec les salariés et les compétences attendues.",
          exercise: qcm(
            `${C6}_p1_q1`,
            "Quelle définition correspond à la GRH digitale ?",
            [
              'L’achat d’ordinateurs pour le service RH',
              'L’utilisation des technologies numériques pour réaliser, transformer et piloter les activités RH',
              'La suppression du service RH au profit d’un logiciel',
              'La publication d’offres d’emploi dans la presse écrite',
            ],
            1,
            "La e-GRH utilise le numérique pour réaliser, transformer et piloter la GRH, au service de tous les acteurs.",
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'propriete',
          stepBadge: 'Notions',
          stepTheme: 'Quatre notions',
          stepTitle: 'Distinguer informatisation, SIRH, GRH digitale et transformation digitale',
          paragraphText:
            "Du plus précis au plus large :\n" +
            "• **Informatisation** : automatiser des tâches existantes (paie, fichier du personnel).\n" +
            "• **SIRH** : logiciels, bases de données et procédures qui gèrent l’information RH.\n" +
            "• **GRH digitale** : transformer les processus et la relation RH (self-service, mobilité, données).\n" +
            "• **Transformation digitale** : changement global de l’organisation et de sa culture.",
          visualSchema: FIG.notions,
          exercise: trou(
            `${C6}_p1_q2`,
            "L’ensemble des logiciels, bases de données et procédures qui gèrent l’information RH s’appelle le ___.",
            ['SIRH', 'MOOC', 'ERP commercial', 'bilan social'],
            0,
            "Le SIRH (système d’information RH) gère l’information RH ; c’est le socle de la GRH digitale.",
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'propriete',
          stepBadge: 'Enjeux',
          stepTheme: 'Cinq enjeux',
          stepTitle: 'Connaître les enjeux de la GRH digitale',
          paragraphText:
            "Cinq enjeux :\n" +
            "• **Efficacité** : moins de tâches administratives, d’erreurs et de délais.\n" +
            "• **Qualité de service** : accès rapide des salariés à leurs informations.\n" +
            "• **Aide à la décision** : indicateurs fiables en temps réel.\n" +
            "• **Attractivité** : marque employeur auprès des jeunes diplômés.\n" +
            "• **Repositionnement** : plus de temps pour le conseil et la stratégie.",
          visualSchema: FIG.enjeuxDigit,
          exercise: qcm(
            `${C6}_p1_q3`,
            "Grâce au nouveau SIRH, la DRH passe moins de temps à saisir des congés et davantage à conseiller les managers sur leurs équipes. Quel enjeu est atteint ?",
            ['L’attractivité', 'Le repositionnement de la fonction RH', 'La compétitivité externe des salaires', 'La réduction des effectifs'],
            1,
            "Libérer du temps administratif pour le conseil et la stratégie, c’est le repositionnement de la fonction RH.",
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'definition',
          stepBadge: 'SIRH',
          stepTheme: 'Modules',
          stepTitle: 'Connaître les modules du SIRH',
          paragraphText:
            "Sept modules :\n" +
            "• **Gestion administrative** : dossier, contrats, absences, congés.\n" +
            "• **Paie** : salaires, cotisations sociales, impôts sur salaires.\n" +
            "• **Temps et activités** : pointage, horaires, heures supplémentaires, planning.\n" +
            "• **Recrutement**, **formation**, **talents et carrières**.\n" +
            "• **Reporting** : tableaux de bord, bilan social, indicateurs.",
          visualSchema: FIG.sirh,
          exercise: qcm(
            `${C6}_p1_q4`,
            "Quel module du SIRH gère le pointage des salariés, leurs horaires et le planning des équipes ?",
            ['Le module paie', 'Le module gestion des temps et activités', 'Le module recrutement', 'Le module reporting'],
            1,
            "Pointage, horaires, heures supplémentaires et planning relèvent du module gestion des temps et activités.",
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'exemple',
          stepBadge: 'Application',
          stepTheme: 'Libre-service',
          stepTitle: 'Comprendre le portail en libre-service',
          paragraphText:
            "Le **portail en libre-service** (self-service) permet au salarié :\n" +
            "• de consulter et modifier certaines informations le concernant ;\n" +
            "• de poser des questions ;\n" +
            "• de télécharger certains documents, après validation du manager.",
          exercise: vraiFaux(
            `${C6}_p1_q5`,
            "Vrai ou faux : grâce à un portail en libre-service, un salarié peut télécharger certains documents le concernant sans passer à chaque fois par le bureau RH.",
            true,
            "Le self-service donne au salarié un accès direct à ses informations et à certains documents, après validation du manager.",
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Informatiser ≠ digitaliser',
          stepTitle: 'Ne pas réduire la GRH digitale à l’informatisation',
          paragraphText:
            "Informatiser, c’est automatiser des tâches existantes.\n" +
            "Digitaliser la GRH, c’est aussi transformer :\n" +
            "• **la relation** : self-service, mobilité, réseaux sociaux ;\n" +
            "• **le rôle de la fonction RH** : plus de conseil et de pilotage par les données ;\n" +
            "• **les compétences** attendues de chacun.",
          exercise: vraiFaux(
            `${C6}_p1_q6`,
            "Vrai ou faux : la GRH digitale se résume à faire calculer la paie par un logiciel.",
            false,
            "Calculer la paie par logiciel est de l’informatisation ; la GRH digitale transforme aussi la relation RH, le rôle de la fonction et les compétences.",
          ),
        },
        relierStep(
          7,
          'les modules du SIRH',
          "Chaque module du SIRH a sa fonction.\nAvant de continuer, vérifie que tu sais relier chaque module à sa fonction, de tête.",
          relier(
            `${C6}_p1_relier`,
            "SIRH : relie chaque module à sa fonction.",
            [
              ['Paie', 'Salaires et cotisations sociales'],
              ['Temps et activités', 'Pointage et heures supplémentaires'],
              ['Talents et carrières', 'Entretiens, mobilité, succession'],
              ['Reporting', 'Tableaux de bord et bilan social'],
            ],
            "Le SIRH centralise les données ; chaque module les exploite pour une activité RH précise.",
          ),
        ),
      ],
    }),

    // ------------------------------------------------------------------------
    makePoint({
      id: `${C6}_p2`,
      order: 2,
      title: 'Recruter, former, évaluer et communiquer en ligne',
      summary:
        "Connaître les outils du recrutement digital, de la formation digitale, de l’évaluation en ligne, de la communication interne, et la marque employeur digitale.",
      conceptExplanation:
        "Le recrutement est l’une des premières activités RH passées au numérique. Ses outils : sites carrières et plateformes d’emploi pour publier les offres, réseaux sociaux professionnels et généralistes pour chercher des profils et diffuser les offres, logiciels de suivi des candidatures (ATS) pour trier les CV, gérer les étapes et communiquer avec les candidats, tests en ligne et entretiens vidéo en direct ou différés, cooptation numérique (les salariés recommandent des candidats via une application).\n\n" +
        "La formation digitale (digital learning) utilise : l’e-learning (modules en ligne suivis à son rythme), la classe virtuelle (formation à distance en direct avec un formateur), le MOOC (cours en ligne ouvert à un large public), le mobile learning (contenus courts sur smartphone), la plateforme LMS (logiciel qui diffuse les formations et suit la progression des apprenants), les serious games et la réalité virtuelle (apprendre par le jeu et la simulation).\n\n" +
        "L’évaluation et la gestion des talents passent aussi en ligne : campagnes d’entretiens annuels dématérialisées avec circuit de validation, feedback continu par application, évaluation à 360° en ligne (plus simple à organiser et à anonymiser), cartographie des compétences, revue des talents et plans de succession dans le SIRH. La fonction RH obtient ainsi une vue d’ensemble des compétences et des potentiels.\n\n" +
        "La communication interne change : intranets et réseaux sociaux d’entreprise pour informer et faire participer, outils collaboratifs (messagerie instantanée, visioconférence, partage de documents), parcours d’intégration digitalisé (onboarding : documents, vidéos d’accueil et formations disponibles avant même l’arrivée), enquêtes de climat social en ligne, courtes et fréquentes.\n\n" +
        "La marque employeur est l’image de l’entreprise en tant qu’employeur, auprès des candidats et des salariés. Elle se construit en grande partie en ligne : site carrières, réseaux sociaux, témoignages de salariés, avis publiés sur les plateformes d’évaluation des employeurs.",
      keyRule:
        "Recrutement digital (sites, réseaux, ATS, vidéo, cooptation numérique), digital learning (e-learning, classe virtuelle, MOOC, mobile learning, LMS), évaluation en ligne (360°, feedback continu), onboarding digitalisé, marque employeur construite en ligne.",
      workedExample: {
        title: 'Équiper une entreprise qui recrute beaucoup',
        statement:
          "Une entreprise de services recrute 80 jeunes diplômés par an et veut les rendre opérationnels vite. Proposer un outil numérique pour (1) trier les candidatures, (2) accueillir les recrues avant leur arrivée, (3) les former aux produits sur leur téléphone, (4) soigner sa réputation auprès des candidats.",
        methodSteps: [
          "(1) Un logiciel de suivi des candidatures (ATS) pour trier et gérer les étapes.",
          "(2) Un parcours d’onboarding digitalisé : documents, vidéos d’accueil, premières formations.",
          "(3) Du mobile learning : contenus courts sur smartphone, suivis dans une plateforme LMS.",
          "(4) Un site carrières et des témoignages de salariés sur les réseaux : la marque employeur.",
        ],
        conclusion:
          "Chaque étape du parcours du salarié a son outil numérique, mais l’ensemble doit rester cohérent et piloté par la fonction RH.",
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'propriete',
          stepBadge: 'Recrutement',
          stepTheme: 'E-recrutement',
          stepTitle: 'Connaître les outils du recrutement digital',
          paragraphText:
            "Les outils du **e-recrutement** :\n" +
            "• **Sites carrières et plateformes d’emploi** : publier les offres.\n" +
            "• **Réseaux sociaux** : chercher des profils, diffuser.\n" +
            "• **ATS** : trier les CV, gérer les étapes, communiquer.\n" +
            "• **Tests en ligne et entretiens vidéo** : en direct ou différés.\n" +
            "• **Cooptation numérique** : recommander via une application.",
          visualSchema: FIG.eRecrut,
          exercise: qcm(
            `${C6}_p2_q1`,
            "Dans une entreprise, les salariés recommandent des candidats de leur entourage directement depuis une application interne. De quel outil s’agit-il ?",
            ['L’entretien vidéo différé', 'La cooptation numérique', 'Le MOOC', 'Le bilan social'],
            1,
            "Recommander des candidats via une application, c’est la cooptation numérique.",
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'propriete',
          stepBadge: 'Formation',
          stepTheme: 'Digital learning',
          stepTitle: 'Connaître les outils de la formation digitale',
          paragraphText:
            "Les outils du **digital learning** :\n" +
            "• **E-learning** : modules en ligne, à son rythme.\n" +
            "• **Classe virtuelle** : à distance, en direct, avec un formateur.\n" +
            "• **MOOC** : cours ouvert à un large public.\n" +
            "• **Mobile learning** : contenus courts sur smartphone.\n" +
            "• **Plateforme LMS** : diffuse et suit les formations.\n" +
            "• **Serious games, réalité virtuelle** : apprendre en simulant.",
          visualSchema: FIG.learning,
          exercise: trou(
            `${C6}_p2_q2`,
            "Une formation à distance, en direct, avec un formateur qui anime la séance, s’appelle une ___.",
            ['classe virtuelle', 'plateforme LMS', 'bourse de l’emploi', 'cooptation'],
            0,
            "La classe virtuelle se déroule à distance mais en direct, avec un formateur.",
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'exemple',
          stepBadge: 'Application',
          stepTheme: 'LMS',
          stepTitle: 'Reconnaître le rôle d’une plateforme LMS',
          paragraphText:
            "La **plateforme LMS** est le logiciel qui :\n" +
            "• diffuse les formations (e-learning, vidéos, quiz) ;\n" +
            "• suit la progression de chaque apprenant ;\n" +
            "• permet à la fonction RH de savoir qui a suivi quoi.",
          exercise: qcm(
            `${C6}_p2_q3`,
            "Le responsable formation veut savoir quels salariés ont terminé le module obligatoire sur la cybersécurité et avec quel score. Quel outil lui donne ces informations ?",
            ['Un MOOC public', 'La plateforme LMS', 'L’intranet', 'Le logiciel de paie'],
            1,
            "La plateforme LMS diffuse les formations et suit la progression des apprenants.",
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'propriete',
          stepBadge: 'Évaluation',
          stepTheme: 'Talents en ligne',
          stepTitle: 'Évaluer et suivre les talents en ligne',
          paragraphText:
            "Les outils numériques de l’évaluation :\n" +
            "• **Entretiens annuels dématérialisés**, avec circuit de validation.\n" +
            "• **Feedback continu** par application.\n" +
            "• **360° en ligne** : plus simple à organiser et à anonymiser.\n" +
            "• **Cartographie des compétences, revue des talents, plans de succession** dans le SIRH.",
          exercise: vraiFaux(
            `${C6}_p2_q4`,
            "Vrai ou faux : une évaluation à 360° réalisée en ligne est plus simple à organiser et à anonymiser qu’une évaluation sur papier.",
            true,
            "Le cours le souligne : en ligne, le 360° est plus simple à organiser et à anonymiser.",
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'propriete',
          stepBadge: 'Communication',
          stepTheme: 'Expérience collaborateur',
          stepTitle: 'Communiquer avec les salariés et les intégrer en ligne',
          paragraphText:
            "La communication interne numérique :\n" +
            "• **Intranets et réseaux sociaux d’entreprise** : informer, partager, faire participer.\n" +
            "• **Outils collaboratifs** : messagerie, visioconférence, partage de documents.\n" +
            "• **Onboarding digitalisé** : documents, vidéos d’accueil et formations disponibles avant l’arrivée.\n" +
            "• **Enquêtes de climat social** en ligne, courtes et fréquentes.",
          visualSchema: FIG.comInterne,
          exercise: qcm(
            `${C6}_p2_q5`,
            "Une semaine avant son premier jour, une nouvelle recrue reçoit un accès à des vidéos d’accueil, au livret de l’entreprise et à une première formation en ligne. Comment appelle-t-on ce dispositif ?",
            ['Un parcours d’intégration digitalisé (onboarding)', 'Une enquête de climat social', 'Un plan de succession', 'Une évaluation à 360°'],
            0,
            "Mettre documents, vidéos et formations à disposition avant même l’arrivée, c’est l’onboarding digitalisé.",
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'definition',
          stepBadge: 'Marque employeur',
          stepTheme: 'Marque employeur',
          stepTitle: 'Définir la marque employeur digitale',
          paragraphText:
            "La **marque employeur** est l’image de l’entreprise en tant qu’employeur, auprès des candidats et des salariés.\n" +
            "Elle se construit en grande partie en ligne : site carrières, réseaux sociaux, témoignages de salariés, avis sur les plateformes d’évaluation des employeurs.",
          exercise: trou(
            `${C6}_p2_q6`,
            "L’image de l’entreprise en tant qu’employeur, construite notamment par les avis de salariés en ligne, s’appelle la marque ___.",
            ['employeur', 'commerciale', 'déposée', 'produit'],
            0,
            "La marque employeur est l’image de l’entreprise comme employeur, auprès des candidats et des salariés.",
          ),
        },
        relierStep(
          7,
          'les outils en ligne',
          "Chaque outil numérique sert une activité RH.\nAvant de continuer, vérifie que tu sais relier chaque outil à son usage, de tête.",
          relier(
            `${C6}_p2_relier`,
            "GRH digitale : relie chaque outil à son usage.",
            [
              ['ATS', 'Trier les candidatures'],
              ['Classe virtuelle', 'Former à distance en direct'],
              ['Onboarding digitalisé', 'Accueillir avant l’arrivée'],
              ['Site carrières', 'Construire la marque employeur'],
            ],
            "Recrutement, formation, intégration et attractivité ont chacun leurs outils numériques.",
          ),
        ),
      ],
    }),

    // ------------------------------------------------------------------------
    makePoint({
      id: `${C6}_p3`,
      order: 3,
      title: 'Données, IA, télétravail et projet de digitalisation',
      summary:
        "Connaître les quatre niveaux du pilotage par les données, calculer un taux de rotation, situer l’IA en RH et ses limites, les nouvelles formes de travail, les étapes d’un projet de digitalisation RH, la protection des données et les obstacles.",
      conceptExplanation:
        "La digitalisation produit beaucoup de données sur le personnel : effectifs, absences, salaires, formations, évaluations, départs. Le pilotage par les données les analyse pour comprendre les phénomènes RH et décider sur des faits. Quatre niveaux d’analyse : descriptif (que s’est-il passé ? le taux d’absentéisme par service), diagnostique (pourquoi ? le lien entre absentéisme et charge de travail), prédictif (que va-t-il se passer ? les salariés à risque élevé de départ), prescriptif (que faut-il faire ? les actions de fidélisation recommandées). Indicateurs suivis : effectifs, turnover, absentéisme, masse salariale, coût et délai de recrutement, taux d’accès à la formation, engagement.\n\n" +
        "Le taux de rotation (turnover) se calcule souvent ainsi : taux = [(entrées + sorties) ÷ 2] ÷ effectif moyen × 100. Exemple : 10 entrées, 14 sorties, effectif moyen de 200 ; (10 + 14) ÷ 2 = 12 ; 12 ÷ 200 = 6 %.\n\n" +
        "L’intelligence artificielle désigne des logiciels capables d’analyser des données, de reconnaître des situations et de produire des réponses ou des textes. En RH, elle sert au recrutement (présélection des CV, chatbots pour les candidats), à la formation (parcours personnalisés), à l’administration (assistants qui répondent sur les congés et la paie), à la rédaction (offres, fiches de poste, supports grâce à l’IA générative) et à la prévision (départs, besoins, absentéisme). Ses limites : biais algorithmiques (un algorithme entraîné sur des données passées peut reproduire des discriminations de sexe, d’âge, d’origine ou d’école), opacité (difficile d’expliquer pourquoi un candidat a été écarté), qualité des données (des données erronées produisent des décisions erronées), responsabilité (la décision finale doit rester humaine et justifiable).\n\n" +
        "Le travail s’organise autrement : télétravail total ou partiel, travail hybride, travail nomade (chez un client, en coworking), plateformes de travailleurs indépendants, management à distance par les objectifs et les résultats. Pour le salarié : moins de transport, autonomie, mais risques d’isolement, de surcharge et de brouillage entre vie professionnelle et privée. Pour l’entreprise : économies de locaux, accès à des talents éloignés, mais cohésion plus difficile et besoins d’équipements, de connexion et de sécurité. Les compétences évoluent : compétences numériques de tous, soft skills (autonomie, adaptabilité, communication à distance, apprentissage continu) et nouveaux métiers RH (responsable SIRH, analyste de données RH, chargé de marque employeur, concepteur de formations digitales).\n\n" +
        "Digitaliser la GRH est un projet en sept étapes : diagnostiquer l’existant, définir les objectifs et priorités, choisir la solution (logiciel acheté, abonnement en ligne SaaS ou développement spécifique) avec un cahier des charges, fiabiliser et migrer les données, tester puis déployer par étapes ou sur un site pilote, former et accompagner les utilisateurs, évaluer et améliorer en continu.\n\n" +
        "Les données RH sont personnelles, parfois sensibles (santé, sanctions, rémunération). La loi sur la protection des données à caractère personnel, contrôlée par une autorité de protection, impose notamment à l’employeur de collecter seulement les données nécessaires pour une finalité précise, d’informer salariés et candidats, d’accomplir les formalités auprès de l’autorité, de sécuriser les données et d’en limiter l’accès, et de respecter les droits d’accès, de rectification et d’opposition. Obstacles et risques : résistance au changement, fracture numérique (âge, études, poste), coût, cybersécurité (piratage, fuite, rançongiciels), déshumanisation de la relation RH, surveillance excessive des salariés.",
      keyRule:
        "Données RH : descriptif, diagnostique, prédictif, prescriptif ; taux de rotation = [(entrées + sorties) ÷ 2] ÷ effectif moyen × 100 ; l’IA aide mais la décision reste humaine ; un projet de digitalisation suit sept étapes et respecte la protection des données personnelles.",
      workedExample: {
        title: 'Calculer et interpréter un taux de rotation',
        statement:
          "Une entreprise de 300 salariés en moyenne a enregistré 24 embauches et 36 départs dans l’année. Son tableau de bord prédictif signale par ailleurs que 15 développeurs présentent un risque élevé de départ. Calculer le taux de rotation et proposer une démarche.",
        methodSteps: [
          "Moyenne des mouvements : (24 + 36) ÷ 2 = 30.",
          "Taux de rotation : 30 ÷ 300 = 0,1, soit 10 %.",
          "Passer au niveau prescriptif : actions de fidélisation pour les 15 développeurs (entretien, parcours de carrière, rémunération), décidées par des humains et sans données excessives.",
        ],
        conclusion:
          "Les données éclairent la décision ; la fonction RH garde la responsabilité des actions et respecte la vie privée des salariés.",
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'propriete',
          stepBadge: 'Données',
          stepTheme: 'Quatre niveaux',
          stepTitle: 'Connaître les niveaux du pilotage par les données',
          paragraphText:
            "Quatre niveaux d’analyse :\n" +
            "• **Descriptif** : que s’est-il passé ? (absentéisme par service)\n" +
            "• **Diagnostique** : pourquoi ? (lien avec la charge de travail)\n" +
            "• **Prédictif** : que va-t-il se passer ? (risque de départ)\n" +
            "• **Prescriptif** : que faut-il faire ? (actions de fidélisation)",
          visualSchema: FIG.analytics,
          exercise: qcm(
            `${C6}_p3_q1`,
            "Un outil d’analyse estime quels commerciaux risquent de quitter l’entreprise dans les six prochains mois. À quel niveau d’analyse se situe-t-il ?",
            ['Descriptif', 'Diagnostique', 'Prédictif', 'Prescriptif'],
            2,
            "Anticiper ce qui va se passer (ici des départs), c’est le niveau prédictif.",
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'exemple',
          stepBadge: 'Calcul',
          stepTheme: 'Taux de rotation',
          stepTitle: 'Calculer un taux de rotation du personnel',
          paragraphText:
            "**Taux de rotation = [(entrées + sorties) ÷ 2] ÷ effectif moyen × 100.**\n" +
            "• **Exemple** : 10 entrées, 14 sorties, effectif moyen 200 : (10 + 14) ÷ 2 = 12 ; 12 ÷ 200 = 6 %.\n" +
            "• Un taux élevé signale des départs nombreux, coûteux en recrutement et en intégration.",
          visualSchema: FIG.rotation,
          exercise: qcm(
            `${C6}_p3_q2`,
            "À toi : une entreprise compte en moyenne 250 salariés ; elle a enregistré 18 entrées et 22 sorties dans l’année. Quel est son taux de rotation ?",
            ['4 %', '8 %', '16 %', '20 %'],
            1,
            "(18 + 22) ÷ 2 = 20 ; 20 ÷ 250 = 0,08, soit 8 %.",
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'piege',
          stepBadge: 'IA',
          stepTheme: 'Limites des algorithmes',
          stepTitle: 'Utiliser l’IA en RH sans oublier ses limites',
          paragraphText:
            "• **Usages** : présélection des CV, chatbots, parcours de formation personnalisés, assistants RH, rédaction d’offres, prévision des départs.\n" +
            "• **Limites** :\n" +
            "  – **biais** : entraîné sur le passé, l’algorithme peut reproduire des discriminations ;\n" +
            "  – **opacité** ; – **qualité des données** ;\n" +
            "  – **responsabilité** : la décision finale reste humaine et justifiable.",
          visualSchema: FIG.ia,
          exercise: vraiFaux(
            `${C6}_p3_q3`,
            "Vrai ou faux : un algorithme de tri des CV entraîné sur les recrutements passés de l’entreprise est forcément neutre, puisque c’est une machine.",
            false,
            "Entraîné sur des données passées, il peut reproduire les discriminations de ces données (sexe, âge, origine, école) : c’est le biais algorithmique.",
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'propriete',
          stepBadge: 'Travail',
          stepTheme: 'Nouvelles formes',
          stepTitle: 'Connaître les nouvelles formes d’organisation du travail',
          paragraphText:
            "• **Formes** : télétravail, travail hybride, travail nomade, plateformes d’indépendants, management à distance par les objectifs.\n" +
            "• **Salarié** : moins de transport, autonomie ; mais isolement, surcharge, vie privée brouillée.\n" +
            "• **Entreprise** : économies de locaux, talents éloignés ; mais cohésion fragile, équipements et sécurité.\n" +
            "• **Nouveaux métiers RH** : responsable SIRH, analyste de données RH, chargé de marque employeur.",
          visualSchema: FIG.teletravail,
          exercise: qcm(
            `${C6}_p3_q4`,
            "Parmi ces effets du télétravail, lequel est un risque pour le salarié ?",
            [
              'L’économie de locaux',
              'L’accès à des talents éloignés',
              'Le brouillage entre vie professionnelle et vie privée',
              'La baisse du temps de transport',
            ],
            2,
            "Le brouillage des temps de vie est un risque pour le salarié ; l’économie de locaux et les talents éloignés profitent à l’entreprise.",
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Projet',
          stepTitle: 'Mener un projet de digitalisation RH',
          paragraphText:
            "Acheter un logiciel ne suffit pas. Sept étapes :\n" +
            "• **1.** Diagnostiquer l’existant ; **2.** définir les objectifs ;\n" +
            "• **3.** choisir la solution (achat, abonnement SaaS, développement) et rédiger un cahier des charges ;\n" +
            "• **4.** fiabiliser et migrer les données ; **5.** tester puis déployer (site pilote) ;\n" +
            "• **6.** former les utilisateurs ; **7.** évaluer et améliorer.",
          visualSchema: FIG.projet,
          exercise: qcm(
            `${C6}_p3_q5`,
            "Avant d’installer son nouveau SIRH dans toutes ses agences, une banque l’essaie pendant deux mois dans une seule agence. À quelle étape du projet est-elle ?",
            ['Diagnostiquer l’existant', 'Rédiger le cahier des charges', 'Tester puis déployer sur un site pilote', 'Évaluer et améliorer'],
            2,
            "Essayer l’outil sur un site pilote avant de le généraliser, c’est l’étape « tester puis déployer ».",
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'propriete',
          stepBadge: 'Données',
          stepTheme: 'Protection',
          stepTitle: 'Protéger les données personnelles des salariés',
          paragraphText:
            "Les données RH sont personnelles, parfois sensibles (santé, sanctions, salaire). La loi sur la protection des données impose à l’employeur de :\n" +
            "• collecter **seulement le nécessaire**, pour une finalité précise ; **informer** salariés et candidats ;\n" +
            "• accomplir les **formalités** auprès de l’autorité de protection ; **sécuriser** et limiter l’accès ;\n" +
            "• respecter les **droits** d’accès, de rectification et d’opposition.\n" +
            "Risques : cybersécurité, fracture numérique, déshumanisation, surveillance excessive.",
          visualSchema: FIG.donnees,
          exercise: trou(
            `${C6}_p3_q6`,
            "Un salarié qui demande à corriger une adresse erronée dans le SIRH exerce son droit de ___.",
            ['rectification', 'propriété', 'grève', 'préemption'],
            0,
            "Le droit de rectification permet de faire corriger des données personnelles inexactes.",
          ),
        },
        relierStep(
          7,
          'les données RH',
          "Chaque niveau d’analyse répond à une question.\nAvant de continuer, vérifie que tu sais relier chaque niveau à sa question, de tête.",
          relier(
            `${C6}_p3_relier`,
            "Pilotage par les données : relie chaque niveau à sa question.",
            [
              ['Descriptif', 'Que s’est-il passé ?'],
              ['Diagnostique', 'Pourquoi est-ce arrivé ?'],
              ['Prédictif', 'Que va-t-il se passer ?'],
              ['Prescriptif', 'Que faut-il faire ?'],
            ],
            "Du constat à la recommandation : décrire, expliquer, prévoir, prescrire.",
          ),
        ),
      ],
    }),
  ],
};
