import type { CurriculumChapter } from '../../../../lib/curriculum/types';
import { makePoint, qcm, relier, relierStep, trou, vraiFaux } from './_helpers';
import { chaines, droiteNum, echanges, etoile, plan, processus } from './_figures';

// Schémas dessinés par le code : contenu de la carte, jamais les données de la question.
const FIG = {
  tiers: chaines(
    'Les trois tiers physiques du numérique',
    'Le « cloud » repose sur du matériel : le numérique pèse environ 3 à 4 % des émissions mondiales de gaz à effet de serre.',
    ['Terminaux', 'Réseaux', 'Centres de données'],
    [['smartphones,\nordinateurs,\nobjets connectés', 'antennes, fibre,\ncâbles sous-marins', 'serveurs,\nstockage,\nclimatisation']],
    ['blue', 'violet', 'orange'],
  ),
  materiel: echanges('Le nuage est fait de matière', 'Une photo « dans le cloud » occupe des disques alimentés et refroidis en permanence.', [
    { gauche: 'Photo\n« dans le nuage »', droite: 'Centre de\ndonnées', aller: 'stockée sur disques', retour: 'électricité, froid', couleurs: ['blue', 'orange'] },
  ]),
  cycleVie: processus('Le cycle de vie d’un équipement numérique', 'Cinq étapes, de la mine au réemploi ou à l’abandon.', {
    direction: 'vertical',
    steps: [
      { label: '1. Extraction', sublabel: 'cuivre, cobalt, lithium, terres rares, or', kind: 'start', color: 'slate' },
      { label: '2. Fabrication', sublabel: 'étape la plus émettrice pour les terminaux', kind: 'process', color: 'orange' },
      { label: '3. Transport', sublabel: 'distribution mondiale', kind: 'process', color: 'blue' },
      { label: '4. Usage', sublabel: 'électricité, selon le mix du pays', kind: 'process', color: 'violet' },
      { label: '5. Fin de vie', sublabel: 'réemploi, recyclage ou abandon', kind: 'end', color: 'green' },
    ],
  }),
  dureeVie: chaines(
    'Garder plus longtemps (kg équivalent CO₂)',
    'Exemple de la carte : fabrication 60 kg, usage 4 kg par an ; la fabrication est répartie sur plus d’années.',
    ['Durée', 'Empreinte totale', 'Par an'],
    [
      ['2 ans', '60 + 2 × 4 = 68', '68 ÷ 2 = 34'],
      ['4 ans', '60 + 4 × 4 = 76', '76 ÷ 4 = 19'],
    ],
    ['slate', 'blue', 'green'],
  ),
  impacts: etoile(
    'Au-delà du carbone',
    'Le carbone n’est qu’une partie de l’impact du numérique.',
    'Impacts du\nnumérique',
    [
      { label: 'Carbone', color: 'slate' },
      { label: 'Métaux\ncobalt, manganèse,\ngraphite', color: 'orange' },
      { label: 'Eau\nrefroidissement,\npuces', color: 'blue' },
      { label: 'Toxicité\nsols et eaux', color: 'violet' },
    ],
    'slate',
  ),
  mix: chaines(
    'Le même serveur, deux pays',
    'L’impact de l’usage dépend de la façon dont l’électricité est produite.',
    ['Électricité surtout…', 'Chaque kilowattheure'],
    [
      ['thermique : charbon,\ngaz, fioul', 'émet beaucoup'],
      ['hydraulique\nou solaire', 'émet peu'],
    ],
    ['slate', 'orange'],
  ),
  conso: droiteNum('Consommation des centres de données (en TWh par an)', 'Agence internationale de l’énergie (2025) : l’IA est le principal moteur de la hausse.', {
    min: 0,
    max: 1000,
    pas: 200,
    intervalles: [{ from: 415, to: 945, color: 'orange', label: 'hausse projetée' }],
    points: [
      { x: 415, color: 'blue', below: '2024 : 415' },
      { x: 945, color: 'orange', below: '2030 : 945' },
    ],
  }),
  deuxMoments: chaines(
    'Les deux moments de l’impact d’une IA',
    'S’y ajoutent l’eau de refroidissement et le renouvellement rapide des processeurs.',
    ['Moment', 'Coût'],
    [
      ['Entraînement', 'élevé, mais ponctuel :\ndes semaines de calcul'],
      ['Utilisation', 'faible par requête,\nmais des milliards de requêtes'],
    ],
    ['slate', 'violet'],
  ),
  cumul: plan('L’usage finit par dominer', 'Un impact minuscule répété des milliards de fois devient énorme : le cumul de l’usage dépasse le coût ponctuel de l’entraînement.', {
    xMin: 0,
    xMax: 10,
    yMin: 0,
    yMax: 8,
    pas: 0,
    hauteur: 260,
    xLabel: 'temps',
    yLabel: 'énergie cumulée',
    segments: [
      { a: [0.4, 0], b: [0.4, 3], color: 'orange', width: 2.5 },
      { a: [0.4, 3], b: [9.6, 3], color: 'orange', width: 2.5 },
      { a: [0.4, 0], b: [9.6, 7.4], color: 'violet', width: 2.5 },
    ],
    textes: [
      { at: [7.6, 2.4], text: 'entraînement (ponctuel)', color: 'orange', bold: true },
      { at: [6.6, 6.6], text: 'utilisation (cumul)', color: 'violet', bold: true },
    ],
  }),
  pue: chaines(
    'Calculer le PUE',
    'Exemple de la carte : toujours au moins 1 ; plus il est proche de 1, moins on gaspille.',
    ['Énergie totale', 'Énergie informatique', 'PUE'],
    [['1 300 MWh', '÷ 1 000 MWh', '= 1,3']],
    ['slate', 'blue', 'green'],
  ),
  climat: chaines(
    'Climat et mix électrique',
    'Héberger les données près des utilisateurs est un atout, mais l’empreinte locale dépend de ces deux facteurs.',
    ['Facteur', 'Effet'],
    [
      ['Climat chaud', 'plus de refroidissement,\nPUE plus difficile à réduire'],
      ['Mix électrique', 'un bon PUE au charbon peut\némettre plus qu’un PUE moyen\nà l’hydroélectricité'],
    ],
    ['orange', 'slate'],
  ),
  deuxCentres: droiteNum('Comparer deux centres : le PUE', 'Exemple de la carte : A gaspille moins d’énergie, mais B, alimenté surtout à l’hydraulique, peut émettre moins de CO₂.', {
    min: 1,
    max: 2,
    pas: 0.5,
    points: [
      { x: 1.3, color: 'orange', label: 'A : 1,3', below: 'gaz' },
      { x: 1.6, color: 'blue', label: 'B : 1,6', below: 'hydraulique' },
    ],
  }),
  rebond: processus('Quand l’efficacité ne suffit pas', 'Paradoxe de Jevons : il faut aussi interroger les usages (sobriété).', {
    direction: 'vertical',
    steps: [
      { label: 'Les réseaux consomment moins par gigaoctet', kind: 'start', color: 'green' },
      { label: 'La vidéo en haute définition explose', kind: 'process', color: 'orange' },
      { label: 'Le gain d’efficacité est annulé', kind: 'end', color: 'slate' },
    ],
  }),
  calcRebond: chaines(
    'Consommation totale = par unité × volume',
    'Exemple de la carte : le gain par gigaoctet est plus qu’effacé par la hausse des usages.',
    ['Par gigaoctet', 'Volume d’usage', 'Total'],
    [['divisée par 2 :\n× 0,5', 'multiplié\npar 3', '0,5 × 3 = 1,5 :\nhausse de 50 %']],
    ['green', 'orange', 'slate'],
  ),
  obsolescence: etoile(
    'Les formes d’obsolescence',
    'L’obsolescence programmée, durée de vie délibérément réduite, est un délit dans certains pays.',
    'Appareil\nobsolète',
    [
      { label: 'Technique\npièce irremplaçable', color: 'orange' },
      { label: 'Logicielle\nmises à jour\nincompatibles', color: 'blue' },
      { label: 'Psychologique\nmode, marketing', color: 'violet' },
      { label: 'Programmée\ndurée réduite exprès', color: 'slate' },
    ],
    'slate',
  ),
  remedes: chaines(
    'Repérer la cause, choisir le remède',
    'Exemples de la carte.',
    ['Cause', 'Forme', 'Remède'],
    [
      ['batterie collée,\nimpossible à changer', 'technique', 'appareils réparables,\npièces détachées'],
      ['application refusée\nsur un vieux système', 'logicielle', 'mises à jour\nassurées longtemps'],
    ],
    ['slate', 'orange', 'green'],
  ),
  paradoxe: chaines(
    'Le paradoxe de la dématérialisation',
    'Dématérialiser évite certains impacts mais en déplace d’autres : le bilan net se calcule.',
    ['Ce que l’on évite', 'Ce que l’on déplace'],
    [
      ['papier, impressions,\ncourrier', 'terminaux et\nleur fabrication'],
      ['déplacements,\nstocks physiques', 'réseaux, centres\nde données'],
    ],
    ['green', 'orange'],
  ),
};

