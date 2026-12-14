import type { CurriculumChapter } from '../../../../lib/curriculum/types';
import { makePoint, qcm, relier, relierStep, trou, vraiFaux } from './_helpers';
import { chaines, droiteNum, echanges, ellipse, emboites, etoile, frise, plan, processus, pyramide } from './_figures';

// Schémas dessinés par le code : contenu de la carte, jamais les données de la question.
type Pt = [number, number];
const rect = (x1: number, y1: number, x2: number, y2: number): Pt[] => [[x1, y1], [x2, y1], [x2, y2], [x1, y2]];
const rond = (cx: number, cy: number) => ellipse(cx, cy, 5, 5);
const FIG = {
  milieux: etoile(
    'Les trois milieux de l’environnement',
    'Éléments naturels et humains, et leurs interactions, qui conditionnent la vie.',
    'Environnement',
    [
      { label: 'Milieu physique\nair, eau, sols, climat', color: 'blue' },
      { label: 'Milieu biologique\nfaune, flore', color: 'green' },
      { label: 'Milieu humain\nvilles, patrimoine', color: 'orange' },
    ],
    'slate',
  ),
  enveloppes: plan('Les quatre enveloppes de la Terre', 'La biosphère, zone où la vie existe, se trouve à l’interface des trois autres enveloppes.', {
    xMin: 0,
    xMax: 20,
    yMin: -0.6,
    yMax: 14.6,
    pas: 0,
    axes: false,
    hauteur: 290,
    zones: [
      { pts: rond(7, 9), color: 'orange', opacity: 0.4 },
      { pts: rond(13, 9), color: 'blue', opacity: 0.4 },
      { pts: rond(10, 4.6), color: 'violet', opacity: 0.4 },
    ],
    textes: [
      { at: [5.2, 10.6], text: 'Lithosphère', color: 'orange', bold: true },
      { at: [5.2, 9.6], text: 'sols, roches', color: 'orange', size: 10 },
      { at: [14.8, 10.6], text: 'Hydrosphère', color: 'blue', bold: true },
      { at: [14.8, 9.6], text: 'eaux, glaces', color: 'blue', size: 10 },
      { at: [10, 2.4], text: 'Atmosphère', color: 'violet', bold: true },
      { at: [10, 1.4], text: 'air, climat', color: 'violet', size: 10 },
      { at: [10, 7.6], text: 'biosphère', color: 'green', bold: true, size: 12 },
    ],
  }),
  biosphere: etoile(
    'Le fonctionnement de la biosphère',
    'Perturber un cycle, par exemple en rejetant trop de carbone, déséquilibre toute la biosphère.',
    'Biosphère',
    [
      { label: 'Énergie solaire\nle moteur', color: 'orange' },
      { label: 'Cycle\nde l’eau', color: 'blue' },
      { label: 'Cycle\ndu carbone', color: 'slate' },
      { label: 'Cycle\nde l’azote', color: 'violet' },
    ],
    'green',
  ),
  services: echanges('Les trois services de l’environnement', 'Le regard de l’économiste : l’environnement fournit, absorbe et entretient la vie.', [
    { gauche: 'Environnement', droite: 'Activités\nhumaines', aller: 'source : ressources', retour: 'puits : déchets', couleurs: ['green', 'slate'] },
    { gauche: 'Environnement', droite: 'Activités\nhumaines', aller: 'support de vie', couleurs: ['green', 'slate'] },
  ]),
  gratuit: processus('Pourquoi ces services sont surexploités', 'Croire qu’un service gratuit n’a pas de valeur est un piège : sa disparition coûte souvent très cher.', {
    direction: 'vertical',
    steps: [
      { label: 'Personne ne paie la pollinisation ni l’air', kind: 'start', color: 'green' },
      { label: 'Le service est utilisé sans limite', kind: 'process', color: 'orange' },
      { label: 'Il est surexploité', kind: 'process', color: 'orange' },
      { label: 'Sa disparition coûte très cher', kind: 'end', color: 'slate' },
    ],
  }),
  casConcrets: chaines(
    'Relier chaque apport à son service',
    'Exemples de la carte.',
    ['Apport', 'Service'],
    [
      ['pêche en lagune', 'source'],
      ['forêt qui stocke le carbone\nrejeté par les véhicules', 'puits'],
      ['abeilles qui pollinisent\nles vergers', 'support de vie'],
    ],
    ['slate', 'green'],
  ),
  brundtland: echanges('Le développement durable selon le rapport Brundtland', 'Satisfaire les besoins des générations actuelles sans empêcher les générations futures de satisfaire les leurs ; priorité aux plus démunis.', [
    { gauche: 'Générations\nactuelles', droite: 'Générations\nfutures', aller: 'sans les priver', couleurs: ['blue', 'green'] },
  ]),
  alertes: frise('Les premières alertes', 'De la protection de la nature à la définition du développement durable.', [
    { date: '1948', label: 'première ONG\nde protection\nde la nature', color: 'green' },
    { date: '1972', label: 'Stockholm,\nrapport Meadows,\nPNUE', color: 'blue' },
    { date: '1980', label: 'l’expression\napparaît', color: 'violet' },
    { date: '1987', label: 'rapport\nBrundtland', color: 'orange' },
  ]),
  rioOdd: frise('De Rio aux ODD', 'Vingt-trois ans de sommets jusqu’à l’Agenda 2030 et l’Accord de Paris.', [
    { date: '1992', label: 'Rio,\nAgenda 21', color: 'green' },
    { date: '2000', label: 'OMD', color: 'blue' },
    { date: '2002', label: 'Johannesburg', color: 'slate' },
    { date: '2012', label: 'Rio+20', color: 'violet' },
    { date: '2015', label: 'Agenda 2030,\nCOP21', color: 'orange' },
  ]),
  omdOdd: chaines(
    'OMD ou ODD ?',
    'Deux programmes successifs de l’ONU : les ODD sont universels.',
    ['Programme', 'Objectifs', 'Concerne'],
    [
      ['OMD (2000)', '8, pour 2015', 'surtout pauvreté\net santé'],
      ['ODD (2015)', '17, pour 2030', 'tous les pays :\néconomie, société,\nenvironnement'],
    ],
    ['slate', 'blue', 'green'],
  ),
  spheres: plan('Les trois sphères du développement durable', 'Seule l’intersection des trois sphères est durable.', {
    xMin: 0,
    xMax: 20,
    yMin: -0.6,
    yMax: 14.6,
    pas: 0,
    axes: false,
    hauteur: 290,
    zones: [
      { pts: rond(7, 9), color: 'blue', opacity: 0.4 },
      { pts: rond(13, 9), color: 'orange', opacity: 0.4 },
      { pts: rond(10, 4.6), color: 'green', opacity: 0.4 },
    ],
    textes: [
      { at: [5, 10.4], text: 'Économique', color: 'blue', bold: true },
      { at: [15, 10.4], text: 'Sociale', color: 'orange', bold: true },
      { at: [10, 1.6], text: 'Environnementale', color: 'green', bold: true },
      { at: [10, 12.2], text: 'équitable', color: 'slate', size: 10, bold: true },
      { at: [6.8, 5.6], text: 'viable', color: 'slate', size: 10, bold: true },
      { at: [13.2, 5.6], text: 'vivable', color: 'slate', size: 10, bold: true },
      { at: [10, 7.8], text: 'durable', color: 'violet', size: 12, bold: true },
    ],
  }),
  situer: chaines(
    'Situer un projet dans les sphères',
    'Exemples de la carte : on vérifie chaque sphère l’une après l’autre.',
    ['Projet', 'Sphères', 'Verdict'],
    [
      ['ferme solaire rentable\nqui exproprie sans\ncompensation', 'économique,\nenvironnementale', 'viable,\npas équitable'],
      ['parc public gratuit\net arboré', 'sociale,\nenvironnementale', 'vivable'],
    ],
    ['slate', 'blue', 'green'],
  ),
  faible: plan('La durabilité faible', 'Le capital naturel peut être remplacé par du capital produit, tant que le stock total ne diminue pas.', {
    xMin: 0,
    xMax: 20,
    yMin: 0,
    yMax: 11,
    pas: 0,
    axes: false,
    hauteur: 250,
    zones: [
      { pts: rect(3, 1, 8, 7), color: 'green' },
      { pts: rect(3, 7, 8, 9), color: 'slate' },
      { pts: rect(12, 1, 17, 3), color: 'green' },
      { pts: rect(12, 3, 17, 9), color: 'slate' },
    ],
    segments: [
      { a: [1.5, 9.5], b: [18.5, 9.5], color: 'orange', dashed: true, width: 2 },
      { a: [8.5, 5], b: [11.5, 5], color: 'slate', arrow: true, width: 2 },
    ],
    textes: [
      { at: [10, 10.2], text: 'capital total constant', color: 'orange', bold: true },
      { at: [5.5, 4], text: 'capital naturel', color: 'green', bold: true },
      { at: [5.5, 8], text: 'capital produit', color: 'slate', bold: true },
      { at: [14.5, 2], text: 'capital naturel', color: 'green', bold: true },
      { at: [14.5, 6], text: 'capital produit', color: 'slate', bold: true },
      { at: [10, 5.8], text: 'revenus', color: 'slate', size: 10 },
      { at: [10, 4.2], text: 'réinvestis', color: 'slate', size: 10 },
      { at: [5.5, 0.3], text: 'avant', color: 'slate', bold: true },
      { at: [14.5, 0.3], text: 'après', color: 'slate', bold: true },
    ],
  }),
  forte: emboites('La durabilité forte', 'Une partie du capital naturel est irremplaçable : on la préserve en tant que telle.', [
    { label: 'Capital naturel', sub: 'en partie remplaçable', color: 'green' },
    { label: 'Capital naturel critique', sub: 'climat, biodiversité,\nforêt primaire', color: 'orange' },
  ]),
  deuxVisions: chaines(
    'L’argent du cacao compense-t-il la forêt ?',
    'Question type de la carte : les deux visions répondent différemment.',
    ['Vision', 'Réponse', 'Pourquoi'],
    [
      ['Durabilité\nfaible', 'oui', 'si les revenus sont\nréinvestis'],
      ['Durabilité\nforte', 'non', 'forêt primaire :\ncapital critique'],
    ],
    ['slate', 'blue', 'green'],
  ),
  reglesDaly: pyramide('Les trois règles d’un environnement durable', 'Chaque type de ressource ou de rejet a sa limite.', {
    style: 'stack',
    layers: [
      { badge: '1', title: 'Ressources renouvelables', subtitle: 'ne pas prélever plus que ce qui se régénère', color: 'green' },
      { badge: '2', title: 'Pollutions', subtitle: 'ne pas rejeter plus que ce que les milieux absorbent', color: 'blue' },
      { badge: '3', title: 'Ressources non renouvelables', subtitle: 'les épuiser au rythme des substituts créés', color: 'orange' },
    ],
  }),
  prelevement: droiteNum('Prélèvement de poissons (en tonnes par an)', 'Exemple de la carte : 450 − 300 = 150 tonnes de trop ; le quota doit rester au plus égal à la régénération.', {
    min: 0,
    max: 500,
    pas: 100,
    intervalles: [
      { from: 0, to: 300, color: 'green', label: 'durable' },
      { from: 300, to: 500, color: 'orange', label: 'surexploitation' },
    ],
    points: [
      { x: 300, color: 'green', below: 'régénération' },
      { x: 450, color: 'orange', below: 'prélèvement' },
    ],
  }),
  nonRenouv: frise('Épuiser au rythme des substituts', 'Exemple de la carte : quand le gisement sera épuisé, le relais sera prêt.', [
    { date: 'Aujourd’hui', label: 'pétrole exploité,\nrevenus investis\ndans le solaire', color: 'slate' },
    { date: 'Ensuite', label: 'solaire et éolien\nen croissance', color: 'blue' },
    { date: 'Épuisement', label: 'les renouvelables\nprennent le relais', color: 'green' },
  ]),
  odd: pyramide('Les ODD en chiffres', 'Adoptés à New York en septembre 2015 : pauvreté, inégalités, climat, environnement, prospérité, paix et justice.', {
    style: 'stack',
    layers: [
      { badge: '17', title: 'objectifs interconnectés', color: 'blue' },
      { badge: '169', title: 'cibles à atteindre d’ici 2030', color: 'violet' },
      { badge: '193', title: 'États membres de l’ONU engagés', color: 'green' },
    ],
  }),
  oddNum: etoile(
    'Les ODD au cœur du numérique',
    'Quatre objectifs concernent directement l’économie numérique.',
    'Économie\nnumérique',
    [
      { label: 'ODD 9\ninfrastructures', color: 'blue' },
      { label: 'ODD 12\ndéchets électroniques', color: 'orange' },
      { label: 'ODD 13\nempreinte carbone', color: 'green' },
      { label: 'ODD 16\ndroit, régulation', color: 'violet' },
    ],
    'slate',
  ),
  double: chaines(
    'La double relation du numérique',
    'Le bilan net n’est jamais acquis : il dépend des choix techniques, économiques et juridiques.',
    ['Rôle', 'Exemples'],
    [
      ['Source de pressions', 'métaux, électricité des réseaux,\ndéchets électroniques'],
      ['Outil de protection', 'observation de la Terre,\ngestion de l’énergie, alertes'],
    ],
    ['orange', 'green'],
  ),
  metiers: chaines(
    'Deux métiers pour un numérique durable',
    'Tous deux transforment les contraintes environnementales en innovations.',
    ['Métier', 'Missions'],
    [
      ['Économiste du\nnumérique', 'chiffrer impacts et externalités,\nconcevoir taxes et REP'],
      ['Juriste des TIC', 'conformité environnementale,\ncontrats responsables'],
    ],
    ['slate', 'blue'],
  ),
};

