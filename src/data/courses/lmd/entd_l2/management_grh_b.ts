import type { CurriculumChapter } from '../../../../lib/curriculum/types';
import { makePoint, qcm, relier, relierStep, trou, vraiFaux } from './_helpers';
import { chaines, droiteNum, echanges, etoile, matrice, processus, pyramide } from './_figures';

const C3 = 'lmd_entd_l2_management_grh_ch3';
const C4 = 'lmd_entd_l2_management_grh_ch4';

// Schémas dessinés par le code : contenu de la carte, jamais les données de la question.
const FIG = {
  // ---- Chapitre 3 ----
  competence: etoile(
    'Les trois composantes d’une compétence',
    'Une compétence combine des savoirs pour agir efficacement dans une situation de travail.',
    'Compétence',
    [
      { label: 'Savoir\nconnaissances', color: 'blue' },
      { label: 'Savoir-faire\naptitudes pratiques', color: 'orange' },
      { label: 'Savoir-être\ncomportements', color: 'green' },
    ],
    'violet',
  ),
  gpec: echanges('L’idée de la GPEC', 'Projeter à moyen et long terme, repérer les écarts, préparer les actions.', [
    { gauche: 'Ressources\nactuelles', droite: 'Besoins\nfuturs', aller: 'anticiper les écarts', retour: 'actions d’ajustement', couleurs: ['blue', 'violet'] },
  ]),
  enjeuxGpec: chaines(
    'Les enjeux de la GPEC',
    'Elle sert à la fois l’entreprise et les salariés.',
    ['Pour les salariés', 'Pour l’entreprise'],
    [
      ['préserver leur\nemployabilité', 'rester\ncompétitive'],
      ['construire leur\ncarrière', 'accompagner\nles changements'],
      ['se former', 'éviter pénuries\net sureffectifs'],
    ],
    ['green', 'blue'],
  ),
  niveaux: pyramide('Les trois niveaux de la GPEC', 'Des niveaux complémentaires, de la stratégie à la personne.', {
    style: 'stack',
    layers: [
      { badge: '1', title: 'Stratégique', subtitle: 'DG, comité de direction, DRH : SWOT RH, scénarios, métiers clés', color: 'violet' },
      { badge: '2', title: 'Opérationnel', subtitle: 'DRH, managers : référentiel, pyramide des âges, plans', color: 'blue' },
      { badge: '3', title: 'Individuel', subtitle: 'salarié, manager : entretien, bilan de compétences', color: 'green' },
    ],
  }),
  etapes: processus('Les cinq étapes de la GPEC', 'Une démarche structurée, de l’état des lieux à l’évaluation.', {
    direction: 'vertical',
    steps: [
      { label: '1. Analyser l’existant', kind: 'start', color: 'slate' },
      { label: '2. Déterminer les besoins futurs', kind: 'process', color: 'violet' },
      { label: '3. Analyser les écarts', kind: 'process', color: 'orange' },
      { label: '4. Élaborer le plan d’action', kind: 'process', color: 'blue' },
      { label: '5. Mettre en œuvre et évaluer', kind: 'end', color: 'green' },
    ],
  }),
  metiers: matrice('Quatre destins de métiers', 'Partir des orientations stratégiques pour classer les métiers.', {
    topLeft: { title: 'Émergents', items: ['Apparaissent avec le numérique'], color: 'green' },
    topRight: { title: 'En évolution', items: ['Changent de contenu'], color: 'blue' },
    bottomLeft: { title: 'Stables', items: ['Peu touchés'], color: 'slate' },
    bottomRight: { title: 'En déclin', items: ['Remplacés, automatisés'], color: 'orange' },
  }),
  ecart: chaines(
    'Mesurer un écart (data analysts)',
    'Exemple de la carte : besoin 10 ; 7 en poste − 2 départs = 5 ; déficit de 10 − 5 = 5.',
    ['Besoin futur', 'Ressources restantes', 'Écart'],
    [['10', '7 − 2 = 5', 'déficit de 5']],
    ['violet', 'blue', 'orange'],
  ),
  plan: etoile(
    'Le plan d’action de la GPEC',
    'Quatre leviers pour combler les écarts.',
    'Plan\nd’action',
    [
      { label: 'Formation', color: 'blue' },
      { label: 'Mobilité\ninterne', color: 'violet' },
      { label: 'Recrutement', color: 'orange' },
      { label: 'Accompagner\nles transitions', color: 'green' },
    ],
    'slate',
  ),
  agesFormes: chaines(
    'Lire une pyramide des âges',
    'Chaque forme signale un risque différent.',
    ['Forme', 'Répartition', 'Point de vigilance'],
    [
      ['Cylindre', 'équilibrée', 'à entretenir'],
      ['Champignon', 'beaucoup\nd’anciens', 'vagues de départs\nà la retraite'],
      ['Poire', 'beaucoup\nde jeunes', 'encadrer,\nfidéliser'],
      ['Toupie', 'âges moyens\nconcentrés', 'carrières\nbloquées'],
    ],
    ['slate', 'blue', 'orange'],
  ),
  ajustInternes: etoile(
    'Les ajustements internes',
    'Réallouer les ressources à l’intérieur de l’entreprise.',
    'Ajustements\ninternes',
    [
      { label: 'Formation,\nrequalification', color: 'blue' },
      { label: 'Mobilité\nhorizontale\nou verticale', color: 'violet' },
      { label: 'Polyvalence,\nrotation', color: 'green' },
      { label: 'Aménagement\ndes postes', color: 'orange' },
      { label: 'Carrières\net talents', color: 'slate' },
    ],
    'blue',
  ),
  ajustExternes: chaines(
    'Les ajustements externes',
    'Échanger des ressources avec l’environnement.',
    ['Sens', 'Mesures'],
    [
      ['Faire entrer', 'recrutements externes'],
      ['Faire sortir', 'retraite anticipée,\ndépart volontaire'],
      ['Faire sortir (contraint)', 'licenciement, compression,\nchômage technique'],
    ],
    ['slate', 'orange'],
  ),
  facteurs: etoile(
    'Ce qui transforme les emplois',
    'Les facteurs de transformation à l’ère du numérique.',
    'Emplois',
    [
      { label: 'Automatisation', color: 'blue' },
      { label: 'Intelligence\nartificielle', color: 'violet' },
      { label: 'ERP', color: 'slate' },
      { label: 'Télétravail', color: 'green' },
      { label: 'Big data', color: 'orange' },
      { label: 'Commerce\nélectronique', color: 'blue' },
    ],
    'slate',
  ),
  competencesNum: chaines(
    'Les compétences recherchées',
    'L’économie numérique demande les deux familles.',
    ['Techniques', 'Comportementales'],
    [
      ['outils numériques', 'adaptabilité'],
      ['analyse des données', 'esprit critique, créativité'],
      ['IA, projets digitaux', 'travail collaboratif,\napprendre en continu'],
    ],
    ['blue', 'green'],
  ),

  // ---- Chapitre 4 ----
  buts: etoile(
    'Ce qu’un système de rémunération doit permettre',
    'Trois buts, en cohérence avec la stratégie.',
    'Système de\nrémunération',
    [
      { label: 'Embaucher', color: 'blue' },
      { label: 'Garder', color: 'green' },
      { label: 'Motiver', color: 'orange' },
    ],
    'violet',
  ),
  contraintes: etoile(
    'Les quatre contraintes du système',
    'Il faut en tenir compte impérativement.',
    'Système de\nrémunération',
    [
      { label: 'Compétitivité\nexterne', color: 'blue' },
      { label: 'Équité\ninterne', color: 'green' },
      { label: 'Équilibre\nfinancier', color: 'orange' },
      { label: 'Cadre\njuridique', color: 'slate' },
    ],
    'violet',
  ),
  masse: droiteNum('Part de la masse salariale dans les charges (en %)', 'Exemple de la carte : 600 ÷ 1 500 = 40 % des charges.', {
    min: 0,
    max: 100,
    pas: 10,
    intervalles: [{ from: 0, to: 40, color: 'orange', label: 'masse salariale' }],
    points: [{ x: 40, color: 'blue', below: 'exemple' }],
  }),
  equite: echanges('Deux équités à tenir', 'À l’intérieur, le sentiment de justice ; à l’extérieur, la comparaison avec le marché.', [
    { titre: 'Équité interne', gauche: 'Salarié', droite: 'Collègues', aller: 'responsabilités comparées', couleurs: ['green', 'green'] },
    { titre: 'Équité externe', gauche: 'Entreprise', droite: 'Marché du\ntravail', aller: 'salaires comparés', couleurs: ['blue', 'slate'] },
  ]),
  qualitesSyst: etoile(
    'Un système de rémunération réussi',
    'Sept critères à revoir en permanence.',
    'Système\nréussi',
    [
      { label: 'Équitable', color: 'green' },
      { label: 'Compétitif', color: 'blue' },
      { label: 'Aligné sur\nla stratégie', color: 'violet' },
      { label: 'Motivant', color: 'orange' },
      { label: 'Fédérateur', color: 'green' },
      { label: 'Flexible', color: 'blue' },
      { label: 'Contrôlé', color: 'slate' },
    ],
    'slate',
  ),
  choix: processus('Choisir un système de rémunération', 'Cinq étapes, du contexte à la transparence.', {
    direction: 'vertical',
    steps: [
      { label: '1. Analyser le contexte de l’organisation', kind: 'start', color: 'slate' },
      { label: '2. Définir les objectifs', kind: 'process', color: 'violet' },
      { label: '3. Évaluer les postes et les compétences', kind: 'process', color: 'blue' },
      { label: '4. Choisir le type de système', kind: 'process', color: 'orange' },
      { label: '5. Assurer l’équité et la transparence', kind: 'end', color: 'green' },
    ],
  }),
  modeles: chaines(
    'Deux modèles de rémunération',
    'Tous les systèmes réels se situent entre les deux.',
    ['Modèle', 'On paie…', 'Exemple'],
    [
      ['À statut', 'le poste et\nla fonction', 'agent\nadministratif'],
      ['À résultats', 'la performance,\nla contribution', 'personnel\ncommercial'],
    ],
    ['slate', 'blue', 'green'],
  ),
  pyramideRem: pyramide('La pyramide des rémunérations', 'Du socle fixe jusqu’aux périphériques légaux.', {
    style: 'pyramid',
    layers: [
      { title: 'Périphériques légaux', subtitle: 'participation, épargne salariale, stock-options', color: 'violet' },
      { title: 'Part variable', subtitle: 'individuelle (objectifs) et collective (équipe)', color: 'orange' },
      { title: 'Part fixe', subtitle: 'salaire de base et primes', color: 'blue' },
    ],
  }),
  partVariable: chaines(
    'Calculer la part variable',
    'Exemple de la carte : 100 000 ÷ 500 000 = 20 % de variable.',
    ['Fixe', 'Variable', 'Part variable'],
    [['400 000', '100 000', '100 000 ÷ 500 000\n= 20 %']],
    ['blue', 'orange', 'green'],
  ),
  fixation: etoile(
    'Qui fixe la rémunération ?',
    'Quatre modes, souvent combinés dans des systèmes hybrides.',
    'Fixation\ndes salaires',
    [
      { label: 'L’État\n(salaire minimum)', color: 'slate' },
      { label: 'Négociation\ncollective', color: 'blue' },
      { label: 'Tribunaux\ndu travail', color: 'violet' },
      { label: 'Accord salarié\net employeur', color: 'green' },
    ],
    'orange',
  ),
  fixe: matrice('La rémunération fixe en balance', 'Sécurisante, mais peu stimulante.', {
    topLeft: { title: 'Avantages', items: ['Loyauté du personnel', 'Recrutement facilité'], color: 'green' },
    topRight: { title: 'Avantages (suite)', items: ['Efforts faciles à orienter', 'Marge confortable en croissance'], color: 'green' },
    bottomLeft: { title: 'Inconvénients', items: ['Faible stimulation', 'Favorise les moins productifs'], color: 'orange' },
    bottomRight: { title: 'Inconvénients (suite)', items: ['Incompressible en récession'], color: 'orange' },
  }),
  formesVariable: chaines(
    'Les formes de rémunération variable',
    'De l’individuel au collectif.',
    ['Forme', 'Principe'],
    [
      ['Prime individuelle', 'objectifs personnels\natteints'],
      ['Prime collective', 'résultats de l’équipe\nou de l’unité'],
      ['Intéressement', 'formule liée aux\nperformances, aléatoire'],
      ['Participation', 'part du bénéfice en\nréserve, bloquée'],
      ['Épargne salariale', 'portefeuille de valeurs\naidé par l’entreprise'],
    ],
    ['orange', 'blue'],
  ),
  variable: matrice('La rémunération variable en balance', 'Motivante, mais à encadrer.', {
    topLeft: { title: 'Avantages', items: ['Motive par les objectifs', 'Salaire lié à la performance'], color: 'green' },
    topRight: { title: 'Avantages (suite)', items: ['Valorise les contributions alignées sur la stratégie'], color: 'green' },
    bottomLeft: { title: 'Inconvénients', items: ['Inégalités croissantes', 'Individualisme, « mercenariat »'], color: 'orange' },
    bottomRight: { title: 'Inconvénients (suite)', items: ['Insécurité, bonus vus comme un dû'], color: 'orange' },
  }),
  commission: chaines(
    'Une commission sur ventes',
    'Exemple de la carte : 5 % de 2 000 000 = 100 000 FCFA de prime.',
    ['Ventes du mois', 'Taux', 'Prime'],
    [['2 000 000', '5 %', '100 000']],
    ['blue', 'slate', 'green'],
  ),
};