const C3 = 'lmd_entd_l2_environnement_ch3';

// ==========================================================================
// CHAPITRE 3 : L'EMPREINTE ENVIRONNEMENTALE DU NUMÉRIQUE ET DE L'IA
// ==========================================================================
export const ENVIRONNEMENT_CH3: CurriculumChapter = {
  id: C3,
  subjectId: 'lmd_environnement_numerique',
  gradeLevel: 'lmd_entd_l2',
  order: 3,
  title: 'Chapitre 3 — L’empreinte environnementale du numérique et de l’IA',
  summary:
    "Montrer que le numérique est matériel (terminaux, réseaux, centres de données), raisonner en cycle de vie, mesurer le poids de l’IA et l’efficacité des centres de données (PUE), puis comprendre l’effet rebond, l’obsolescence et le paradoxe de la dématérialisation.",
  contentVersion: 2,
  source: 'ENTD L2 — Environnement, développement durable et numérique, chapitre 3',
  points: [
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C3}_p1`,
      order: 1,
      title: 'Un numérique matériel et son cycle de vie',
      summary:
        "Connaître les trois tiers physiques du numérique, les cinq étapes du cycle de vie d’un équipement et les impacts au-delà du carbone (métaux, eau, toxicité).",
      conceptExplanation:
        "Le « cloud » donne l’image d’un numérique immatériel. En réalité, il repose sur trois tiers physiques. Les terminaux : smartphones, ordinateurs, téléviseurs, objets connectés. Les réseaux : antennes, fibre optique, routeurs, câbles sous-marins qui relient les continents. Les centres de données : serveurs, stockage et climatisation. Au total, le numérique pèse environ 3 à 4 % des émissions mondiales de gaz à effet de serre, selon des études spécialisées.\n\n" +
        "Pour mesurer l’impact d’un équipement, on raisonne en cycle de vie, en cinq étapes. 1. Extraction : des dizaines de métaux sont nécessaires (cuivre, cobalt, lithium, terres rares, or). 2. Fabrication : c’est l’étape la plus émettrice pour les terminaux, car elle demande beaucoup d’énergie et de matières. 3. Transport : distribution mondiale des composants et des produits. 4. Usage : consommation d’électricité, dont l’impact dépend du mix électrique du pays (une électricité produite au charbon ou au gaz émet plus qu’une électricité hydraulique ou solaire). 5. Fin de vie : réemploi, recyclage ou abandon.\n\n" +
        "L’impact ne se résume pas au carbone. Les métaux : épuisement des ressources, avec des liens forts avec les pays miniers africains (cobalt, manganèse, graphite). L’eau : refroidissement des centres de données et fabrication des puces, très gourmande en eau pure. La toxicité : pollution des sols et des eaux lors de l’extraction et en fin de vie. Puisque la fabrication domine l’empreinte d’un terminal, le geste le plus efficace est d’allonger sa durée de vie.",
      keyRule:
        "Le numérique est matériel : terminaux, réseaux et centres de données. Pour un terminal, l’étape la plus émettrice est la fabrication : allonger la durée de vie est le geste le plus efficace.",
      workedExample: {
        title: 'Comparer fabrication et usage d’un smartphone',
        statement:
          "Une étude attribue à un smartphone une empreinte de 60 kg équivalent CO₂ pour sa fabrication et de 4 kg équivalent CO₂ par an pour son usage. Comparer l’empreinte totale si on le garde 2 ans ou 4 ans, puis l’empreinte par année d’utilisation.",
        methodSteps: [
          "Sur 2 ans : 60 + 2 × 4 = 68 kg, soit 68 ÷ 2 = 34 kg par année d’utilisation.",
          "Sur 4 ans : 60 + 4 × 4 = 76 kg, soit 76 ÷ 4 = 19 kg par année d’utilisation.",
          "La fabrication (60 kg) pèse bien plus que l’usage annuel (4 kg).",
        ],
        conclusion:
          "Garder le téléphone deux fois plus longtemps fait passer l’empreinte annuelle de 34 à 19 kg : allonger la durée de vie est le levier principal.",
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Trois tiers',
          stepTheme: 'Derrière le cloud',
          stepTitle: 'Connaître les trois tiers physiques du numérique',
          paragraphText:
            "Le « cloud » repose sur trois tiers physiques.\n" +
            "• **Terminaux** : smartphones, ordinateurs, téléviseurs, objets connectés.\n" +
            "• **Réseaux** : antennes, fibre, routeurs, câbles sous-marins.\n" +
            "• **Centres de données** : serveurs, stockage et climatisation.\n" +
            "Le numérique pèse environ 3 à 4 % des émissions mondiales de gaz à effet de serre.",
          visualSchema: FIG.tiers,
          exercise: qcm(
            `${C3}_p1_q1`,
            "Les antennes relais, la fibre optique et les câbles sous-marins appartiennent à quel tiers du numérique ?",
            ['Les terminaux', 'Les réseaux', 'Les centres de données', 'Aucun, ils sont immatériels'],
            1,
            "Antennes, fibre, routeurs et câbles sous-marins forment le tiers des réseaux.",
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Le mythe de l’immatériel',
          stepTitle: 'Comprendre que le numérique est matériel',
          paragraphText:
            "Le mot « cloud » (nuage) fait croire à un numérique sans matière.\n" +
            "• **Réalité** : chaque photo stockée « dans le nuage » occupe des disques dans un centre de données, alimenté et refroidi en permanence.\n" +
            "• **Ordre de grandeur** : environ 3 à 4 % des émissions mondiales de gaz à effet de serre.",
          visualSchema: FIG.materiel,
          exercise: vraiFaux(
            `${C3}_p1_q2`,
            "Vrai ou faux : les fichiers stockés « dans le cloud » n’ont aucun impact environnemental, car ils sont immatériels.",
            false,
            "Le cloud repose sur des centres de données bien réels : serveurs, stockage et climatisation consomment électricité et matériaux.",
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'propriete',
          stepBadge: 'Cycle de vie',
          stepTheme: 'Cinq étapes',
          stepTitle: 'Connaître le cycle de vie d’un équipement',
          paragraphText:
            "Un équipement numérique passe par cinq étapes.\n" +
            "• **1. Extraction** : dizaines de métaux (cuivre, cobalt, lithium, terres rares, or).\n" +
            "• **2. Fabrication** : étape la plus émettrice pour les terminaux.\n" +
            "• **3. Transport** : distribution mondiale.\n" +
            "• **4. Usage** : électricité, impact selon le mix électrique du pays.\n" +
            "• **5. Fin de vie** : réemploi, recyclage ou abandon.",
          visualSchema: FIG.cycleVie,
          exercise: trou(
            `${C3}_p1_q3`,
            "Pour un smartphone ou un ordinateur portable, l’étape du cycle de vie la plus émettrice est la ___.",
            ['fabrication', 'livraison', 'recharge', 'mise à jour'],
            0,
            "La fabrication d’un terminal concentre l’essentiel de son empreinte : énergie et matières nécessaires aux composants.",
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'methode',
          stepBadge: 'Calcul',
          stepTheme: 'Empreinte par année',
          stepTitle: 'Calculer l’effet de la durée de vie',
          paragraphText:
            "On répartit l’empreinte de fabrication sur les années d’utilisation.\n" +
            "• **Méthode** : (fabrication + nombre d’années × usage annuel) ÷ nombre d’années.\n" +
            "• **Exemple** : fabrication 60 kg, usage 4 kg par an ; sur 2 ans : 68 ÷ 2 = 34 kg par an ; sur 4 ans : 76 ÷ 4 = 19 kg par an.",
          visualSchema: FIG.dureeVie,
          exercise: qcm(
            `${C3}_p1_q4`,
            "Un ordinateur portable a une empreinte de fabrication de 250 kg équivalent CO₂ et de 10 kg par an pour son usage. Quelle est son empreinte par année d’utilisation s’il est gardé 5 ans ?",
            ['50 kg', '60 kg', '260 kg', '300 kg'],
            1,
            "Total sur 5 ans : 250 + 5 × 10 = 300 kg ; par année : 300 ÷ 5 = 60 kg.",
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'propriete',
          stepBadge: 'Au-delà du CO₂',
          stepTheme: 'Métaux, eau, toxicité',
          stepTitle: 'Mesurer les impacts au-delà du carbone',
          paragraphText:
            "Le carbone n’est qu’une partie de l’impact.\n" +
            "• **Métaux** : épuisement des ressources, liens avec les pays miniers africains (cobalt, manganèse, graphite).\n" +
            "• **Eau** : refroidissement des centres de données, fabrication des puces.\n" +
            "• **Toxicité** : pollution des sols et des eaux à l’extraction et en fin de vie.",
          visualSchema: FIG.impacts,
          exercise: qcm(
            `${C3}_p1_q5`,
            "La fabrication des puces électroniques et le refroidissement des centres de données exercent surtout une pression sur quelle ressource ?",
            ['L’eau', 'Le vent', 'Le sable des plages', 'La lumière'],
            0,
            "Ces deux activités consomment de grandes quantités d’eau : c’est un impact du numérique au-delà du carbone.",
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'exemple',
          stepBadge: 'Mix électrique',
          stepTheme: 'Même usage, impact différent',
          stepTitle: 'Comprendre le rôle du mix électrique',
          paragraphText:
            "L’impact de l’usage dépend de la façon dont l’électricité est produite.\n" +
            "• **Mix surtout thermique** (charbon, gaz, fioul) : chaque kilowattheure émet beaucoup.\n" +
            "• **Mix surtout hydraulique ou solaire** : chaque kilowattheure émet peu.\n" +
            "• **Conséquence** : le même serveur, utilisé de la même façon, a une empreinte d’usage différente selon le pays.",
          visualSchema: FIG.mix,
          exercise: trou(
            `${C3}_p1_q6`,
            "La part du charbon, du gaz, de l’hydraulique et du solaire dans la production d’électricité d’un pays s’appelle son ___ électrique.",
            ['mix', 'cycle', 'puits', 'stock'],
            0,
            "Le mix électrique décrit la répartition des sources de production d’électricité ; il détermine l’empreinte de l’usage.",
          ),
        },
        relierStep(
          7,
          'le cycle de vie',
          "Chaque étape du cycle de vie a un impact typique.\nAvant de continuer, vérifie que tu sais relier chaque étape à sa description, de tête.",
          relier(
            `${C3}_p1_relier`,
            "Cycle de vie : relie chaque étape à sa description.",
            [
              ['Extraction', 'Dizaines de métaux : cobalt, lithium, or'],
              ['Fabrication', 'Étape la plus émettrice pour un terminal'],
              ['Usage', 'Électricité, selon le mix du pays'],
              ['Fin de vie', 'Réemploi, recyclage ou abandon'],
            ],
            "L’extraction fournit les métaux, la fabrication pèse le plus, l’usage dépend du mix électrique, la fin de vie va du réemploi à l’abandon.",
          ),
        ),
      ],
    }),

    // ------------------------------------------------------------------------
    makePoint({
      id: `${C3}_p2`,
      order: 2,
      title: 'L’IA, les centres de données et le PUE',
      summary:
        "Connaître la consommation des centres de données et la hausse liée à l’IA, distinguer entraînement et inférence, et calculer le PUE d’un centre de données.",
      conceptExplanation:
        "L’intelligence artificielle fait grimper la demande des centres de données. Selon l’Agence internationale de l’énergie (rapport Energy and AI, 2025), les centres de données ont consommé environ 415 TWh d’électricité en 2024, soit près de 1,5 % de la consommation mondiale. La projection est d’environ 945 TWh en 2030, l’IA étant le principal moteur de cette hausse : plus du double en six ans.\n\n" +
        "L’impact d’une IA se joue en deux moments. L’entraînement mobilise des milliers de processeurs spécialisés pendant des semaines : coût élevé, mais ponctuel. L’utilisation, appelée inférence, consomme peu à chaque requête, mais il y a des milliards de requêtes : au total, l’inférence finit par peser plus que l’entraînement. S’y ajoutent l’eau de refroidissement et le renouvellement rapide des processeurs.\n\n" +
        "On mesure l’efficacité énergétique d’un centre de données par le PUE (Power Usage Effectiveness) : énergie totale consommée par le centre divisée par l’énergie consommée par les seuls équipements informatiques. Le PUE vaut au moins 1 ; plus il est proche de 1, moins on gaspille. L’énergie qui ne va pas aux serveurs part surtout dans le refroidissement. En climat chaud, les besoins de refroidissement sont plus élevés, donc le PUE est plus difficile à réduire. Enfin, l’impact réel dépend aussi du mix électrique du pays : un bon PUE alimenté au charbon peut émettre plus qu’un PUE moyen alimenté à l’hydroélectricité. Héberger les données près des utilisateurs renforce la souveraineté numérique, mais l’empreinte locale dépend du climat et du mix électrique.",
      formulas: [
        { name: 'Indicateur PUE', formula: '\\text{PUE} = \\dfrac{\\text{énergie totale du centre}}{\\text{énergie des équipements informatiques}}' },
      ],
      keyRule:
        "PUE = énergie totale du centre ÷ énergie des équipements informatiques : plus il est proche de 1, moins on gaspille ; pour une IA, l’inférence répétée des milliards de fois finit par dépasser l’entraînement.",
      workedExample: {
        title: 'Calculer et interpréter un PUE',
        statement:
          "Un centre de données consomme 1 300 MWh dans le mois, dont 1 000 MWh pour les serveurs et le stockage. Calculer son PUE et dire où part le reste. Un second centre, dans un pays plus chaud, consomme 1 800 MWh pour 1 000 MWh informatiques. Comparer.",
        methodSteps: [
          "Premier centre : PUE = 1 300 ÷ 1 000 = 1,3. Les 300 MWh restants partent surtout dans le refroidissement.",
          "Second centre : PUE = 1 800 ÷ 1 000 = 1,8 ; 800 MWh hors informatique.",
          "Le second gaspille davantage, en partie à cause d’un climat plus chaud qui demande plus de refroidissement.",
        ],
        conclusion:
          "Le premier centre est plus efficace (1,3 contre 1,8) ; pour comparer leurs émissions réelles, il faudrait encore connaître le mix électrique de chaque pays.",
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Chiffres',
          stepTheme: 'La demande explose',
          stepTitle: 'Connaître la consommation des centres de données',
          paragraphText:
            "Selon l’Agence internationale de l’énergie (2025) :\n" +
            "• **2024** : environ 415 TWh consommés par les centres de données.\n" +
            "• **Part** : près de 1,5 % de la consommation mondiale d’électricité.\n" +
            "• **2030** : environ 945 TWh projetés, l’IA étant le principal moteur.",
          visualSchema: FIG.conso,
          exercise: qcm(
            `${C3}_p2_q1`,
            "La consommation des centres de données doit passer d’environ 415 TWh en 2024 à environ 945 TWh en 2030. Par combien est-elle à peu près multipliée ?",
            ['Par 1,2', 'Par 2,3', 'Par 4', 'Par 9'],
            1,
            "945 ÷ 415 ≈ 2,3 : la consommation fait plus que doubler en six ans, surtout à cause de l’IA.",
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'propriete',
          stepBadge: 'IA',
          stepTheme: 'Entraînement et inférence',
          stepTitle: 'Distinguer les deux moments de l’impact d’une IA',
          paragraphText:
            "Une IA consomme à deux moments.\n" +
            "• **Entraînement** : des milliers de processeurs spécialisés pendant des semaines ; coût élevé, mais ponctuel.\n" +
            "• **Utilisation (inférence)** : chaque requête consomme peu, mais il y a des milliards de requêtes.\n" +
            "• **Au total** : l’inférence finit par peser plus que l’entraînement.\n" +
            "S’y ajoutent l’eau de refroidissement et le renouvellement rapide des processeurs.",
          visualSchema: FIG.deuxMoments,
          exercise: trou(
            `${C3}_p2_q2`,
            "La phase où une IA déjà entraînée répond aux requêtes des utilisateurs s’appelle l’___.",
            ['inférence', 'extraction', 'indexation', 'obsolescence'],
            0,
            "L’inférence est l’utilisation du modèle : peu coûteuse par requête, mais répétée des milliards de fois.",
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Petit mais répété',
          stepTitle: 'Ne pas négliger l’impact de l’utilisation',
          paragraphText:
            "Un impact minuscule répété des milliards de fois devient énorme.\n" +
            "• **Piège** : ne regarder que l’entraînement, spectaculaire mais ponctuel.\n" +
            "• **Réalité** : l’usage quotidien, multiplié par des milliards de requêtes, finit par dominer.\n" +
            "• **Leçon** : chaque usage inutile d’une IA a un coût environnemental.",
          visualSchema: FIG.cumul,
          exercise: vraiFaux(
            `${C3}_p2_q3`,
            "Vrai ou faux : comme chaque requête à une IA consomme très peu, l’utilisation des IA a un impact négligeable par rapport à leur entraînement.",
            false,
            "Chaque requête consomme peu, mais leur nombre est gigantesque : au total, l’inférence finit par peser plus que l’entraînement.",
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'methode',
          stepBadge: 'PUE',
          stepTheme: 'Mesurer le gaspillage',
          stepTitle: 'Calculer le PUE d’un centre de données',
          paragraphText:
            "Le PUE mesure l’efficacité énergétique d’un centre de données.\n" +
            "• **Formule** : énergie totale du centre ÷ énergie des équipements informatiques.\n" +
            "• **Lecture** : toujours au moins égal à 1 ; plus il est proche de 1, moins on gaspille.\n" +
            "• **Exemple** : 1 300 MWh au total pour 1 000 MWh informatiques donnent un PUE de 1,3.",
          visualSchema: FIG.pue,
          formula: {
            name: 'PUE',
            formula: '\\text{PUE} = \\dfrac{\\text{énergie totale du centre}}{\\text{énergie des équipements informatiques}}',
          },
          exercise: qcm(
            `${C3}_p2_q4`,
            "Un centre de données consomme 2 000 MWh au total, dont 1 250 MWh pour ses équipements informatiques. Quel est son PUE ?",
            ['0,6', '1,25', '1,6', '2'],
            2,
            "PUE = 2 000 ÷ 1 250 = 1,6 : pour 1 kWh informatique, 0,6 kWh supplémentaire part surtout dans le refroidissement.",
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'propriete',
          stepBadge: 'Climat',
          stepTheme: 'Refroidir coûte cher',
          stepTitle: 'Comprendre l’effet du climat et du mix électrique',
          paragraphText:
            "Deux facteurs pèsent sur l’empreinte d’un centre de données.\n" +
            "• **Climat chaud** : besoins de refroidissement plus élevés, PUE plus difficile à réduire.\n" +
            "• **Mix électrique** : un bon PUE alimenté au charbon peut émettre plus qu’un PUE moyen alimenté à l’hydroélectricité.\n" +
            "• **Souveraineté numérique** : héberger les données près des utilisateurs est un atout, mais l’empreinte locale dépend du climat et du mix.",
          visualSchema: FIG.climat,
          exercise: qcm(
            `${C3}_p2_q5`,
            "Pourquoi est-il plus difficile d’obtenir un PUE proche de 1 dans un pays tropical ?",
            [
              "Parce que les serveurs y sont interdits",
              "Parce que la chaleur augmente les besoins de refroidissement",
              "Parce que l’électricité y est toujours gratuite",
              "Parce que le PUE ne se calcule pas sous les tropiques",
            ],
            1,
            "La chaleur extérieure oblige à refroidir davantage : l’énergie hors informatique augmente, donc le PUE aussi.",
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'exemple',
          stepBadge: 'Comparer',
          stepTheme: 'Deux centres',
          stepTitle: 'Comparer deux centres de données',
          paragraphText:
            "On compare d’abord le PUE, puis le mix électrique.\n" +
            "• **Centre A** : PUE 1,3, électricité surtout au gaz.\n" +
            "• **Centre B** : PUE 1,6, électricité surtout hydraulique.\n" +
            "• **Conclusion** : A gaspille moins d’énergie, mais B peut émettre moins de CO₂, car son électricité est peu carbonée.",
          visualSchema: FIG.deuxCentres,
          exercise: trou(
            `${C3}_p2_q6`,
            "Un centre de données dont le PUE est de 1,1 est plus ___ qu’un centre dont le PUE est de 1,7.",
            ['efficace', 'polluant', 'ancien', 'bruyant'],
            0,
            "Plus le PUE est proche de 1, moins le centre gaspille d’énergie hors informatique : 1,1 est plus efficace que 1,7.",
          ),
        },
        relierStep(
          7,
          'l’IA et les centres de données',
          "Chaque notion décrit une part de l’empreinte de l’IA.\nAvant de continuer, vérifie que tu sais relier chaque notion à sa définition, de tête.",
          relier(
            `${C3}_p2_relier`,
            "IA et centres de données : relie chaque notion à sa définition.",
            [
              ['Entraînement', 'Coût élevé mais ponctuel'],
              ['Inférence', 'Petit coût répété des milliards de fois'],
              ['PUE', 'Énergie totale divisée par l’énergie informatique'],
              ['Refroidissement', 'Principal poste hors informatique'],
            ],
            "L’entraînement est ponctuel, l’inférence répétée ; le PUE mesure le gaspillage, surtout dû au refroidissement.",
          ),
        ),
      ],
    }),

    // ------------------------------------------------------------------------
    makePoint({
      id: `${C3}_p3`,
      order: 3,
      title: 'Effet rebond, obsolescence et paradoxe de la dématérialisation',
      summary:
        "Comprendre l’effet rebond (paradoxe de Jevons), les trois formes d’obsolescence et l’obsolescence programmée, et le paradoxe de la dématérialisation.",
      conceptExplanation:
        "L’effet rebond, ou paradoxe de Jevons (du nom d’un économiste du XIXe siècle qui l’a observé pour le charbon), désigne le fait qu’un gain d’efficacité peut être annulé par la hausse des usages qu’il provoque. Exemple : les réseaux consomment de moins en moins d’énergie par gigaoctet transporté, mais le volume de données a explosé avec la vidéo en haute définition ; la consommation totale augmente quand même. Si la consommation par gigaoctet baisse de moitié mais que le volume est multiplié par 3, la consommation totale est multipliée par 0,5 × 3 = 1,5. Leçon : l’efficacité ne suffit pas, il faut aussi interroger les usages, c’est la sobriété.\n\n" +
        "L’obsolescence est le fait qu’un appareil devienne inutilisable ou démodé. On en distingue trois formes. Technique : une pièce tombe en panne et ne peut pas être remplacée (batterie collée, pièce introuvable). Logicielle : les mises à jour ne sont plus compatibles avec l’appareil, qui devient lent ou ne peut plus faire fonctionner certaines applications. Psychologique : la mode et le marketing poussent à renouveler un appareil qui fonctionne encore. Quand la durée de vie est délibérément réduite par le fabricant, on parle d’obsolescence programmée, qui est un délit dans certains pays.\n\n" +
        "Le paradoxe de la dématérialisation : remplacer le papier par le numérique évite certains impacts (papier, impressions, courrier, déplacements, par exemple grâce au paiement par mobile, stocks physiques), mais en déplace d’autres vers les terminaux et leur fabrication, vers les réseaux et les centres de données, avec des usages multipliés et un renouvellement accéléré. Le bilan net doit donc être calculé, pas supposé : dématérialiser n’est pas forcément « vert ».",
      formulas: [
        { name: 'Effet rebond', formula: '\\text{consommation totale} = \\text{consommation par unité} \\times \\text{volume d’usage}' },
      ],
      keyRule:
        "Un gain d’efficacité peut être annulé par la hausse des usages (effet rebond) : l’efficacité ne suffit pas sans sobriété ; et dématérialiser déplace des impacts, dont le bilan net doit être calculé.",
      workedExample: {
        title: 'Calculer un effet rebond',
        statement:
          "En cinq ans, l’énergie nécessaire pour transporter un gigaoctet sur un réseau a été divisée par 2, mais le volume de données transportées a été multiplié par 3. La consommation totale du réseau a-t-elle baissé ?",
        methodSteps: [
          "Consommation par gigaoctet : multipliée par 0,5 (divisée par 2).",
          "Volume : multiplié par 3.",
          "Consommation totale : 0,5 × 3 = 1,5, soit une hausse de 50 %.",
        ],
        conclusion:
          "Malgré une efficacité doublée, la consommation totale a augmenté de 50 % : c’est l’effet rebond. Il faut agir aussi sur les usages.",
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Effet rebond',
          stepTheme: 'Paradoxe de Jevons',
          stepTitle: 'Comprendre l’effet rebond',
          paragraphText:
            "L’effet rebond, ou paradoxe de Jevons :\n" +
            "• **Définition** : un gain d’efficacité peut être annulé par la hausse des usages qu’il provoque.\n" +
            "• **Exemple** : les réseaux consomment moins par gigaoctet, mais la vidéo en haute définition a explosé.\n" +
            "• **Leçon** : l’efficacité ne suffit pas, il faut aussi interroger les usages (sobriété).",
          visualSchema: FIG.rebond,
          exercise: trou(
            `${C3}_p3_q1`,
            "Le phénomène par lequel un gain d’efficacité est annulé par la hausse des usages qu’il provoque s’appelle l’effet ___.",
            ['rebond', 'puits', 'serre', 'réseau'],
            0,
            "L’effet rebond, ou paradoxe de Jevons, montre qu’un appareil plus efficace peut entraîner une consommation totale plus forte.",
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'methode',
          stepBadge: 'Calcul',
          stepTheme: 'Efficacité et volume',
          stepTitle: 'Calculer un effet rebond',
          paragraphText:
            "On multiplie les deux évolutions.\n" +
            "• **Formule** : consommation totale = consommation par unité × volume d’usage.\n" +
            "• **Exemple** : consommation par gigaoctet divisée par 2 (× 0,5), volume multiplié par 3 ; total : 0,5 × 3 = 1,5, soit une hausse de 50 %.",
          visualSchema: FIG.calcRebond,
          formula: {
            name: 'Effet rebond',
            formula: '\\text{consommation totale} = \\text{consommation par unité} \\times \\text{volume d’usage}',
          },
          exercise: qcm(
            `${C3}_p3_q2`,
            "Les nouveaux téléviseurs consomment 40 % d’électricité de moins par heure, mais les ménages les regardent deux fois plus longtemps. Comment évolue leur consommation totale ?",
            ['Elle baisse de 40 %', 'Elle reste identique', 'Elle augmente de 20 %', 'Elle double'],
            2,
            "Consommation par heure × 0,6 et durée × 2 : 0,6 × 2 = 1,2, soit une hausse de 20 % malgré l’appareil plus efficace.",
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'propriete',
          stepBadge: 'Obsolescence',
          stepTheme: 'Trois formes',
          stepTitle: 'Distinguer les trois formes d’obsolescence',
          paragraphText:
            "Un appareil peut devenir obsolète de trois façons.\n" +
            "• **Technique** : une pièce tombe en panne et ne peut pas être remplacée.\n" +
            "• **Logicielle** : les mises à jour ne sont plus compatibles avec l’appareil.\n" +
            "• **Psychologique** : la mode et le marketing poussent à renouveler.\n" +
            "• **Obsolescence programmée** : durée de vie délibérément réduite, un délit dans certains pays.",
          visualSchema: FIG.obsolescence,
          exercise: qcm(
            `${C3}_p3_q3`,
            "Une tablette fonctionne parfaitement, mais sa propriétaire la remplace parce qu’une publicité présente le nouveau modèle comme indispensable. De quelle obsolescence s’agit-il ?",
            ['Technique', 'Logicielle', 'Psychologique', 'Aucune'],
            2,
            "L’appareil marche encore : c’est la mode et le marketing qui poussent au renouvellement, donc une obsolescence psychologique.",
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'exemple',
          stepBadge: 'Application',
          stepTheme: 'Reconnaître les cas',
          stepTitle: 'Reconnaître l’obsolescence technique et logicielle',
          paragraphText:
            "On repère la cause du remplacement.\n" +
            "• **Batterie collée impossible à changer** : obsolescence technique.\n" +
            "• **Application bancaire qui refuse de s’installer sur un vieux système** : obsolescence logicielle.\n" +
            "• **Remèdes** : appareils réparables, pièces détachées disponibles, mises à jour assurées longtemps.",
          visualSchema: FIG.remedes,
          exercise: trou(
            `${C3}_p3_q4`,
            "Un ordinateur en bon état devient inutilisable parce que les nouvelles versions du système ne sont plus compatibles avec lui : c’est une obsolescence ___.",
            ['logicielle', 'technique', 'psychologique', 'naturelle'],
            0,
            "Le matériel fonctionne, mais les mises à jour ne sont plus compatibles : c’est l’obsolescence logicielle.",
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Dématérialiser = vert ?',
          stepTitle: 'Comprendre le paradoxe de la dématérialisation',
          paragraphText:
            "Dématérialiser évite certains impacts mais en déplace d’autres.\n" +
            "• **Ce que l’on évite** : papier, impressions, courrier, déplacements (paiement par mobile), stocks physiques.\n" +
            "• **Ce que l’on déplace** : vers les terminaux et leur fabrication, vers les réseaux et les centres de données, avec des usages multipliés.\n" +
            "• **Règle** : le bilan net doit être calculé, pas supposé.",
          visualSchema: FIG.paradoxe,
          exercise: vraiFaux(
            `${C3}_p3_q5`,
            "Vrai ou faux : remplacer un service papier par un service numérique est toujours meilleur pour l’environnement.",
            false,
            "La dématérialisation déplace des impacts vers les terminaux, les réseaux et les centres de données : son bilan net doit être calculé au cas par cas.",
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'methode',
          stepBadge: 'Bilan net',
          stepTheme: 'Calculer, pas supposer',
          stepTitle: 'Évaluer le bilan net d’un service dématérialisé',
          paragraphText:
            "On compare ce qui est évité et ce qui est ajouté.\n" +
            "• **Exemple : paiement par mobile.** Évité : déplacements vers une agence, papier, transport d’espèces.\n" +
            "• **Ajouté** : fabrication des téléphones, réseaux, serveurs de l’opérateur.\n" +
            "• **Conclusion** : bilan probablement positif si l’on utilise un téléphone déjà possédé ; moins clair si le service pousse à renouveler souvent son téléphone.",
          exercise: qcm(
            `${C3}_p3_q6`,
            "Une administration remplace ses formulaires papier par un site en ligne. Quelle démarche permet de dire si c’est vraiment bénéfique pour l’environnement ?",
            [
              "Supposer que c’est vert puisqu’il n’y a plus de papier",
              "Calculer le bilan net : impacts évités (papier, déplacements) moins impacts ajoutés (serveurs, réseaux, terminaux)",
              "Compter seulement le nombre de pages du site",
              "Demander l’avis des fournisseurs de papier",
            ],
            1,
            "Le bilan net compare les impacts évités et les impacts déplacés : il doit être calculé, pas supposé.",
          ),
        },
        relierStep(
          7,
          'les mécanismes économiques',
          "Chaque mécanisme explique pourquoi l’empreinte du numérique augmente.\nAvant de terminer, vérifie que tu sais relier chaque notion à sa définition, de tête.",
          relier(
            `${C3}_p3_relier`,
            "Mécanismes : relie chaque notion à sa définition.",
            [
              ['Effet rebond', 'Gain d’efficacité annulé par la hausse des usages'],
              ['Obsolescence technique', 'Pièce en panne impossible à remplacer'],
              ['Obsolescence psychologique', 'Mode et marketing poussent à renouveler'],
              ['Dématérialisation', 'Impacts évités mais aussi déplacés'],
            ],
            "L’effet rebond annule les gains d’efficacité, l’obsolescence raccourcit la durée de vie et la dématérialisation déplace les impacts.",
          ),
        ),
      ],
    }),
  ],
};