const C1 = 'lmd_entd_l2_environnement_ch1';

// ==========================================================================
// CHAPITRE 1 : ENVIRONNEMENT, DÉVELOPPEMENT DURABLE ET NUMÉRIQUE
// (le chapitre 2 sera ajouté plus tard : on garde order 1, 3, 4)
// ==========================================================================
export const ENVIRONNEMENT_CH1: CurriculumChapter = {
  id: C1,
  subjectId: 'lmd_environnement_numerique',
  gradeLevel: 'lmd_entd_l2',
  order: 1,
  title: 'Chapitre 1 — Environnement, développement durable et numérique',
  summary:
    "Définir l’environnement et ses services, retracer l’histoire du développement durable jusqu’aux ODD, distinguer durabilité faible et forte, appliquer les règles de Daly, puis comprendre la double relation entre le numérique et l’environnement.",
  contentVersion: 2,
  source: 'ENTD L2 — Environnement, développement durable et numérique, chapitre 1',
  points: [
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C1}_p1`,
      order: 1,
      title: 'L’environnement, ses enveloppes et ses services',
      summary:
        "Définir l’environnement, distinguer ses trois milieux et les quatre enveloppes de la Terre, et connaître les trois services que l’environnement rend à l’économie.",
      conceptExplanation:
        "Le mot environnement vient de « environ » : ce qui entoure. L’environnement est l’ensemble des éléments naturels et humains qui nous entourent, et des interactions qui conditionnent la vie. On distingue trois milieux : le milieu physique (air, eau, sols, climat : une lagune, un fleuve), le milieu biologique (faune, flore, écosystèmes : une forêt protégée, une mangrove) et le milieu humain (villes, infrastructures, patrimoine).\n\n" +
        "La Terre se décrit aussi par quatre enveloppes. La lithosphère regroupe les sols et les roches : minéraux et support du vivant. L’hydrosphère rassemble les océans, lagunes, fleuves, nappes souterraines et glaces. L’atmosphère est l’enveloppe d’air qui filtre le rayonnement solaire et règle le climat. La biosphère est la zone où la vie existe, à l’interface des trois autres. Elle fonctionne grâce à l’énergie solaire et aux grands cycles de l’eau, du carbone et de l’azote.\n\n" +
        "L’économiste voit dans l’environnement trois services. Il est une source : il fournit des ressources (bois, eau, poissons, minerais, terres agricoles). Il est un puits : il absorbe les déchets (le CO₂ rejeté dans l’atmosphère, les eaux usées rejetées dans une lagune). Il est un support de vie : climat stable, pollinisation, paysages, santé. Ces services n’ont pas de prix de marché : personne ne paie pour l’air pur ou pour la capacité d’une lagune à absorber les rejets. C’est pourquoi ils sont surexploités.",
      keyRule:
        "L’environnement rend trois services à l’économie (source, puits, support de vie) ; comme ces services n’ont pas de prix de marché, ils sont surexploités.",
      workedExample: {
        title: 'Classer les services rendus par une mangrove',
        statement:
          "Une mangrove fournit du bois et des poissons aux villages voisins, filtre les eaux usées qui arrivent du littoral, et protège la côte contre l’érosion tout en abritant de nombreuses espèces. Classer ces apports dans les trois services de l’environnement.",
        methodSteps: [
          "Bois et poissons : ressources prélevées, donc service de source.",
          "Filtrage des eaux usées : absorption des rejets, donc service de puits.",
          "Protection de la côte et abri des espèces : conditions favorables à la vie, donc service de support de vie.",
          "Aucun de ces services n’a de prix de marché : la mangrove risque d’être détruite si l’on ne compte que la valeur du bois.",
        ],
        conclusion:
          "Un même écosystème rend souvent les trois services à la fois ; ignorer les services gratuits mène à le surexploiter.",
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Ce qui entoure',
          stepTitle: 'Définir l’environnement',
          paragraphText:
            "L’environnement est l’ensemble des éléments naturels et humains qui nous entourent, et des interactions qui conditionnent la vie.\n" +
            "• **Milieu physique** : air, eau, sols, climat.\n" +
            "• **Milieu biologique** : faune, flore, écosystèmes.\n" +
            "• **Milieu humain** : villes, infrastructures, patrimoine.",
          visualSchema: FIG.milieux,
          exercise: qcm(
            `${C1}_p1_q1`,
            "Un quartier historique, ses routes et ses bâtiments anciens appartiennent à quel milieu de l’environnement ?",
            ['Le milieu physique', 'Le milieu biologique', 'Le milieu humain', 'Aucun milieu'],
            2,
            "Villes, infrastructures et patrimoine forment le milieu humain ; l’air et l’eau relèvent du milieu physique, la faune et la flore du milieu biologique.",
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'propriete',
          stepBadge: 'Enveloppes',
          stepTheme: 'Quatre sphères',
          stepTitle: 'Connaître les quatre enveloppes de la Terre',
          paragraphText:
            "La Terre se décrit par quatre enveloppes.\n" +
            "• **Lithosphère** : sols et roches, minéraux, support du vivant.\n" +
            "• **Hydrosphère** : océans, lagunes, fleuves, nappes et glaces.\n" +
            "• **Atmosphère** : air, filtre du rayonnement solaire, climat.\n" +
            "• **Biosphère** : zone où la vie existe, à l’interface des trois autres.",
          visualSchema: FIG.enveloppes,
          exercise: trou(
            `${C1}_p1_q2`,
            "Les nappes souterraines, les fleuves et les océans font partie de l’___.",
            ['hydrosphère', 'atmosphère', 'lithosphère', 'biosphère'],
            0,
            "L’hydrosphère regroupe toutes les eaux de la Terre : océans, lagunes, fleuves, nappes et glaces.",
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'propriete',
          stepBadge: 'Biosphère',
          stepTheme: 'Énergie et cycles',
          stepTitle: 'Comprendre le fonctionnement de la biosphère',
          paragraphText:
            "La biosphère est la zone de la vie, au contact du sol, de l’eau et de l’air.\n" +
            "• **Moteur** : l’énergie solaire.\n" +
            "• **Grands cycles** : cycle de l’eau, cycle du carbone, cycle de l’azote.\n" +
            "• **Conséquence** : perturber un cycle (rejeter trop de carbone, par exemple) déséquilibre toute la biosphère.",
          visualSchema: FIG.biosphere,
          exercise: vraiFaux(
            `${C1}_p1_q3`,
            "Vrai ou faux : la biosphère fonctionne grâce à l’énergie solaire et aux grands cycles de l’eau, du carbone et de l’azote.",
            true,
            "La biosphère est alimentée par l’énergie du Soleil et repose sur les cycles de l’eau, du carbone et de l’azote.",
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'definition',
          stepBadge: 'Économie',
          stepTheme: 'Trois services',
          stepTitle: 'Connaître les trois services de l’environnement',
          paragraphText:
            "Pour l’économiste, l’environnement rend trois services.\n" +
            "• **Source** : il fournit des ressources (bois, eau, poissons, minerais, terres agricoles).\n" +
            "• **Puits** : il absorbe les déchets (CO₂ dans l’atmosphère, eaux usées dans une lagune).\n" +
            "• **Support de vie** : climat stable, pollinisation, paysages, santé.",
          visualSchema: FIG.services,
          exercise: qcm(
            `${C1}_p1_q4`,
            "Une usine rejette ses eaux de lavage dans une rivière qui les dilue et les transporte. Quel service de l’environnement l’usine utilise-t-elle ?",
            ['Le service de source', 'Le service de puits', 'Le service de support de vie', 'Aucun service'],
            1,
            "La rivière absorbe les rejets de l’usine : c’est le service de puits.",
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Gratuit, donc surexploité',
          stepTitle: 'Comprendre pourquoi ces services sont surexploités',
          paragraphText:
            "Les services de l’environnement n’ont pas de prix de marché.\n" +
            "• **Exemple** : personne ne paie pour la pollinisation des abeilles ni pour l’air qu’il respire.\n" +
            "• **Conséquence** : ce qui est gratuit est utilisé sans limite, donc surexploité.\n" +
            "• **Piège** : croire qu’un service gratuit n’a pas de valeur ; sa disparition coûte souvent très cher.",
          visualSchema: FIG.gratuit,
          exercise: trou(
            `${C1}_p1_q5`,
            "Les services rendus par l’environnement sont surexploités parce qu’ils n’ont pas de ___ de marché.",
            ['prix', 'couleur', 'nom', 'stock'],
            0,
            "Sans prix de marché, rien ne freine leur utilisation : les services de l’environnement sont surexploités.",
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'exemple',
          stepBadge: 'Application',
          stepTheme: 'Classer des exemples',
          stepTitle: 'Reconnaître les services dans des cas concrets',
          paragraphText:
            "On relie chaque apport au service qu’il représente.\n" +
            "• **Pêche en lagune** : source.\n" +
            "• **Forêt qui stocke le carbone rejeté par les véhicules** : puits.\n" +
            "• **Abeilles qui pollinisent les vergers** : support de vie.",
          visualSchema: FIG.casConcrets,
          exercise: qcm(
            `${C1}_p1_q6`,
            "Des insectes pollinisent gratuitement les champs de café d’une région. Quel service de l’environnement est rendu ?",
            ['Source', 'Puits', 'Support de vie', 'Recyclage'],
            2,
            "La pollinisation fait partie du support de vie : les conditions naturelles qui rendent la production possible.",
          ),
        },
        relierStep(
          7,
          'les enveloppes et les services',
          "Chaque notion décrit une partie de l’environnement ou de ses apports.\nAvant de continuer, vérifie que tu sais relier chaque notion à sa définition, de tête.",
          relier(
            `${C1}_p1_relier`,
            "Environnement : relie chaque notion à sa définition.",
            [
              ['Lithosphère', 'Sols et roches, support du vivant'],
              ['Atmosphère', 'Enveloppe d’air qui règle le climat'],
              ['Service de source', 'Fourniture de ressources naturelles'],
              ['Service de puits', 'Absorption des déchets et des rejets'],
            ],
            "La lithosphère et l’atmosphère sont deux enveloppes de la Terre ; la source fournit des ressources, le puits absorbe les rejets.",
          ),
        ),
      ],
    }),

    // ------------------------------------------------------------------------
    makePoint({
      id: `${C1}_p2`,
      order: 2,
      title: 'Le développement durable : définition, histoire et trois sphères',
      summary:
        "Connaître la définition du rapport Brundtland, les grandes étapes de 1948 à 2015 et les trois sphères du développement durable.",
      conceptExplanation:
        "En 1972, le rapport Meadows, commandé par le Club de Rome, pose une question qui dérange : une croissance infinie est-elle possible dans un monde fini ? En 1987, le rapport Brundtland, intitulé « Notre avenir à tous », donne la définition fondatrice : le développement durable est un développement qui satisfait les besoins des générations actuelles sans empêcher les générations futures de satisfaire les leurs. Deux idées en découlent : la priorité aux besoins des plus démunis, et le fait que l’environnement impose des limites à la croissance.\n\n" +
        "Grandes étapes. Les premières alertes : 1948, création de l’UIPN, première ONG internationale de protection de la nature (future UICN) ; 1951, premier rapport sur l’état de l’environnement dans le monde ; 1972, conférence de Stockholm, rapport Meadows, notion d’éco-développement et création du PNUE (Programme des Nations unies pour l’environnement) ; 1980, Stratégie mondiale de la conservation, première apparition de l’expression « développement durable » ; 1987, rapport Brundtland. De Rio aux ODD : 1992, Sommet de la Terre de Rio, avec la Déclaration de Rio, l’Agenda 21 et les conventions sur le climat et la biodiversité ; 2000, les 8 Objectifs du millénaire pour le développement (OMD), à atteindre en 2015 ; 2002, Johannesburg (Rio+10), plan de mise en œuvre ; 2012, Rio+20, « L’avenir que nous voulons », lancement des ODD ; 2015, Agenda 2030 avec 17 Objectifs de développement durable (ODD) adoptés à New York, et Accord de Paris sur le climat (COP21).\n\n" +
        "Le développement durable se représente par trois sphères : économique (créer de la richesse), sociale (équité sociale) et environnementale (préserver la nature). Leurs intersections deux à deux donnent : équitable (économique et social : partager la richesse), viable (économique et environnemental : produire sans épuiser), vivable (social et environnemental : un cadre de vie sain). Seule l’intersection des trois à la fois est durable.",
      keyRule:
        "Brundtland (1987) : répondre aux besoins d’aujourd’hui sans compromettre ceux des générations futures ; seul ce qui est à la fois économique, social et environnemental est durable.",
      workedExample: {
        title: 'Placer un projet dans les trois sphères',
        statement:
          "Une entreprise ouvre une usine de jus de fruits qui crée 200 emplois bien payés (social et économique), mais elle rejette ses déchets sans traitement dans la rivière voisine. Le projet est-il durable ? Que faudrait-il ajouter ?",
        methodSteps: [
          "Sphère économique : l’usine crée de la richesse.",
          "Sphère sociale : elle crée des emplois correctement payés ; le projet est donc équitable (économique et social).",
          "Sphère environnementale : les rejets non traités polluent la rivière ; le projet n’est ni viable ni vivable.",
          "Pour être durable, il faut ajouter le traitement des eaux usées et une gestion des déchets.",
        ],
        conclusion:
          "Le projet est seulement équitable ; il ne devient durable que s’il respecte aussi l’environnement, c’est-à-dire les trois sphères à la fois.",
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Brundtland',
          stepTheme: 'La définition fondatrice',
          stepTitle: 'Connaître la définition du développement durable',
          paragraphText:
            "Rapport Brundtland, « Notre avenir à tous », 1987 :\n" +
            "• **Définition** : un développement qui satisfait les besoins des générations actuelles sans empêcher les générations futures de satisfaire les leurs.\n" +
            "• **Idée 1** : priorité aux besoins des plus démunis.\n" +
            "• **Idée 2** : l’environnement impose des limites à la croissance.",
          visualSchema: FIG.brundtland,
          exercise: qcm(
            `${C1}_p2_q1`,
            "En quelle année le rapport Brundtland a-t-il donné la définition fondatrice du développement durable ?",
            ['1948', '1972', '1987', '2015'],
            2,
            "Le rapport Brundtland, « Notre avenir à tous », date de 1987.",
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'propriete',
          stepBadge: 'Alertes',
          stepTheme: '1948 – 1987',
          stepTitle: 'Retenir les premières alertes',
          paragraphText:
            "Les premières alertes, de 1948 à 1987.\n" +
            "• **1948** : UIPN, première ONG internationale de protection de la nature (future UICN).\n" +
            "• **1972** : conférence de Stockholm, rapport Meadows (« une croissance infinie est-elle possible dans un monde fini ? »), création du PNUE.\n" +
            "• **1980** : première apparition de l’expression « développement durable ».\n" +
            "• **1987** : rapport Brundtland.",
          visualSchema: FIG.alertes,
          exercise: trou(
            `${C1}_p2_q2`,
            "Le rapport de 1972 qui se demandait si une croissance infinie était possible dans un monde fini est le rapport ___.",
            ['Meadows', 'Brundtland', 'Daly', 'Solow'],
            0,
            "Le rapport Meadows, commandé par le Club de Rome en 1972, a lancé le débat sur les limites de la croissance.",
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'propriete',
          stepBadge: 'Rio aux ODD',
          stepTheme: '1992 – 2015',
          stepTitle: 'Retenir les étapes de Rio aux ODD',
          paragraphText:
            "De Rio aux ODD :\n" +
            "• **1992** : Sommet de la Terre de Rio, Agenda 21, conventions climat et biodiversité.\n" +
            "• **2000** : 8 Objectifs du millénaire (OMD), à atteindre en 2015.\n" +
            "• **2002** : Johannesburg (Rio+10).\n" +
            "• **2012** : Rio+20, lancement des ODD.\n" +
            "• **2015** : Agenda 2030, 17 ODD, 169 cibles, 193 États ; Accord de Paris (COP21).",
          visualSchema: FIG.rioOdd,
          exercise: qcm(
            `${C1}_p2_q3`,
            "Combien d’Objectifs de développement durable (ODD) ont été adoptés en 2015 dans l’Agenda 2030 ?",
            ['8', '12', '17', '169'],
            2,
            "L’Agenda 2030 compte 17 ODD et 169 cibles ; les 8 OMD de l’an 2000 les ont précédés.",
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'OMD ou ODD ?',
          stepTitle: 'Ne pas confondre OMD et ODD',
          paragraphText:
            "Deux programmes successifs de l’ONU.\n" +
            "• **OMD (2000)** : 8 objectifs du millénaire, surtout tournés vers la pauvreté et la santé, à atteindre en 2015.\n" +
            "• **ODD (2015)** : 17 objectifs pour 2030, qui concernent tous les pays et relient économie, société et environnement.\n" +
            "• **Piège** : croire que les ODD ne concernent que les pays pauvres ; ils sont universels.",
          visualSchema: FIG.omdOdd,
          exercise: vraiFaux(
            `${C1}_p2_q4`,
            "Vrai ou faux : les ODD de 2015 ne concernent que les pays en développement, comme les OMD de l’an 2000.",
            false,
            "Les ODD sont universels : ils engagent les 193 États membres de l’ONU, et relient les dimensions économique, sociale et environnementale.",
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'definition',
          stepBadge: 'Trois sphères',
          stepTheme: 'Équitable, viable, vivable',
          stepTitle: 'Connaître les trois sphères du développement durable',
          paragraphText:
            "Trois sphères : économique (créer de la richesse), sociale (équité), environnementale (préserver la nature).\n" +
            "• **Équitable** : économique et social, partager la richesse.\n" +
            "• **Viable** : économique et environnemental, produire sans épuiser.\n" +
            "• **Vivable** : social et environnemental, un cadre de vie sain.\n" +
            "• **Durable** : les trois à la fois, seule l’intersection centrale.",
          visualSchema: FIG.spheres,
          exercise: trou(
            `${C1}_p2_q5`,
            "Un projet à la fois économique et environnemental, qui produit sans épuiser les ressources, est dit ___.",
            ['viable', 'vivable', 'équitable', 'durable'],
            0,
            "Économique et environnemental donnent le viable ; social et environnemental le vivable ; économique et social l’équitable.",
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'exemple',
          stepBadge: 'Application',
          stepTheme: 'Juger un projet',
          stepTitle: 'Situer un projet dans les sphères',
          paragraphText:
            "On vérifie chaque sphère l’une après l’autre.\n" +
            "• **Une ferme solaire rentable qui exproprie des familles sans compensation** : économique et environnementale, donc viable, mais pas équitable.\n" +
            "• **Un parc public gratuit et arboré** : social et environnemental, donc vivable.\n" +
            "• **Durable** seulement si les trois sphères sont respectées ensemble.",
          visualSchema: FIG.situer,
          exercise: qcm(
            `${C1}_p2_q6`,
            "Une coopérative agricole est rentable, paie équitablement ses membres et cultive sans pesticides en préservant les sols. Comment qualifier ce projet ?",
            ['Seulement viable', 'Seulement vivable', 'Seulement équitable', 'Durable'],
            3,
            "Les trois sphères sont respectées (économique, sociale, environnementale) : le projet se situe à l’intersection centrale, il est durable.",
          ),
        },
        relierStep(
          7,
          'les étapes du développement durable',
          "Chaque date correspond à une étape majeure.\nAvant de continuer, vérifie que tu sais relier chaque date à son événement, de tête.",
          relier(
            `${C1}_p2_relier`,
            "Développement durable : relie chaque date à son événement.",
            [
              ['1972', 'Stockholm, rapport Meadows, création du PNUE'],
              ['1987', 'Rapport Brundtland, définition fondatrice'],
              ['1992', 'Sommet de la Terre de Rio, Agenda 21'],
              ['2015', 'Agenda 2030 : 17 ODD et Accord de Paris'],
            ],
            "1972 lance l’alerte, 1987 donne la définition, 1992 fixe l’Agenda 21 et 2015 adopte les 17 ODD et l’Accord de Paris.",
          ),
        ),
      ],
    }),

    // ------------------------------------------------------------------------
    makePoint({
      id: `${C1}_p3`,
      order: 3,
      title: 'Durabilité faible, durabilité forte et règles de Daly',
      summary:
        "Opposer la durabilité faible (Solow, Hartwick) et la durabilité forte (Daly), puis appliquer les trois règles de Daly d’un environnement durable.",
      conceptExplanation:
        "Peut-on compenser la perte d’une forêt par l’argent qu’a rapporté le cacao planté à sa place ? Deux visions s’opposent.\n\n" +
        "La durabilité faible, défendue par les économistes Robert Solow et John Hartwick, considère que le capital naturel peut être remplacé par du capital produit (machines, bâtiments, savoir). Sa règle : le stock total de capital ne doit pas diminuer. On peut donc épuiser une ressource si l’on réinvestit les revenus qu’elle rapporte (par exemple, la rente pétrolière finance des écoles).\n\n" +
        "La durabilité forte, défendue par Herman Daly, considère qu’une partie du capital naturel est irremplaçable : c’est le capital naturel critique (climat, biodiversité, forêt primaire). Sa règle : préserver ce capital en tant que tel. La rente pétrolière peut financer des écoles, mais aucune usine ne remplace une forêt primaire.\n\n" +
        "Daly a formulé trois règles d’un environnement durable. Ressources renouvelables : ne pas prélever plus que ce qui se régénère (bois, poissons). Pollutions : ne pas rejeter plus que ce que les milieux peuvent absorber. Ressources non renouvelables : les épuiser au rythme où l’on crée des substituts renouvelables. Un environnement durable continue de rendre ses trois services (source, puits, support de vie) à long terme.",
      keyRule:
        "Durabilité faible : le capital naturel est remplaçable si le capital total ne baisse pas ; durabilité forte : un capital naturel critique doit être préservé. Daly : régénération, absorption, substitution.",
      workedExample: {
        title: 'Appliquer les règles de Daly à une pêcherie',
        statement:
          "Un lac produit naturellement 300 tonnes de poissons nouveaux par an. Les pêcheurs en prélèvent 450 tonnes. Une usine voisine rejette chaque année plus de déchets que le lac ne peut en dégrader. La région exploite aussi un gisement de gaz sans investir dans l’énergie solaire. Quelles règles de Daly sont enfreintes ?",
        methodSteps: [
          "Règle des renouvelables : on prélève 450 tonnes pour 300 régénérées, soit 150 tonnes de trop chaque année ; règle enfreinte.",
          "Règle des pollutions : l’usine rejette plus que ce que le lac absorbe ; règle enfreinte.",
          "Règle des non renouvelables : le gaz s’épuise sans que l’on crée de substitut renouvelable ; règle enfreinte.",
          "Mesures : quotas de pêche à 300 tonnes au plus, traitement des rejets, investissement des revenus du gaz dans le solaire.",
        ],
        conclusion:
          "Les trois règles sont enfreintes : le lac perdra ses services de source et de puits si rien ne change.",
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Faible',
          stepTheme: 'Solow et Hartwick',
          stepTitle: 'Comprendre la durabilité faible',
          paragraphText:
            "La durabilité faible est défendue par Robert Solow et John Hartwick.\n" +
            "• **Idée** : le capital naturel peut être remplacé par du capital produit (machines, bâtiments, savoir).\n" +
            "• **Règle** : le stock total de capital ne doit pas diminuer.\n" +
            "• **Exemple** : épuiser un gisement est acceptable si ses revenus sont réinvestis (écoles, routes).",
          visualSchema: FIG.faible,
          exercise: qcm(
            `${C1}_p3_q1`,
            "Selon la durabilité faible, quelle condition rend acceptable l’épuisement d’une mine ?",
            [
              "Qu’on n’y touche jamais",
              "Que les revenus de la mine soient réinvestis pour que le stock total de capital ne diminue pas",
              "Que la mine soit située loin des villes",
              "Que l’on paie une amende symbolique",
            ],
            1,
            "La durabilité faible admet la substitution : on peut consommer du capital naturel si on le remplace par autant de capital produit.",
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'definition',
          stepBadge: 'Forte',
          stepTheme: 'Herman Daly',
          stepTitle: 'Comprendre la durabilité forte',
          paragraphText:
            "La durabilité forte est défendue par Herman Daly.\n" +
            "• **Idée** : une partie du capital naturel est irremplaçable, le capital naturel critique (climat, biodiversité, forêt primaire).\n" +
            "• **Règle** : préserver ce capital critique en tant que tel.\n" +
            "• **Exemple** : la rente pétrolière peut financer des écoles, mais aucune usine ne remplace une forêt primaire.",
          visualSchema: FIG.forte,
          exercise: trou(
            `${C1}_p3_q2`,
            "L’économiste associé à la durabilité forte et à l’idée d’un capital naturel irremplaçable est Herman ___.",
            ['Daly', 'Solow', 'Hartwick', 'Meadows'],
            0,
            "Herman Daly défend la durabilité forte ; Solow et Hartwick défendent la durabilité faible.",
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'L’argent compense-t-il tout ?',
          stepTitle: 'Distinguer les deux visions sur un cas',
          paragraphText:
            "Question type : l’argent du cacao planté après une déforestation compense-t-il la perte de la forêt ?\n" +
            "• **Durabilité faible** : oui, si les revenus sont réinvestis et que le capital total ne baisse pas.\n" +
            "• **Durabilité forte** : non, une forêt primaire fait partie du capital critique (biodiversité, climat) qu’aucun capital produit ne remplace.",
          visualSchema: FIG.deuxVisions,
          exercise: vraiFaux(
            `${C1}_p3_q3`,
            "Vrai ou faux : selon la durabilité forte, les revenus tirés d’une plantation peuvent toujours compenser la destruction d’une forêt primaire.",
            false,
            "La durabilité forte considère la forêt primaire comme un capital naturel critique, irremplaçable par des revenus ou des machines.",
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'propriete',
          stepBadge: 'Règles de Daly',
          stepTheme: 'Trois règles',
          stepTitle: 'Connaître les trois règles de Daly',
          paragraphText:
            "Trois règles d’un environnement durable selon Daly.\n" +
            "• **Renouvelables** : ne pas prélever plus que ce qui se régénère (bois, poissons).\n" +
            "• **Pollutions** : ne pas rejeter plus que ce que les milieux absorbent.\n" +
            "• **Non renouvelables** : les épuiser au rythme où l’on crée des substituts renouvelables.",
          visualSchema: FIG.reglesDaly,
          exercise: qcm(
            `${C1}_p3_q4`,
            "Une forêt produit chaque année 2 000 mètres cubes de bois nouveau, et l’on en coupe 2 600. Quelle règle de Daly est enfreinte ?",
            [
              "La règle des pollutions",
              "La règle des ressources renouvelables",
              "La règle des ressources non renouvelables",
              "Aucune règle",
            ],
            1,
            "On prélève 2 600 mètres cubes pour 2 000 régénérés, soit 600 de trop : la règle des renouvelables est enfreinte.",
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'methode',
          stepBadge: 'Calcul',
          stepTheme: 'Prélèvement maximal',
          stepTitle: 'Calculer un prélèvement durable',
          paragraphText:
            "Pour une ressource renouvelable, le prélèvement durable est au plus égal à la régénération.\n" +
            "• **Méthode** : comparer le prélèvement à la régénération annuelle.\n" +
            "• **Exemple** : un stock de poissons se renouvelle de 300 tonnes par an ; on prélève 450 tonnes, soit 150 tonnes de trop.\n" +
            "• **Correction** : fixer un quota égal au plus à la régénération.",
          visualSchema: FIG.prelevement,
          exercise: qcm(
            `${C1}_p3_q5`,
            "Une nappe d’eau souterraine se recharge de 80 000 mètres cubes par an. On en pompe 110 000. De combien faut-il réduire le pompage pour respecter la règle des renouvelables ?",
            ['10 000 mètres cubes', '30 000 mètres cubes', '80 000 mètres cubes', '190 000 mètres cubes'],
            1,
            "On pompe 110 000 pour 80 000 rechargés : 110 000 − 80 000 = 30 000 mètres cubes à réduire au moins.",
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'exemple',
          stepBadge: 'Application',
          stepTheme: 'Non renouvelables',
          stepTitle: 'Appliquer la règle des ressources non renouvelables',
          paragraphText:
            "Une ressource non renouvelable finit toujours par s’épuiser.\n" +
            "• **Règle** : l’épuiser au rythme où l’on crée des substituts renouvelables.\n" +
            "• **Exemple** : un pays qui exploite du pétrole investit une partie de ses revenus dans le solaire et l’éolien.\n" +
            "• **Résultat** : quand le gisement sera épuisé, le substitut sera prêt.",
          visualSchema: FIG.nonRenouv,
          exercise: trou(
            `${C1}_p3_q6`,
            "Selon Daly, on épuise une ressource non renouvelable au rythme où l’on crée des ___ renouvelables.",
            ['substituts', 'déchets', 'impôts', 'brevets'],
            0,
            "La troisième règle de Daly impose de préparer des substituts renouvelables au fur et à mesure de l’épuisement.",
          ),
        },
        relierStep(
          7,
          'les visions de la durabilité',
          "Chaque notion décrit une façon de juger la durabilité.\nAvant de continuer, vérifie que tu sais relier chaque notion à sa définition, de tête.",
          relier(
            `${C1}_p3_relier`,
            "Durabilité : relie chaque notion à sa définition.",
            [
              ['Durabilité faible', 'Capital naturel remplaçable par du capital produit'],
              ['Durabilité forte', 'Capital naturel critique à préserver'],
              ['Règle des renouvelables', 'Ne pas prélever plus que la régénération'],
              ['Règle des pollutions', 'Ne pas rejeter plus que l’absorption'],
            ],
            "La durabilité faible admet la substitution, la forte la refuse pour le capital critique ; les règles de Daly encadrent prélèvements et rejets.",
          ),
        ),
      ],
    }),

    // ------------------------------------------------------------------------
    makePoint({
      id: `${C1}_p4`,
      order: 4,
      title: 'Les ODD du numérique, les acteurs et la double relation',
      summary:
        "Connaître les ODD au cœur de la filière (9, 12, 13, 16), le rôle des acteurs du développement durable, la double relation entre numérique et environnement, et le rôle de l’économiste et du juriste du numérique.",
      conceptExplanation:
        "Les 17 ODD, adoptés à New York en septembre 2015 par les 193 États membres de l’ONU, comptent 169 cibles à atteindre d’ici 2030. Quatre ODD sont au cœur d’une filière d’économie numérique : l’ODD 9 (industrie, innovation et infrastructure : les infrastructures numériques), l’ODD 12 (consommation et production responsables : les déchets électroniques), l’ODD 13 (lutte contre les changements climatiques : l’empreinte carbone) et l’ODD 16 (paix, justice et institutions efficaces : le droit et la régulation).\n\n" +
        "Chaque acteur a un rôle. Les organisations internationales (ONU, PNUE, Banque mondiale) négocient, financent et suivent. L’État fixe les règles et contrôle, par ses ministères et ses agences de l’environnement. Les collectivités gèrent les déchets, le transport et l’urbanisme. Les entreprises produisent autrement, grâce à la RSE (responsabilité sociétale des entreprises). La société civile (ONG, associations, médias) alerte et sensibilise. La recherche (universités, grandes écoles) produit le savoir. Les citoyens consomment, votent, trient et choisissent leurs usages numériques.\n\n" +
        "Le numérique entretient une double relation avec l’environnement. Il est une source de pressions : extraction de métaux et fabrication des équipements, électricité des réseaux et des centres de données, déchets électroniques. Il est aussi un outil de protection : observation de la Terre par satellite, traçabilité des produits, gestion intelligente de l’énergie, alertes climatiques, données ouvertes. Le bilan net n’est jamais acquis : il dépend des choix techniques, économiques et juridiques.\n\n" +
        "L’économiste du numérique chiffre les impacts et les externalités, compare coûts et bénéfices, et conçoit des outils comme les taxes, la responsabilité élargie du producteur (REP) ou des tarifs incitatifs. Le juriste des TIC assure la conformité environnementale, rédige des contrats responsables et accompagne les autorités de régulation. Tous deux doivent refuser l’écoblanchiment (présenter comme écologique ce qui ne l’est pas) et transformer les contraintes en innovations.",
      keyRule:
        "Le numérique est à la fois une source de pressions sur l’environnement et un outil pour le protéger : son bilan net dépend des choix techniques, économiques et juridiques, jamais acquis d’avance.",
      workedExample: {
        title: 'Analyser la double relation d’un projet numérique',
        statement:
          "Une région équipe ses agriculteurs de capteurs connectés qui mesurent l’humidité des sols et déclenchent l’arrosage seulement quand il le faut. Le projet consomme de l’électricité pour un serveur et suppose de fabriquer 5 000 capteurs. Analyser la double relation et proposer des conditions pour un bilan net positif.",
        methodSteps: [
          "Outil de protection : moins d’eau gaspillée, meilleure gestion de la ressource (lien avec les ODD 12 et 13).",
          "Source de pressions : métaux et fabrication des 5 000 capteurs, électricité du serveur, futurs déchets électroniques.",
          "Conditions : capteurs robustes et réparables, serveur alimenté par une énergie peu carbonée, collecte des capteurs en fin de vie.",
          "Mesurer l’eau économisée et l’empreinte du dispositif pour calculer le bilan net, au lieu de le supposer.",
        ],
        conclusion:
          "Le projet n’est vert que si les gains (eau, énergie) dépassent l’empreinte de sa fabrication, de son usage et de sa fin de vie.",
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'ODD',
          stepTheme: '17 objectifs',
          stepTitle: 'Situer les ODD',
          paragraphText:
            "Les ODD, adoptés à New York en septembre 2015 :\n" +
            "• **17 objectifs** interconnectés.\n" +
            "• **169 cibles** à atteindre d’ici 2030.\n" +
            "• **193 États** membres de l’ONU engagés.\n" +
            "• **Défis traités** : pauvreté, inégalités, climat, dégradation de l’environnement, prospérité, paix et justice.",
          visualSchema: FIG.odd,
          exercise: qcm(
            `${C1}_p4_q1`,
            "Les OMD de l’an 2000 comptaient 8 objectifs ; les ODD de 2015 en comptent 17. Combien d’objectifs de plus les ODD comptent-ils ?",
            ['7', '9', '11', '25'],
            1,
            "17 − 8 = 9 objectifs de plus : les ODD élargissent les OMD à l’environnement, aux inégalités, à la paix et à la justice.",
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'propriete',
          stepBadge: 'Filière',
          stepTheme: 'ODD 9, 12, 13, 16',
          stepTitle: 'Connaître les ODD au cœur du numérique',
          paragraphText:
            "Quatre ODD concernent directement l’économie numérique.\n" +
            "• **ODD 9** : industrie, innovation et infrastructure (infrastructures numériques).\n" +
            "• **ODD 12** : consommation et production responsables (déchets électroniques).\n" +
            "• **ODD 13** : lutte contre les changements climatiques (empreinte carbone).\n" +
            "• **ODD 16** : paix, justice et institutions efficaces (droit et régulation).",
          visualSchema: FIG.oddNum,
          exercise: trou(
            `${C1}_p4_q2`,
            "La réduction des déchets électroniques se rattache surtout à l’ODD ___, consommation et production responsables.",
            ['12', '9', '13', '16'],
            0,
            "L’ODD 12 porte sur la consommation et la production responsables ; l’ODD 13 sur le climat, l’ODD 9 sur les infrastructures, l’ODD 16 sur les institutions.",
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'propriete',
          stepBadge: 'Acteurs',
          stepTheme: 'Qui fait quoi ?',
          stepTitle: 'Identifier les acteurs du développement durable',
          paragraphText:
            "Chaque acteur a un rôle.\n" +
            "• **Organisations internationales** (ONU, PNUE, Banque mondiale) : négocier, financer, suivre.\n" +
            "• **État** : fixer les règles, contrôler.\n" +
            "• **Collectivités** : déchets, transport, urbanisme.\n" +
            "• **Entreprises** : produire autrement (RSE).\n" +
            "• **Société civile** : alerter, sensibiliser.\n" +
            "• **Recherche** : produire le savoir.\n" +
            "• **Citoyens** : consommer, voter, trier.",
          exercise: qcm(
            `${C1}_p4_q3`,
            "Une association publie une enquête sur la pollution d’une rivière et organise une campagne d’information. Quel rôle joue-t-elle ?",
            [
              "Fixer les règles et contrôler, comme l’État",
              "Alerter et sensibiliser, comme la société civile",
              "Négocier et financer, comme les organisations internationales",
              "Gérer l’urbanisme, comme les collectivités",
            ],
            1,
            "ONG, associations et médias forment la société civile, dont le rôle est d’alerter et de sensibiliser.",
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'definition',
          stepBadge: 'Double relation',
          stepTheme: 'Pressions et protection',
          stepTitle: 'Comprendre la double relation numérique et environnement',
          paragraphText:
            "Le numérique joue deux rôles opposés.\n" +
            "• **Source de pressions** : extraction de métaux et fabrication, électricité des réseaux et des centres de données, déchets électroniques.\n" +
            "• **Outil de protection** : observation de la Terre, traçabilité, gestion de l’énergie, alertes climatiques, données ouvertes.\n" +
            "• **Bilan net** : jamais acquis, il dépend des choix techniques, économiques et juridiques.",
          visualSchema: FIG.double,
          exercise: vraiFaux(
            `${C1}_p4_q4`,
            "Vrai ou faux : un projet numérique destiné à protéger l’environnement a forcément un bilan environnemental positif.",
            false,
            "Le bilan net n’est jamais acquis : il faut comparer les gains obtenus à l’empreinte de la fabrication, de l’usage et de la fin de vie des équipements.",
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'exemple',
          stepBadge: 'Application',
          stepTheme: 'Classer des exemples',
          stepTitle: 'Reconnaître pressions et protection',
          paragraphText:
            "On classe chaque usage selon son effet.\n" +
            "• **Satellite qui détecte la déforestation** : outil de protection.\n" +
            "• **Renouvellement d’un téléphone chaque année** : source de pressions (métaux, fabrication, déchets).\n" +
            "• **Compteur électrique intelligent** : outil de protection, si son propre impact reste faible.",
          exercise: qcm(
            `${C1}_p4_q5`,
            "Lequel de ces exemples illustre le numérique comme outil de protection de l’environnement ?",
            [
              "Un centre de données alimenté au charbon",
              "Un système d’alerte qui prévient les populations d’une inondation",
              "L’abandon de vieux ordinateurs dans une décharge",
              "L’extraction de cobalt pour les batteries",
            ],
            1,
            "Les alertes climatiques sont un outil de protection ; les trois autres exemples sont des sources de pressions.",
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'propriete',
          stepBadge: 'Métiers',
          stepTheme: 'Économiste et juriste',
          stepTitle: 'Comprendre le rôle de l’économiste et du juriste du numérique',
          paragraphText:
            "Deux métiers au service d’un numérique durable.\n" +
            "• **Économiste du numérique** : chiffrer impacts et externalités, comparer coûts et bénéfices, concevoir taxes, REP et tarifs incitatifs.\n" +
            "• **Juriste des TIC** : assurer la conformité environnementale, rédiger des contrats responsables, accompagner les régulateurs.\n" +
            "• **Tous deux** : refuser l’écoblanchiment et transformer les contraintes en innovations.",
          visualSchema: FIG.metiers,
          exercise: trou(
            `${C1}_p4_q6`,
            "Présenter comme écologique un produit ou une entreprise qui ne l’est pas s’appelle l’___.",
            ['écoblanchiment', 'écoconception', 'économie circulaire', 'éco-développement'],
            0,
            "L’écoblanchiment (ou greenwashing) consiste à afficher un engagement écologique trompeur ; l’économiste et le juriste doivent le refuser.",
          ),
        },
        relierStep(
          7,
          'les ODD du numérique',
          "Chaque ODD se relie à un enjeu précis du numérique.\nAvant de continuer, vérifie que tu sais relier chaque ODD à son thème, de tête.",
          relier(
            `${C1}_p4_relier`,
            "ODD et numérique : relie chaque ODD à son thème.",
            [
              ['ODD 9', 'Industrie, innovation et infrastructure'],
              ['ODD 12', 'Consommation et production responsables'],
              ['ODD 13', 'Lutte contre les changements climatiques'],
              ['ODD 16', 'Paix, justice et institutions efficaces'],
            ],
            "ODD 9 : infrastructures numériques ; ODD 12 : déchets électroniques ; ODD 13 : empreinte carbone ; ODD 16 : droit et régulation.",
          ),
        ),
      ],
    }),
  ],
};
