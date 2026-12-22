import type { CurriculumChapter } from '../../../../lib/curriculum/types';
import { makePoint, qcm, relier, relierStep, trou, vraiFaux } from '../entd_l2/_helpers';
import { chaines, etoile, processus, relation } from './_figures';

const C1 = 'lmd_srit_l2_oge_ch1';
const C2 = 'lmd_srit_l2_oge_ch2';
const SOURCE = 'SRIT L2 — Organisation et gestion des entreprises';

const FIG = {
  objectifs: chaines(
    'But et objectifs de l’entreprise',
    'Le but (le profit par la création de valeur) se décline en trois objectifs, qui doivent être tenus ensemble.',
    ['Objectif', 'Ce que l’entreprise cherche', 'Exemple'],
    [
      ['Économique', 'satisfaire les besoins\ndes clients', 'un logiciel fiable,\nlivré à temps'],
      ['Social', 'emplois, conditions\nde travail, cadre de vie', 'recruter, former,\nassurer la sécurité'],
      ['Financier', 'rentabilité et\néquilibre financier', 'couvrir ses coûts,\npayer ses dettes'],
    ],
    ['blue', 'violet', 'green'],
  ),
  parties: relation(
    'Les parties prenantes de l’entreprise',
    'Chaque acteur apporte quelque chose à l’entreprise et en attend quelque chose : leurs attentes peuvent s’opposer.',
    ['Partie prenante', 'Place', 'Elle apporte', 'Elle attend'],
    [
      ['Actionnaires, associés', 'interne', 'le capital (argent ou nature)', 'dividendes, valeur des titres'],
      ['Direction générale', 'interne', 'objectifs, politique, stratégie', 'résultats, pouvoir'],
      ['Cadres', 'interne', 'réflexion, encadrement des équipes', 'carrière, responsabilités'],
      ['Salariés de base', 'interne', 'le travail d’exécution', 'salaire, sécurité de l’emploi'],
      ['Clients', 'externe', 'le chiffre d’affaires', 'qualité, prix, service'],
      ['Fournisseurs', 'externe', 'biens et services achetés', 'être payés à temps'],
      ['Banquiers', 'externe', 'dépôts, crédits', 'intérêts, remboursement'],
      ['Pouvoirs publics', 'externe', 'lois, infrastructures', 'impôts, respect des règles'],
      ['Syndicats', 'externe', 'représentation des salariés', 'droits et intérêts des salariés'],
      ['Ordres, chambres', 'externe', 'règles, formation, appui', 'respect de la profession'],
    ],
  ),
  production: chaines(
    'L’entreprise, unité de production',
    'Les facteurs de production ne servent à rien seuls : c’est leur combinaison qui crée les produits et la valeur ajoutée.',
    ['Intrants (inputs)', 'Combinaison', 'Extrants (outputs)'],
    [
      ['travail manuel\nou intellectuel', 'organisation\nde la production', 'biens\n(produits matériels)'],
      ['capital fixe\n(machines, serveurs)', 'savoir-faire\n(capital humain)', 'services\n(produits immatériels)'],
      ['capital circulant\net capital financier', 'transformation', 'valeur ajoutée\ncréée'],
    ],
    ['orange', 'blue', 'green'],
  ),
  repartition: relation(
    'La répartition de la valeur ajoutée (exemple, en millions de F CFA)',
    'Chiffre d’affaires 120 − consommations intermédiaires 70 = valeur ajoutée 50, partagée entre ceux qui ont contribué à la produire.',
    ['Bénéficiaire', 'Ce qu’il reçoit', 'Montant'],
    [
      ['Salariés', 'salaires', '28'],
      ['Organismes sociaux', 'cotisations sociales', '5'],
      ['État, collectivités', 'impôts et taxes', '4'],
      ['Prêteurs', 'intérêts', '3'],
      ['Associés', 'dividendes', '4'],
      ['Entreprise', 'autofinancement (amortissements, réserves)', '6'],
      ['Total', 'valeur ajoutée', '50'],
    ],
  ),
  approches: etoile(
    'Cinq façons d’analyser l’entreprise',
    'L’approche économique et sociale regarde la même entreprise sous cinq angles complémentaires.',
    'L’entreprise',
    [
      { label: 'unité de production', color: 'blue' },
      { label: 'unité de répartition', color: 'green' },
      { label: 'système', color: 'violet' },
      { label: 'centre de décision', color: 'orange' },
      { label: 'cellule sociale', color: 'slate' },
    ],
  ),
  regulation: processus(
    'L’entreprise, système organisé et régulé',
    'Le centre de commande fixe les buts, les unités agissent, les résultats sont comparés aux buts et l’on corrige.',
    {
      direction: 'vertical',
      steps: [
        { label: 'Buts fixés par la direction (profit, croissance…)', kind: 'start', color: 'blue' },
        { label: 'Les unités agissent, reliées par des flux (ordres, informations, argent)', kind: 'process', color: 'violet' },
        { label: 'Résultats mesurés', kind: 'process', color: 'green' },
        { label: 'Résultats conformes aux buts ?', kind: 'decision', color: 'orange', branchLabel: 'non : décision corrective' },
        { label: 'On poursuit et l’on fixe de nouveaux buts', kind: 'end', color: 'slate' },
      ],
    },
  ),
  culture: etoile(
    'Les éléments de la culture d’entreprise',
    'Une mémoire collective faite de cinq éléments, partagés par les membres de l’entreprise.',
    'Culture d’entreprise',
    [
      { label: 'héros', color: 'blue' },
      { label: 'mythes', color: 'violet' },
      { label: 'valeurs', color: 'green' },
      { label: 'symboles et rites', color: 'orange' },
      { label: 'interdits et tabous', color: 'slate' },
    ],
  ),
  cultureEx: relation(
    'Les éléments de la culture, avec des exemples',
    'Chaque élément se repère par des faits concrets observés dans l’entreprise.',
    ['Élément', 'Ce que c’est', 'Exemple'],
    [
      ['Héros', 'modèle auquel on s’identifie', 'le fondateur, un pionnier de l’entreprise'],
      ['Mythes', 'anecdotes et maximes qui durent', 'le récit du premier grand contrat'],
      ['Valeurs', 'croyances partagées qui guident la conduite', 'éthique, rigueur, esprit d’équipe'],
      ['Symboles et rites', 'pratiques habituelles, codes, coutumes', 'uniforme, fête de fin d’année'],
      ['Interdits et tabous', 'pratiques proscrites pour l’image', 'tenue ou langage déplacés'],
    ],
  ),
  identite: relation(
    'Les éléments et les fonctions de l’identité',
    'L’identité est ce qui rend l’entreprise unique et reconnaissable, à l’intérieur comme à l’extérieur.',
    ['Éléments de l’identité', 'Fonctions de l’identité'],
    [
      ['le logo (logotype)', 'publicité : faire connaître'],
      ['les codes graphiques (couleurs, typographie)', 'prestige : affirmer ses capacités'],
      ['les locaux et les équipements', 'différenciation : se distinguer des concurrents'],
      ['les dirigeants et les produits', 'fierté et motivation des membres'],
    ],
  ),
  projet: chaines(
    'De la culture au projet d’entreprise',
    'La culture (ce que l’on partage) forge l’identité (ce qui nous distingue) ; le projet s’appuie sur elles pour tracer l’avenir.',
    ['Culture', 'Identité', 'Projet'],
    [
      ['valeurs, croyances,\npratiques partagées', 'caractères qui font\nla spécificité', 'ambitions et moyens\npour l’avenir'],
      ['vécue à l’intérieur', 'visible au-dehors', 'écrite dans\nun document'],
    ],
    ['violet', 'blue', 'green'],
  ),
  projetBilan: relation(
    'Intérêts et limites du projet d’entreprise',
    'Un projet utile est partagé par tous et réaliste.',
    ['Intérêts', 'Limites'],
    [
      ['modèle les attitudes et les comportements', 'exige l’adhésion de tous les salariés'],
      ['renforce la cohésion et la motivation', 'peut être irréaliste en pratique'],
      ['facilite le brassage des cultures lors d’une fusion', 'reste lettre morte s’il n’est pas suivi'],
    ],
  ),
};

