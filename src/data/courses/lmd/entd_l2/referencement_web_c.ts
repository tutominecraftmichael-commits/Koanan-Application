import type { CurriculumChapter } from '../../../../lib/curriculum/types';
import { makePoint, qcm, relier, relierStep, trou, vraiFaux } from './_helpers';
import { barres, chaines, droiteNum, echanges, emboites, entonnoir, etoile, frise, plan, processus, pyramide } from './_figures';

// Schémas dessinés par le code : contenu de la carte, jamais les données de la question.
type Pt = [number, number];
const rect = (x1: number, y1: number, x2: number, y2: number): Pt[] => [[x1, y1], [x2, y1], [x2, y2], [x1, y2]];
const FIG = {
  risques: etoile(
    'Cinq risques d’un site en JavaScript',
    'Le moteur doit exécuter le script pour voir la page : tout ce qui n’existe qu’après exécution est fragile.',
    'Site en\nJavaScript',
    [
      { label: 'Contenu absent\ndu HTML initial', color: 'orange' },
      { label: 'Liens créés\naprès exécution', color: 'violet' },
      { label: 'Métadonnées\ndynamiques', color: 'blue' },
      { label: 'Rendu coûteux\nou retardé', color: 'slate' },
      { label: 'Erreurs\nJavaScript', color: 'orange' },
    ],
    'orange',
  ),
  liens: chaines(
    'Vrai lien ou faux lien ?',
    'Les robots découvrent les pages en suivant les vrais liens.',
    ['Élément', 'Nature', 'Pour le robot'],
    [
      ['balise a\navec href', 'vrai lien', 'il suit le lien'],
      ['bouton qui change\nde page par script', 'faux lien', 'page mal\ndécouverte'],
    ],
    ['slate', 'blue', 'green'],
  ),
  rendu: echanges('Rendu côté client ou côté serveur', 'En CSR, le robot reçoit un HTML presque vide ; en SSR, il reçoit tout le contenu tout de suite.', [
    { titre: 'CSR : le navigateur construit la page', gauche: 'Serveur', droite: 'Navigateur\nou robot', aller: 'HTML presque vide', couleurs: ['slate', 'orange'] },
    { titre: 'SSR : le serveur construit la page', gauche: 'Serveur', droite: 'Navigateur\nou robot', aller: 'HTML complet', couleurs: ['slate', 'green'] },
  ]),
  statique: chaines(
    'Deux modes statiques',
    'Une PWA, qui se comporte comme une application, doit elle aussi rester lisible par les robots.',
    ['Mode', 'Construction', 'Atout'],
    [
      ['SSG', 'une fois, à la\nmise en ligne', 'très rapide ;\ncontenus stables'],
      ['ISR', 'reconstruit régulièrement\nou à la demande', 'rapide et\nrafraîchi'],
    ],
    ['slate', 'blue', 'green'],
  ),
  choixRendu: processus('Choisir le rendu selon la page', 'Le rôle de la page décide du mode de rendu.', {
    direction: 'vertical',
    steps: [
      { label: 'Une page du site', kind: 'start', color: 'slate' },
      { label: 'Doit-elle être référencée ?', kind: 'decision', color: 'blue', branchLabel: 'Non', branchTarget: 'espace privé après connexion : CSR possible' },
      { label: 'Son contenu est-il stable ?', kind: 'decision', color: 'violet', branchLabel: 'Non', branchTarget: 'stock, prix : SSR ou ISR' },
      { label: 'Article, page de service : SSG', kind: 'end', color: 'green' },
    ],
  }),
  lcp: droiteNum('LCP : le chargement', 'Temps d’affichage du plus grand élément visible, en secondes : bon jusqu’à 2,5 s.', {
    min: 0,
    max: 5,
    pas: 1,
    intervalles: [
      { from: 0, to: 2.5, color: 'green', label: 'bon' },
      { from: 2.5, to: 5, color: 'orange', label: 'à corriger' },
    ],
    points: [{ x: 2.5, color: 'slate', below: '2,5 s' }],
  }),
  inp: droiteNum('INP : la réactivité', 'Délai entre une interaction et la mise à jour visible, en millisecondes : bon jusqu’à 200 ms.', {
    min: 0,
    max: 500,
    pas: 100,
    intervalles: [
      { from: 0, to: 200, color: 'green', label: 'bon' },
      { from: 200, to: 500, color: 'orange', label: 'à corriger' },
    ],
    points: [{ x: 200, color: 'slate', below: '200 ms' }],
  }),
  cls: droiteNum('CLS : la stabilité', 'Score sans unité des décalages inattendus de la mise en page : bon jusqu’à 0,1.', {
    min: 0,
    max: 0.3,
    pas: 0.1,
    intervalles: [
      { from: 0, to: 0.1, color: 'green', label: 'bon' },
      { from: 0.1, to: 0.3, color: 'orange', label: 'à corriger' },
    ],
    points: [{ x: 0.1, color: 'slate', below: '0,1' }],
  }),
  labo: chaines(
    'Laboratoire ou terrain ?',
    'Un bon score de laboratoire ne garantit pas une bonne expérience réelle.',
    ['Source', 'Conditions', 'Usage'],
    [
      ['Laboratoire', 'simulées et contrôlées\n(Lighthouse)', 'diagnostiquer,\ntester une correction'],
      ['Terrain', 'vrais utilisateurs,\ntéléphones et réseaux', 'juger l’expérience\nréelle'],
    ],
    ['slate', 'blue', 'green'],
  ),
  remedes: chaines(
    'À chaque indicateur, ses remèdes',
    'On corrige l’indicateur qui dépasse son seuil.',
    ['Indicateur', 'Remèdes'],
    [
      ['LCP', 'images compressées, serveur rapide,\nCDN et mise en cache'],
      ['INP', 'moins de JavaScript lourd,\nlongues tâches découpées'],
      ['CLS', 'dimensions des images,\nplace réservée aux publicités'],
    ],
    ['slate', 'blue'],
  ),
  rapport: chaines(
    'Lire un rapport : valeur, seuil, verdict',
    'Exemple de la carte : seule la réactivité pose problème.',
    ['Valeur mesurée', 'Seuil', 'Verdict'],
    [
      ['LCP = 2,1 s', 'bon jusqu’à 2,5 s', 'bon'],
      ['INP = 340 ms', 'bon jusqu’à 200 ms', 'à corriger'],
      ['CLS = 0,08', 'bon jusqu’à 0,1', 'bon'],
    ],
    ['slate', 'blue', 'green'],
  ),
  outils: etoile(
    'Les cinq outils du référenceur',
    'Chaque outil répond à une question différente.',
    'Audit\nSEO',
    [
      { label: 'Search Console\nvisibilité Google', color: 'blue' },
      { label: 'Analytics 4\ncomportement', color: 'green' },
      { label: 'Google Ads,\nKeyword Planner', color: 'orange' },
      { label: 'Screaming Frog\nexploration', color: 'violet' },
      { label: 'Lighthouse,\nPageSpeed Insights', color: 'slate' },
    ],
  ),
  ctr: entonnoir(
    'Le taux de clics dans la Search Console',
    'Exemple de la carte ; un CTR faible pour une bonne position signale souvent un title ou une description peu engageants.',
    [{ label: '20 000 impressions' }, { label: '300 clics' }],
    [{ apres: 0, text: 'CTR = 300 ÷ 20 000\n× 100 = 1,5 %' }],
  ),
  ga4: etoile(
    'GA4 : tout est événement',
    'Chaque action du visiteur est un événement, accompagné de paramètres.',
    'Événements\nGA4',
    [
      { label: 'Vue de page', color: 'blue' },
      { label: 'Clic', color: 'violet' },
      { label: 'Défilement', color: 'orange' },
      { label: 'Formulaire', color: 'green' },
      { label: 'Achat', color: 'slate' },
    ],
    'green',
  ),
  engagee: processus('Quand une session est-elle engagée ?', 'Une seule des trois conditions suffit.', {
    direction: 'vertical',
    steps: [
      { label: 'Une session', kind: 'start', color: 'slate' },
      { label: 'Dure-t-elle plus de 10 secondes ?', kind: 'decision', color: 'blue', branchLabel: 'Oui', branchTarget: 'session engagée' },
      { label: 'Compte-t-elle au moins deux pages vues ?', kind: 'decision', color: 'violet', branchLabel: 'Oui', branchTarget: 'session engagée' },
      { label: 'Contient-elle une conversion ?', kind: 'decision', color: 'orange', branchLabel: 'Oui', branchTarget: 'session engagée' },
      { label: 'Sinon : session non engagée', kind: 'end', color: 'slate' },
    ],
  }),
  avantApres: plan('Avant le clic, après le clic', 'La Search Console voit ce qui se passe dans la recherche Google ; GA4 voit ce que font les visiteurs une fois sur le site.', {
    xMin: 0,
    xMax: 20,
    yMin: 0,
    yMax: 8,
    pas: 0,
    axes: false,
    hauteur: 230,
    zones: [
      { pts: rect(0.5, 1.5, 9.3, 6.5), color: 'blue' },
      { pts: rect(10.7, 1.5, 19.5, 6.5), color: 'green' },
    ],
    segments: [
      { a: [0.5, 0.7], b: [19.5, 0.7], color: 'slate', arrow: true, width: 2 },
      { a: [10, 0.3], b: [10, 7.0], color: 'orange', dashed: true, width: 2 },
    ],
    textes: [
      { at: [10, 7.4], text: 'clic', color: 'orange', bold: true },
      { at: [4.9, 5.6], text: 'Avant le clic', color: 'blue', bold: true },
      { at: [4.9, 4.6], text: 'Search Console', color: 'blue', bold: true, size: 12 },
      { at: [4.9, 3.6], text: 'impressions, positions,', color: 'blue' },
      { at: [4.9, 2.8], text: 'indexation', color: 'blue' },
      { at: [4.9, 1.95], text: 'recherche Google seulement', color: 'blue', size: 10 },
      { at: [15.1, 5.6], text: 'Après le clic', color: 'green', bold: true },
      { at: [15.1, 4.6], text: 'GA4', color: 'green', bold: true, size: 12 },
      { at: [15.1, 3.6], text: 'comportement,', color: 'green' },
      { at: [15.1, 2.8], text: 'conversions', color: 'green' },
      { at: [15.1, 1.95], text: 'toutes les sources', color: 'green', size: 10 },
    ],
  }),
  frog: etoile(
    'Ce que relève Screaming Frog',
    'Il parcourt le site comme un robot et liste toutes les URL trouvées.',
    'Screaming\nFrog',
    [
      { label: 'Titres, descriptions,\ndirectives', color: 'blue' },
      { label: 'Codes HTTP,\nredirections', color: 'orange' },
      { label: 'Liens internes,\npages orphelines', color: 'violet' },
      { label: 'Exports vers\nun tableur', color: 'green' },
    ],
    'violet',
  ),
  orphelines: plan('Repérer les pages orphelines', 'On croise les URL trouvées en suivant les liens avec celles du sitemap ou de GA4 : celles qui ne sont jamais atteintes par les liens sont orphelines.', {
    xMin: 0,
    xMax: 20,
    yMin: 0,
    yMax: 10,
    pas: 0,
    axes: false,
    hauteur: 260,
    cercles: [
      { c: [7.5, 4.8], r: 3.9, color: 'blue', fill: true },
      { c: [12.5, 4.8], r: 3.9, color: 'orange', fill: true },
    ],
    textes: [
      { at: [6, 9.4], text: 'URL trouvées par les liens', color: 'blue', bold: true },
      { at: [14.5, 9.4], text: 'URL du sitemap ou de GA4', color: 'orange', bold: true },
      { at: [5.4, 4.6], text: 'reliées', color: 'blue' },
      { at: [10, 4.6], text: 'les deux', size: 10 },
      { at: [14.3, 5.0], text: 'orphelines', color: 'orange', bold: true, size: 12 },
      { at: [14.3, 4.1], text: 'jamais atteintes', color: 'orange', size: 10 },
    ],
  }),
  lighthouse: etoile(
    'Les quatre catégories de Lighthouse',
    'Chaque catégorie reçoit une note sur 100 ; ce sont des données de laboratoire, avec un diagnostic des ressources à améliorer.',
    'Lighthouse\nnote sur 100',
    [
      { label: 'Performance', color: 'blue' },
      { label: 'Accessibilité', color: 'violet' },
      { label: 'SEO', color: 'green' },
      { label: 'Bonnes pratiques', color: 'orange' },
    ],
    'slate',
  ),
  psi: pyramide('Ce que montre PageSpeed Insights', 'Service en ligne de Google : on voit à la fois le diagnostic et l’expérience réelle.', {
    style: 'stack',
    layers: [
      { badge: '1', title: 'Analyse Lighthouse', subtitle: 'données de laboratoire : le diagnostic', color: 'blue' },
      { badge: '2', title: 'Données de terrain', subtitle: 'vrais utilisateurs, si la page a assez de trafic', color: 'green' },
    ],
  }),
  modeles: plan('Corriger un modèle de page', 'Toutes les pages d’un même modèle partagent les mêmes défauts : corriger le modèle les améliore toutes d’un coup, puis on mesure avant et après.', {
    xMin: 0,
    xMax: 20,
    yMin: 0,
    yMax: 10,
    pas: 0,
    axes: false,
    hauteur: 250,
    zones: [
      { pts: rect(0.5, 3.8, 6, 6.2), color: 'violet' },
      ...[10, 12, 14, 16, 18].flatMap((x) => [7.2, 4.5, 1.8].map((y) => ({ pts: rect(x - 0.6, y - 0.75, x + 0.6, y + 0.75), color: 'blue' as const }))),
    ],
    segments: [
      { a: [6.1, 5.4], b: [9.1, 7.2], color: 'violet', arrow: true, width: 2 },
      { a: [6.1, 5], b: [9.1, 4.5], color: 'violet', arrow: true, width: 2 },
      { a: [6.1, 4.6], b: [9.1, 1.8], color: 'violet', arrow: true, width: 2 },
    ],
    textes: [
      { at: [3.25, 5.2], text: 'Modèle', color: 'violet', bold: true },
      { at: [3.25, 4.3], text: 'fiche produit', color: 'violet' },
      { at: [14, 9.3], text: 'des centaines de fiches', color: 'blue', bold: true },
    ],
  }),
  quelOutil: chaines(
    'Une question, un outil',
    'Chaque question du référenceur a son outil.',
    ['Question', 'Outil'],
    [
      ['Ma page est-elle indexée ?', 'Search Console'],
      ['Combien remplissent le formulaire ?', 'GA4'],
      ['Quelles pages renvoient une 404 ?', 'Screaming Frog'],
      ['Pourquoi ma page est-elle lente ?', 'Lighthouse ou PageSpeed Insights'],
      ['Quels mots-clés viser en publicité ?', 'Keyword Planner'],
    ],
    ['slate', 'blue'],
  ),
  kpi: emboites('Métriques et KPI', 'Toute mesure est une métrique ; seule celle qui est liée à un objectif, avec une cible et une échéance, devient un KPI. Les métriques de vanité flattent sans servir l’objectif.', [
    { label: 'Métriques', sub: 'sessions, pages vues, abonnés…', color: 'slate' },
    { label: 'KPI', sub: 'liée à un objectif,\navec une cible et une échéance', color: 'green' },
  ]),
  conversion: entonnoir(
    'Le taux de conversion',
    'Exemple de la carte : la part des sessions qui aboutissent à l’action attendue.',
    [{ label: '2 000 sessions' }, { label: '40 demandes de devis' }],
    [{ apres: 0, text: 'taux = 40 ÷ 2 000\n× 100 = 2 %' }],
  ),
  roles: etoile(
    'À qui sert le plan de marquage ?',
    'On le rédige avant d’installer les outils, puis on le tient à jour à chaque évolution du site.',
    'Plan de\nmarquage',
    [
      { label: 'Marketing\nce qu’il veut savoir', color: 'orange' },
      { label: 'Développeurs\nce qu’ils installent', color: 'blue' },
      { label: 'Analystes\nce qu’ils lisent', color: 'green' },
    ],
    'violet',
  ),
  marquage: processus('Les six rubriques d’un plan de marquage', 'De ce que l’on veut savoir jusqu’au test de chaque événement.', {
    direction: 'vertical',
    steps: [
      { label: 'Objectifs', sublabel: 'ce que l’on veut savoir', kind: 'start', color: 'blue' },
      { label: 'Événements', sublabel: 'formulaire, clic sur le téléphone, téléchargement', kind: 'process', color: 'blue' },
      { label: 'Paramètres', sublabel: 'nom du formulaire, page, montant', kind: 'process', color: 'violet' },
      { label: 'Nommage', sublabel: 'court, en minuscules, toujours identique', kind: 'process', color: 'violet' },
      { label: 'Consentement', sublabel: 'ne mesurer que ce qui est accepté', kind: 'process', color: 'orange' },
      { label: 'Recette', sublabel: 'tester chaque événement avant de l’utiliser', kind: 'end', color: 'green' },
    ],
  }),
  nommage: chaines(
    'Un nom unique par action',
    'Exemple de la carte : trois noms pour la même action éclatent les rapports.',
    ['Nommage', 'Dans les rapports'],
    [
      ['« Formulaire OK », « envoi form »,\n« FORM-SUBMIT »', 'trois lignes séparées,\ntotal faux'],
      ['un seul nom en minuscules,\nnoté dans le plan', 'une seule ligne,\ntotal juste'],
    ],
    ['slate', 'blue'],
  ),
  attribution: frise('Premier clic et dernier clic', 'Exemple de parcours de la carte avant l’achat : chaque modèle donne tout le mérite à un seul point de contact.', [
    { date: 'Réseau social', label: 'premier clic :\n100 % ici', color: 'violet' },
    { date: 'Recherche', label: 'point de\ncontact', color: 'slate' },
    { date: 'Email', label: 'point de\ncontact', color: 'slate' },
    { date: 'Visite directe', label: 'dernier clic :\n100 % ici', color: 'orange' },
  ]),
  position: barres('Modèle basé sur la position (en milliers de FCFA)', 'Exemple de la carte : vente de 100 000 FCFA, quatre contacts. Avec le modèle linéaire, chacun recevrait 25 000 FCFA.', {
    bars: [
      { label: '1er contact', value: 40, color: 'violet', annotation: '40 (40 %)' },
      { label: '2e contact', value: 10, color: 'slate', annotation: '10 (10 %)' },
      { label: '3e contact', value: 10, color: 'slate', annotation: '10 (10 %)' },
      { label: 'Dernier contact', value: 40, color: 'orange', annotation: '40 (40 %)' },
    ],
  }),
  limites: etoile(
    'Les limites de l’attribution',
    'L’attribution reste imparfaite : elle montre des corrélations, pas des causes.',
    'Attribution',
    [
      { label: 'Plusieurs\nappareils', color: 'blue' },
      { label: 'Consentement,\nfin des cookies tiers', color: 'violet' },
      { label: 'Influences\nhors ligne', color: 'orange' },
      { label: 'Corrélation,\npas causalité', color: 'slate' },
    ],
    'slate',
  ),
  audit: processus('Mener un audit intégrateur', 'L’audit rassemble tout le cours ; les priorités se fixent selon l’impact et l’effort.', {
    direction: 'vertical',
    steps: [
      { label: '1. Objectif et publics', kind: 'start', color: 'blue' },
      { label: '2. Visibilité', sublabel: 'Search Console, SERP', kind: 'process', color: 'blue' },
      { label: '3. Technique', sublabel: 'Screaming Frog, codes HTTP, rendu, Core Web Vitals', kind: 'process', color: 'violet' },
      { label: '4. Contenu et intention', kind: 'process', color: 'violet' },
      { label: '5. Mesure', sublabel: 'KPI, plan de marquage, consentement', kind: 'process', color: 'orange' },
      { label: '6. Priorités', sublabel: 'impact et effort, documentation, avant / après', kind: 'end', color: 'green' },
    ],
  }),
};

