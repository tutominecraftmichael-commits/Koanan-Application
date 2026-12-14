import type { CurriculumChapter } from '../../../../lib/curriculum/types';
import { makePoint, qcm, relier, relierStep, trou, vraiFaux } from './_helpers';
import { chaines, cycle, echanges, entonnoir, etoile, frise, plan, processus, pyramide } from './_figures';

// Schémas dessinés par le code : contenu de la carte, jamais les données de la question.
type Pt = [number, number];
const rect = (x1: number, y1: number, x2: number, y2: number): Pt[] => [[x1, y1], [x2, y1], [x2, y2], [x1, y2]];
const FIG = {
  flux: entonnoir(
    'Le flux mondial des déchets électroniques',
    'Rapport mondial de l’UNITAR et de l’UIT (2024) : l’essentiel du flux échappe à une filière documentée.',
    [{ label: 'environ 62 millions de tonnes' }, { label: 'environ 1/5 documenté' }],
    [{ apres: 0, text: 'produites dans\nle monde en 2022' }],
  ),
  part: plan('Ce qui échappe au recyclage documenté', 'Exemple de la carte : 40 000 tonnes produites donnent 8 000 tonnes documentées et 32 000 tonnes non documentées.', {
    xMin: 0,
    xMax: 20,
    yMin: 0,
    yMax: 6,
    pas: 0,
    axes: false,
    hauteur: 150,
    zones: [
      { pts: rect(1, 2, 4.6, 4.4), color: 'green' },
      { pts: rect(4.6, 2, 19, 4.4), color: 'orange' },
    ],
    textes: [
      { at: [2.8, 3.2], text: '20 %', color: 'green', bold: true, size: 12 },
      { at: [11.8, 3.2], text: '80 % : non documenté', color: 'orange', bold: true, size: 12 },
      { at: [2.8, 5.1], text: 'documenté', color: 'green', size: 10 },
      { at: [2.8, 1.2], text: '8 000 t', color: 'green', size: 10 },
      { at: [11.8, 1.2], text: '32 000 t', color: 'orange', size: 10 },
    ],
  }),
  substances: pyramide('Un flux dangereux et précieux', 'L’enjeu : récupérer la valeur sans exposer les travailleurs ni polluer les milieux.', {
    style: 'stack',
    layers: [
      { badge: '1', title: 'Substances dangereuses', subtitle: 'plomb, mercure, cadmium, retardateurs de flamme bromés', color: 'orange' },
      { badge: '2', title: 'Métaux précieux', subtitle: 'or, argent, cuivre, palladium', color: 'green' },
    ],
  }),
  mineUrbaine: chaines(
    'La mine urbaine',
    'Une ressource pour l’économie locale, sans ouvrir de nouvelles mines.',
    ['Source', 'Métaux'],
    [
      ['minerai extrait\nd’une mine', 'parfois moins\nconcentrés'],
      ['téléphones\nrecyclés', 'parfois plus d’or\npar tonne'],
    ],
    ['slate', 'orange'],
  ),
  informel: processus('La filière informelle', 'Les fumées toxiques menacent la santé des travailleurs et des riverains.', {
    direction: 'vertical',
    steps: [
      { label: 'Équipements d’occasion importés', sublabel: 'parfois proches de la fin de vie', kind: 'start', color: 'slate' },
      { label: 'Démantèlement manuel', sublabel: 'brûlage des câbles à l’air libre', kind: 'process', color: 'orange' },
      { label: 'Fumées toxiques, sols et eaux pollués', kind: 'end', color: 'orange' },
    ],
  }),
  integrer: chaines(
    'Chasser ou intégrer les réparateurs ?',
    'L’informel crée des revenus et des compétences de réparation.',
    ['Réponse', 'Effet'],
    [
      ['interdire, chasser', 'revenu perdu, activité\npoursuivie ailleurs'],
      ['filière formelle', 'formation, protection,\ncollecte, prix juste'],
    ],
    ['slate', 'green'],
  ),
  lineaire: frise('L’économie linéaire', 'On consomme sans cesse de nouvelles ressources et les déchets augmentent.', [
    { date: 'Ressources', label: 'extraction\nde minerais', color: 'slate' },
    { date: 'Production', label: 'fabrication', color: 'blue' },
    { date: 'Consommation', label: 'achat,\nutilisation', color: 'violet' },
    { date: 'Déchet', label: 'ordinateur\nusagé', color: 'orange' },
  ]),
  circulaire: cycle('L’économie circulaire', 'Préserver la valeur le plus longtemps possible ; le recyclage n’intervient qu’en dernier.', {
    centerLabel: 'Boucle',
    centerSublabel: 'ordinateur',
    nodes: [
      { title: 'Utilisation', color: 'blue' },
      { title: 'Collecte, diagnostic', color: 'slate' },
      { title: 'Réparation, reconditionnement', color: 'violet' },
      { title: 'Nouvel utilisateur', color: 'green' },
    ],
  }),
  hierarchie: pyramide('La hiérarchie des modes de traitement', 'Du meilleur au pire : l’élimination n’est qu’un dernier recours.', {
    style: 'stack',
    layers: [
      { badge: '1', title: 'Prévention', subtitle: 'ne pas produire le déchet', color: 'green' },
      { badge: '2', title: 'Réemploi', subtitle: 'réparation, don, revente', color: 'green' },
      { badge: '3', title: 'Remise à neuf', subtitle: 'reconditionnement', color: 'blue' },
      { badge: '4', title: 'Recyclage', subtitle: 'récupération des matières', color: 'blue' },
      { badge: '5', title: 'Valorisation énergétique', color: 'orange' },
      { badge: '6', title: 'Élimination', subtitle: 'en dernier recours', color: 'slate' },
    ],
  }),
  rep: echanges('La responsabilité élargie du producteur', 'Principe pollueur-payeur : elle finance la collecte et incite à l’écoconception.', [
    { gauche: 'Fabricant ou\nimportateur', droite: 'Collecte et\ntraitement', aller: 'prend en charge', couleurs: ['blue', 'green'] },
  ]),
  incitatif: chaines(
    'L’effet incitatif de la REP',
    'Le producteur qui paie la fin de vie conçoit autrement.',
    ['Avant', 'Avec la REP'],
    [
      ['produit collé', 'vis plutôt que colle'],
      ['impossible\nà démonter', 'matériaux faciles\nà séparer'],
      ['fin de vie\ncoûteuse', 'pièces détachées\ndisponibles'],
    ],
    ['slate', 'green'],
  ),
  responsable: etoile(
    'Les dimensions du numérique responsable',
    'Réduire les impacts négatifs tout en maximisant les bénéfices.',
    'Numérique\nresponsable',
    [
      { label: 'Environnementale\ncarbone, ressources,\ndéchets', color: 'green' },
      { label: 'Sociale\ntravail, accessibilité,\ninclusion', color: 'violet' },
      { label: 'Économique\ncoûts, durée de vie,\nréparation', color: 'blue' },
    ],
    'slate',
  ),
  greenIt: etoile(
    'Le Green IT',
    'Réduire l’empreinte du numérique lui-même.',
    'Green IT',
    [
      { label: 'Écoconception\ndes services', color: 'blue' },
      { label: 'Achats\nresponsables', color: 'violet' },
      { label: 'Durée de vie\nallongée', color: 'green' },
    ],
    'green',
  ),
  itForGreen: etoile(
    'L’IT for Green',
    'Utiliser le numérique pour réduire d’autres impacts.',
    'IT for Green',
    [
      { label: 'Réseaux électriques\nintelligents', color: 'blue' },
      { label: 'Traçabilité des\nmatières premières', color: 'orange' },
      { label: 'Télétravail,\nvisioconférence', color: 'violet' },
    ],
    'green',
  ),
  deuxApproches: chaines(
    'Green IT ou IT for Green ?',
    'Les deux se complètent : un outil IT for Green doit lui-même être conçu selon le Green IT.',
    ['Approche', 'Ce que l’on verdit'],
    [
      ['Green IT', 'le numérique lui-même :\nappareils, serveurs, logiciels'],
      ['IT for Green', 'autre chose, grâce au numérique :\nénergie, transport, agriculture'],
    ],
    ['slate', 'green'],
  ),
  sobriete: processus('Le besoin avant l’efficacité', 'Un gain d’efficacité peut être annulé par l’effet rebond : on interroge d’abord l’usage.', {
    direction: 'vertical',
    steps: [
      { label: 'Un nouvel usage numérique', kind: 'start', color: 'slate' },
      { label: 'En ai-je vraiment besoin ?', kind: 'decision', color: 'violet', branchLabel: 'Non', branchTarget: 'y renoncer' },
      { label: 'Le rendre plus efficace', kind: 'end', color: 'green' },
    ],
  }),
  gestes: pyramide('Tous les gestes ne se valent pas', 'La fabrication domine l’empreinte : garder ses appareils plus longtemps passe en premier.', {
    style: 'stack',
    layers: [
      { badge: '1', title: 'Le plus efficace', subtitle: 'allonger la durée de vie des équipements', color: 'green' },
      { badge: '2', title: 'Ensuite', subtitle: 'réparer, acheter reconditionné, limiter le nombre d’appareils', color: 'blue' },
      { badge: '3', title: 'Utiles aussi', subtitle: 'qualité vidéo adaptée, tri des données, pas d’envois en double', color: 'slate' },
    ],
  }),
};

