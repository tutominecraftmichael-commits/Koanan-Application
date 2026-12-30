import type { CurriculumChapter } from '../../../../lib/curriculum/types';
import { makePoint, qcm, relier, relierStep, trou, vraiFaux } from './_helpers';
import { barres, chaines, droiteNum, echanges, entonnoir, etoile, frise, plan, processus } from './_figures';

// Schémas dessinés par le code : contenu de la carte, jamais les données de la question.
type Pt = [number, number];
const rect = (x1: number, y1: number, x2: number, y2: number): Pt[] => [[x1, y1], [x2, y1], [x2, y2], [x1, y2]];
const FIG = {
  recettes: etoile(
    'Les quatre catégories de recettes',
    'Seuls les emprunts doivent être remboursés ; les trois autres catégories sont des ressources définitives.',
    'Recettes\npubliques',
    [
      { label: 'Recettes fiscales\nsans contrepartie', color: 'blue' },
      { label: 'Recettes\nnon fiscales', color: 'violet' },
      { label: 'Dons\nsans remboursement', color: 'green' },
      { label: 'Emprunts\nà rembourser', color: 'orange' },
    ],
  ),
  impot: echanges('L’impôt : sans contrepartie directe', 'On ne paie pas l’impôt en échange d’un service précis : il finance l’ensemble des dépenses.', [
    { gauche: 'Entreprises,\nménages', droite: 'Budget\nde l’État', aller: 'impôt', couleurs: ['slate', 'blue'] },
    { gauche: 'Budget\nde l’État', droite: 'Toutes les\ndépenses publiques', aller: 'finance', couleurs: ['blue', 'green'] },
  ]),
  taxeRedevance: chaines(
    'Impôt, taxe ou redevance ?',
    'Plus le lien avec un service est direct, plus on s’éloigne de l’impôt.',
    ['Prélèvement', 'Lien avec un service'],
    [
      ['Impôt', 'aucun service précis'],
      ['Taxe', 'service ou activité\ndéterminée'],
      ['Redevance', 'contrepartie directe,\nproportionnée à l’usage'],
    ],
    ['slate', 'blue'],
  ),
  cotisation: echanges('La cotisation ouvre des droits', 'Celui qui cotise acquiert des droits, à la différence du contribuable.', [
    { gauche: 'Salarié,\nemployeur', droite: 'Caisse\nsociale', aller: 'versement mensuel', retour: 'pension, soins', couleurs: ['slate', 'green'] },
  ]),
  emprunt: echanges('L’emprunt : une ressource à rendre', 'L’emprunt finance le budget mais n’enrichit pas l’État : capital et intérêts reviennent au prêteur.', [
    { gauche: 'Prêteurs,\npartenaires', droite: 'État', aller: 'fonds prêtés', retour: 'capital + intérêts', couleurs: ['slate', 'orange'] },
  ]),
  don: chaines(
    'Don ou prêt ?',
    'Un prêt, même à taux faible, doit être remboursé ; un don, jamais.',
    ['Ressource', 'Destination', 'À rembourser ?'],
    [
      ['Appui budgétaire', 'budget général', 'non'],
      ['Don-projet', 'un projet précis', 'non'],
      ['Prêt', 'budget ou projet', 'oui'],
    ],
    ['slate', 'blue', 'green'],
  ),
  is: chaines(
    'L’impôt sur les sociétés',
    'Exemple de la carte : la société déclare chaque année et verse des acomptes.',
    ['Bénéfice fiscal', 'Taux', 'Impôt'],
    [['40 000 000 FCFA', '× 25 %', '10 000 000 FCFA']],
    ['slate', 'blue', 'green'],
  ),
  tva: chaines(
    'TVA collectée, TVA déductible',
    'Exemple de la carte, au taux de 18 % : à payer 1 800 000 − 1 080 000 = 720 000 FCFA.',
    ['Montant HT', 'Taux', 'TVA'],
    [
      ['ventes :\n10 000 000', '× 18 %', 'collectée :\n1 800 000'],
      ['achats :\n6 000 000', '× 18 %', 'déductible :\n1 080 000'],
    ],
    ['slate', 'blue', 'green'],
  ),
  redevable: echanges('Qui supporte la TVA ?', 'L’entreprise collecte et reverse ; c’est le consommateur final qui supporte la TVA.', [
    { gauche: 'Consommateur\nfinal', droite: 'Entreprise', aller: 'prix TTC', couleurs: ['orange', 'slate'] },
    { gauche: 'Entreprise', droite: 'Direction\ndes impôts', aller: 'collectée − déductible', couleurs: ['slate', 'blue'] },
  ]),
  its: chaines(
    'Salaires et importations',
    'Deux grands prélèvements, deux rythmes de paiement.',
    ['Prélèvement', 'Assiette', 'Paiement'],
    [
      ['Impôt sur les\nsalaires (ITS)', 'rémunération, barème\nprogressif par tranches', 'retenue à la source,\nchaque mois'],
      ['Droits de\ndouane', 'valeur en douane,\ntarif de 0 à 35 %', 'à chaque\nimportation'],
    ],
    ['slate', 'blue', 'green'],
  ),
  plateformes: entonnoir(
    'L’impôt des plateformes en ligne',
    'Exemple de la carte : l’impôt revient à 3 % du chiffre d’affaires réalisé dans le pays.',
    [{ label: 'CA : 200 millions' }, { label: 'bénéfice : 20 millions' }, { label: 'impôt : 6 millions' }],
    [
      { apres: 0, text: 'bénéfice forfaitaire\n= 10 % du CA' },
      { apres: 1, text: 'impôt = 30 %\ndu bénéfice' },
    ],
  ),
  seuil: droiteNum('Chiffre d’affaires annuel dans le pays (en millions de FCFA)', 'Le seuil de 50 millions conditionne l’imposition forfaitaire des plateformes.', {
    min: 0,
    max: 100,
    pas: 25,
    intervalles: [
      { from: 0, to: 50, color: 'slate', label: 'non concernée' },
      { from: 50, to: 100, color: 'orange', label: 'impôt de 3 % du CA' },
    ],
    points: [{ x: 50, color: 'orange', below: 'seuil' }],
  }),
  pressionCalc: chaines(
    'Calculer la pression fiscale',
    'Exemple de la carte (en milliards de FCFA) ; le repère de l’UEMOA est d’au moins 20 %.',
    ['Recettes fiscales', 'PIB', 'Pression fiscale'],
    [['6 600', '÷ 50 000', '× 100 = 13,2 %']],
    ['blue', 'slate', 'orange'],
  ),
  assiette: plan('Hausser le taux ou élargir l’assiette ?', 'Impôt = assiette × taux : largeur = assiette, hauteur = taux. Élargir l’assiette fait payer ceux qui échappent à l’impôt.', {
    xMin: 0,
    xMax: 20,
    yMin: 0,
    yMax: 10,
    pas: 0,
    axes: false,
    hauteur: 250,
    zones: [
      { pts: rect(1, 1, 7.5, 4.5), color: 'blue' },
      { pts: rect(1, 4.5, 7.5, 7), color: 'orange' },
      { pts: rect(11, 1, 17.5, 4.5), color: 'blue' },
      { pts: rect(17.5, 1, 19.5, 4.5), color: 'green' },
    ],
    textes: [
      { at: [4.25, 9.2], text: 'Hausser le taux', color: 'orange', bold: true, size: 12 },
      { at: [4.25, 8.1], text: 'pèse sur ceux qui paient déjà', color: 'orange', size: 10 },
      { at: [4.25, 5.75], text: 'hausse', color: 'orange', bold: true },
      { at: [4.25, 2.75], text: 'impôt actuel', color: 'blue' },
      { at: [15.25, 9.2], text: 'Élargir l’assiette', color: 'green', bold: true, size: 12 },
      { at: [15.25, 8.1], text: 'répartit mieux l’effort', color: 'green', size: 10 },
      { at: [14.25, 2.75], text: 'impôt actuel', color: 'blue' },
      { at: [18.5, 5.2], text: 'nouveaux', color: 'green', bold: true, size: 10 },
      { at: [4.25, 0.3], text: 'assiette', color: 'slate', size: 10 },
      { at: [15.25, 0.3], text: 'assiette élargie', color: 'slate', size: 10 },
    ],
  }),
  leviers: etoile(
    'Six leviers pour élargir l’assiette',
    'Chaque levier a son point de vigilance.',
    'Élargir\nl’assiette',
    [
      { label: 'Formalisation', color: 'blue' },
      { label: 'Facture\nélectronique', color: 'violet' },
      { label: 'Économie\nnumérique', color: 'green' },
      { label: 'Fiscalité\nfoncière', color: 'orange' },
      { label: 'Lutte contre\nla fraude', color: 'slate' },
      { label: 'Revue des\nexonérations', color: 'blue' },
    ],
    'green',
  ),
  levier: droiteNum('Pression fiscale avant et après le levier (en % du PIB)', 'Exemple de la carte : 600 milliards d’exonérations récupérées font passer de 6 600 ÷ 50 000 = 13,2 % à 7 200 ÷ 50 000 = 14,4 %.', {
    min: 10,
    max: 20,
    pas: 2,
    intervalles: [{ from: 13.2, to: 14.4, color: 'green', label: '+1,2 point' }],
    points: [
      { x: 13.2, color: 'slate', below: 'avant' },
      { x: 14.4, color: 'green', below: 'après' },
    ],
  }),
  natures: chaines(
    'Trois natures de dépenses',
    'La dette est une charge obligatoire ; le fonctionnement est rigide ; l’investissement prépare l’avenir.',
    ['Nature', 'Exemples', 'Trait'],
    [
      ['Fonctionnement', 'salaires, carburant,\nfournitures', 'rigidité\nélevée'],
      ['Investissement', 'routes, écoles,\néquipements', 'soutient la\ncroissance'],
      ['Dette', 'intérêts,\ncapital', 'charge\nobligatoire'],
    ],
    ['slate', 'blue', 'green'],
  ),
  rigidite: plan('Quand les recettes baissent', 'Salaires et dette sont rigides : c’est l’investissement qui est coupé en premier, au détriment de la croissance future.', {
    xMin: 0,
    xMax: 20,
    yMin: 0,
    yMax: 10.5,
    pas: 0,
    axes: false,
    hauteur: 260,
    zones: [
      { pts: rect(3, 1, 8, 5), color: 'slate' },
      { pts: rect(3, 5, 8, 7), color: 'violet' },
      { pts: rect(3, 7, 8, 9.5), color: 'green' },
      { pts: rect(12, 1, 17, 5), color: 'slate' },
      { pts: rect(12, 5, 17, 7), color: 'violet' },
      { pts: rect(12, 7, 17, 7.8), color: 'green' },
    ],
    segments: [{ a: [8.6, 8.4], b: [11.4, 8.4], color: 'orange', arrow: true, width: 2 }],
    textes: [
      { at: [5.5, 3], text: 'masse salariale', color: 'slate', bold: true },
      { at: [5.5, 6], text: 'dette', color: 'violet', bold: true },
      { at: [5.5, 8.25], text: 'investissement', color: 'green', bold: true },
      { at: [14.5, 3], text: 'masse salariale', color: 'slate', bold: true },
      { at: [14.5, 6], text: 'dette', color: 'violet', bold: true },
      { at: [14.5, 8.6], text: 'investissement coupé', color: 'orange', bold: true },
      { at: [5.5, 0.3], text: 'Avant la crise', color: 'slate', bold: true },
      { at: [14.5, 0.3], text: 'Recettes en baisse', color: 'slate', bold: true },
    ],
  }),
  chaineResultats: processus('La chaîne de résultats d’un programme d’eau potable', 'Exemple de la carte : on suit la dépense des moyens jusqu’au changement durable.', {
    direction: 'vertical',
    steps: [
      { label: 'Intrants', sublabel: 'crédits, personnel, matériel de forage', kind: 'start', color: 'slate' },
      { label: 'Activités', sublabel: 'marchés, travaux de forage', kind: 'process', color: 'blue' },
      { label: 'Extrants', sublabel: 'nombre de forages', kind: 'process', color: 'violet' },
      { label: 'Effets', sublabel: 'taux d’accès à l’eau potable', kind: 'process', color: 'orange' },
      { label: 'Impact', sublabel: 'moins de maladies liées à l’eau', kind: 'end', color: 'green' },
    ],
  }),
  extrantEffet: chaines(
    'Pour qui le changement se produit-il ?',
    'Exemples de la carte, dans l’éducation.',
    ['Maillon', 'Qui change ?', 'Exemple'],
    [
      ['Extrant', 'ce que produit\nl’administration', 'classes\nconstruites'],
      ['Effet', 'les\nbénéficiaires', 'élèves qui\nsavent lire'],
      ['Impact', 'la société,\ndurablement', 'moins d’abandon\nscolaire'],
    ],
    ['slate', 'blue', 'green'],
  ),
  performance: frise('Les outils de la performance dans l’année', 'On fixe des cibles, on en discute en cours de route, puis on compare les résultats aux cibles.', [
    { date: 'Début d’année', label: 'PAP\nobjectifs, indicateurs,\ncibles', color: 'blue' },
    { date: 'En cours d’année', label: 'dialogue\nde gestion', color: 'violet' },
    { date: 'Fin d’année', label: 'RAP\nrésultats\ncomparés aux cibles', color: 'green' },
  ]),
  fongibilite: plan('La fongibilité asymétrique', 'Le responsable de programme déplace ses crédits entre natures, sauf vers le personnel : la masse salariale, rigide, ne doit pas grossir au détriment du reste.', {
    xMin: 0,
    xMax: 20,
    yMin: 0,
    yMax: 10,
    pas: 0,
    axes: false,
    hauteur: 250,
    zones: [
      { pts: rect(7, 7, 13, 9.4), color: 'violet' },
      { pts: rect(0.5, 0.8, 7.5, 3.2), color: 'blue' },
      { pts: rect(12.5, 0.8, 19.5, 3.2), color: 'green' },
    ],
    segments: [
      { a: [8, 6.8], b: [5, 3.5], color: 'green', arrow: true, width: 2 },
      { a: [7.8, 2], b: [12.2, 2], color: 'green', arrow: true, width: 2 },
      { a: [15, 3.5], b: [12, 6.8], color: 'red', arrow: true, dashed: true, width: 2 },
    ],
    textes: [
      { at: [10, 8.2], text: 'Personnel', color: 'violet', bold: true, size: 12 },
      { at: [4, 2], text: 'Fonctionnement', color: 'blue', bold: true, size: 12 },
      { at: [16, 2], text: 'Investissement', color: 'green', bold: true, size: 12 },
      { at: [4.6, 5.4], text: 'autorisé', color: 'green', bold: true },
      { at: [10, 2.7], text: 'autorisé', color: 'green', bold: true, size: 10 },
      { at: [15.6, 5.4], text: 'interdit', color: 'red', bold: true },
    ],
  }),
  tauxExec: entonnoir(
    'Le taux de paiement',
    'Exemple de la carte ; on calcule de même les taux d’engagement, de liquidation et d’ordonnancement sur la dotation.',
    [{ label: 'dotation : 500 millions' }, { label: 'payé : 250 millions' }],
    [{ apres: 0, text: 'taux = 250 ÷ 500\n= 50 %' }],
  ),
  physique: barres('Exécution physique : nombre de forages', 'Exemple de la carte : 45 ÷ 60 = 75 %. Un taux de paiement élevé avec une exécution physique faible signale un problème d’efficacité.', {
    bars: [
      { label: 'Cible', value: 60, color: 'slate', annotation: '60' },
      { label: 'Réalisé', value: 45, color: 'blue', annotation: '45 (75 %)' },
    ],
  }),
  delai: barres('Jours entre la liquidation et le paiement', 'Exemple de la carte : délai moyen (30 + 45 + 60) ÷ 3 = 45 jours ; un délai qui s’allonge annonce des arriérés.', {
    bars: [
      { label: 'Facture 1', value: 30, color: 'green', annotation: '30 j' },
      { label: 'Facture 2', value: 45, color: 'blue', annotation: '45 j' },
      { label: 'Facture 3', value: 60, color: 'orange', annotation: '60 j' },
    ],
  }),
  controles: etoile(
    'Les contrôles de la dépense',
    'Avant, pendant et après : la dépense est contrôlée à plusieurs niveaux.',
    'Contrôle de\nla dépense',
    [
      { label: 'A priori\nvisa, régularité', color: 'blue' },
      { label: 'Interne\ninspections, audit', color: 'violet' },
      { label: 'A posteriori\nCour des comptes', color: 'green' },
      { label: 'Marchés publics\nrégulation', color: 'orange' },
      { label: 'Citoyen\nbudget citoyen', color: 'slate' },
    ],
    'slate',
  ),
  arrieres: barres('Liquidé ou payé ? (en millions de FCFA)', 'Exemple de la carte : l’écart de 300 − 250 = 50 millions signale des arriérés possibles.', {
    bars: [
      { label: 'Factures liquidées', value: 300, color: 'slate', annotation: '300' },
      { label: 'Factures payées', value: 250, color: 'green', annotation: '250' },
    ],
  }),
  risques: chaines(
    'Deux risques et leurs remèdes',
    'On les prévient dès le début de l’année.',
    ['Risque', 'Signe', 'Remède'],
    [
      ['Sous-exécution de\nl’investissement', 'marchés retardés,\nclôture précipitée', 'planifier les marchés\ndès janvier'],
      ['Dépenses hors\nprocédure', 'hors du circuit\nnormal', 'contrôle automatique\ndes crédits'],
    ],
    ['slate', 'orange', 'green'],
  ),
};

