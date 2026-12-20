import type { CurriculumChapter } from '../../../../lib/curriculum/types';
import { makePoint, qcm, relier, relierStep, trou, vraiFaux } from './_helpers';
import { chaines, echanges, etoile, frise, lien, matrice, param, plan, processus, pyramide } from './_figures';

const C1 = 'lmd_entd_l2_referencement_web_ch1';
const C2 = 'lmd_entd_l2_referencement_web_ch2';

// Schémas dessinés par le code : contenu de la carte, jamais les données de la question.
const NOEUD = 11;
const FIG = {
  internet: etoile(
    'Internet et ses services',
    'Internet transporte les données ; le Web n’est que l’un des services qui fonctionnent dessus.',
    'Internet\nréseaux mondiaux',
    [
      { label: 'Web\nHTTP, URL, HTML', color: 'blue' },
      { label: 'Messagerie\nélectronique', color: 'violet' },
      { label: 'Transfert\nde fichiers', color: 'orange' },
      { label: 'Visioconférence', color: 'green' },
    ],
    'slate',
  ),
  siteApi: echanges('Site, application Web et API', 'Le site présente des pages, l’application ajoute interaction et données, l’API relie deux logiciels sans passer par une page.', [
    { titre: 'Site Web : des pages sous un même domaine', gauche: 'Internaute', droite: 'Site Web', aller: 'consulte des pages', couleurs: ['slate', 'blue'] },
    { titre: 'Application Web : interaction, données, logique', gauche: 'Utilisateur', droite: 'Application', aller: 'réserve, paie', retour: 'compte mis à jour', couleurs: ['slate', 'violet'] },
    { titre: 'API : un logiciel en interroge un autre', gauche: 'Logiciel A', droite: 'Logiciel B', aller: 'requête', retour: 'données', couleurs: ['orange', 'green'] },
  ]),
  wcag: matrice('Les quatre principes des WCAG', 'Un site accessible est aussi plus facile à comprendre pour les moteurs, qui lisent le code et non l’apparence.', {
    topLeft: { title: 'Perceptible', items: ['texte alternatif des images', 'sous-titres des vidéos'], color: 'blue' },
    topRight: { title: 'Utilisable', items: ['navigation qui fonctionne', 'y compris au clavier'], color: 'violet' },
    bottomLeft: { title: 'Compréhensible', items: ['informations claires', 'interface claire'], color: 'orange' },
    bottomRight: { title: 'Robuste', items: ['lisible par de multiples navigateurs', 'et technologies d’assistance'], color: 'green' },
  }),
  liens: chaines(
    'Un intitulé de lien qui dit où il mène',
    'Double bénéfice : la personne qui utilise un lecteur d’écran comprend la destination, et le moteur comprend le sujet de la page liée.',
    ['Intitulé du lien', 'Ce que l’on comprend'],
    [
      ['« cliquez ici »', 'rien sur la destination'],
      ['« Consulter le programme\nde la formation comptable »', 'la destination et le sujet\nde la page liée'],
    ],
    ['slate', 'green'],
  ),
  etapesWeb: frise('Les grandes étapes du Web', 'Le Web a changé de nature plusieurs fois ; « Web 3.0 » a plusieurs sens.', [
    { date: 'Web 1.0', label: 'pages statiques,\npublication\ncentralisée', color: 'slate' },
    { date: 'Web 2.0', label: 'participation,\nréseaux sociaux,\navis', color: 'blue' },
    { date: 'Web 3.0', label: 'Web sémantique\nou Web\ndécentralisé', color: 'violet' },
    { date: 'Aujourd’hui', label: 'IA, cloud, edge,\ndonnées,\npersonnalisation', color: 'orange' },
  ]),
  cdn: plan('Le principe d’un CDN', 'Les contenus sont copiés sur des serveurs répartis ; chaque internaute est servi par le point le plus proche, ce qui accélère l’affichage.', {
    xMin: 0,
    xMax: 20,
    yMin: 0,
    yMax: 10,
    pas: 0,
    axes: false,
    hauteur: 260,
    zones: [{ pts: [[0.4, 3.8], [4.6, 3.8], [4.6, 6.2], [0.4, 6.2]], color: 'slate' }],
    segments: [
      { ...lien([4.6, 5.6], [10, 8.3], 0, 1.1), color: 'slate', dashed: true, arrow: true, width: 2 },
      { ...lien([4.6, 5], [10, 5], 0, 1.1), color: 'slate', dashed: true, arrow: true, width: 2 },
      { ...lien([4.6, 4.4], [10, 1.7], 0, 1.1), color: 'slate', dashed: true, arrow: true, width: 2 },
      { ...lien([10, 8.3], [16.5, 8.3], 1.1, 0.6), color: 'violet', arrow: true },
      { ...lien([10, 5], [16.5, 5], 1.1, 0.6), color: 'violet', arrow: true },
      { ...lien([10, 1.7], [16.5, 1.7], 1.1, 0.6), color: 'violet', arrow: true },
    ],
    cercles: [
      { c: [10, 8.3], r: 1, color: 'violet', fill: true },
      { c: [10, 5], r: 1, color: 'violet', fill: true },
      { c: [10, 1.7], r: 1, color: 'violet', fill: true },
    ],
    points: [
      { at: [16.5, 8.3], label: 'internaute', color: 'blue', dx: 10, dy: 4 },
      { at: [16.5, 5], label: 'internaute', color: 'blue', dx: 10, dy: 4 },
      { at: [16.5, 1.7], label: 'internaute', color: 'blue', dx: 10, dy: 4 },
    ],
    textes: [
      { at: [2.5, 5.35], text: 'Serveur', bold: true },
      { at: [2.5, 4.45], text: 'd’origine', bold: true },
      { at: [10, 8.0], text: 'CDN', color: 'violet', bold: true },
      { at: [10, 4.7], text: 'CDN', color: 'violet', bold: true },
      { at: [10, 1.4], text: 'CDN', color: 'violet', bold: true },
      { at: [6.3, 9.4], text: 'copie des contenus', size: 10 },
      { at: [13.3, 9.4], text: 'livraison proche', size: 10, color: 'violet' },
    ],
  }),
  decentralise: plan('Distribué n’est pas décentralisé', 'À gauche, des machines réparties mais pilotées par un seul fournisseur (le cloud) ; à droite, aucun acteur ne contrôle l’ensemble.', {
    xMin: 0,
    xMax: 22,
    yMin: 0,
    yMax: 11,
    pas: 0,
    axes: false,
    hauteur: 280,
    zones: [{ pts: [[2.3, 8.2], [8.7, 8.2], [8.7, 10], [2.3, 10]], color: 'orange' }],
    segments: [
      ...[1.6, 4, 6.4, 8.8].map((x) => ({ a: [5.5, 8.2] as [number, number], b: [x, 4.2] as [number, number], color: 'orange' as const, width: 2 })),
      ...(
        [
          [[16.5, 8.5], [13.65, 6.43]],
          [[13.65, 6.43], [14.74, 3.07]],
          [[14.74, 3.07], [18.26, 3.07]],
          [[18.26, 3.07], [19.35, 6.43]],
          [[19.35, 6.43], [16.5, 8.5]],
          [[16.5, 8.5], [14.74, 3.07]],
          [[16.5, 8.5], [18.26, 3.07]],
          [[13.65, 6.43], [19.35, 6.43]],
        ] as [number, number][][]
      ).map(([a, b]) => ({ a: a as [number, number], b: b as [number, number], color: 'green' as const, width: 2 })),
    ],
    points: [
      ...[1.6, 4, 6.4, 8.8].map((x) => ({ at: [x, 3.6] as [number, number], color: 'blue' as const, r: NOEUD - 2 })),
      ...([[16.5, 8.5], [13.65, 6.43], [14.74, 3.07], [18.26, 3.07], [19.35, 6.43]] as [number, number][]).map((at) => ({ at, color: 'green' as const, r: NOEUD - 2 })),
    ],
    textes: [
      { at: [5.5, 9.1], text: 'un seul fournisseur', color: 'orange', bold: true },
      { at: [5.2, 1.9], text: 'Cloud : distribué,', color: 'blue', bold: true },
      { at: [5.2, 0.9], text: 'mais contrôle central', color: 'blue', bold: true },
      { at: [16.5, 1.9], text: 'Décentralisé :', color: 'green', bold: true },
      { at: [16.5, 0.9], text: 'pas d’acteur central', color: 'green', bold: true },
    ],
  }),
  cookies: echanges('Cookie tiers et données first-party', 'La protection de la vie privée réduit le suivi de site en site ; la mesure repose davantage sur le consentement et les données du site lui-même.', [
    { titre: 'Cookie tiers : de plus en plus bloqué', gauche: 'Internaute', droite: 'Autre\ndomaine', aller: 'suivi de site en site', couleurs: ['slate', 'orange'] },
    { titre: 'Données first-party : collectées par le site lui-même', gauche: 'Visiteurs', droite: 'Site visité', aller: 'avec consentement', couleurs: ['slate', 'green'] },
  ]),
  rgpd: pyramide('Trois principes de protection des données', 'Le RGPD européen sert de référence à beaucoup de lois nationales.', {
    style: 'stack',
    layers: [
      { badge: '1', title: 'Minimisation', subtitle: 'ne collecter que le nécessaire pour la finalité', color: 'blue' },
      { badge: '2', title: 'Transparence', subtitle: 'dire quelles données et pourquoi', color: 'violet' },
      { badge: '3', title: 'Droits des personnes', subtitle: 'accès, rectification, opposition, effacement', color: 'green' },
    ],
  }),
  lieux: etoile(
    'Où l’on cherche aujourd’hui',
    'Les parcours se fragmentent entre plusieurs plateformes ; la confiance et les preuves (avis, sources) deviennent décisives.',
    'Recherche\nd’information',
    [
      { label: 'Moteurs\nde recherche', color: 'blue' },
      { label: 'Réseaux\nsociaux', color: 'violet' },
      { label: 'Marketplaces', color: 'orange' },
      { label: 'Assistants\nvocaux', color: 'green' },
      { label: 'Assistants\nconversationnels', color: 'slate' },
    ],
  ),
  referencer: pyramide('Référencer, c’est cinq choses à la fois', 'Une visibilité sans rapport avec l’offre n’a pas de valeur.', {
    style: 'stack',
    layers: [
      { badge: '1', title: 'Rendre découvrable', color: 'blue' },
      { badge: '2', title: 'Faciliter exploration et indexation', color: 'blue' },
      { badge: '3', title: 'Améliorer la compréhension', subtitle: 'par les systèmes', color: 'violet' },
      { badge: '4', title: 'Accroître la visibilité', subtitle: 'pour des intentions pertinentes', color: 'orange' },
      { badge: '5', title: 'Relier visibilité, utilité et objectifs', subtitle: 'de l’internaute et de l’entreprise', color: 'green' },
    ],
  }),
  familles: etoile(
    'Cinq familles qui travaillent ensemble',
    'Chacune agit sur une forme de visibilité ou sur sa mesure.',
    'Référencement',
    [
      { label: 'SEO\nrésultats naturels', color: 'green' },
      { label: 'SEA\npublicité', color: 'orange' },
      { label: 'SMO\nmédias sociaux', color: 'violet' },
      { label: 'Marketing\nde contenu', color: 'blue' },
      { label: 'Web Analytics\nmesure', color: 'slate' },
    ],
  ),
  moteur: processus('Les cinq étapes d’un moteur', 'Le rendu permet au moteur de voir la page comme un navigateur avant de l’indexer.', {
    direction: 'vertical',
    steps: [
      { label: '1. Exploration', sublabel: 'découverte des URL', kind: 'start', color: 'blue' },
      { label: '2. Rendu', sublabel: 'exécution du CSS et du JavaScript', kind: 'process', color: 'blue' },
      { label: '3. Indexation', sublabel: 'organisation dans l’index', kind: 'process', color: 'violet' },
      { label: '4. Classement', sublabel: 'pertinence pour une requête', kind: 'process', color: 'orange' },
      { label: '5. Restitution', sublabel: 'liens, extraits, cartes, réponse générée', kind: 'end', color: 'green' },
    ],
  }),
  exploration: plan('Les robots suivent les liens', 'Le robot part d’une page connue et suit les liens internes ; une page vers laquelle aucun lien ne pointe (page orpheline) est mal découverte.', {
    xMin: 0,
    xMax: 20,
    yMin: 0,
    yMax: 10,
    pas: 0,
    axes: false,
    hauteur: 270,
    segments: [
      { ...lien([2.5, 5], [8, 8.3]), color: 'blue', arrow: true },
      { ...lien([2.5, 5], [8, 1.7]), color: 'blue', arrow: true },
      { ...lien([8, 8.3], [13.5, 5]), color: 'blue', arrow: true },
      { ...lien([8, 1.7], [13.5, 5]), color: 'blue', arrow: true },
    ],
    points: [
      { at: [2.5, 5], color: 'blue', r: NOEUD },
      { at: [8, 8.3], color: 'blue', r: NOEUD },
      { at: [8, 1.7], color: 'blue', r: NOEUD },
      { at: [13.5, 5], color: 'blue', r: NOEUD },
      { at: [18, 8.3], color: 'orange', r: NOEUD, hollow: true },
    ],
    textes: [
      { at: [2.5, 3.4], text: 'Accueil', color: 'blue', bold: true },
      { at: [8, 9.7], text: 'Page A', color: 'blue', bold: true },
      { at: [8, 0.2], text: 'Page B', color: 'blue', bold: true },
      { at: [13.5, 3.4], text: 'Page C', color: 'blue', bold: true },
      { at: [18, 6.6], text: 'Page orpheline', color: 'orange', bold: true },
      { at: [18, 5.7], text: 'aucun lien vers elle', color: 'orange', size: 10 },
    ],
  }),
  lots: chaines(
    'Deux modes d’exploration',
    'Les moteurs modernes utilisent l’exploration incrémentale.',
    ['Mode', 'Fonctionnement', 'Bilan'],
    [
      ['Par lots', 'recharge tout\nà chaque cycle', 'très coûteux,\nsurtout historique'],
      ['Incrémentale', 'ne recharge que\nce qui a changé', 'plus rapide,\nplus efficace'],
    ],
    ['slate', 'blue', 'green'],
  ),
  canonique: plan('Plusieurs URL, une version canonique', 'Quand plusieurs adresses affichent le même contenu, le moteur retient une version de référence ; le site peut l’indiquer lui-même.', {
    xMin: 0,
    xMax: 20,
    yMin: 0,
    yMax: 10,
    pas: 0,
    axes: false,
    hauteur: 250,
    zones: [
      { pts: [[0.5, 7.4], [7.5, 7.4], [7.5, 9.2], [0.5, 9.2]], color: 'slate' },
      { pts: [[0.5, 4.1], [7.5, 4.1], [7.5, 5.9], [0.5, 5.9]], color: 'slate' },
      { pts: [[0.5, 0.8], [7.5, 0.8], [7.5, 2.6], [0.5, 2.6]], color: 'slate' },
      { pts: [[12.5, 3.6], [19.5, 3.6], [19.5, 6.4], [12.5, 6.4]], color: 'green' },
    ],
    segments: [
      { a: [7.6, 8.3], b: [12.4, 5.6], color: 'slate', arrow: true, width: 2 },
      { a: [7.6, 5], b: [12.4, 5], color: 'slate', arrow: true, width: 2 },
      { a: [7.6, 1.7], b: [12.4, 4.4], color: 'slate', arrow: true, width: 2 },
    ],
    textes: [
      { at: [4, 8.0], text: 'URL 1', bold: true },
      { at: [4, 4.7], text: 'URL 2', bold: true },
      { at: [4, 1.4], text: 'URL 3', bold: true },
      { at: [4, 3.1], text: 'même contenu', size: 10, color: 'orange', bold: true },
      { at: [16, 5.25], text: 'Version canonique', color: 'green', bold: true },
      { at: [16, 4.3], text: 'URL de référence', color: 'green' },
    ],
  }),
  pagerank: plan('Un lien est un vote, partagé entre les liens sortants', 'La page A transmet sa valeur à un seul lien ; la page B, qui fait quatre liens, partage la sienne en quatre parts.', {
    xMin: 0,
    xMax: 20,
    yMin: 0,
    yMax: 10,
    pas: 0,
    axes: false,
    hauteur: 270,
    segments: [
      { ...lien([3, 8.3], [16, 6]), color: 'blue', arrow: true, width: 3 },
      { ...lien([3, 3.2], [16, 6]), color: 'violet', arrow: true, width: 2 },
      { ...lien([3, 3.2], [8, 0.8], 0.8, 0.6), color: 'violet', arrow: true, width: 2 },
      { ...lien([3, 3.2], [12, 0.8], 0.8, 0.6), color: 'violet', arrow: true, width: 2 },
      { ...lien([3, 3.2], [16, 0.8], 0.8, 0.6), color: 'violet', arrow: true, width: 2 },
    ],
    points: [
      { at: [3, 8.3], color: 'blue', r: NOEUD },
      { at: [3, 3.2], color: 'violet', r: NOEUD },
      { at: [16, 6], color: 'green', r: NOEUD + 2 },
      { at: [8, 0.8], color: 'slate', r: 7 },
      { at: [12, 0.8], color: 'slate', r: 7 },
      { at: [16, 0.8], color: 'slate', r: 7 },
    ],
    textes: [
      { at: [3, 9.7], text: 'Page A : 1 lien', color: 'blue', bold: true },
      { at: [3, 4.7], text: 'Page B : 4 liens', color: 'violet', bold: true },
      { at: [16, 7.6], text: 'Ta page', color: 'green', bold: true },
      { at: [10, 8.1], text: 'PR(A) en entier', color: 'blue', bold: true },
      { at: [10.5, 5.5], text: 'PR(B) ÷ 4 par lien', color: 'violet', bold: true },
    ],
  }),
  calcul: processus('Calculer un PageRank simplifié', 'La formule historique simplifiée ; d est le facteur d’amortissement.', {
    direction: 'vertical',
    steps: [
      { label: '1. Une part par page qui pointe vers la page étudiée', sublabel: 'son PageRank ÷ son nombre de liens sortants', kind: 'start', color: 'blue' },
      { label: '2. Additionner ces parts', kind: 'process', color: 'violet' },
      { label: '3. PR = (1 − d) + d × somme', sublabel: 'd = 0,85 sauf indication contraire', kind: 'end', color: 'green' },
    ],
  }),
  signaux: etoile(
    'Le PageRank, un signal parmi d’autres',
    'Les liens restent des signaux de découverte et de confiance, mais le classement mêle beaucoup d’autres signaux.',
    'Classement',
    [
      { label: 'Contenu', color: 'green' },
      { label: 'Expérience\nutilisateur', color: 'blue' },
      { label: 'Signaux\nd’usage', color: 'orange' },
      { label: 'Intelligence\nartificielle', color: 'violet' },
      { label: 'Liens\n(PageRank)', color: 'slate' },
    ],
    'slate',
  ),
  lexical: chaines(
    'Des mots au sens',
    'La recherche sémantique trouve des pages pertinentes même sans les mots exacts de la requête.',
    ['Recherche', 'Ce que le moteur compare'],
    [
      ['Lexicale', 'les mêmes mots dans la\nrequête et dans la page'],
      ['Sémantique', 'le sens, le contexte, l’intention,\nles entités et leurs relations'],
    ],
    ['slate', 'violet'],
  ),
  entites: chaines(
    'Des entités et leurs relations',
    'Le moteur reconnaît des « choses » identifiables et les liens qui les unissent.',
    ['Entité', 'Relation', 'Entité'],
    [
      ['un auteur', 'auteur de', 'un livre'],
      ['un monument', 'situé à', 'une ville'],
      ['un produit', 'fabriqué par', 'une entreprise'],
    ],
    ['blue', 'slate', 'green'],
  ),
  embedding: plan('Des vecteurs de sens', 'Chaque texte devient un vecteur ; la recherche vectorielle renvoie les documents dont le vecteur est le plus proche de celui de la requête.', {
    xMin: -0.5,
    xMax: 9,
    yMin: -0.5,
    yMax: 7.5,
    xLabel: 'dim. 1',
    yLabel: 'dim. 2',
    segments: [
      { a: [0, 0], b: [5, 6], color: 'blue', arrow: true, width: 3 },
      { a: [0, 0], b: [6, 5.2], color: 'green', arrow: true, width: 2.5 },
      { a: [0, 0], b: [8, 1.2], color: 'orange', arrow: true, width: 2.5 },
    ],
    textes: [
      { at: [4.3, 6.7], text: 'requête', color: 'blue', bold: true },
      { at: [7.3, 4.6], text: 'document proche', color: 'green', bold: true },
      { at: [7.3, 1.9], text: 'document éloigné', color: 'orange', bold: true },
    ],
  }),
  cosinus: plan('La similarité cosinus', 'Exemple de la carte : u = (3 ; 4) et v = (4 ; 3) font un petit angle θ ; plus le cosinus est proche de 1, plus les sens sont proches.', {
    xMin: -0.5,
    xMax: 5.5,
    yMin: -0.5,
    yMax: 5.5,
    segments: [
      { a: [0, 0], b: [3, 4], color: 'blue', arrow: true, width: 3 },
      { a: [0, 0], b: [4, 3], color: 'violet', arrow: true, width: 3 },
    ],
    courbes: [{ pts: param((t) => 1.4 * Math.cos(t), (t) => 1.4 * Math.sin(t), Math.atan2(3, 4), Math.atan2(4, 3), 20), color: 'orange', width: 2.5 }],
    textes: [
      { at: [2.5, 4.4], text: 'u (3 ; 4)', color: 'blue', bold: true },
      { at: [4.6, 2.55], text: 'v (4 ; 3)', color: 'violet', bold: true },
      { at: [1.55, 1.45], text: 'θ', color: 'orange', bold: true, size: 13 },
      { at: [3.4, 5.2], text: 'cos θ = 24 / (5 × 5) = 0,96', color: 'slate', bold: true },
    ],
  }),
  jalons: frise('Trois jalons de l’IA dans la recherche', 'Ce ne sont pas un algorithme unique : les systèmes de recherche sont composites.', [
    { date: '2015', label: 'RankBrain :\nrequêtes\ninconnues', color: 'blue' },
    { date: '2019', label: 'BERT :\ncontexte\ndes mots', color: 'violet' },
    { date: '2021', label: 'MUM :\nmultitâche,\nmultimodal,\nmultilingue', color: 'orange' },
  ]),
  multimodal: etoile(
    'Une requête sous plusieurs formes',
    'Une image peut servir de requête ; décrire les contenus multimédias (texte alternatif, légendes, transcriptions) les rend compréhensibles.',
    'Requête',
    [
      { label: 'Texte', color: 'blue' },
      { label: 'Image', color: 'violet' },
      { label: 'Voix', color: 'orange' },
      { label: 'Vidéo', color: 'green' },
      { label: 'Données\nstructurées', color: 'slate' },
    ],
  ),
  rag: processus('Le RAG en cinq temps', 'La réponse est fondée sur des documents retrouvés, puis contrôlée.', {
    direction: 'vertical',
    steps: [
      { label: '1. Récupérer des documents pertinents', sublabel: 'souvent par recherche vectorielle', kind: 'start', color: 'blue' },
      { label: '2. Injecter les passages dans le contexte', kind: 'process', color: 'blue' },
      { label: '3. Générer une réponse fondée sur eux', kind: 'process', color: 'violet' },
      { label: '4. Contrôler les sources et leur fraîcheur', kind: 'process', color: 'orange' },
      { label: '5. Évaluer récupération et génération', sublabel: 'séparément', kind: 'end', color: 'green' },
    ],
  }),
};

