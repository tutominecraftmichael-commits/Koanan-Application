import type { CurriculumChapter } from '../../../../lib/curriculum/types';
import { makePoint, qcm, relier, relierStep, trou, vraiFaux } from './_helpers';
import { barres, chaines, droiteNum, echanges, emboites, etoile, frise, matrice, param, plan, processus, pyramide } from './_figures';

const C1 = 'lmd_entd_l2_finances_publiques_ch1';
const C2 = 'lmd_entd_l2_finances_publiques_ch2';

// Schémas dessinés par le code : contenu de la carte, jamais les données de la question.
type Pt = [number, number];
const rect = (x1: number, y1: number, x2: number, y2: number): Pt[] => [[x1, y1], [x2, y1], [x2, y2], [x1, y2]];
const FIG = {
  personnes: etoile(
    'Les personnes publiques',
    'Les finances publiques régissent les ressources et les dépenses des personnes morales de droit public.',
    'Finances\npubliques',
    [
      { label: 'État', color: 'blue' },
      { label: 'Collectivités\nterritoriales', color: 'violet' },
      { label: 'Organismes de\nsécurité sociale', color: 'green' },
      { label: 'Établissements\npublics', color: 'orange' },
    ],
  ),
  perimetre: pyramide('Le périmètre des finances publiques', 'Cinq catégories d’acteurs publics, du cœur de l’État jusqu’au secteur public élargi.', {
    style: 'stack',
    layers: [
      { badge: '1', title: 'État', subtitle: 'ministères, institutions ; budget général voté par le Parlement', color: 'blue' },
      { badge: '2', title: 'Collectivités territoriales', subtitle: 'communes, régions, districts ; budgets propres, tutelle', color: 'violet' },
      { badge: '3', title: 'Établissements publics et agences', subtitle: 'universités, hôpitaux ; subventions et tutelle', color: 'orange' },
      { badge: '4', title: 'Organismes de sécurité sociale', subtitle: 'prévoyance sociale, retraite, assurance maladie', color: 'green' },
      { badge: '5', title: 'Entreprises publiques', subtitle: 'logique commerciale : secteur public élargi', color: 'slate' },
    ],
  }),
  musgrave: etoile(
    'Les trois fonctions de Musgrave',
    'Richard Musgrave (1959) : trois raisons pour l’État d’intervenir financièrement.',
    'Intervention\nde l’État',
    [
      { label: 'Allocation\nce que le marché\nfournit mal', color: 'blue' },
      { label: 'Redistribution\nréduire les\ninégalités', color: 'green' },
      { label: 'Stabilisation\namortir les chocs', color: 'orange' },
    ],
    'slate',
  ),
  publicPrive: chaines(
    'Finances publiques ou finances privées',
    'Cinq critères opposent une personne publique à une entreprise ou un ménage.',
    ['Critère', 'Public', 'Privé'],
    [
      ['Finalité', 'intérêt général', 'profit, bien-être\nindividuel'],
      ['Ressources', 'impôts, dons,\nemprunts', 'ventes, revenus,\ncrédit'],
      ['Engagement', 'dans la limite\ndes crédits votés', 'selon la\ntrésorerie'],
      ['Contrôle', 'Parlement, Cour\ndes comptes, citoyens', 'actionnaires,\ncommissaires aux comptes'],
    ],
    ['slate', 'blue', 'orange'],
  ),
  elargi: emboites('Le secteur public élargi', 'Les entreprises publiques vendent des biens ou des services : elles s’ajoutent à l’administration, qui vit des prélèvements obligatoires.', [
    { label: 'Secteur public élargi', sub: 'ajoute les entreprises publiques', color: 'slate' },
    { label: 'Administration', sub: 'vit des prélèvements\nobligatoires', color: 'blue' },
  ]),
  stabilisation: plan('La fonction de stabilisation', 'Face à un choc temporaire, l’État soutient l’activité le temps de la crise : la chute est moins profonde.', {
    xMin: 0,
    xMax: 10,
    yMin: 0,
    yMax: 7.5,
    pas: 0,
    hauteur: 260,
    xLabel: 'temps',
    yLabel: 'activité',
    courbes: [
      { pts: param((t) => t, (t) => 6 - 4 * Math.exp(-((t - 5) ** 2) / 2), 0.3, 9.7), color: 'orange', dashed: true, width: 2 },
      { pts: param((t) => t, (t) => 6 - 1.6 * Math.exp(-((t - 5) ** 2) / 2), 0.3, 9.7), color: 'green', width: 2.5 },
    ],
    segments: [{ a: [5, 7.2], b: [5, 6.3], color: 'slate', arrow: true }],
    textes: [
      { at: [5, 7.35], text: 'choc', color: 'slate', bold: true },
      { at: [5, 1.4], text: 'sans soutien', color: 'orange', bold: true },
      { at: [8.2, 6.7], text: 'avec soutien de l’État', color: 'green', bold: true },
    ],
  }),
  annualite: frise('Un marché de route sur 3 ans', 'Exemple de la carte : l’engagement global est autorisé dès l’année 1, les paiements sont votés chaque année.', [
    { date: 'Année 1', label: 'autorisation\nd’engagement globale\n+ crédits de paiement', color: 'blue' },
    { date: 'Année 2', label: 'crédits de\npaiement', color: 'green' },
    { date: 'Année 3', label: 'crédits de\npaiement', color: 'green' },
  ]),
  insincere: processus('Un budget insincère', 'Des hypothèses prudentes, proches des prévisions indépendantes, évitent ce scénario.', {
    direction: 'vertical',
    steps: [
      { label: 'Croissance surestimée', kind: 'start', color: 'orange' },
      { label: 'Recettes prévues gonflées, déficit masqué', kind: 'process', color: 'orange' },
      { label: 'En cours d’année, les recettes manquent', kind: 'process', color: 'slate' },
      { label: 'Loi de finances rectificative ou coupes', kind: 'end', color: 'slate' },
    ],
  }),
  directives: etoile(
    'Les directives de l’UEMOA de 2009',
    'Un cadre harmonisé que chaque État membre transpose dans ses textes nationaux.',
    'Directives\n2009',
    [
      { label: 'Lois de\nfinances', color: 'blue' },
      { label: 'Comptabilité\npublique', color: 'violet' },
      { label: 'Nomenclature\nbudgétaire', color: 'green' },
      { label: 'Plan comptable\nde l’État', color: 'orange' },
      { label: 'Code de\ntransparence', color: 'slate' },
    ],
  ),
  cadre: frise('Du cadre communautaire au budget-programme', 'La Constitution fonde les pouvoirs budgétaires ; les textes nationaux transposent les directives.', [
    { date: '2009', label: 'directives\nde l’UEMOA', color: 'violet' },
    { date: '2014', label: 'loi organique\nrelative aux lois\nde finances', color: 'blue' },
    { date: 'Janvier 2020', label: 'budget-programme\nappliqué', color: 'green' },
  ]),
  solde: droiteNum('Solde budgétaire rapporté au PIB (en %)', 'Exemple de la carte : −1 250 ÷ 50 000 = −2,5 % ; le critère est respecté tant que le solde reste au-dessus de −3 %.', {
    min: -6,
    max: 0,
    pas: 1,
    intervalles: [
      { from: -6, to: -3, color: 'orange', label: 'non respecté' },
      { from: -3, to: 0, color: 'green', label: 'respecté' },
    ],
    points: [{ x: -2.5, color: 'blue', below: 'exemple' }],
  }),
  dette: droiteNum('Encours de la dette rapporté au PIB (en %)', 'Exemple de la carte : 30 000 ÷ 50 000 = 60 % ; le plafond est de 70 %.', {
    min: 0,
    max: 100,
    pas: 10,
    intervalles: [
      { from: 0, to: 70, color: 'green', label: 'respecté' },
      { from: 70, to: 100, color: 'orange', label: 'dépassé' },
    ],
    points: [{ x: 60, color: 'blue', below: 'exemple' }],
  }),
  inflation: droiteNum('Taux d’inflation annuel (en %)', 'Exemple de la carte : l’IPC passe de 100 à 102,5, soit (102,5 − 100) ÷ 100 = 2,5 %, sous le plafond de 3 %.', {
    min: 0,
    max: 6,
    pas: 1,
    intervalles: [
      { from: 0, to: 3, color: 'green', label: 'respecté' },
      { from: 3, to: 6, color: 'orange', label: 'dépassé' },
    ],
    points: [{ x: 2.5, color: 'blue', below: 'exemple' }],
  }),
  masse: droiteNum('Masse salariale rapportée aux recettes fiscales (en %)', 'Exemple de la carte : 2 200 ÷ 6 600 ≈ 33,3 %, juste sous le plafond de 35 %.', {
    min: 0,
    max: 50,
    pas: 5,
    intervalles: [
      { from: 0, to: 35, color: 'green', label: 'respecté' },
      { from: 35, to: 50, color: 'orange', label: 'dépassé' },
    ],
    points: [{ x: 33.3, color: 'blue', below: 'exemple' }],
  }),
  pression: droiteNum('Pression fiscale (en % du PIB)', 'Exemple de la carte : 6 600 ÷ 50 000 = 13,2 %, sous le minimum : l’assiette est trop étroite.', {
    min: 0,
    max: 30,
    pas: 5,
    intervalles: [
      { from: 0, to: 20, color: 'orange', label: 'insuffisant' },
      { from: 20, to: 30, color: 'green', label: 'atteint' },
    ],
    points: [{ x: 13.2, color: 'blue', below: 'exemple' }],
  }),
  primaire: chaines(
    'Le solde primaire (en milliards de FCFA)',
    'Exemple de la carte : le solde primaire est négatif, l’État emprunte même pour payer ses intérêts et la dette s’alourdit.',
    ['Recettes totales', 'Dépenses hors intérêts', 'Solde primaire'],
    [['9 000', '10 250 − 900\n= 9 350', '9 000 − 9 350\n= −350']],
    ['green', 'orange', 'slate'],
  ),
  ministeres: echanges('Préparer le budget', 'L’Économie et le Plan cadrent ; le Budget prépare la loi de finances et pilote son exécution.', [
    { gauche: 'Économie\net Plan', droite: 'Budget\n(DGBF)', aller: 'cadrage', couleurs: ['violet', 'blue'] },
  ]),
  argent: echanges('Encaisser et payer', 'Les impôts et les douanes encaissent ; le Trésor, comptable de l’État, paie et gère la trésorerie.', [
    { gauche: 'Entreprises,\nménages', droite: 'Direction\ndes impôts', aller: 'impôts intérieurs', couleurs: ['slate', 'blue'] },
    { gauche: 'Importateurs', droite: 'Direction\ndes douanes', aller: 'droits et taxes', couleurs: ['slate', 'violet'] },
    { gauche: 'Trésor\npublic', droite: 'Fournisseurs,\nagents', aller: 'paiements', couleurs: ['green', 'slate'] },
  ]),
  controleurs: chaines(
    'Autoriser et contrôler',
    'Le Parlement autorise et contrôle ; la Cour des comptes juge et évalue après coup.',
    ['Institution', 'Rôle', 'Outils'],
    [
      ['Parlement', 'autorise et\ncontrôle', 'loi de finances,\nloi de règlement'],
      ['Cour des comptes', 'contrôle\njuridictionnel', 'jugement des comptes,\nrapports'],
    ],
    ['slate', 'blue', 'green'],
  ),
  separation: echanges('Celui qui décide, celui qui paie', 'Les deux fonctions sont incompatibles : une même personne ne peut pas les exercer.', [
    { gauche: 'Ordonnateur\ndécide', droite: 'Comptable\npublic paie', aller: 'mandat', couleurs: ['blue', 'green'] },
  ]),
  responsable: processus('Le contrôle du comptable', 'S’il paie une dépense irrégulière, il peut devoir la rembourser sur ses propres deniers.', {
    direction: 'vertical',
    steps: [
      { label: 'Mandat reçu de l’ordonnateur', kind: 'start', color: 'blue' },
      { label: 'Les pièces sont-elles régulières ?', kind: 'decision', color: 'violet', branchLabel: 'Non', branchTarget: 'il refuse de payer' },
      { label: 'Il paie le fournisseur', kind: 'end', color: 'green' },
    ],
  }),
  lois: frise('Trois lois de finances pour un exercice', 'La LFI et la LFR prévoient et autorisent ; la loi de règlement constate.', [
    { date: 'Avant le 1er janvier', label: 'LFI\nprévoit et autorise', color: 'blue' },
    { date: 'En cours d’année', label: 'LFR\ncorrige si besoin', color: 'orange' },
    { date: 'Après la clôture', label: 'loi de règlement\nconstate', color: 'green' },
  ]),
  quatreAngles: chaines(
    'Une dépense, quatre lectures',
    'Exemple de la carte : achat de manuels scolaires par le ministère de l’Éducation.',
    ['Question', 'Classification', 'Réponse'],
    [
      ['Qui dépense ?', 'administrative', 'ministère de\nl’Éducation'],
      ['Quelle nature ?', 'économique', 'biens et\nservices'],
      ['Pour quelle fonction ?', 'fonctionnelle', 'éducation'],
      ['Pour quel résultat ?', 'par programme', '« Réussite\nau primaire »'],
    ],
    ['slate', 'blue', 'green'],
  ),
  classifications: matrice('Quelle classification pour quelle question ?', 'On choisit la lecture du budget selon ce que l’on cherche.', {
    topLeft: { title: 'Administrative', items: ['Qui est responsable ?'], color: 'blue' },
    topRight: { title: 'Économique', items: ['Salaires ou investissement ?'], color: 'violet' },
    bottomLeft: { title: 'Fonctionnelle', items: ['Quelles priorités sociales ?'], color: 'orange' },
    bottomRight: { title: 'Par programme', items: ['Les résultats sont-ils atteints ?'], color: 'green' },
  }),
  programme: etoile(
    'Ce que porte un programme',
    'Un programme regroupe des actions qui concourent à une même politique publique.',
    'Programme',
    [
      { label: 'Objectifs', color: 'blue' },
      { label: 'Indicateurs', color: 'green' },
      { label: 'Responsable', color: 'orange' },
    ],
    'violet',
  ),
  niveaux: pyramide('Les trois niveaux du budget-programme', 'Du programme, qui porte la politique publique, jusqu’à l’action où l’on engage les dépenses.', {
    style: 'stack',
    layers: [
      { badge: '1', title: 'Programme', subtitle: 'politique publique, objectifs, indicateurs', color: 'violet' },
      { badge: '2', title: 'Budget opérationnel de programme', subtitle: 'déclinaison pour une structure ou un territoire', color: 'blue' },
      { badge: '3', title: 'Action ou activité', subtitle: 'niveau où l’on engage les dépenses', color: 'green' },
    ],
  }),
  aeCp: chaines(
    'Deux plafonds votés',
    'Exemple de la carte : marché de route de 900 millions de FCFA sur 3 ans.',
    ['Plafond', 'Autorise à…', 'Exemple'],
    [
      ['Autorisations\nd’engagement', 'signer contrats\net marchés', '900 millions\nen année 1'],
      ['Crédits de\npaiement', 'payer dans\nl’année', 'une part\nchaque année'],
    ],
    ['slate', 'blue', 'green'],
  ),
  echeancier: barres('Échéancier des crédits de paiement (en millions de FCFA)', 'Exemple de la carte : 900 millions d’AE ; la dernière année reçoit 900 − 200 − 400 = 300 millions.', {
    bars: [
      { label: 'Année 1', value: 200, color: 'blue', annotation: '200' },
      { label: 'Année 2', value: 400, color: 'blue', annotation: '400' },
      { label: 'Année 3', value: 300, color: 'green', annotation: '300' },
    ],
  }),
  arrieres: processus('Engager n’est pas payer', 'Toutes les AE peuvent être là sans les CP de l’année : les paiements prennent du retard.', {
    direction: 'vertical',
    steps: [
      { label: 'AE disponibles : le contrat est signé', kind: 'start', color: 'blue' },
      { label: 'Les CP de l’année suffisent-ils ?', kind: 'decision', color: 'violet', branchLabel: 'Non', branchTarget: 'paiements retardés, arriérés' },
      { label: 'L’entreprise est payée', kind: 'end', color: 'green' },
    ],
  }),
  roles: chaines(
    'Qui rend compte de quoi ?',
    'Chaque niveau du budget-programme a son responsable.',
    ['Responsable', 'Rôle'],
    [
      ['Responsable\nde programme', 'fixe les objectifs,\nrend compte des résultats'],
      ['Responsable\nde BOP', 'met en œuvre\nlocalement'],
      ['Gestionnaires\nde crédits', 'engagent les dépenses\nau niveau des actions'],
    ],
    ['violet', 'blue'],
  ),
  cycleBudget: frise('Les quatre étapes du cycle budgétaire', 'Le contrôle intervient avant, pendant et après l’exécution.', [
    { date: '1. Élaboration', label: 'février →\nseptembre', color: 'blue' },
    { date: '2. Vote', label: 'octobre →\ndécembre', color: 'violet' },
    { date: '3. Exécution', label: '1er janvier →\n31 décembre', color: 'green' },
    { date: '4. Contrôle', label: 'avant, pendant,\naprès', color: 'orange' },
  ]),
  elaboration: processus('L’élaboration du budget', 'De l’hypothèse de croissance au projet de loi de finances.', {
    direction: 'vertical',
    steps: [
      { label: 'Cadrage macroéconomique', sublabel: 'croissance, inflation, recettes, déficit soutenable', kind: 'start', color: 'blue' },
      { label: 'DPBEP', sublabel: 'plafonds sur trois ans, débat d’orientation budgétaire', kind: 'process', color: 'violet' },
      { label: 'Lettre de cadrage, conférences budgétaires', sublabel: 'chaque ministère présente ses besoins', kind: 'process', color: 'orange' },
      { label: 'Arbitrage final', kind: 'process', color: 'slate' },
      { label: 'Projet adopté en Conseil des ministres', kind: 'end', color: 'green' },
    ],
  }),
  limitatif: plan('Crédit limitatif, crédit évaluatif', 'Le crédit limitatif est la règle ; le crédit évaluatif peut être dépassé pour honorer une obligation.', {
    xMin: 0,
    xMax: 20,
    yMin: 0,
    yMax: 10,
    pas: 0,
    axes: false,
    hauteur: 250,
    zones: [
      { pts: rect(3, 1, 7, 6), color: 'green' },
      { pts: rect(14, 1, 17.5, 8.2), color: 'orange' },
    ],
    segments: [
      { a: [1.5, 6.5], b: [8.5, 6.5], color: 'red', dashed: true, width: 2 },
      { a: [11.5, 6.5], b: [18.5, 6.5], color: 'red', dashed: true, width: 2 },
      { a: [1, 1], b: [19, 1], color: 'slate', width: 1.5 },
    ],
    textes: [
      { at: [5, 7.1], text: 'crédit voté', color: 'red', size: 10 },
      { at: [15.75, 9], text: 'dépassement possible', color: 'orange', size: 10, bold: true },
      { at: [12.4, 7.1], text: 'crédit voté', color: 'red', size: 10 },
      { at: [5, 0.3], text: 'Limitatif : règle générale', color: 'green', bold: true },
      { at: [15, 0.3], text: 'Évaluatif : service de la dette', color: 'orange', bold: true },
    ],
  }),
  phases: chaines(
    'La chaîne de la dépense',
    'Les trois premières phases relèvent de l’ordonnateur ; le comptable public contrôle puis paie.',
    ['Phase', 'Acteur', 'Pièce'],
    [
      ['1. Engagement', 'ordonnateur', 'bon de commande'],
      ['2. Liquidation', 'ordonnateur', 'service fait vérifié'],
      ['3. Ordonnancement', 'ordonnateur', 'mandat de paiement'],
      ['4. Paiement', 'comptable public', 'virement après contrôle'],
    ],
    ['slate', 'blue', 'green'],
  ),
  parlement: frise('Le Parlement contrôle à trois moments', 'Ses commissions des finances et ses assemblées suivent le budget de bout en bout.', [
    { date: 'Avant', label: 'vote de la loi\nde finances,\namendements', color: 'blue' },
    { date: 'Pendant', label: 'questions,\nauditions\ndes ministres', color: 'violet' },
    { date: 'Après', label: 'vote de la loi\nde règlement', color: 'green' },
  ]),
  visa: processus('Le contrôle a priori', 'Il empêche une dépense irrégulière avant qu’elle ne soit engagée.', {
    direction: 'vertical',
    steps: [
      { label: 'Projet d’engagement', kind: 'start', color: 'slate' },
      { label: 'Crédit disponible, bonne imputation, pièces complètes ?', kind: 'decision', color: 'violet', branchLabel: 'Non', branchTarget: 'refus de visa' },
      { label: 'Visa : la dépense peut être engagée', kind: 'end', color: 'green' },
    ],
  }),
  interneExterne: chaines(
    'Inspection ou Cour des comptes ?',
    'Deux contrôles a posteriori de nature différente.',
    ['Contrôleur', 'Nature', 'Résultat'],
    [
      ['Inspections\ngénérales', 'interne,\nnon juridictionnel', 'rapports d’audit,\nrecommandations'],
      ['Cour des\ncomptes', 'externe,\njuridictionnel', 'jugement\ndes comptes'],
    ],
    ['slate', 'blue', 'green'],
  ),
  moments: chaines(
    'Chaque contrôle à son moment',
    'Avant, pendant ou après l’exécution du budget.',
    ['Moment', 'Contrôles'],
    [
      ['Avant l’engagement', 'contrôle financier (visa)'],
      ['Pendant l’exécution', 'questions parlementaires,\ncontrôle citoyen'],
      ['Après l’exécution', 'Cour des comptes, inspections,\nloi de règlement'],
    ],
    ['slate', 'blue'],
  ),
};