const C3 = 'lmd_entd_l2_finances_publiques_ch3';
const C4 = 'lmd_entd_l2_finances_publiques_ch4';

// ==========================================================================
// CHAPITRE 3 : LA FISCALITÉ ET LES RECETTES PUBLIQUES
// ==========================================================================
export const FINANCES_PUBLIQUES_CH3: CurriculumChapter = {
  id: C3,
  subjectId: 'lmd_finances_publiques',
  gradeLevel: 'lmd_entd_l2',
  order: 3,
  title: 'Chapitre 3 — La fiscalité et les recettes publiques',
  summary:
    "Classer les recettes publiques et distinguer impôt, taxe et redevance, connaître les grands impôts et leur logique de calcul (IS, TVA, impôt sur les salaires, droits de douane, impôt sur les plateformes numériques), puis calculer la pression fiscale et analyser les leviers d’élargissement de l’assiette.",
  contentVersion: 2,
  source: 'ENTD L2 — Finances publiques à l’ère du numérique, chapitre 3',
  points: [
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C3}_p1`,
      order: 1,
      title: 'Les recettes publiques : impôt, taxe, redevance',
      summary:
        "Classer les recettes publiques (fiscales, non fiscales, dons, emprunts) et distinguer impôt, taxe, redevance, cotisation sociale et emprunt.",
      conceptExplanation:
        "Les recettes publiques se classent en quatre catégories. Les recettes fiscales sont des prélèvements obligatoires sans contrepartie directe : impôt sur les sociétés, TVA, impôt sur les salaires, droits d’accises, droits de douane. Les recettes non fiscales regroupent les produits du domaine, les redevances, les dividendes des entreprises publiques, les amendes et contraventions, les péages et les produits de cessions. Les dons sont des ressources des partenaires qui n’ont pas à être remboursées : appuis budgétaires, dons-projets. Les emprunts sont des ressources de financement à rembourser : obligations du Trésor, prêts des partenaires au développement.\n\n" +
        "Il ne faut pas confondre cinq notions. L’impôt est un prélèvement obligatoire sans contrepartie directe (impôt sur les sociétés, TVA) : on ne paie pas l’impôt pour un service précis. La taxe est un prélèvement lié à un service ou à une activité déterminée (selon l’usage juridique, le mot est aussi utilisé pour certains impôts, comme la TVA). La redevance est un paiement en contrepartie directe d’un service rendu (redevance d’usage d’une infrastructure). La cotisation sociale est un prélèvement qui ouvre droit à des prestations (retraite, maladie). L’emprunt n’est pas une recette définitive mais une ressource de financement, puisqu’il doit être remboursé.",
      keyRule:
        "L’impôt n’a pas de contrepartie directe, la redevance paie un service rendu, la cotisation ouvre droit à des prestations ; l’emprunt n’est pas une recette définitive car il doit être remboursé.",
      workedExample: {
        title: 'Classer les ressources d’un État',
        statement:
          "Dans l’année, un État encaisse : la TVA payée par les consommateurs ; les dividendes versés par une société d’électricité dont il est actionnaire ; un appui budgétaire non remboursable d’un partenaire ; le produit d’obligations du Trésor sur 7 ans ; les amendes routières. Classer chaque ressource.",
        methodSteps: [
          "TVA : recette fiscale (prélèvement obligatoire sans contrepartie directe).",
          "Dividendes de la société d’électricité : recette non fiscale.",
          "Appui budgétaire non remboursable : don.",
          "Obligations du Trésor : emprunt, ressource de financement à rembourser.",
          "Amendes routières : recette non fiscale.",
        ],
        conclusion:
          "Seules les recettes fiscales, non fiscales et les dons sont des recettes définitives ; l’emprunt finance le budget mais devra être remboursé.",
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Recettes',
          stepTheme: 'Quatre catégories',
          stepTitle: 'Classer les recettes publiques',
          paragraphText:
            "Les recettes publiques se classent en quatre catégories.\n" +
            "• **Recettes fiscales** : prélèvements obligatoires sans contrepartie directe (IS, TVA, impôt sur les salaires, accises, douane).\n" +
            "• **Recettes non fiscales** : domaine, redevances, dividendes, amendes, péages, cessions.\n" +
            "• **Dons** : ressources sans remboursement (appuis budgétaires, dons-projets).\n" +
            "• **Emprunts** : ressources de financement à rembourser.",
          visualSchema: FIG.recettes,
          exercise: qcm(
            `${C3}_p1_q1`,
            "Les péages perçus sur une autoroute publique et les dividendes d’une entreprise publique appartiennent à quelle catégorie de recettes ?",
            ['Recettes fiscales', 'Recettes non fiscales', 'Dons', 'Emprunts'],
            1,
            "Péages et dividendes sont des recettes non fiscales : ils ne sont pas des prélèvements obligatoires sans contrepartie.",
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'definition',
          stepBadge: 'Impôt',
          stepTheme: 'Sans contrepartie',
          stepTitle: 'Définir l’impôt',
          paragraphText:
            "L’impôt est un prélèvement obligatoire sans contrepartie directe.\n" +
            "• **Exemples** : impôt sur les sociétés, TVA.\n" +
            "• **Sans contrepartie** : on ne paie pas l’impôt en échange d’un service précis ; il finance l’ensemble des dépenses publiques.",
          visualSchema: FIG.impot,
          exercise: vraiFaux(
            `${C3}_p1_q2`,
            "Vrai ou faux : une entreprise qui paie l’impôt sur les sociétés reçoit en échange un service public précis et proportionnel à son paiement.",
            false,
            "L’impôt est sans contrepartie directe : il finance l’ensemble des dépenses publiques, pas un service particulier.",
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'propriete',
          stepBadge: 'Taxe, redevance',
          stepTheme: 'Service ou contrepartie',
          stepTitle: 'Distinguer taxe et redevance',
          paragraphText:
            "Deux prélèvements liés à un service.\n" +
            "• **Taxe** : liée à un service ou à une activité déterminée ; le mot est aussi utilisé pour certains impôts (TVA).\n" +
            "• **Redevance** : paiement en contrepartie directe d’un service rendu, proportionné à l’usage (redevance d’usage d’une infrastructure).",
          visualSchema: FIG.taxeRedevance,
          exercise: trou(
            `${C3}_p1_q3`,
            "Le paiement versé en contrepartie directe d’un service rendu, comme l’usage d’une infrastructure publique, s’appelle une ___.",
            ['redevance', 'cotisation', 'subvention', 'amende'],
            0,
            "La redevance est la contrepartie directe d’un service rendu, contrairement à l’impôt qui est sans contrepartie.",
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'propriete',
          stepBadge: 'Cotisation',
          stepTheme: 'Ouvrir des droits',
          stepTitle: 'Comprendre la cotisation sociale',
          paragraphText:
            "La cotisation sociale ouvre droit à des prestations.\n" +
            "• **Exemples** : cotisations de retraite, d’assurance maladie, de prévoyance sociale.\n" +
            "• **Différence avec l’impôt** : celui qui cotise acquiert des droits (pension, remboursement de soins).",
          visualSchema: FIG.cotisation,
          exercise: qcm(
            `${C3}_p1_q4`,
            "Un salarié verse chaque mois une part de son salaire à la caisse de retraite, ce qui lui ouvre droit à une pension future. De quel prélèvement s’agit-il ?",
            ['Un impôt', 'Une redevance', 'Une cotisation sociale', 'Un emprunt'],
            2,
            "Le prélèvement ouvre droit à une prestation (la pension) : c’est une cotisation sociale.",
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'L’emprunt',
          stepTitle: 'Ne pas compter l’emprunt comme une recette définitive',
          paragraphText:
            "L’emprunt finance le budget, mais il n’enrichit pas l’État.\n" +
            "• **Ressource de financement** : obligations du Trésor, prêts des partenaires.\n" +
            "• **À rembourser** : capital et intérêts.\n" +
            "• **Piège** : additionner emprunts et impôts comme s’il s’agissait de recettes de même nature.",
          visualSchema: FIG.emprunt,
          exercise: vraiFaux(
            `${C3}_p1_q5`,
            "Vrai ou faux : le produit d’une émission d’obligations du Trésor est une recette définitive de l’État, au même titre que la TVA.",
            false,
            "L’emprunt est une ressource de financement qui devra être remboursée ; ce n’est pas une recette définitive.",
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'exemple',
          stepBadge: 'Dons',
          stepTheme: 'Sans remboursement',
          stepTitle: 'Reconnaître un don',
          paragraphText:
            "Un don est une ressource apportée par un partenaire, sans remboursement.\n" +
            "• **Appui budgétaire** : versé au budget général.\n" +
            "• **Don-projet** : affecté à un projet précis (un hôpital, un réseau d’eau).\n" +
            "• **Différence avec un prêt** : un prêt, même à taux faible, doit être remboursé.",
          visualSchema: FIG.don,
          exercise: trou(
            `${C3}_p1_q6`,
            "Un partenaire finance la construction d’un centre de santé sans demander de remboursement : c’est un ___-projet.",
            ['don', 'prêt', 'impôt', 'péage'],
            0,
            "Un don-projet est une ressource sans remboursement, affectée à un projet précis.",
          ),
        },
        relierStep(
          7,
          'les prélèvements',
          "Chaque prélèvement a sa logique.\nAvant de continuer, vérifie que tu sais relier chaque notion à sa définition, de tête.",
          relier(
            `${C3}_p1_relier`,
            "Recettes : relie chaque notion à sa définition.",
            [
              ['Impôt', 'Prélèvement sans contrepartie directe'],
              ['Redevance', 'Paiement d’un service rendu'],
              ['Cotisation sociale', 'Prélèvement qui ouvre droit à des prestations'],
              ['Emprunt', 'Ressource de financement à rembourser'],
            ],
            "Impôt sans contrepartie, redevance contre service, cotisation contre droits, emprunt à rembourser.",
          ),
        ),
      ],
    }),

    // ------------------------------------------------------------------------
    makePoint({
      id: `${C3}_p2`,
      order: 2,
      title: 'Les grands impôts et le mécanisme de la TVA',
      summary:
        "Connaître l’assiette, le taux et le redevable des grands impôts (IS, TVA, impôt sur les salaires, droits de douane, impôt sur les plateformes en ligne) et calculer la TVA à payer.",
      conceptExplanation:
        "L’impôt sur les sociétés (IS) a pour assiette le bénéfice fiscal de la société ; son taux de droit commun est de 25 % ; il est déclaré chaque année, avec des acomptes. La taxe sur la valeur ajoutée (TVA) porte sur la valeur ajoutée des opérations imposables, au taux normal de 18 %, avec des taux réduits (9 % sur certains produits) et des exonérations prévues par la loi ; elle est supportée par le consommateur final et collectée par l’entreprise, avec une déclaration mensuelle ou trimestrielle. L’impôt sur les traitements et salaires (ITS) porte sur la rémunération du salarié, selon un barème progressif par tranches ; il est retenu chaque mois par l’employeur. Les droits de douane portent sur la valeur en douane des marchandises importées, selon le tarif extérieur commun de l’UEMOA (tranches de 0 à 35 %), payés par l’importateur à chaque opération.\n\n" +
        "La fiscalité s’adapte à l’économie numérique. Les plateformes de commerce en ligne sans installation physique dans le pays (établissement stable numérique) sont imposées sur un bénéfice évalué forfaitairement à 10 % du chiffre d’affaires réalisé dans le pays, lorsque ce chiffre d’affaires annuel atteint au moins 50 millions de FCFA ; l’impôt est de 30 % de ce bénéfice forfaitaire, soit 3 % du chiffre d’affaires. D’autres taxes récentes visent des comportements précis, comme une taxe sur les emballages en verre et en métal à usage unique, calculée au poids (5 FCFA par kilogramme), les emballages réutilisables en étant exonérés.\n\n" +
        "Mécanisme de la TVA : TVA à payer = TVA collectée sur les ventes − TVA déductible sur les achats. L’entreprise n’est qu’un collecteur : c’est le consommateur final qui supporte la taxe. Exemple : ventes de 10 000 000 FCFA hors taxe, TVA collectée 18 % × 10 000 000 = 1 800 000 ; achats de 6 000 000 hors taxe, TVA déductible 1 080 000 ; TVA à payer 1 800 000 − 1 080 000 = 720 000 FCFA. Les entreprises informelles font perdre de la recette à l’État et ne peuvent pas déduire la TVA sur leurs achats.",
      formulas: [
        { name: 'TVA à payer', formula: '\\text{TVA à payer} = \\text{TVA collectée} - \\text{TVA déductible}' },
        { name: 'Plateformes en ligne', formula: '\\text{impôt} = 30\\,\\% \\times (10\\,\\% \\times \\text{CA}) = 3\\,\\% \\times \\text{CA}' },
      ],
      keyRule:
        "IS : 25 % du bénéfice ; TVA : 18 % (taux normal), payée par le consommateur final, l’entreprise reverse la TVA collectée moins la TVA déductible ; plateformes en ligne : 3 % du chiffre d’affaires au-delà de 50 millions de FCFA.",
      workedExample: {
        title: 'Calculer la TVA et l’IS d’une entreprise',
        statement:
          "Une entreprise réalise 10 000 000 FCFA de ventes hors taxe et 6 000 000 FCFA d’achats hors taxe soumis à la TVA au taux de 18 %. Son bénéfice fiscal de l’année est de 40 000 000 FCFA. Calculer la TVA à payer pour le mois et l’IS de l’année.",
        methodSteps: [
          "TVA collectée : 18 % × 10 000 000 = 1 800 000 FCFA.",
          "TVA déductible : 18 % × 6 000 000 = 1 080 000 FCFA.",
          "TVA à payer : 1 800 000 − 1 080 000 = 720 000 FCFA.",
          "IS : 25 % × 40 000 000 = 10 000 000 FCFA.",
        ],
        conclusion:
          "L’entreprise reverse 720 000 FCFA de TVA, qu’elle a collectés auprès de ses clients, et paie 10 000 000 FCFA d’IS sur son bénéfice.",
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'IS',
          stepTheme: 'Le bénéfice',
          stepTitle: 'Calculer l’impôt sur les sociétés',
          paragraphText:
            "L’impôt sur les sociétés (IS) :\n" +
            "• **Assiette** : bénéfice fiscal de la société.\n" +
            "• **Taux de droit commun** : 25 %.\n" +
            "• **Redevable** : la société ; déclaration annuelle avec acomptes.\n" +
            "• **Exemple** : bénéfice de 40 000 000 FCFA, IS = 25 % × 40 000 000 = 10 000 000 FCFA.",
          visualSchema: FIG.is,
          exercise: qcm(
            `${C3}_p2_q1`,
            "Une société réalise un bénéfice fiscal de 12 000 000 FCFA. Au taux de droit commun de 25 %, quel est le montant de son impôt sur les sociétés ?",
            ['1 200 000 FCFA', '2 500 000 FCFA', '3 000 000 FCFA', '9 000 000 FCFA'],
            2,
            "IS = 25 % × 12 000 000 = 3 000 000 FCFA.",
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'methode',
          stepBadge: 'TVA',
          stepTheme: 'Collectée moins déductible',
          stepTitle: 'Calculer la TVA à payer',
          paragraphText:
            "La TVA à payer se calcule ainsi :\n" +
            "• **Formule** : TVA collectée sur les ventes − TVA déductible sur les achats.\n" +
            "• **Taux normal** : 18 % ; taux réduits (9 %) et exonérations selon la loi.\n" +
            "• **Exemple** : ventes HT 10 000 000, collectée 1 800 000 ; achats HT 6 000 000, déductible 1 080 000 ; à payer 720 000 FCFA.",
          visualSchema: FIG.tva,
          formula: { name: 'TVA à payer', formula: '\\text{TVA à payer} = \\text{TVA collectée} - \\text{TVA déductible}' },
          exercise: qcm(
            `${C3}_p2_q2`,
            "Un commerçant vend pour 5 000 000 FCFA hors taxe et achète pour 3 000 000 FCFA hors taxe, au taux de TVA de 18 %. Quelle TVA doit-il reverser ?",
            ['360 000 FCFA', '540 000 FCFA', '900 000 FCFA', '1 440 000 FCFA'],
            0,
            "Collectée : 18 % × 5 000 000 = 900 000 ; déductible : 18 % × 3 000 000 = 540 000 ; à payer : 900 000 − 540 000 = 360 000 FCFA.",
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Qui paie la TVA ?',
          stepTitle: 'Identifier le vrai redevable de la TVA',
          paragraphText:
            "La TVA est supportée par le consommateur final.\n" +
            "• **L’entreprise** n’est qu’un collecteur : elle encaisse la TVA de ses clients et la reverse, déduction faite de celle payée sur ses achats.\n" +
            "• **Conséquence** : les entreprises informelles font perdre de la recette à l’État et ne peuvent pas déduire la TVA sur leurs achats.",
          visualSchema: FIG.redevable,
          exercise: vraiFaux(
            `${C3}_p2_q3`,
            "Vrai ou faux : la TVA est finalement supportée par le consommateur final, l’entreprise ne faisant que la collecter et la reverser.",
            true,
            "L’entreprise collecte la TVA sur ses ventes et déduit celle de ses achats : la charge finale repose sur le consommateur.",
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'propriete',
          stepBadge: 'Salaires, douane',
          stepTheme: 'ITS et tarif extérieur commun',
          stepTitle: 'Connaître l’impôt sur les salaires et les droits de douane',
          paragraphText:
            "Deux autres grands prélèvements.\n" +
            "• **Impôt sur les traitements et salaires (ITS)** : rémunération du salarié, barème progressif par tranches ; retenu chaque mois par l’employeur.\n" +
            "• **Droits de douane** : valeur en douane des marchandises importées ; tarif extérieur commun de l’UEMOA, tranches de 0 à 35 % ; payés par l’importateur à chaque opération.",
          visualSchema: FIG.its,
          exercise: trou(
            `${C3}_p2_q4`,
            "L’impôt sur les traitements et salaires est retenu chaque mois sur le salaire par l’___, qui le reverse à l’administration.",
            ['employeur', 'importateur', 'actionnaire', 'consommateur'],
            0,
            "L’ITS est une retenue à la source : l’employeur la prélève sur la rémunération et la reverse.",
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'methode',
          stepBadge: 'Numérique',
          stepTheme: 'Plateformes en ligne',
          stepTitle: 'Calculer l’impôt des plateformes en ligne',
          paragraphText:
            "Les plateformes de commerce en ligne sans installation physique dans le pays sont imposées forfaitairement.\n" +
            "• **Seuil** : chiffre d’affaires annuel dans le pays d’au moins 50 millions de FCFA.\n" +
            "• **Bénéfice forfaitaire** : 10 % de ce chiffre d’affaires.\n" +
            "• **Impôt** : 30 % du bénéfice forfaitaire, soit 3 % du chiffre d’affaires.\n" +
            "• **Exemple** : CA de 200 millions, bénéfice forfaitaire 20 millions, impôt 6 millions.",
          visualSchema: FIG.plateformes,
          formula: { name: 'Plateformes', formula: '\\text{impôt} = 30\\,\\% \\times 10\\,\\% \\times \\text{CA} = 3\\,\\% \\times \\text{CA}' },
          exercise: qcm(
            `${C3}_p2_q5`,
            "Une plateforme de vente en ligne étrangère, sans installation dans le pays, y réalise 80 millions de FCFA de chiffre d’affaires dans l’année. Quel impôt doit-elle ?",
            ['800 000 FCFA', '2 400 000 FCFA', '8 000 000 FCFA', 'Rien, elle est sous le seuil'],
            1,
            "80 millions dépasse le seuil de 50 millions ; bénéfice forfaitaire : 10 % × 80 = 8 millions ; impôt : 30 % × 8 = 2,4 millions, soit 3 % du chiffre d’affaires.",
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'exemple',
          stepBadge: 'Seuil',
          stepTheme: 'Sous le seuil',
          stepTitle: 'Appliquer le seuil des plateformes',
          paragraphText:
            "Le seuil de 50 millions de FCFA de chiffre d’affaires annuel conditionne l’imposition.\n" +
            "• **Au-dessus** : impôt de 3 % du chiffre d’affaires réalisé dans le pays.\n" +
            "• **En dessous** : la plateforme n’est pas concernée par ce régime.\n" +
            "• **Taxes de comportement** : par exemple 5 FCFA par kilogramme d’emballage en verre ou en métal à usage unique, les emballages réutilisables étant exonérés.",
          visualSchema: FIG.seuil,
          exercise: vraiFaux(
            `${C3}_p2_q6`,
            "Vrai ou faux : une plateforme en ligne étrangère qui réalise 35 millions de FCFA de chiffre d’affaires annuel dans le pays doit payer l’impôt forfaitaire de 3 % de son chiffre d’affaires.",
            false,
            "Le régime s’applique à partir de 50 millions de FCFA de chiffre d’affaires annuel ; avec 35 millions, la plateforme est sous le seuil.",
          ),
        },
        relierStep(
          7,
          'les grands impôts',
          "Chaque impôt a son assiette et son taux.\nAvant de continuer, vérifie que tu sais relier chaque impôt à sa règle, de tête.",
          relier(
            `${C3}_p2_relier`,
            "Impôts : relie chaque impôt à sa règle principale.",
            [
              ['Impôt sur les sociétés', '25 % du bénéfice fiscal'],
              ['TVA', '18 %, supportée par le consommateur final'],
              ['Droits de douane', 'Tarif extérieur commun de 0 à 35 %'],
              ['Plateformes en ligne', '3 % du CA au-delà de 50 millions'],
            ],
            "IS sur le bénéfice, TVA sur la consommation, douane sur les importations, impôt forfaitaire pour les plateformes numériques étrangères.",
          ),
        ),
      ],
    }),

    // ------------------------------------------------------------------------
    makePoint({
      id: `${C3}_p3`,
      order: 3,
      title: 'Pression fiscale et élargissement de l’assiette',
      summary:
        "Calculer la pression fiscale, définir l’assiette fiscale et analyser les six leviers d’élargissement de l’assiette, dont les leviers numériques.",
      conceptExplanation:
        "La pression fiscale est le rapport entre les recettes fiscales et le PIB. Exemple : 6 600 milliards de recettes fiscales pour un PIB de 50 000 milliards donnent 6 600 ÷ 50 000 = 13,2 %, loin de la norme de l’UEMOA (au moins 20 %). L’assiette fiscale est la matière imposable sur laquelle s’applique un taux : bénéfices, salaires, consommation, importations. Élargir l’assiette consiste à augmenter la matière imposable réellement déclarée (formalisation, lutte contre la fraude) plutôt que d’augmenter les taux, ce qui pèserait encore plus sur ceux qui paient déjà.\n\n" +
        "Six leviers, chacun avec un point de vigilance. La formalisation (identifiant fiscal, régimes simplifiés pour les micro-entreprises) ; vigilance : le coût de conformité peut être perçu comme trop élevé. La digitalisation de la preuve (facture normalisée électronique, téléprocédures, recoupements de données) ; vigilance : fracture numérique et protection des données. L’imposition de l’économie numérique (TVA sur les services numériques fournis par des non-résidents, imposition des plateformes) ; vigilance : coopération internationale et définition des fournisseurs. La fiscalité foncière et locale (cadastre, recensement des biens) ; vigilance : capacité administrative des collectivités. La lutte contre la fraude (contrôles ciblés, croisement des données douane et impôts) ; vigilance : contentieux et perception d’arbitraire. La révision des dépenses fiscales (revue des exonérations et régimes de faveur, qui sont des pertes de recettes) ; vigilance : attractivité pour l’investissement.",
      formulas: [
        { name: 'Pression fiscale', formula: '\\text{pression fiscale} = \\dfrac{\\text{recettes fiscales}}{\\text{PIB}} \\times 100' },
      ],
      keyRule:
        "Pression fiscale = recettes fiscales ÷ PIB ; pour l’augmenter, on élargit l’assiette (formalisation, numérique, foncier, lutte contre la fraude, revue des exonérations) plutôt que d’augmenter les taux.",
      workedExample: {
        title: 'Diagnostiquer une pression fiscale faible',
        statement:
          "Un pays a un PIB de 50 000 milliards de FCFA et 6 600 milliards de recettes fiscales. Une grande partie du commerce est informelle et les exonérations accordées aux investisseurs représentent 600 milliards par an. Calculer la pression fiscale, puis proposer deux leviers.",
        methodSteps: [
          "Pression fiscale : 6 600 ÷ 50 000 = 0,132, soit 13,2 %, inférieure à la norme de 20 %.",
          "Levier 1, formalisation et digitalisation de la preuve : identifiant fiscal, régime simplifié, facture électronique pour faire entrer l’informel dans l’assiette.",
          "Levier 2, révision des dépenses fiscales : revoir les exonérations de 600 milliards, en gardant celles qui attirent vraiment l’investissement.",
          "Si les 600 milliards étaient récupérés : (6 600 + 600) ÷ 50 000 = 14,4 %.",
        ],
        conclusion:
          "Élargir l’assiette améliore la pression fiscale sans relever les taux ; les deux leviers ont chacun un point de vigilance (coût de conformité, attractivité).",
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'methode',
          stepBadge: 'Calcul',
          stepTheme: 'Pression fiscale',
          stepTitle: 'Calculer la pression fiscale',
          paragraphText:
            "La pression fiscale rapporte les recettes fiscales au PIB.\n" +
            "• **Formule** : recettes fiscales ÷ PIB × 100.\n" +
            "• **Exemple** : 6 600 ÷ 50 000 = 13,2 %.\n" +
            "• **Repère UEMOA** : au moins 20 %.",
          visualSchema: FIG.pressionCalc,
          formula: { name: 'Pression fiscale', formula: '\\dfrac{\\text{recettes fiscales}}{\\text{PIB}} \\times 100' },
          exercise: qcm(
            `${C3}_p3_q1`,
            "Un pays a un PIB de 25 000 milliards de FCFA et 4 500 milliards de recettes fiscales. Quelle est sa pression fiscale ?",
            ['4,5 %', '15 %', '18 %', '25 %'],
            2,
            "4 500 ÷ 25 000 = 0,18, soit 18 % : encore sous le repère de 20 %.",
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'definition',
          stepBadge: 'Assiette',
          stepTheme: 'Matière imposable',
          stepTitle: 'Définir l’assiette et son élargissement',
          paragraphText:
            "L’assiette fiscale est la matière imposable sur laquelle s’applique un taux.\n" +
            "• **Exemples** : bénéfices, salaires, consommation, importations.\n" +
            "• **Élargir l’assiette** : augmenter la matière imposable réellement déclarée (formalisation, lutte contre la fraude).\n" +
            "• **Plutôt que** : augmenter les taux, ce qui pèse sur ceux qui paient déjà.",
          exercise: trou(
            `${C3}_p3_q2`,
            "La matière imposable sur laquelle s’applique un taux d’impôt (bénéfices, salaires, consommation) s’appelle l’___ fiscale.",
            ['assiette', 'pression', 'dépense', 'amende'],
            0,
            "L’assiette est la base de l’impôt ; on multiplie l’assiette par le taux pour obtenir l’impôt.",
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Taux ou assiette ?',
          stepTitle: 'Préférer l’élargissement de l’assiette',
          paragraphText:
            "Augmenter les taux n’est pas la meilleure réponse.\n" +
            "• **Hausse des taux** : pèse sur les contribuables déjà déclarés, pousse à la fraude et à l’informel.\n" +
            "• **Élargissement de l’assiette** : fait payer ceux qui échappent à l’impôt, répartit mieux l’effort.\n" +
            "• **Règle** : d’abord élargir l’assiette, ensuite seulement envisager les taux.",
          visualSchema: FIG.assiette,
          exercise: qcm(
            `${C3}_p3_q3`,
            "Pour augmenter ses recettes, un État hésite entre relever le taux de TVA et faire entrer dans l’impôt les nombreuses entreprises informelles. Quelle approche est recommandée ?",
            [
              "Relever le taux de TVA, qui pèse uniquement sur ceux qui paient déjà",
              "Élargir l’assiette en formalisant les entreprises informelles",
              "Supprimer tous les impôts",
              "Ne rien changer",
            ],
            1,
            "Élargir l’assiette répartit mieux l’effort et réduit la fraude, alors qu’une hausse des taux pèse sur les contribuables déjà déclarés.",
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'propriete',
          stepBadge: 'Leviers',
          stepTheme: 'Formaliser et numériser',
          stepTitle: 'Connaître les leviers de formalisation et de numérique',
          paragraphText:
            "Trois leviers et leurs points de vigilance.\n" +
            "• **Formalisation** : identifiant fiscal, régimes simplifiés pour micro-entreprises ; vigilance : coût de conformité perçu comme trop élevé.\n" +
            "• **Digitalisation de la preuve** : facture normalisée électronique, téléprocédures, recoupements ; vigilance : fracture numérique, protection des données.\n" +
            "• **Économie numérique** : TVA sur les services numériques de non-résidents, plateformes ; vigilance : coopération internationale.",
          visualSchema: FIG.leviers,
          exercise: qcm(
            `${C3}_p3_q4`,
            "Quel point de vigilance accompagne la digitalisation de la preuve fiscale, comme la facture électronique obligatoire ?",
            [
              "L’attractivité pour l’investissement",
              "La fracture numérique et la protection des données",
              "La capacité des collectivités à tenir un cadastre",
              "La hausse automatique des taux",
            ],
            1,
            "Tous les contribuables n’ont pas le même accès au numérique, et les données collectées doivent être protégées.",
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'propriete',
          stepBadge: 'Leviers',
          stepTheme: 'Foncier, fraude, exonérations',
          stepTitle: 'Connaître les autres leviers',
          paragraphText:
            "Trois autres leviers.\n" +
            "• **Fiscalité foncière et locale** : cadastre, recensement des biens ; vigilance : capacité administrative des collectivités.\n" +
            "• **Lutte contre la fraude** : contrôles ciblés, croisement des données douane et impôts ; vigilance : contentieux, perception d’arbitraire.\n" +
            "• **Révision des dépenses fiscales** : revue des exonérations et régimes de faveur ; vigilance : attractivité pour l’investissement.",
          exercise: trou(
            `${C3}_p3_q5`,
            "Les pertes de recettes dues aux exonérations et aux régimes de faveur s’appellent les dépenses ___.",
            ['fiscales', 'courantes', 'sociales', 'primaires'],
            0,
            "Les dépenses fiscales sont des recettes auxquelles l’État renonce par des exonérations ; les réviser élargit l’assiette.",
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'exemple',
          stepBadge: 'Calcul',
          stepTheme: 'Effet d’un levier',
          stepTitle: 'Mesurer l’effet d’un levier sur la pression fiscale',
          paragraphText:
            "On recalcule la pression fiscale avec les recettes supplémentaires.\n" +
            "• **Exemple** : PIB 50 000, recettes fiscales 6 600, exonérations récupérées 600.\n" +
            "• **Avant** : 6 600 ÷ 50 000 = 13,2 %.\n" +
            "• **Après** : (6 600 + 600) ÷ 50 000 = 14,4 %.",
          visualSchema: FIG.levier,
          exercise: qcm(
            `${C3}_p3_q6`,
            "Un pays a un PIB de 20 000 milliards de FCFA et 3 200 milliards de recettes fiscales. Grâce à la facture électronique, il récupère 400 milliards de TVA. Quelle devient sa pression fiscale ?",
            ['16 %', '18 %', '20 %', '36 %'],
            1,
            "Avant : 3 200 ÷ 20 000 = 16 % ; après : (3 200 + 400) ÷ 20 000 = 3 600 ÷ 20 000 = 18 %.",
          ),
        },
        relierStep(
          7,
          'les leviers de l’assiette',
          "Chaque levier a son point de vigilance.\nAvant de terminer, vérifie que tu sais relier chaque levier à sa vigilance, de tête.",
          relier(
            `${C3}_p3_relier`,
            "Assiette fiscale : relie chaque levier à son point de vigilance.",
            [
              ['Formalisation', 'Coût de conformité jugé trop élevé'],
              ['Digitalisation de la preuve', 'Fracture numérique, protection des données'],
              ['Fiscalité foncière', 'Capacité administrative des collectivités'],
              ['Révision des exonérations', 'Attractivité pour l’investissement'],
            ],
            "Chaque levier élargit l’assiette mais comporte un risque à surveiller.",
          ),
        ),
      ],
    }),
  ],
};

// ==========================================================================
// CHAPITRE 4 : LA DÉPENSE PUBLIQUE ET SON PILOTAGE
// ==========================================================================
export const FINANCES_PUBLIQUES_CH4: CurriculumChapter = {
  id: C4,
  subjectId: 'lmd_finances_publiques',
  gradeLevel: 'lmd_entd_l2',
  order: 4,
  title: 'Chapitre 4 — La dépense publique et son pilotage',
  summary:
    "Classer les dépenses publiques par nature, comprendre la gestion axée sur les résultats et la chaîne de résultats, utiliser les indicateurs d’exécution financière et de performance, et situer les contrôles de la dépense et ses risques.",
  contentVersion: 2,
  source: 'ENTD L2 — Finances publiques à l’ère du numérique, chapitre 4',
  points: [
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C4}_p1`,
      order: 1,
      title: 'Types de dépenses et gestion axée sur les résultats',
      summary:
        "Distinguer dépenses de fonctionnement, d’investissement et de dette, comprendre la gestion axée sur les résultats (GAR), sa chaîne de résultats et ses outils (PAP, RAP, dialogue de gestion, fongibilité asymétrique).",
      conceptExplanation:
        "Les dépenses publiques se classent en trois natures. Le fonctionnement regroupe les dépenses courantes de l’administration (salaires, carburant, fournitures, transferts courants) : effet durable faible et rigidité élevée, surtout la masse salariale, difficile à réduire. L’investissement crée ou renouvelle des actifs durables (routes, écoles, centrales, équipements) : il soutient la croissance, mais dépend de la capacité d’exécution. La dette comprend les intérêts et l’amortissement du capital (paiement des titres, remboursement des prêts) : c’est une charge obligatoire qui réduit les marges de manœuvre.\n\n" +
        "La gestion axée sur les résultats (GAR) consiste à décider et à évaluer la dépense par ses résultats plutôt que par les seuls moyens consommés. Elle s’appuie sur la chaîne de résultats, illustrée par un programme d’eau potable en milieu rural. Les intrants (quels moyens ?) : crédits, personnel, matériel de forage. Les activités (que fait-on ?) : passation des marchés, travaux de forage. Les extrants ou produits (qu’obtient-on directement ?) : nombre de forages réalisés. Les effets (quel changement pour les bénéficiaires ?) : taux d’accès à l’eau potable. L’impact (quel changement durable ?) : réduction des maladies liées à l’eau.\n\n" +
        "Outils de la performance. Le projet annuel de performance (PAP) fixe les objectifs, indicateurs et cibles du programme pour l’année. Le rapport annuel de performance (RAP) compare les résultats réalisés aux cibles. Le dialogue de gestion organise les échanges entre responsable de programme, responsables de BOP et gestionnaires sur les moyens et les résultats. La fongibilité asymétrique permet au responsable de redistribuer des crédits entre natures d’un même programme, mais pas d’augmenter les crédits de personnel à partir d’autres natures.",
      keyRule:
        "Chaîne de résultats : intrants, activités, extrants, effets, impact ; le PAP fixe les cibles, le RAP compare les résultats ; la fongibilité est asymétrique : on ne gonfle jamais les crédits de personnel avec d’autres crédits.",
      workedExample: {
        title: 'Construire la chaîne de résultats d’un programme',
        statement:
          "Le programme « Lecture au primaire » dispose de 3 milliards de FCFA. Il forme 2 000 enseignants à une nouvelle méthode et distribue 500 000 livres. On espère que la part des élèves de fin de CE1 sachant lire passe de 45 % à 65 %, puis, à long terme, réduire l’abandon scolaire. Placer chaque élément dans la chaîne de résultats.",
        methodSteps: [
          "Intrants : 3 milliards de FCFA, personnel, livres achetés.",
          "Activités : formation des enseignants, distribution des livres.",
          "Extrants : 2 000 enseignants formés, 500 000 livres distribués.",
          "Effets : part des élèves sachant lire en fin de CE1, de 45 % à 65 %.",
          "Impact : réduction durable de l’abandon scolaire.",
        ],
        conclusion:
          "La GAR juge le programme sur ses effets et son impact (élèves qui savent lire), pas seulement sur l’argent dépensé ou les livres distribués.",
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Natures',
          stepTheme: 'Trois natures',
          stepTitle: 'Classer les dépenses publiques',
          paragraphText:
            "Trois natures de dépenses.\n" +
            "• **Fonctionnement** : salaires, carburant, fournitures, transferts courants ; effet durable faible, rigidité élevée.\n" +
            "• **Investissement** : routes, écoles, centrales, équipements ; soutient la croissance, dépend de la capacité d’exécution.\n" +
            "• **Dette** : intérêts et amortissement du capital ; charge obligatoire qui réduit les marges de manœuvre.",
          visualSchema: FIG.natures,
          exercise: qcm(
            `${C4}_p1_q1`,
            "La construction d’un pont et l’achat d’un scanner médical pour un hôpital public relèvent de quelle nature de dépense ?",
            ['Fonctionnement', 'Investissement', 'Dette', 'Recette non fiscale'],
            1,
            "Créer ou renouveler des actifs durables (pont, équipement médical) relève de l’investissement.",
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Rigidité',
          stepTitle: 'Comprendre la rigidité des dépenses',
          paragraphText:
            "Certaines dépenses sont difficiles à réduire.\n" +
            "• **Masse salariale** : on ne licencie pas facilement des agents publics.\n" +
            "• **Dette** : les échéances doivent être honorées.\n" +
            "• **Conséquence** : en cas de crise, l’investissement est souvent coupé en premier, ce qui freine la croissance future.",
          visualSchema: FIG.rigidite,
          exercise: vraiFaux(
            `${C4}_p1_q2`,
            "Vrai ou faux : la masse salariale publique est une dépense très flexible, que l’État peut réduire rapidement en cas de baisse des recettes.",
            false,
            "La masse salariale est une dépense rigide ; c’est souvent l’investissement qui sert de variable d’ajustement.",
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'definition',
          stepBadge: 'GAR',
          stepTheme: 'Chaîne de résultats',
          stepTitle: 'Connaître la chaîne de résultats',
          paragraphText:
            "La GAR juge la dépense par ses résultats. Chaîne de résultats d’un programme d’eau potable :\n" +
            "• **Intrants** (quels moyens ?) : crédits, personnel, matériel de forage.\n" +
            "• **Activités** (que fait-on ?) : marchés, travaux de forage.\n" +
            "• **Extrants** (qu’obtient-on directement ?) : nombre de forages.\n" +
            "• **Effets** (quel changement pour les bénéficiaires ?) : taux d’accès à l’eau potable.\n" +
            "• **Impact** (quel changement durable ?) : moins de maladies liées à l’eau.",
          visualSchema: FIG.chaineResultats,
          exercise: qcm(
            `${C4}_p1_q3`,
            "Dans un programme de vaccination, « 150 000 enfants vaccinés » correspond à quel maillon de la chaîne de résultats ?",
            ['Un intrant', 'Une activité', 'Un extrant', 'Un impact'],
            2,
            "Le nombre d’enfants vaccinés est le produit direct de l’action : c’est un extrant. La baisse durable de la mortalité serait l’impact.",
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'methode',
          stepBadge: 'Effets',
          stepTheme: 'Extrant ou effet ?',
          stepTitle: 'Distinguer extrant, effet et impact',
          paragraphText:
            "On se demande pour qui le changement se produit.\n" +
            "• **Extrant** : ce que produit l’administration (forages, classes construites, enseignants formés).\n" +
            "• **Effet** : le changement pour les bénéficiaires (accès à l’eau, élèves qui savent lire).\n" +
            "• **Impact** : le changement durable dans la société (santé, abandon scolaire).",
          visualSchema: FIG.extrantEffet,
          exercise: trou(
            `${C4}_p1_q4`,
            "Dans un programme d’électrification rurale, la hausse du taux de ménages ayant accès à l’électricité est un ___ du programme.",
            ['effet', 'intrant', 'extrant', 'crédit'],
            0,
            "Le taux d’accès décrit un changement pour les bénéficiaires : c’est un effet. Le nombre de kilomètres de lignes posées serait un extrant.",
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'propriete',
          stepBadge: 'Outils',
          stepTheme: 'PAP, RAP, dialogue',
          stepTitle: 'Connaître les outils de la performance',
          paragraphText:
            "Les outils de la performance :\n" +
            "• **Projet annuel de performance (PAP)** : objectifs, indicateurs et cibles de l’année.\n" +
            "• **Rapport annuel de performance (RAP)** : résultats réalisés comparés aux cibles.\n" +
            "• **Dialogue de gestion** : échanges entre responsable de programme, BOP et gestionnaires sur les moyens et les résultats.",
          visualSchema: FIG.performance,
          exercise: qcm(
            `${C4}_p1_q5`,
            "Quel document compare, en fin d’année, les résultats réalisés par un programme aux cibles fixées ?",
            ['Le projet annuel de performance', 'Le rapport annuel de performance', 'Le bon de commande', 'La lettre de cadrage'],
            1,
            "Le RAP compare réalisations et cibles ; le PAP, lui, fixe les cibles en début d’année.",
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'piege',
          stepBadge: 'Fongibilité',
          stepTheme: 'Asymétrique',
          stepTitle: 'Comprendre la fongibilité asymétrique',
          paragraphText:
            "Le responsable de programme peut redistribuer ses crédits, avec une limite.\n" +
            "• **Autorisé** : déplacer des crédits entre natures d’un même programme (des fournitures vers l’investissement, ou du personnel vers le fonctionnement).\n" +
            "• **Interdit** : augmenter les crédits de personnel à partir d’autres natures.\n" +
            "• **Pourquoi** : éviter que la masse salariale, rigide, ne grossisse au détriment du reste.",
          visualSchema: FIG.fongibilite,
          exercise: vraiFaux(
            `${C4}_p1_q6`,
            "Vrai ou faux : grâce à la fongibilité asymétrique, un responsable de programme peut utiliser des crédits d’investissement pour augmenter les crédits de personnel.",
            false,
            "La fongibilité est asymétrique : on peut redistribuer entre natures, sauf pour augmenter les crédits de personnel à partir d’autres natures.",
          ),
        },
        relierStep(
          7,
          'la chaîne de résultats',
          "Chaque maillon répond à une question.\nAvant de continuer, vérifie que tu sais relier chaque maillon à son exemple, de tête.",
          relier(
            `${C4}_p1_relier`,
            "Chaîne de résultats : relie chaque maillon à un exemple d’un programme d’eau potable.",
            [
              ['Intrants', 'Crédits, personnel, matériel de forage'],
              ['Extrants', 'Nombre de forages réalisés'],
              ['Effets', 'Taux d’accès à l’eau potable'],
              ['Impact', 'Réduction des maladies liées à l’eau'],
            ],
            "Des moyens (intrants) aux produits (extrants), puis aux changements pour les bénéficiaires (effets) et dans la société (impact).",
          ),
        ),
      ],
    }),

    // ------------------------------------------------------------------------
    makePoint({
      id: `${C4}_p2`,
      order: 2,
      title: 'Indicateurs de pilotage, contrôle et risques de la dépense',
      summary:
        "Calculer les taux d’exécution (engagement, liquidation, ordonnancement, paiement, exécution physique) et le délai moyen de paiement, puis connaître les contrôles de la dépense et ses risques classiques.",
      conceptExplanation:
        "Plusieurs indicateurs pilotent l’exécution. Le taux d’engagement (engagements ÷ dotation) mesure l’avancement de la commande publique. Le taux de liquidation (liquidations ÷ dotation) mesure l’avancement des services faits. Le taux d’ordonnancement (ordonnancements ÷ dotation) mesure les décisions de payer. Le taux de paiement (paiements ÷ dotation) mesure les crédits effectivement consommés. Le taux d’exécution physique (réalisé ÷ cible de l’extrant) mesure l’avancement des résultats. Le délai moyen de paiement (nombre de jours entre liquidation et paiement) mesure la qualité de service aux fournisseurs.\n\n" +
        "Exemple : dotation de 500 millions ; engagements 400 (80 %), liquidations 300 (60 %), ordonnancements 280 (56 %), paiements 250 (50 %). Ces taux sont décroissants, car chaque phase suit la précédente. Pour 45 forages réalisés sur une cible de 60, le taux d’exécution physique est de 75 %.\n\n" +
        "Le contrôle de la dépense se fait à plusieurs niveaux. A priori : contrôle financier avant l’engagement (visa) et contrôle de régularité par le comptable avant le paiement. Interne : inspections générales, audit interne des programmes. A posteriori : Cour des comptes (jugement des comptes, rapports) et Parlement (loi de règlement). Les marchés publics obéissent à des règles de mise en concurrence et d’ouverture transparente des offres ; une autorité de régulation des marchés publics veille au respect de la réglementation. Le contrôle citoyen s’appuie sur le budget citoyen, les plateformes de signalement et les observatoires de la société civile.\n\n" +
        "Trois risques classiques. Les arriérés intérieurs : factures liquidées mais non payées dans les délais, qui fragilisent les entreprises. La sous-exécution de l’investissement : engagements tardifs, marchés retardés, clôture précipitée en fin d’année. Les dépenses hors procédure : engagements sans crédit disponible.",
      formulas: [
        { name: 'Taux d’exécution financière', formula: '\\text{taux} = \\dfrac{\\text{engagements}}{\\text{dotation}} \\times 100 ; \\text{(même calcul avec les liquidations, les ordonnancements ou les paiements)}' },
        { name: 'Taux d’exécution physique', formula: '\\text{taux physique} = \\dfrac{\\text{réalisé}}{\\text{cible de l’extrant}} \\times 100' },
      ],
      keyRule:
        "Taux d’engagement, de liquidation, d’ordonnancement et de paiement se calculent sur la dotation et décroissent dans cet ordre ; un écart entre liquidations et paiements signale des arriérés.",
      workedExample: {
        title: 'Analyser l’exécution d’un programme',
        statement:
          "Un programme a une dotation de 500 millions de FCFA. Au 31 décembre : engagements 400 millions, liquidations 300 millions, ordonnancements 280 millions, paiements 250 millions. Il devait construire 60 forages et en a réalisé 45. Calculer les taux et interpréter.",
        methodSteps: [
          "Taux d’engagement : 400 ÷ 500 = 80 %.",
          "Taux de liquidation : 300 ÷ 500 = 60 % ; taux d’ordonnancement : 280 ÷ 500 = 56 %.",
          "Taux de paiement : 250 ÷ 500 = 50 %.",
          "Taux d’exécution physique : 45 ÷ 60 = 75 %.",
          "Lecture : 300 − 250 = 50 millions liquidés mais non payés, risque d’arriérés envers les entreprises.",
        ],
        conclusion:
          "Le programme a bien engagé ses crédits mais paie lentement : 50 millions de services faits restent impayés, ce qui fragilise les fournisseurs.",
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'methode',
          stepBadge: 'Calcul',
          stepTheme: 'Taux d’exécution',
          stepTitle: 'Calculer les taux d’exécution financière',
          paragraphText:
            "Chaque taux se calcule sur la dotation.\n" +
            "• **Taux d’engagement** : engagements ÷ dotation.\n" +
            "• **Taux de liquidation** : liquidations ÷ dotation.\n" +
            "• **Taux d’ordonnancement** : ordonnancements ÷ dotation.\n" +
            "• **Taux de paiement** : paiements ÷ dotation.\n" +
            "• **Exemple** : 250 millions payés sur une dotation de 500 millions, taux de paiement 50 %.",
          visualSchema: FIG.tauxExec,
          formula: { name: 'Taux d’exécution', formula: '\\text{taux} = \\dfrac{\\text{montant de la phase}}{\\text{dotation}} \\times 100' },
          exercise: qcm(
            `${C4}_p2_q1`,
            "Un programme dispose d’une dotation de 800 millions de FCFA et a effectivement payé 600 millions au 31 décembre. Quel est son taux de paiement ?",
            ['60 %', '75 %', '80 %', '133 %'],
            1,
            "Taux de paiement = 600 ÷ 800 = 0,75, soit 75 %.",
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'methode',
          stepBadge: 'Calcul',
          stepTheme: 'Exécution physique',
          stepTitle: 'Calculer le taux d’exécution physique',
          paragraphText:
            "Le taux d’exécution physique mesure l’avancement des résultats.\n" +
            "• **Formule** : réalisé ÷ cible de l’extrant.\n" +
            "• **Exemple** : 45 forages réalisés pour une cible de 60, soit 75 %.\n" +
            "• **Intérêt** : un taux de paiement élevé avec une exécution physique faible signale un problème d’efficacité.",
          visualSchema: FIG.physique,
          formula: { name: 'Exécution physique', formula: '\\text{taux physique} = \\dfrac{\\text{réalisé}}{\\text{cible}} \\times 100' },
          exercise: qcm(
            `${C4}_p2_q2`,
            "Un programme devait construire 60 salles de classe et en a livré 42. Quel est son taux d’exécution physique ?",
            ['42 %', '60 %', '70 %', '143 %'],
            2,
            "Taux d’exécution physique = 42 ÷ 60 = 0,7, soit 70 %.",
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'methode',
          stepBadge: 'Délai',
          stepTheme: 'Payer à temps',
          stepTitle: 'Calculer le délai moyen de paiement',
          paragraphText:
            "Le délai moyen de paiement mesure la qualité de service aux fournisseurs.\n" +
            "• **Définition** : nombre moyen de jours entre la liquidation et le paiement.\n" +
            "• **Exemple** : trois factures payées en 30, 45 et 60 jours ; délai moyen (30 + 45 + 60) ÷ 3 = 45 jours.\n" +
            "• **Lecture** : un délai qui s’allonge annonce des arriérés.",
          visualSchema: FIG.delai,
          exercise: qcm(
            `${C4}_p2_q3`,
            "Trois factures liquidées ont été payées respectivement 20, 40 et 90 jours après leur liquidation. Quel est le délai moyen de paiement ?",
            ['40 jours', '45 jours', '50 jours', '150 jours'],
            2,
            "Délai moyen = (20 + 40 + 90) ÷ 3 = 150 ÷ 3 = 50 jours.",
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'propriete',
          stepBadge: 'Contrôle',
          stepTheme: 'Avant, pendant, après',
          stepTitle: 'Connaître les contrôles de la dépense',
          paragraphText:
            "La dépense est contrôlée à plusieurs niveaux.\n" +
            "• **A priori** : visa du contrôle financier avant l’engagement ; contrôle de régularité du comptable avant le paiement.\n" +
            "• **Interne** : inspections générales, audit interne des programmes.\n" +
            "• **A posteriori** : Cour des comptes, Parlement (loi de règlement).\n" +
            "• **Marchés publics** : mise en concurrence, ouverture transparente des offres, autorité de régulation.\n" +
            "• **Citoyen** : budget citoyen, signalements, observatoires.",
          visualSchema: FIG.controles,
          exercise: trou(
            `${C4}_p2_q4`,
            "Dans les marchés publics, les règles de mise en ___ obligent à comparer plusieurs offres avant de choisir un fournisseur.",
            ['concurrence', 'demeure', 'réserve', 'veille'],
            0,
            "La mise en concurrence et l’ouverture transparente des offres protègent l’argent public ; une autorité de régulation veille à leur respect.",
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'piege',
          stepBadge: 'Risques',
          stepTheme: 'Arriérés',
          stepTitle: 'Repérer les arriérés intérieurs',
          paragraphText:
            "Un arriéré intérieur est une facture liquidée mais non payée dans les délais.\n" +
            "• **Repérage** : écart entre liquidations et paiements.\n" +
            "• **Exemple** : 300 millions liquidés, 250 millions payés ; 50 millions d’arriérés possibles.\n" +
            "• **Conséquence** : les entreprises fournisseurs manquent de trésorerie et peuvent faire faillite.",
          visualSchema: FIG.arrieres,
          exercise: qcm(
            `${C4}_p2_q5`,
            "Un ministère a liquidé 720 millions de FCFA de factures, mais n’en a payé que 540 millions à la fin de l’année. Quel montant risque de constituer des arriérés intérieurs ?",
            ['180 millions', '540 millions', '720 millions', '1 260 millions'],
            0,
            "720 − 540 = 180 millions de services faits et vérifiés mais non payés : ce sont des arriérés potentiels.",
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'propriete',
          stepBadge: 'Risques',
          stepTheme: 'Sous-exécution, hors procédure',
          stepTitle: 'Connaître les autres risques de la dépense',
          paragraphText:
            "Deux autres risques classiques.\n" +
            "• **Sous-exécution de l’investissement** : engagements tardifs, marchés retardés, clôture précipitée en fin d’année.\n" +
            "• **Dépenses hors procédure** : engagements pris sans crédit disponible, en dehors du circuit normal.\n" +
            "• **Remèdes** : planification des marchés dès le début d’année, contrôle automatique de la disponibilité des crédits.",
          visualSchema: FIG.risques,
          exercise: vraiFaux(
            `${C4}_p2_q6`,
            "Vrai ou faux : un engagement signé alors qu’aucun crédit n’est disponible sur la ligne budgétaire est une dépense hors procédure.",
            true,
            "S’engager sans crédit disponible contourne l’autorisation budgétaire : c’est une dépense hors procédure.",
          ),
        },
        relierStep(
          7,
          'les indicateurs de pilotage',
          "Chaque indicateur mesure une étape de l’exécution.\nAvant de terminer, vérifie que tu sais relier chaque indicateur à ce qu’il mesure, de tête.",
          relier(
            `${C4}_p2_relier`,
            "Pilotage : relie chaque indicateur à ce qu’il mesure.",
            [
              ['Taux d’engagement', 'Avancement de la commande publique'],
              ['Taux de paiement', 'Crédits effectivement consommés'],
              ['Taux d’exécution physique', 'Avancement des résultats'],
              ['Délai moyen de paiement', 'Qualité de service aux fournisseurs'],
            ],
            "Les taux financiers suivent la chaîne de la dépense, le taux physique suit les résultats et le délai de paiement la relation avec les fournisseurs.",
          ),
        ),
      ],
    }),
  ],
};