// ==========================================================================
// CHAPITRE 1 : ÉVOLUTION DU WEB ET DES USAGES
// ==========================================================================
export const REFERENCEMENT_WEB_CH1: CurriculumChapter = {
  id: C1,
  subjectId: 'lmd_referencement_web',
  gradeLevel: 'lmd_entd_l2',
  order: 1,
  title: 'Chapitre 1 — Évolution du Web et des usages',
  summary:
    "Internet, Web, site, application et API ; le rôle du W3C et les principes d’accessibilité WCAG ; les étapes du Web (1.0, 2.0, 3.0, Web contemporain), le Web décentralisé, la vie privée et les nouveaux comportements des internautes.",
  contentVersion: 2,
  source: 'ENTD L2 — Référencement Web, recherche sémantique et Web Analytics, partie 1',
  points: [
    makePoint({
      id: `${C1}_p1`,
      order: 1,
      title: 'Internet, Web, standards et accessibilité',
      summary:
        "Distinguer Internet, le Web, un site, une application Web et une API ; connaître le rôle du W3C et les quatre principes WCAG.",
      conceptExplanation:
        "Internet est l’infrastructure mondiale de réseaux interconnectés qui transporte les données. Le Web n’est qu’un des services qui circulent sur Internet (comme la messagerie) : il repose sur le protocole HTTP (échange entre navigateur et serveur), les adresses URL (localisation des ressources), le langage HTML (structure des pages) et le navigateur (logiciel qui affiche les pages). Un site Web est un ensemble de pages et de ressources (images, feuilles de style, scripts) reliées entre elles sous un même domaine. Une application Web va plus loin : elle gère des interactions, des données et une logique métier (réserver, payer, gérer un compte). Une API (interface de programmation) est une interface d’échange entre systèmes : par exemple, un site affiche la météo en interrogeant l’API d’un service météo.\n\n" +
        "Le W3C (World Wide Web Consortium) est l’organisme de normalisation du Web. Il définit les standards HTML, CSS et XML, favorise l’interopérabilité (un même site fonctionne sur différents navigateurs et appareils), garantit la pérennité du Web et sert de référence aux développeurs. Un site construit selon les standards est plus accessible, mieux référencé et plus simple à maintenir.\n\n" +
        "Les WCAG (Web Content Accessibility Guidelines) sont les règles d’accessibilité des contenus Web, fondées sur quatre principes : perceptible (l’information est présentée sous une forme que les sens peuvent percevoir, par exemple une alternative textuelle pour chaque image informative ou des sous-titres pour une vidéo) ; utilisable (composants et navigation fonctionnent, y compris au clavier) ; compréhensible (informations et fonctionnement de l’interface clairs) ; robuste (contenu assez fiable pour être interprété par de multiples navigateurs et technologies d’assistance, comme les lecteurs d’écran). Un site accessible est généralement plus facile à comprendre pour les moteurs de recherche, qui lisent eux aussi le code plutôt que l’apparence.",
      keyRule:
        "Internet transporte, le Web publie (HTTP, URL, HTML, navigateur) ; respecter les standards du W3C et les quatre principes WCAG (perceptible, utilisable, compréhensible, robuste) sert à la fois les personnes et le référencement.",
      workedExample: {
        title: 'Classer les éléments d’un service en ligne',
        statement:
          "Une compagnie de transport propose un site qui présente ses lignes, un espace où l’on achète et gère ses billets, et elle fournit à une application de cartes les horaires de ses bus en temps réel. Classer chaque élément.",
        methodSteps: [
          "Les pages qui présentent les lignes forment le site Web (pages et ressources).",
          "L’espace d’achat et de gestion des billets est une application Web (interaction, données, logique métier).",
          "La transmission automatique des horaires à l’application de cartes passe par une API (échange entre systèmes).",
          "Le tout circule sur Internet, l’infrastructure de réseaux.",
        ],
        conclusion:
          "Site, application Web et API sont trois couches différentes d’un même service, toutes portées par Internet.",
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Définitions',
          stepTheme: 'Internet ou Web ?',
          stepTitle: 'Distinguer Internet et le Web',
          paragraphText:
            "On confond souvent les deux mots.\n" +
            "• **Internet** : infrastructure mondiale de réseaux qui transporte les données.\n" +
            "• **Web** : un service qui fonctionne sur Internet, fondé sur HTTP (échange navigateur-serveur), les URL (adresses), le HTML (structure des pages) et le navigateur.\n" +
            "• **Autres services d’Internet** : messagerie électronique, transfert de fichiers, visioconférence.",
          visualSchema: FIG.internet,
          exercise: qcm(
            `${C1}_p1_q1`,
            "Quelle affirmation est exacte ?",
            [
              "Le Web et Internet sont deux noms pour la même chose",
              "Internet est l’infrastructure de réseaux ; le Web est un service qui l’utilise, fondé sur HTTP, URL et HTML",
              "Le Web est l’infrastructure physique ; Internet est un logiciel",
              "Internet n’existe que sur les téléphones",
            ],
            1,
            "Internet est le réseau des réseaux ; le Web est un service parmi d’autres qui l’utilise, avec HTTP, les URL, le HTML et le navigateur.",
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'definition',
          stepBadge: 'Définitions',
          stepTheme: 'Site, application, API',
          stepTitle: 'Distinguer site, application Web et API',
          paragraphText:
            "Trois notions décrivent ce qu’on construit sur le Web.\n" +
            "• **Site Web** : ensemble de pages et de ressources (images, styles, scripts) sous un même domaine.\n" +
            "• **Application Web** : ajoute interaction, données et logique métier (réserver, payer, gérer un compte).\n" +
            "• **API** : interface d’échange entre systèmes ; un logiciel en interroge un autre sans passer par une page.",
          visualSchema: FIG.siteApi,
          exercise: trou(
            `${C1}_p1_q2`,
            "Un service de paiement mobile transmet automatiquement la confirmation d’un achat au logiciel d’une boutique grâce à une ___.",
            ['API', 'URL', 'page', 'balise'],
            0,
            "L’échange automatique de données entre deux systèmes passe par une API (interface de programmation).",
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'propriete',
          stepBadge: 'W3C',
          stepTheme: 'Les standards du Web',
          stepTitle: 'Connaître le rôle du W3C',
          paragraphText:
            "Le W3C (World Wide Web Consortium) est l’organisme de normalisation du Web.\n" +
            "• **Il définit** les standards HTML, CSS et XML.\n" +
            "• **Il favorise** l’interopérabilité : un site fonctionne sur différents navigateurs et appareils.\n" +
            "• **Il garantit** la pérennité du Web et sert de référence aux développeurs.\n" +
            "Un site conforme aux standards est plus accessible, mieux référencé et plus simple à maintenir.",
          exercise: qcm(
            `${C1}_p1_q3`,
            "Pourquoi le respect des standards du W3C intéresse-t-il le référencement ?",
            [
              "Parce que le W3C classe lui-même les sites dans Google",
              "Parce qu’un code standard est mieux interprété par les navigateurs, les technologies d’assistance et les robots des moteurs",
              "Parce que le W3C vend des positions dans les résultats",
              "Il n’a aucun lien avec le référencement",
            ],
            1,
            "Le W3C ne classe pas les sites ; mais un code conforme aux standards est lisible par tous les systèmes, y compris les robots d’indexation, ce qui facilite le référencement.",
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'propriete',
          stepBadge: 'WCAG',
          stepTheme: 'Quatre principes',
          stepTitle: 'Connaître les principes d’accessibilité WCAG',
          paragraphText:
            "Les WCAG reposent sur quatre principes.\n" +
            "• **Perceptible** : l’information est perçue par les sens (texte alternatif pour les images, sous-titres pour les vidéos).\n" +
            "• **Utilisable** : composants et navigation fonctionnent, y compris au clavier.\n" +
            "• **Compréhensible** : informations et interface claires.\n" +
            "• **Robuste** : contenu interprétable par de multiples navigateurs et technologies d’assistance.",
          visualSchema: FIG.wcag,
          exercise: qcm(
            `${C1}_p1_q4`,
            "Ajouter un texte alternatif décrivant chaque image informative d’une page répond d’abord à quel principe WCAG ?",
            ['Perceptible', 'Utilisable', 'Compréhensible', 'Robuste'],
            0,
            "Le texte alternatif rend l’information de l’image perceptible pour une personne qui ne la voit pas (lecteur d’écran) : c’est le principe « perceptible ».",
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'propriete',
          stepBadge: 'Lien SEO',
          stepTheme: 'Accessibilité et moteurs',
          stepTitle: 'Relier accessibilité et référencement',
          paragraphText:
            "Un moteur de recherche « lit » une page un peu comme une technologie d’assistance.\n" +
            "• **Il lit le code**, pas l’apparence : titres balisés, textes alternatifs et liens explicites l’aident.\n" +
            "• **Donc** : un site accessible est généralement plus facile à comprendre pour les moteurs.\n" +
            "• **Exemple** : un lien intitulé « Tarifs des formations » informe mieux qu’un lien « cliquez ici ».",
          exercise: vraiFaux(
            `${C1}_p1_q5`,
            "Vrai ou faux : un site accessible, aux titres bien balisés et aux images décrites, est généralement plus facile à comprendre pour les moteurs de recherche.",
            true,
            "Les moteurs lisent le code : la structure, les textes alternatifs et les liens explicites qui servent l’accessibilité servent aussi leur compréhension de la page.",
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Des liens explicites',
          stepTitle: 'Écrire des intitulés de liens utiles',
          paragraphText:
            "Un intitulé de lien doit dire où il mène.\n" +
            "• **À éviter** : « cliquez ici », « en savoir plus » répétés partout.\n" +
            "• **À préférer** : « Consulter le programme de la formation comptable ».\n" +
            "• **Double bénéfice** : la personne qui utilise un lecteur d’écran comprend la destination, et le moteur comprend le sujet de la page liée.",
          visualSchema: FIG.liens,
          exercise: trou(
            `${C1}_p1_q6`,
            "Un lien intitulé « Voir nos tarifs de livraison » est plus ___ qu’un lien « cliquez ici ».",
            ['explicite', 'rapide', 'coloré', 'court'],
            0,
            "Un intitulé explicite décrit la destination du lien, ce qui aide à la fois l’accessibilité et la compréhension par les moteurs.",
          ),
        },
        relierStep(
          7,
          'les briques du Web',
          "Chaque brique du Web a un rôle précis.\nAvant de continuer, vérifie que tu sais relier chaque élément à son rôle, de tête.",
          relier(
            `${C1}_p1_relier`,
            "Les briques du Web : relie chaque élément à son rôle.",
            [
              ['HTTP', 'Échange entre navigateur et serveur'],
              ['URL', 'Adresse d’une ressource'],
              ['HTML', 'Structure des pages'],
              ['W3C', 'Normalisation des standards du Web'],
            ],
            "HTTP fait dialoguer navigateur et serveur, l’URL localise une ressource, le HTML structure la page et le W3C définit les standards.",
          ),
        ),
      ],
    }),

    makePoint({
      id: `${C1}_p2`,
      order: 2,
      title: 'Les étapes du Web, la vie privée et les nouveaux usages',
      summary:
        "Retracer le passage du Web 1.0 au Web contemporain, distinguer distribué, décentralisé et blockchain, comprendre l’évolution du suivi publicitaire et les nouveaux comportements des internautes.",
      conceptExplanation:
        "Le Web 1.0 est celui de la consultation : des pages statiques publiées de façon centralisée, que l’internaute lit sans interagir. Le Web 2.0 est participatif : réseaux sociaux, blogs, avis, contenus générés par les utilisateurs. L’expression Web 3.0 est polysémique : elle désigne soit le Web sémantique (des données décrites pour que les machines en comprennent le sens), soit le Web décentralisé (blockchain, absence d’autorité centrale). Le Web contemporain est marqué par l’IA générative et les assistants conversationnels, le cloud, les CDN (Content Delivery Network, réseaux de diffusion qui servent les contenus depuis des serveurs proches de l’internaute) et l’edge computing (traitements au plus près de l’utilisateur), les architectures serverless (AWS, Google Cloud, Azure) et composables, les techniques de rendu SSR, SSG, ISR, les PWA (applications Web installables), ainsi que la personnalisation et l’automatisation.\n\n" +
        "Trois notions à ne pas confondre : distribué (ressources et traitements répartis sur plusieurs machines), décentralisé (gouvernance ou contrôle non concentré entre les mains d’un seul acteur), blockchain (registre distribué dont les écritures sont validées par des mécanismes de consensus). Héberger un site dans le cloud ne le rend pas décentralisé : il reste contrôlé par un fournisseur.\n\n" +
        "Le suivi publicitaire change sous la pression de la vie privée : réduction progressive de la dépendance aux cookies tiers (déposés par un autre domaine que le site visité pour suivre l’internaute de site en site), consentement et finalités explicites, mesure côté serveur et données first-party (collectées directement par le site auprès de ses visiteurs), Privacy Sandbox (approche de Google, évolutive et non universelle). Le RGPD européen impose minimisation des données, transparence et respect des droits des personnes ; de nombreux pays, dont ceux d’Afrique de l’Ouest, ont leurs propres lois de protection des données.\n\n" +
        "Les internautes cherchent désormais sur les moteurs, mais aussi sur les réseaux sociaux, les marketplaces et les assistants ; ils utilisent de plus en plus la voix, l’image et la vidéo ; ils attendent rapidité, accessibilité et personnalisation ; leurs parcours sont fragmentés entre plusieurs plateformes ; la confiance et la preuve (avis, sources, transparence) comptent davantage.",
      keyRule:
        "Web 1.0 = lire, Web 2.0 = participer, Web 3.0 = sens des données ou décentralisation ; aujourd’hui la visibilité se joue sur plusieurs plateformes, avec moins de cookies tiers et plus de données first-party collectées avec consentement.",
      workedExample: {
        title: 'Adapter la mesure d’audience à la fin des cookies tiers',
        statement:
          "Une boutique en ligne suivait ses clients grâce aux cookies tiers d’une régie publicitaire. Ces cookies sont de plus en plus bloqués. Que peut-elle faire ?",
        methodSteps: [
          "Collecter des données first-party : comptes clients, inscriptions à la newsletter, historique d’achats sur son propre site.",
          "Demander un consentement clair, avec des finalités explicites, avant tout suivi non indispensable.",
          "Mettre en place une mesure côté serveur pour les événements clés (commande, inscription).",
          "Ne garder que les données utiles (minimisation) et expliquer leur usage (transparence).",
        ],
        conclusion:
          "La boutique remplace le suivi par des tiers par ses propres données, collectées avec consentement et en quantité limitée.",
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'propriete',
          stepBadge: 'Étapes du Web',
          stepTheme: '1.0, 2.0, 3.0',
          stepTitle: 'Retracer les grandes étapes du Web',
          paragraphText:
            "Le Web a changé de nature plusieurs fois.\n" +
            "• **Web 1.0** : consultation de pages statiques, publication centralisée.\n" +
            "• **Web 2.0** : participation, réseaux sociaux, avis, contenus générés par les utilisateurs.\n" +
            "• **Web 3.0** : notion polysémique — Web sémantique (données compréhensibles par les machines) ou Web décentralisé.\n" +
            "• **Web contemporain** : IA, cloud, edge, données et personnalisation.",
          visualSchema: FIG.etapesWeb,
          exercise: qcm(
            `${C1}_p2_q1`,
            "Une plateforme où les voyageurs publient eux-mêmes leurs avis et photos d’hôtels est typique de quelle étape du Web ?",
            ['Web 1.0', 'Web 2.0', 'Web 3.0 au sens de la blockchain', 'Aucune'],
            1,
            "Des contenus produits par les utilisateurs eux-mêmes caractérisent le Web 2.0, participatif.",
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'definition',
          stepBadge: 'Technologies',
          stepTheme: 'Cloud, CDN, edge, PWA',
          stepTitle: 'Connaître les technologies du Web contemporain',
          paragraphText:
            "Plusieurs technologies structurent le Web actuel.\n" +
            "• **IA générative** et assistants conversationnels.\n" +
            "• **Cloud** ; **CDN** (Content Delivery Network) : réseau de serveurs qui livre les contenus depuis un point proche de l’internaute ; **edge computing** : traitements au plus près de l’utilisateur.\n" +
            "• **Serverless** : le code s’exécute à la demande chez un fournisseur (AWS, Google Cloud, Azure), sans gérer de serveur.\n" +
            "• **SSR, SSG, ISR** (techniques de rendu des pages), **PWA** (applications Web installables).",
          visualSchema: FIG.cdn,
          exercise: trou(
            `${C1}_p2_q2`,
            "Un réseau de serveurs répartis qui livre les images d’un site depuis un point proche de l’internaute s’appelle un ___.",
            ['CDN', 'CRM', 'CMS', 'CTA'],
            0,
            "Le CDN (Content Delivery Network, réseau de diffusion de contenu) rapproche les fichiers de l’utilisateur pour accélérer l’affichage.",
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Distribué, décentralisé, blockchain',
          stepTitle: 'Ne pas confondre décentralisé et hébergé dans le cloud',
          paragraphText:
            "Trois mots proches, trois idées différentes.\n" +
            "• **Distribué** : ressources et traitements répartis sur plusieurs machines.\n" +
            "• **Décentralisé** : le contrôle ou la gouvernance n’est pas concentré chez un seul acteur.\n" +
            "• **Blockchain** : registre distribué dont les écritures sont validées par consensus.\n" +
            "Un site hébergé dans le cloud est distribué techniquement, mais il reste contrôlé par un fournisseur : il n’est pas décentralisé.",
          visualSchema: FIG.decentralise,
          exercise: vraiFaux(
            `${C1}_p2_q3`,
            "Vrai ou faux : héberger son site chez un grand fournisseur de cloud suffit à le rendre décentralisé.",
            false,
            "Le cloud répartit les ressources, mais le contrôle reste chez un fournisseur unique ; la décentralisation suppose une gouvernance non concentrée.",
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'definition',
          stepBadge: 'Vie privée',
          stepTheme: 'Cookies tiers et first-party',
          stepTitle: 'Comprendre l’évolution du suivi publicitaire',
          paragraphText:
            "La protection de la vie privée transforme la mesure.\n" +
            "• **Cookie tiers** : déposé par un autre domaine que le site visité, pour suivre l’internaute de site en site ; de plus en plus bloqué.\n" +
            "• **Données first-party** : collectées directement par le site auprès de ses propres visiteurs.\n" +
            "• **Consentement et finalités explicites**, **mesure côté serveur**.\n" +
            "• **Privacy Sandbox** : approche de Google, évolutive et non universelle.",
          visualSchema: FIG.cookies,
          exercise: qcm(
            `${C1}_p2_q4`,
            "Une librairie en ligne enregistre, avec l’accord de ses clients, les livres qu’ils ont achetés sur son propre site. De quel type de données s’agit-il ?",
            [
              "De données first-party",
              "De données issues de cookies tiers",
              "De données achetées à un courtier",
              "De données publiques sans lien avec le site",
            ],
            0,
            "Des données collectées directement par le site auprès de ses propres clients sont des données first-party.",
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'propriete',
          stepBadge: 'RGPD',
          stepTheme: 'Minimisation et transparence',
          stepTitle: 'Connaître les principes de protection des données',
          paragraphText:
            "Le RGPD européen sert de référence à beaucoup de lois.\n" +
            "• **Minimisation** : ne collecter que les données nécessaires à la finalité.\n" +
            "• **Transparence** : expliquer clairement quelles données sont collectées et pourquoi.\n" +
            "• **Droits** : accès, rectification, opposition, effacement.\n" +
            "De nombreux pays d’Afrique de l’Ouest ont aussi leur propre loi de protection des données personnelles.",
          visualSchema: FIG.rgpd,
          exercise: trou(
            `${C1}_p2_q5`,
            "Ne collecter que les données réellement nécessaires à l’objectif poursuivi correspond au principe de ___.",
            ['minimisation', 'personnalisation', 'indexation', 'conversion'],
            0,
            "La minimisation impose de limiter la collecte aux données nécessaires à la finalité annoncée.",
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'exemple',
          stepBadge: 'Usages',
          stepTheme: 'Des parcours fragmentés',
          stepTitle: 'Comprendre les nouveaux comportements des internautes',
          paragraphText:
            "La recherche ne passe plus seulement par Google.\n" +
            "• **Lieux de recherche** : moteurs, réseaux sociaux, marketplaces, assistants vocaux ou conversationnels.\n" +
            "• **Formats** : voix, image et vidéo de plus en plus utilisés.\n" +
            "• **Attentes** : rapidité, accessibilité, personnalisation.\n" +
            "• **Parcours** fragmentés entre plusieurs plateformes ; **confiance et preuve** (avis, sources) décisives.",
          visualSchema: FIG.lieux,
          exercise: qcm(
            `${C1}_p2_q6`,
            "Une étudiante découvre un sac sur un réseau social, compare son prix sur une marketplace, lit des avis sur un forum puis l’achète sur le site de la marque. Que montre ce parcours ?",
            [
              "Que la recherche se fait uniquement sur un moteur",
              "Un parcours fragmenté entre plusieurs plateformes, où la preuve sociale compte",
              "Que les avis ne servent à rien",
              "Un retour au Web 1.0",
            ],
            1,
            "Le parcours passe par quatre plateformes et s’appuie sur des avis : c’est le parcours fragmenté typique des internautes actuels.",
          ),
        },
        relierStep(
          7,
          'les étapes du Web',
          "Chaque étape du Web a sa logique.\nAvant de continuer, vérifie que tu sais relier chaque notion à sa définition, de tête.",
          relier(
            `${C1}_p2_relier`,
            "Évolution du Web : relie chaque notion à sa définition.",
            [
              ['Web 1.0', 'Consultation de pages statiques'],
              ['Web 2.0', 'Participation et contenus des utilisateurs'],
              ['Blockchain', 'Registre distribué validé par consensus'],
              ['Cookie tiers', 'Suivi par un autre domaine que le site'],
            ],
            "Le Web 1.0 se lit, le Web 2.0 se partage, la blockchain est un registre validé par consensus, et le cookie tiers suit l’internaute pour le compte d’un autre domaine.",
          ),
        ),
      ],
    }),
  ],
};

// ==========================================================================
// CHAPITRE 2 : MOTEURS DE RECHERCHE ET RECHERCHE SÉMANTIQUE
// ==========================================================================
export const REFERENCEMENT_WEB_CH2: CurriculumChapter = {
  id: C2,
  subjectId: 'lmd_referencement_web',
  gradeLevel: 'lmd_entd_l2',
  order: 2,
  title: 'Chapitre 2 — Moteurs de recherche et recherche sémantique',
  summary:
    "Le référencement et ses familles (SEO, SEA, SMO, contenu, Web Analytics), les cinq étapes d’un moteur (exploration, rendu, indexation, classement, restitution), le PageRank, la recherche sémantique, les embeddings et la similarité cosinus, RankBrain, BERT et MUM, la recherche multimodale et générative, le RAG.",
  contentVersion: 2,
  source: 'ENTD L2 — Référencement Web, recherche sémantique et Web Analytics, partie 2',
  points: [
    makePoint({
      id: `${C2}_p1`,
      order: 1,
      title: 'Le référencement et le fonctionnement d’un moteur de recherche',
      summary:
        "Définir le référencement, distinguer SEO, SEA, SMO, marketing de contenu et Web Analytics, et connaître les cinq étapes du traitement d’une page par un moteur, dont l’exploration par lots ou incrémentale.",
      conceptExplanation:
        "Référencer une ressource, c’est la rendre découvrable, faciliter son exploration et son indexation, améliorer sa compréhension par les systèmes, accroître sa visibilité pour des intentions de recherche pertinentes, et relier cette visibilité à l’utilité pour l’internaute et aux objectifs de l’entreprise. Cinq familles se complètent : le SEO (visibilité organique, c’est-à-dire naturelle), le SEA (visibilité publicitaire sur les moteurs), le SMO (Social Media Optimization, visibilité via les médias sociaux), le marketing de contenu (répondre aux besoins d’information du public) et le Web Analytics (mesurer et interpréter les comportements des visiteurs).\n\n" +
        "Un moteur traite le Web en cinq étapes : 1) l’exploration (crawling) — des robots découvrent les URL en suivant les liens et en lisant les sitemaps ; 2) le rendu — le moteur exécute éventuellement les ressources (CSS, JavaScript) pour voir la page comme un navigateur ; 3) l’indexation — il analyse et organise l’information dans son index ; 4) le classement — il estime la pertinence des pages pour une requête ; 5) la restitution — il affiche une réponse (liste de liens, extraits, cartes, réponse générée).\n\n" +
        "Pour l’exploration : les robots suivent des liens et consultent des URL ; le sitemap facilite la découverte sans garantir l’indexation ; le fichier robots.txt contrôle certaines explorations (il dit quelles zones les robots peuvent visiter) ; les directives doivent être cohérentes entre elles (ne pas lister dans le sitemap une page interdite par robots.txt) ; les anciens noms de robots sont surtout historiques.\n\n" +
        "Deux façons d’explorer existent. L’exploration par lots (batch crawling) parcourt le Web par cycles et réindexe globalement : c’est très coûteux et surtout historique. L’exploration incrémentale met à jour en continu, en comparant l’état actuel du site avec l’historique enregistré pour ne recharger que ce qui a changé : elle est plus rapide, plus efficace, et c’est celle des moteurs modernes.",
      keyRule:
        "Exploration → rendu → indexation → classement → restitution ; le sitemap aide à découvrir mais ne garantit rien, robots.txt guide l’exploration, et les moteurs modernes explorent de façon incrémentale.",
      workedExample: {
        title: 'Diagnostiquer une page absente des résultats',
        statement:
          "Une nouvelle page « tarifs-2026 » d’une auto-école n’apparaît jamais dans Google. Elle est dans le sitemap, mais le fichier robots.txt interdit l’exploration du dossier où elle se trouve, et aucune autre page du site ne fait de lien vers elle. Quelles erreurs repérer ?",
        methodSteps: [
          "Incohérence des directives : la page est proposée dans le sitemap mais interdite par robots.txt ; le robot ne peut pas la lire.",
          "Absence de liens internes : les robots découvrent surtout les pages en suivant des liens ; une page isolée (orpheline) est mal découverte.",
          "Corrections : autoriser le dossier dans robots.txt, ajouter des liens depuis le menu ou la page d’accueil, puis demander l’inspection de l’URL.",
        ],
        conclusion:
          "Le sitemap seul ne suffit pas : il faut que l’exploration soit autorisée et que la page soit reliée au reste du site.",
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Référencement',
          stepTheme: 'Rendre découvrable et utile',
          stepTitle: 'Définir le référencement',
          paragraphText:
            "Référencer une ressource, c’est cinq choses à la fois.\n" +
            "• La rendre **découvrable**.\n" +
            "• Faciliter son **exploration** et son **indexation**.\n" +
            "• Améliorer sa **compréhension** par les systèmes.\n" +
            "• Accroître sa **visibilité** pour des intentions pertinentes.\n" +
            "• Relier cette visibilité à l’**utilité** pour l’internaute et aux **objectifs** de l’entreprise.",
          visualSchema: FIG.referencer,
          exercise: vraiFaux(
            `${C2}_p1_q1`,
            "Vrai ou faux : le référencement vise seulement à obtenir le plus grand nombre de visites possible, quel que soit leur intérêt pour l’entreprise.",
            false,
            "Le référencement relie la visibilité à des intentions pertinentes et aux objectifs de l’entreprise ; des visites sans rapport avec l’offre n’ont pas de valeur.",
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'definition',
          stepBadge: 'Familles',
          stepTheme: 'SEO, SEA, SMO…',
          stepTitle: 'Distinguer SEO, SEA, SMO et Web Analytics',
          paragraphText:
            "Cinq familles travaillent ensemble.\n" +
            "• **SEO** : visibilité organique (résultats naturels).\n" +
            "• **SEA** : visibilité publicitaire sur les moteurs.\n" +
            "• **SMO** (Social Media Optimization) : visibilité via les médias sociaux.\n" +
            "• **Marketing de contenu** : répondre aux besoins d’information du public.\n" +
            "• **Web Analytics** : mesurer et interpréter le comportement des visiteurs.",
          visualSchema: FIG.familles,
          exercise: qcm(
            `${C2}_p1_q2`,
            "Une marque optimise ses profils et ses publications sur les réseaux sociaux pour y être plus visible. Quelle famille du référencement est concernée ?",
            ['Le SEA', 'Le SMO', 'Le Web Analytics', 'Le SEO technique'],
            1,
            "Le SMO (Social Media Optimization) travaille la visibilité sur les médias sociaux.",
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'methode',
          stepBadge: 'Cinq étapes',
          stepTheme: 'Du robot à la réponse',
          stepTitle: 'Connaître les cinq étapes d’un moteur',
          paragraphText:
            "Un moteur traite le Web en cinq étapes.\n" +
            "• **1. Exploration** (crawling) : découverte des URL.\n" +
            "• **2. Rendu** : exécution éventuelle des ressources (CSS, JavaScript) pour voir la page comme un navigateur.\n" +
            "• **3. Indexation** : organisation de l’information dans l’index.\n" +
            "• **4. Classement** : estimation de la pertinence pour une requête.\n" +
            "• **5. Restitution** : affichage de la réponse (liens, extraits, cartes, réponse générée).",
          visualSchema: FIG.moteur,
          exercise: trou(
            `${C2}_p1_q3`,
            "L’étape où le moteur exécute le JavaScript d’une page pour voir son contenu final s’appelle le ___.",
            ['rendu', 'classement', 'sitemap', 'balisage'],
            0,
            "Le rendu consiste à exécuter les ressources (CSS, JavaScript) pour obtenir la page telle qu’un navigateur l’afficherait, avant l’indexation.",
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'propriete',
          stepBadge: 'Exploration',
          stepTheme: 'Robots, sitemap, robots.txt',
          stepTitle: 'Guider l’exploration des robots',
          paragraphText:
            "Les robots découvrent les pages en suivant des liens.\n" +
            "• **Sitemap** : facilite la découverte, sans garantir l’indexation.\n" +
            "• **robots.txt** : contrôle certaines explorations (zones autorisées ou non).\n" +
            "• **Cohérence** : ne pas proposer dans le sitemap une page interdite par robots.txt.\n" +
            "• **Liens internes** : une page sans aucun lien vers elle (page orpheline) est mal découverte.",
          visualSchema: FIG.exploration,
          exercise: qcm(
            `${C2}_p1_q4`,
            "Une page figure dans le sitemap d’un site. Que peut-on en conclure ?",
            [
              "Qu’elle est forcément indexée",
              "Qu’elle sera forcément en première page",
              "Que sa découverte est facilitée, sans garantie d’indexation",
              "Qu’elle est interdite aux robots",
            ],
            2,
            "Le sitemap aide les robots à découvrir les URL, mais l’indexation reste décidée par le moteur.",
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'propriete',
          stepBadge: 'Exploration',
          stepTheme: 'Par lots ou incrémentale',
          stepTitle: 'Comparer exploration par lots et incrémentale',
          paragraphText:
            "Deux modes d’exploration existent.\n" +
            "• **Par lots (batch crawling)** : exploration par cycles, réindexation globale ; très coûteuse, surtout historique.\n" +
            "• **Incrémentale** : mise à jour continue ; le robot compare le site actuel avec l’historique enregistré et ne recharge que ce qui a changé ; plus rapide et plus efficace.\n" +
            "Les moteurs modernes utilisent l’exploration incrémentale.",
          visualSchema: FIG.lots,
          exercise: trou(
            `${C2}_p1_q5`,
            "Le robot qui compare l’état actuel d’un site avec son historique pour ne recharger que les pages modifiées pratique l’exploration ___.",
            ['incrémentale', 'par lots', 'manuelle', 'payante'],
            0,
            "L’exploration incrémentale met à jour en continu ce qui a changé ; l’exploration par lots recharge tout à chaque cycle.",
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Directives contradictoires',
          stepTitle: 'Éviter les directives contradictoires',
          paragraphText:
            "Des réglages qui se contredisent bloquent le référencement.\n" +
            "• **Exemple 1** : une page listée dans le sitemap mais interdite par robots.txt.\n" +
            "• **Exemple 2** : une page importante isolée, sans aucun lien interne.\n" +
            "• **Réflexe** : vérifier que robots.txt, sitemap et liens internes racontent la même chose au robot.",
          exercise: vraiFaux(
            `${C2}_p1_q6`,
            "Vrai ou faux : si robots.txt interdit l’exploration d’un dossier, le robot pourra quand même lire normalement les pages de ce dossier dès qu’elles sont dans le sitemap.",
            false,
            "Le sitemap ne lève pas une interdiction d’exploration : ces directives sont contradictoires et la page ne sera pas lue normalement.",
          ),
        },
        relierStep(
          7,
          'les étapes d’un moteur',
          "Chaque étape du moteur a son rôle.\nAvant de continuer, vérifie que tu sais relier chaque étape à ce qu’elle fait, de tête.",
          relier(
            `${C2}_p1_relier`,
            "Fonctionnement d’un moteur : relie chaque étape à ce qu’elle fait.",
            [
              ['Exploration', 'Découvrir les URL en suivant les liens'],
              ['Indexation', 'Organiser l’information dans l’index'],
              ['Classement', 'Estimer la pertinence pour une requête'],
              ['Restitution', 'Afficher la réponse à l’internaute'],
            ],
            "Le moteur explore pour découvrir, indexe pour organiser, classe pour estimer la pertinence et restitue en affichant la réponse.",
          ),
        ),
      ],
    }),

    makePoint({
      id: `${C2}_p2`,
      order: 2,
      title: 'Indexation, classement et PageRank',
      summary:
        "Comprendre ce que fait l’indexation (doublons, versions canoniques), comment le classement combine des signaux, le principe du PageRank, son calcul simplifié et ses limites, puis le passage de la recherche lexicale à la recherche sémantique.",
      conceptExplanation:
        "L’indexation analyse le contenu et les métadonnées d’une page, détecte les doublons et choisit une version canonique (la version de référence quand plusieurs URL affichent le même contenu), prend en compte le rendu et les ressources. Elle n’est jamais garantie, et une page indexée n’est pas pour autant bien positionnée.\n\n" +
        "Le classement combine de nombreux signaux. Le PageRank, inventé par les fondateurs de Google à la fin des années 1990, mesure l’importance d’une page à partir des liens qu’elle reçoit : un lien est vu comme un « vote », et un vote venant d’une page elle-même importante pèse plus. Dans sa formule historique simplifiée, PR(A) = (1 − d) + d × [PR(T1) ÷ C(T1) + … + PR(Tn) ÷ C(Tn)], où T1…Tn sont les pages qui font un lien vers A, C(Ti) le nombre de liens sortants de la page Ti, et d le facteur d’amortissement, souvent pris égal à 0,85. Une page qui fait beaucoup de liens partage donc sa valeur entre eux. Exemple simplifié : si les sites A, C et D font tous un lien vers B, B reçoit plus de signaux de confiance.\n\n" +
        "Le PageRank ne résume pas l’algorithme de Google : le contenu, l’expérience utilisateur, des signaux d’usage et l’intelligence artificielle comptent aujourd’hui davantage, et les systèmes évoluent en permanence. Les liens restent toutefois des signaux de découverte et de confiance.\n\n" +
        "La recherche a aussi changé de nature. La recherche lexicale cherchait une correspondance entre les termes de la requête et ceux de la page. La recherche sémantique s’intéresse au sens, au contexte et à l’intention : elle reconnaît des entités (personnes, lieux, produits, organisations) et leurs relations, comprend des formulations variées et juge la pertinence au-delà de la présence exacte des mots.",
      formulas: [
        {
          name: 'PageRank (formule historique simplifiée)',
          formula: '\\text{PR}(A) = (1-d) + d\\left(\\dfrac{\\text{PR}(T_1)}{C(T_1)} + \\cdots + \\dfrac{\\text{PR}(T_n)}{C(T_n)}\\right)',
          note: 'd ≈ 0,85 ; C(Ti) = nombre de liens sortants de la page Ti.',
        },
      ],
      keyRule:
        "Indexé ne veut pas dire bien classé ; un lien venant d’une page importante qui fait peu de liens transmet plus de valeur ; mais le classement moderne repose surtout sur le sens, le contenu et l’expérience.",
      workedExample: {
        title: 'Calculer un PageRank simplifié',
        statement:
          "La page P reçoit deux liens : l’un de la page X (PageRank 2, qui fait 4 liens sortants), l’autre de la page Y (PageRank 0,8, qui fait 2 liens sortants). Avec d = 0,85, calculer PR(P) par la formule historique simplifiée.",
        methodSteps: [
          "Part transmise par X : 2 ÷ 4 = 0,5.",
          "Part transmise par Y : 0,8 ÷ 2 = 0,4.",
          "Somme des parts : 0,5 + 0,4 = 0,9.",
          "PR(P) = (1 − 0,85) + 0,85 × 0,9 = 0,15 + 0,765 = 0,915.",
        ],
        conclusion:
          "PR(P) ≈ 0,915. Si X faisait moins de liens sortants, il transmettrait davantage à P.",
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Indexation',
          stepTheme: 'Doublons et canonique',
          stepTitle: 'Comprendre l’indexation',
          paragraphText:
            "L’indexation organise l’information trouvée.\n" +
            "• **Analyse** du contenu et des métadonnées.\n" +
            "• **Doublons** : quand plusieurs URL affichent le même contenu, le moteur choisit une **version canonique** (version de référence).\n" +
            "• **Rendu** et ressources pris en compte.\n" +
            "• **Aucune garantie** : une page peut ne pas être indexée, et indexation ne veut pas dire bon positionnement.",
          visualSchema: FIG.canonique,
          exercise: trou(
            `${C2}_p2_q1`,
            "Quand plusieurs adresses affichent le même contenu, le moteur retient une version de référence appelée version ___.",
            ['canonique', 'mobile', 'payante', 'originale'],
            0,
            "La version canonique est l’URL de référence retenue parmi les doublons ; le site peut l’indiquer lui-même.",
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'definition',
          stepBadge: 'PageRank',
          stepTheme: 'Les liens comme des votes',
          stepTitle: 'Comprendre le principe du PageRank',
          paragraphText:
            "Le PageRank mesure l’importance d’une page à partir des liens qu’elle reçoit.\n" +
            "• **Un lien = un vote** de confiance.\n" +
            "• **Un vote pèse plus** s’il vient d’une page elle-même importante.\n" +
            "• **Une page qui fait beaucoup de liens** partage sa valeur entre eux : chacun en transmet moins.\n" +
            "• **Facteur d’amortissement** d, souvent 0,85.",
          visualSchema: FIG.pagerank,
          formula: {
            name: 'PageRank (formule historique simplifiée)',
            formula: '\\text{PR}(A) = (1-d) + d\\sum_{i}\\dfrac{\\text{PR}(T_i)}{C(T_i)}',
            note: 'Ti = pages qui font un lien vers A ; C(Ti) = nombre de liens sortants de Ti.',
          },
          exercise: qcm(
            `${C2}_p2_q2`,
            "Deux pages de même PageRank font chacune un lien vers ta page. La première contient 2 liens sortants, la seconde 50. Laquelle te transmet le plus de valeur ?",
            [
              "Celle qui contient 50 liens sortants",
              "Celle qui contient 2 liens sortants",
              "Les deux transmettent exactement la même valeur",
              "Aucune, les liens ne transmettent rien",
            ],
            1,
            "Une page partage son PageRank entre ses liens sortants : avec 2 liens, chacun reçoit la moitié ; avec 50, chacun n’en reçoit qu’un cinquantième.",
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'methode',
          stepBadge: 'Calcul',
          stepTheme: 'Appliquer la formule',
          stepTitle: 'Calculer un PageRank simplifié',
          paragraphText:
            "Méthode en trois temps.\n" +
            "• **1.** Pour chaque page qui fait un lien vers la page étudiée, diviser son PageRank par son nombre de liens sortants.\n" +
            "• **2.** Additionner ces parts.\n" +
            "• **3.** Calculer (1 − d) + d × somme, avec d = 0,85 sauf indication contraire.",
          visualSchema: FIG.calcul,
          exercise: qcm(
            `${C2}_p2_q3`,
            "La page Q reçoit un seul lien, venant de la page R dont le PageRank vaut 1,2 et qui fait 3 liens sortants. Avec d = 0,85, que vaut PR(Q) par la formule historique simplifiée ?",
            ['0,34', '0,49', '1,17', '0,40'],
            1,
            "Part transmise : 1,2 ÷ 3 = 0,4. PR(Q) = 0,15 + 0,85 × 0,4 = 0,15 + 0,34 = 0,49.",
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'piege',
          stepBadge: 'Limites',
          stepTheme: 'Le PageRank ne suffit pas',
          stepTitle: 'Connaître les limites du PageRank',
          paragraphText:
            "Le PageRank est un jalon historique, pas l’algorithme entier.\n" +
            "• **Le contenu** compte davantage.\n" +
            "• **L’expérience utilisateur** compte (vitesse, lisibilité, mobile).\n" +
            "• **Des signaux d’usage** comptent.\n" +
            "• **L’intelligence artificielle** influence les résultats, et les systèmes évoluent sans cesse.\n" +
            "Les liens restent des signaux de découverte et de confiance.",
          visualSchema: FIG.signaux,
          exercise: vraiFaux(
            `${C2}_p2_q4`,
            "Vrai ou faux : aujourd’hui, le classement de Google se résume au calcul du PageRank.",
            false,
            "Le PageRank n’est qu’un signal parmi beaucoup d’autres : contenu, expérience utilisateur, signaux d’usage et IA pèsent davantage.",
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'definition',
          stepBadge: 'Sémantique',
          stepTheme: 'Du mot au sens',
          stepTitle: 'Passer de la recherche lexicale à la recherche sémantique',
          paragraphText:
            "Les moteurs ne se contentent plus de comparer des mots.\n" +
            "• **Recherche lexicale** : correspondance entre les termes de la requête et ceux de la page.\n" +
            "• **Recherche sémantique** : sens, contexte et intention.\n" +
            "• **Entités et relations** : personnes, lieux, produits, organisations et leurs liens.\n" +
            "• **Formulations variées** comprises ; pertinence au-delà de la présence exacte des mots.",
          visualSchema: FIG.lexical,
          exercise: qcm(
            `${C2}_p2_q5`,
            "Un internaute tape « médicament pour faire baisser la fièvre d’un enfant » et obtient une page qui parle de « traitement antipyrétique pédiatrique » sans reprendre ses mots. Quel type de recherche l’explique ?",
            ['La recherche lexicale', 'La recherche sémantique', 'Le SEA', 'Le sitemap'],
            1,
            "La page ne contient pas les mêmes mots mais a le même sens : c’est la recherche sémantique, fondée sur le sens et l’intention.",
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'exemple',
          stepBadge: 'Entités',
          stepTheme: 'Reconnaître les entités',
          stepTitle: 'Identifier les entités d’une requête',
          paragraphText:
            "Une entité est une « chose » identifiable que le moteur connaît.\n" +
            "• **Exemples** : une ville, un monument, une entreprise, un auteur, un produit.\n" +
            "• **Relations** : « auteur de », « situé à », « fabriqué par ».\n" +
            "• **Usage** : dans « horaires du musée des civilisations », le moteur reconnaît l’entité « musée » et l’intention « connaître les horaires ».",
          visualSchema: FIG.entites,
          exercise: trou(
            `${C2}_p2_q6`,
            "Une personne, un lieu, un produit ou une organisation que le moteur sait identifier s’appelle une ___.",
            ['entité', 'balise', 'enchère', 'session'],
            0,
            "La recherche sémantique s’appuie sur des entités et sur les relations entre elles pour comprendre la requête.",
          ),
        },
        relierStep(
          7,
          'indexation et classement',
          "Chaque notion intervient à un moment précis.\nAvant de continuer, vérifie que tu sais relier chaque notion à sa définition, de tête.",
          relier(
            `${C2}_p2_relier`,
            "Indexation, classement et sens : relie chaque notion à sa définition.",
            [
              ['Version canonique', 'URL de référence parmi des doublons'],
              ['PageRank', 'Importance d’une page selon ses liens reçus'],
              ['Recherche lexicale', 'Correspondance exacte des mots'],
              ['Recherche sémantique', 'Sens, contexte et intention'],
            ],
            "La canonique choisit la bonne URL, le PageRank mesure l’importance par les liens, la recherche lexicale compare les mots et la sémantique cherche le sens.",
          ),
        ),
      ],
    }),

    makePoint({
      id: `${C2}_p3`,
      order: 3,
      title: 'Embeddings, IA de recherche, recherche multimodale et RAG',
      summary:
        "Comprendre les embeddings et la similarité cosinus, situer RankBrain, BERT et MUM, connaître la recherche multimodale, la recherche générative et ses risques, et le principe du RAG.",
      conceptExplanation:
        "Un embedding est la représentation d’un texte (ou d’une image) par un vecteur de nombres. Des textes de sens proche donnent des vecteurs proches : les vecteurs capturent des proximités sémantiques. On mesure cette proximité par la similarité cosinus : cos(u, v) = (u · v) ÷ (‖u‖ × ‖v‖), où u · v est le produit scalaire et ‖u‖ la norme. Elle vaut 1 pour deux vecteurs de même direction (sens très proche), 0 pour deux vecteurs orthogonaux (aucun rapport) et peut être négative. Exemple en deux dimensions : u = (3 ; 4) et v = (4 ; 3) ; u · v = 12 + 12 = 24 ; ‖u‖ = ‖v‖ = 5 ; cos = 24 ÷ 25 = 0,96. La recherche vectorielle compare le vecteur de la requête à ceux des documents stockés dans une base spécialisée et renvoie les plus proches. Limites : sensibilité au contexte, biais des données d’apprentissage, qualité des données.\n\n" +
        "Trois jalons de Google, qui ne sont pas un algorithme unique de classement (les systèmes de recherche sont composites) : RankBrain (2015), apprentissage automatique appliqué à la pertinence, pour interpréter des requêtes jamais vues ; BERT (2019), meilleure compréhension du langage naturel et du contexte des mots dans la phrase ; MUM (2021), approche multitâche, multimodale et multilingue annoncée.\n\n" +
        "La recherche multimodale accepte texte, image, voix, vidéo et données structurées : une image peut servir de requête, une requête peut combiner texte et image. Les contenus multimédias doivent donc être décrits (texte alternatif, légendes, transcriptions, métadonnées) : l’accessibilité renforce la compréhension.\n\n" +
        "La recherche générative et les moteurs de réponse synthétisent une réponse à partir de plusieurs sources, souvent dans une interaction conversationnelle. Conséquences : moins de clics vers les sites, importance accrue de la citation, de la traçabilité et de la confiance. Risques : hallucinations (affirmations fausses présentées comme vraies), biais, opacité. Toute réponse générée doit donc être vérifiée.\n\n" +
        "Le RAG (Retrieval-Augmented Generation, génération augmentée par la recherche) combine les deux : 1) récupérer des documents pertinents (souvent par recherche vectorielle) ; 2) injecter les passages trouvés dans le contexte du modèle ; 3) générer une réponse fondée sur ces passages ; 4) contrôler les sources et leur fraîcheur ; 5) évaluer séparément la qualité de la récupération et celle de la génération.",
      formulas: [
        {
          name: 'Similarité cosinus',
          formula: '\\cos(\\vec u, \\vec v) = \\dfrac{\\vec u \\cdot \\vec v}{\\lVert \\vec u \\rVert \\times \\lVert \\vec v \\rVert}',
          note: 'Proche de 1 : sens proches ; 0 : aucun rapport.',
        },
      ],
      keyRule:
        "Un embedding transforme un texte en vecteur, et la similarité cosinus mesure la proximité de sens ; une réponse générée doit toujours être vérifiée, et le RAG la fonde sur des documents récupérés et contrôlés.",
      workedExample: {
        title: 'Comparer une requête à deux documents',
        statement:
          "Dans un modèle simplifié à deux dimensions, la requête a pour vecteur q = (2 ; 1). Le document D1 a pour vecteur (4 ; 2) et le document D2 a pour vecteur (1 ; 3). Calculer la similarité cosinus de q avec chaque document et dire lequel est renvoyé en premier.",
        methodSteps: [
          "q · D1 = 2 × 4 + 1 × 2 = 10 ; ‖q‖ = √5 ; ‖D1‖ = √20 ; ‖q‖ × ‖D1‖ = √100 = 10 ; cos = 10 ÷ 10 = 1.",
          "q · D2 = 2 × 1 + 1 × 3 = 5 ; ‖D2‖ = √10 ; ‖q‖ × ‖D2‖ = √50 ≈ 7,07 ; cos ≈ 5 ÷ 7,07 ≈ 0,71.",
          "D1 a la même direction que q (cos = 1) : il est le plus proche en sens.",
        ],
        conclusion:
          "La recherche vectorielle renvoie D1 en premier ; D2 est moins proche (cos ≈ 0,71).",
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Embeddings',
          stepTheme: 'Un texte devient un vecteur',
          stepTitle: 'Comprendre les embeddings',
          paragraphText:
            "Un embedding représente un texte par un vecteur de nombres.\n" +
            "• **Idée** : des textes de sens proche ont des vecteurs proches.\n" +
            "• **Recherche vectorielle** : on compare le vecteur de la requête à ceux des documents d’une base spécialisée et on renvoie les plus proches.\n" +
            "• **Limites** : contexte mal saisi, biais des données d’apprentissage, qualité des données.",
          visualSchema: FIG.embedding,
          exercise: trou(
            `${C2}_p3_q1`,
            "La représentation d’un texte par un vecteur de nombres qui capture son sens s’appelle un ___.",
            ['embedding', 'backlink', 'cookie', 'sitemap'],
            0,
            "Un embedding est une représentation vectorielle : des textes de sens proche donnent des vecteurs proches.",
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'methode',
          stepBadge: 'Calcul',
          stepTheme: 'Similarité cosinus',
          stepTitle: 'Calculer une similarité cosinus',
          paragraphText:
            "La similarité cosinus mesure la proximité de deux vecteurs.\n" +
            "• **Produit scalaire** : $\\vec{u} \\cdot \\vec{v} = u_1 v_1 + u_2 v_2$.\n" +
            "• **Norme** : $\\|\\vec{u}\\| = \\sqrt{u_1^2 + u_2^2}$.\n" +
            "• **Similarité** : $\\cos(\\vec{u}, \\vec{v}) = \\dfrac{\\vec{u} \\cdot \\vec{v}}{\\|\\vec{u}\\| \\cdot \\|\\vec{v}\\|}$ (produit scalaire divisé par le produit des normes).\n" +
            "• **Lecture** : $1$ = même direction (sens très proche) ; $0$ = vecteurs orthogonaux (aucun rapport).\n" +
            "Exemple : $\\vec{u} = (3 ; 4)$, $\\vec{v} = (4 ; 3)$ : $\\dfrac{24}{5 \\times 5} = 0{,}96$.",
          visualSchema: FIG.cosinus,
          formula: {
            name: 'Similarité cosinus',
            formula: '\\cos(\\vec u, \\vec v) = \\dfrac{\\vec u \\cdot \\vec v}{\\lVert \\vec u \\rVert \\times \\lVert \\vec v \\rVert}',
          },
          exercise: qcm(
            `${C2}_p3_q2`,
            "Deux textes ont pour vecteurs simplifiés $\\vec{u} = (1 ; 2)$ et $\\vec{v} = (2 ; 1)$. Quelle est leur similarité cosinus ?",
            ['0,4', '0,8', '1', '4'],
            1,
            "$\\vec{u} \\cdot \\vec{v} = 1 \\times 2 + 2 \\times 1 = 4$ ; $\\|\\vec{u}\\| = \\|\\vec{v}\\| = \\sqrt{5}$ ; $\\|\\vec{u}\\| \\times \\|\\vec{v}\\| = 5$ ; $\\cos(\\vec{u}, \\vec{v}) = \\dfrac{4}{5} = 0{,}8$.",
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'propriete',
          stepBadge: 'Jalons',
          stepTheme: 'RankBrain, BERT, MUM',
          stepTitle: 'Situer RankBrain, BERT et MUM',
          paragraphText:
            "Trois jalons de l’IA dans la recherche Google.\n" +
            "• **RankBrain (2015)** : apprentissage automatique appliqué à la pertinence, pour interpréter des requêtes inconnues.\n" +
            "• **BERT (2019)** : compréhension du langage naturel et du contexte des mots.\n" +
            "• **MUM (2021)** : approche multitâche, multimodale et multilingue annoncée.\n" +
            "Ce ne sont pas un algorithme unique de classement : les systèmes de recherche sont composites.",
          visualSchema: FIG.jalons,
          exercise: qcm(
            `${C2}_p3_q3`,
            "Quel jalon, présenté en 2019, a amélioré la compréhension du contexte des mots dans une phrase ?",
            ['RankBrain', 'BERT', 'MUM', 'PageRank'],
            1,
            "BERT (2019) a amélioré la compréhension du langage naturel en tenant compte du contexte des mots ; RankBrain date de 2015 et MUM de 2021.",
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'propriete',
          stepBadge: 'Multimodal',
          stepTheme: 'Texte, image, voix, vidéo',
          stepTitle: 'Comprendre la recherche multimodale',
          paragraphText:
            "La recherche accepte désormais plusieurs formes d’entrée.\n" +
            "• **Formats** : texte, image, voix, vidéo, données structurées.\n" +
            "• **Une image peut servir de requête** (photographier une plante pour la reconnaître).\n" +
            "• **Une requête peut combiner** texte et image.\n" +
            "• **Conséquence** : décrire les contenus multimédias (texte alternatif, légendes, transcriptions, métadonnées).",
          visualSchema: FIG.multimodal,
          exercise: vraiFaux(
            `${C2}_p3_q4`,
            "Vrai ou faux : dans la recherche multimodale, décrire ses images et ses vidéos par des textes alternatifs, des légendes et des transcriptions aide les moteurs à les comprendre.",
            true,
            "Les métadonnées et descriptions rendent les contenus multimédias compréhensibles par les systèmes : l’accessibilité renforce la compréhension.",
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'piege',
          stepBadge: 'Génératif',
          stepTheme: 'Hallucinations et confiance',
          stepTitle: 'Connaître les risques de la recherche générative',
          paragraphText:
            "Les moteurs de réponse synthétisent une réponse à partir de plusieurs sources.\n" +
            "• **Effets** : interaction conversationnelle, moins de clics vers les sites, importance de la citation et de la traçabilité.\n" +
            "• **Risques** : hallucinations (affirmations fausses présentées comme vraies), biais, opacité.\n" +
            "• **Règle** : toute réponse générée doit être vérifiée.",
          exercise: qcm(
            `${C2}_p3_q5`,
            "Un assistant de recherche affirme avec assurance qu’une loi a été votée en 2019, alors qu’elle date de 2016, et ne cite aucune source. Quel risque de la recherche générative cela illustre-t-il ?",
            ['Une hallucination', 'Une indexation incrémentale', 'Un backlink', 'Une version canonique'],
            0,
            "Une affirmation fausse présentée comme vraie, sans source, est une hallucination : d’où l’importance de vérifier et de citer les sources.",
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'methode',
          stepBadge: 'RAG',
          stepTheme: 'Récupérer puis générer',
          stepTitle: 'Comprendre le RAG',
          paragraphText:
            "Le RAG (Retrieval-Augmented Generation) fonde la réponse sur des documents.\n" +
            "• **1. Récupérer** des documents pertinents (souvent par recherche vectorielle).\n" +
            "• **2. Injecter** les passages trouvés dans le contexte du modèle.\n" +
            "• **3. Générer** une réponse fondée sur ces passages.\n" +
            "• **4. Contrôler** les sources et leur fraîcheur.\n" +
            "• **5. Évaluer** séparément la récupération et la génération.",
          visualSchema: FIG.rag,
          exercise: trou(
            `${C2}_p3_q6`,
            "Dans un système RAG, avant de générer la réponse, on commence par ___ des documents pertinents.",
            ['récupérer', 'supprimer', 'traduire', 'imprimer'],
            0,
            "RAG signifie génération augmentée par la recherche : on récupère d’abord les documents pertinents, puis on génère une réponse fondée sur eux.",
          ),
        },
        relierStep(
          7,
          'l’IA dans la recherche',
          "Chaque notion d’IA a son rôle dans la recherche.\nAvant de continuer, vérifie que tu sais relier chaque notion à sa définition, de tête.",
          relier(
            `${C2}_p3_relier`,
            "IA et recherche : relie chaque notion à sa définition.",
            [
              ['Embedding', 'Texte représenté par un vecteur'],
              ['Similarité cosinus', 'Mesure de proximité entre vecteurs'],
              ['Hallucination', 'Affirmation fausse présentée comme vraie'],
              ['RAG', 'Réponse générée à partir de documents récupérés'],
            ],
            "L’embedding code le sens en vecteur, la similarité cosinus compare les vecteurs, l’hallucination est le risque principal de l’IA générative, et le RAG fonde la réponse sur des documents.",
          ),
        ),
      ],
    }),
  ],
};