const C4 = 'lmd_entd_l2_referencement_web_ch4';
const C5 = 'lmd_entd_l2_referencement_web_ch5';
const C6 = 'lmd_entd_l2_referencement_web_ch6';

// ==========================================================================
// CHAPITRE 4 : JAVASCRIPT SEO ET PERFORMANCES
// ==========================================================================
export const REFERENCEMENT_WEB_CH4: CurriculumChapter = {
  id: C4,
  subjectId: 'lmd_referencement_web',
  gradeLevel: 'lmd_entd_l2',
  order: 4,
  title: 'Chapitre 4 — JavaScript SEO et performances',
  summary:
    "Comprendre pourquoi un site construit en JavaScript pose des problèmes particuliers de référencement, choisir le bon mode de rendu (CSR, SSR, SSG, ISR), puis mesurer l’expérience avec les Core Web Vitals (LCP, INP, CLS) et distinguer données de laboratoire et données de terrain.",
  contentVersion: 2,
  source: 'ENTD L2 — Référencement Web, partie 4',
  points: [
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C4}_p1`,
      order: 1,
      title: 'Le JavaScript SEO et les modes de rendu',
      summary:
        "Connaître les cinq risques d’un site JavaScript pour le référencement et les modes de rendu CSR, SSR, SSG et ISR.",
      conceptExplanation:
        "Beaucoup de sites modernes sont construits avec des bibliothèques JavaScript (React, Vue, Angular) ou des cadres comme Next.js. Pour le SEO, c’est spécifique pour cinq raisons : le contenu peut être absent du HTML initial (le serveur envoie une page presque vide que le JavaScript remplit ensuite) ; les liens peuvent n’être créés qu’après l’exécution du script (un bouton qui change de page sans vrai lien a avec href n’est pas suivi par les robots) ; les métadonnées (title, meta description, canonical) peuvent être modifiées dynamiquement ; le rendu peut être coûteux ou retardé, car le moteur doit exécuter le JavaScript, ce qui prend des ressources et peut être reporté ; enfin, une erreur JavaScript peut bloquer l’affichage et donc la découvrabilité du contenu.\n\n" +
        "On choisit donc un mode de rendu. CSR (Client-Side Rendering, rendu côté client) : le navigateur reçoit un HTML presque vide et construit la page lui-même ; simple pour les applications, mais risqué pour le SEO. SSR (Server-Side Rendering, rendu côté serveur) : le serveur construit le HTML complet à chaque demande ; le robot reçoit tout le contenu immédiatement. SSG (Static Site Generation, génération statique) : les pages sont construites une fois, au moment de la mise en ligne, puis servies très vite ; idéal pour les contenus qui changent peu. ISR (Incremental Static Regeneration, régénération statique incrémentale) : des pages statiques reconstruites régulièrement ou à la demande, compromis entre la vitesse du SSG et la fraîcheur du SSR. Les PWA (Progressive Web Apps) sont des sites qui se comportent comme des applications (installation, mode hors ligne) et doivent elles aussi offrir un contenu lisible par les robots.",
      keyRule:
        "Pour le SEO, le contenu, les liens et les métadonnées importants doivent être présents dans le HTML reçu : on privilégie le SSR, le SSG ou l’ISR pour les pages à référencer, et de vrais liens a avec href.",
      workedExample: {
        title: 'Diagnostiquer une boutique invisible',
        statement:
          "Une boutique en ligne construite en CSR n’a que 12 pages indexées sur 900 produits. En affichant le code source reçu, on voit une page presque vide contenant seulement un conteneur et un fichier script. La navigation entre catégories se fait par des boutons qui déclenchent du JavaScript. Que conclure et que proposer ?",
        methodSteps: [
          "Le contenu est absent du HTML initial : le robot doit exécuter le JavaScript pour le voir, ce qui est coûteux et retardé.",
          "Les boutons de navigation ne sont pas de vrais liens a avec href : le robot ne découvre pas les pages produits.",
          "Proposer le SSR (ou le SSG avec ISR pour les fiches produits qui changent peu) afin que chaque page arrive complète.",
          "Remplacer les boutons de navigation par de vrais liens et vérifier que title et canonical sont présents dès le HTML reçu.",
        ],
        conclusion:
          "Le problème vient du rendu côté client : en envoyant un HTML complet et de vrais liens, les fiches produits deviennent découvrables et indexables.",
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'JavaScript SEO',
          stepTheme: 'Pourquoi c’est spécifique',
          stepTitle: 'Connaître les risques d’un site JavaScript',
          paragraphText:
            "Un site construit en JavaScript pose cinq risques pour le SEO.\n" +
            "• **Contenu absent** du HTML initial.\n" +
            "• **Liens créés après exécution** du script.\n" +
            "• **Métadonnées dynamiques** (title, description, canonical modifiés par le script).\n" +
            "• **Rendu coûteux ou retardé** pour le moteur.\n" +
            "• **Erreurs JavaScript** qui bloquent la découvrabilité.",
          visualSchema: FIG.risques,
          exercise: qcm(
            `${C4}_p1_q1`,
            "Quand on affiche le code source reçu d’une page, on ne voit qu’un conteneur vide et un fichier script, alors que la page affichée à l’écran est pleine de texte. Quel risque SEO cela montre-t-il ?",
            [
              "Le contenu est absent du HTML initial",
              "La page a trop de titres h1",
              "Le sitemap est trop long",
              "La meta description est trop courte",
            ],
            0,
            "Le texte n’apparaît qu’après exécution du JavaScript : il est absent du HTML initial, et le moteur doit faire un rendu coûteux pour le voir.",
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Les faux liens',
          stepTitle: 'Utiliser de vrais liens',
          paragraphText:
            "Les robots découvrent les pages en suivant les liens.\n" +
            "• **Vrai lien** : balise a avec un attribut href qui contient l’adresse.\n" +
            "• **Faux lien** : bouton ou zone cliquable qui change de page uniquement par JavaScript.\n" +
            "• **Conséquence** : les pages atteintes seulement par de faux liens restent mal découvertes.",
          visualSchema: FIG.liens,
          exercise: vraiFaux(
            `${C4}_p1_q2`,
            "Vrai ou faux : un bouton qui change de page uniquement grâce à du JavaScript, sans balise a ni attribut href, est suivi par les robots aussi bien qu’un lien classique.",
            false,
            "Les robots suivent les vrais liens a avec href ; une navigation purement JavaScript peut laisser des pages non découvertes.",
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'definition',
          stepBadge: 'Rendu',
          stepTheme: 'CSR et SSR',
          stepTitle: 'Distinguer rendu côté client et côté serveur',
          paragraphText:
            "Deux façons de construire la page.\n" +
            "• **CSR** (Client-Side Rendering) : le navigateur reçoit un HTML presque vide et construit la page ; risqué pour le SEO.\n" +
            "• **SSR** (Server-Side Rendering) : le serveur construit le HTML complet à chaque demande ; le robot reçoit tout le contenu tout de suite.",
          visualSchema: FIG.rendu,
          exercise: trou(
            `${C4}_p1_q3`,
            "Le mode de rendu dans lequel le serveur construit le HTML complet de la page à chaque demande s’appelle le ___.",
            ['SSR', 'CSR', 'CLS', 'CPC'],
            0,
            "SSR signifie Server-Side Rendering : rendu côté serveur. Le CSR, lui, laisse le navigateur construire la page.",
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'definition',
          stepBadge: 'Rendu',
          stepTheme: 'SSG et ISR',
          stepTitle: 'Connaître la génération statique',
          paragraphText:
            "Deux modes statiques très rapides.\n" +
            "• **SSG** (Static Site Generation) : pages construites une fois, à la mise en ligne, puis servies très vite ; idéal pour les contenus qui changent peu.\n" +
            "• **ISR** (Incremental Static Regeneration) : pages statiques reconstruites régulièrement ou à la demande ; vitesse du SSG et fraîcheur proche du SSR.\n" +
            "• **PWA** : site qui se comporte comme une application (installation, hors ligne), qui doit rester lisible par les robots.",
          visualSchema: FIG.statique,
          exercise: qcm(
            `${C4}_p1_q4`,
            "Un site d’actualités veut des pages servies très vite, mais mises à jour toutes les dix minutes sans tout reconstruire. Quel mode de rendu convient le mieux ?",
            ['CSR', 'SSG pur, reconstruit une fois par an', 'ISR', 'Aucun rendu'],
            2,
            "L’ISR régénère les pages statiques à intervalle régulier : elles restent rapides tout en étant rafraîchies souvent.",
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Choisir son rendu',
          stepTitle: 'Choisir le rendu selon le type de page',
          paragraphText:
            "Le choix dépend du rôle de la page.\n" +
            "• **Page à référencer qui change souvent** (stock, prix) : SSR ou ISR.\n" +
            "• **Page à référencer stable** (article, page de service) : SSG.\n" +
            "• **Espace privé après connexion** (tableau de bord client) : CSR possible, car ces pages n’ont pas à être indexées.",
          visualSchema: FIG.choixRendu,
          exercise: qcm(
            `${C4}_p1_q5`,
            "Pour quelle page le rendu côté client (CSR) pose-t-il le moins de problème de référencement ?",
            [
              "La fiche d’un produit vendu en ligne",
              "L’espace personnel d’un client après connexion",
              "Un article de blog qui doit attirer des visiteurs",
              "La page d’accueil du site",
            ],
            1,
            "Un espace privé après connexion n’a pas vocation à apparaître dans les résultats : le CSR y est acceptable, contrairement aux pages publiques à référencer.",
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'propriete',
          stepBadge: 'Vérifier',
          stepTheme: 'HTML reçu et HTML rendu',
          stepTitle: 'Vérifier ce que reçoit le robot',
          paragraphText:
            "Pour auditer un site JavaScript, on compare deux versions.\n" +
            "• **HTML reçu** : le code envoyé par le serveur, avant tout script.\n" +
            "• **HTML rendu** : la page après exécution du JavaScript.\n" +
            "• **Outil** : l’inspection d’URL de la Search Console montre la page telle que le moteur l’a rendue.\n" +
            "• **Contrôle** : contenu, liens, title et canonical doivent être présents, idéalement dès le HTML reçu.",
          exercise: trou(
            `${C4}_p1_q6`,
            "Pour voir une page telle que le moteur de Google l’a rendue, on utilise l’inspection d’URL de la Search ___.",
            ['Console', 'Ads', 'Trends', 'Maps'],
            0,
            "L’outil d’inspection d’URL de la Google Search Console affiche la page explorée et rendue par le moteur.",
          ),
        },
        relierStep(
          7,
          'les modes de rendu',
          "Chaque mode de rendu construit la page à un moment différent.\nAvant de continuer, vérifie que tu sais relier chaque sigle à sa définition, de tête.",
          relier(
            `${C4}_p1_relier`,
            "Modes de rendu : relie chaque sigle à sa définition.",
            [
              ['CSR', 'Page construite par le navigateur'],
              ['SSR', 'Page construite par le serveur à chaque demande'],
              ['SSG', 'Pages construites une fois à la mise en ligne'],
              ['ISR', 'Pages statiques régénérées régulièrement'],
            ],
            "CSR : côté client ; SSR : côté serveur à chaque demande ; SSG : génération statique une fois ; ISR : régénération statique incrémentale.",
          ),
        ),
      ],
    }),

    // ------------------------------------------------------------------------
    makePoint({
      id: `${C4}_p2`,
      order: 2,
      title: 'Performances et Core Web Vitals',
      summary:
        "Connaître les trois Core Web Vitals (LCP, INP, CLS) et leurs seuils, distinguer données de laboratoire et de terrain, et proposer des améliorations.",
      conceptExplanation:
        "L’expérience de page se mesure avec les Core Web Vitals (signaux Web essentiels), trois indicateurs définis par Google. Le LCP (Largest Contentful Paint) mesure le temps d’affichage du plus grand élément visible (grande image, bloc de texte principal) : il est bon s’il est inférieur ou égal à 2,5 secondes. L’INP (Interaction to Next Paint) mesure la réactivité : le délai entre une interaction de l’utilisateur (clic, appui sur une touche) et la mise à jour visible de la page ; il est bon s’il est inférieur ou égal à 200 millisecondes. L’INP a remplacé le FID en 2024. Le CLS (Cumulative Layout Shift) mesure la stabilité visuelle : les décalages inattendus de la mise en page (un bouton qui bouge parce qu’une publicité se charge au-dessus) ; il est bon s’il est inférieur ou égal à 0,1.\n\n" +
        "On distingue deux sources de données. Les données de laboratoire sont mesurées dans un environnement simulé et contrôlé (Lighthouse) : utiles pour diagnostiquer et tester une correction. Les données de terrain viennent des vrais utilisateurs, avec leurs vrais téléphones et réseaux (rapport d’expérience de Chrome, repris dans PageSpeed Insights et la Search Console) : elles reflètent l’expérience réelle. Une page peut avoir un bon score en laboratoire et de mauvais résultats sur le terrain, par exemple si la plupart des visiteurs utilisent des téléphones d’entrée de gamme sur un réseau lent.\n\n" +
        "Pistes d’amélioration : compresser les images et utiliser des formats modernes, réserver la place des images et des publicités (dimensions indiquées) pour éviter les décalages, réduire et différer le JavaScript lourd, utiliser un CDN et la mise en cache.",
      keyRule:
        "LCP ≤ 2,5 s pour le chargement, INP ≤ 200 ms pour la réactivité, CLS ≤ 0,1 pour la stabilité ; on diagnostique avec les données de laboratoire, mais on juge sur les données de terrain des vrais utilisateurs.",
      workedExample: {
        title: 'Lire un rapport de performance',
        statement:
          "Les données de terrain d’une page de réservation donnent : LCP = 3,8 s, INP = 150 ms, CLS = 0,27. Quels indicateurs sont à corriger et comment ?",
        methodSteps: [
          "LCP = 3,8 s est supérieur à 2,5 s : chargement trop lent. Piste : compresser la grande image d’en-tête, utiliser un CDN.",
          "INP = 150 ms est inférieur à 200 ms : la réactivité est bonne.",
          "CLS = 0,27 est supérieur à 0,1 : la page bouge pendant le chargement. Piste : indiquer les dimensions des images et réserver la place de la bannière.",
        ],
        conclusion:
          "Deux indicateurs sur trois sont à corriger : le LCP (chargement) et le CLS (stabilité) ; l’INP est déjà bon.",
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'LCP',
          stepTheme: 'Le chargement',
          stepTitle: 'Mesurer le chargement avec le LCP',
          paragraphText:
            "Le LCP (Largest Contentful Paint) mesure le temps d’affichage du plus grand élément visible de la page.\n" +
            "• **Élément mesuré** : grande image, vidéo d’en-tête ou bloc de texte principal.\n" +
            "• **Bon seuil** : inférieur ou égal à 2,5 secondes.\n" +
            "• **Causes d’un mauvais LCP** : images trop lourdes, serveur lent, scripts qui bloquent l’affichage.",
          visualSchema: FIG.lcp,
          exercise: qcm(
            `${C4}_p2_q1`,
            "Sur une page d’accueil, la grande photo principale s’affiche en 4,1 secondes. Quel indicateur est concerné et est-il bon ?",
            [
              "Le CLS, et il est bon",
              "Le LCP, et il est mauvais car supérieur à 2,5 secondes",
              "L’INP, et il est bon",
              "Le LCP, et il est bon car inférieur à 5 secondes",
            ],
            1,
            "Le LCP mesure l’affichage du plus grand élément visible ; 4,1 s dépasse le seuil de 2,5 s, il est donc mauvais.",
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'definition',
          stepBadge: 'INP',
          stepTheme: 'La réactivité',
          stepTitle: 'Mesurer la réactivité avec l’INP',
          paragraphText:
            "L’INP (Interaction to Next Paint) mesure le délai entre une interaction et la mise à jour visible de la page.\n" +
            "• **Interactions** : clic, appui sur l’écran, touche du clavier.\n" +
            "• **Bon seuil** : inférieur ou égal à 200 millisecondes.\n" +
            "• **Historique** : l’INP a remplacé le FID en 2024.\n" +
            "• **Cause fréquente d’un mauvais INP** : trop de JavaScript exécuté en même temps.",
          visualSchema: FIG.inp,
          exercise: trou(
            `${C4}_p2_q2`,
            "Un utilisateur appuie sur « Ajouter au panier » et la page ne réagit visiblement qu’après 600 ms : c’est l’indicateur ___ qui est mauvais.",
            ['INP', 'LCP', 'CLS', 'CPA'],
            0,
            "L’INP mesure la réactivité après une interaction ; 600 ms dépasse largement le seuil de 200 ms.",
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'definition',
          stepBadge: 'CLS',
          stepTheme: 'La stabilité',
          stepTitle: 'Mesurer la stabilité avec le CLS',
          paragraphText:
            "Le CLS (Cumulative Layout Shift) mesure les décalages inattendus de la mise en page.\n" +
            "• **Exemple** : on veut toucher un bouton, mais une publicité se charge au-dessus et le bouton descend.\n" +
            "• **Bon seuil** : inférieur ou égal à 0,1 (score sans unité).\n" +
            "• **Remède** : indiquer les dimensions des images et réserver la place des publicités et des bannières.",
          visualSchema: FIG.cls,
          exercise: vraiFaux(
            `${C4}_p2_q3`,
            "Vrai ou faux : une page dont le CLS vaut 0,05 a une bonne stabilité visuelle.",
            true,
            "Le seuil d’un bon CLS est inférieur ou égal à 0,1 ; 0,05 est en dessous, la stabilité est donc bonne.",
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Laboratoire ou terrain ?',
          stepTitle: 'Distinguer données de laboratoire et de terrain',
          paragraphText:
            "Deux sources de mesure à ne pas confondre.\n" +
            "• **Laboratoire** : environnement simulé et contrôlé (Lighthouse) ; utile pour diagnostiquer et tester une correction.\n" +
            "• **Terrain** : vrais utilisateurs, vrais téléphones, vrais réseaux (repris dans PageSpeed Insights et la Search Console).\n" +
            "• **Piège** : un bon score de laboratoire ne garantit pas une bonne expérience réelle, par exemple si les visiteurs ont des téléphones d’entrée de gamme et un réseau lent.",
          visualSchema: FIG.labo,
          exercise: qcm(
            `${C4}_p2_q4`,
            "Un développeur obtient 98 sur 100 en performance dans Lighthouse sur son ordinateur puissant, mais les données de terrain de ses visiteurs sont mauvaises. Comment l’expliquer ?",
            [
              "Lighthouse est toujours faux",
              "Les données de laboratoire sont simulées, alors que le terrain reflète les vrais appareils et réseaux, souvent plus lents",
              "Les données de terrain sont inventées",
              "Le score de 98 prouve que les visiteurs se trompent",
            ],
            1,
            "Le laboratoire mesure dans des conditions contrôlées ; le terrain reflète les téléphones et réseaux réels, souvent moins performants. On juge l’expérience sur le terrain.",
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'methode',
          stepBadge: 'Améliorer',
          stepTheme: 'Les bonnes pistes',
          stepTitle: 'Améliorer les performances',
          paragraphText:
            "Chaque indicateur a ses remèdes.\n" +
            "• **LCP** : compresser les images, formats modernes, serveur rapide, CDN et mise en cache.\n" +
            "• **INP** : réduire et différer le JavaScript lourd, découper les longues tâches.\n" +
            "• **CLS** : indiquer les dimensions des images, réserver la place des publicités, éviter d’insérer du contenu au-dessus de ce qui est déjà affiché.",
          visualSchema: FIG.remedes,
          exercise: qcm(
            `${C4}_p2_q5`,
            "Sur une page d’article, le texte saute vers le bas quand une bannière publicitaire apparaît en haut. Quelle correction est la plus adaptée ?",
            [
              "Ajouter des mots-clés dans le texte",
              "Réserver à l’avance la place de la bannière",
              "Supprimer la meta description",
              "Passer toutes les images en très haute définition",
            ],
            1,
            "Le saut du texte est un décalage de mise en page (CLS) : réserver la place de la bannière évite que le contenu bouge.",
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'exemple',
          stepBadge: 'Diagnostic',
          stepTheme: 'Lire trois indicateurs',
          stepTitle: 'Interpréter un rapport complet',
          paragraphText:
            "On compare chaque valeur à son seuil.\n" +
            "• **LCP** : bon jusqu’à 2,5 s.\n" +
            "• **INP** : bon jusqu’à 200 ms.\n" +
            "• **CLS** : bon jusqu’à 0,1.\n" +
            "Exemple : LCP = 2,1 s (bon), INP = 340 ms (à corriger), CLS = 0,08 (bon) : seule la réactivité pose problème.",
          visualSchema: FIG.rapport,
          exercise: qcm(
            `${C4}_p2_q6`,
            "Une page obtient sur le terrain : LCP = 2,9 s, INP = 120 ms, CLS = 0,02. Quel indicateur faut-il corriger en priorité ?",
            ['Le LCP', 'L’INP', 'Le CLS', 'Aucun, tout est bon'],
            0,
            "2,9 s dépasse le seuil de 2,5 s pour le LCP ; l’INP (120 ms, sous 200 ms) et le CLS (0,02, sous 0,1) sont bons.",
          ),
        },
        relierStep(
          7,
          'les Core Web Vitals',
          "Chaque indicateur mesure une facette de l’expérience.\nAvant de continuer, vérifie que tu sais relier chaque indicateur à ce qu’il mesure, de tête.",
          relier(
            `${C4}_p2_relier`,
            "Core Web Vitals : relie chaque indicateur ou source à sa définition.",
            [
              ['LCP', 'Affichage du plus grand élément, bon à 2,5 s'],
              ['INP', 'Réactivité après interaction, bon à 200 ms'],
              ['CLS', 'Stabilité visuelle, bon à 0,1'],
              ['Données de terrain', 'Mesures issues des vrais utilisateurs'],
            ],
            "LCP pour le chargement, INP pour la réactivité, CLS pour la stabilité ; les données de terrain reflètent l’expérience réelle, contrairement au laboratoire.",
          ),
        ),
      ],
    }),
  ],
};

// ==========================================================================
// CHAPITRE 5 : OUTILS PROFESSIONNELS
// ==========================================================================
export const REFERENCEMENT_WEB_CH5: CurriculumChapter = {
  id: C5,
  subjectId: 'lmd_referencement_web',
  gradeLevel: 'lmd_entd_l2',
  order: 5,
  title: 'Chapitre 5 — Outils professionnels',
  summary:
    "Utiliser les outils du référenceur : Google Search Console (performances, indexation, sitemaps), Google Analytics 4 (modèle fondé sur les événements), Screaming Frog SEO Spider (exploration technique) et Lighthouse ou PageSpeed Insights (performances).",
  contentVersion: 2,
  source: 'ENTD L2 — Référencement Web, partie 5',
  points: [
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C5}_p1`,
      order: 1,
      title: 'Google Search Console et Google Analytics 4',
      summary:
        "Savoir ce que montre la Search Console (avant le clic) et ce que mesure GA4 (après le clic), calculer un CTR et comprendre le modèle fondé sur les événements.",
      conceptExplanation:
        "Cinq outils forment la boîte à outils de base : Google Search Console, Google Analytics 4, Google Ads avec son Keyword Planner, Screaming Frog SEO Spider, Lighthouse et PageSpeed Insights.\n\n" +
        "La Google Search Console montre comment le site apparaît dans la recherche Google, donc ce qui se passe avant le clic. Elle donne les performances dans la recherche (requêtes, impressions, clics, CTR, position moyenne), l’état de l’indexation et l’inspection d’URL (une page est-elle indexée ? pourquoi non ?), la gestion des sitemaps, les signaux d’expérience (Core Web Vitals de terrain) et, selon les cas, les problèmes de sécurité et les actions manuelles (sanctions). Le CTR (taux de clics) se calcule ainsi : clics divisés par impressions, multiplié par 100.\n\n" +
        "Google Analytics 4 (GA4) mesure ce que font les visiteurs une fois sur le site, donc après le clic. Son modèle est fondé sur les événements : chaque action (vue de page, clic, défilement, envoi de formulaire, achat) est un événement, accompagné de paramètres. On y suit les utilisateurs, les sessions et l’engagement (une session engagée dure plus de 10 secondes, compte au moins deux pages vues ou contient une conversion), les conversions et événements clés, l’acquisition (d’où viennent les visiteurs : recherche organique, publicité, réseaux sociaux, accès direct) et les parcours. GA4 impose de gérer le consentement et la gouvernance des données (qui y accède, combien de temps on les garde).",
      formulas: [
        { name: 'Taux de clics (CTR)', formula: '\\text{CTR} = \\dfrac{\\text{clics}}{\\text{impressions}} \\times 100' },
      ],
      keyRule:
        "La Search Console montre la visibilité avant le clic (impressions, clics, CTR, position, indexation) ; GA4 mesure le comportement après le clic, avec un modèle fondé sur les événements.",
      workedExample: {
        title: 'Repérer une page à fort potentiel',
        statement:
          "Dans la Search Console, la page « Tarifs » obtient en un mois 20 000 impressions, 300 clics et une position moyenne de 4. La page « Contact » obtient 2 000 impressions et 120 clics. Calculer leurs CTR et proposer une action.",
        methodSteps: [
          "CTR de « Tarifs » = 300 ÷ 20 000 × 100 = 1,5 %.",
          "CTR de « Contact » = 120 ÷ 2 000 × 100 = 6 %.",
          "« Tarifs » est très souvent vue et bien placée, mais peu cliquée : son title et sa meta description donnent peu envie.",
          "Action : réécrire title et meta description de « Tarifs », puis suivre l’évolution du CTR.",
        ],
        conclusion:
          "Une page très affichée mais peu cliquée a un fort potentiel : améliorer son extrait peut faire gagner des centaines de visites sans changer sa position.",
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Boîte à outils',
          stepTheme: 'Cinq outils',
          stepTitle: 'Connaître les outils du référenceur',
          paragraphText:
            "Cinq outils reviennent dans tout audit.\n" +
            "• **Google Search Console** : visibilité dans la recherche Google.\n" +
            "• **Google Analytics 4** : comportement des visiteurs sur le site.\n" +
            "• **Google Ads et Keyword Planner** : publicité et idées de mots-clés.\n" +
            "• **Screaming Frog SEO Spider** : exploration technique du site.\n" +
            "• **Lighthouse et PageSpeed Insights** : performances et qualité des pages.",
          visualSchema: FIG.outils,
          exercise: qcm(
            `${C5}_p1_q1`,
            "Quel outil permet de savoir combien de fois les pages d’un site ont été affichées dans les résultats de Google et sur quelles requêtes ?",
            ['Google Search Console', 'Screaming Frog', 'Lighthouse', 'Un logiciel de traitement de texte'],
            0,
            "La Search Console donne les performances dans la recherche : requêtes, impressions, clics, CTR et position moyenne.",
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'propriete',
          stepBadge: 'Search Console',
          stepTheme: 'Avant le clic',
          stepTitle: 'Utiliser la Google Search Console',
          paragraphText:
            "La Search Console montre ce qui se passe avant le clic.\n" +
            "• **Performances** : requêtes, impressions, clics, CTR, position moyenne.\n" +
            "• **Indexation et inspection d’URL** : la page est-elle indexée, sinon pourquoi ?\n" +
            "• **Sitemaps** : envoi et suivi.\n" +
            "• **Signaux d’expérience** : Core Web Vitals de terrain.\n" +
            "• **Sécurité et actions manuelles** selon les cas.",
          exercise: trou(
            `${C5}_p1_q2`,
            "Pour savoir si une page précise est indexée et pourquoi elle ne l’est pas, on utilise l’___ d’URL de la Search Console.",
            ['inspection', 'impression', 'annonce', 'attribution'],
            0,
            "L’inspection d’URL indique l’état d’indexation d’une page et la raison d’une éventuelle exclusion.",
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'methode',
          stepBadge: 'Calcul',
          stepTheme: 'Le CTR',
          stepTitle: 'Calculer le taux de clics',
          paragraphText:
            "Le CTR (taux de clics) indique la part des affichages qui donnent un clic.\n" +
            "• **Formule** : clics divisés par impressions, multiplié par 100.\n" +
            "• **Exemple** : 300 clics pour 20 000 impressions donnent 300 ÷ 20 000 × 100 = 1,5 %.\n" +
            "• **Lecture** : un CTR faible pour une bonne position signale souvent un title ou une description peu engageants.",
          visualSchema: FIG.ctr,
          formula: { name: 'Taux de clics', formula: '\\text{CTR} = \\dfrac{\\text{clics}}{\\text{impressions}} \\times 100' },
          exercise: qcm(
            `${C5}_p1_q3`,
            "Une page obtient 8 000 impressions et 360 clics dans les résultats de recherche. Quel est son CTR ?",
            ['2,2 %', '3,6 %', '4,5 %', '22 %'],
            2,
            "CTR = 360 ÷ 8 000 × 100 = 4,5 %.",
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'definition',
          stepBadge: 'GA4',
          stepTheme: 'Après le clic',
          stepTitle: 'Comprendre le modèle de GA4',
          paragraphText:
            "Google Analytics 4 mesure ce que font les visiteurs sur le site.\n" +
            "• **Modèle fondé sur les événements** : chaque action (vue de page, clic, défilement, formulaire, achat) est un événement, avec des paramètres.\n" +
            "• **Utilisateurs, sessions et engagement**.\n" +
            "• **Conversions et événements clés**.\n" +
            "• **Acquisition et parcours** : d’où viennent les visiteurs et ce qu’ils font.",
          visualSchema: FIG.ga4,
          exercise: vraiFaux(
            `${C5}_p1_q4`,
            "Vrai ou faux : dans Google Analytics 4, les actions des visiteurs (vue de page, clic, envoi de formulaire) sont toutes enregistrées sous forme d’événements.",
            true,
            "GA4 repose sur un modèle fondé sur les événements : chaque interaction est un événement accompagné de paramètres.",
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'propriete',
          stepBadge: 'GA4',
          stepTheme: 'Engagement et acquisition',
          stepTitle: 'Lire l’engagement et l’acquisition',
          paragraphText:
            "Deux notions clés dans GA4.\n" +
            "• **Session engagée** : dure plus de 10 secondes, ou compte au moins deux pages vues, ou contient une conversion.\n" +
            "• **Acquisition** : source des visiteurs (recherche organique, publicité, réseaux sociaux, accès direct, sites référents).\n" +
            "• **Consentement et gouvernance** : respecter le choix des visiteurs et limiter l’accès et la durée de conservation des données.",
          visualSchema: FIG.engagee,
          exercise: qcm(
            `${C5}_p1_q5`,
            "Un visiteur arrive sur une page, la lit pendant 45 secondes puis quitte le site sans cliquer. Selon la définition de GA4, cette session est-elle engagée ?",
            [
              "Non, car il n’a vu qu’une page",
              "Oui, car elle a duré plus de 10 secondes",
              "Non, car il n’a rien acheté",
              "On ne peut jamais le savoir",
            ],
            1,
            "Une session est engagée si elle dure plus de 10 secondes, ou compte au moins deux pages vues, ou contient une conversion : 45 secondes suffisent.",
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Avant ou après le clic',
          stepTitle: 'Ne pas confondre Search Console et GA4',
          paragraphText:
            "Les deux outils se complètent mais ne mesurent pas la même chose.\n" +
            "• **Search Console** : avant le clic, uniquement pour la recherche Google (impressions, positions, indexation).\n" +
            "• **GA4** : après le clic, pour toutes les sources (comportement, conversions).\n" +
            "• **Piège** : chercher les positions dans GA4, ou le taux de conversion dans la Search Console.",
          visualSchema: FIG.avantApres,
          exercise: trou(
            `${C5}_p1_q6`,
            "Pour connaître la position moyenne d’une page sur Google, on consulte la Search Console ; pour connaître ses conversions, on consulte ___.",
            ['GA4', 'robots.txt', 'le sitemap', 'hreflang'],
            0,
            "La position est une donnée d’avant le clic (Search Console) ; les conversions se mesurent après le clic, dans GA4.",
          ),
        },
        relierStep(
          7,
          'la Search Console et GA4',
          "Chaque notion appartient à un outil et à un moment du parcours.\nAvant de continuer, vérifie que tu sais relier chaque notion à sa définition, de tête.",
          relier(
            `${C5}_p1_relier`,
            "Search Console et GA4 : relie chaque notion à sa définition.",
            [
              ['Impressions', 'Affichages d’une page dans les résultats'],
              ['CTR', 'Clics divisés par impressions, fois 100'],
              ['Événement GA4', 'Action enregistrée avec ses paramètres'],
              ['Acquisition', 'Source d’où viennent les visiteurs'],
            ],
            "Impressions et CTR viennent de la Search Console, avant le clic ; événements et acquisition sont lus dans GA4, après le clic.",
          ),
        ),
      ],
    }),

    // ------------------------------------------------------------------------
    makePoint({
      id: `${C5}_p2`,
      order: 2,
      title: 'Screaming Frog, Lighthouse et PageSpeed Insights',
      summary:
        "Auditer techniquement un site avec un robot d’exploration (Screaming Frog) et évaluer la qualité des pages avec Lighthouse et PageSpeed Insights.",
      conceptExplanation:
        "Screaming Frog SEO Spider est un robot d’exploration installé sur l’ordinateur : il parcourt le site comme le ferait Googlebot et liste toutes les URL trouvées. C’est l’outil qui audite les URL. Il relève les titres et descriptions (absents, en double, trop longs), les directives (noindex, canonical), les codes HTTP et les redirections (pages en 404, chaînes de redirections), les liens internes et, selon la configuration (en le reliant au sitemap ou à GA4), les pages orphelines. Il permet d’exporter les résultats pour une analyse complémentaire dans un tableur.\n\n" +
        "Lighthouse est un outil d’audit intégré au navigateur Chrome qui note une page sur 100 dans quatre catégories : performance, accessibilité, SEO et bonnes pratiques. Il produit des données de laboratoire et propose un diagnostic des ressources et des opportunités d’amélioration (images à compresser, scripts à différer). PageSpeed Insights (PSI) est un service en ligne de Google qui reprend l’analyse Lighthouse et peut y ajouter des données de terrain issues des vrais utilisateurs. Bonne pratique : comparer les résultats dans le temps et par modèle de page (accueil, catégorie, fiche produit, article), car toutes les pages d’un même modèle partagent les mêmes défauts.",
      keyRule:
        "Screaming Frog explore et audite toutes les URL d’un site (titres, codes HTTP, redirections, liens, orphelines) ; Lighthouse note une page en laboratoire, PageSpeed Insights y ajoute les données de terrain.",
      workedExample: {
        title: 'Exploiter un audit Screaming Frog',
        statement:
          "Un audit Screaming Frog sur 1 200 URL trouve : 85 pages en 404, 140 pages avec le même title, 30 chaînes de redirections et 60 pages présentes dans le sitemap mais jamais liées. Classer les actions.",
        methodSteps: [
          "404 : corriger les liens internes qui y mènent, ou rediriger en 301 vers la page équivalente.",
          "Titles en double : rédiger un title unique pour chaque page, en commençant par les pages qui comptent le plus.",
          "Chaînes de redirections : faire pointer directement vers l’adresse finale.",
          "Pages du sitemap jamais liées : ce sont des pages orphelines ; les relier depuis les catégories ou les articles proches.",
        ],
        conclusion:
          "Un robot d’exploration transforme un site de 1 200 pages en une liste d’actions concrètes et chiffrées.",
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Screaming Frog',
          stepTheme: 'Un robot d’exploration',
          stepTitle: 'Connaître Screaming Frog SEO Spider',
          paragraphText:
            "Screaming Frog SEO Spider parcourt le site comme un robot de moteur et liste toutes les URL trouvées.\n" +
            "• **Titres, descriptions et directives** (noindex, canonical).\n" +
            "• **Codes HTTP et redirections**.\n" +
            "• **Liens internes** et, selon la configuration, **pages orphelines**.\n" +
            "• **Exports** pour une analyse complémentaire dans un tableur.",
          visualSchema: FIG.frog,
          exercise: qcm(
            `${C5}_p2_q1`,
            "Quel outil explore toutes les URL d’un site pour relever les pages en erreur 404, les titles en double et les chaînes de redirections ?",
            ['Google Analytics 4', 'Screaming Frog SEO Spider', 'Keyword Planner', 'Google Ads'],
            1,
            "Screaming Frog est un robot d’exploration : c’est l’outil qui audite les URL d’un site, une par une.",
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'methode',
          stepBadge: 'Orphelines',
          stepTheme: 'Croiser les sources',
          stepTitle: 'Trouver les pages orphelines',
          paragraphText:
            "Un robot qui suit les liens ne peut pas trouver seul une page qui ne reçoit aucun lien.\n" +
            "• **Méthode** : comparer les URL trouvées en suivant les liens avec celles du sitemap ou de GA4.\n" +
            "• **Résultat** : les URL présentes dans le sitemap ou GA4 mais jamais atteintes par les liens sont orphelines.\n" +
            "• **Action** : les relier depuis des pages proches, ou les supprimer si elles n’ont plus d’intérêt.",
          visualSchema: FIG.orphelines,
          exercise: vraiFaux(
            `${C5}_p2_q2`,
            "Vrai ou faux : pour détecter les pages orphelines, Screaming Frog doit être relié à une autre source, comme le sitemap ou GA4, car en suivant seulement les liens il ne peut pas atteindre ces pages.",
            true,
            "Une page orpheline ne reçoit aucun lien : le robot ne la découvre qu’en croisant ses résultats avec le sitemap ou les données de GA4.",
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'definition',
          stepBadge: 'Lighthouse',
          stepTheme: 'Quatre notes sur 100',
          stepTitle: 'Utiliser Lighthouse',
          paragraphText:
            "Lighthouse, intégré au navigateur Chrome, note une page sur 100 dans quatre catégories.\n" +
            "• **Performance**, **accessibilité**, **SEO**, **bonnes pratiques**.\n" +
            "• **Données de laboratoire** : mesure simulée et contrôlée.\n" +
            "• **Diagnostic** des ressources et opportunités (images à compresser, scripts à différer).",
          visualSchema: FIG.lighthouse,
          exercise: trou(
            `${C5}_p2_q3`,
            "Lighthouse note une page en performance, accessibilité, SEO et bonnes ___.",
            ['pratiques', 'ventes', 'annonces', 'campagnes'],
            0,
            "Les quatre catégories de Lighthouse sont la performance, l’accessibilité, le SEO et les bonnes pratiques.",
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'propriete',
          stepBadge: 'PageSpeed',
          stepTheme: 'Laboratoire et terrain',
          stepTitle: 'Utiliser PageSpeed Insights',
          paragraphText:
            "PageSpeed Insights (PSI) est un service en ligne de Google.\n" +
            "• **Il reprend l’analyse Lighthouse** (données de laboratoire).\n" +
            "• **Il peut ajouter des données de terrain** issues des vrais utilisateurs, si la page a assez de trafic.\n" +
            "• **Avantage** : voir à la fois le diagnostic et l’expérience réelle.",
          visualSchema: FIG.psi,
          exercise: qcm(
            `${C5}_p2_q4`,
            "Quel avantage PageSpeed Insights apporte-t-il par rapport à un simple audit Lighthouse ?",
            [
              "Il remplace le sitemap",
              "Il peut ajouter des données de terrain issues des vrais utilisateurs",
              "Il crée des annonces automatiquement",
              "Il indexe la page immédiatement",
            ],
            1,
            "PSI reprend l’analyse Lighthouse et peut y ajouter les données de terrain des vrais utilisateurs.",
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Par modèle de page',
          stepTitle: 'Comparer dans le temps et par modèle de page',
          paragraphText:
            "On ne teste pas une seule page au hasard.\n" +
            "• **Par modèle de page** : accueil, catégorie, fiche produit, article ; toutes les pages d’un modèle partagent les mêmes défauts.\n" +
            "• **Dans le temps** : mesurer avant et après chaque correction pour prouver l’effet.\n" +
            "• **Exemple** : corriger le modèle « fiche produit » améliore d’un coup des centaines de pages.",
          visualSchema: FIG.modeles,
          exercise: qcm(
            `${C5}_p2_q5`,
            "Une boutique de 3 000 fiches produits veut améliorer ses performances. Quelle démarche est la plus efficace ?",
            [
              "Tester une fiche produit représentative, corriger le modèle commun, puis mesurer avant et après",
              "Tester les 3 000 fiches une par une à la main",
              "Tester uniquement la page de mentions légales",
              "Ne rien mesurer et changer d’hébergeur au hasard",
            ],
            0,
            "Les fiches produits partagent le même modèle : on corrige le modèle et on compare les mesures avant et après.",
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'exemple',
          stepBadge: 'Choisir',
          stepTheme: 'Le bon outil',
          stepTitle: 'Choisir l’outil selon la question',
          paragraphText:
            "Chaque question a son outil.\n" +
            "• **« Ma page est-elle indexée ? »** : Search Console.\n" +
            "• **« Combien de visiteurs remplissent le formulaire ? »** : GA4.\n" +
            "• **« Quelles pages renvoient une erreur 404 ? »** : Screaming Frog.\n" +
            "• **« Pourquoi ma page est-elle lente ? »** : Lighthouse ou PageSpeed Insights.\n" +
            "• **« Quels mots-clés viser en publicité ? »** : Keyword Planner.",
          visualSchema: FIG.quelOutil,
          exercise: qcm(
            `${C5}_p2_q6`,
            "Un responsable veut savoir pourquoi sa page d’accueil s’affiche lentement et quelles ressources la ralentissent. Quel outil choisir ?",
            ['Keyword Planner', 'Lighthouse ou PageSpeed Insights', 'Google Ads', 'Le fichier robots.txt'],
            1,
            "Lighthouse et PageSpeed Insights diagnostiquent les performances et listent les ressources qui ralentissent la page.",
          ),
        },
        relierStep(
          7,
          'les outils professionnels',
          "Chaque outil répond à une question précise.\nAvant de continuer, vérifie que tu sais relier chaque outil à son rôle, de tête.",
          relier(
            `${C5}_p2_relier`,
            "Outils SEO : relie chaque outil à son rôle principal.",
            [
              ['Search Console', 'Visibilité et indexation dans Google'],
              ['GA4', 'Comportement et conversions sur le site'],
              ['Screaming Frog', 'Exploration et audit de toutes les URL'],
              ['PageSpeed Insights', 'Performances en laboratoire et terrain'],
            ],
            "Search Console : avant le clic ; GA4 : après le clic ; Screaming Frog : audit technique des URL ; PageSpeed Insights : performances.",
          ),
        ),
      ],
    }),
  ],
};

// ==========================================================================
// CHAPITRE 6 : WEB ANALYTICS ET PROJET INTÉGRATEUR
// ==========================================================================
export const REFERENCEMENT_WEB_CH6: CurriculumChapter = {
  id: C6,
  subjectId: 'lmd_referencement_web',
  gradeLevel: 'lmd_entd_l2',
  order: 6,
  title: 'Chapitre 6 — Web Analytics et projet intégrateur',
  summary:
    "Définir des KPI utiles, construire un plan de marquage, comprendre les modèles d’attribution et leurs limites, puis mener un audit complet qui relie visibilité, mesure et objectifs.",
  contentVersion: 2,
  source: 'ENTD L2 — Référencement Web, partie 6 et synthèse',
  points: [
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C6}_p1`,
      order: 1,
      title: 'Les KPI et le plan de marquage',
      summary:
        "Distinguer métrique et KPI, calculer un taux de conversion, et construire un plan de marquage (objectifs, événements, paramètres, nommage, consentement, recette).",
      conceptExplanation:
        "Le Web Analytics consiste à mesurer et interpréter le comportement des visiteurs pour prendre des décisions. Une métrique est une simple mesure (nombre de sessions, de pages vues). Un KPI (Key Performance Indicator, indicateur clé de performance) est une métrique choisie parce qu’elle est directement liée à un objectif de l’entreprise, avec une cible et une échéance : par exemple « atteindre un taux de conversion de 3 % sur les demandes de devis d’ici juin ». Un bon KPI est lié à un objectif, mesurable, compris par tous et suivi dans le temps. Les « métriques de vanité » (nombre de pages vues, nombre d’abonnés) flattent mais ne disent pas si l’objectif est atteint.\n\n" +
        "Le taux de conversion se calcule ainsi : nombre de conversions divisé par nombre de sessions, multiplié par 100. Par exemple, 40 demandes de devis pour 2 000 sessions donnent 40 ÷ 2 000 × 100 = 2 %.\n\n" +
        "Le plan de marquage (ou plan de taggage) est le document qui décrit précisément ce que l’on mesure sur le site, avant toute installation. Il contient : les objectifs (ce que l’on veut savoir), les événements à suivre (envoi de formulaire, clic sur le numéro de téléphone, téléchargement d’une brochure), les paramètres de chaque événement (nom du formulaire, page, montant), des règles de nommage cohérentes (noms courts, en minuscules, toujours construits de la même façon), la prise en compte du consentement (on ne mesure que ce que le visiteur a accepté) et la recette (la phase de test qui vérifie que chaque événement remonte correctement avant de l’utiliser). Sans plan de marquage, les données sont incomplètes, incohérentes et inexploitables.",
      formulas: [
        { name: 'Taux de conversion', formula: '\\text{taux de conversion} = \\dfrac{\\text{conversions}}{\\text{sessions}} \\times 100' },
      ],
      keyRule:
        "Un KPI est une métrique liée à un objectif, avec une cible et une échéance ; le plan de marquage décrit, avant l’installation, les objectifs, les événements, leurs paramètres, le nommage, le consentement et la recette.",
      workedExample: {
        title: 'Construire les KPI et le plan de marquage d’une école',
        statement:
          "Une école privée veut obtenir davantage d’inscriptions en ligne. En mars, son site a reçu 6 000 sessions et 90 inscriptions. Elle veut aussi savoir combien de visiteurs téléchargent la brochure. Proposer un KPI et les éléments du plan de marquage.",
        methodSteps: [
          "Taux de conversion actuel = 90 ÷ 6 000 × 100 = 1,5 %.",
          "KPI : taux de conversion des inscriptions, avec une cible (par exemple 2,5 %) et une échéance (la rentrée).",
          "Événements : envoi du formulaire d’inscription, téléchargement de la brochure, clic sur le numéro de téléphone.",
          "Paramètres : nom de la formation, page d’origine ; nommage cohérent ; mesure seulement après consentement ; recette de chaque événement avant d’analyser.",
        ],
        conclusion:
          "Le KPI relie la mesure à l’objectif (les inscriptions), et le plan de marquage garantit des données fiables et comparables.",
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'KPI',
          stepTheme: 'Métrique ou KPI ?',
          stepTitle: 'Distinguer métrique et KPI',
          paragraphText:
            "Toutes les mesures ne se valent pas.\n" +
            "• **Métrique** : simple mesure (sessions, pages vues).\n" +
            "• **KPI** (indicateur clé de performance) : métrique liée à un objectif, avec une cible et une échéance.\n" +
            "• **Exemple** : « taux de conversion des demandes de devis à 3 % d’ici juin ».\n" +
            "• **Métrique de vanité** : flatteuse (abonnés, pages vues) mais sans lien direct avec l’objectif.",
          visualSchema: FIG.kpi,
          exercise: qcm(
            `${C6}_p1_q1`,
            "Une entreprise veut augmenter ses ventes en ligne. Quel indicateur est le meilleur KPI ?",
            [
              "Le nombre total de pages vues",
              "Le taux de conversion des visites en achats, avec une cible et une échéance",
              "Le nombre d’abonnés sur un réseau social",
              "Le nombre de couleurs du site",
            ],
            1,
            "Un KPI est lié directement à l’objectif : ici les ventes, donc le taux de conversion en achats, avec une cible et une échéance. Pages vues et abonnés sont des métriques de vanité.",
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'methode',
          stepBadge: 'Calcul',
          stepTheme: 'Taux de conversion',
          stepTitle: 'Calculer un taux de conversion',
          paragraphText:
            "Le taux de conversion mesure la part des sessions qui aboutissent à l’action attendue.\n" +
            "• **Formule** : conversions divisées par sessions, multiplié par 100.\n" +
            "• **Exemple** : 40 demandes de devis pour 2 000 sessions donnent 40 ÷ 2 000 × 100 = 2 %.",
          visualSchema: FIG.conversion,
          formula: {
            name: 'Taux de conversion',
            formula: '\\text{taux de conversion} = \\dfrac{\\text{conversions}}{\\text{sessions}} \\times 100',
          },
          exercise: qcm(
            `${C6}_p1_q2`,
            "Un site reçoit 1 500 sessions dans la semaine et enregistre 45 inscriptions. Quel est son taux de conversion ?",
            ['0,3 %', '3 %', '4,5 %', '33 %'],
            1,
            "Taux de conversion = 45 ÷ 1 500 × 100 = 3 %.",
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'definition',
          stepBadge: 'Marquage',
          stepTheme: 'Le plan de marquage',
          stepTitle: 'Comprendre le rôle du plan de marquage',
          paragraphText:
            "Le plan de marquage (ou plan de taggage) décrit précisément ce que l’on mesure, avant toute installation.\n" +
            "• **Pourquoi** : sans lui, les données sont incomplètes, incohérentes et inexploitables.\n" +
            "• **Qui l’utilise** : le marketing (ce qu’il veut savoir), les développeurs (ce qu’ils installent), les analystes (ce qu’ils lisent).\n" +
            "• **Quand** : avant la mise en place des outils, puis à chaque évolution du site.",
          visualSchema: FIG.roles,
          exercise: vraiFaux(
            `${C6}_p1_q3`,
            "Vrai ou faux : le plan de marquage se rédige une fois les outils installés, pour décrire après coup ce qui a été mesuré.",
            false,
            "Le plan de marquage se définit avant l’installation : il dit ce que l’on veut mesurer et comment, puis il est tenu à jour.",
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'propriete',
          stepBadge: 'Marquage',
          stepTheme: 'Six rubriques',
          stepTitle: 'Construire un plan de marquage',
          paragraphText:
            "Un plan de marquage complet contient six rubriques.\n" +
            "• **Objectifs** : ce que l’on veut savoir.\n" +
            "• **Événements** : envoi de formulaire, clic sur le téléphone, téléchargement.\n" +
            "• **Paramètres** : nom du formulaire, page, montant.\n" +
            "• **Nommage** : noms courts, en minuscules, toujours construits de la même façon.\n" +
            "• **Consentement** : ne mesurer que ce que le visiteur a accepté.\n" +
            "• **Recette** : tester chaque événement avant de l’utiliser.",
          visualSchema: FIG.marquage,
          exercise: trou(
            `${C6}_p1_q4`,
            "Dans un plan de marquage, la phase qui consiste à tester que chaque événement remonte correctement avant d’analyser les données s’appelle la ___.",
            ['recette', 'conversion', 'redirection', 'campagne'],
            0,
            "La recette est la phase de test : on vérifie que chaque événement prévu est bien enregistré, avec les bons paramètres.",
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Nommage incohérent',
          stepTitle: 'Éviter un nommage incohérent',
          paragraphText:
            "Un même événement nommé de plusieurs façons casse les analyses.\n" +
            "• **Exemple de piège** : « Formulaire OK », « envoi form » et « FORM-SUBMIT » pour la même action, sur trois pages.\n" +
            "• **Conséquence** : trois lignes séparées dans les rapports, total faux.\n" +
            "• **Règle** : un nom unique par action, en minuscules, construit toujours de la même façon, et noté dans le plan.",
          visualSchema: FIG.nommage,
          exercise: qcm(
            `${C6}_p1_q5`,
            "Sur un site, l’envoi du formulaire de contact porte trois noms différents selon les pages. Quelle conséquence pour l’analyse ?",
            [
              "Aucune conséquence",
              "Les envois sont éclatés en trois lignes et le total est faux",
              "Le site est retiré de l’index",
              "Le CLS augmente",
            ],
            1,
            "Un nommage incohérent éclate une même action en plusieurs événements : les totaux et les comparaisons deviennent faux.",
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'propriete',
          stepBadge: 'Consentement',
          stepTheme: 'Mesurer en respectant',
          stepTitle: 'Intégrer le consentement',
          paragraphText:
            "La mesure doit respecter la vie privée.\n" +
            "• **Consentement** : on ne dépose les traceurs non essentiels qu’après l’accord du visiteur.\n" +
            "• **Minimisation** (RGPD) : ne collecter que les données utiles à l’objectif.\n" +
            "• **Conséquence** : une partie des visiteurs refuse ; les données sont donc partielles et il faut l’indiquer dans les analyses.",
          exercise: vraiFaux(
            `${C6}_p1_q6`,
            "Vrai ou faux : comme certains visiteurs refusent les traceurs, les chiffres de Web Analytics sont souvent partiels, ce qu’il faut garder en tête en les interprétant.",
            true,
            "Le consentement est obligatoire : les visiteurs qui refusent ne sont pas mesurés de la même façon, donc les données sont partielles.",
          ),
        },
        relierStep(
          7,
          'les KPI et le plan de marquage',
          "Chaque notion sert à rendre la mesure utile et fiable.\nAvant de continuer, vérifie que tu sais relier chaque notion à sa définition, de tête.",
          relier(
            `${C6}_p1_relier`,
            "Web Analytics : relie chaque notion à sa définition.",
            [
              ['KPI', 'Métrique liée à un objectif, avec cible'],
              ['Métrique de vanité', 'Chiffre flatteur sans lien avec l’objectif'],
              ['Plan de marquage', 'Document qui décrit ce que l’on mesure'],
              ['Recette', 'Test des événements avant analyse'],
            ],
            "Le KPI sert l’objectif, la métrique de vanité flatte seulement ; le plan de marquage organise la mesure et la recette la vérifie.",
          ),
        ),
      ],
    }),

    // ------------------------------------------------------------------------
    makePoint({
      id: `${C6}_p2`,
      order: 2,
      title: 'Les modèles d’attribution et le projet d’audit intégrateur',
      summary:
        "Répartir le mérite d’une conversion entre les canaux (dernier clic, premier clic, linéaire, position, basé sur les données), connaître les limites de l’attribution, puis mener un audit complet et vérifier les réponses de l’IA générative.",
      conceptExplanation:
        "Avant d’acheter, un client passe souvent par plusieurs points de contact : une publicité sur un réseau social, une recherche Google, un email, puis une visite directe. L’attribution consiste à répartir le mérite de la conversion entre ces canaux. Modèles principaux : le dernier clic (100 % au dernier canal avant l’achat), le premier clic (100 % au canal qui a fait découvrir la marque), le linéaire (mérite partagé à parts égales entre tous les points de contact), le modèle basé sur la position (40 % au premier, 40 % au dernier, 20 % partagés entre ceux du milieu) et le modèle basé sur les données (data-driven), qui répartit le mérite par apprentissage automatique à partir des parcours observés ; c’est le modèle par défaut de GA4.\n\n" +
        "Limites de l’attribution : les parcours sur plusieurs appareils (téléphone puis ordinateur) sont mal reliés ; les refus de consentement et la fin des cookies tiers créent des trous ; les influences hors ligne (bouche-à-oreille, affiche, conseil d’un ami) sont invisibles ; et un modèle mesure une corrélation, pas une causalité. L’attribution est donc une aide à la décision, pas une vérité.\n\n" +
        "Le projet intégrateur rassemble tout le cours dans un audit en six étapes : comprendre l’objectif de l’entreprise et ses publics ; auditer la visibilité (Search Console, SERP) ; auditer la technique (Screaming Frog, codes HTTP, rendu JavaScript, Core Web Vitals) ; auditer le contenu et l’intention de recherche ; vérifier la mesure (KPI, plan de marquage, consentement) ; enfin prioriser les actions selon leur impact et leur effort, les documenter et mesurer avant et après. Quand on utilise une IA générative pour rédiger ou analyser, on vérifie toujours ses réponses : elle peut halluciner (inventer des faits ou des chiffres), reproduire des biais et rester opaque sur ses sources. Idées essentielles : le SEO est un système, pas une liste de mots-clés ; comprendre avant d’optimiser ; mesurer avec méthode ; respecter la vie privée ; tester, documenter et améliorer continuellement.",
      keyRule:
        "Le modèle d’attribution répartit le mérite d’une conversion entre les canaux, mais reste une aide à la décision : parcours multi-appareils, consentement et influences hors ligne en limitent la précision.",
      workedExample: {
        title: 'Répartir une vente selon le modèle basé sur la position',
        statement:
          "Une vente de 100 000 FCFA arrive après quatre points de contact : publicité sur un réseau social, recherche Google, email, visite directe. Répartir le mérite selon le modèle basé sur la position (40 %, 20 %, 40 %), puis selon le modèle linéaire.",
        methodSteps: [
          "Position : premier contact (réseau social) 40 % de 100 000 = 40 000 FCFA ; dernier contact (visite directe) 40 % = 40 000 FCFA.",
          "Les 20 % restants (20 000 FCFA) se partagent entre les deux contacts du milieu : 10 000 FCFA pour la recherche Google, 10 000 FCFA pour l’email.",
          "Linéaire : 100 000 ÷ 4 = 25 000 FCFA pour chacun des quatre canaux.",
        ],
        conclusion:
          "Selon le modèle choisi, la recherche Google reçoit 10 000 ou 25 000 FCFA de mérite : le choix du modèle change les conclusions, d’où la prudence.",
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Attribution',
          stepTheme: 'Répartir le mérite',
          stepTitle: 'Comprendre l’attribution',
          paragraphText:
            "Un client passe souvent par plusieurs canaux avant d’acheter.\n" +
            "• **Points de contact** : publicité sur un réseau social, recherche Google, email, visite directe.\n" +
            "• **Attribution** : répartir le mérite de la conversion entre ces canaux.\n" +
            "• **Dernier clic** : 100 % au dernier canal avant l’achat.\n" +
            "• **Premier clic** : 100 % au canal qui a fait découvrir la marque.",
          visualSchema: FIG.attribution,
          exercise: qcm(
            `${C6}_p2_q1`,
            "Une cliente découvre une marque par une vidéo sponsorisée, revient par une recherche Google, puis achète après avoir cliqué dans un email. Avec le modèle du dernier clic, quel canal reçoit tout le mérite ?",
            ['La vidéo sponsorisée', 'La recherche Google', 'L’email', 'Les trois à parts égales'],
            2,
            "Le modèle du dernier clic donne 100 % du mérite au dernier point de contact avant l’achat : ici l’email.",
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'methode',
          stepBadge: 'Calcul',
          stepTheme: 'Linéaire et position',
          stepTitle: 'Appliquer les modèles linéaire et basé sur la position',
          paragraphText:
            "Deux modèles partagent le mérite entre plusieurs canaux.\n" +
            "• **Linéaire** : parts égales entre tous les points de contact (montant divisé par le nombre de contacts).\n" +
            "• **Basé sur la position** : 40 % au premier, 40 % au dernier, 20 % partagés entre ceux du milieu.\n" +
            "• **Exemple** : vente de 100 000 FCFA, quatre contacts ; position : 40 000, 10 000, 10 000, 40 000 ; linéaire : 25 000 chacun.",
          visualSchema: FIG.position,
          exercise: qcm(
            `${C6}_p2_q2`,
            "Une vente de 50 000 FCFA arrive après trois contacts : réseau social, puis recherche Google, puis email. Avec le modèle basé sur la position (40 %, 20 %, 40 %), quel mérite reçoit la recherche Google ?",
            ['5 000 FCFA', '10 000 FCFA', '16 667 FCFA', '20 000 FCFA'],
            1,
            "Le contact du milieu reçoit les 20 % : 20 % de 50 000 = 10 000 FCFA ; le premier et le dernier reçoivent 20 000 FCFA chacun.",
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'definition',
          stepBadge: 'Data-driven',
          stepTheme: 'Basé sur les données',
          stepTitle: 'Connaître le modèle basé sur les données',
          paragraphText:
            "Le modèle basé sur les données (data-driven) répartit le mérite par apprentissage automatique.\n" +
            "• **Principe** : il compare les parcours qui convertissent et ceux qui ne convertissent pas pour estimer l’apport de chaque canal.\n" +
            "• **Usage** : c’est le modèle par défaut de GA4.\n" +
            "• **Condition** : il faut assez de données pour qu’il soit fiable.",
          exercise: trou(
            `${C6}_p2_q3`,
            "Le modèle d’attribution qui répartit le mérite par apprentissage automatique à partir des parcours observés est le modèle basé sur les ___.",
            ['données', 'couleurs', 'balises', 'redirections'],
            0,
            "Le modèle basé sur les données (data-driven) utilise l’apprentissage automatique ; c’est le modèle par défaut de GA4.",
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'piege',
          stepBadge: 'Limites',
          stepTheme: 'Une aide, pas une vérité',
          stepTitle: 'Connaître les limites de l’attribution',
          paragraphText:
            "L’attribution reste imparfaite.\n" +
            "• **Plusieurs appareils** : un parcours téléphone puis ordinateur est mal relié.\n" +
            "• **Consentement et fin des cookies tiers** : des trous dans les parcours.\n" +
            "• **Hors ligne** : bouche-à-oreille, affiche ou conseil d’un ami restent invisibles.\n" +
            "• **Corrélation, pas causalité** : un canal présent dans le parcours n’a pas forcément causé l’achat.",
          visualSchema: FIG.limites,
          exercise: qcm(
            `${C6}_p2_q4`,
            "Un client voit une affiche dans la rue, puis tape directement l’adresse du site et achète. Que retiendra un outil d’attribution en ligne ?",
            [
              "Il attribuera correctement la vente à l’affiche",
              "Il ne verra pas l’affiche et attribuera la vente à la visite directe",
              "Il refusera d’enregistrer la vente",
              "Il attribuera la vente au SEA",
            ],
            1,
            "Les influences hors ligne sont invisibles pour les outils : la vente est attribuée à la visite directe, alors que l’affiche a joué un rôle. C’est une limite de l’attribution.",
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'methode',
          stepBadge: 'Projet',
          stepTheme: 'Audit en six étapes',
          stepTitle: 'Mener un audit intégrateur',
          paragraphText:
            "L’audit rassemble tout le cours en six étapes.\n" +
            "• **1. Objectif** de l’entreprise et publics visés.\n" +
            "• **2. Visibilité** : Search Console, SERP.\n" +
            "• **3. Technique** : Screaming Frog, codes HTTP, rendu JavaScript, Core Web Vitals.\n" +
            "• **4. Contenu** et intention de recherche.\n" +
            "• **5. Mesure** : KPI, plan de marquage, consentement.\n" +
            "• **6. Priorités** selon l’impact et l’effort, documentation, mesure avant et après.",
          visualSchema: FIG.audit,
          exercise: qcm(
            `${C6}_p2_q5`,
            "Un audit trouve trois problèmes : 200 fiches produits non indexables (impact fort, correction rapide), un logo un peu flou (impact faible) et une refonte complète souhaitée (impact incertain, effort énorme). Par quoi commencer ?",
            [
              "La refonte complète",
              "Le logo flou",
              "Les 200 fiches non indexables",
              "Rien, il faut attendre",
            ],
            2,
            "On priorise selon l’impact et l’effort : un impact fort pour un effort faible passe en premier, donc les fiches non indexables.",
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'propriete',
          stepBadge: 'IA',
          stepTheme: 'Vérifier l’IA générative',
          stepTitle: 'Vérifier les réponses de l’IA et retenir l’essentiel',
          paragraphText:
            "L’IA générative aide à rédiger et analyser, mais elle se vérifie.\n" +
            "• **Hallucinations** : elle peut inventer des faits, des chiffres ou des sources.\n" +
            "• **Biais et opacité** : elle reproduit des biais et ne montre pas toujours ses sources.\n" +
            "• **Règle** : contrôler chaque fait et chaque chiffre avant publication.\n" +
            "• **Idées essentielles** : le SEO est un système ; comprendre avant d’optimiser ; mesurer avec méthode ; respecter la vie privée ; tester, documenter et améliorer.",
          exercise: vraiFaux(
            `${C6}_p2_q6`,
            "Vrai ou faux : un texte rédigé par une IA générative peut être publié tel quel, car l’IA ne peut pas inventer de chiffres ni de sources.",
            false,
            "L’IA générative peut halluciner, c’est-à-dire inventer des faits, des chiffres ou des sources : chaque information doit être vérifiée avant publication.",
          ),
        },
        relierStep(
          7,
          'les modèles d’attribution',
          "Chaque modèle répartit autrement le mérite d’une vente.\nAvant de terminer, vérifie que tu sais relier chaque modèle à sa règle, de tête.",
          relier(
            `${C6}_p2_relier`,
            "Attribution : relie chaque modèle à sa règle de répartition.",
            [
              ['Dernier clic', 'Tout le mérite au dernier contact'],
              ['Premier clic', 'Tout le mérite au contact de découverte'],
              ['Linéaire', 'Parts égales entre tous les contacts'],
              ['Basé sur la position', '40 % premier, 40 % dernier, 20 % milieu'],
            ],
            "Dernier et premier clic donnent tout à un seul canal ; le linéaire partage également ; le modèle basé sur la position favorise le premier et le dernier contact.",
          ),
        ),
      ],
    }),
  ],
};