// ==========================================================================
// CHAPITRE 1 : INTRODUCTION AUX FINANCES PUBLIQUES
// ==========================================================================
export const FINANCES_PUBLIQUES_CH1: CurriculumChapter = {
  id: C1,
  subjectId: 'lmd_finances_publiques',
  gradeLevel: 'lmd_entd_l2',
  order: 1,
  title: 'Chapitre 1 — Introduction aux finances publiques',
  summary:
    "Définir les finances publiques et leur périmètre, connaître les fonctions de Musgrave, les grands principes budgétaires, le cadre juridique de l’UEMOA et ses critères de convergence, puis les institutions financières publiques et la séparation de l’ordonnateur et du comptable.",
  contentVersion: 2,
  source: 'ENTD L2 — Finances publiques à l’ère du numérique, chapitre 1',
  points: [
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C1}_p1`,
      order: 1,
      title: 'Définition, périmètre et fonctions des finances publiques',
      summary:
        "Définir les finances publiques, connaître les personnes publiques concernées, les trois fonctions de Musgrave et ce qui distingue finances publiques et finances privées.",
      conceptExplanation:
        "Les finances publiques désignent l’ensemble des règles et des opérations financières qui régissent les ressources et les dépenses des personnes morales de droit public : l’État, les collectivités territoriales, les établissements publics et les organismes de sécurité sociale. Elles sont à la fois une technique (budget, comptabilité, trésorerie), un instrument de politique économique et un objet de contrôle démocratique.\n\n" +
        "Le périmètre comprend cinq catégories. L’État (administration centrale : ministères, institutions de la République), dont le budget général est voté par le Parlement. Les collectivités territoriales (communes, régions, districts), qui ont des budgets propres financés par la fiscalité locale et des transferts de l’État, sous tutelle. Les établissements publics nationaux (EPN) et les agences (universités, hôpitaux publics, agences d’exécution), avec des budgets propres, des subventions de l’État et un contrôle de tutelle. Les organismes de sécurité sociale (caisses de prévoyance sociale, de retraite des agents de l’État, d’assurance maladie), financés par des cotisations et à finalité sociale. Enfin les entreprises publiques (sociétés d’État, sociétés à participation publique), qui suivent une logique commerciale et dont l’État est actionnaire : elles forment le secteur public élargi.\n\n" +
        "L’économiste Richard Musgrave (1959) a distingué trois fonctions qui justifient l’intervention financière de l’État. L’allocation : financer les biens et services que le marché fournit mal (routes, sécurité, santé publique). La redistribution : réduire les inégalités par les transferts, les filets sociaux et la progressivité de l’impôt. La stabilisation : amortir les chocs conjoncturels (chute du prix d’une matière première exportée, choc énergétique, crise sanitaire).\n\n" +
        "Finances publiques et finances privées s’opposent sur cinq critères. Finalité : intérêt général contre profit ou bien-être individuel. Ressources : prélèvements obligatoires (impôts), dons et emprunts, contre ventes, revenus et crédit. Contrainte : autorisation budgétaire, équilibre et soutenabilité de la dette, contre rentabilité et solvabilité. Règle d’engagement : une personne publique engage dans la limite des crédits votés, une entreprise engage ce que sa trésorerie permet. Contrôle : Parlement, Cour des comptes et citoyens, contre actionnaires et commissaires aux comptes.",
      keyRule:
        "Les finances publiques régissent les ressources et dépenses des personnes publiques ; elles servent trois fonctions (allocation, redistribution, stabilisation) et une personne publique n’engage que dans la limite des crédits votés.",
      workedExample: {
        title: 'Classer des interventions selon les fonctions de Musgrave',
        statement:
          "L’État prend trois mesures dans l’année : il construit un pont reliant deux régions enclavées ; il verse une allocation mensuelle aux ménages les plus pauvres ; il augmente temporairement ses dépenses pour soutenir l’activité après l’effondrement du prix de son principal produit d’exportation. Associer chaque mesure à une fonction de Musgrave.",
        methodSteps: [
          "Le pont est une infrastructure que le marché fournit mal : fonction d’allocation.",
          "L’allocation aux ménages pauvres réduit les inégalités : fonction de redistribution.",
          "La hausse temporaire des dépenses amortit un choc conjoncturel : fonction de stabilisation.",
        ],
        conclusion:
          "Chaque mesure relève d’une fonction différente : allocation, redistribution et stabilisation sont les trois justifications classiques de l’intervention financière de l’État.",
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Les finances publiques',
          stepTitle: 'Définir les finances publiques',
          paragraphText:
            "Les finances publiques sont l’ensemble des règles et des opérations financières qui régissent les ressources et les dépenses des personnes morales de droit public.\n" +
            "• **Personnes publiques** : État, collectivités territoriales, établissements publics, organismes de sécurité sociale.\n" +
            "• **Trois visages** : une technique (budget, comptabilité, trésorerie), un instrument de politique économique, un objet de contrôle démocratique.",
          visualSchema: FIG.personnes,
          exercise: qcm(
            `${C1}_p1_q1`,
            "Laquelle de ces entités n’est PAS une personne morale de droit public dont s’occupent les finances publiques ?",
            [
              "Une commune",
              "Une université publique",
              "Une boutique de téléphones appartenant à un commerçant",
              "Une caisse de retraite des agents de l’État",
            ],
            2,
            "Une boutique privée relève des finances privées ; communes, universités publiques et caisses de sécurité sociale sont des personnes publiques.",
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'propriete',
          stepBadge: 'Périmètre',
          stepTheme: 'Cinq catégories',
          stepTitle: 'Connaître le périmètre des finances publiques',
          paragraphText:
            "Cinq catégories d’acteurs publics :\n" +
            "• **État** : ministères, institutions ; budget général voté par le Parlement.\n" +
            "• **Collectivités territoriales** : communes, régions, districts ; budgets propres, fiscalité locale et transferts, tutelle.\n" +
            "• **Établissements publics nationaux (EPN) et agences** : universités, hôpitaux ; subventions et tutelle.\n" +
            "• **Organismes de sécurité sociale** : financés par cotisations.\n" +
            "• **Entreprises publiques** : logique commerciale, l’État actionnaire (secteur public élargi).",
          visualSchema: FIG.perimetre,
          exercise: trou(
            `${C1}_p1_q2`,
            "Les organismes de sécurité sociale sont principalement financés par des ___.",
            ['cotisations', 'dividendes', 'péages', 'amendes'],
            0,
            "Les caisses de prévoyance sociale, de retraite et d’assurance maladie sont financées par les cotisations des employeurs et des assurés.",
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'definition',
          stepBadge: 'Musgrave',
          stepTheme: 'Trois fonctions',
          stepTitle: 'Connaître les trois fonctions de Musgrave',
          paragraphText:
            "Richard Musgrave (1959) justifie l’intervention financière de l’État par trois fonctions.\n" +
            "• **Allocation** : financer ce que le marché fournit mal (routes, sécurité, santé publique).\n" +
            "• **Redistribution** : réduire les inégalités (transferts, filets sociaux, impôt progressif).\n" +
            "• **Stabilisation** : amortir les chocs conjoncturels (baisse du prix d’une matière première, choc énergétique, crise sanitaire).",
          visualSchema: FIG.musgrave,
          exercise: qcm(
            `${C1}_p1_q3`,
            "L’État instaure un impôt dont le taux augmente avec le revenu et finance des bourses pour les étudiants modestes. Quelle fonction de Musgrave est principalement servie ?",
            ['L’allocation', 'La redistribution', 'La stabilisation', 'La privatisation'],
            1,
            "L’impôt progressif et les bourses réduisent les inégalités : c’est la fonction de redistribution.",
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'propriete',
          stepBadge: 'Public ou privé',
          stepTheme: 'Cinq critères',
          stepTitle: 'Distinguer finances publiques et finances privées',
          paragraphText:
            "Cinq critères opposent une personne publique à une entreprise ou un ménage.\n" +
            "• **Finalité** : intérêt général contre profit ou bien-être individuel.\n" +
            "• **Ressources** : impôts, dons, emprunts contre ventes, revenus, crédit.\n" +
            "• **Contrainte** : autorisation budgétaire, équilibre, dette soutenable contre rentabilité et solvabilité.\n" +
            "• **Engagement** : dans la limite des crédits votés contre selon la trésorerie.\n" +
            "• **Contrôle** : Parlement, Cour des comptes, citoyens contre actionnaires, commissaires aux comptes.",
          visualSchema: FIG.publicPrive,
          exercise: vraiFaux(
            `${C1}_p1_q4`,
            "Vrai ou faux : comme une entreprise, un ministère peut engager une dépense dès lors qu’il a de l’argent disponible en trésorerie, même sans crédit voté.",
            false,
            "Une personne publique n’engage que dans la limite des crédits votés par le Parlement ; la trésorerie disponible ne suffit pas.",
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Entreprise publique',
          stepTitle: 'Situer les entreprises publiques',
          paragraphText:
            "Les entreprises publiques sont un cas à part.\n" +
            "• **Logique** : commerciale, elles vendent des biens ou services.\n" +
            "• **Lien avec l’État** : il est actionnaire.\n" +
            "• **Classement** : elles forment le secteur public élargi, distinct de l’administration qui vit des prélèvements obligatoires.",
          visualSchema: FIG.elargi,
          exercise: trou(
            `${C1}_p1_q5`,
            "Dans une société d’État, qui suit une logique commerciale, l’État joue le rôle d’___.",
            ['actionnaire', 'ordonnateur', 'contribuable', 'commissaire'],
            0,
            "L’État est actionnaire des entreprises publiques ; elles appartiennent au secteur public élargi.",
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'exemple',
          stepBadge: 'Application',
          stepTheme: 'Stabilisation',
          stepTitle: 'Reconnaître la fonction de stabilisation',
          paragraphText:
            "La stabilisation intervient face à un choc temporaire.\n" +
            "• **Exemple** : une crise sanitaire fait chuter l’activité ; l’État soutient les entreprises et les ménages le temps de la crise.\n" +
            "• **Exemple** : le prix d’un produit exporté s’effondre ; l’État maintient ses investissements pour éviter une récession.",
          visualSchema: FIG.stabilisation,
          exercise: qcm(
            `${C1}_p1_q6`,
            "Pendant une forte hausse mondiale du prix du pétrole, l’État subventionne temporairement le carburant pour éviter une chute de l’activité. Quelle fonction de Musgrave est en jeu ?",
            ['L’allocation', 'La redistribution', 'La stabilisation', 'Aucune'],
            2,
            "Amortir un choc conjoncturel (ici un choc énergétique) relève de la fonction de stabilisation.",
          ),
        },
        relierStep(
          7,
          'les fonctions de Musgrave',
          "Chaque fonction justifie une forme d’intervention de l’État.\nAvant de continuer, vérifie que tu sais relier chaque notion à sa définition, de tête.",
          relier(
            `${C1}_p1_relier`,
            "Finances publiques : relie chaque notion à sa définition.",
            [
              ['Allocation', 'Financer ce que le marché fournit mal'],
              ['Redistribution', 'Réduire les inégalités'],
              ['Stabilisation', 'Amortir les chocs conjoncturels'],
              ['Secteur public élargi', 'Inclut les entreprises publiques'],
            ],
            "Allocation, redistribution et stabilisation sont les trois fonctions de Musgrave ; le secteur public élargi ajoute les entreprises publiques à l’administration.",
          ),
        ),
      ],
    }),

    // ------------------------------------------------------------------------
    makePoint({
      id: `${C1}_p2`,
      order: 2,
      title: 'Les grands principes budgétaires et le cadre juridique',
      summary:
        "Connaître les cinq principes budgétaires (annualité, unité, universalité, spécialité, sincérité) et leurs aménagements, puis le cadre juridique : directives UEMOA de 2009, loi organique de 2014 et budget-programme.",
      conceptExplanation:
        "Les principes budgétaires sont des règles de bonne gestion et de contrôle démocratique : ils permettent au Parlement de savoir ce qu’il autorise, et aux citoyens de vérifier ce qui est fait de l’argent public.\n\n" +
        "L’annualité : le budget est voté pour un exercice d’un an, du 1er janvier au 31 décembre. Aménagements : autorisations d’engagement et crédits de paiement pluriannuels, reports de crédits, loi de finances rectificative. Exemple : pour un marché de route sur 3 ans, on vote une autorisation d’engagement globale, puis des crédits de paiement chaque année. L’unité : toutes les recettes et dépenses figurent dans un document unique, la loi de finances et ses annexes (aménagements : budgets annexes, comptes spéciaux du Trésor). L’universalité : le budget est brut, sans compensation entre recettes et dépenses, et les recettes ne sont pas affectées à une dépense précise (aménagements : fonds de concours, comptes d’affectation spéciale ; une taxe affectée à un fonds dédié est une exception qui doit être justifiée). La spécialité : les crédits sont affectés à une destination précise (programme, nature de dépense) ; on ne peut pas payer des salaires avec des crédits d’investissement (aménagement : fongibilité encadrée entre lignes d’un même programme). La sincérité : les prévisions sont réalistes et exhaustives, avec des hypothèses prudentes de croissance, d’inflation, de prix des matières premières et de taux de change.\n\n" +
        "Le cadre juridique repose sur la Constitution, sur un cadre harmonisé de l’UEMOA (Union économique et monétaire ouest-africaine) adopté en 2009 sous forme de directives, et sur les textes nationaux qui les transposent. Les directives de 2009 portent sur les lois de finances, le règlement général sur la comptabilité publique, la nomenclature budgétaire de l’État, le plan comptable de l’État, le tableau des opérations financières de l’État (TOFE) et le code de transparence. La loi organique relative aux lois de finances (2014) transpose ce cadre et fonde le passage au budget-programme, appliqué depuis janvier 2020.",
      keyRule:
        "Cinq principes : annualité (un an), unité (un document), universalité (budget brut, recettes non affectées), spécialité (crédits à destination précise), sincérité (prévisions réalistes) ; cadre : directives UEMOA de 2009, loi organique de 2014, budget-programme depuis 2020.",
      workedExample: {
        title: 'Repérer le principe en cause',
        statement:
          "Trois situations : (1) un ministère veut utiliser des crédits prévus pour construire des écoles afin de payer des primes à ses agents ; (2) le gouvernement présente une prévision de croissance de 12 % alors que tous les organismes prévoient 5 % ; (3) une administration inscrit seulement le solde net entre les droits qu’elle encaisse et ses frais de fonctionnement. Quel principe est en cause dans chaque cas ?",
        methodSteps: [
          "(1) Utiliser des crédits d’investissement pour des primes : violation du principe de spécialité.",
          "(2) Prévision irréaliste : violation du principe de sincérité.",
          "(3) Inscrire un solde net au lieu des montants bruts : violation du principe d’universalité (règle du budget brut, sans compensation).",
        ],
        conclusion:
          "Chaque principe protège l’information du Parlement : spécialité pour la destination, sincérité pour le réalisme, universalité pour la vision complète.",
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Annualité',
          stepTheme: 'Un an',
          stepTitle: 'Comprendre le principe d’annualité',
          paragraphText:
            "Le budget est voté pour un exercice d’un an, du 1er janvier au 31 décembre.\n" +
            "• **Aménagements** : autorisations d’engagement et crédits de paiement pluriannuels, reports, loi de finances rectificative.\n" +
            "• **Exemple** : un marché de route sur 3 ans reçoit une autorisation d’engagement globale, puis des crédits de paiement chaque année.",
          visualSchema: FIG.annualite,
          exercise: qcm(
            `${C1}_p2_q1`,
            "Un hôpital public doit être construit en 4 ans. Comment le principe d’annualité est-il aménagé pour ce projet ?",
            [
              "On vote tout le budget de l’hôpital sans aucun contrôle",
              "On vote une autorisation d’engagement globale, puis des crédits de paiement chaque année",
              "On attend 4 ans avant de voter quoi que ce soit",
              "On abandonne le principe d’annualité définitivement",
            ],
            1,
            "Pour un projet pluriannuel, l’autorisation d’engagement couvre l’engagement total, et les crédits de paiement sont votés année après année.",
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'propriete',
          stepBadge: 'Unité, universalité',
          stepTheme: 'Un document, un budget brut',
          stepTitle: 'Comprendre l’unité et l’universalité',
          paragraphText:
            "Deux principes donnent une vision complète.\n" +
            "• **Unité** : toutes les recettes et dépenses dans un document unique (aménagements : budgets annexes, comptes spéciaux du Trésor).\n" +
            "• **Universalité** : budget brut, sans compensation entre recettes et dépenses ; recettes non affectées à une dépense précise.\n" +
            "• **Exceptions justifiées** : fonds de concours, comptes d’affectation spéciale, taxe affectée à un fonds dédié.",
          exercise: trou(
            `${C1}_p2_q2`,
            "Le principe selon lequel les recettes ne sont pas affectées à une dépense précise et le budget est présenté brut s’appelle l’___.",
            ['universalité', 'annualité', 'unité', 'sincérité'],
            0,
            "L’universalité impose un budget brut et la non-affectation des recettes ; l’unité impose un document unique.",
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'propriete',
          stepBadge: 'Spécialité, sincérité',
          stepTheme: 'Destination et réalisme',
          stepTitle: 'Comprendre la spécialité et la sincérité',
          paragraphText:
            "Deux principes garantissent le sérieux du budget.\n" +
            "• **Spécialité** : chaque crédit a une destination précise (programme, nature de dépense) ; on ne paie pas des salaires avec des crédits d’investissement. Aménagement : fongibilité encadrée dans un même programme.\n" +
            "• **Sincérité** : prévisions réalistes et exhaustives, hypothèses prudentes (croissance, inflation, prix des matières premières, taux de change).",
          exercise: vraiFaux(
            `${C1}_p2_q3`,
            "Vrai ou faux : selon le principe de spécialité, un ministère peut librement utiliser des crédits d’investissement pour payer les salaires de ses agents.",
            false,
            "La spécialité affecte chaque crédit à une destination précise : les crédits d’investissement ne peuvent pas servir à payer des salaires.",
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Prévisions trop belles',
          stepTitle: 'Repérer une atteinte à la sincérité',
          paragraphText:
            "Un budget peut être juridiquement complet mais insincère.\n" +
            "• **Exemple** : surestimer la croissance pour afficher plus de recettes et masquer un déficit.\n" +
            "• **Conséquence** : en cours d’année, les recettes manquent et il faut une loi de finances rectificative ou des coupes.\n" +
            "• **Règle** : hypothèses prudentes, proches des prévisions indépendantes.",
          visualSchema: FIG.insincere,
          exercise: qcm(
            `${C1}_p2_q4`,
            "Un projet de budget suppose que le prix mondial de la matière première exportée par le pays doublera l’an prochain, sans aucune étude à l’appui. Quel principe est menacé ?",
            ['L’unité', 'L’annualité', 'La sincérité', 'La spécialité'],
            2,
            "Une hypothèse irréaliste sur les prix gonfle artificiellement les recettes prévues : c’est une atteinte au principe de sincérité.",
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'definition',
          stepBadge: 'UEMOA',
          stepTheme: 'Directives de 2009',
          stepTitle: 'Connaître le cadre harmonisé de l’UEMOA',
          paragraphText:
            "Les finances publiques des États membres de l’UEMOA suivent un cadre harmonisé adopté en 2009 sous forme de directives.\n" +
            "• **Contenu** : lois de finances, règlement général sur la comptabilité publique, nomenclature budgétaire, plan comptable de l’État, TOFE (tableau des opérations financières de l’État), code de transparence.\n" +
            "• **Transposition** : chaque État les intègre dans ses textes nationaux.",
          visualSchema: FIG.directives,
          exercise: trou(
            `${C1}_p2_q5`,
            "Le tableau harmonisé qui présente les opérations financières de l’État au sein de l’UEMOA s’appelle le ___.",
            ['TOFE', 'DPBEP', 'PAP', 'RAP'],
            0,
            "Le TOFE (tableau des opérations financières de l’État) est l’outil de présentation harmonisé prévu par les directives de 2009.",
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'propriete',
          stepBadge: 'Loi organique',
          stepTheme: '2014 et 2020',
          stepTitle: 'Situer la loi organique et le budget-programme',
          paragraphText:
            "Le cadre national s’articule ainsi.\n" +
            "• **Constitution** : fondement des pouvoirs budgétaires.\n" +
            "• **Loi organique relative aux lois de finances (2014)** : transpose les directives de l’UEMOA et fonde le passage au budget-programme.\n" +
            "• **Budget-programme** : appliqué depuis janvier 2020.",
          visualSchema: FIG.cadre,
          exercise: qcm(
            `${C1}_p2_q6`,
            "Quel texte national a transposé les directives de l’UEMOA de 2009 et fondé le passage au budget-programme ?",
            [
              "Un simple règlement intérieur de ministère",
              "La loi organique relative aux lois de finances de 2014",
              "Le code du travail",
              "Le budget citoyen",
            ],
            1,
            "La loi organique relative aux lois de finances (2014) transpose le cadre communautaire et fonde le budget-programme, appliqué depuis 2020.",
          ),
        },
        relierStep(
          7,
          'les principes budgétaires',
          "Chaque principe protège une règle de bonne gestion.\nAvant de continuer, vérifie que tu sais relier chaque principe à sa définition, de tête.",
          relier(
            `${C1}_p2_relier`,
            "Principes budgétaires : relie chaque principe à sa définition.",
            [
              ['Annualité', 'Budget voté pour un exercice d’un an'],
              ['Unité', 'Toutes les opérations dans un document unique'],
              ['Spécialité', 'Crédits affectés à une destination précise'],
              ['Sincérité', 'Prévisions réalistes et exhaustives'],
            ],
            "Annualité, unité, spécialité et sincérité, avec l’universalité (budget brut, recettes non affectées), forment les grands principes budgétaires.",
          ),
        ),
      ],
    }),

    // ------------------------------------------------------------------------
    makePoint({
      id: `${C1}_p3`,
      order: 3,
      title: 'Les critères de convergence de l’UEMOA',
      summary:
        "Calculer et interpréter les critères de convergence : solde budgétaire, dette, inflation, masse salariale, pression fiscale et solde primaire.",
      conceptExplanation:
        "Au niveau communautaire, des critères de convergence encadrent la discipline budgétaire des États membres de l’UEMOA. Le solde budgétaire global, dons compris, est égal aux recettes totales moins les dépenses totales ; rapporté au PIB, le déficit ne doit pas dépasser 3 % (solde supérieur ou égal à −3 % du PIB). L’encours de la dette publique (capital emprunté moins capital déjà remboursé) ne doit pas dépasser 70 % du PIB. Le taux d’inflation annuel moyen, calculé à partir de l’indice des prix à la consommation (IPC) — variation de l’IPC entre deux années divisée par l’IPC de départ —, ne doit pas dépasser 3 %. La masse salariale (salaires de base, primes et indemnités, heures supplémentaires) ne doit pas dépasser 35 % des recettes fiscales. La pression fiscale (recettes fiscales divisées par le PIB) doit atteindre au moins 20 %.\n\n" +
        "On suit aussi le solde primaire : recettes totales moins les dépenses hors intérêts de la dette. Un solde primaire négatif signifie que l’État ne couvre même pas ses dépenses courantes et d’investissement hors intérêts : il doit emprunter pour payer les intérêts, et la dette continue de s’alourdir.\n\n" +
        "Exemple (en milliards de FCFA) : PIB 50 000 ; recettes totales 9 000 ; dépenses totales 10 250, dont 900 d’intérêts ; dette 30 000 ; recettes fiscales 6 600 ; masse salariale 2 200. Solde : 9 000 − 10 250 = −1 250, soit −1 250 ÷ 50 000 = −2,5 % (respecté). Dette : 30 000 ÷ 50 000 = 60 % (respecté). Masse salariale : 2 200 ÷ 6 600 ≈ 33,3 % (respecté). Pression fiscale : 6 600 ÷ 50 000 = 13,2 % (non respecté, inférieur à 20 %). Solde primaire : 9 000 − (10 250 − 900) = −350 (négatif : la dette s’alourdit).",
      formulas: [
        { name: 'Solde budgétaire', formula: '\\text{solde} = \\text{recettes totales} - \\text{dépenses totales} \\qquad \\dfrac{\\text{solde}}{\\text{PIB}} \\geq -3\\,\\%' },
        { name: 'Dette et masse salariale', formula: '\\dfrac{\\text{dette}}{\\text{PIB}} \\leq 70\\,\\% \\qquad \\dfrac{\\text{masse salariale}}{\\text{recettes fiscales}} \\leq 35\\,\\%' },
        { name: 'Pression fiscale et inflation', formula: '\\dfrac{\\text{recettes fiscales}}{\\text{PIB}} \\geq 20\\,\\% \\qquad \\text{inflation} = \\dfrac{\\text{IPC}_t - \\text{IPC}_{t-1}}{\\text{IPC}_{t-1}} \\leq 3\\,\\%' },
        { name: 'Solde primaire', formula: '\\text{solde primaire} = \\text{recettes totales} - (\\text{dépenses totales} - \\text{intérêts})' },
      ],
      keyRule:
        "Repères UEMOA : déficit au plus 3 % du PIB, dette au plus 70 % du PIB, inflation au plus 3 %, masse salariale au plus 35 % des recettes fiscales, pression fiscale au moins 20 % ; un solde primaire négatif alourdit la dette.",
      workedExample: {
        title: 'Vérifier les critères d’un pays',
        statement:
          "Un pays présente (en milliards de FCFA) : PIB 50 000 ; recettes totales 9 000 ; dépenses totales 10 250 dont 900 d’intérêts ; dette 30 000 ; recettes fiscales 6 600 ; masse salariale 2 200. Vérifier les critères.",
        methodSteps: [
          "Solde : 9 000 − 10 250 = −1 250 ; −1 250 ÷ 50 000 = −2,5 % : respecté (au-dessus de −3 %).",
          "Dette : 30 000 ÷ 50 000 = 60 % : respecté (au plus 70 %).",
          "Masse salariale : 2 200 ÷ 6 600 ≈ 33,3 % : respecté (au plus 35 %).",
          "Pression fiscale : 6 600 ÷ 50 000 = 13,2 % : non respecté (au moins 20 %).",
          "Solde primaire : 9 000 − (10 250 − 900) = −350 : négatif, la dette s’alourdit.",
        ],
        conclusion:
          "Le pays respecte le déficit, la dette et la masse salariale, mais sa pression fiscale est trop faible et son solde primaire négatif : il doit mobiliser davantage de recettes.",
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'methode',
          stepBadge: 'Solde',
          stepTheme: 'Déficit au plus 3 %',
          stepTitle: 'Calculer le solde budgétaire rapporté au PIB',
          paragraphText:
            "Le solde budgétaire global, dons compris, est égal aux recettes totales moins les dépenses totales.\n" +
            "• **Critère** : solde rapporté au PIB supérieur ou égal à −3 %.\n" +
            "• **Exemple** : solde −1 250 pour un PIB de 50 000 donne −1 250 ÷ 50 000 = −2,5 % : respecté.",
          visualSchema: FIG.solde,
          formula: { name: 'Solde', formula: '\\dfrac{\\text{recettes} - \\text{dépenses}}{\\text{PIB}} \\geq -3\\,\\%' },
          exercise: qcm(
            `${C1}_p3_q1`,
            "Un pays a un PIB de 40 000 milliards de FCFA, des recettes totales de 7 000 milliards et des dépenses totales de 8 600 milliards. Le critère du déficit est-il respecté ?",
            [
              "Oui, le déficit est de 2 % du PIB",
              "Oui, le déficit est de 3 % du PIB",
              "Non, le déficit est de 4 % du PIB",
              "Non, le déficit est de 16 % du PIB",
            ],
            2,
            "Solde : 7 000 − 8 600 = −1 600 ; −1 600 ÷ 40 000 = −4 % : le déficit dépasse 3 %, le critère n’est pas respecté.",
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'methode',
          stepBadge: 'Dette',
          stepTheme: 'Au plus 70 %',
          stepTitle: 'Calculer le taux d’endettement',
          paragraphText:
            "L’encours de la dette est le capital emprunté moins le capital déjà remboursé.\n" +
            "• **Critère** : dette rapportée au PIB au plus égale à 70 %.\n" +
            "• **Exemple** : dette 30 000 pour un PIB de 50 000 donne 60 % : respecté.",
          visualSchema: FIG.dette,
          formula: { name: 'Taux d’endettement', formula: '\\dfrac{\\text{encours de la dette}}{\\text{PIB}} \\leq 70\\,\\%' },
          exercise: qcm(
            `${C1}_p3_q2`,
            "Un pays a un encours de dette de 30 000 milliards de FCFA pour un PIB de 40 000 milliards. Quel est son taux d’endettement, et le critère est-il respecté ?",
            ['60 %, respecté', '70 %, respecté', '75 %, non respecté', '133 %, non respecté'],
            2,
            "30 000 ÷ 40 000 = 75 % : supérieur à 70 %, le critère n’est pas respecté.",
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'methode',
          stepBadge: 'Inflation',
          stepTheme: 'Au plus 3 %',
          stepTitle: 'Calculer le taux d’inflation',
          paragraphText:
            "Le taux d’inflation se calcule avec l’indice des prix à la consommation (IPC).\n" +
            "• **Formule** : (IPC de l’année − IPC de l’année précédente) ÷ IPC de l’année précédente.\n" +
            "• **Critère** : au plus 3 %.\n" +
            "• **Exemple** : l’IPC passe de 100 à 102,5 ; inflation = 2,5 ÷ 100 = 2,5 % : respecté.",
          visualSchema: FIG.inflation,
          formula: { name: 'Inflation', formula: '\\text{inflation} = \\dfrac{\\text{IPC}_t - \\text{IPC}_{t-1}}{\\text{IPC}_{t-1}}' },
          exercise: qcm(
            `${C1}_p3_q3`,
            "L’indice des prix à la consommation d’un pays passe de 120 à 124,8 en un an. Quel est le taux d’inflation, et le critère est-il respecté ?",
            ['2 %, respecté', '3 %, respecté', '4 %, non respecté', '4,8 %, non respecté'],
            2,
            "(124,8 − 120) ÷ 120 = 4,8 ÷ 120 = 0,04, soit 4 % : au-dessus de 3 %, le critère n’est pas respecté.",
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'methode',
          stepBadge: 'Masse salariale',
          stepTheme: 'Au plus 35 %',
          stepTitle: 'Calculer le ratio de masse salariale',
          paragraphText:
            "La masse salariale = salaires de base + primes et indemnités + heures supplémentaires.\n" +
            "• **Critère** : masse salariale au plus égale à 35 % des recettes fiscales.\n" +
            "• **Exemple** : 2 200 de masse salariale pour 6 600 de recettes fiscales donnent environ 33,3 % : respecté.",
          visualSchema: FIG.masse,
          formula: { name: 'Masse salariale', formula: '\\dfrac{\\text{masse salariale}}{\\text{recettes fiscales}} \\leq 35\\,\\%' },
          exercise: qcm(
            `${C1}_p3_q4`,
            "Un État verse 1 800 milliards de FCFA de salaires, primes et heures supplémentaires, pour 6 000 milliards de recettes fiscales. Quel est le ratio, et le critère est-il respecté ?",
            ['30 %, respecté', '35 %, respecté', '40 %, non respecté', '333 %, non respecté'],
            0,
            "1 800 ÷ 6 000 = 0,3, soit 30 % : inférieur à 35 %, le critère est respecté.",
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'methode',
          stepBadge: 'Pression fiscale',
          stepTheme: 'Au moins 20 %',
          stepTitle: 'Calculer la pression fiscale',
          paragraphText:
            "La pression fiscale rapporte les recettes fiscales au PIB.\n" +
            "• **Critère** : au moins 20 %.\n" +
            "• **Exemple** : 6 600 de recettes fiscales pour un PIB de 50 000 donnent 13,2 % : non respecté.\n" +
            "• **Lecture** : une pression fiscale faible signale souvent une assiette étroite (informel, exonérations).",
          visualSchema: FIG.pression,
          formula: { name: 'Pression fiscale', formula: '\\text{pression fiscale} = \\dfrac{\\text{recettes fiscales}}{\\text{PIB}} \\geq 20\\,\\%' },
          exercise: trou(
            `${C1}_p3_q5`,
            "Selon les critères de l’UEMOA, la pression fiscale d’un État membre doit être d’au moins ___ de son PIB.",
            ['20 %', '3 %', '35 %', '70 %'],
            0,
            "La pression fiscale doit atteindre au moins 20 % ; 3 % est le plafond de déficit et d’inflation, 35 % celui de la masse salariale, 70 % celui de la dette.",
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'methode',
          stepBadge: 'Solde primaire',
          stepTheme: 'Hors intérêts',
          stepTitle: 'Calculer et interpréter le solde primaire',
          paragraphText:
            "Le solde primaire exclut les intérêts de la dette.\n" +
            "• **Formule** : recettes totales − (dépenses totales − intérêts).\n" +
            "• **Exemple** : 9 000 − (10 250 − 900) = −350.\n" +
            "• **Lecture** : solde primaire négatif, l’État emprunte même pour payer ses intérêts, la dette s’alourdit ; positif, il dégage de quoi payer une partie des intérêts.",
          visualSchema: FIG.primaire,
          formula: { name: 'Solde primaire', formula: '\\text{solde primaire} = \\text{recettes} - (\\text{dépenses} - \\text{intérêts})' },
          exercise: qcm(
            `${C1}_p3_q6`,
            "Un État a 5 000 milliards de FCFA de recettes totales et 5 600 milliards de dépenses totales, dont 800 milliards d’intérêts de la dette. Quel est son solde primaire ?",
            ['−600 milliards', '−800 milliards', '+200 milliards', '+800 milliards'],
            2,
            "Solde primaire = 5 000 − (5 600 − 800) = 5 000 − 4 800 = +200 milliards : positif, même si le solde global est négatif (−600).",
          ),
        },
        relierStep(
          7,
          'les critères de convergence',
          "Chaque critère a sa norme communautaire.\nAvant de continuer, vérifie que tu sais relier chaque indicateur à sa norme, de tête.",
          relier(
            `${C1}_p3_relier`,
            "Critères UEMOA : relie chaque indicateur à sa norme.",
            [
              ['Déficit budgétaire', 'Au plus 3 % du PIB'],
              ['Encours de la dette', 'Au plus 70 % du PIB'],
              ['Masse salariale', 'Au plus 35 % des recettes fiscales'],
              ['Pression fiscale', 'Au moins 20 % du PIB'],
            ],
            "Déficit 3 %, dette 70 %, masse salariale 35 %, pression fiscale 20 %, sans oublier l’inflation au plus 3 %.",
          ),
        ),
      ],
    }),

    // ------------------------------------------------------------------------
    makePoint({
      id: `${C1}_p4`,
      order: 4,
      title: 'Les institutions financières publiques, l’ordonnateur et le comptable',
      summary:
        "Connaître le rôle des institutions financières publiques (Budget, Économie et Plan, Trésor, Impôts, Douanes, Parlement, Cour des comptes) et la séparation de l’ordonnateur et du comptable public.",
      conceptExplanation:
        "Plusieurs institutions se partagent les finances publiques. Le ministère chargé du Budget, avec sa Direction générale du budget et des finances (DGBF), prépare la loi de finances, pilote l’exécution budgétaire et suit les programmes ; il s’appuie sur des systèmes d’information budgétaires. Le ministère chargé de l’Économie et du Plan assure le cadrage macroéconomique (hypothèses de croissance, d’inflation) et la planification du développement. Le Trésor public (Direction générale du Trésor et de la comptabilité publique) est le comptable de l’État : il paie les dépenses, tient la comptabilité, gère la trésorerie et assure le financement de l’État (émissions de titres publics). La Direction générale des impôts (DGI) s’occupe de l’assiette, du contrôle et du recouvrement des impôts intérieurs, avec un portail de téléprocédures et la facture normalisée électronique. La Direction générale des douanes (DGD) perçoit les droits et taxes à l’importation, lutte contre la fraude et facilite les échanges, avec un système de dédouanement automatisé et un guichet unique du commerce extérieur. Le Parlement autorise et contrôle : il vote la loi de finances et la loi de règlement. La Cour des comptes exerce le contrôle juridictionnel et l’évaluation : elle juge les comptes et publie des rapports sur l’exécution du budget.\n\n" +
        "Principe clé : la séparation de l’ordonnateur et du comptable. L’ordonnateur décide la dépense : il engage, liquide et ordonnance. Le comptable public contrôle la régularité des pièces puis paie. Les deux fonctions sont incompatibles (une même personne ne peut pas les exercer), afin de prévenir la fraude. Le comptable engage sa responsabilité personnelle et pécuniaire : s’il paie irrégulièrement, il peut devoir rembourser sur ses propres deniers.",
      keyRule:
        "L’ordonnateur décide (engage, liquide, ordonnance), le comptable public contrôle et paie : les deux fonctions sont incompatibles, et le comptable est personnellement et pécuniairement responsable.",
      workedExample: {
        title: 'Identifier qui fait quoi',
        statement:
          "Associer chaque événement à l’acteur attendu : (1) une entreprise dépose sa déclaration mensuelle de TVA ; (2) un transitaire dédouane un conteneur importé ; (3) un responsable signe un bon de commande de matériel informatique ; (4) le fournisseur est payé après vérification des pièces ; (5) un rapport signale des irrégularités dans l’exécution du budget ; (6) la loi de finances est adoptée en décembre.",
        methodSteps: [
          "(1) Déclaration de TVA : Direction générale des impôts.",
          "(2) Dédouanement : Direction générale des douanes, via le système douanier et le guichet unique.",
          "(3) Signature de l’engagement : ordonnateur (l’administration qui exécute le budget).",
          "(4) Paiement après contrôle des pièces : comptable public (Trésor).",
          "(5) Rapport sur les irrégularités : Cour des comptes.",
          "(6) Adoption de la loi de finances : Parlement.",
        ],
        conclusion:
          "Chaque institution a un rôle précis ; la chaîne de la dépense sépare toujours celui qui décide (ordonnateur) de celui qui paie (comptable).",
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Budget, Économie',
          stepTheme: 'Préparer et cadrer',
          stepTitle: 'Connaître les ministères du Budget et de l’Économie',
          paragraphText:
            "Deux ministères préparent le budget.\n" +
            "• **Ministère chargé du Budget (DGBF)** : prépare la loi de finances, pilote l’exécution, suit les programmes.\n" +
            "• **Ministère chargé de l’Économie et du Plan** : cadrage macroéconomique (croissance, inflation), planification du développement.",
          visualSchema: FIG.ministeres,
          exercise: qcm(
            `${C1}_p4_q1`,
            "Quelle administration est chargée de préparer la loi de finances et de piloter l’exécution budgétaire ?",
            [
              "La Direction générale des douanes",
              "La Direction générale du budget et des finances (DGBF)",
              "La Cour des comptes",
              "Une commune",
            ],
            1,
            "La DGBF, au sein du ministère chargé du Budget, prépare la loi de finances et pilote son exécution.",
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'propriete',
          stepBadge: 'Trésor, impôts, douanes',
          stepTheme: 'Payer et encaisser',
          stepTitle: 'Connaître le Trésor, la DGI et la DGD',
          paragraphText:
            "Trois administrations font circuler l’argent public.\n" +
            "• **Trésor public** : comptable de l’État ; paie, tient la comptabilité, gère la trésorerie, émet des titres publics.\n" +
            "• **Direction générale des impôts (DGI)** : assiette, contrôle et recouvrement des impôts intérieurs.\n" +
            "• **Direction générale des douanes (DGD)** : droits et taxes à l’importation, lutte contre la fraude, facilitation des échanges.",
          visualSchema: FIG.argent,
          exercise: trou(
            `${C1}_p4_q2`,
            "Le comptable de l’État, qui paie les dépenses et gère la trésorerie, est le ___ public.",
            ['Trésor', 'Parlement', 'Plan', 'Conseil'],
            0,
            "Le Trésor public est le comptable de l’État : paiement des dépenses, comptabilité, trésorerie et financement.",
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'propriete',
          stepBadge: 'Contrôle',
          stepTheme: 'Parlement et Cour des comptes',
          stepTitle: 'Connaître les institutions de contrôle',
          paragraphText:
            "Deux institutions autorisent et contrôlent.\n" +
            "• **Parlement** : vote la loi de finances et la loi de règlement ; contrôle par ses commissions des finances, ses questions et ses auditions.\n" +
            "• **Cour des comptes** : contrôle juridictionnel et évaluation ; jugement des comptes, rapports sur l’exécution du budget.",
          visualSchema: FIG.controleurs,
          exercise: vraiFaux(
            `${C1}_p4_q3`,
            "Vrai ou faux : la Cour des comptes juge les comptes des comptables publics et publie des rapports sur l’exécution du budget.",
            true,
            "La Cour des comptes exerce le contrôle juridictionnel : jugement des comptes et rapports sur l’exécution de la loi de finances.",
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'definition',
          stepBadge: 'Séparation',
          stepTheme: 'Décider ou payer',
          stepTitle: 'Distinguer l’ordonnateur et le comptable',
          paragraphText:
            "La dépense publique est partagée entre deux acteurs.\n" +
            "• **Ordonnateur** : décide la dépense ; il engage, liquide et ordonnance.\n" +
            "• **Comptable public** : contrôle la régularité des pièces, puis paie.\n" +
            "• **Incompatibilité** : une même personne ne peut pas exercer les deux fonctions, afin de prévenir la fraude.",
          visualSchema: FIG.separation,
          exercise: qcm(
            `${C1}_p4_q4`,
            "Dans la dépense publique, quel acteur engage, liquide et ordonnance la dépense ?",
            ['Le comptable public', 'L’ordonnateur', 'Le contribuable', 'Le fournisseur'],
            1,
            "L’ordonnateur décide : il engage, liquide et ordonnance. Le comptable public, lui, contrôle puis paie.",
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'piege',
          stepBadge: 'Responsabilité',
          stepTheme: 'Sur ses propres deniers',
          stepTitle: 'Comprendre la responsabilité du comptable',
          paragraphText:
            "Le comptable public n’est pas un simple caissier.\n" +
            "• **Responsabilité personnelle et pécuniaire** : s’il paie une dépense irrégulière, il peut devoir rembourser sur ses propres deniers.\n" +
            "• **Conséquence** : il vérifie la régularité des pièces avant tout paiement.\n" +
            "• **Piège** : croire que le comptable juge l’opportunité de la dépense ; il contrôle sa régularité, la décision appartient à l’ordonnateur.",
          visualSchema: FIG.responsable,
          exercise: trou(
            `${C1}_p4_q5`,
            "Le comptable public engage sa responsabilité personnelle et ___ : il peut devoir rembourser un paiement irrégulier.",
            ['pécuniaire', 'politique', 'morale seulement', 'commerciale'],
            0,
            "La responsabilité personnelle et pécuniaire du comptable l’oblige à contrôler la régularité des pièces avant de payer.",
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'exemple',
          stepBadge: 'Application',
          stepTheme: 'Qui fait quoi ?',
          stepTitle: 'Associer un événement à son acteur',
          paragraphText:
            "On associe chaque opération à son acteur.\n" +
            "• **Déclaration de TVA** : DGI.\n" +
            "• **Dédouanement d’un conteneur** : DGD.\n" +
            "• **Signature d’un bon de commande** : ordonnateur.\n" +
            "• **Paiement du fournisseur après contrôle** : comptable public (Trésor).\n" +
            "• **Vote de la loi de finances** : Parlement.",
          exercise: qcm(
            `${C1}_p4_q6`,
            "Un importateur de pièces automobiles doit faire calculer et payer les droits sur sa marchandise arrivée au port. À quelle administration a-t-il affaire ?",
            [
              "La Direction générale des douanes",
              "La Cour des comptes",
              "Le ministère de l’Économie et du Plan",
              "La Direction générale du budget",
            ],
            0,
            "Les droits et taxes sur les importations relèvent de la Direction générale des douanes, via le système de dédouanement.",
          ),
        },
        relierStep(
          7,
          'les institutions financières',
          "Chaque institution a sa mission principale.\nAvant de terminer, vérifie que tu sais relier chaque acteur à sa mission, de tête.",
          relier(
            `${C1}_p4_relier`,
            "Institutions : relie chaque acteur à sa mission.",
            [
              ['Ordonnateur', 'Engage, liquide et ordonnance la dépense'],
              ['Comptable public', 'Contrôle la régularité puis paie'],
              ['Direction générale des impôts', 'Assiette et recouvrement des impôts intérieurs'],
              ['Cour des comptes', 'Juge les comptes et évalue l’exécution'],
            ],
            "L’ordonnateur décide, le comptable paie, la DGI recouvre les impôts intérieurs et la Cour des comptes contrôle après coup.",
          ),
        ),
      ],
    }),
  ],
};

// ==========================================================================
// CHAPITRE 2 : LE BUDGET DE L'ÉTAT ET LE CYCLE BUDGÉTAIRE
// ==========================================================================
export const FINANCES_PUBLIQUES_CH2: CurriculumChapter = {
  id: C2,
  subjectId: 'lmd_finances_publiques',
  gradeLevel: 'lmd_entd_l2',
  order: 2,
  title: 'Chapitre 2 — Le budget de l’État et le cycle budgétaire',
  summary:
    "Décrire les lois de finances et les classifications du budget, lire un budget-programme (programme, BOP, autorisations d’engagement et crédits de paiement), retracer les quatre étapes du cycle budgétaire et la chaîne de la dépense, puis distinguer les contrôles.",
  contentVersion: 2,
  source: 'ENTD L2 — Finances publiques à l’ère du numérique, chapitre 2',
  points: [
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C2}_p1`,
      order: 1,
      title: 'Les lois de finances et les classifications du budget',
      summary:
        "Distinguer loi de finances initiale, rectificative et loi de règlement, et connaître les quatre classifications du budget.",
      conceptExplanation:
        "Le budget de l’État est matérialisé par des lois de finances, qui prévoient et autorisent les recettes et les dépenses de l’État. La loi de finances détermine, pour chaque année civile (du 1er janvier au 31 décembre), la nature, le montant et l’affectation des ressources et des charges de l’État. On en distingue trois. La loi de finances initiale (LFI) prévoit et autorise les recettes et les dépenses de l’année ; elle est votée avant le début de l’exercice. La loi de finances rectificative (LFR) corrige la LFI en cours d’année (nouvelles hypothèses, chocs, arbitrages), si nécessaire. La loi de règlement constate les résultats définitifs de l’exercice et arrête les comptes, après la clôture, dans les délais légaux.\n\n" +
        "Le budget peut être classé selon quatre approches, chacune répondant à une question. La classification administrative répond à « Qui dépense ? » : le budget est réparti par ministères, institutions et directions ; elle désigne l’administration responsable des fonds. La classification économique par nature répond à « Quelle nature de dépense ? » : personnel, biens et services, transferts et subventions, investissement, intérêts de la dette ; elle mesure l’impact de la politique budgétaire sur l’économie (poids des salaires face à l’effort d’investissement). La classification fonctionnelle répond à « Pour quelle fonction ? » : éducation, santé, défense, justice, environnement ; elle montre les priorités politiques et sociales. La classification par programme répond à « Pour quel résultat ? » : les fonds sont alloués à des programmes (par exemple « accès à l’eau potable » ou « sécurité routière ») associés à des objectifs chiffrés et des indicateurs ; elle fait passer d’une logique de moyens (combien on dépense) à une logique de performance (quelle est l’efficacité de la dépense).",
      keyRule:
        "LFI avant l’exercice, LFR en cours d’année, loi de règlement après la clôture ; le budget se lit par administration (qui ?), par nature (quoi ?), par fonction (pour quoi ?) et par programme (pour quel résultat ?).",
      workedExample: {
        title: 'Classer une même dépense de quatre façons',
        statement:
          "Le ministère de la Santé paie 2 milliards de FCFA de salaires d’infirmiers dans le cadre du programme « Santé maternelle et infantile », dont l’objectif est de réduire la mortalité des enfants de moins de 5 ans. Classer cette dépense selon les quatre classifications.",
        methodSteps: [
          "Administrative (qui dépense ?) : le ministère de la Santé.",
          "Économique par nature (quelle nature ?) : dépense de personnel.",
          "Fonctionnelle (pour quelle fonction ?) : la santé.",
          "Par programme (pour quel résultat ?) : programme « Santé maternelle et infantile », avec son indicateur de mortalité infantile.",
        ],
        conclusion:
          "Une même dépense se lit sous quatre angles ; seule la classification par programme la relie à un résultat attendu.",
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Lois de finances',
          stepTheme: 'LFI, LFR, règlement',
          stepTitle: 'Distinguer les trois lois de finances',
          paragraphText:
            "Trois lois de finances encadrent un exercice.\n" +
            "• **Loi de finances initiale (LFI)** : prévoit et autorise recettes et dépenses ; votée avant le début de l’exercice.\n" +
            "• **Loi de finances rectificative (LFR)** : corrige la LFI en cours d’année, si nécessaire.\n" +
            "• **Loi de règlement** : constate les résultats définitifs et arrête les comptes, après la clôture.",
          visualSchema: FIG.lois,
          exercise: qcm(
            `${C2}_p1_q1`,
            "En juillet, une forte baisse imprévue des recettes douanières oblige le gouvernement à revoir son budget de l’année. Quel texte doit-il faire voter ?",
            ['Une loi de règlement', 'Une loi de finances rectificative', 'Une nouvelle Constitution', 'Un budget citoyen'],
            1,
            "La loi de finances rectificative corrige la loi de finances initiale en cours d’année, face à un choc ou à de nouvelles hypothèses.",
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Loi de règlement',
          stepTitle: 'Ne pas confondre prévision et constat',
          paragraphText:
            "La LFI et la LFR prévoient ; la loi de règlement constate.\n" +
            "• **LFI et LFR** : des autorisations et des prévisions.\n" +
            "• **Loi de règlement** : les chiffres réels de l’exécution, une fois l’année terminée.\n" +
            "• **Intérêt** : comparer ce qui était prévu et ce qui a été réalisé.",
          exercise: trou(
            `${C2}_p1_q2`,
            "La loi qui constate, après la clôture de l’exercice, les résultats définitifs de l’exécution du budget s’appelle la loi de ___.",
            ['règlement', 'programmation', 'cadrage', 'convergence'],
            0,
            "La loi de règlement arrête les comptes de l’exercice écoulé et permet de comparer prévisions et réalisations.",
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'propriete',
          stepBadge: 'Classifications',
          stepTheme: 'Qui ? Quoi ?',
          stepTitle: 'Connaître les classifications administrative et économique',
          paragraphText:
            "Deux premières lectures du budget.\n" +
            "• **Administrative** : « Qui dépense ? » ; par ministère, institution, direction ; désigne le responsable des fonds.\n" +
            "• **Économique par nature** : « Quelle nature de dépense ? » ; personnel, biens et services, transferts, investissement, dette ; mesure l’impact sur l’économie.",
          exercise: qcm(
            `${C2}_p1_q3`,
            "Un analyste veut savoir quelle part du budget va aux salaires et quelle part va à l’investissement. Quelle classification doit-il utiliser ?",
            ['Administrative', 'Économique par nature', 'Fonctionnelle', 'Alphabétique'],
            1,
            "La classification économique par nature distingue personnel, biens et services, transferts, investissement et dette.",
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'propriete',
          stepBadge: 'Classifications',
          stepTheme: 'Pour quoi ? Pour quel résultat ?',
          stepTitle: 'Connaître les classifications fonctionnelle et par programme',
          paragraphText:
            "Deux autres lectures du budget.\n" +
            "• **Fonctionnelle** : « Pour quelle fonction ? » ; éducation, santé, défense, justice, environnement ; montre les priorités politiques.\n" +
            "• **Par programme** : « Pour quel résultat ? » ; programmes avec objectifs chiffrés et indicateurs ; passage d’une logique de moyens à une logique de performance.",
          exercise: trou(
            `${C2}_p1_q4`,
            "La classification par programme fait passer d’une logique de moyens à une logique de ___.",
            ['performance', 'trésorerie', 'compensation', 'dépense'],
            0,
            "Le programme associe les crédits à des objectifs et des indicateurs : on juge l’efficacité de la dépense, pas seulement son montant.",
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'exemple',
          stepBadge: 'Application',
          stepTheme: 'Lire une dépense',
          stepTitle: 'Classer une dépense de quatre façons',
          paragraphText:
            "Une même dépense se lit sous quatre angles.\n" +
            "• **Exemple** : achat de manuels scolaires par le ministère de l’Éducation, programme « Réussite au primaire ».\n" +
            "• **Administrative** : ministère de l’Éducation. **Nature** : biens et services. **Fonction** : éducation. **Programme** : « Réussite au primaire ».",
          visualSchema: FIG.quatreAngles,
          exercise: qcm(
            `${C2}_p1_q5`,
            "Le ministère des Transports paie les intérêts d’un emprunt contracté pour construire une autoroute. Dans la classification économique par nature, comment se classe ce paiement ?",
            ['Dépense de personnel', 'Biens et services', 'Charge de la dette', 'Fonction éducation'],
            2,
            "Les intérêts d’un emprunt sont une charge de la dette dans la classification économique, quel que soit le ministère concerné.",
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'La bonne question',
          stepTitle: 'Choisir la classification selon la question posée',
          paragraphText:
            "On choisit la classification selon ce que l’on cherche.\n" +
            "• **Qui est responsable ?** : administrative.\n" +
            "• **Combien pour les salaires ou l’investissement ?** : économique.\n" +
            "• **Quelles priorités sociales ?** : fonctionnelle.\n" +
            "• **Les résultats sont-ils atteints ?** : par programme.",
          visualSchema: FIG.classifications,
          exercise: vraiFaux(
            `${C2}_p1_q6`,
            "Vrai ou faux : pour savoir si une politique publique atteint ses objectifs, la classification administrative suffit.",
            false,
            "La classification administrative dit seulement qui dépense ; c’est la classification par programme, avec ses objectifs et indicateurs, qui permet de juger les résultats.",
          ),
        },
        relierStep(
          7,
          'les classifications du budget',
          "Chaque classification répond à une question différente.\nAvant de continuer, vérifie que tu sais relier chaque classification à sa question, de tête.",
          relier(
            `${C2}_p1_relier`,
            "Classifications : relie chaque classification à sa question.",
            [
              ['Administrative', 'Qui dépense ?'],
              ['Économique par nature', 'Quelle nature de dépense ?'],
              ['Fonctionnelle', 'Pour quelle fonction publique ?'],
              ['Par programme', 'Pour quel résultat ?'],
            ],
            "Qui, quoi, pour quoi et pour quel résultat : quatre questions, quatre lectures du même budget.",
          ),
        ),
      ],
    }),

    // ------------------------------------------------------------------------
    makePoint({
      id: `${C2}_p2`,
      order: 2,
      title: 'Le budget-programme : programmes, BOP, AE et CP',
      summary:
        "Comprendre le budget-programme, ses éléments (programme, budget opérationnel de programme, action) et la différence entre autorisations d’engagement et crédits de paiement.",
      conceptExplanation:
        "Le budget-programme est un mode de gestion des finances publiques qui présente et exécute le budget en fonction de résultats et d’objectifs précis, plutôt que de simples moyens. Depuis janvier 2020, les crédits ne sont plus seulement listés par ministère et par nature : ils sont regroupés par programme, c’est-à-dire un ensemble cohérent d’actions concourant à une politique publique, avec des objectifs, des indicateurs et un responsable.\n\n" +
        "Ses éléments s’emboîtent. Le programme : ensemble d’actions liées à une politique publique, avec objectifs et indicateurs ; il est confié à un responsable de programme. Le budget opérationnel de programme (BOP) : déclinaison du programme au niveau d’une structure ou d’un territoire ; il est confié à un responsable de BOP. L’action ou l’activité : niveau opérationnel où l’on engage les dépenses, géré par les gestionnaires de crédits.\n\n" +
        "Deux types de crédits sont votés en loi de finances. Les autorisations d’engagement (AE) sont le plafond des engagements juridiques que l’on peut signer (contrats, marchés), même s’ils seront payés sur plusieurs années. Les crédits de paiement (CP) sont le plafond des paiements de l’année. Pour un marché de route de 900 millions de FCFA sur 3 ans, on ouvre 900 millions d’AE la première année (pour signer le contrat), puis des CP chaque année selon l’avancement des travaux, par exemple 300 millions par an. Ce mécanisme concilie le principe d’annualité et les projets pluriannuels.",
      keyRule:
        "Le budget-programme regroupe les crédits par programmes dotés d’objectifs, d’indicateurs et d’un responsable ; les AE plafonnent les engagements juridiques, les CP plafonnent les paiements de l’année.",
      workedExample: {
        title: 'Calculer les AE et les CP d’un projet pluriannuel',
        statement:
          "Le programme « Routes rurales » signe en année 1 un marché de 900 millions de FCFA pour une route construite en 3 ans. Les travaux seront payés 200 millions en année 1, 400 millions en année 2 et le reste en année 3. Quelles AE et quels CP faut-il ouvrir chaque année ?",
        methodSteps: [
          "AE : l’engagement juridique porte sur tout le marché, donc 900 millions d’AE en année 1 (rien les années suivantes pour ce marché).",
          "CP année 1 : 200 millions ; CP année 2 : 400 millions.",
          "CP année 3 : 900 − 200 − 400 = 300 millions.",
          "Vérification : 200 + 400 + 300 = 900 millions, égal au total des AE.",
        ],
        conclusion:
          "Les AE couvrent l’engagement total dès la signature ; les CP s’étalent selon les paiements, et leur somme finit par égaler les AE.",
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Budget-programme',
          stepTheme: 'Des résultats',
          stepTitle: 'Définir le budget-programme',
          paragraphText:
            "Le budget-programme présente et exécute le budget en fonction de résultats et d’objectifs, pas seulement de moyens.\n" +
            "• **Application** : depuis janvier 2020.\n" +
            "• **Programme** : ensemble cohérent d’actions concourant à une politique publique.\n" +
            "• **Chaque programme a** : des objectifs, des indicateurs et un responsable.",
          visualSchema: FIG.programme,
          exercise: qcm(
            `${C2}_p2_q1`,
            "Qu’est-ce qui caractérise un programme dans un budget-programme ?",
            [
              "Une simple liste de fournitures à acheter",
              "Un ensemble d’actions liées à une politique publique, avec objectifs, indicateurs et un responsable",
              "Un compte bancaire du ministère",
              "Une taxe affectée",
            ],
            1,
            "Le programme regroupe des actions au service d’une politique publique, avec des objectifs, des indicateurs de performance et un responsable.",
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'propriete',
          stepBadge: 'Éléments',
          stepTheme: 'Programme, BOP, action',
          stepTitle: 'Connaître les niveaux du budget-programme',
          paragraphText:
            "Trois niveaux s’emboîtent.\n" +
            "• **Programme** : politique publique, objectifs et indicateurs ; responsable de programme.\n" +
            "• **Budget opérationnel de programme (BOP)** : déclinaison du programme pour une structure ou un territoire ; responsable de BOP.\n" +
            "• **Action ou activité** : niveau où l’on engage les dépenses ; gestionnaires de crédits.",
          visualSchema: FIG.niveaux,
          exercise: trou(
            `${C2}_p2_q2`,
            "La déclinaison d’un programme au niveau d’une région ou d’une structure s’appelle le budget opérationnel de programme, ou ___.",
            ['BOP', 'LFR', 'TOFE', 'FNE'],
            0,
            "Le BOP décline le programme localement ; il est confié à un responsable de BOP.",
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'definition',
          stepBadge: 'AE et CP',
          stepTheme: 'Engager ou payer',
          stepTitle: 'Distinguer autorisations d’engagement et crédits de paiement',
          paragraphText:
            "Deux plafonds sont votés en loi de finances.\n" +
            "• **Autorisations d’engagement (AE)** : plafond des engagements juridiques (contrats, marchés), même payés sur plusieurs années.\n" +
            "• **Crédits de paiement (CP)** : plafond des paiements de l’année.\n" +
            "• **Exemple** : marché de route de 900 millions sur 3 ans ; 900 millions d’AE en année 1, puis des CP chaque année.",
          visualSchema: FIG.aeCp,
          exercise: qcm(
            `${C2}_p2_q3`,
            "Un ministère signe un contrat de construction d’un lycée de 600 millions de FCFA payable sur 2 ans. Quel montant d’autorisations d’engagement faut-il au moment de la signature ?",
            ['300 millions', '600 millions', '1 200 millions', 'Aucune AE'],
            1,
            "Les AE couvrent l’intégralité de l’engagement juridique dès la signature : 600 millions, même si les paiements s’étalent sur 2 ans.",
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'methode',
          stepBadge: 'Calcul',
          stepTheme: 'Échéancier des CP',
          stepTitle: 'Calculer un échéancier de crédits de paiement',
          paragraphText:
            "La somme des CP finit par égaler les AE.\n" +
            "• **Méthode** : CP de la dernière année = AE totales − CP déjà ouverts.\n" +
            "• **Exemple** : 900 millions d’AE ; CP de 200 puis 400 millions ; reste 900 − 200 − 400 = 300 millions en année 3.",
          visualSchema: FIG.echeancier,
          exercise: qcm(
            `${C2}_p2_q4`,
            "Un marché de 1,2 milliard de FCFA sur 4 ans reçoit des crédits de paiement de 350 millions, 300 millions puis 250 millions les trois premières années. Quel montant de CP reste à ouvrir la quatrième année ?",
            ['250 millions', '300 millions', '350 millions', '900 millions'],
            1,
            "1 200 − 350 − 300 − 250 = 300 millions de CP pour la quatrième année.",
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'AE n’est pas CP',
          stepTitle: 'Ne pas confondre engager et payer',
          paragraphText:
            "Une AE disponible ne permet pas de payer.\n" +
            "• **AE** : autorisent à signer.\n" +
            "• **CP** : autorisent à payer dans l’année.\n" +
            "• **Piège** : un projet peut avoir toutes ses AE mais manquer de CP, ce qui retarde les paiements aux entreprises et crée des arriérés.",
          visualSchema: FIG.arrieres,
          exercise: vraiFaux(
            `${C2}_p2_q5`,
            "Vrai ou faux : disposer des autorisations d’engagement suffit pour payer les entreprises dans l’année.",
            false,
            "Les AE permettent de signer l’engagement ; seuls les crédits de paiement de l’année permettent de payer.",
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'propriete',
          stepBadge: 'Responsables',
          stepTheme: 'Qui pilote ?',
          stepTitle: 'Identifier les responsables du budget-programme',
          paragraphText:
            "Chaque niveau a un responsable.\n" +
            "• **Responsable de programme** : fixe les objectifs, rend compte des résultats.\n" +
            "• **Responsable de BOP** : met en œuvre localement.\n" +
            "• **Gestionnaires de crédits** : engagent les dépenses au niveau des actions.\n" +
            "• **Intérêt** : savoir qui rend compte de chaque résultat.",
          visualSchema: FIG.roles,
          exercise: qcm(
            `${C2}_p2_q6`,
            "Au niveau de quelle composante du budget-programme les dépenses sont-elles concrètement engagées par les gestionnaires de crédits ?",
            ['Le programme', 'L’action ou l’activité', 'La loi de règlement', 'Le TOFE'],
            1,
            "Les dépenses sont engagées au niveau des actions ou activités, par les gestionnaires de crédits.",
          ),
        },
        relierStep(
          7,
          'le budget-programme',
          "Chaque élément a sa place dans le budget-programme.\nAvant de continuer, vérifie que tu sais relier chaque élément à sa définition, de tête.",
          relier(
            `${C2}_p2_relier`,
            "Budget-programme : relie chaque élément à sa définition.",
            [
              ['Programme', 'Actions d’une politique, avec objectifs'],
              ['BOP', 'Déclinaison locale d’un programme'],
              ['Autorisation d’engagement', 'Plafond des engagements juridiques'],
              ['Crédit de paiement', 'Plafond des paiements de l’année'],
            ],
            "Le programme porte la politique, le BOP la décline, les AE autorisent à signer et les CP à payer.",
          ),
        ),
      ],
    }),

    // ------------------------------------------------------------------------
    makePoint({
      id: `${C2}_p3`,
      order: 3,
      title: 'Le cycle budgétaire et la chaîne de la dépense',
      summary:
        "Retracer les quatre étapes du cycle budgétaire (élaboration, vote, exécution, contrôle) et les quatre phases de la dépense (engagement, liquidation, ordonnancement, paiement).",
      conceptExplanation:
        "Le cycle budgétaire comporte quatre étapes. 1. L’élaboration, de février à septembre environ, mobilise la Présidence, les ministères économiques et budgétaires et les ministères sectoriels. Elle commence par le cadrage macroéconomique (projection de la croissance, de l’inflation, des recettes et du déficit soutenable), puis le document de programmation budgétaire et économique pluriannuelle (DPBEP), qui fixe les plafonds de dépenses sur trois ans et est soumis à un débat d’orientation budgétaire. Viennent ensuite la lettre de cadrage et les conférences budgétaires : chaque ministère présente ses besoins, la direction du budget arbitre au regard des plafonds. L’exécutif rend l’arbitrage final, puis le projet de loi de finances est adopté en Conseil des ministres. 2. Le vote, d’octobre à décembre : le Parlement examine le projet en commissions puis en séance publique. Le vote porte sur les recettes (estimations) et sur les dépenses (crédits en principe limitatifs, qui ne peuvent pas être dépassés, sauf les crédits évaluatifs comme le service de la dette, qui peuvent l’être pour honorer une obligation). La loi est ensuite promulguée. 3. L’exécution, du 1er janvier au 31 décembre : ordonnateurs, comptables publics, régies et administrations fiscales réalisent engagements, paiements et recouvrements. 4. Le contrôle, avant, pendant et après l’exécution : contrôle financier, inspections, Parlement, Cour des comptes ; il aboutit à des rapports, à la loi de règlement et à la décharge.\n\n" +
        "La dépense suit quatre phases. L’engagement (ordonnateur) crée une obligation envers un tiers et réserve le crédit : bon de commande ou contrat signé. La liquidation (ordonnateur) vérifie le service fait et arrête le montant dû : constat de livraison conforme, facture vérifiée. L’ordonnancement ou mandatement (ordonnateur) donne l’ordre de payer : émission du mandat de paiement. Le paiement (comptable public) contrôle la régularité puis règle : virement au fournisseur.",
      keyRule:
        "Cycle : élaboration (février à septembre), vote (octobre à décembre), exécution (année civile), contrôle (avant, pendant, après) ; dépense : engagement, liquidation, ordonnancement par l’ordonnateur, puis paiement par le comptable.",
      workedExample: {
        title: 'Suivre un achat de 10 millions de FCFA',
        statement:
          "Une direction achète pour 10 millions de FCFA de matériel. Décrire chaque phase de la dépense, son acteur et la pièce produite.",
        methodSteps: [
          "Engagement (ordonnateur) : le bon de commande est signé, les 10 millions sont réservés dans le système.",
          "Liquidation (ordonnateur) : la livraison est constatée conforme, la facture est vérifiée, le montant dû est arrêté à 10 millions.",
          "Ordonnancement (ordonnateur) : le mandat de paiement est émis.",
          "Paiement (comptable public) : après contrôle de la régularité des pièces, virement au fournisseur.",
        ],
        conclusion:
          "Trois phases relèvent de l’ordonnateur et la dernière du comptable : c’est l’application concrète de leur séparation.",
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Cycle',
          stepTheme: 'Quatre étapes',
          stepTitle: 'Connaître les quatre étapes du cycle budgétaire',
          paragraphText:
            "Le cycle budgétaire comprend quatre étapes.\n" +
            "• **1. Élaboration** (février à septembre) : cadrage, DPBEP, lettre de cadrage, conférences, projet de loi.\n" +
            "• **2. Vote** (octobre à décembre) : Parlement, commissions, séance publique, promulgation.\n" +
            "• **3. Exécution** (1er janvier au 31 décembre) : engagements, paiements, recouvrements.\n" +
            "• **4. Contrôle** (avant, pendant, après) : rapports, loi de règlement, décharge.",
          visualSchema: FIG.cycleBudget,
          exercise: qcm(
            `${C2}_p3_q1`,
            "Pendant quelle période le Parlement examine-t-il et vote-t-il en principe le projet de loi de finances ?",
            ['De janvier à mars', 'De février à septembre', 'D’octobre à décembre', 'Après le 31 décembre'],
            2,
            "Le vote a lieu d’octobre à décembre, pour que la loi soit en vigueur au 1er janvier ; l’élaboration se fait de février à septembre.",
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'propriete',
          stepBadge: 'Élaboration',
          stepTheme: 'Le travail en amont',
          stepTitle: 'Comprendre l’élaboration du budget',
          paragraphText:
            "L’élaboration suit plusieurs étapes.\n" +
            "• **Cadrage macroéconomique** : croissance, inflation, recettes, déficit soutenable.\n" +
            "• **DPBEP** : plafonds de dépenses sur trois ans, débat d’orientation budgétaire.\n" +
            "• **Lettre de cadrage et conférences budgétaires** : chaque ministère présente ses besoins, la direction du budget arbitre.\n" +
            "• **Arbitrage final** puis adoption du projet en Conseil des ministres.",
          visualSchema: FIG.elaboration,
          exercise: trou(
            `${C2}_p3_q2`,
            "Le document qui fixe les plafonds de dépenses sur trois ans et fait l’objet d’un débat d’orientation budgétaire s’appelle le ___.",
            ['DPBEP', 'BOP', 'RAP', 'TOFE'],
            0,
            "Le DPBEP (document de programmation budgétaire et économique pluriannuelle) fixe les plafonds sur trois ans.",
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'piege',
          stepBadge: 'Vote',
          stepTheme: 'Limitatifs ou évaluatifs',
          stepTitle: 'Distinguer crédits limitatifs et évaluatifs',
          paragraphText:
            "Le Parlement vote les recettes (estimations) et les dépenses (crédits).\n" +
            "• **Crédit limitatif** : ne peut pas être dépassé ; c’est la règle générale.\n" +
            "• **Crédit évaluatif** : peut être dépassé pour honorer une obligation, par exemple le service de la dette.\n" +
            "• **Piège** : croire que tous les crédits peuvent être dépassés en cas de besoin.",
          visualSchema: FIG.limitatif,
          exercise: vraiFaux(
            `${C2}_p3_q3`,
            "Vrai ou faux : les crédits destinés au service de la dette sont évaluatifs et peuvent être dépassés pour honorer les échéances.",
            true,
            "Le service de la dette est l’exemple type du crédit évaluatif : l’État doit honorer ses obligations même si le montant prévu est dépassé.",
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'methode',
          stepBadge: 'Dépense',
          stepTheme: 'Engagement et liquidation',
          stepTitle: 'Comprendre l’engagement et la liquidation',
          paragraphText:
            "Les deux premières phases de la dépense relèvent de l’ordonnateur.\n" +
            "• **Engagement** : créer une obligation envers un tiers et réserver le crédit (bon de commande, contrat signé).\n" +
            "• **Liquidation** : vérifier le service fait et arrêter le montant dû (livraison conforme, facture vérifiée).",
          exercise: qcm(
            `${C2}_p3_q4`,
            "Le service des achats constate que les 40 ordinateurs commandés ont bien été livrés et conformes, et arrête le montant à payer. Quelle phase de la dépense est réalisée ?",
            ['L’engagement', 'La liquidation', 'L’ordonnancement', 'Le paiement'],
            1,
            "Vérifier le service fait et arrêter le montant dû, c’est la liquidation.",
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'methode',
          stepBadge: 'Dépense',
          stepTheme: 'Ordonnancement et paiement',
          stepTitle: 'Comprendre l’ordonnancement et le paiement',
          paragraphText:
            "Les deux dernières phases de la dépense.\n" +
            "• **Ordonnancement (mandatement)** : l’ordonnateur donne l’ordre de payer en émettant un mandat de paiement.\n" +
            "• **Paiement** : le comptable public contrôle la régularité, puis règle le fournisseur par virement.",
          exercise: trou(
            `${C2}_p3_q5`,
            "Dans la chaîne de la dépense, la seule phase réalisée par le comptable public est le ___.",
            ['paiement', 'mandat', 'engagement', 'devis'],
            0,
            "Engagement, liquidation et ordonnancement relèvent de l’ordonnateur ; le paiement relève du comptable public.",
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'exemple',
          stepBadge: 'Ordre',
          stepTheme: 'Remettre en ordre',
          stepTitle: 'Ordonner les phases de la dépense',
          paragraphText:
            "Les phases se suivent toujours dans le même ordre.\n" +
            "• **1. Engagement** : bon de commande.\n" +
            "• **2. Liquidation** : service fait vérifié.\n" +
            "• **3. Ordonnancement** : mandat de paiement.\n" +
            "• **4. Paiement** : virement après contrôle.",
          visualSchema: FIG.phases,
          exercise: qcm(
            `${C2}_p3_q6`,
            "Quel est l’ordre correct des phases de la dépense publique ?",
            [
              "Paiement, engagement, liquidation, ordonnancement",
              "Engagement, liquidation, ordonnancement, paiement",
              "Liquidation, paiement, engagement, ordonnancement",
              "Ordonnancement, engagement, paiement, liquidation",
            ],
            1,
            "On engage, on vérifie le service fait (liquidation), on ordonne de payer (ordonnancement), puis le comptable paie.",
          ),
        },
        relierStep(
          7,
          'les phases de la dépense',
          "Chaque phase produit une pièce précise.\nAvant de continuer, vérifie que tu sais relier chaque phase à son contenu, de tête.",
          relier(
            `${C2}_p3_relier`,
            "Chaîne de la dépense : relie chaque phase à son contenu.",
            [
              ['Engagement', 'Bon de commande signé, crédit réservé'],
              ['Liquidation', 'Service fait vérifié, montant arrêté'],
              ['Ordonnancement', 'Émission du mandat de paiement'],
              ['Paiement', 'Virement par le comptable après contrôle'],
            ],
            "Engagement, liquidation et ordonnancement par l’ordonnateur, paiement par le comptable public.",
          ),
        ),
      ],
    }),

    // ------------------------------------------------------------------------
    makePoint({
      id: `${C2}_p4`,
      order: 4,
      title: 'Les contrôles du budget',
      summary:
        "Distinguer les contrôles parlementaire, juridictionnel, administratif a priori, interne a posteriori et citoyen.",
      conceptExplanation:
        "Le budget est contrôlé par plusieurs acteurs, à différents moments. Le contrôle parlementaire est exercé par les commissions des finances et les assemblées : avant (vote de la loi de finances), pendant (questions, auditions des ministres) et après (vote de la loi de règlement). Il produit des amendements, des rapports et le vote de la loi de règlement. Le contrôle juridictionnel est exercé par la Cour des comptes, après l’exécution : jugement des comptes des comptables publics, rapport sur l’exécution de la loi de finances, audits. Le contrôle administratif a priori est exercé par le contrôle financier et le contrôle budgétaire, avant l’engagement : il aboutit à un visa ou à un refus de visa. Le contrôle interne a posteriori est exercé par les inspections générales (des finances, des ministères), après l’exécution ou lors de missions d’audit : il produit des rapports d’audit et des recommandations. Enfin le contrôle citoyen est exercé en continu par la société civile, la presse et les citoyens, grâce au budget citoyen, aux alertes et aux observatoires.\n\n" +
        "Ces contrôles se complètent : le contrôle a priori empêche les erreurs avant qu’elles ne se produisent, le contrôle a posteriori les détecte et sanctionne, et le contrôle citoyen renforce la transparence.",
      keyRule:
        "Contrôle a priori (visa du contrôleur financier avant l’engagement), contrôle a posteriori (inspections, Cour des comptes), contrôle parlementaire avant, pendant et après, et contrôle citoyen en continu.",
      workedExample: {
        title: 'Identifier le contrôle en jeu',
        statement:
          "Quatre situations : (1) le contrôleur financier refuse son visa à un engagement dépourvu de crédit ; (2) l’Inspection générale des finances publie un audit du programme « Électrification rurale » ; (3) la commission des finances auditionne le ministre de la Santé en cours d’année ; (4) une association publie une analyse critique du budget citoyen. Quel contrôle est exercé dans chaque cas ?",
        methodSteps: [
          "(1) Refus de visa avant l’engagement : contrôle administratif a priori.",
          "(2) Audit de l’Inspection générale : contrôle interne a posteriori.",
          "(3) Audition par la commission des finances : contrôle parlementaire, pendant l’exécution.",
          "(4) Analyse d’une association : contrôle citoyen.",
        ],
        conclusion:
          "Chaque contrôle intervient à un moment différent et produit un résultat différent : visa, rapport d’audit, audition, alerte publique.",
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Parlement',
          stepTheme: 'Avant, pendant, après',
          stepTitle: 'Comprendre le contrôle parlementaire',
          paragraphText:
            "Le Parlement contrôle à trois moments.\n" +
            "• **Avant** : vote de la loi de finances, amendements.\n" +
            "• **Pendant** : questions, auditions des ministres.\n" +
            "• **Après** : vote de la loi de règlement.\n" +
            "• **Acteurs** : commissions des finances et assemblées.",
          visualSchema: FIG.parlement,
          exercise: qcm(
            `${C2}_p4_q1`,
            "À quel moment le Parlement vote-t-il la loi de règlement ?",
            ['Avant l’exécution du budget', 'Pendant l’exécution', 'Après l’exécution', 'Jamais'],
            2,
            "La loi de règlement est votée après l’exécution : elle constate les résultats définitifs de l’exercice.",
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'propriete',
          stepBadge: 'Juridictionnel',
          stepTheme: 'Cour des comptes',
          stepTitle: 'Comprendre le contrôle juridictionnel',
          paragraphText:
            "La Cour des comptes exerce le contrôle juridictionnel, après l’exécution.\n" +
            "• **Jugement des comptes** des comptables publics.\n" +
            "• **Rapport sur l’exécution** de la loi de finances.\n" +
            "• **Audits** et évaluations.",
          exercise: trou(
            `${C2}_p4_q2`,
            "Le contrôle juridictionnel des finances publiques, qui juge les comptes des comptables, est exercé par la Cour des ___.",
            ['comptes', 'finances', 'ministres', 'budgets'],
            0,
            "La Cour des comptes juge les comptes et rend compte de l’exécution du budget.",
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'propriete',
          stepBadge: 'A priori',
          stepTheme: 'Le visa',
          stepTitle: 'Comprendre le contrôle administratif a priori',
          paragraphText:
            "Le contrôle a priori intervient avant l’engagement.\n" +
            "• **Acteurs** : contrôle financier, contrôle budgétaire.\n" +
            "• **Résultat** : visa ou refus de visa.\n" +
            "• **Intérêt** : empêcher une dépense irrégulière avant qu’elle ne soit engagée (crédit indisponible, mauvaise imputation, pièce manquante).",
          visualSchema: FIG.visa,
          exercise: qcm(
            `${C2}_p4_q3`,
            "Un engagement de dépense est bloqué parce que le contrôleur financier constate qu’il n’y a plus de crédit disponible sur la ligne. De quel contrôle s’agit-il ?",
            [
              "Le contrôle juridictionnel de la Cour des comptes",
              "Le contrôle administratif a priori",
              "Le contrôle citoyen",
              "Le contrôle parlementaire après exécution",
            ],
            1,
            "Le contrôle financier intervient avant l’engagement et peut refuser son visa : c’est un contrôle administratif a priori.",
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'propriete',
          stepBadge: 'A posteriori',
          stepTheme: 'Inspections',
          stepTitle: 'Comprendre le contrôle interne a posteriori',
          paragraphText:
            "Le contrôle interne a posteriori intervient après, ou lors de missions d’audit.\n" +
            "• **Acteurs** : inspections générales (des finances, des ministères).\n" +
            "• **Résultat** : rapports d’audit et recommandations.\n" +
            "• **Différence avec la Cour des comptes** : contrôle interne à l’administration, non juridictionnel.",
          visualSchema: FIG.interneExterne,
          exercise: vraiFaux(
            `${C2}_p4_q4`,
            "Vrai ou faux : une inspection générale des finances exerce un contrôle juridictionnel, comme la Cour des comptes.",
            false,
            "Les inspections générales exercent un contrôle interne a posteriori, qui aboutit à des recommandations ; le contrôle juridictionnel appartient à la Cour des comptes.",
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'definition',
          stepBadge: 'Citoyen',
          stepTheme: 'En continu',
          stepTitle: 'Comprendre le contrôle citoyen',
          paragraphText:
            "Le contrôle citoyen s’exerce en continu.\n" +
            "• **Acteurs** : société civile, presse, citoyens.\n" +
            "• **Outils** : budget citoyen (version simplifiée du budget), alertes, observatoires.\n" +
            "• **Effet** : plus de transparence et de pression pour une dépense efficace.",
          exercise: trou(
            `${C2}_p4_q5`,
            "La version simplifiée et pédagogique du budget destinée au grand public s’appelle le budget ___.",
            ['citoyen', 'rectificatif', 'annexe', 'opérationnel'],
            0,
            "Le budget citoyen explique le budget en termes simples ; il soutient le contrôle citoyen.",
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'exemple',
          stepBadge: 'Application',
          stepTheme: 'Le bon moment',
          stepTitle: 'Situer chaque contrôle dans le temps',
          paragraphText:
            "On repère le moment du contrôle.\n" +
            "• **Avant l’engagement** : contrôle financier (visa).\n" +
            "• **Pendant l’exécution** : questions et auditions parlementaires, contrôle citoyen.\n" +
            "• **Après l’exécution** : Cour des comptes, inspections, loi de règlement.",
          visualSchema: FIG.moments,
          exercise: qcm(
            `${C2}_p4_q6`,
            "Un journal d’investigation révèle qu’un marché public a été payé deux fois et alerte l’opinion. Quel type de contrôle cela illustre-t-il ?",
            ['Le contrôle citoyen', 'Le contrôle a priori', 'Le contrôle juridictionnel', 'Aucun contrôle'],
            0,
            "La presse fait partie de la société civile : son alerte relève du contrôle citoyen, exercé en continu.",
          ),
        },
        relierStep(
          7,
          'les contrôles du budget',
          "Chaque contrôle a son acteur et son moment.\nAvant de terminer, vérifie que tu sais relier chaque contrôle à son acteur, de tête.",
          relier(
            `${C2}_p4_relier`,
            "Contrôles : relie chaque contrôle à son acteur.",
            [
              ['Parlementaire', 'Commissions des finances'],
              ['Juridictionnel', 'Cour des comptes'],
              ['Administratif a priori', 'Contrôle financier qui donne son visa'],
              ['Interne a posteriori', 'Inspections générales'],
            ],
            "Le Parlement vote et interroge, la Cour des comptes juge, le contrôle financier vise avant l’engagement et les inspections auditent après.",
          ),
        ),
      ],
    }),
  ],
};