// ==========================================================================
// CHAPITRE 3 : LA GESTION PRÉVISIONNELLE DES EMPLOIS ET DES COMPÉTENCES
// ==========================================================================
export const MANAGEMENT_GRH_CH3: CurriculumChapter = {
  id: C3,
  subjectId: 'lmd_management_grh',
  gradeLevel: 'lmd_entd_l2',
  order: 3,
  title: 'Chapitre 3 — La gestion prévisionnelle des emplois et des compétences (GPEC)',
  summary:
    "Définir l’emploi, la compétence et la GPEC, connaître ses objectifs, ses enjeux et ses trois niveaux, mener ses cinq étapes avec ses outils (dont la pyramide des âges), choisir des mesures d’ajustement et situer la GPEC à l’ère du numérique, avec ses limites.",
  contentVersion: 2,
  source: 'ENTD L2 — Management et gestion des ressources humaines, chapitre 3',
  points: [
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C3}_p1`,
      order: 1,
      title: 'La GPEC : définitions, objectifs, enjeux et niveaux',
      summary:
        "Définir l’emploi, la compétence et la GPEC, citer ses objectifs et ses enjeux pour l’entreprise et les salariés, et distinguer ses niveaux stratégique, opérationnel et individuel.",
      conceptExplanation:
        "Mondialisation, concurrence, innovations rapides et risques difficiles à prévoir ont fait prendre conscience aux entreprises de l’importance du « facteur humain » : les compétences sont au cœur des ressources humaines.\n\n" +
        "L’emploi est un ensemble de postes de travail proches par leur contenu et les compétences qu’ils exigent. La compétence est la capacité d’un individu à mobiliser et combiner des connaissances (savoir), des aptitudes pratiques (savoir-faire) et des comportements (savoir-être) pour réaliser efficacement une activité dans une situation de travail donnée. La GPEC est l’ensemble des processus, démarches et outils qui projettent les besoins et les ressources en personnel à moyen et long terme, identifient les conséquences et les actions à mener pour faire face à toute éventualité : autrement dit, anticiper les grandes mutations des ressources humaines.\n\n" +
        "La dimension quantitative (les effectifs) est nécessaire mais ne suffit pas : la GPEC s’articule avec une démarche qualitative centrée sur les qualifications existantes et les compétences nécessaires. Ses objectifs : contrôler l’effectif global, connaître la structure des postes et de l’effectif, anticiper l’adaptation des compétences aux emplois, réduire les risques et les coûts des déséquilibres, rendre cohérentes les politiques de recrutement, d’évaluation, de formation et de rémunération, sauvegarder l’employabilité de chacun, mieux programmer les ajustements, accompagner les transformations organisationnelles et technologiques.\n\n" +
        "Ses enjeux touchent les salariés (préserver leur employabilité, construire leur carrière, se former) et l’entreprise (rester compétitive, accompagner les changements, éviter les pénuries de compétences et les sureffectifs).\n\n" +
        "La GPEC s’analyse à trois niveaux complémentaires. Stratégique : traduire le plan stratégique en besoins RH, identifier les métiers clés et sensibles, arbitrer entre faire en interne et recourir à l’externe ; acteurs : conseil d’administration, direction générale, comité de direction, DRH ; outils : plan stratégique, diagnostic SWOT RH, scénarios prospectifs, cartographie des métiers stratégiques. Opérationnel : décliner ces orientations en effectifs et compétences, réduire les écarts entre besoins et ressources ; acteurs : DRH, managers, représentants du personnel ; outils : référentiel des emplois et compétences, pyramide des âges, bilan social, plans de formation et de recrutement. Individuel : développer les compétences, construire le parcours, maintenir l’employabilité ; acteurs : salarié, manager de proximité, RH ; outils : entretien annuel et professionnel, bilan de compétences, plan de carrière, mobilité interne, formation individuelle.",
      keyRule:
        "Compétence = savoir + savoir-faire + savoir-être mobilisés en situation ; la GPEC anticipe besoins et ressources à moyen et long terme, en quantité ET en qualité, à trois niveaux : stratégique, opérationnel, individuel.",
      workedExample: {
        title: 'Placer des outils au bon niveau de GPEC',
        statement:
          "Une entreprise de télécommunications utilise : (1) un diagnostic SWOT de ses ressources humaines ; (2) la pyramide des âges de son personnel technique ; (3) le bilan de compétences d’une technicienne qui veut évoluer. À quel niveau de la GPEC chaque outil appartient-il ?",
        methodSteps: [
          "(1) Le SWOT RH traduit la stratégie en besoins : niveau stratégique.",
          "(2) La pyramide des âges sert à décliner les besoins en effectifs : niveau opérationnel.",
          "(3) Le bilan de compétences concerne une personne et son parcours : niveau individuel.",
        ],
        conclusion:
          "Les trois niveaux se complètent : la stratégie fixe le cap, l’opérationnel le chiffre, l’individuel l’applique à chaque salarié.",
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'La compétence',
          stepTitle: 'Définir l’emploi et la compétence',
          paragraphText:
            "• **Emploi** : ensemble de postes de travail proches par leur contenu et les compétences exigées.\n" +
            "• **Compétence** : capacité à mobiliser et combiner des connaissances (**savoir**), des aptitudes pratiques (**savoir-faire**) et des comportements (**savoir-être**) pour réaliser efficacement une activité dans une situation de travail donnée.",
          visualSchema: FIG.competence,
          exercise: trou(
            `${C3}_p1_q1`,
            "La ponctualité, l’écoute et le sens du travail en équipe relèvent du ___.",
            ['savoir-être', 'savoir', 'savoir-faire', 'savoir-vendre'],
            0,
            "Les comportements attendus au travail forment le savoir-être.",
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'La GPEC',
          stepTitle: 'Définir la GPEC',
          paragraphText:
            "La **GPEC** est l’ensemble des processus, démarches et outils qui :\n" +
            "• **projettent** les besoins et les ressources en personnel à moyen et long terme ;\n" +
            "• **identifient** les conséquences et les actions à mener pour faire face à toute éventualité.\n" +
            "En bref : anticiper les mutations des ressources humaines.",
          visualSchema: FIG.gpec,
          exercise: qcm(
            `${C3}_p1_q2`,
            "Quelle phrase résume le mieux la GPEC ?",
            [
              'Calculer chaque mois la paie et les cotisations',
              'Anticiper les besoins et les ressources en personnel à moyen et long terme',
              'Recruter dès qu’un salarié démissionne',
              'Sanctionner les salariés qui ne sont pas performants',
            ],
            1,
            "La GPEC projette besoins et ressources à moyen et long terme pour préparer les actions nécessaires.",
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'propriete',
          stepBadge: 'Objectifs',
          stepTheme: 'Quantité et qualité',
          stepTitle: 'Connaître les objectifs de la GPEC',
          paragraphText:
            "La GPEC n’est pas qu’une affaire d’effectifs.\n" +
            "• **Quantitatif** : contrôler l’effectif global, connaître la structure des postes.\n" +
            "• **Qualitatif** : adapter les compétences aux emplois, sauvegarder l’employabilité.\n" +
            "• **Cohérence** : relier recrutement, évaluation, formation et rémunération ; réduire les coûts des déséquilibres ; accompagner les transformations.",
          exercise: vraiFaux(
            `${C3}_p1_q3`,
            "Vrai ou faux : la GPEC se limite à contrôler le nombre de salariés de l’entreprise.",
            false,
            "La dimension quantitative est nécessaire mais insuffisante : la GPEC porte aussi sur les qualifications et les compétences.",
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'propriete',
          stepBadge: 'Enjeux',
          stepTheme: 'Deux bénéficiaires',
          stepTitle: 'Identifier les enjeux de la GPEC',
          paragraphText:
            "Deux bénéficiaires :\n" +
            "• **Salariés** : préserver leur employabilité, construire leur carrière, se former.\n" +
            "• **Entreprise** : rester compétitive, accompagner les changements, éviter les pénuries de compétences et les sureffectifs.",
          visualSchema: FIG.enjeuxGpec,
          exercise: qcm(
            `${C3}_p1_q4`,
            "« Garder des compétences recherchées sur le marché pour pouvoir retrouver un emploi » : de quel enjeu de la GPEC s’agit-il ?",
            [
              'Un enjeu pour l’entreprise : éviter le sureffectif',
              'Un enjeu pour le salarié : préserver son employabilité',
              'Un enjeu fiscal',
              'Un enjeu commercial',
            ],
            1,
            "Préserver son employabilité est un enjeu de la GPEC pour les salariés.",
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'propriete',
          stepBadge: 'Niveaux',
          stepTheme: 'Trois niveaux',
          stepTitle: 'Distinguer les trois niveaux de la GPEC',
          paragraphText:
            "Trois niveaux complémentaires :\n" +
            "• **Stratégique** : traduire le plan stratégique en besoins RH, repérer les métiers clés.\n" +
            "• **Opérationnel** : décliner en effectifs et compétences, réduire les écarts.\n" +
            "• **Individuel** : développer les compétences et le parcours de chaque salarié (entretien professionnel, bilan de compétences, plan de carrière).",
          visualSchema: FIG.niveaux,
          exercise: qcm(
            `${C3}_p1_q5`,
            "Un salarié fait un bilan de compétences pour préparer une mobilité. À quel niveau de la GPEC se situe cet outil ?",
            ['Stratégique', 'Opérationnel', 'Individuel', 'International'],
            2,
            "Le bilan de compétences, l’entretien professionnel et le plan de carrière sont des outils du niveau individuel.",
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'exemple',
          stepBadge: 'Application',
          stepTheme: 'Niveau stratégique',
          stepTitle: 'Reconnaître le niveau stratégique',
          paragraphText:
            "Au niveau stratégique :\n" +
            "• **Acteurs** : conseil d’administration, direction générale, comité de direction, DRH.\n" +
            "• **Outils** : plan stratégique, diagnostic SWOT RH, scénarios prospectifs, cartographie des métiers stratégiques.\n" +
            "• **Décision type** : faire en interne ou recourir à l’externe ?",
          exercise: trou(
            `${C3}_p1_q6`,
            "Les scénarios prospectifs et la cartographie des métiers clés sont des outils du niveau ___ de la GPEC.",
            ['stratégique', 'individuel', 'opérationnel', 'comptable'],
            0,
            "Ils servent à traduire la stratégie en besoins RH : c’est le niveau stratégique.",
          ),
        },
        relierStep(
          7,
          'les niveaux de la GPEC',
          "Chaque niveau de GPEC a ses outils.\nAvant de continuer, vérifie que tu sais relier chaque outil à son niveau, de tête.",
          relier(
            `${C3}_p1_relier`,
            "GPEC : relie chaque notion à son contenu ou à son niveau.",
            [
              ['Savoir-faire', 'Aptitudes pratiques'],
              ['Diagnostic SWOT RH', 'Niveau stratégique'],
              ['Pyramide des âges', 'Niveau opérationnel'],
              ['Bilan de compétences', 'Niveau individuel'],
            ],
            "La compétence combine savoir, savoir-faire et savoir-être ; les outils se répartissent entre les niveaux stratégique, opérationnel et individuel.",
          ),
        ),
      ],
    }),

    // ------------------------------------------------------------------------
    makePoint({
      id: `${C3}_p2`,
      order: 2,
      title: 'Mettre en place la GPEC : étapes et outils',
      summary:
        "Suivre les cinq étapes de la GPEC, mesurer un écart entre besoins et ressources, construire un plan d’action et utiliser les outils de la GPEC, dont la pyramide des âges.",
      conceptExplanation:
        "La GPEC suit une démarche en cinq étapes. 1. Analyser l’existant : cartographier les métiers et compétences présents, établir un référentiel des compétences par poste, analyser les effectifs (pyramide des âges, turnover), recenser les outils RH déjà disponibles (entretiens annuels, bilans de compétences). 2. Déterminer les besoins futurs : partir des orientations stratégiques (nouveaux marchés, nouvelles technologies, réorganisations) et identifier les métiers émergents, en évolution, stables et en déclin. 3. Analyser les écarts : comparer compétences actuelles et besoins futurs, repérer déficits et excédents, détecter les risques de pénurie ou d’obsolescence, chiffrer les besoins quantitatifs (effectifs) et qualitatifs (compétences). 4. Élaborer le plan d’action : formation (adapter les compétences), mobilité interne (optimiser les ressources), recrutement (pourvoir les nouveaux besoins), accompagnement des transitions (reconversions). 5. Mettre en œuvre et évaluer avec des indicateurs RH.\n\n" +
        "Exemple d’écart : l’entreprise aura besoin de 10 data analysts ; elle en a 7, dont 2 partiront ; il en restera 7 − 2 = 5, soit un déficit de 10 − 5 = 5 à combler par la formation, la mobilité ou le recrutement.\n\n" +
        "Les outils de la GPEC : le référentiel des emplois et des compétences (cartographie des métiers), la fiche de poste et la fiche emploi (missions, activités, compétences), la pyramide des âges, le bilan social (ensemble d’indicateurs RH), l’entretien annuel et l’entretien professionnel, les tableaux de bord RH, le plan de formation (plan de développement des compétences), la gestion des carrières (plans de succession, aires de mobilité, revues de personnel) et les SIRH.\n\n" +
        "La pyramide des âges se lit par sa forme. En cylindre, les âges sont répartis de façon équilibrée. En champignon, les salariés âgés dominent : il faut préparer des vagues de départs à la retraite et transmettre les savoirs. En poire, les jeunes dominent : il faut les encadrer et les fidéliser. En toupie, les âges moyens sont concentrés : les carrières risquent de se bloquer.",
      keyRule:
        "Cinq étapes : analyser l’existant, déterminer les besoins futurs, analyser les écarts, élaborer le plan d’action (formation, mobilité, recrutement, transitions), mettre en œuvre et évaluer ; écart = besoin futur − ressources restantes.",
      workedExample: {
        title: 'Mesurer un écart et choisir les actions',
        statement:
          "Une banque prévoit d’avoir besoin de 15 conseillers en banque digitale dans trois ans. Elle en compte 9, dont 3 partiront à la retraite. Par ailleurs, 6 guichetiers verront leur poste disparaître avec l’automatisation. Calculer l’écart et proposer un plan d’action.",
        methodSteps: [
          "Ressources restantes : 9 − 3 = 6 conseillers.",
          "Écart : 15 − 6 = 9 conseillers manquants (déficit).",
          "Plan d’action : former et muter les 6 guichetiers (mobilité interne, reconversion), puis recruter les 9 − 6 = 3 conseillers restants à l’extérieur.",
        ],
        conclusion:
          "La GPEC transforme un excédent (les guichetiers) en ressource pour combler un déficit : former et muter avant de recruter.",
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Cinq étapes',
          stepTitle: 'Suivre les étapes de la GPEC',
          paragraphText:
            "La démarche en cinq étapes :\n" +
            "• **1. Analyser l’existant** : métiers, compétences, effectifs, outils.\n" +
            "• **2. Déterminer les besoins futurs** : à partir de la stratégie.\n" +
            "• **3. Analyser les écarts** : compétences actuelles contre besoins futurs.\n" +
            "• **4. Élaborer le plan d’action**.\n" +
            "• **5. Mettre en œuvre et évaluer** avec des indicateurs RH.",
          visualSchema: FIG.etapes,
          exercise: qcm(
            `${C3}_p2_q1`,
            "Une entreprise compare les compétences actuelles de ses salariés avec celles dont elle aura besoin, et repère les déficits et les excédents. À quelle étape de la GPEC est-elle ?",
            ['Analyser l’existant', 'Déterminer les besoins futurs', 'Analyser les écarts', 'Mettre en œuvre et évaluer'],
            2,
            "Comparer l’actuel au futur et repérer déficits et excédents, c’est l’analyse des écarts.",
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'propriete',
          stepBadge: 'Étape 1',
          stepTheme: 'L’existant',
          stepTitle: 'Analyser l’existant',
          paragraphText:
            "L’état des lieux :\n" +
            "• **Cartographier** les métiers et les compétences présents.\n" +
            "• **Établir** un référentiel des compétences pour chaque poste.\n" +
            "• **Analyser** les effectifs : pyramide des âges, turnover.\n" +
            "• **Recenser** les outils RH disponibles : entretiens annuels, bilans de compétences.",
          exercise: trou(
            `${C3}_p2_q2`,
            "Pour analyser l’existant, on décrit les compétences attendues pour chaque poste dans un ___ des compétences.",
            ['référentiel', 'bulletin', 'contrat', 'budget'],
            0,
            "Le référentiel des compétences décrit, poste par poste, les compétences requises.",
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'propriete',
          stepBadge: 'Étape 2',
          stepTheme: 'Besoins futurs',
          stepTitle: 'Classer les métiers selon leur avenir',
          paragraphText:
            "À partir des orientations stratégiques (nouveaux marchés, technologies, réorganisations), on classe les métiers :\n" +
            "• **Émergents** : ils apparaissent.\n" +
            "• **En évolution** : leur contenu change.\n" +
            "• **Stables** : peu touchés.\n" +
            "• **En déclin** : ils sont remplacés ou automatisés.",
          visualSchema: FIG.metiers,
          exercise: qcm(
            `${C3}_p2_q3`,
            "Dans une compagnie de transport, la vente de billets au guichet est progressivement remplacée par une application mobile. Comment classer le métier de guichetier ?",
            ['Émergent', 'En évolution forte mais en croissance', 'Stable', 'En déclin'],
            3,
            "Un métier remplacé par l’automatisation et le numérique est un métier en déclin.",
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'exemple',
          stepBadge: 'Calcul',
          stepTheme: 'Mesurer l’écart',
          stepTitle: 'Calculer un écart entre besoins et ressources',
          paragraphText:
            "**Écart = besoin futur − ressources restantes** (ressources actuelles − départs prévus).\n" +
            "• **Exemple** : besoin de 10 data analysts ; 7 en poste dont 2 partiront ; ressources restantes 7 − 2 = 5 ; déficit de 10 − 5 = 5.\n" +
            "• Un écart positif est un **déficit** ; si les ressources dépassent le besoin, c’est un **excédent**.",
          visualSchema: FIG.ecart,
          exercise: qcm(
            `${C3}_p2_q4`,
            "À toi : une entreprise aura besoin de 12 développeurs ; elle en emploie 6, dont 2 partiront avant l’échéance. Quel est le déficit à combler ?",
            ['4 développeurs', '6 développeurs', '8 développeurs', '10 développeurs'],
            2,
            "Ressources restantes : 6 − 2 = 4 ; déficit : 12 − 4 = 8 développeurs.",
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'propriete',
          stepBadge: 'Étapes 4 et 5',
          stepTheme: 'Plan d’action',
          stepTitle: 'Construire le plan d’action',
          paragraphText:
            "Quatre leviers pour combler les écarts :\n" +
            "• **Formation** : adapter les compétences des collaborateurs.\n" +
            "• **Mobilité interne** : optimiser les ressources existantes.\n" +
            "• **Recrutement** : pourvoir les besoins nouveaux.\n" +
            "• **Accompagnement des transitions** : reconversions.\n" +
            "Puis on applique les actions et on mesure les résultats avec des indicateurs RH.",
          visualSchema: FIG.plan,
          exercise: vraiFaux(
            `${C3}_p2_q5`,
            "Vrai ou faux : dans le plan d’action de la GPEC, le recrutement externe est le seul levier pour combler un déficit de compétences.",
            false,
            "La formation, la mobilité interne et l’accompagnement des reconversions sont aussi des leviers, souvent mobilisés avant le recrutement.",
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'propriete',
          stepBadge: 'Outils',
          stepTheme: 'Pyramide des âges',
          stepTitle: 'Lire une pyramide des âges',
          paragraphText:
            "La pyramide des âges est un outil clé de la GPEC (avec le référentiel, la fiche de poste, le bilan social, les entretiens, les tableaux de bord, le plan de formation, les SIRH).\n" +
            "• **Cylindre** : répartition équilibrée.\n" +
            "• **Champignon** : beaucoup d’anciens, vagues de départs à la retraite.\n" +
            "• **Poire** : beaucoup de jeunes, à encadrer et fidéliser.\n" +
            "• **Toupie** : âges moyens concentrés, carrières bloquées.",
          visualSchema: FIG.agesFormes,
          exercise: qcm(
            `${C3}_p2_q6`,
            "Dans une entreprise, plus de la moitié des salariés a plus de 55 ans et très peu ont moins de 30 ans. Quelle forme a sa pyramide des âges ?",
            ['Cylindre', 'Champignon', 'Poire', 'Toupie'],
            1,
            "Une forte proportion de salariés âgés donne une pyramide en champignon : il faut préparer les départs à la retraite.",
          ),
        },
        relierStep(
          7,
          'la pyramide des âges',
          "Chaque forme de pyramide des âges signale un risque.\nAvant de continuer, vérifie que tu sais relier chaque forme à sa lecture, de tête.",
          relier(
            `${C3}_p2_relier`,
            "Pyramide des âges : relie chaque forme à sa lecture.",
            [
              ['Cylindre', 'Âges répartis de façon équilibrée'],
              ['Champignon', 'Beaucoup de départs à la retraite à venir'],
              ['Poire', 'Beaucoup de jeunes à fidéliser'],
              ['Toupie', 'Âges moyens concentrés'],
            ],
            "Cylindre équilibré, champignon vieillissant, poire jeune, toupie concentrée sur les âges moyens.",
          ),
        ),
      ],
    }),

    // ------------------------------------------------------------------------
    makePoint({
      id: `${C3}_p3`,
      order: 3,
      title: 'Ajustements, GPEC à l’ère du numérique et limites',
      summary:
        "Distinguer les ajustements internes et externes, connaître les facteurs de transformation des emplois à l’ère du numérique et les nouvelles compétences, puis les limites de la GPEC.",
      conceptExplanation:
        "Les mesures d’ajustement sont les actions qui créent l’équilibre entre les ressources actuelles et les besoins futurs, tout en garantissant la performance de l’entreprise.\n\n" +
        "L’ajustement interne réalloue les ressources à l’intérieur de l’entreprise : formation et requalification (mise à niveau, reconversion), mobilité interne horizontale (changement vers un poste équivalent) ou verticale (promotion), polyvalence et rotation des postes (flexibilité interne), aménagement des postes (missions, horaires, conditions de travail), gestion des carrières et des talents (plans de succession, accompagnement des hauts potentiels).\n\n" +
        "L’ajustement externe échange des ressources avec l’environnement : recrutements externes (vacance de poste, nouveaux emplois), dégagements d’effectif (retraite anticipée, départ volontaire, licenciement, compression ou chômage technique). Les ajustements dépendent de facteurs internes (rapports sociaux, politique de gestion, situation financière, syndicats, objectifs) et externes (marché de l’emploi, législation sociale et du travail, politique, économie internationale, concurrence).\n\n" +
        "La transformation numérique modifie profondément les métiers. Ses facteurs : automatisation des tâches, intelligence artificielle, logiciels de gestion intégrée (ERP), télétravail, digitalisation des processus administratifs, exploitation des données (big data, data analytics), commerce électronique. Les entreprises recherchent des compétences techniques (outils numériques, analyse des données, systèmes d’information, IA, gestion de projets digitaux) et comportementales (adaptabilité, esprit critique, créativité, travail collaboratif, communication, apprentissage continu).\n\n" +
        "La GPEC a des limites : coût de mise en œuvre, manque de données fiables sur les compétences, difficulté à prévoir l’évolution des métiers, résistance des salariés au changement, moyens de formation insuffisants, obsolescence rapide des compétences, difficultés d’appropriation des outils numériques. Elle ne dissipe pas les incertitudes du futur, mais elle permet de mieux s’y préparer ; l’adaptation qualitative (formation, bilan de compétences, entretien d’évaluation) reste son grand apport.",
      keyRule:
        "Ajustement interne = réallouer dans l’entreprise (formation, mobilité horizontale ou verticale, polyvalence, aménagement, carrières) ; ajustement externe = échanger avec l’extérieur (recruter, dégager des effectifs) ; la GPEC ne supprime pas l’incertitude, elle y prépare.",
      workedExample: {
        title: 'Classer des mesures d’ajustement',
        statement:
          "Une usine qui s’automatise envisage : (1) former des opérateurs à la maintenance des robots ; (2) proposer une retraite anticipée aux salariés de plus de 58 ans ; (3) faire tourner les techniciens entre trois ateliers ; (4) recruter deux ingénieurs en automatisme. Classer chaque mesure.",
        methodSteps: [
          "(1) Former et requalifier : ajustement interne.",
          "(2) Retraite anticipée : ajustement externe (dégagement d’effectif).",
          "(3) Rotation des postes : ajustement interne (polyvalence).",
          "(4) Recrutement externe : ajustement externe.",
        ],
        conclusion:
          "Une même transformation se gère en combinant ajustements internes et externes.",
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Ajustements',
          stepTheme: 'Internes',
          stepTitle: 'Connaître les ajustements internes',
          paragraphText:
            "Les **mesures d’ajustement** équilibrent ressources actuelles et besoins futurs.\n" +
            "L’**ajustement interne** réalloue les ressources dans l’entreprise :\n" +
            "• formation et requalification ;\n" +
            "• mobilité **horizontale** (poste équivalent) ou **verticale** (promotion) ;\n" +
            "• polyvalence et rotation ; aménagement des postes ; gestion des carrières et des talents.",
          visualSchema: FIG.ajustInternes,
          exercise: trou(
            `${C3}_p3_q1`,
            "Une comptable passe à un poste équivalent dans le service des achats : c’est une mobilité ___.",
            ['horizontale', 'verticale', 'externe', 'descendante'],
            0,
            "Changer de poste à niveau équivalent est une mobilité horizontale ; une promotion serait verticale.",
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'propriete',
          stepBadge: 'Ajustements',
          stepTheme: 'Externes',
          stepTitle: 'Connaître les ajustements externes',
          paragraphText:
            "L’**ajustement externe** échange des ressources avec l’environnement :\n" +
            "• **Entrées** : recrutements externes (vacance, nouveaux emplois).\n" +
            "• **Sorties** : retraite anticipée, départ volontaire, licenciement, compression, chômage technique.",
          visualSchema: FIG.ajustExternes,
          exercise: qcm(
            `${C3}_p3_q2`,
            "Laquelle de ces mesures est un ajustement externe ?",
            [
              'Former un vendeur au commerce en ligne',
              'Proposer un départ volontaire avec indemnité',
              'Faire tourner les agents entre deux services',
              'Aménager les horaires d’un poste',
            ],
            1,
            "Le départ volontaire fait sortir une ressource de l’entreprise : c’est un ajustement externe (dégagement d’effectif).",
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Promotion',
          stepTitle: 'Ne pas classer la promotion parmi les ajustements externes',
          paragraphText:
            "Interne ou externe ? Regarde si la personne entre ou sort de l’entreprise.\n" +
            "• **Promotion** : la personne reste, elle monte : ajustement interne (mobilité verticale).\n" +
            "• **Recrutement** : une personne entre : ajustement externe.\n" +
            "• **Facteurs** : rapports sociaux, syndicats, finances, marché de l’emploi, législation, concurrence.",
          exercise: vraiFaux(
            `${C3}_p3_q3`,
            "Vrai ou faux : promouvoir un technicien au poste de chef d’atelier est un ajustement externe.",
            false,
            "Le technicien reste dans l’entreprise : la promotion est une mobilité verticale, donc un ajustement interne.",
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'propriete',
          stepBadge: 'Numérique',
          stepTheme: 'Transformation des emplois',
          stepTitle: 'Connaître les facteurs de transformation des emplois',
          paragraphText:
            "À l’ère du numérique, les emplois changent sous l’effet de :\n" +
            "• l’**automatisation** des tâches et l’**intelligence artificielle** ;\n" +
            "• les logiciels de gestion intégrée (**ERP**) ;\n" +
            "• le **télétravail** et la digitalisation des processus administratifs ;\n" +
            "• l’exploitation des **données** (big data) et le **commerce électronique**.",
          visualSchema: FIG.facteurs,
          exercise: qcm(
            `${C3}_p3_q4`,
            "Une entreprise installe un logiciel unique qui relie comptabilité, achats, stocks et paie. Quel facteur de transformation des emplois est en jeu ?",
            ['Le télétravail', 'Le logiciel de gestion intégrée (ERP)', 'Le commerce électronique', 'Le big data'],
            1,
            "Un logiciel qui intègre toutes les fonctions de gestion est un ERP.",
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'propriete',
          stepBadge: 'Compétences',
          stepTheme: 'Deux familles',
          stepTitle: 'Identifier les nouvelles compétences recherchées',
          paragraphText:
            "Deux familles de compétences :\n" +
            "• **Techniques** : outils numériques, analyse des données, systèmes d’information, IA, gestion de projets digitaux.\n" +
            "• **Comportementales** : adaptabilité, esprit critique, créativité, travail collaboratif, communication, apprentissage continu.",
          visualSchema: FIG.competencesNum,
          exercise: trou(
            `${C3}_p3_q5`,
            "L’adaptabilité, la créativité et l’esprit critique sont des compétences ___.",
            ['comportementales', 'techniques', 'comptables', 'juridiques'],
            0,
            "Elles concernent la manière d’agir et de travailler avec les autres : ce sont des compétences comportementales.",
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'piege',
          stepBadge: 'Limites',
          stepTheme: 'Limites de la GPEC',
          stepTitle: 'Connaître les limites de la GPEC',
          paragraphText:
            "Les limites :\n" +
            "• **Moyens** : coût de mise en œuvre, formation insuffisante.\n" +
            "• **Données** : peu de données fiables sur les compétences.\n" +
            "• **Prévision** : évolution des métiers difficile à prévoir, compétences vite obsolètes.\n" +
            "• **Humain** : résistance au changement, outils numériques mal appropriés.\n" +
            "La GPEC ne dissipe pas l’incertitude : elle prépare à y faire face.",
          exercise: vraiFaux(
            `${C3}_p3_q6`,
            "Vrai ou faux : une GPEC bien menée supprime toute incertitude sur l’évolution des métiers.",
            false,
            "La GPEC ne dissipe pas les incertitudes du futur ; elle permet de mieux s’y préparer.",
          ),
        },
        relierStep(
          7,
          'les ajustements',
          "Chaque mesure d’ajustement est interne ou externe.\nAvant de continuer, vérifie que tu sais relier chaque mesure à sa nature, de tête.",
          relier(
            `${C3}_p3_relier`,
            "Ajustements : relie chaque mesure à sa nature.",
            [
              ['Promotion', 'Mobilité verticale (interne)'],
              ['Poste équivalent ailleurs', 'Mobilité horizontale (interne)'],
              ['Retraite anticipée', 'Dégagement d’effectif (externe)'],
              ['Embauche d’un ingénieur', 'Recrutement externe'],
            ],
            "Promotion et poste équivalent restent dans l’entreprise ; retraite anticipée et embauche passent par l’extérieur.",
          ),
        ),
      ],
    }),
  ],
};

// ==========================================================================
// CHAPITRE 4 : LE SYSTÈME DE RÉMUNÉRATION
// ==========================================================================
export const MANAGEMENT_GRH_CH4: CurriculumChapter = {
  id: C4,
  subjectId: 'lmd_management_grh',
  gradeLevel: 'lmd_entd_l2',
  order: 4,
  title: 'Chapitre 4 — Le système de rémunération',
  summary:
    "Définir un système de rémunération, ses buts et ses quatre contraintes, les critères d’un système réussi, la démarche de choix, les modèles à statut et à résultats, la pyramide des rémunérations, les modes de fixation, puis les politiques individualisée, fixe et variable.",
  contentVersion: 2,
  source: 'ENTD L2 — Management et gestion des ressources humaines, chapitre 4',
  points: [
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C4}_p1`,
      order: 1,
      title: 'Le système de rémunération : buts, contraintes et qualités',
      summary:
        "Définir un système de rémunération, connaître ses trois buts, ses quatre contraintes (compétitivité externe, équité interne, équilibre financier, cadre juridique) et les sept critères d’un système réussi.",
      conceptExplanation:
        "Pour le salarié, la rémunération est un revenu qui lui permet de vivre et de s’insérer socialement ; c’est aussi un signe de la satisfaction de l’employeur. Pour l’entreprise, c’est une charge importante, à laquelle s’ajoutent les charges sociales patronales, fiscales et les frais d’entretien de la main-d’œuvre. C’est donc une variable de pilotage essentielle et un outil d’équilibre social interne : elle retient les salariés et attire de nouvelles compétences.\n\n" +
        "Un système de rémunération englobe les choix de structure, de composition et d’évolution des rémunérations de tout ou partie des salariés d’une entreprise ou d’un groupe, en cohérence avec ses objectifs stratégiques et ses pratiques. Il doit permettre d’embaucher, de garder et de motiver les salariés.\n\n" +
        "Il obéit à quatre contraintes. Le cadre juridique : respecter les normes du travail, l’égalité de rémunération, notamment un salaire minimum interprofessionnel garanti (SMIG) et l’égalité des salaires entre femmes et hommes. L’équilibre financier : la masse salariale est souvent le premier poste de dépense ; par exemple, 600 millions de FCFA de masse salariale sur 1 500 millions de charges représentent 600 ÷ 1 500 = 40 % des charges. L’équité interne : un sentiment de justice compte tenu des responsabilités, et un caractère incitatif qui encourage chacun à progresser ; le secret des salaires n’est qu’un palliatif équivoque à l’absence d’équilibre. L’équité externe, ou compétitivité : une organisation qui paie durablement moins que le marché, à qualification égale, recrute difficilement et peine à garder ses salariés.\n\n" +
        "Un système réussi est équitable (ressenti comme juste), compétitif (aligné sur le marché), en phase avec la stratégie, motivant, fédérateur (il renforce le sentiment d’appartenance par la participation collective aux résultats), flexible (primes variables, intéressement, adaptation à la conjoncture) et contrôlé (suivi de la masse salariale). Ces critères sont revus en permanence par la fonction RH et la direction générale.",
      keyRule:
        "Un système de rémunération sert à embaucher, garder et motiver ; il respecte quatre contraintes : cadre juridique (SMIG, égalité), équilibre financier (masse salariale), équité interne (justice, incitation), compétitivité externe (marché).",
      workedExample: {
        title: 'Diagnostiquer un système de rémunération',
        statement:
          "Une entreprise de services informatiques paie ses développeurs 20 % de moins que ses concurrents ; elle perd chaque année plusieurs développeurs. En interne, deux chefs de projet aux responsabilités identiques ont des salaires très différents, et la direction impose le secret des salaires. Quelles contraintes ne sont pas respectées ?",
        methodSteps: [
          "Salaires inférieurs au marché à qualification égale : la compétitivité (équité externe) n’est pas respectée, d’où les départs.",
          "Responsabilités identiques mais salaires très différents : l’équité interne n’est pas respectée.",
          "Le secret des salaires ne règle rien : ce n’est qu’un palliatif à l’absence d’équilibre.",
        ],
        conclusion:
          "Il faut rapprocher les salaires du marché et harmoniser les salaires à responsabilités égales, sans perdre de vue l’équilibre financier.",
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Le système',
          stepTitle: 'Définir un système de rémunération',
          paragraphText:
            "Un **système de rémunération** englobe les choix de structure, de composition et d’évolution des rémunérations des salariés, en cohérence avec la stratégie.\n" +
            "• **Trois buts** : embaucher, garder, motiver.\n" +
            "• **Double regard** : un revenu et une reconnaissance pour le salarié ; une charge importante et un outil de pilotage pour l’entreprise.",
          visualSchema: FIG.buts,
          exercise: qcm(
            `${C4}_p1_q1`,
            "Selon le cours, un système de rémunération efficace doit permettre de :",
            [
              'Embaucher, garder et motiver les salariés',
              'Réduire les salaires au minimum légal',
              'Remplacer l’évaluation des salariés',
              'Supprimer les primes',
            ],
            0,
            "Embaucher, garder et motiver : ce sont les trois buts d’un système de rémunération efficace.",
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'propriete',
          stepBadge: 'Contraintes',
          stepTheme: 'Quatre contraintes',
          stepTitle: 'Connaître les contraintes du système',
          paragraphText:
            "Quatre contraintes :\n" +
            "• **Cadre juridique** : salaire minimum (SMIG), égalité femmes-hommes, normes du travail.\n" +
            "• **Équilibre financier** : la masse salariale est souvent le premier poste de dépense.\n" +
            "• **Équité interne** : justice entre salariés, caractère incitatif.\n" +
            "• **Compétitivité externe** : rester proche des salaires du marché.",
          visualSchema: FIG.contraintes,
          exercise: qcm(
            `${C4}_p1_q2`,
            "Une entreprise doit verser au moins le salaire minimum interprofessionnel garanti et payer de la même façon femmes et hommes à travail égal. Quelle contrainte respecte-t-elle ?",
            ['L’équilibre financier', 'Le cadre juridique', 'La compétitivité externe', 'L’équité interne'],
            1,
            "Le salaire minimum et l’égalité des salaires femmes-hommes sont des règles légales : c’est le cadre juridique.",
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'exemple',
          stepBadge: 'Calcul',
          stepTheme: 'Masse salariale',
          stepTitle: 'Mesurer le poids de la masse salariale',
          paragraphText:
            "**Part de la masse salariale = masse salariale ÷ charges totales × 100.**\n" +
            "• **Exemple** : 600 millions de FCFA de masse salariale sur 1 500 millions de charges : 600 ÷ 1 500 = 40 %.\n" +
            "• **Usage** : des projections de la masse salariale éclairent les choix de dépenses RH.",
          visualSchema: FIG.masse,
          exercise: qcm(
            `${C4}_p1_q3`,
            "À toi : une entreprise a une masse salariale de 450 millions de FCFA pour 1 200 millions de charges totales. Quelle part de ses charges représente sa masse salariale ?",
            ['26,7 %', '37,5 %', '45 %', '62,5 %'],
            1,
            "450 ÷ 1 200 = 0,375, soit 37,5 % des charges.",
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'propriete',
          stepBadge: 'Équité',
          stepTheme: 'Interne et externe',
          stepTitle: 'Distinguer équité interne et équité externe',
          paragraphText:
            "Deux équités :\n" +
            "• **Interne** : un sentiment de justice compte tenu des responsabilités, et une rémunération qui encourage les efforts individuels.\n" +
            "• **Externe** : payer durablement moins que le marché, à qualification égale, rend le recrutement difficile et fait partir les salariés.",
          visualSchema: FIG.equite,
          exercise: vraiFaux(
            `${C4}_p1_q4`,
            "Vrai ou faux : une entreprise qui paie durablement ses ingénieurs nettement moins que le marché, à qualification égale, aura du mal à recruter et à les garder.",
            true,
            "C’est le double dysfonctionnement lié au non-respect de l’équité externe : recrutement malaisé et départs.",
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'propriete',
          stepBadge: 'Qualités',
          stepTheme: 'Sept critères',
          stepTitle: 'Reconnaître un système de rémunération réussi',
          paragraphText:
            "Sept critères de réussite :\n" +
            "• **Équitable** (juste) et **compétitif** (marché).\n" +
            "• **En phase avec la stratégie** et **motivant**.\n" +
            "• **Fédérateur** : il renforce le sentiment d’appartenance par la participation collective aux résultats.\n" +
            "• **Flexible** (part variable, intéressement) et **contrôlé** (suivi de la masse salariale).",
          visualSchema: FIG.qualitesSyst,
          exercise: trou(
            `${C4}_p1_q5`,
            "Un système qui associe tous les salariés aux résultats collectifs et renforce leur sentiment d’appartenance est dit ___.",
            ['fédérateur', 'compétitif', 'contrôlé', 'statique'],
            0,
            "Renforcer la participation collective et le sentiment d’appartenance, c’est le critère « fédérateur ».",
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Secret des salaires',
          stepTitle: 'Ne pas prendre le secret des salaires pour une solution',
          paragraphText:
            "Cacher les salaires ne crée pas l’équité.\n" +
            "• **Constat** : beaucoup d’organisations maintiennent le secret des rémunérations.\n" +
            "• **Analyse** : ce n’est qu’un palliatif équivoque à l’absence d’équilibre.\n" +
            "• **Solution** : un système juste, compréhensible et transparent.",
          exercise: qcm(
            `${C4}_p1_q6`,
            "Que dit le cours du secret des rémunérations pratiqué dans certaines organisations ?",
            [
              'C’est la meilleure garantie de l’équité interne',
              'C’est un palliatif équivoque à l’absence d’équilibre des salaires',
              'C’est une obligation légale',
              'C’est un critère d’un système fédérateur',
            ],
            1,
            "Le secret des salaires masque le déséquilibre sans le corriger : c’est un palliatif équivoque.",
          ),
        },
        relierStep(
          7,
          'les contraintes de rémunération',
          "Chaque contrainte protège un équilibre.\nAvant de continuer, vérifie que tu sais relier chaque contrainte à son contenu, de tête.",
          relier(
            `${C4}_p1_relier`,
            "Rémunération : relie chaque contrainte à son contenu.",
            [
              ['Cadre juridique', 'Salaire minimum et égalité'],
              ['Équilibre financier', 'Maîtriser la masse salariale'],
              ['Équité interne', 'Justice entre les salariés'],
              ['Compétitivité externe', 'Salaires proches du marché'],
            ],
            "Les quatre contraintes du système de rémunération : droit, finances, justice interne, marché.",
          ),
        ),
      ],
    }),

    // ------------------------------------------------------------------------
    makePoint({
      id: `${C4}_p2`,
      order: 2,
      title: 'Construire le système : modèles, pyramide et fixation',
      summary:
        "Suivre la démarche de choix d’un système de rémunération, distinguer modèles à statut et à résultats, lire la pyramide des rémunérations, calculer une part variable et connaître les modes de fixation des salaires.",
      conceptExplanation:
        "Choisir un système de rémunération suit cinq étapes. Analyser le contexte de l’organisation : taille et structure, secteur (public, privé, ONG, établissement scolaire), capacité financière, culture (performance, équité, stabilité), rareté des compétences, salaires pratiqués par la concurrence, cadre légal (SMIG, conventions collectives), situation économique. Définir les objectifs : attirer et retenir les talents, motiver, assurer l’équité interne et externe, maîtriser la masse salariale, encourager l’engagement. Évaluer les postes et les compétences : analyse des postes, classification des emplois (grilles salariales), niveaux de contribution. Choisir le type de système. Assurer l’équité et la transparence.\n\n" +
        "Il existe deux modèles. Dans le modèle à statut, le salarié est payé selon le poste occupé et la fonction exercée. Dans le modèle à résultats, une part importante de la rémunération dépend de la performance ou de l’activité (par exemple le personnel commercial) : chacun est payé selon sa contribution. Tous les systèmes réels se situent entre les deux, selon l’histoire, la culture et la stratégie de l’organisation.\n\n" +
        "La pyramide des rémunérations a une base, la rémunération directe, et un sommet, les périphériques légaux. La rémunération directe comprend une partie fixe (salaire de base et primes fixes, base de calcul des autres prestations) et une partie variable, individuelle (bonus liés à des objectifs négociés) ou collective (intéresser tous les salariés aux résultats de leur unité, ce qui soude les équipes). Les périphériques légaux, encadrés par la loi, regroupent la participation financière, les stock-options, l’épargne salariale et les placements. Exemple : 400 000 FCFA de fixe et 100 000 FCFA de variable font 500 000 FCFA, dont une part variable de 100 000 ÷ 500 000 = 20 %.\n\n" +
        "Quatre modes de fixation des salaires : la fixation centralisée par l’État (le SMIG), la négociation collective, l’arbitrage par les tribunaux du travail et l’accord entre le salarié et l’organisation. Dans l’économie formelle, on rencontre souvent des systèmes hybrides.",
      keyRule:
        "Modèle à statut = payer le poste ; modèle à résultats = payer la contribution ; rémunération directe = fixe + variable (individuelle, collective), complétée par les périphériques légaux ; part variable = variable ÷ rémunération totale.",
      workedExample: {
        title: 'Calculer la structure d’une rémunération',
        statement:
          "Une commerciale perçoit un salaire de base de 350 000 FCFA, une prime fixe de transport de 50 000 FCFA et un bonus sur objectifs de 200 000 FCFA. Calculer sa partie fixe, sa rémunération directe et la part variable.",
        methodSteps: [
          "Partie fixe : 350 000 + 50 000 = 400 000 FCFA.",
          "Rémunération directe : 400 000 + 200 000 = 600 000 FCFA.",
          "Part variable : 200 000 ÷ 600 000 ≈ 33,3 %.",
        ],
        conclusion:
          "Un tiers de sa rémunération dépend de ses résultats : son système est proche du modèle à résultats.",
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Cinq étapes',
          stepTitle: 'Choisir un système de rémunération',
          paragraphText:
            "Cinq étapes :\n" +
            "• **1. Analyser le contexte** : taille, secteur, finances, culture, marché du travail, cadre légal.\n" +
            "• **2. Définir les objectifs** : attirer, motiver, équité, maîtrise de la masse salariale.\n" +
            "• **3. Évaluer les postes et les compétences** : grilles salariales.\n" +
            "• **4. Choisir le type de système**.\n" +
            "• **5. Assurer l’équité et la transparence**.",
          visualSchema: FIG.choix,
          exercise: qcm(
            `${C4}_p2_q1`,
            "Une entreprise établit la classification de ses emplois et ses grilles salariales. À quelle étape du choix du système de rémunération se trouve-t-elle ?",
            ['Analyser le contexte', 'Définir les objectifs', 'Évaluer les postes et les compétences', 'Assurer la transparence'],
            2,
            "Analyse des postes, classification des emplois et grilles salariales forment l’étape d’évaluation des postes et des compétences.",
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'propriete',
          stepBadge: 'Modèles',
          stepTheme: 'Statut ou résultats',
          stepTitle: 'Distinguer modèle à statut et modèle à résultats',
          paragraphText:
            "Deux modèles :\n" +
            "• **À statut** : on paie le poste occupé et la fonction exercée.\n" +
            "• **À résultats** : une part importante dépend de la performance ou de l’activité (ex. personnel commercial) ; chacun est payé selon sa contribution.\n" +
            "Les systèmes réels se situent entre les deux.",
          visualSchema: FIG.modeles,
          exercise: qcm(
            `${C4}_p2_q2`,
            "Un agent immobilier touche surtout des commissions sur les ventes qu’il réalise. Son système est proche de quel modèle ?",
            ['Le modèle à statut', 'Le modèle à résultats', 'Le modèle fixe', 'Le modèle collectif'],
            1,
            "Quand la rémunération dépend surtout de l’activité réalisée, le système est proche du modèle à résultats.",
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'definition',
          stepBadge: 'Pyramide',
          stepTheme: 'Composantes',
          stepTitle: 'Lire la pyramide des rémunérations',
          paragraphText:
            "• **Rémunération directe** :\n" +
            "  – partie **fixe** : salaire de base et primes, base de calcul des autres prestations ;\n" +
            "  – partie **variable** : individuelle (objectifs) ou collective (résultats de l’unité).\n" +
            "• **Périphériques légaux** (encadrés par la loi) : participation, stock-options, épargne salariale, placements.",
          visualSchema: FIG.pyramideRem,
          exercise: trou(
            `${C4}_p2_q3`,
            "Le salaire de base appartient à la partie ___ de la rémunération directe.",
            ['fixe', 'variable', 'collective', 'aléatoire'],
            0,
            "Le salaire de base est fixé d’avance : il forme, avec les primes fixes, la partie fixe.",
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'exemple',
          stepBadge: 'Calcul',
          stepTheme: 'Part variable',
          stepTitle: 'Calculer la part variable d’une rémunération',
          paragraphText:
            "**Part variable = variable ÷ (fixe + variable) × 100.**\n" +
            "• **Exemple** : 400 000 FCFA de fixe et 100 000 FCFA de variable ; total 500 000 ; part variable 100 000 ÷ 500 000 = 20 %.",
          visualSchema: FIG.partVariable,
          exercise: qcm(
            `${C4}_p2_q4`,
            "À toi : un technicien commercial reçoit 300 000 FCFA de fixe et 100 000 FCFA de bonus sur objectifs. Quelle est la part variable de sa rémunération directe ?",
            ['20 %', '25 %', '30 %', '33,3 %'],
            1,
            "Total : 300 000 + 100 000 = 400 000 ; part variable : 100 000 ÷ 400 000 = 25 %.",
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'propriete',
          stepBadge: 'Fixation',
          stepTheme: 'Quatre modes',
          stepTitle: 'Connaître les modes de fixation des salaires',
          paragraphText:
            "Quatre modes de fixation :\n" +
            "• **L’État** fixe de façon centralisée le salaire minimum (SMIG).\n" +
            "• **La négociation collective** entre employeurs et syndicats.\n" +
            "• **L’arbitrage** des tribunaux du travail.\n" +
            "• **L’accord** entre le salarié et l’organisation.\n" +
            "Souvent, ces modes se combinent (systèmes hybrides).",
          visualSchema: FIG.fixation,
          exercise: qcm(
            `${C4}_p2_q5`,
            "Les syndicats et les organisations patronales d’une branche signent un accord qui fixe les salaires minimaux de chaque catégorie. Quel mode de fixation est utilisé ?",
            ['La fixation centralisée par l’État', 'La négociation collective', 'L’arbitrage des tribunaux', 'L’accord individuel'],
            1,
            "Un accord entre syndicats et employeurs relève de la négociation collective.",
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Individuelle ou collective',
          stepTitle: 'Distinguer part variable individuelle et collective',
          paragraphText:
            "Deux parts variables à ne pas confondre :\n" +
            "• **Individuelle** : bonus liés à des objectifs personnels fixés à l’avance ; son succès dépend de la qualité de la négociation des objectifs.\n" +
            "• **Collective** : intéresse tous les salariés aux résultats de leur unité ; elle développe le sentiment d’appartenance et soude les équipes.",
          exercise: vraiFaux(
            `${C4}_p2_q6`,
            "Vrai ou faux : une prime versée à toute l’équipe quand le service atteint son objectif annuel est une part variable individuelle.",
            false,
            "Une prime liée aux résultats de l’unité et versée à tous est une part variable collective.",
          ),
        },
        relierStep(
          7,
          'la structure de la rémunération',
          "Chaque élément a sa place dans la pyramide des rémunérations.\nAvant de continuer, vérifie que tu sais relier chaque élément à sa catégorie, de tête.",
          relier(
            `${C4}_p2_relier`,
            "Pyramide des rémunérations : relie chaque élément à sa catégorie.",
            [
              ['Salaire de base', 'Partie fixe'],
              ['Bonus sur objectifs personnels', 'Variable individuelle'],
              ['Prime d’équipe', 'Variable collective'],
              ['Épargne salariale', 'Périphérique légal'],
            ],
            "Fixe à la base, variable individuelle ou collective au-dessus, périphériques légaux au sommet.",
          ),
        ),
      ],
    }),

    // ------------------------------------------------------------------------
    makePoint({
      id: `${C4}_p3`,
      order: 3,
      title: 'Les politiques de rémunération : individualisée, fixe, variable',
      summary:
        "Distinguer les politiques de rémunération individualisée, fixe et variable, leurs avantages et inconvénients, les critères et les formes de la rémunération variable, et calculer une commission.",
      conceptExplanation:
        "La politique de rémunération soutient la stratégie : elle influence la valeur ajoutée et le comportement des salariés. On en distingue trois types.\n\n" +
        "La politique individualisée rémunère chaque salarié selon ses performances et l’efficacité de son travail : intensité des efforts, implication dans les objectifs, atteinte d’objectifs individuels fixés à l’avance, capacité à répondre à l’imprévu, contribution à l’équipe. Ses inconvénients : des tensions, car les outils d’évaluation sont souvent peu fiables et mal acceptés (les décideurs « saupoudrent » faute d’outils incontestables), et des comportements individualistes qui affaiblissent le sentiment d’appartenance.\n\n" +
        "La politique fixe correspond à un temps de travail déterminé, en général le mois (ou un horaire hebdomadaire habituel). Avantages : loyauté du personnel, recrutement facilité, efforts faciles à orienter, marge confortable en période de croissance. Inconvénients : faible stimulation, elle favorise les salariés les moins productifs, et le salaire reste incompressible en cas de récession.\n\n" +
        "La politique variable verse un salaire différent du salaire fixe « normal », avec une part d’incertitude pour l’employeur comme pour le salarié. Ses critères doivent être objectifs, précis et vérifiables, pour ne pas dépendre de la seule volonté de l’employeur : quantitatifs (volume, chiffre d’affaires) et qualitatifs (articles défectueux, retours clients, taux d’accidents du travail). Ses formes : primes individuelles (objectifs personnels), primes collectives (résultats de l’entreprise ou de l’unité), intéressement (rémunération collective aléatoire, calculée par une formule liée aux performances), participation (une partie du bénéfice placée dans une réserve spéciale, répartie entre les salariés après une période d’indisponibilité) et épargne salariale (plan d’épargne, actionnariat, stock-options, fonds de pension). Avantages : motivation par les objectifs, salaires liés à la performance, valorisation des contributions alignées sur la stratégie, possibilité d’atteindre les salaires les plus élevés. La rémunération peut varier d’un mois sur l’autre et baisser légalement si l’activité diminue fortement, à condition notamment de respecter le SMIG. Inconvénients : inégalités croissantes, individualisme et « mercenariat », démotivation par insécurité, bonus considérés comme un dû, frustrations par comparaison.\n\n" +
        "Exemple de commission : 5 % sur 2 000 000 FCFA de ventes donnent 0,05 × 2 000 000 = 100 000 FCFA de prime.\n\n" +
        "Un bon système doit être avant tout facilement compréhensible et concilier l’équité sociale, la bonne gestion de l’entreprise et les forces du marché.",
      keyRule:
        "Individualisée = payer la performance de chacun (risque de tensions et d’individualisme) ; fixe = sécurité mais faible stimulation ; variable = critères objectifs et vérifiables, formes individuelles et collectives (intéressement, participation, épargne), sans jamais descendre sous le SMIG.",
      workedExample: {
        title: 'Calculer une rémunération avec commission',
        statement:
          "Une vendeuse a un salaire fixe de 200 000 FCFA et une commission de 3 % sur ses ventes. En mars, elle vend pour 6 000 000 FCFA ; en avril, pour 2 500 000 FCFA. Calculer sa rémunération de chaque mois.",
        methodSteps: [
          "Mars : commission 0,03 × 6 000 000 = 180 000 ; rémunération 200 000 + 180 000 = 380 000 FCFA.",
          "Avril : commission 0,03 × 2 500 000 = 75 000 ; rémunération 200 000 + 75 000 = 275 000 FCFA.",
        ],
        conclusion:
          "La rémunération varie d’un mois sur l’autre avec l’activité : c’est le principe de la rémunération variable, qui doit toujours rester au-dessus du salaire minimum.",
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Individualisée',
          stepTheme: 'Politique individualisée',
          stepTitle: 'Comprendre la rémunération individualisée',
          paragraphText:
            "La **politique individualisée** paie chaque salarié selon ses performances : efforts, implication, objectifs individuels atteints, réaction à l’imprévu, contribution à l’équipe.\n" +
            "• **Inconvénients** : tensions (outils d’évaluation peu fiables, « saupoudrage »), individualisme et perte du sentiment d’appartenance.",
          exercise: qcm(
            `${C4}_p3_q1`,
            "Quel inconvénient le cours attribue-t-il à la rémunération individualisée ?",
            [
              'Elle empêche toute motivation',
              'Elle crée des tensions, car les outils d’évaluation sont souvent peu fiables et mal acceptés',
              'Elle est interdite par la loi',
              'Elle supprime le salaire minimum',
            ],
            1,
            "Les outils d’évaluation contestés créent des tensions, et l’individualisme peut affaiblir le sentiment d’appartenance.",
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'propriete',
          stepBadge: 'Fixe',
          stepTheme: 'Politique fixe',
          stepTitle: 'Peser la rémunération fixe',
          paragraphText:
            "La **rémunération fixe** correspond à un temps de travail déterminé, en général le mois.\n" +
            "• **Avantages** : loyauté, recrutement facilité, efforts faciles à orienter, marge confortable en croissance.\n" +
            "• **Inconvénients** : faible stimulation, favorise les moins productifs, salaire incompressible en récession.",
          visualSchema: FIG.fixe,
          exercise: vraiFaux(
            `${C4}_p3_q2`,
            "Vrai ou faux : en période de récession, une rémunération entièrement fixe permet à l’entreprise de baisser facilement sa masse salariale.",
            false,
            "Le salaire fixe est incompressible en cas de récession : c’est l’un de ses inconvénients.",
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'propriete',
          stepBadge: 'Variable',
          stepTheme: 'Critères',
          stepTitle: 'Fixer des critères de rémunération variable',
          paragraphText:
            "Les critères doivent être **objectifs, précis et vérifiables**, pour ne pas dépendre de la seule volonté de l’employeur.\n" +
            "• **Quantitatifs** : volume produit, chiffre d’affaires.\n" +
            "• **Qualitatifs** : articles défectueux, retours clients, taux d’accidents du travail.",
          exercise: trou(
            `${C4}_p3_q3`,
            "Le nombre de retours clients et le taux d’articles défectueux sont des critères ___ de rémunération variable.",
            ['qualitatifs', 'quantitatifs', 'fixes', 'légaux'],
            0,
            "Ils mesurent la qualité du travail, et non son volume : ce sont des critères qualitatifs.",
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'definition',
          stepBadge: 'Formes',
          stepTheme: 'Cinq formes',
          stepTitle: 'Connaître les formes de rémunération variable',
          paragraphText:
            "Cinq formes :\n" +
            "• **Prime individuelle** : objectifs personnels atteints.\n" +
            "• **Prime collective** : résultats de l’entreprise ou de l’unité.\n" +
            "• **Intéressement** : rémunération collective aléatoire, calculée par une formule liée aux performances.\n" +
            "• **Participation** : une partie du bénéfice placée dans une réserve spéciale, répartie après une période d’indisponibilité.\n" +
            "• **Épargne salariale** : plan d’épargne, actionnariat, stock-options, fonds de pension.",
          visualSchema: FIG.formesVariable,
          exercise: qcm(
            `${C4}_p3_q4`,
            "Un accord prévoit qu’une partie du bénéfice annuel soit placée dans une réserve spéciale, bloquée quelques années, puis répartie entre les salariés. De quelle forme s’agit-il ?",
            ['La prime individuelle', 'L’intéressement', 'La participation', 'Le salaire de base'],
            2,
            "Une part du bénéfice mise en réserve et répartie après une période d’indisponibilité, c’est la participation.",
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Limite légale',
          stepTitle: 'Connaître les avantages, les risques et la limite du variable',
          paragraphText:
            "La rémunération variable :\n" +
            "• **Avantages** : motive par les objectifs, lie le salaire à la performance, valorise les contributions alignées sur la stratégie.\n" +
            "• **Risques** : inégalités, individualisme, « mercenariat », insécurité, bonus vus comme un dû.\n" +
            "• **Limite** : elle peut baisser légalement si l’activité chute, mais jamais sous le salaire minimum (SMIG).",
          visualSchema: FIG.variable,
          exercise: vraiFaux(
            `${C4}_p3_q5`,
            "Vrai ou faux : lors d’un mois très faible, la rémunération variable peut légalement faire descendre le salaire d’un vendeur en dessous du salaire minimum.",
            false,
            "La rémunération peut baisser avec l’activité, mais sous réserve de respecter le salaire minimum (SMIG).",
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'exemple',
          stepBadge: 'Calcul',
          stepTheme: 'Commission',
          stepTitle: 'Calculer une commission sur ventes',
          paragraphText:
            "**Commission = taux × montant des ventes** ; rémunération du mois = fixe + commission.\n" +
            "• **Exemple** : 5 % sur 2 000 000 FCFA de ventes : 0,05 × 2 000 000 = 100 000 FCFA de prime.",
          visualSchema: FIG.commission,
          exercise: qcm(
            `${C4}_p3_q6`,
            "À toi : un commercial a un fixe de 250 000 FCFA et une commission de 4 % sur ses ventes. Ce mois-ci, il vend pour 3 500 000 FCFA. Quelle est sa rémunération du mois ?",
            ['290 000 FCFA', '350 000 FCFA', '390 000 FCFA', '400 000 FCFA'],
            2,
            "Commission : 0,04 × 3 500 000 = 140 000 ; rémunération : 250 000 + 140 000 = 390 000 FCFA.",
          ),
        },
        relierStep(
          7,
          'les formes de rémunération',
          "Chaque forme de rémunération a son principe.\nAvant de continuer, vérifie que tu sais relier chaque forme à son principe, de tête.",
          relier(
            `${C4}_p3_relier`,
            "Politiques de rémunération : relie chaque forme à son principe.",
            [
              ['Rémunération fixe', 'Temps de travail déterminé'],
              ['Prime individuelle', 'Objectifs personnels atteints'],
              ['Intéressement', 'Formule liée aux performances'],
              ['Participation', 'Part du bénéfice mise en réserve'],
            ],
            "Le fixe paie le temps, la prime individuelle les objectifs, l’intéressement les performances collectives, la participation une part du bénéfice.",
          ),
        ),
      ],
    }),
  ],
};