export const OGE_CH1: CurriculumChapter = {
  id: C1,
  subjectId: 'lmd_oge',
  gradeLevel: 'lmd_srit_l2',
  order: 1,
  title: 'Chapitre 1 — Présentation de l’entreprise',
  summary:
    'Définir l’entreprise, son but et ses objectifs, identifier ses parties prenantes, puis l’analyser comme unité de production et de répartition de la valeur ajoutée, comme système, comme centre de décision et comme cellule sociale.',
  contentVersion: 2,
  source: `${SOURCE}, chapitre 1`,
  points: [
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C1}_p1`,
      order: 1,
      title: 'Définition, but et objectifs de l’entreprise',
      summary: 'Définir l’entreprise, distinguer biens et services, énoncer son but et ses trois objectifs (économique, social, financier) et repérer leurs tensions.',
      conceptExplanation:
        "L’**entreprise** est une **unité économique autonome** qui réunit des moyens **humains, matériels, financiers et technologiques** pour **produire des biens ou des services** destinés à être **vendus sur un marché** afin d’en tirer un **profit**. Elle combine essentiellement deux facteurs : le **capital** et le **travail**.\n\n" +
        "Un **bien** est un produit matériel (un ordinateur, un routeur) ; un **service** est un produit **immatériel** (une maintenance, une formation, un hébergement de site).\n\n" +
        "Ce qui distingue l’entreprise d’une administration, c’est la **vente sur un marché** : un service public gratuit, financé par l’impôt, n’est pas une entreprise.\n\n" +
        "**But** : l’entrepreneur doit assurer la **survie** puis le **développement** de l’entreprise. Le but est de **faire des profits par la création de valeur, en satisfaisant la clientèle** : sans clients satisfaits, pas de ventes, donc pas de profit.\n\n" +
        "**Trois objectifs** :\n" +
        "• **économique** : satisfaire les besoins des clients ;\n" +
        "• **social** : créer des emplois, améliorer les conditions morales et matérielles des travailleurs et le cadre de vie des consommateurs ;\n" +
        "• **financier** : assurer la **rentabilité** (gagner plus que l’on dépense) et l’**équilibre financier** (pouvoir payer ses dettes à l’échéance).\n\n" +
        "Ces objectifs peuvent **se contredire** : augmenter les salaires sert l’objectif social mais pèse sur la rentabilité ; augmenter les prix sert la rentabilité mais peut faire fuir les clients. La direction doit **arbitrer**.",
      keyRule:
        'Entreprise = unité économique autonome qui combine capital et travail pour produire des biens ou des services vendus sur un marché, avec un profit. But : profit par la création de valeur et la satisfaction des clients. Objectifs : économique, social, financier (parfois en conflit).',
      workedExample: {
        title: 'Une jeune entreprise de maintenance informatique',
        statement:
          'Trois techniciens créent une société qui dépanne et entretient les ordinateurs des PME de leur ville, contre un abonnement mensuel. Identifier ce qu’elle produit, ses moyens et ses trois objectifs.',
        methodSteps: [
          'Ce qu’elle produit : un **service** (la maintenance), vendu sur un marché (les PME) contre un abonnement : c’est bien une entreprise.',
          'Ses moyens : humains (les techniciens), matériels (outils, véhicule, pièces), financiers (apports, crédit), technologiques (logiciels de diagnostic).',
          'Objectif économique : dépanner vite et bien ; objectif social : créer des emplois et former ses techniciens ; objectif financier : que les abonnements couvrent les coûts et dégagent un bénéfice.',
        ],
        conclusion: 'Les trois objectifs se tiennent : des clients satisfaits renouvellent l’abonnement, ce qui assure la rentabilité et permet d’embaucher.',
        visualSchema: FIG.objectifs,
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Entreprise',
          stepTitle: 'Une unité économique autonome',
          paragraphText:
            '• Elle réunit des moyens humains, matériels, financiers et technologiques.\n' +
            '• Elle produit des biens ou des services **vendus sur un marché**.\n' +
            '• Elle cherche un profit en combinant capital et travail.',
          exercise: qcm(
            'lmd_srit_l2_oge_ch1_p1_q1',
            'Laquelle de ces organisations n’est pas une entreprise au sens du cours ?',
            [
              'Un service public qui délivre gratuitement des actes d’état civil, financé par l’impôt',
              'Une société qui vend des abonnements d’hébergement de sites web',
              'Un atelier qui assemble et vend des ordinateurs',
              'Un cabinet qui facture des audits de sécurité informatique',
            ],
            0,
            'L’entreprise vend sa production sur un marché pour en tirer un profit ; un service public gratuit financé par l’impôt ne vend rien.',
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Production',
          stepTitle: 'Biens et services',
          paragraphText:
            '• **Bien** : produit matériel (un serveur, un téléphone).\n' +
            '• **Service** : produit immatériel (une maintenance, un conseil).\n' +
            '• Les deux se vendent sur un marché.',
          exercise: trou(
            'lmd_srit_l2_oge_ch1_p1_q2',
            'Une formation en cybersécurité vendue à une banque est un ___.',
            ['service', 'bien matériel', 'capital fixe', 'impôt'],
            0,
            'La formation ne se touche pas : c’est un produit immatériel, donc un service.',
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'But',
          stepTitle: 'Le profit par la création de valeur',
          paragraphText:
            '• D’abord survivre, ensuite se développer.\n' +
            '• Le profit vient de la valeur créée **et** de la satisfaction des clients.\n' +
            '• Sans clients satisfaits, pas de ventes, donc pas de profit.',
          exercise: vraiFaux(
            'lmd_srit_l2_oge_ch1_p1_q3',
            'Selon le cours, l’entreprise peut faire durablement du profit sans se soucier de la satisfaction de ses clients.',
            false,
            'Le but est de faire des profits par la création de valeur tout en satisfaisant la clientèle : un client mécontent ne rachète pas.',
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Objectifs',
          stepTitle: 'Classer un objectif',
          paragraphText:
            '• Il s’agit des clients et de leurs besoins → **économique**.\n' +
            '• Il s’agit des salariés, de l’emploi, du cadre de vie → **social**.\n' +
            '• Il s’agit de rentabilité ou de dettes → **financier**.',
          visualSchema: FIG.objectifs,
          exercise: qcm(
            'lmd_srit_l2_oge_ch1_p1_q4',
            'Une entreprise forme gratuitement ses techniciens et améliore la sécurité de leurs postes de travail. Quel objectif poursuit-elle d’abord ?',
            ['L’objectif social', 'L’objectif financier', 'L’objectif économique', 'Aucun objectif de l’entreprise'],
            0,
            'Former les salariés et améliorer leurs conditions de travail relève des conditions morales et matérielles des travailleurs : objectif social.',
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Profit',
          stepTitle: 'Chiffre d’affaires n’est pas profit',
          paragraphText:
            '• Le **chiffre d’affaires** est le total des ventes.\n' +
            '• Le **profit** est ce qui reste après avoir payé toutes les charges.\n' +
            '• Une entreprise peut beaucoup vendre et perdre de l’argent.',
          exercise: qcm(
            'lmd_srit_l2_oge_ch1_p1_q5',
            'Une entreprise vend pour 80 millions de F CFA dans l’année et ses charges totales s’élèvent à 85 millions. Que peut-on dire ?',
            [
              'Elle a un chiffre d’affaires important mais elle fait une perte de 5 millions',
              'Elle fait un profit de 80 millions',
              'Elle fait un profit de 5 millions',
              'Son objectif financier est atteint',
            ],
            0,
            '80 − 85 = −5 : les ventes ne couvrent pas les charges, l’objectif financier (rentabilité) n’est pas atteint.',
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'exemple',
          stepBadge: 'Exemple',
          stepTheme: 'Arbitrage',
          stepTitle: 'Des objectifs qui se contredisent',
          paragraphText:
            '• Hausse des salaires : bon pour le social, coûteux pour le financier.\n' +
            '• Hausse des prix : bon pour la rentabilité, risqué pour les clients.\n' +
            '• La direction arbitre entre ces objectifs.',
          exercise: qcm(
            'lmd_srit_l2_oge_ch1_p1_q6',
            'Une PME augmente fortement ses prix pour améliorer sa rentabilité, au risque de perdre des clients. Quels objectifs entrent en conflit ?',
            ['Financier et économique', 'Social et financier', 'Social et économique', 'Aucun : ils vont toujours ensemble'],
            0,
            'La rentabilité (financier) progresse, mais les clients risquent d’être moins satisfaits (économique).',
          ),
        },
        relierStep(
          7,
          'l’entreprise',
          'Associe chaque notion à sa définition.',
          relier(
            'lmd_srit_l2_oge_ch1_p1_q7',
            'Relie chaque notion à sa définition.',
            [
              ['Entreprise', 'unité autonome qui produit pour vendre'],
              ['Service', 'produit immatériel'],
              ['Objectif financier', 'rentabilité et équilibre financier'],
              ['Objectif social', 'emplois et conditions de travail'],
            ],
            'Ces quatre notions ouvrent tout le cours d’organisation des entreprises.',
          ),
        ),
      ],
    }),
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C1}_p2`,
      order: 2,
      title: 'Les parties prenantes de l’entreprise',
      summary: 'Distinguer les parties prenantes internes (actionnaires, direction, cadres, salariés) et externes (clients, fournisseurs, banquiers, pouvoirs publics, syndicats, ordres et chambres), leurs apports et leurs attentes.',
      conceptExplanation:
        "Une **partie prenante** est une personne ou un groupe qui **influence** l’entreprise ou qui est **touché** par ses décisions. On distingue les acteurs internes et externes.\n\n" +
        "**Parties prenantes internes**\n" +
        "• Les **actionnaires** (ou associés) : personnes physiques ou morales qui apportent le **capital**, en argent ou en nature (un local, un brevet).\n" +
        "• La **direction générale** : elle règle le fonctionnement de l’entreprise en fixant les **objectifs**, la **politique** et la **stratégie**.\n" +
        "• Les **cadres** : entre la direction et les salariés de base, ils mobilisent la **réflexion** et des connaissances particulières pour **diriger des équipes**.\n" +
        "• Les **salariés de base** : ils **exécutent** les tâches confiées par les cadres et la direction.\n\n" +
        "**Parties prenantes externes**\n" +
        "• Les **clients** achètent les biens ou les services ; les **fournisseurs** livrent ce dont l’entreprise a besoin.\n" +
        "• Les **banquiers** gardent ses fonds et lui prêtent de l’argent (emprunts).\n" +
        "• Les **pouvoirs publics** font respecter l’intérêt général par la loi, les formalités administratives et l’impôt.\n" +
        "• Les **syndicats** représentent et défendent les intérêts des salariés auprès de la direction.\n" +
        "• Les **groupements professionnels** : les **ordres** (médecins, avocats, experts-comptables, géomètres) gèrent l’**accès à la profession**, veillent à la **déontologie** et défendent leurs membres ; les **chambres de commerce et d’industrie** et les **chambres de métiers**, dont les membres sont **élus par leurs pairs**, assurent la **formation** de leurs adhérents et les aident dans leurs démarches.\n\n" +
        "Chaque partie prenante attend quelque chose : dividendes, salaires, prix bas, paiement rapide, impôts. Ces attentes **s’opposent** souvent ; la direction cherche un équilibre qui garantit la survie de l’entreprise.",
      keyRule:
        'Internes : actionnaires (capital), direction générale (objectifs, stratégie), cadres (encadrement), salariés (exécution). Externes : clients, fournisseurs, banquiers, pouvoirs publics, syndicats, ordres et chambres consulaires. Leurs attentes peuvent s’opposer.',
      workedExample: {
        title: 'Classer les acteurs d’une société de services numériques',
        statement:
          'Une société de développement d’applications a trois associés, un directeur général, deux chefs de projet, huit développeurs. Elle a un découvert à sa banque, achète ses licences à un éditeur et ses développeurs sont adhérents d’un syndicat. Classer ces acteurs.',
        methodSteps: [
          'Internes : les trois associés (actionnaires), le directeur général (direction), les deux chefs de projet (cadres), les huit développeurs (salariés de base).',
          'Externes : la banque (banquier), l’éditeur de licences (fournisseur), le syndicat (représentation des salariés), et bien sûr les clients qui commandent les applications.',
          'Les pouvoirs publics interviennent aussi : impôts, déclarations sociales, respect du droit du travail.',
        ],
        conclusion: 'Le tableau des parties prenantes permet ensuite de repérer les attentes de chacun et les conflits possibles.',
        visualSchema: FIG.parties,
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Acteurs',
          stepTitle: 'Qu’est-ce qu’une partie prenante ?',
          paragraphText:
            '• Un acteur qui influence l’entreprise ou subit ses décisions.\n' +
            '• **Interne** : il fait partie de l’entreprise.\n' +
            '• **Externe** : il est en relation avec elle depuis l’extérieur.',
          visualSchema: FIG.parties,
          exercise: qcm(
            'lmd_srit_l2_oge_ch1_p2_q1',
            'Lequel de ces acteurs est une partie prenante interne ?',
            ['Un cadre chef de projet', 'Un client', 'Un fournisseur de licences', 'Une banque'],
            0,
            'Le cadre fait partie de l’entreprise ; clients, fournisseurs et banques sont des acteurs externes.',
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Internes',
          stepTitle: 'Quatre acteurs internes',
          paragraphText:
            '• **Actionnaires** : apportent le capital.\n' +
            '• **Direction générale** : objectifs, politique, stratégie.\n' +
            '• **Cadres** : réfléchissent et dirigent des équipes.\n' +
            '• **Salariés de base** : exécutent les tâches.',
          exercise: trou(
            'lmd_srit_l2_oge_ch1_p2_q2',
            'Celui qui fixe les objectifs, la politique et la stratégie de l’entreprise est ___.',
            ['la direction générale', 'le syndicat', 'le fournisseur', 'la chambre de commerce'],
            0,
            'C’est le rôle de la direction générale ; les cadres déclinent ensuite ces choix dans leurs équipes.',
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Externes',
          stepTitle: 'Les acteurs externes',
          paragraphText:
            '• Clients et fournisseurs : les échanges marchands.\n' +
            '• Banquiers : dépôts et crédits.\n' +
            '• Pouvoirs publics : lois, formalités, impôts.\n' +
            '• Syndicats : défense des salariés.',
          exercise: qcm(
            'lmd_srit_l2_oge_ch1_p2_q3',
            'Quel acteur externe met des emprunts à la disposition de l’entreprise pour financer ses activités ?',
            ['Le banquier', 'Le client', 'Le syndicat', 'L’ordre professionnel'],
            0,
            'Le banquier garde les fonds de l’entreprise et lui accorde des crédits.',
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Groupements',
          stepTitle: 'Ordre ou chambre consulaire ?',
          paragraphText:
            '• **Ordre** : une profession réglementée ; accès, déontologie, défense des membres.\n' +
            '• **Chambre** de commerce, d’industrie ou de métiers : membres élus par leurs pairs ; formation et aide aux démarches.',
          exercise: qcm(
            'lmd_srit_l2_oge_ch1_p2_q4',
            'Un organisme décide qui peut exercer comme expert-comptable et sanctionne ceux qui manquent aux règles de la profession. Qu’est-ce que c’est ?',
            ['Un ordre professionnel', 'Une chambre de commerce', 'Un syndicat de salariés', 'Un fournisseur'],
            0,
            'Gérer l’accès à une profession et faire respecter sa déontologie est le rôle d’un ordre.',
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Conflits',
          stepTitle: 'Des attentes qui s’opposent',
          paragraphText:
            '• Actionnaires : plus de dividendes.\n' +
            '• Salariés : plus de salaires.\n' +
            '• Clients : des prix plus bas.\n' +
            '• Tout ne peut pas augmenter en même temps.',
          exercise: vraiFaux(
            'lmd_srit_l2_oge_ch1_p2_q5',
            'Les attentes des différentes parties prenantes sont toujours compatibles entre elles.',
            false,
            'Le bénéfice se partage : ce qui va aux dividendes ne va pas aux salaires ni à la baisse des prix. La direction arbitre.',
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'exemple',
          stepBadge: 'Exemple',
          stepTheme: 'Arbitrage',
          stepTitle: 'Le rôle de la direction',
          paragraphText:
            '• Écouter chaque partie prenante.\n' +
            '• Chercher un équilibre acceptable.\n' +
            '• Garder en tête la survie de l’entreprise.',
          exercise: qcm(
            'lmd_srit_l2_oge_ch1_p2_q6',
            'Le syndicat demande une hausse des salaires ; les actionnaires réclament un dividende plus élevé. Que doit faire la direction générale ?',
            [
              'Arbitrer entre ces attentes en préservant la survie de l’entreprise',
              'Satisfaire toujours les actionnaires en premier',
              'Satisfaire toujours le syndicat en premier',
              'Ignorer les deux demandes',
            ],
            0,
            'La direction concilie les intérêts des parties prenantes ; aucune ne l’emporte automatiquement.',
          ),
        },
        relierStep(
          7,
          'les parties prenantes',
          'Associe chaque acteur à ce qu’il attend de l’entreprise.',
          relier(
            'lmd_srit_l2_oge_ch1_p2_q7',
            'Relie chaque acteur à son attente principale.',
            [
              ['Actionnaire', 'des dividendes'],
              ['Salarié', 'un salaire et un emploi stable'],
              ['Banquier', 'des intérêts et le remboursement'],
              ['Pouvoirs publics', 'impôts et respect des lois'],
            ],
            'Connaître ces attentes aide à comprendre les décisions de la direction.',
          ),
        ),
      ],
    }),
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C1}_p3`,
      order: 3,
      title: 'Unité de production et unité de répartition',
      summary: 'Classer les facteurs de production (travail, capital financier, technique fixe ou circulant, humain), calculer la valeur ajoutée et la répartir entre salariés, État, prêteurs, associés et autofinancement.',
      conceptExplanation:
        "L’analyse **économique et sociale** voit l’entreprise sous cinq angles ; les deux premiers sont la production et la répartition.\n\n" +
        "**Unité de production** : l’entreprise transforme des **intrants** (inputs) en **extrants** (outputs).\n" +
        "• Le **travail**, manuel ou intellectuel, fourni par le personnel.\n" +
        "• Le **capital**, en trois catégories : le **capital financier** (l’argent disponible) ; le **capital technique**, qui comprend le **capital fixe** (équipements durables qui servent plusieurs fois : bâtiments, machines, ordinateurs, serveurs) et le **capital circulant** ou **consommations intermédiaires** (biens et services détruits ou incorporés dans la production : matières premières, produits semi-finis, énergie, transport, publicité) ; le **capital humain** (le savoir-faire et la culture de l’entreprise).\n" +
        "• Les **extrants** sont les biens et les services produits.\n\n" +
        "Seuls, les facteurs ne servent à rien : c’est leur **combinaison** qui crée des produits vendus à un prix couvrant au moins leur coût de revient.\n\n" +
        "**La valeur ajoutée (VA)** est la richesse créée par l’entreprise :\n" +
        "VA = production (en pratique, le chiffre d’affaires) − consommations intermédiaires.\n\n" +
        "**Unité de répartition** : la VA est partagée entre ceux qui ont contribué à la produire :\n" +
        "• les **salariés** reçoivent des **salaires** ; les **organismes sociaux**, des **cotisations** ;\n" +
        "• l’**État** et les **collectivités** reçoivent des **impôts et taxes** ;\n" +
        "• les **prêteurs** reçoivent des **intérêts** ; les **associés**, des **dividendes** ;\n" +
        "• ce que l’entreprise garde (amortissements et bénéfices mis en réserve) forme l’**autofinancement**, qui finance ses investissements futurs.",
      keyRule:
        'Intrants : travail + capital (financier, technique fixe ou circulant, humain) → extrants (biens, services). VA = production − consommations intermédiaires. Répartition : salaires, cotisations, impôts, intérêts, dividendes, autofinancement.',
      workedExample: {
        title: 'Calculer et répartir une valeur ajoutée',
        statement:
          'Une entreprise de fabrication de cartes électroniques réalise un chiffre d’affaires de 120 millions de F CFA. Elle a acheté pour 70 millions de composants, d’énergie et de transport. Elle verse 28 millions de salaires, 5 de cotisations sociales, 4 d’impôts, 3 d’intérêts et 4 de dividendes. Calculer la VA et l’autofinancement.',
        methodSteps: [
          'Consommations intermédiaires : composants, énergie, transport = 70 millions.',
          'VA = 120 − 70 = **50 millions**.',
          'Parts déjà distribuées : 28 + 5 + 4 + 3 + 4 = 44 millions.',
          'Autofinancement = 50 − 44 = **6 millions**, gardés pour investir.',
        ],
        conclusion: 'La VA mesure la richesse créée ; les salaires n’en sont pas déduits avant : ils en sont une part.',
        visualSchema: FIG.repartition,
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Production',
          stepTitle: 'Intrants et extrants',
          paragraphText:
            '• **Intrants** : les facteurs de production (travail, capital).\n' +
            '• **Extrants** : les biens et services produits.\n' +
            '• L’entreprise transforme les uns en autres.',
          visualSchema: FIG.production,
          exercise: qcm(
            'lmd_srit_l2_oge_ch1_p3_q1',
            'Dans un atelier qui assemble et vend des ordinateurs, lequel est un extrant ?',
            [
              'Les ordinateurs assemblés vendus aux clients',
              'Les cartes mères achetées aux fournisseurs',
              'Le travail des techniciens',
              'L’électricité consommée par l’atelier',
            ],
            0,
            'L’extrant est ce qui sort du processus pour être vendu ; cartes mères, travail et électricité sont des intrants.',
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Capital',
          stepTitle: 'Capital fixe ou circulant ?',
          paragraphText:
            '• **Fixe** : sert plusieurs fois (machine, bâtiment, serveur).\n' +
            '• **Circulant** : consommé ou incorporé dans le produit (matières, énergie, transport).\n' +
            '• **Humain** : savoir-faire et culture de l’entreprise.',
          exercise: trou(
            'lmd_srit_l2_oge_ch1_p3_q2',
            'Pour une imprimerie, le papier et l’encre utilisés dans les livres sont du ___.',
            ['capital circulant', 'capital fixe', 'capital humain', 'capital social'],
            0,
            'Le papier et l’encre disparaissent dans le produit : ce sont des consommations intermédiaires, donc du capital circulant.',
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Valeur ajoutée',
          stepTitle: 'Calculer la valeur ajoutée',
          paragraphText:
            '• Repérer les consommations intermédiaires (achats consommés, services extérieurs).\n' +
            '• Les retrancher de la production vendue.\n' +
            '• Ne pas retrancher les salaires.',
          formula: { name: 'Valeur ajoutée (P : production vendue, CI : consommations intermédiaires)', formula: '\\text{VA} = P - \\text{CI}' },
          exercise: qcm(
            'lmd_srit_l2_oge_ch1_p3_q3',
            'Une entreprise vend pour 45 millions de F CFA ; ses achats de matières et de services extérieurs s’élèvent à 27 millions. Quelle est sa valeur ajoutée ?',
            ['18 millions', '72 millions', '27 millions', '45 millions'],
            0,
            'VA = 45 − 27 = 18 millions de F CFA.',
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Répartition',
          stepTitle: 'Qui reçoit quoi ?',
          paragraphText:
            '• Salariés → salaires ; organismes sociaux → cotisations.\n' +
            '• État et collectivités → impôts et taxes.\n' +
            '• Prêteurs → intérêts ; associés → dividendes.\n' +
            '• Entreprise → autofinancement.',
          visualSchema: FIG.repartition,
          exercise: qcm(
            'lmd_srit_l2_oge_ch1_p3_q4',
            'Les intérêts que l’entreprise verse chaque année sur son emprunt rémunèrent :',
            ['les prêteurs', 'les associés', 'les salariés', 'l’État'],
            0,
            'Les intérêts sont la part de la VA qui revient à ceux qui ont prêté de l’argent ; les associés reçoivent des dividendes.',
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Confusions',
          stepTitle: 'Chiffre d’affaires, VA et salaires',
          paragraphText:
            '• Le chiffre d’affaires inclut ce que l’on a acheté aux autres.\n' +
            '• La VA n’en garde que la richesse créée.\n' +
            '• Les salaires sont **une part de la VA**, pas une consommation intermédiaire.',
          exercise: vraiFaux(
            'lmd_srit_l2_oge_ch1_p3_q5',
            'Les salaires versés au personnel font partie des consommations intermédiaires.',
            false,
            'Les consommations intermédiaires sont des achats aux autres entreprises ; les salaires rémunèrent le travail et sont prélevés sur la VA.',
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'exemple',
          stepBadge: 'Exemple',
          stepTheme: 'Autofinancement',
          stepTitle: 'Ce qui reste à l’entreprise',
          paragraphText:
            '• Additionner toutes les parts versées.\n' +
            '• Les retrancher de la VA.\n' +
            '• Le reste finance les investissements de demain.',
          exercise: qcm(
            'lmd_srit_l2_oge_ch1_p3_q6',
            'Une entreprise crée une valeur ajoutée de 30 millions de F CFA. Elle verse 18 millions de salaires et cotisations, 4 millions d’impôts, 2 millions d’intérêts et 3 millions de dividendes. Quel est son autofinancement ?',
            ['3 millions', '27 millions', '6 millions', '12 millions'],
            0,
            '18 + 4 + 2 + 3 = 27 millions distribués ; 30 − 27 = 3 millions restent dans l’entreprise.',
          ),
        },
        relierStep(
          7,
          'la répartition',
          'Associe chaque bénéficiaire à sa part de valeur ajoutée.',
          relier(
            'lmd_srit_l2_oge_ch1_p3_q7',
            'Relie chaque bénéficiaire à ce qu’il reçoit.',
            [
              ['Salariés', 'salaires'],
              ['État', 'impôts et taxes'],
              ['Prêteurs', 'intérêts'],
              ['Associés', 'dividendes'],
            ],
            'Ce qui n’est versé à personne reste dans l’entreprise : c’est l’autofinancement.',
          ),
        ),
      ],
    }),
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C1}_p4`,
      order: 4,
      title: 'Système, centre de décision et cellule sociale',
      summary: 'Montrer que l’entreprise est un système ouvert, organisé et finalisé, un centre de décision autonome et une cellule sociale qui remplit une fonction économique et une fonction sociale.',
      conceptExplanation:
        "**L’entreprise est un système**, c’est-à-dire un ensemble d’éléments reliés qui poursuit des buts.\n" +
        "• **Système ouvert** : elle est en relation avec son **environnement**. Elle y puise des ressources et des informations, échange avec lui et évolue avec lui. Elle subit des **contraintes** (clients, fournisseurs, État, conjoncture) mais **agit** aussi sur lui par ses produits, sa communication, ses choix stratégiques.\n" +
        "• **Système organisé et régulé** : elle est structurée autour d’un **centre de commande** (le dirigeant, l’équipe dirigeante). Ses unités (commerciales, de production, administratives) sont reliées par des **flux** : ordres, consignes, informations, financements. Les résultats sont comparés aux buts et l’on corrige les écarts : c’est la **régulation**.\n" +
        "• **Système finalisé** : elle est créée pour atteindre des **buts** (profit, croissance, indépendance, légitimité sociale), qui guident ses choix.\n\n" +
        "Ses objectifs : assurer sa **pérennité**, augmenter ses **parts de marché**, optimiser la **rentabilité** des capitaux investis, développer son **autonomie** et sa **flexibilité**, accroître le **bien-être** de ses dirigeants et de ses salariés.\n\n" +
        "**Centre de décision** : l’entreprise est **autonome** ; elle **fixe ses objectifs** et **choisit ses moyens**. Décider lui permet de s’adapter à son environnement : saisir les **opportunités**, réduire les **menaces**.\n\n" +
        "**Cellule sociale** : l’entreprise est une **communauté humaine** qui doit satisfaire les besoins de ses membres pour garder un bon climat de travail : conditions de travail (rémunération, poste commode, règlement intérieur adapté), **statut et stabilité** de l’emploi, **prestations sociales** (transport, soins, aide à la scolarité des enfants…). Elle remplit deux fonctions envers son personnel :\n" +
        "• une **fonction économique** : un **revenu** pour vivre ;\n" +
        "• une **fonction sociale** : être **motivé**, communiquer, se sentir **utile**, employer ses capacités.",
      keyRule:
        'Système ouvert (échange avec l’environnement), organisé et régulé (centre de commande, flux, correction des écarts), finalisé (des buts). Centre de décision : fixe ses objectifs et ses moyens. Cellule sociale : fonction économique (revenu) et fonction sociale (motivation, utilité).',
      workedExample: {
        title: 'Lire une entreprise avec les approches du cours',
        statement:
          'Un opérateur d’accès à internet constate que ses abonnés partent chez un concurrent moins cher. La direction décide de lancer une offre à bas prix, réorganise son service client et crée une cantine pour ses techniciens. Repérer les approches.',
        methodSteps: [
          'Système ouvert : la concurrence (environnement) agit sur l’entreprise, qui réagit par une nouvelle offre.',
          'Système régulé : les résultats (départs d’abonnés) sont comparés aux buts, puis on corrige (réorganisation).',
          'Centre de décision : la direction choisit elle-même la réponse et les moyens.',
          'Cellule sociale : la cantine répond à un besoin des salariés et améliore le climat de travail.',
        ],
        conclusion: 'Une même situation se lit sous plusieurs angles ; chaque approche éclaire une facette de l’entreprise.',
        visualSchema: FIG.regulation,
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Système',
          stepTitle: 'Un système ouvert',
          paragraphText:
            '• Elle puise ressources et informations dans son environnement.\n' +
            '• Elle subit ses contraintes.\n' +
            '• Elle agit sur lui (produits, communication, stratégie).',
          visualSchema: FIG.approches,
          exercise: qcm(
            'lmd_srit_l2_oge_ch1_p4_q1',
            'Pourquoi dit-on que l’entreprise est un système ouvert ?',
            [
              'Parce qu’elle échange en permanence avec son environnement',
              'Parce que ses portes sont ouvertes au public',
              'Parce que tout le monde peut devenir actionnaire',
              'Parce qu’elle n’a pas de direction',
            ],
            0,
            'Ouvert signifie en relation avec l’extérieur : ressources, informations, clients, concurrents, État.',
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Organisation',
          stepTitle: 'Organisé et régulé',
          paragraphText:
            '• Un centre de commande : le dirigeant ou l’équipe dirigeante.\n' +
            '• Des unités reliées par des **flux**.\n' +
            '• On compare les résultats aux buts et l’on corrige.',
          visualSchema: FIG.regulation,
          exercise: trou(
            'lmd_srit_l2_oge_ch1_p4_q2',
            'Les unités de l’entreprise sont reliées entre elles par des ___ : ordres, consignes, informations, financements.',
            ['flux', 'dividendes', 'tabous', 'marchés'],
            0,
            'Ce sont ces flux qui coordonnent les unités commerciales, de production et administratives.',
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Buts',
          stepTitle: 'Un système finalisé',
          paragraphText:
            '• Créée pour des buts : profit, croissance, indépendance, légitimité sociale.\n' +
            '• Les buts guident les choix.\n' +
            '• Objectifs : pérennité, parts de marché, rentabilité, autonomie, bien-être.',
          exercise: qcm(
            'lmd_srit_l2_oge_ch1_p4_q3',
            'Pourquoi dit-on que l’entreprise est un système finalisé ?',
            [
              'Parce qu’elle est créée pour atteindre des buts qui orientent ses décisions',
              'Parce que sa production est terminée à la fin de chaque journée',
              'Parce qu’elle finit toujours par disparaître',
              'Parce qu’elle vend des produits finis',
            ],
            0,
            'Finalisé vient de « fin » au sens de but : profit, croissance, indépendance…',
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Décision',
          stepTitle: 'Un centre de décision',
          paragraphText:
            '• Elle fixe elle-même ses objectifs.\n' +
            '• Elle choisit les moyens pour les atteindre.\n' +
            '• Décider permet de saisir les opportunités et de réduire les menaces.',
          exercise: vraiFaux(
            'lmd_srit_l2_oge_ch1_p4_q4',
            'L’entreprise est un centre de décision parce qu’elle fixe ses objectifs et choisit les moyens de les atteindre.',
            true,
            'C’est exactement la définition : une organisation autonome qui décide de ses buts et de ses moyens.',
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Cellule sociale',
          stepTitle: 'Deux fonctions à ne pas confondre',
          paragraphText:
            '• **Économique** : un revenu pour subvenir à ses besoins.\n' +
            '• **Sociale** : motivation, communication, sentiment d’être utile.\n' +
            '• Le salaire relève de la première, pas de la seconde.',
          exercise: qcm(
            'lmd_srit_l2_oge_ch1_p4_q5',
            'Un technicien se sent utile, communique avec son équipe et peut employer ses compétences particulières. Quelle fonction de l’entreprise est remplie ?',
            ['La fonction sociale', 'La fonction économique', 'La fonction financière', 'La fonction de répartition'],
            0,
            'Se sentir utile, être motivé et communiquer relève de la fonction sociale ; le revenu relève de la fonction économique.',
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'exemple',
          stepBadge: 'Exemple',
          stepTheme: 'Approches',
          stepTitle: 'Reconnaître l’approche',
          paragraphText:
            '• Production → transformer des intrants.\n' +
            '• Répartition → partager la VA.\n' +
            '• Système, décision, cellule sociale → les trois autres angles.',
          exercise: qcm(
            'lmd_srit_l2_oge_ch1_p4_q6',
            'Une entreprise crée un service de transport pour son personnel et une aide à la scolarité des enfants des salariés. Quelle approche de l’entreprise cette décision illustre-t-elle ?',
            ['La cellule sociale', 'L’unité de production', 'Le système ouvert', 'L’unité de répartition'],
            0,
            'Ce sont des prestations sociales qui répondent aux besoins des membres : l’entreprise comme cellule sociale.',
          ),
        },
        relierStep(
          7,
          'les approches de l’entreprise',
          'Associe chaque approche à son idée clé.',
          relier(
            'lmd_srit_l2_oge_ch1_p4_q7',
            'Relie chaque approche à son idée clé.',
            [
              ['Système ouvert', 'échange avec l’environnement'],
              ['Système finalisé', 'poursuit des buts'],
              ['Centre de décision', 'fixe ses objectifs et ses moyens'],
              ['Cellule sociale', 'communauté humaine à satisfaire'],
            ],
            'Avec la production et la répartition, ces angles forment l’analyse économique et sociale de l’entreprise.',
          ),
        ),
      ],
    }),
  ],
};

export const OGE_CH2: CurriculumChapter = {
  id: C2,
  subjectId: 'lmd_oge',
  gradeLevel: 'lmd_srit_l2',
  order: 2,
  title: 'Chapitre 2 — Culture, identité et projet d’entreprise',
  summary:
    'Définir la culture d’entreprise et ses éléments (héros, mythes, valeurs, symboles, tabous), mesurer son rôle (performance et résistance au changement), décrire l’identité de l’entreprise et construire un projet d’entreprise (mission, plans d’actions, valeurs).',
  contentVersion: 2,
  source: `${SOURCE}, chapitre 2`,
  points: [
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C2}_p1`,
      order: 1,
      title: 'La culture d’entreprise et ses éléments',
      summary: 'Définir la culture d’entreprise et reconnaître ses cinq éléments : héros, mythes, valeurs, symboles et rites, interdits et tabous.',
      conceptExplanation:
        "Le succès d’une entreprise ne dépend pas seulement de ses produits, de ses salariés ou de ses dirigeants : il dépend aussi de sa **culture**, de son **identité** et de son **projet**.\n\n" +
        "La **culture d’entreprise** est un ensemble de **valeurs**, de **croyances** et de **pratiques professionnelles** **partagées** par l’ensemble des membres de l’entreprise. Elle repose sur une **mémoire collective** faite de cinq éléments :\n" +
        "• les **héros** : des **modèles** auxquels chacun peut se repérer ou s’identifier (le fondateur, les pionniers de l’entreprise) ;\n" +
        "• les **mythes** : des **anecdotes** et des **maximes** qui circulent durablement (les circonstances de la création, l’obtention du premier grand marché) ;\n" +
        "• les **valeurs** : des **croyances partagées** qui déterminent un comportement commun (l’éthique, la rigueur, le respect du client, l’esprit d’équipe) ;\n" +
        "• les **symboles** : les **rites** (pratiques habituelles), les **codes de conduite**, les us et coutumes (porter ou non un uniforme, la fête de fin d’année, l’accueil des nouveaux) ;\n" +
        "• les **interdits et tabous** : les pratiques **proscrites** pour ne pas abîmer l’image interne ou externe (une tenue ou un langage déplacés, parler d’un sujet sensible).\n\n" +
        "La culture ne s’écrit pas forcément : elle se **vit** et se **transmet**. Un nouveau salarié la découvre par les récits, les habitudes et ce qui « ne se fait pas ».",
      keyRule:
        'Culture d’entreprise = valeurs, croyances et pratiques partagées par tous les membres. Cinq éléments : héros (modèles), mythes (récits), valeurs (croyances qui guident), symboles et rites (pratiques, codes), interdits et tabous (ce qui est proscrit).',
      workedExample: {
        title: 'Repérer la culture d’une entreprise de logiciels',
        statement:
          'Dans une entreprise de logiciels, on raconte souvent que le fondateur a codé la première version dans sa chambre. Chaque vendredi, l’équipe présente ce qu’elle a livré. « Le client d’abord » est affiché partout. On ne critique jamais un collègue devant un client. Classer ces faits.',
        methodSteps: [
          'Le fondateur, modèle admiré : un **héros**. Le récit de la chambre : un **mythe**.',
          'La présentation du vendredi : un **rite** (symbole).',
          '« Le client d’abord » : une **valeur**.',
          'Ne jamais critiquer un collègue devant un client : un **interdit**.',
        ],
        conclusion: 'Les cinq éléments sont présents : la culture se lit dans des faits très concrets.',
        visualSchema: FIG.cultureEx,
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Culture',
          stepTitle: 'Une culture partagée',
          paragraphText:
            '• Des valeurs, des croyances et des pratiques professionnelles.\n' +
            '• **Partagées** par l’ensemble des membres.\n' +
            '• Elles reposent sur une mémoire collective.',
          visualSchema: FIG.culture,
          exercise: qcm(
            'lmd_srit_l2_oge_ch2_p1_q1',
            'Quelle est la meilleure définition de la culture d’entreprise ?',
            [
              'Un ensemble de valeurs, de croyances et de pratiques partagées par les membres de l’entreprise',
              'Le niveau de diplôme moyen des salariés',
              'La liste des produits vendus par l’entreprise',
              'Les activités culturelles financées par l’entreprise',
            ],
            0,
            'La culture d’entreprise est ce que les membres partagent : valeurs, croyances, pratiques.',
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Héros et mythes',
          stepTitle: 'Des modèles et des récits',
          paragraphText:
            '• **Héros** : un modèle auquel on s’identifie.\n' +
            '• **Mythe** : une anecdote ou une maxime qui circule longtemps.\n' +
            '• Les deux entretiennent la mémoire collective.',
          exercise: trou(
            'lmd_srit_l2_oge_ch2_p1_q2',
            'L’histoire, racontée à chaque nouvel employé, de la nuit où l’équipe a sauvé le premier grand contrat est un ___.',
            ['mythe', 'tabou', 'logo', 'plan d’actions'],
            0,
            'Une anecdote qui circule durablement dans l’entreprise est un mythe.',
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Valeurs',
          stepTitle: 'Des croyances qui guident',
          paragraphText:
            '• Une valeur oriente la conduite de chacun.\n' +
            '• Exemples : éthique, rigueur, esprit d’équipe, respect du client.\n' +
            '• Elle répond à la question « qu’est-ce qui compte ici ? ».',
          exercise: qcm(
            'lmd_srit_l2_oge_ch2_p1_q3',
            'Dans une entreprise, chacun refuse de livrer un logiciel qui n’a pas été entièrement testé, même en retard. Quel élément de la culture cela traduit-il ?',
            ['Une valeur (la rigueur)', 'Un héros', 'Un mythe', 'Un logo'],
            0,
            'Une croyance partagée qui détermine un comportement commun est une valeur.',
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Classement',
          stepTitle: 'Rite ou tabou ?',
          paragraphText:
            '• Ce que l’on **fait** habituellement → symbole, rite.\n' +
            '• Ce que l’on **s’interdit** → interdit, tabou.\n' +
            '• Ce que l’on **admire** → héros ; ce que l’on **raconte** → mythe.',
          visualSchema: FIG.cultureEx,
          exercise: qcm(
            'lmd_srit_l2_oge_ch2_p1_q4',
            'Chaque année, toute l’entreprise se réunit pour une fête de fin d’année où l’on récompense la meilleure équipe. Comment classer cette pratique ?',
            ['Un rite (symbole)', 'Un interdit', 'Une valeur', 'Un héros'],
            0,
            'Une pratique habituelle et répétée qui rassemble les membres est un rite.',
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Transmission',
          stepTitle: 'Une culture qui se vit',
          paragraphText:
            '• La culture n’est pas toujours écrite.\n' +
            '• Elle se transmet par les récits et les habitudes.\n' +
            '• Elle appartient à **tous** les membres, pas seulement aux dirigeants.',
          exercise: vraiFaux(
            'lmd_srit_l2_oge_ch2_p1_q5',
            'Une entreprise n’a de culture que si celle-ci est écrite dans un règlement officiel.',
            false,
            'La culture se vit et se transmet par les récits, les rites et les interdits, même sans document écrit.',
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'exemple',
          stepBadge: 'Exemple',
          stepTheme: 'Tabous',
          stepTitle: 'Ce qui ne se fait pas',
          paragraphText:
            '• Les interdits protègent l’image de l’entreprise.\n' +
            '• Image interne : le climat entre collègues.\n' +
            '• Image externe : ce que voient les clients.',
          exercise: qcm(
            'lmd_srit_l2_oge_ch2_p1_q6',
            'Dans une banque, il est mal vu de venir en tenue décontractée à l’accueil des clients, sans que cela soit écrit nulle part. De quel élément de la culture s’agit-il ?',
            ['Un interdit (tabou)', 'Un mythe', 'Un héros', 'Une mission'],
            0,
            'Une pratique proscrite pour préserver l’image de l’entreprise relève des interdits et tabous.',
          ),
        },
        relierStep(
          7,
          'la culture',
          'Associe chaque élément de la culture à un exemple.',
          relier(
            'lmd_srit_l2_oge_ch2_p1_q7',
            'Relie chaque élément à son exemple.',
            [
              ['Héros', 'le fondateur admiré'],
              ['Mythe', 'le récit du premier contrat'],
              ['Rite', 'la fête de fin d’année'],
              ['Tabou', 'un langage déplacé proscrit'],
            ],
            'Avec les valeurs, ces éléments forment la mémoire collective de l’entreprise.',
          ),
        ),
      ],
    }),
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C2}_p2`,
      order: 2,
      title: 'Le rôle de la culture et l’identité de l’entreprise',
      summary: 'Expliquer pourquoi la culture est un facteur de performance et de résistance au changement, puis définir l’identité de l’entreprise, ses éléments et ses fonctions.',
      conceptExplanation:
        "**La culture, facteur de performance**\n" +
        "• Elle renforce la **cohésion** : solidarité et **sentiment d’appartenance** au groupe.\n" +
        "• Elle **motive** le personnel, qui a le sentiment de participer à une **œuvre commune**.\n" +
        "• Elle rend la gestion plus **efficace** : l’entreprise est plus dynamique, plus apte à la réflexion stratégique, et certaines décisions sont mieux acceptées parce qu’elles sont conformes aux valeurs.\n\n" +
        "**La culture, facteur de résistance au changement**\n" +
        "Une culture très forte peut **bloquer** l’adaptation : « on a toujours fait comme ça ». Face à une innovation ou à un nouvel outil, elle crée de l’**inertie**. Le dirigeant doit alors faire évoluer la culture en même temps que les pratiques.\n\n" +
        "**L’identité de l’entreprise** est l’ensemble des **caractères constitutifs de sa spécificité** : ce qui la rend unique et reconnaissable. Elle se forge à partir de la culture. Véhiculée à l’intérieur, elle affirme les capacités et le prestige de l’entreprise et devient un motif de **fierté** et de **motivation** collective.\n\n" +
        "**Éléments de l’identité** : le **logo** (logotype), les **codes graphiques** (couleurs, typographie), les **locaux**, les **équipements**, les **dirigeants**, les **produits**.\n\n" +
        "**Fonctions de l’identité** : la **publicité** (faire connaître), l’expression du **prestige**, la **différenciation** par rapport aux concurrents.\n\n" +
        "À retenir : la culture se **partage** à l’intérieur ; l’identité se **voit** et distingue l’entreprise des autres.",
      keyRule:
        'Culture : facteur de performance (cohésion, motivation, gestion efficace) mais aussi de résistance au changement (inertie). Identité = caractères qui font la spécificité de l’entreprise ; éléments : logo, codes graphiques, locaux, équipements, dirigeants, produits ; fonctions : publicité, prestige, différenciation.',
      workedExample: {
        title: 'Une culture forte face à un nouvel outil',
        statement:
          'Une entreprise de distribution très soudée, fière de ses méthodes, doit passer de la gestion des stocks sur papier à un logiciel. Les anciens refusent l’outil. Analyser le rôle de la culture et proposer une piste.',
        methodSteps: [
          'Atout : la cohésion et la fierté ont fait la réussite de l’entreprise (facteur de performance).',
          'Frein : l’attachement aux anciennes méthodes crée de l’inertie (facteur de résistance au changement).',
          'Piste : s’appuyer sur les valeurs existantes (« servir vite le client ») pour montrer que l’outil les sert, et associer les anciens, héros de l’entreprise, au projet.',
        ],
        conclusion: 'La culture n’est ni bonne ni mauvaise en soi : elle aide ou freine selon la situation, d’où l’intérêt de la faire évoluer avec les pratiques.',
        visualSchema: FIG.identite,
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Performance',
          stepTitle: 'La culture, source de performance',
          paragraphText:
            '• **Cohésion** : solidarité et sentiment d’appartenance.\n' +
            '• **Motivation** : participer à une œuvre commune.\n' +
            '• **Efficacité** : décisions mieux comprises et acceptées.',
          exercise: qcm(
            'lmd_srit_l2_oge_ch2_p2_q1',
            'En quoi une culture d’entreprise forte améliore-t-elle la performance ?',
            [
              'Elle renforce la cohésion et la motivation des membres',
              'Elle supprime la concurrence',
              'Elle dispense de fixer des objectifs',
              'Elle réduit automatiquement les impôts',
            ],
            0,
            'Le sentiment d’appartenance et l’impression de participer à une œuvre commune motivent le personnel.',
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Changement',
          stepTitle: 'La culture peut freiner',
          paragraphText:
            '• Une culture forte peut créer de l’**inertie**.\n' +
            '• « On a toujours fait comme ça » bloque l’innovation.\n' +
            '• Il faut faire évoluer la culture avec les pratiques.',
          exercise: vraiFaux(
            'lmd_srit_l2_oge_ch2_p2_q2',
            'Une culture d’entreprise forte facilite toujours l’adoption des changements.',
            false,
            'Elle peut au contraire être un facteur de blocage et d’inertie face aux innovations.',
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Identité',
          stepTitle: 'Ce qui rend l’entreprise unique',
          paragraphText:
            '• L’identité : l’ensemble des caractères qui font sa **spécificité**.\n' +
            '• Elle se forge à partir de la culture.\n' +
            '• Elle est source de fierté et de motivation.',
          visualSchema: FIG.identite,
          exercise: trou(
            'lmd_srit_l2_oge_ch2_p2_q3',
            'L’ensemble des caractères constitutifs de la spécificité d’une entreprise est son ___.',
            ['identité', 'chiffre d’affaires', 'capital circulant', 'secteur d’activité'],
            0,
            'C’est la définition de l’identité de l’entreprise.',
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Éléments',
          stepTitle: 'Les éléments de l’identité',
          paragraphText:
            '• Logo et codes graphiques (couleurs, typographie).\n' +
            '• Locaux et équipements.\n' +
            '• Dirigeants et produits.',
          exercise: qcm(
            'lmd_srit_l2_oge_ch2_p2_q4',
            'Lequel de ces éléments fait partie de l’identité visuelle d’une entreprise ?',
            ['Ses couleurs et sa typographie', 'Son taux d’endettement', 'Le nombre de ses fournisseurs', 'Sa valeur ajoutée'],
            0,
            'Les codes graphiques (couleurs, typographie), comme le logo, sont des éléments de l’identité.',
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Fonctions',
          stepTitle: 'À quoi sert l’identité ?',
          paragraphText:
            '• **Publicité** : faire connaître l’entreprise.\n' +
            '• **Prestige** : affirmer ses capacités.\n' +
            '• **Différenciation** : se distinguer des concurrents.',
          exercise: qcm(
            'lmd_srit_l2_oge_ch2_p2_q5',
            'Un opérateur choisit une couleur que n’utilise aucun de ses concurrents pour ses boutiques et ses publicités. Quelle fonction de l’identité recherche-t-il surtout ?',
            ['La différenciation', 'L’autofinancement', 'La formalisation', 'La répartition'],
            0,
            'Une couleur propre permet d’être reconnu au premier coup d’œil et de se distinguer des concurrents.',
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'exemple',
          stepBadge: 'Exemple',
          stepTheme: 'Culture ou identité',
          stepTitle: 'Partagée ou visible ?',
          paragraphText:
            '• La **culture** se partage à l’intérieur (valeurs, rites).\n' +
            '• L’**identité** se voit et distingue (logo, locaux, produits).\n' +
            '• L’identité naît de la culture.',
          exercise: qcm(
            'lmd_srit_l2_oge_ch2_p2_q6',
            'Le nouveau siège d’une entreprise, très moderne et facilement reconnaissable, relève :',
            ['De son identité', 'De ses mythes', 'De ses tabous', 'De ses consommations intermédiaires'],
            0,
            'Les locaux sont un élément visible de l’identité ; ils contribuent au prestige de l’entreprise.',
          ),
        },
        relierStep(
          7,
          'culture et identité',
          'Associe chaque notion à son idée.',
          relier(
            'lmd_srit_l2_oge_ch2_p2_q7',
            'Relie chaque notion à son idée.',
            [
              ['Cohésion', 'sentiment d’appartenance'],
              ['Inertie', 'résistance au changement'],
              ['Logo', 'élément de l’identité'],
              ['Différenciation', 'se distinguer des concurrents'],
            ],
            'La culture agit à l’intérieur ; l’identité la rend visible à l’extérieur.',
          ),
        ),
      ],
    }),
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C2}_p3`,
      order: 3,
      title: 'Le projet d’entreprise',
      summary: 'Définir le projet d’entreprise, décrire ses trois composantes (mission, plans d’actions, valeurs), apprécier ses intérêts et ses limites et en rédiger un.',
      conceptExplanation:
        "Le **projet d’entreprise** est un **document** qui expose les **ambitions économiques et sociales** d’une entreprise pour son **avenir** et les **moyens** à mettre en place pour y parvenir. C’est un **acte volontariste commun**, le **prolongement de la culture** : il s’appuie sur ce que les membres partagent pour donner une **vision stratégique**.\n\n" +
        "**Trois composantes**\n" +
        "• La **mission** : le **rôle** que l’entreprise veut remplir (pour qui, pour quoi faire).\n" +
        "• Les **plans d’actions** : la mission traduite en une **liste d’engagements** concrets.\n" +
        "• Les **valeurs** : les principes qui guideront la conduite de chacun.\n\n" +
        "**Intérêts**\n" +
        "• Il **modèle les attitudes et les comportements** de tout le personnel, ce qui renforce la **cohésion** et suscite la **motivation**.\n" +
        "• Il facilite le **brassage de cultures** différentes, par exemple lors de la **fusion** de deux entreprises de pays différents.\n\n" +
        "**Limites**\n" +
        "• Pour être applicable, il doit recueillir l’**adhésion de tous** les salariés : imposé d’en haut, il reste lettre morte.\n" +
        "• Il est parfois **irréaliste** : de belles phrases sans moyens ni suivi.\n\n" +
        "**Méthode de rédaction** : écrire la mission en une phrase ; choisir trois ou quatre valeurs déjà vécues dans l’entreprise ; traduire la mission en engagements **mesurables** et datés ; associer les salariés à l’élaboration.",
      keyRule:
        'Projet d’entreprise = document qui expose les ambitions économiques et sociales et les moyens d’y parvenir ; prolongement de la culture. Composantes : mission, plans d’actions (engagements), valeurs. Intérêts : cohésion, motivation, fusion. Limites : adhésion de tous nécessaire, risque d’irréalisme.',
      workedExample: {
        title: 'Rédiger le projet d’une entreprise de services informatiques',
        statement:
          'Une société de maintenance informatique de 30 salariés veut un projet d’entreprise pour les trois prochaines années. Proposer une mission, des valeurs et deux engagements.',
        methodSteps: [
          'Mission : « Garantir aux PME un parc informatique qui fonctionne, avec une réponse rapide et des conseils clairs. »',
          'Valeurs : réactivité, honnêteté du diagnostic, partage des compétences.',
          'Engagements mesurables : intervenir en moins de 4 heures dans 90 % des cas d’ici deux ans ; offrir à chaque technicien 40 heures de formation par an.',
          'Élaboration : ateliers avec les techniciens pour qu’ils s’approprient le projet.',
        ],
        conclusion: 'Un bon projet est court, fondé sur des valeurs réellement vécues, mesurable et partagé par ceux qui l’appliquent.',
        visualSchema: FIG.projet,
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Projet',
          stepTitle: 'Un document tourné vers l’avenir',
          paragraphText:
            '• Il expose les **ambitions** économiques et sociales.\n' +
            '• Il précise les **moyens** d’y parvenir.\n' +
            '• Il prolonge la culture de l’entreprise.',
          visualSchema: FIG.projet,
          exercise: qcm(
            'lmd_srit_l2_oge_ch2_p3_q1',
            'Qu’est-ce que le projet d’entreprise ?',
            [
              'Un document qui expose les ambitions de l’entreprise pour l’avenir et les moyens d’y parvenir',
              'Le plan des locaux de l’entreprise',
              'La liste des clients de l’entreprise',
              'Le contrat de travail type des salariés',
            ],
            0,
            'Le projet d’entreprise est tourné vers l’avenir : des ambitions et des moyens.',
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Composantes',
          stepTitle: 'Mission, plans d’actions, valeurs',
          paragraphText:
            '• **Mission** : le rôle que l’entreprise veut remplir.\n' +
            '• **Plans d’actions** : une liste d’engagements.\n' +
            '• **Valeurs** : les principes de conduite.',
          exercise: trou(
            'lmd_srit_l2_oge_ch2_p3_q2',
            'La composante du projet qui précise le rôle que l’entreprise veut remplir est ___.',
            ['la mission', 'le logo', 'le capital social', 'le marché amont'],
            0,
            'La mission dit pour qui et pour quoi faire l’entreprise existe.',
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Rédaction',
          stepTitle: 'Écrire des engagements utiles',
          paragraphText:
            '• Partir de la mission.\n' +
            '• Écrire des engagements **mesurables** et **datés**.\n' +
            '• Associer les salariés à l’élaboration.',
          exercise: qcm(
            'lmd_srit_l2_oge_ch2_p3_q3',
            'Lequel de ces engagements est le mieux rédigé pour un plan d’actions ?',
            [
              'Répondre à 95 % des demandes des clients en moins de 24 heures d’ici fin 2028',
              'Être les meilleurs',
              'Satisfaire tout le monde',
              'Faire de notre mieux chaque jour',
            ],
            0,
            'Un engagement utile est précis, mesurable (95 %, 24 heures) et daté (fin 2028) ; on peut vérifier s’il est tenu.',
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Intérêts',
          stepTitle: 'Pourquoi un projet ?',
          paragraphText:
            '• Il modèle les comportements : cohésion, motivation.\n' +
            '• Il aide à réunir des cultures différentes.\n' +
            '• Exemple : une fusion entre deux entreprises de pays différents.',
          visualSchema: FIG.projetBilan,
          exercise: qcm(
            'lmd_srit_l2_oge_ch2_p3_q4',
            'Deux entreprises de pays différents fusionnent. Quel intérêt particulier présente alors un projet d’entreprise commun ?',
            [
              'Il facilite le brassage des deux cultures autour d’ambitions partagées',
              'Il supprime l’une des deux entreprises',
              'Il fixe le montant des dividendes',
              'Il remplace le contrat de travail',
            ],
            0,
            'Le projet donne aux salariés des deux entreprises une mission et des valeurs communes.',
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Limites',
          stepTitle: 'Un projet imposé reste lettre morte',
          paragraphText:
            '• Il faut l’**adhésion de tous** les salariés.\n' +
            '• De belles phrases sans moyens sont **irréalistes**.\n' +
            '• Un projet se suit et se vérifie.',
          exercise: vraiFaux(
            'lmd_srit_l2_oge_ch2_p3_q5',
            'Un projet d’entreprise rédigé seul par la direction et jamais présenté aux salariés a toutes les chances d’être appliqué.',
            false,
            'Pour être applicable, le projet doit recueillir l’adhésion de tous ; imposé sans concertation, il reste lettre morte.',
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'exemple',
          stepBadge: 'Exemple',
          stepTheme: 'Lien',
          stepTitle: 'Culture, identité, projet',
          paragraphText:
            '• La culture : ce que l’on partage.\n' +
            '• L’identité : ce qui nous distingue.\n' +
            '• Le projet : où l’on veut aller, à partir de ce socle.',
          exercise: qcm(
            'lmd_srit_l2_oge_ch2_p3_q6',
            'Pourquoi dit-on que le projet d’entreprise est le prolongement de la culture d’entreprise ?',
            [
              'Parce qu’il s’appuie sur les valeurs déjà partagées pour tracer l’avenir',
              'Parce qu’il remplace la culture existante',
              'Parce qu’il est rédigé par les clients',
              'Parce qu’il ne concerne que le logo',
            ],
            0,
            'Le projet reprend les valeurs vécues et les tourne vers des ambitions communes.',
          ),
        },
        relierStep(
          7,
          'le projet d’entreprise',
          'Associe chaque élément à sa description.',
          relier(
            'lmd_srit_l2_oge_ch2_p3_q7',
            'Relie chaque élément à sa description.',
            [
              ['Mission', 'le rôle que l’entreprise veut remplir'],
              ['Plans d’actions', 'une liste d’engagements'],
              ['Valeurs', 'les principes de conduite'],
              ['Limite du projet', 'il exige l’adhésion de tous'],
            ],
            'Un projet clair, réaliste et partagé donne une direction à toute l’entreprise.',
          ),
        ),
      ],
    }),
  ],
};