const C4 = 'lmd_entd_l2_environnement_ch4';

// ==========================================================================
// CHAPITRE 4 : DÉCHETS ÉLECTRONIQUES ET NUMÉRIQUE RESPONSABLE
// ==========================================================================
export const ENVIRONNEMENT_CH4: CurriculumChapter = {
  id: C4,
  subjectId: 'lmd_environnement_numerique',
  gradeLevel: 'lmd_entd_l2',
  order: 4,
  title: 'Chapitre 4 — Déchets électroniques et numérique responsable',
  summary:
    "Comprendre la filière des déchets d’équipements électriques et électroniques (DEEE), la situation ouest-africaine, l’économie circulaire et la hiérarchie des modes de traitement, la responsabilité élargie du producteur, puis définir le numérique responsable (Green IT, IT for Green, sobriété).",
  contentVersion: 2,
  source: 'ENTD L2 — Environnement, développement durable et numérique, chapitre 4',
  points: [
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C4}_p1`,
      order: 1,
      title: 'Les DEEE : un flux dangereux et précieux',
      summary:
        "Connaître les volumes de déchets électroniques, leur double nature (dangereux et précieux), la notion de mine urbaine et la situation en Afrique de l’Ouest.",
      conceptExplanation:
        "Les DEEE (déchets d’équipements électriques et électroniques) sont un flux en forte croissance. Selon le rapport mondial sur les déchets électroniques de l’UNITAR et de l’UIT (2024), le monde en a produit environ 62 millions de tonnes (Mt) en 2022, et seulement un cinquième environ a été collecté et recyclé de manière documentée.\n\n" +
        "Ces déchets sont à la fois dangereux et précieux. Dangereux, car ils contiennent du plomb, du mercure, du cadmium et des retardateurs de flamme bromés, toxiques pour la santé et les milieux. Précieux, car ils contiennent de l’or, de l’argent, du cuivre et du palladium. On parle de mine urbaine : dans les déchets électroniques, certains métaux sont parfois plus concentrés que dans les minerais extraits des mines. C’est une ressource pour l’économie locale, d’où l’intérêt d’une filière qui récupère la valeur sans exposer les travailleurs.\n\n" +
        "En Afrique de l’Ouest, une grande partie des équipements sont des importations d’occasion venues d’Europe et d’Asie, parfois proches de la fin de vie. Leur traitement est largement informel : démantèlement manuel, brûlage des câbles à l’air libre pour récupérer le cuivre, avec de lourds effets sanitaires (de grandes décharges de la région en sont devenues le symbole). Mais l’informel crée aussi des revenus et des compétences de réparation précieuses. La bonne stratégie est d’intégrer ces travailleurs dans une filière formelle (formation, équipements de protection, points de collecte, rachat des matières) plutôt que de chercher à les éliminer.",
      keyRule:
        "Les DEEE sont à la fois dangereux (plomb, mercure, cadmium) et précieux (or, cuivre, palladium) : c’est une mine urbaine, à exploiter dans une filière qui protège les travailleurs et intègre l’informel.",
      workedExample: {
        title: 'Estimer le gisement non documenté',
        statement:
          "Un pays produit 40 000 tonnes de DEEE par an. Comme au niveau mondial, environ un cinquième seulement est collecté et recyclé de manière documentée. Quelle quantité échappe à la filière documentée ? Que proposer ?",
        methodSteps: [
          "Part documentée : 40 000 ÷ 5 = 8 000 tonnes.",
          "Part non documentée : 40 000 − 8 000 = 32 000 tonnes, soit quatre cinquièmes.",
          "Ces 32 000 tonnes partent surtout dans le circuit informel (démantèlement manuel, brûlage) ou dans les décharges.",
          "Propositions : points de collecte, formation et équipement des réparateurs informels, rachat des métaux récupérés à un prix juste.",
        ],
        conclusion:
          "Quatre cinquièmes du gisement échappent à la filière documentée : c’est à la fois un risque sanitaire et une valeur économique perdue.",
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'DEEE',
          stepTheme: 'Un flux en croissance',
          stepTitle: 'Connaître le flux des déchets électroniques',
          paragraphText:
            "DEEE : déchets d’équipements électriques et électroniques.\n" +
            "• **Volume** : environ 62 millions de tonnes produites dans le monde en 2022.\n" +
            "• **Collecte** : seulement un cinquième environ collecté et recyclé de manière documentée.\n" +
            "• **Source** : rapport mondial de l’UNITAR et de l’UIT (2024).",
          visualSchema: FIG.flux,
          exercise: qcm(
            `${C4}_p1_q1`,
            "Que signifie le sigle DEEE ?",
            [
              "Données électroniques et échanges européens",
              "Déchets d’équipements électriques et électroniques",
              "Développement écologique des entreprises de l’État",
              "Directive sur l’énergie et l’environnement",
            ],
            1,
            "DEEE signifie déchets d’équipements électriques et électroniques : téléphones, ordinateurs, téléviseurs, électroménager…",
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'methode',
          stepBadge: 'Calcul',
          stepTheme: 'Part non documentée',
          stepTitle: 'Estimer la part qui échappe au recyclage',
          paragraphText:
            "On applique la part documentée au volume total.\n" +
            "• **Part documentée** : environ un cinquième, soit 20 %.\n" +
            "• **Part non documentée** : environ quatre cinquièmes, soit 80 %.\n" +
            "• **Exemple** : 40 000 tonnes produites donnent 8 000 tonnes documentées et 32 000 tonnes non documentées.",
          visualSchema: FIG.part,
          exercise: qcm(
            `${C4}_p1_q2`,
            "Une ville produit 15 000 tonnes de déchets électroniques par an, dont 20 % sont recyclés de manière documentée. Quelle quantité échappe à la filière documentée ?",
            ['3 000 tonnes', '7 500 tonnes', '12 000 tonnes', '15 000 tonnes'],
            2,
            "Part documentée : 20 % de 15 000 = 3 000 tonnes ; reste : 15 000 − 3 000 = 12 000 tonnes non documentées.",
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'propriete',
          stepBadge: 'Double nature',
          stepTheme: 'Dangereux et précieux',
          stepTitle: 'Connaître les substances des DEEE',
          paragraphText:
            "Les DEEE contiennent deux familles de substances.\n" +
            "• **Dangereuses** : plomb, mercure, cadmium, retardateurs de flamme bromés.\n" +
            "• **Précieuses** : or, argent, cuivre, palladium.\n" +
            "• **Enjeu** : récupérer la valeur sans exposer les travailleurs ni polluer les milieux.",
          visualSchema: FIG.substances,
          exercise: trou(
            `${C4}_p1_q3`,
            "Parmi les substances contenues dans les déchets électroniques, le ___ est un métal précieux que l’on cherche à récupérer.",
            ['palladium', 'plomb', 'mercure', 'cadmium'],
            0,
            "Le palladium, comme l’or, l’argent et le cuivre, est précieux ; le plomb, le mercure et le cadmium sont dangereux.",
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'definition',
          stepBadge: 'Mine urbaine',
          stepTheme: 'Des déchets riches',
          stepTitle: 'Comprendre la notion de mine urbaine',
          paragraphText:
            "On parle de mine urbaine pour les déchets électroniques.\n" +
            "• **Idée** : certains métaux y sont parfois plus concentrés que dans les minerais extraits des mines.\n" +
            "• **Conséquence** : recycler un téléphone peut fournir plus d’or par tonne que d’exploiter un gisement.\n" +
            "• **Intérêt** : une ressource pour l’économie locale, sans ouvrir de nouvelles mines.",
          visualSchema: FIG.mineUrbaine,
          exercise: vraiFaux(
            `${C4}_p1_q4`,
            "Vrai ou faux : on parle de « mine urbaine » parce que certains métaux sont parfois plus concentrés dans les déchets électroniques que dans les minerais.",
            true,
            "C’est le sens de la mine urbaine : les déchets électroniques des villes contiennent des métaux précieux en concentration parfois supérieure à celle des minerais.",
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'propriete',
          stepBadge: 'Afrique de l’Ouest',
          stepTheme: 'Occasion et informel',
          stepTitle: 'Comprendre la situation ouest-africaine',
          paragraphText:
            "En Afrique de l’Ouest, la filière a deux traits marquants.\n" +
            "• **Importations d’occasion** : équipements venus d’Europe et d’Asie, parfois proches de la fin de vie.\n" +
            "• **Traitement largement informel** : démantèlement manuel, brûlage des câbles pour récupérer le cuivre.\n" +
            "• **Effets** : fumées toxiques, sols et eaux pollués, santé des travailleurs et des riverains menacée.",
          visualSchema: FIG.informel,
          exercise: qcm(
            `${C4}_p1_q5`,
            "Pourquoi le brûlage des câbles à l’air libre est-il pratiqué dans le traitement informel des déchets électroniques ?",
            [
              "Pour récupérer le cuivre, au prix de fumées toxiques",
              "Pour produire de l’électricité propre",
              "Parce que c’est la méthode imposée par les fabricants",
              "Pour recycler le plastique en neuf",
            ],
            0,
            "On brûle la gaine plastique pour récupérer le cuivre ; cette pratique dégage des fumées toxiques pour les travailleurs et les riverains.",
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'methode',
          stepBadge: 'Politique',
          stepTheme: 'Intégrer l’informel',
          stepTitle: 'Intégrer plutôt qu’éliminer',
          paragraphText:
            "L’informel crée des revenus et des compétences de réparation.\n" +
            "• **Mauvaise réponse** : interdire et chasser les réparateurs, qui perdent leur revenu et continuent ailleurs.\n" +
            "• **Bonne réponse** : les intégrer dans une filière formelle.\n" +
            "• **Mesures** : formation, équipements de protection, points de collecte, rachat des matières à un prix juste, statut simplifié.",
          visualSchema: FIG.integrer,
          exercise: trou(
            `${C4}_p1_q6`,
            "Face aux réparateurs et démanteleurs informels, la stratégie recommandée est de les ___ dans une filière formelle plutôt que de les éliminer.",
            ['intégrer', 'remplacer', 'taxer', 'ignorer'],
            0,
            "Intégrer l’informel (formation, protection, collecte, rachat) préserve les revenus et les compétences tout en réduisant les risques.",
          ),
        },
        relierStep(
          7,
          'les déchets électroniques',
          "Chaque notion décrit un aspect de la filière des DEEE.\nAvant de continuer, vérifie que tu sais relier chaque notion à sa définition, de tête.",
          relier(
            `${C4}_p1_relier`,
            "DEEE : relie chaque notion à sa définition.",
            [
              ['DEEE', 'Déchets d’équipements électriques et électroniques'],
              ['Mine urbaine', 'Déchets plus riches en métaux que des minerais'],
              ['Mercure', 'Substance dangereuse des déchets électroniques'],
              ['Traitement informel', 'Démantèlement manuel, brûlage des câbles'],
            ],
            "Les DEEE forment une mine urbaine qui contient aussi des substances dangereuses comme le mercure ; en Afrique de l’Ouest, leur traitement est souvent informel.",
          ),
        ),
      ],
    }),

    // ------------------------------------------------------------------------
    makePoint({
      id: `${C4}_p2`,
      order: 2,
      title: 'Économie circulaire, hiérarchie des traitements et REP',
      summary:
        "Opposer économie linéaire et économie circulaire, classer les six modes de traitement des déchets, et comprendre la responsabilité élargie du producteur (REP).",
      conceptExplanation:
        "L’économie linéaire est le modèle traditionnel : ressources naturelles, production, consommation, déchet. Pour un ordinateur : extraction des minerais, fabrication, achat, utilisation, ordinateur usagé, déchet. Le problème : on consomme continuellement de nouvelles ressources et les déchets augmentent.\n\n" +
        "L’économie circulaire crée une boucle : ressources, production, utilisation, puis réemploi, réparation ou reconditionnement, nouvelle utilisation, et seulement à la fin recyclage, qui fournit de nouvelles matières pour la production. Pour un ordinateur : ordinateur usagé, collecte, diagnostic, réparation, reconditionnement, nouvel utilisateur. Et seulement quand il ne peut plus être réutilisé : démontage, récupération du cuivre, de l’aluminium, des plastiques et des métaux précieux, nouvelles matières premières. Idée centrale : l’économie circulaire cherche à préserver la valeur le plus longtemps possible, en retardant au maximum le moment où le produit devient vraiment un déchet.\n\n" +
        "La hiérarchie des modes de traitement classe les solutions de la meilleure à la pire : 1. Prévention (ne pas produire le déchet) ; 2. Réemploi (réparation, don, revente) ; 3. Remise à neuf (reconditionnement) ; 4. Recyclage (récupération des matières) ; 5. Valorisation énergétique (brûler pour produire de l’énergie) ; 6. Élimination (décharge, en dernier recours). Le meilleur déchet est celui qu’on ne produit pas.\n\n" +
        "La responsabilité élargie du producteur (REP) applique le principe pollueur-payeur : le fabricant ou l’importateur finance la gestion de la fin de vie des produits qu’il met sur le marché. Elle finance la collecte et le traitement, et incite à l’écoconception : si le producteur paie la fin de vie, il a intérêt à concevoir des produits plus durables et plus faciles à recycler. De nombreux pays l’ont adoptée pour les DEEE par voie réglementaire.",
      keyRule:
        "Hiérarchie : prévention, réemploi, remise à neuf, recyclage, valorisation, élimination en dernier recours ; la REP fait payer la fin de vie au metteur sur le marché, ce qui l’incite à écoconcevoir.",
      workedExample: {
        title: 'Classer des choix dans la hiérarchie',
        statement:
          "Une étudiante a un téléphone qui fonctionne encore. Elle hésite entre quatre options : le garder deux ans de plus, le revendre à un camarade, le déposer dans un point de collecte pour recyclage, ou le jeter avec les ordures ménagères. Classer ces options de la meilleure à la pire.",
        methodSteps: [
          "Le garder : aucun déchet produit, aucun nouveau téléphone fabriqué ; c’est la prévention (niveau 1).",
          "Le revendre : réemploi (niveau 2), le téléphone continue de servir.",
          "Le déposer en point de collecte : recyclage (niveau 4), on récupère les matières.",
          "Le jeter avec les ordures : élimination, la pire option, avec perte des métaux et risque de pollution.",
        ],
        conclusion:
          "Ordre : garder, revendre, recycler, jeter. Le meilleur déchet est celui qu’on ne produit pas.",
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Linéaire',
          stepTheme: 'Extraire, produire, jeter',
          stepTitle: 'Comprendre l’économie linéaire',
          paragraphText:
            "L’économie linéaire est le modèle traditionnel.\n" +
            "• **Chaîne** : ressources naturelles, production, consommation, déchet.\n" +
            "• **Exemple** : extraction de minerais, fabrication, achat, utilisation, ordinateur usagé, déchet.\n" +
            "• **Problème** : on consomme sans cesse de nouvelles ressources et les déchets augmentent.",
          visualSchema: FIG.lineaire,
          exercise: vraiFaux(
            `${C4}_p2_q1`,
            "Vrai ou faux : dans l’économie linéaire, un produit en fin d’utilisation devient un déchet, et l’on extrait de nouvelles ressources pour fabriquer le suivant.",
            true,
            "C’est le principe de l’économie linéaire : extraire, produire, consommer, jeter, puis recommencer avec de nouvelles ressources.",
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'definition',
          stepBadge: 'Circulaire',
          stepTheme: 'Boucler la boucle',
          stepTitle: 'Comprendre l’économie circulaire',
          paragraphText:
            "L’économie circulaire crée une boucle.\n" +
            "• **Boucle** : production, utilisation, réemploi, réparation ou reconditionnement, nouvelle utilisation, puis recyclage en dernier.\n" +
            "• **Exemple** : ordinateur usagé, collecte, diagnostic, réparation, reconditionnement, nouvel utilisateur.\n" +
            "• **Idée centrale** : préserver la valeur le plus longtemps possible, retarder le moment où le produit devient un déchet.",
          visualSchema: FIG.circulaire,
          exercise: qcm(
            `${C4}_p2_q2`,
            "Quelle est l’idée centrale de l’économie circulaire ?",
            [
              "Recycler tous les produits dès leur achat",
              "Préserver la valeur des produits le plus longtemps possible",
              "Brûler les déchets pour produire de l’énergie",
              "Fabriquer davantage de produits neufs",
            ],
            1,
            "L’économie circulaire cherche à préserver la valeur le plus longtemps possible : réemploi et réparation avant recyclage.",
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'propriete',
          stepBadge: 'Hiérarchie',
          stepTheme: 'Six modes',
          stepTitle: 'Connaître la hiérarchie des modes de traitement',
          paragraphText:
            "Les modes de traitement, du meilleur au pire :\n" +
            "• **1. Prévention** : ne pas produire le déchet.\n" +
            "• **2. Réemploi** : réparation, don, revente.\n" +
            "• **3. Remise à neuf** : reconditionnement.\n" +
            "• **4. Recyclage** : récupération des matières.\n" +
            "• **5. Valorisation énergétique**.\n" +
            "• **6. Élimination** : en dernier recours.",
          visualSchema: FIG.hierarchie,
          exercise: trou(
            `${C4}_p2_q3`,
            "Dans la hiérarchie des modes de traitement, l’option placée tout en haut, avant même le réemploi, est la ___.",
            ['prévention', 'valorisation', 'élimination', 'collecte'],
            0,
            "La prévention vient en premier : le meilleur déchet est celui qu’on ne produit pas.",
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Recycler n’est pas le mieux',
          stepTitle: 'Ne pas placer le recyclage en tête',
          paragraphText:
            "Le recyclage n’arrive qu’au quatrième rang.\n" +
            "• **Pourquoi** : recycler détruit le produit et ne récupère qu’une partie des matières, avec de l’énergie dépensée.\n" +
            "• **Mieux** : prévenir (ne pas acheter), réemployer (revendre, donner), reconditionner.\n" +
            "• **Piège** : croire que changer souvent d’appareil est sans problème « puisqu’on recycle ».",
          exercise: qcm(
            `${C4}_p2_q4`,
            "Une entreprise a 50 ordinateurs de quatre ans qui fonctionnent encore. Quelle solution est la mieux placée dans la hiérarchie des traitements ?",
            [
              "Les envoyer directement au recyclage",
              "Les faire reconditionner et les donner à une école",
              "Les brûler pour produire de l’énergie",
              "Les stocker dans une cave jusqu’à leur oubli",
            ],
            1,
            "Le reconditionnement suivi d’un don relève du réemploi et de la remise à neuf, mieux placés que le recyclage ou la valorisation énergétique.",
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'definition',
          stepBadge: 'REP',
          stepTheme: 'Pollueur-payeur',
          stepTitle: 'Comprendre la responsabilité élargie du producteur',
          paragraphText:
            "La REP applique le principe pollueur-payeur.\n" +
            "• **Principe** : le fabricant ou l’importateur finance la gestion de la fin de vie des produits qu’il met sur le marché.\n" +
            "• **Effet 1** : elle finance la collecte et le traitement.\n" +
            "• **Effet 2** : elle incite à l’écoconception (produits plus durables et recyclables).\n" +
            "• **Mise en œuvre** : adoptée pour les DEEE dans de nombreux pays par voie réglementaire.",
          visualSchema: FIG.rep,
          exercise: trou(
            `${C4}_p2_q5`,
            "Avec la responsabilité élargie du producteur, c’est le metteur sur le marché qui ___ la gestion de la fin de vie de ses produits.",
            ['finance', 'interdit', 'ignore', 'retarde'],
            0,
            "La REP fait financer la collecte et le traitement par le fabricant ou l’importateur : c’est le principe pollueur-payeur.",
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'exemple',
          stepBadge: 'Écoconception',
          stepTheme: 'Payer pour mieux concevoir',
          stepTitle: 'Comprendre l’effet incitatif de la REP',
          paragraphText:
            "Si le producteur paie la fin de vie, il change sa façon de concevoir.\n" +
            "• **Avant** : produit collé, impossible à démonter, coûteux à recycler.\n" +
            "• **Avec la REP** : vis plutôt que colle, matériaux faciles à séparer, pièces détachées disponibles.\n" +
            "• **Résultat** : produits plus durables, fin de vie moins coûteuse pour le producteur.",
          visualSchema: FIG.incitatif,
          exercise: qcm(
            `${C4}_p2_q6`,
            "Pourquoi la REP incite-t-elle les fabricants à écoconcevoir leurs produits ?",
            [
              "Parce qu’elle leur interdit de vendre des produits neufs",
              "Parce qu’ils paient la fin de vie : des produits durables et faciles à recycler leur coûtent moins cher",
              "Parce qu’elle supprime toutes les taxes",
              "Parce qu’elle oblige les consommateurs à garder leurs appareils",
            ],
            1,
            "Comme le producteur finance la fin de vie, il a intérêt à concevoir des produits qui durent et se recyclent facilement.",
          ),
        },
        relierStep(
          7,
          'la hiérarchie des traitements',
          "Chaque mode de traitement a sa place dans la hiérarchie.\nAvant de continuer, vérifie que tu sais relier chaque mode à son exemple, de tête.",
          relier(
            `${C4}_p2_relier`,
            "Hiérarchie : relie chaque mode de traitement à un exemple.",
            [
              ['Prévention', 'Garder son téléphone au lieu d’en changer'],
              ['Réemploi', 'Revendre ou donner un appareil qui marche'],
              ['Recyclage', 'Récupérer le cuivre d’un appareil hors d’usage'],
              ['Élimination', 'Mise en décharge, en dernier recours'],
            ],
            "Prévention, réemploi, remise à neuf, recyclage, valorisation, élimination : on descend la hiérarchie seulement si l’étape précédente est impossible.",
          ),
        ),
      ],
    }),

    // ------------------------------------------------------------------------
    makePoint({
      id: `${C4}_p3`,
      order: 3,
      title: 'Le numérique responsable : Green IT, IT for Green et sobriété',
      summary:
        "Définir le numérique responsable et ses trois dimensions, distinguer Green IT et IT for Green, et comprendre pourquoi la sobriété passe avant l’efficacité.",
      conceptExplanation:
        "Le numérique responsable est une démarche qui consiste à concevoir, produire, utiliser et gérer les technologies numériques en réduisant leurs impacts négatifs sur l’environnement et la société, tout en maximisant leurs bénéfices. Il a trois dimensions : environnementale (empreinte carbone, ressources, déchets), sociale (conditions de travail dans les mines et les usines, accessibilité, inclusion) et économique (coûts maîtrisés, durée de vie, emplois locaux de réparation).\n\n" +
        "On distingue deux approches complémentaires. Le Green IT vise à réduire l’empreinte du numérique lui-même : écoconception des services (pages légères, vidéos moins lourdes, code efficace), achats responsables (matériel reconditionné, réparable, labellisé), durée de vie allongée des équipements. L’IT for Green consiste à utiliser le numérique pour réduire d’autres impacts : réseaux électriques intelligents, traçabilité des produits (par exemple pour prouver qu’une matière première ne vient pas de la déforestation), télétravail qui évite des déplacements.\n\n" +
        "La sobriété numérique consiste à interroger le besoin avant de chercher l’efficacité : ai-je vraiment besoin de ce nouvel appareil, de cette vidéo en très haute définition, de stocker ces fichiers en double ? L’efficacité seule peut être annulée par l’effet rebond ; la sobriété agit sur les usages. Les gestes clés : allonger la durée de vie des équipements (le geste le plus efficace, puisque la fabrication domine l’empreinte), réparer, acheter reconditionné, limiter le nombre d’appareils, adapter la qualité vidéo, faire le tri dans ses données.",
      keyRule:
        "Green IT : réduire l’empreinte du numérique lui-même ; IT for Green : utiliser le numérique pour réduire d’autres impacts ; et toujours la sobriété avant l’efficacité.",
      workedExample: {
        title: 'Construire un plan de numérique responsable',
        statement:
          "Une entreprise de 80 salariés renouvelle tous ses ordinateurs tous les 3 ans et envoie de lourdes pièces jointes en double. Elle veut aussi réduire les déplacements de ses commerciaux. Proposer un plan qui distingue Green IT, IT for Green et sobriété.",
        methodSteps: [
          "Green IT : passer à un renouvellement tous les 5 ans, acheter une partie du parc en reconditionné, faire réparer plutôt que remplacer.",
          "Sobriété : partager des liens vers un espace commun au lieu d’envoyer des pièces jointes en double ; se demander pour chaque achat s’il est nécessaire.",
          "IT for Green : visioconférences pour une partie des rendez-vous, qui évitent des trajets en voiture.",
          "Mesurer avant et après (nombre d’appareils achetés, volume stocké, kilomètres évités) pour vérifier le bilan net.",
        ],
        conclusion:
          "Le plan agit sur les trois leviers : réduire l’empreinte du parc informatique, utiliser le numérique pour éviter d’autres impacts, et questionner les besoins.",
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Numérique responsable',
          stepTitle: 'Définir le numérique responsable',
          paragraphText:
            "Le numérique responsable consiste à concevoir, produire, utiliser et gérer les technologies numériques en réduisant leurs impacts négatifs, tout en maximisant leurs bénéfices.\n" +
            "• **Dimension environnementale** : carbone, ressources, déchets.\n" +
            "• **Dimension sociale** : conditions de travail, accessibilité, inclusion.\n" +
            "• **Dimension économique** : coûts maîtrisés, durée de vie, emplois de réparation.",
          visualSchema: FIG.responsable,
          exercise: qcm(
            `${C4}_p3_q1`,
            "Le numérique responsable comporte trois dimensions. Lesquelles ?",
            [
              "Technique, graphique et commerciale",
              "Environnementale, sociale et économique",
              "Matérielle, logicielle et réseau",
              "Locale, nationale et internationale",
            ],
            1,
            "Le numérique responsable prend en compte les dimensions environnementale, sociale et économique, comme le développement durable.",
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'propriete',
          stepBadge: 'Green IT',
          stepTheme: 'Réduire l’empreinte du numérique',
          stepTitle: 'Comprendre le Green IT',
          paragraphText:
            "Le Green IT vise à réduire l’empreinte du numérique lui-même.\n" +
            "• **Écoconception des services** : pages légères, vidéos moins lourdes, code efficace.\n" +
            "• **Achats responsables** : matériel reconditionné, réparable, labellisé.\n" +
            "• **Durée de vie allongée** des équipements.",
          visualSchema: FIG.greenIt,
          exercise: trou(
            `${C4}_p3_q2`,
            "Concevoir un site web plus léger pour qu’il consomme moins de données et d’énergie relève du Green ___.",
            ['IT', 'Deal', 'Card', 'Bond'],
            0,
            "L’écoconception des services numériques fait partie du Green IT : réduire l’empreinte du numérique lui-même.",
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'propriete',
          stepBadge: 'IT for Green',
          stepTheme: 'Le numérique au service de l’environnement',
          stepTitle: 'Comprendre l’IT for Green',
          paragraphText:
            "L’IT for Green consiste à utiliser le numérique pour réduire d’autres impacts.\n" +
            "• **Réseaux électriques intelligents** : mieux équilibrer production et consommation.\n" +
            "• **Traçabilité** : prouver l’origine d’une matière première.\n" +
            "• **Télétravail et visioconférence** : éviter des déplacements.",
          visualSchema: FIG.itForGreen,
          exercise: qcm(
            `${C4}_p3_q3`,
            "Une plateforme numérique permet de suivre chaque sac de cacao depuis la parcelle pour prouver qu’il ne vient pas d’une zone déforestée. De quelle approche s’agit-il ?",
            ['Green IT', 'IT for Green', 'Obsolescence programmée', 'Économie linéaire'],
            1,
            "Le numérique sert ici à réduire un autre impact (la déforestation) : c’est l’IT for Green.",
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Green IT ou IT for Green ?',
          stepTitle: 'Ne pas confondre les deux approches',
          paragraphText:
            "Les deux approches se ressemblent par le nom, pas par l’objet.\n" +
            "• **Green IT** : l’objet à verdir est le numérique (ses appareils, ses serveurs, ses logiciels).\n" +
            "• **IT for Green** : le numérique est l’outil pour verdir autre chose (énergie, transport, agriculture).\n" +
            "• **Les deux se complètent** : un outil IT for Green doit lui-même être conçu selon le Green IT.",
          visualSchema: FIG.deuxApproches,
          exercise: vraiFaux(
            `${C4}_p3_q4`,
            "Vrai ou faux : acheter des ordinateurs reconditionnés pour une administration est un exemple d’IT for Green.",
            false,
            "Acheter du matériel reconditionné réduit l’empreinte du numérique lui-même : c’est du Green IT, pas de l’IT for Green.",
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'definition',
          stepBadge: 'Sobriété',
          stepTheme: 'Le besoin avant l’efficacité',
          stepTitle: 'Comprendre la sobriété numérique',
          paragraphText:
            "La sobriété numérique consiste à interroger le besoin avant de chercher l’efficacité.\n" +
            "• **Questions** : ai-je besoin de ce nouvel appareil ? de cette vidéo en très haute définition ? de ces fichiers en double ?\n" +
            "• **Pourquoi avant l’efficacité** : un gain d’efficacité peut être annulé par l’effet rebond ; la sobriété agit sur les usages.",
          visualSchema: FIG.sobriete,
          exercise: trou(
            `${C4}_p3_q5`,
            "La démarche qui consiste à se demander si un usage numérique est vraiment nécessaire, avant de chercher à le rendre plus efficace, s’appelle la ___ numérique.",
            ['sobriété', 'souveraineté', 'traçabilité', 'rentabilité'],
            0,
            "La sobriété numérique interroge le besoin ; elle passe avant l’efficacité, que l’effet rebond peut annuler.",
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'methode',
          stepBadge: 'Gestes',
          stepTheme: 'Le geste le plus efficace',
          stepTitle: 'Choisir les gestes du numérique responsable',
          paragraphText:
            "Tous les gestes ne se valent pas.\n" +
            "• **Le plus efficace** : allonger la durée de vie des équipements, puisque la fabrication domine l’empreinte.\n" +
            "• **Ensuite** : réparer, acheter reconditionné, limiter le nombre d’appareils.\n" +
            "• **Utiles aussi** : adapter la qualité vidéo, faire le tri dans ses données, éviter les envois en double.",
          visualSchema: FIG.gestes,
          exercise: qcm(
            `${C4}_p3_q6`,
            "Parmi ces gestes, lequel réduit le plus l’empreinte environnementale d’un utilisateur de smartphone ?",
            [
              "Supprimer quelques courriels chaque semaine",
              "Garder son smartphone deux ans de plus au lieu d’en racheter un",
              "Baisser la luminosité de l’écran",
              "Changer de fond d’écran",
            ],
            1,
            "La fabrication domine l’empreinte d’un terminal : allonger sa durée de vie évite la fabrication d’un nouvel appareil, bien plus que les petits gestes d’usage.",
          ),
        },
        relierStep(
          7,
          'le numérique responsable',
          "Chaque notion décrit une façon de rendre le numérique plus durable.\nAvant de terminer, vérifie que tu sais relier chaque notion à sa définition, de tête.",
          relier(
            `${C4}_p3_relier`,
            "Numérique responsable : relie chaque notion à sa définition.",
            [
              ['Green IT', 'Réduire l’empreinte du numérique lui-même'],
              ['IT for Green', 'Utiliser le numérique pour réduire d’autres impacts'],
              ['Sobriété numérique', 'Interroger le besoin avant l’efficacité'],
              ['Écoconception', 'Concevoir un service ou produit moins impactant'],
            ],
            "Le Green IT verdit le numérique, l’IT for Green verdit le reste grâce au numérique, la sobriété questionne les besoins et l’écoconception agit dès la conception.",
          ),
        ),
      ],
    }),
  ],
};
