import type { CurriculumChapter } from '../../../../lib/curriculum/types';
import { makePoint, qcm, relier, relierStep, trou, vraiFaux } from './_helpers';
import { chaines, entonnoir, etoile, frise, matrice, plan, processus, pyramide } from './_figures';

const C = 'lmd_entd_l2_marketing_digital_ch3';

// Schémas dessinés par le code : contenu de la carte, jamais les données de la question.
const FIG = {
  objectifs: etoile(
    'Les six objectifs du SEO',
    'Le SEO cherche des visiteurs qui correspondent à l’offre, plus que le simple volume.',
    'Objectifs\ndu SEO',
    [
      { label: 'Visibilité\nen ligne', color: 'blue' },
      { label: 'Trafic qualifié', color: 'green' },
      { label: 'Notoriété', color: 'violet' },
      { label: 'Prospects\net ventes', color: 'orange' },
      { label: 'Moins de dépendance\nà la publicité payante', color: 'slate' },
      { label: 'Expérience\nutilisateur', color: 'blue' },
    ],
    'green',
  ),
  moteur: processus('Les trois étapes d’un moteur de recherche', 'Des robots explorent, le moteur indexe, puis il classe les pages à chaque recherche.', {
    direction: 'vertical',
    steps: [
      { label: '1. Exploration (crawling)', sublabel: 'des robots parcourent les pages et suivent les liens', kind: 'start', color: 'blue' },
      { label: '2. Indexation', sublabel: 'le moteur analyse et peut enregistrer la page', kind: 'process', color: 'violet' },
      { label: '3. Classement', sublabel: 'à chaque recherche, les pages pertinentes sont triées', kind: 'end', color: 'green' },
    ],
  }),
  filtres: processus('Trois étapes qui ne s’enchaînent pas automatiquement', 'Être exploré ne garantit pas d’être indexé ; être indexé ne garantit pas une bonne position.', {
    direction: 'vertical',
    steps: [
      { label: 'La page est accessible aux robots', kind: 'start', color: 'blue' },
      { label: 'Le moteur juge-t-il le contenu utile et non dupliqué ?', kind: 'decision', color: 'violet', branchLabel: 'Non', branchTarget: 'la page n’est pas indexée' },
      { label: 'La page est indexée : elle est éligible', kind: 'process', color: 'violet' },
      { label: 'Est-elle jugée plus pertinente que les autres ?', kind: 'decision', color: 'orange', branchLabel: 'Non', branchTarget: 'elle apparaît loin dans les résultats' },
      { label: 'Bonne position dans les résultats', kind: 'end', color: 'green' },
    ],
  }),
  technique: etoile(
    'Les leviers du SEO technique',
    'Ils facilitent l’exploration, l’indexation et l’usage du site ; robots.txt ne protège pas, à lui seul, les informations confidentielles.',
    'SEO\ntechnique',
    [
      { label: 'Vitesse de\nchargement', color: 'orange' },
      { label: 'Adaptation\naux mobiles', color: 'blue' },
      { label: 'URL lisibles', color: 'green' },
      { label: 'Sitemap XML', color: 'violet' },
      { label: 'Fichier\nrobots.txt', color: 'slate' },
      { label: 'HTTPS', color: 'green' },
      { label: 'Gestion\ndes erreurs', color: 'orange' },
    ],
    'slate',
  ),
  intentions: matrice('Les quatre intentions de recherche', 'Le contenu de la page doit correspondre à l’intention de l’internaute.', {
    topLeft: { title: 'Informationnelle', items: ['apprendre, comprendre', '« comment fonctionne… ? »'], color: 'blue' },
    topRight: { title: 'Navigationnelle', items: ['trouver un site', 'ou une marque précis'], color: 'slate' },
    bottomLeft: { title: 'Commerciale', items: ['comparer avant d’acheter', '« meilleure formation… »'], color: 'orange' },
    bottomRight: { title: 'Transactionnelle', items: ['réaliser une action', '« s’inscrire à… »'], color: 'green' },
  }),
  balises: plan('Titre, description et structure d’une page', 'En haut, ce que le moteur peut afficher dans ses résultats ; en dessous, la structure de la page : H1, puis H2, puis H3.', {
    xMin: 0,
    xMax: 22,
    yMin: 0,
    yMax: 15,
    pas: 0,
    axes: false,
    zones: [
      { pts: [[0.5, 12.2], [21.5, 12.2], [21.5, 14.8], [0.5, 14.8]], color: 'slate', opacity: 0.6 },
      { pts: [[0.5, 0.3], [21.5, 0.3], [21.5, 11.7], [0.5, 11.7]], color: 'slate', opacity: 0.35 },
      { pts: [[1.2, 9.8], [20.8, 9.8], [20.8, 11.1], [1.2, 11.1]], color: 'violet' },
      { pts: [[2.4, 7.9], [20.8, 7.9], [20.8, 9.2], [2.4, 9.2]], color: 'blue' },
      { pts: [[3.8, 6.3], [20.8, 6.3], [20.8, 7.4], [3.8, 7.4]], color: 'green' },
      { pts: [[3.8, 4.7], [20.8, 4.7], [20.8, 5.8], [3.8, 5.8]], color: 'green' },
      { pts: [[2.4, 2.8], [20.8, 2.8], [20.8, 4.1], [2.4, 4.1]], color: 'blue' },
      { pts: [[3.8, 1.0], [20.8, 1.0], [20.8, 2.2], [3.8, 2.2]], color: 'green' },
    ],
    textes: [
      { at: [11, 14.0], text: 'balise title → titre affiché dans les résultats', color: 'blue', bold: true },
      { at: [11, 12.9], text: 'méta-description → résumé possible sous le titre', color: 'slate' },
      { at: [11, 10.25], text: 'H1 : titre principal de la page', color: 'violet', bold: true },
      { at: [11.6, 8.35], text: 'H2 : grande partie', color: 'blue', bold: true },
      { at: [12.3, 6.65], text: 'H3 : sous-partie', color: 'green' },
      { at: [12.3, 5.05], text: 'H3 : sous-partie', color: 'green' },
      { at: [11.6, 3.25], text: 'H2 : grande partie', color: 'blue', bold: true },
      { at: [12.3, 1.4], text: 'H3 : sous-partie', color: 'green' },
    ],
  }),
  offPage: etoile(
    'Le SEO off-page : la réputation hors du site',
    'Les liens de sites pertinents et fiables comptent ; l’achat massif de liens peut être sanctionné.',
    'Réputation\nhors du site',
    [
      { label: 'Backlinks\nde sites fiables', color: 'blue' },
      { label: 'Relations publiques\nnumériques', color: 'violet' },
      { label: 'Mentions\nde la marque', color: 'orange' },
      { label: 'Référencement\nlocal', color: 'green' },
    ],
    'violet',
  ),
  mesureSeo: entonnoir(
    'Les indicateurs organiques',
    'Le nombre de visites ne s’interprète jamais seul : beaucoup de visiteurs peuvent donner peu de ventes. On suit aussi la position moyenne.',
    [{ label: 'Impressions organiques' }, { label: 'Clics organiques' }, { label: 'Conversions' }],
    [
      { apres: 0, text: 'CTR = clics\n÷ impressions × 100' },
      { apres: 1, text: 'conversions et\nrevenus organiques' },
    ],
  ),
  outilsSeo: chaines(
    'À chaque question, son outil',
    'On lit chaque ligne de gauche à droite : la question que l’on se pose, puis l’outil qui y répond.',
    ['Question', 'Outil'],
    [
      ['Pages indexées ? impressions, clics ?', 'Google Search Console'],
      ['Visites, événements, conversions ?', 'Google Analytics 4'],
      ['Quels mots-clés viser ?', 'Google Keyword Planner'],
      ['L’intérêt pour un sujet évolue-t-il ?', 'Google Trends'],
      ['Problèmes techniques du site ?', 'Screaming Frog'],
      ['Concurrents et liens ?', 'Ahrefs, Semrush'],
      ['Chargement assez rapide ?', 'PageSpeed Insights'],
    ],
    ['slate', 'blue'],
  ),
  ads: processus('Monter une campagne Google Ads', 'Sept temps ; à l’enchère, la pertinence de l’annonce et la page de destination comptent aussi, pas seulement le montant.', {
    direction: 'vertical',
    steps: [
      { label: '1. Objectif', kind: 'start', color: 'blue' },
      { label: '2. Type de campagne', kind: 'process', color: 'blue' },
      { label: '3. Mots-clés ou audiences', kind: 'process', color: 'violet' },
      { label: '4. Annonces', kind: 'process', color: 'violet' },
      { label: '5. Budget et enchères', kind: 'process', color: 'orange' },
      { label: '6. Page de destination', kind: 'process', color: 'orange' },
      { label: '7. Lancement et suivi', kind: 'end', color: 'green' },
    ],
  }),
  types: etoile(
    'Les types de campagne',
    'Le type de campagne suit l’objectif.',
    'Types de\ncampagne',
    [
      { label: 'Réseau de Recherche\nintentions précises', color: 'blue' },
      { label: 'Display\nnotoriété', color: 'violet' },
      { label: 'Vidéo\nnotamment YouTube', color: 'orange' },
      { label: 'Shopping\nimage, prix, vendeur', color: 'green' },
      { label: 'Applications\ninstallations', color: 'slate' },
    ],
    'orange',
  ),
  correspondances: frise('Du ciblage le plus restrictif au plus étendu', 'On surveille ensuite les recherches réellement déclenchées et on exclut les termes sans rapport avec l’offre.', [
    { date: 'Exacte', label: 'recherches de\nmême intention', color: 'green' },
    { date: 'Expression', label: 'l’expression ou\nune variante\nde même sens', color: 'blue' },
    { date: 'Large', label: 'contexte et\nintention estimée', color: 'orange' },
  ]),
  encheres: pyramide('Trois sigles de coût', 'Les stratégies d’enchères visent les clics, les conversions, un CPA cible ou un ROAS cible.', {
    style: 'stack',
    layers: [
      { badge: 'CPC', title: 'Coût par clic', subtitle: 'on paie quand l’internaute clique', color: 'blue' },
      { badge: 'CPM', title: 'Coût pour mille impressions', subtitle: 'coût de mille affichages : visibilité', color: 'violet' },
      { badge: 'CPA', title: 'Coût par acquisition', subtitle: 'coût moyen d’une conversion : surtout un indicateur', color: 'orange' },
    ],
  }),
  seaMesure: entonnoir(
    'Lire les indicateurs du SEA',
    'Le ROAS (valeur des conversions ÷ dépenses) n’est pas le bénéfice net.',
    [{ label: 'Impressions' }, { label: 'Clics' }, { label: 'Conversions' }],
    [
      { apres: 0, text: 'CTR = clics\n÷ impressions × 100' },
      { apres: 1, text: 'conversion = conversions\n÷ clics × 100\nCPA = dépenses\n÷ conversions' },
    ],
  ),
  emails: etoile(
    'Les types d’e-mails marketing',
    'Les messages transactionnels, comme une confirmation de commande, se distinguent des messages promotionnels.',
    'Email\nmarketing',
    [
      { label: 'Newsletter\nrégulière', color: 'blue' },
      { label: 'Promotionnel\noffre, réduction', color: 'orange' },
      { label: 'Bienvenue\nnouvel abonné', color: 'green' },
      { label: 'Relance\npanier, prospect', color: 'violet' },
      { label: 'Fidélisation\nconseils, avantages', color: 'slate' },
    ],
  ),
  liste: matrice('Une liste de contacts légitime', 'La qualité de la liste décide du succès de l’email marketing.', {
    topLeft: { title: 'Méthodes recommandées', items: ['formulaire, inscription volontaire', 'événement, demande d’informations'], color: 'green' },
    topRight: { title: 'À éviter', items: ['acheter ou récupérer des listes', 'sans base légitime'], color: 'orange' },
    bottomLeft: { title: 'Toujours', items: ['gérer ses préférences', 'pouvoir se désabonner'], color: 'blue' },
    bottomRight: { title: 'Risques d’une liste achetée', items: ['plaintes, mauvaise délivrabilité', 'réputation, données personnelles'], color: 'orange' },
  }),
  segments: etoile(
    'Segmenter la base de contacts',
    'Chaque groupe reçoit un message pertinent, au lieu d’un message identique pour tous.',
    'Base de\ncontacts',
    [
      { label: 'Type de client', color: 'blue' },
      { label: 'Achats', color: 'violet' },
      { label: 'Intérêts', color: 'orange' },
      { label: 'Localisation', color: 'green' },
      { label: 'Date\nd’inscription', color: 'slate' },
      { label: 'Étape\ndu parcours', color: 'blue' },
    ],
    'slate',
  ),
  scenario: processus('Construire un scénario automatisé', 'L’automatisation fait gagner du temps mais ne remplace pas une stratégie pertinente.', {
    direction: 'vertical',
    steps: [
      { label: '1. Définir l’objectif', kind: 'start', color: 'blue' },
      { label: '2. Identifier les destinataires', kind: 'process', color: 'blue' },
      { label: '3. Définir le déclencheur', sublabel: 'l’événement qui fait partir le message', kind: 'process', color: 'orange' },
      { label: '4. Créer les messages', kind: 'process', color: 'violet' },
      { label: '5. Tester le scénario', kind: 'process', color: 'violet' },
      { label: '6. Mesurer et améliorer', kind: 'end', color: 'green' },
    ],
  }),
  emailMesure: entonnoir(
    'Les indicateurs de l’email marketing',
    'Chaque taux = effectif concerné ÷ base choisie (souvent les messages délivrés) × 100. On suit aussi désabonnements, plaintes et revenu attribué.',
    [{ label: 'Envoyés' }, { label: 'Délivrés' }, { label: 'Ouverts' }, { label: 'Clics' }, { label: 'Conversions' }],
    [
      { apres: 0, text: 'délivrabilité' },
      { apres: 1, text: 'taux d’ouverture\nà lire avec prudence' },
      { apres: 2, text: 'taux de clics' },
      { apres: 3, text: 'taux de conversion' },
    ],
  ),
  leviers: chaines(
    'Trois leviers complémentaires',
    'Ils interviennent à des étapes différentes du parcours client.',
    ['Levier', 'Caractéristique', 'Rôle'],
    [
      ['SEO', 'visibilité naturelle,\neffets durables', 'attire\ndurablement'],
      ['SEA', 'visibilité achetée,\nrésultats rapides', 'accélère'],
      ['Email', 'relation directe\navec des inscrits', 'accompagne\net fidélise'],
    ],
    ['slate', 'blue', 'green'],
  ),
};

// ==========================================================================
// CHAPITRE 3 : OUTILS ET CANAUX DU MARKETING DIGITAL (SEO, SEA, EMAIL)
// ==========================================================================
export const MARKETING_DIGITAL_CH3: CurriculumChapter = {
  id: C,
  subjectId: 'lmd_marketing_digital',
  gradeLevel: 'lmd_entd_l2',
  order: 3,
  title: 'Chapitre 3 — Outils et canaux du marketing digital',
  summary:
    "Le référencement naturel (SEO), la publicité sur les moteurs de recherche (SEA) et l’email marketing : fonctionnement, bonnes pratiques, indicateurs, avantages et limites, puis comparaison et combinaison des trois leviers.",
  contentVersion: 2,
  source: 'ENTD L2 — Marketing digital, chapitre 3',
  points: [
    // ------------------------------------------------------------------------
    // P1 — SEO : définition, objectifs, moteurs, SEO technique
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C}_p1`,
      order: 1,
      title: 'Le SEO : définition, objectifs, moteurs de recherche et SEO technique',
      summary:
        "Définir le SEO, connaître ses objectifs, comprendre les trois étapes du fonctionnement d’un moteur de recherche et les éléments du SEO technique.",
      conceptExplanation:
        "Le SEO (Search Engine Optimization), en français optimisation pour les moteurs de recherche, désigne l’ensemble des techniques qui améliorent la visibilité d’un site dans les résultats naturels, non payants, des moteurs de recherche (Google, Bing). Il consiste à optimiser les pages pour qu’elles soient découvertes, comprises et jugées pertinentes, tout en répondant aux attentes des internautes. Contrairement au SEA, on ne paie pas chaque clic ; mais le SEO a des coûts : création de contenus, développement du site, analyse des données, travail des spécialistes.\n\n" +
        "Objectifs : améliorer la visibilité en ligne ; générer du trafic qualifié (des visiteurs susceptibles d’être intéressés, pas seulement nombreux) ; développer la notoriété de la marque ; générer des prospects et des ventes (devis, inscriptions, rendez-vous, achats) ; réduire la dépendance à la publicité payante en diversifiant les sources de trafic ; améliorer l’expérience utilisateur (pages claires, rapides, accessibles).\n\n" +
        "Fonctionnement d’un moteur : 1) l’exploration (crawling) — des robots parcourent les pages accessibles et suivent les liens pour découvrir de nouveaux contenus ; 2) l’indexation — le moteur analyse les contenus et peut enregistrer les pages dans son index, vaste base de données ; 3) le classement — à chaque recherche, il sélectionne et classe les pages jugées pertinentes selon de nombreux critères. Une page accessible n’est pas automatiquement indexée, et une page indexée n’est pas forcément bien classée.\n\n" +
        "Le SEO repose sur trois dimensions : technique, on-page et off-page. Le SEO technique facilite l’exploration, l’indexation et l’utilisation du site : vitesse de chargement (compresser les images, réduire les ressources inutiles, mise en cache, code optimisé, hébergement adapté) ; adaptation aux mobiles (une grande part des recherches se fait sur smartphone) ; URL lisibles qui décrivent le contenu ; sitemap XML (liste des URL importantes, utile pour les sites volumineux ou récents) ; fichier robots.txt (indique aux robots les zones à explorer, mais ne protège pas à lui seul les informations confidentielles) ; sécurité HTTPS (protège les échanges, indispensable quand on recueille des données personnelles ou de paiement) ; gestion des erreurs (pages supprimées, liens cassés, redirections incorrectes, à détecter par un audit technique).",
      keyRule:
        "Exploration → indexation → classement : le SEO technique fait en sorte que les robots trouvent et lisent les pages ; être exploré ne garantit ni d’être indexé ni d’être bien classé.",
      workedExample: {
        title: 'Diagnostiquer un site mal référencé',
        statement:
          "Le site d’un hôtel met 9 secondes à s’ouvrir sur téléphone, ses adresses de pages ressemblent à « page.php?id=4572 », il n’a pas de sitemap XML et s’ouvre en « http » alors qu’il propose la réservation avec paiement. Quels problèmes de SEO technique relever ?",
        methodSteps: [
          "Vitesse : 9 secondes, c’est trop lent ; compresser les images, utiliser la mise en cache, revoir l’hébergement.",
          "URL : « page.php?id=4572 » ne décrit rien ; préférer une adresse lisible comme « chambres-vue-mer ».",
          "Sitemap XML absent : en créer un pour aider les robots à découvrir les pages importantes.",
          "Sécurité : un site qui encaisse des paiements doit passer en HTTPS.",
        ],
        conclusion:
          "Quatre corrections techniques rendent le site plus rapide, plus lisible pour les robots et plus sûr pour les clients.",
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Les résultats naturels',
          stepTitle: 'Définir le SEO',
          paragraphText:
            "Le SEO (Search Engine Optimization) améliore la visibilité d’un site dans les résultats naturels des moteurs de recherche.\n" +
            "• **But** : que les pages soient découvertes, comprises et jugées pertinentes, tout en répondant aux attentes des internautes.\n" +
            "• **Différence avec le SEA** : on ne paie pas chaque clic.\n" +
            "• **Mais** : le SEO a des coûts (contenus, développement du site, analyse, spécialistes).",
          exercise: qcm(
            `${C}_p1_q1`,
            "Que signifie le sigle SEO ?",
            [
              "Search Engine Optimization : optimisation pour les moteurs de recherche",
              "Search Engine Online : publicité en ligne payante",
              "Sales Email Operation : campagne d’e-mails commerciaux",
              "Social Engagement Objective : objectif d’engagement sur les réseaux",
            ],
            0,
            "SEO signifie Search Engine Optimization : c’est le travail de visibilité dans les résultats naturels des moteurs de recherche.",
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'propriete',
          stepBadge: 'Objectifs',
          stepTheme: 'Visibilité et trafic qualifié',
          stepTitle: 'Connaître les objectifs du SEO',
          paragraphText:
            "Le référencement naturel poursuit six objectifs.\n" +
            "• **Visibilité en ligne** : être présent quand on cherche une activité liée à l’entreprise.\n" +
            "• **Trafic qualifié** : attirer les bonnes personnes, pas seulement beaucoup de monde.\n" +
            "• **Notoriété** : faire découvrir et mémoriser le nom de la marque.\n" +
            "• **Prospects et ventes** : devis, inscriptions, rendez-vous, achats.\n" +
            "• **Moins de dépendance à la publicité payante** : diversifier les sources de trafic.\n" +
            "• **Expérience utilisateur** : pages claires, rapides, accessibles.",
          visualSchema: FIG.objectifs,
          exercise: trou(
            `${C}_p1_q2`,
            "Des visites venant de personnes susceptibles d’être intéressées par l’offre forment un trafic ___.",
            ['qualifié', 'payant', 'massif', 'robotisé'],
            0,
            "Le trafic qualifié vient de personnes qui correspondent à l’offre : c’est lui que le SEO cherche, plus que le simple volume.",
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'methode',
          stepBadge: 'Moteurs',
          stepTheme: 'Exploration, indexation, classement',
          stepTitle: 'Comprendre le fonctionnement d’un moteur de recherche',
          paragraphText:
            "Un moteur de recherche travaille en trois étapes.\n" +
            "• **1. Exploration (crawling)** : des robots parcourent les pages accessibles et suivent les liens.\n" +
            "• **2. Indexation** : le moteur analyse les contenus et peut enregistrer les pages dans son index.\n" +
            "• **3. Classement** : à chaque recherche, il sélectionne et classe les pages jugées pertinentes selon de nombreux critères.",
          visualSchema: FIG.moteur,
          exercise: qcm(
            `${C}_p1_q3`,
            "Comment s’appelle l’étape où les robots d’un moteur de recherche parcourent le Web en suivant les liens pour découvrir des pages ?",
            ['L’indexation', 'Le classement', 'L’exploration (crawling)', 'La conversion'],
            2,
            "Parcourir les pages et suivre les liens, c’est l’exploration ou crawling ; l’indexation vient après (enregistrer les pages), puis le classement.",
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Exploré n’est pas classé',
          stepTitle: 'Ne pas confondre les trois étapes',
          paragraphText:
            "Les trois étapes ne s’enchaînent pas automatiquement.\n" +
            "• **Une page accessible** n’est pas forcément indexée (le moteur peut juger son contenu inutile ou en double).\n" +
            "• **Une page indexée** n’apparaît pas forcément en bonne position.\n" +
            "• **Le rôle du SEO** : améliorer les conditions de découverte, de compréhension et de classement des pages.",
          visualSchema: FIG.filtres,
          exercise: vraiFaux(
            `${C}_p1_q4`,
            "Vrai ou faux : dès qu’une page est enregistrée dans l’index d’un moteur, elle apparaît en première page des résultats.",
            false,
            "L’indexation permet seulement d’être éligible ; la position dépend ensuite du classement, fondé sur de nombreux critères de pertinence.",
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'propriete',
          stepBadge: 'SEO technique',
          stepTheme: 'Vitesse, mobile, URL',
          stepTitle: 'Soigner la vitesse, le mobile et les URL',
          paragraphText:
            "Le SEO technique facilite l’exploration, l’indexation et l’usage du site.\n" +
            "• **Vitesse de chargement** : compresser les images, réduire les ressources inutiles, utiliser la mise en cache, optimiser le code, choisir un hébergement adapté.\n" +
            "• **Adaptation aux mobiles** : site facile à lire sur smartphone, tablette et ordinateur, car une grande part des recherches se fait sur mobile.\n" +
            "• **URL lisibles** : l’adresse décrit le contenu de la page.",
          exercise: qcm(
            `${C}_p1_q5`,
            "Parmi ces adresses de page pour un article sur la culture du manioc, laquelle respecte le mieux les bonnes pratiques d’URL ?",
            [
              "site.ci/index.php?art=88231&c=2",
              "site.ci/culture-du-manioc",
              "site.ci/page1/page2/page3/x7",
              "site.ci/ARTICLE_FINAL_v2_OK",
            ],
            1,
            "Une URL lisible décrit le contenu de la page : « culture-du-manioc » est claire pour l’internaute comme pour le moteur.",
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'propriete',
          stepBadge: 'SEO technique',
          stepTheme: 'Sitemap, robots.txt, HTTPS, erreurs',
          stepTitle: 'Utiliser sitemap, robots.txt et HTTPS',
          paragraphText:
            "Quatre autres éléments techniques comptent.\n" +
            "• **Sitemap XML** : répertorie les URL importantes, aide à découvrir les pages des sites volumineux ou récents.\n" +
            "• **Fichier robots.txt** : indique aux robots les zones qu’ils peuvent explorer ; il ne protège pas, à lui seul, les informations confidentielles.\n" +
            "• **HTTPS** : protège les échanges entre navigateur et site ; indispensable avec des données personnelles ou de paiement.\n" +
            "• **Gestion des erreurs** : pages supprimées, liens cassés, redirections incorrectes, repérés par un audit technique.",
          visualSchema: FIG.technique,
          exercise: trou(
            `${C}_p1_q6`,
            "Le fichier qui répertorie les URL importantes d’un site pour aider les moteurs à les découvrir est le sitemap ___.",
            ['XML', 'PDF', 'CSS', 'MP4'],
            0,
            "Le sitemap XML liste les adresses importantes du site ; le fichier robots.txt, lui, donne des indications d’exploration aux robots.",
          ),
        },
        relierStep(
          7,
          'le SEO technique',
          "Chaque élément technique a une fonction précise.\nAvant de continuer, vérifie que tu sais relier chaque élément à son rôle, de tête.",
          relier(
            `${C}_p1_relier`,
            "SEO technique : relie chaque élément à son rôle.",
            [
              ['Sitemap XML', 'Liste les URL importantes du site'],
              ['robots.txt', 'Indique les zones à explorer aux robots'],
              ['HTTPS', 'Protège les échanges navigateur-site'],
              ['Mise en cache', 'Accélère le chargement des pages'],
            ],
            "Le sitemap aide à découvrir les pages, robots.txt guide l’exploration, HTTPS sécurise les échanges et la mise en cache accélère le chargement.",
          ),
        ),
      ],
    }),

    // ------------------------------------------------------------------------
    // P2 — SEO on-page, off-page, outils, indicateurs
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C}_p2`,
      order: 2,
      title: 'Le SEO on-page et off-page, outils et indicateurs',
      summary:
        "Optimiser les pages (mots-clés et intentions de recherche, balise title, méta-description, titres H1-H3, contenu, images, maillage interne), agir hors du site (backlinks, relations publiques, mentions, référencement local), connaître les outils et les indicateurs du SEO.",
      conceptExplanation:
        "Le SEO on-page regroupe les optimisations faites sur les pages. La recherche de mots-clés identifie les expressions que le public tape (un mot-clé est un terme ou une expression utilisée pour chercher) et renseigne sur les attentes et la concurrence. On distingue quatre intentions de recherche : informationnelle (apprendre, comprendre : « comment fonctionne le marketing digital ? »), navigationnelle (trouver un site ou une marque), commerciale (comparer avant d’acheter : « meilleure formation en marketing digital »), transactionnelle (réaliser une action : « s’inscrire à une formation en ligne »). Le contenu doit correspondre à l’intention : une page de vente répond mal à une question pédagogique. La balise title indique le sujet de la page et peut apparaître dans les résultats ; la méta-description résume la page (le moteur peut choisir un autre extrait) ; les balises de titres structurent le contenu (H1 titre principal, H2 grandes parties, H3 sous-parties). Le contenu doit être pertinent, clair, fiable, détaillé, facile à lire et actualisé ; la répétition artificielle de mots-clés est à proscrire. Les images doivent avoir un format adapté, être compressées, porter des noms descriptifs et un texte alternatif pertinent (utile aussi aux personnes qui utilisent des technologies d’assistance). Le maillage interne relie les pages du site entre elles et aide navigation et découverte.\n\n" +
        "Le SEO off-page regroupe les actions hors du site. Un backlink est un lien venant d’un autre site vers le sien ; les liens de sites pertinents et fiables renforcent la réputation, mais l’achat massif de liens ou les systèmes artificiels peuvent être sanctionnés. S’y ajoutent les relations publiques numériques (études, interviews, analyses, médias spécialisés), les mentions de la marque (même sans lien) et le référencement local : fiche d’établissement à jour, adresse, horaires et coordonnées exactes, services précis, photos authentiques, réponses aux avis, cohérence des informations sur toutes les plateformes ; il sert surtout aux restaurants, commerces, cabinets et centres de formation.\n\n" +
        "Outils : Google Search Console (indexation, impressions, clics), Google Analytics 4 (visites, événements, conversions), Google Keyword Planner (idées de mots-clés), Google Trends (évolution de l’intérêt pour un sujet), Screaming Frog (exploration et problèmes techniques), Ahrefs ou Semrush (mots-clés, concurrents, liens), PageSpeed Insights (performance de chargement). Certains sont gratuits, d’autres payants.\n\n" +
        "Indicateurs : impressions organiques, clics organiques, CTR (clics ÷ impressions × 100), position moyenne, trafic organique, conversions organiques, revenus organiques. Le nombre de visites ne s’interprète jamais seul. Avantages du SEO : trafic régulier à long terme, pas de paiement par clic, crédibilité, visiteurs dont la recherche correspond à l’offre, meilleure qualité du site. Limites : résultats progressifs et non garantis, forte concurrence, travail continu, dépendance aux évolutions des moteurs, aucune position garantie.",
      formulas: [
        { name: 'Taux de clics organique', formula: '\\text{CTR} = \\dfrac{\\text{clics organiques}}{\\text{impressions organiques}} \\times 100' },
      ],
      keyRule:
        "On-page = ce qu’on optimise sur ses pages (mots-clés selon l’intention, title, méta-description, H1-H3, contenu, images, liens internes) ; off-page = la réputation construite ailleurs (backlinks de qualité, mentions, référencement local).",
      workedExample: {
        title: 'Lire un rapport de Search Console',
        statement:
          "Sur un mois, une page d’un site de location de voitures obtient 40 000 impressions organiques et 600 clics organiques ; 18 visiteurs venus de ces clics réservent. Calculer le CTR et le taux de conversion, puis proposer une amélioration.",
        methodSteps: [
          "CTR = 600 ÷ 40 000 × 100 = 1,5 %.",
          "Taux de conversion = 18 ÷ 600 × 100 = 3 %.",
          "Lecture : la page est souvent affichée mais peu cliquée ; on retravaille la balise title et la méta-description pour mieux donner envie de cliquer.",
        ],
        conclusion:
          "Un CTR faible avec beaucoup d’impressions signale souvent un titre ou une description peu attirants : c’est du SEO on-page.",
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Mots-clés',
          stepTheme: 'Quatre intentions',
          stepTitle: 'Identifier l’intention de recherche',
          paragraphText:
            "Un mot-clé est un terme ou une expression utilisée par un internaute pour chercher. Derrière chaque recherche se cache une intention :\n" +
            "• **Informationnelle** : apprendre ou comprendre (« comment fonctionne le marketing digital ? »).\n" +
            "• **Navigationnelle** : trouver un site ou une marque précis.\n" +
            "• **Commerciale** : comparer avant d’acheter (« meilleure formation en marketing digital »).\n" +
            "• **Transactionnelle** : réaliser une action (« s’inscrire à une formation en ligne »).\n" +
            "Le contenu doit correspondre à l’intention.",
          visualSchema: FIG.intentions,
          exercise: qcm(
            `${C}_p2_q1`,
            "Un internaute tape « acheter un billet de bus en ligne pour demain ». Quelle est l’intention de sa recherche ?",
            ['Informationnelle', 'Navigationnelle', 'Commerciale', 'Transactionnelle'],
            3,
            "L’internaute veut réaliser une action (acheter un billet) : l’intention est transactionnelle.",
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'propriete',
          stepBadge: 'On-page',
          stepTheme: 'Title, méta-description, H1-H3',
          stepTitle: 'Optimiser le titre, la description et la structure',
          paragraphText:
            "Trois éléments HTML guident moteurs et lecteurs.\n" +
            "• **Balise title** : indique le sujet de la page ; elle peut apparaître comme titre dans les résultats.\n" +
            "• **Méta-description** : résume la page ; le moteur peut l’utiliser ou choisir un autre extrait.\n" +
            "• **Balises de titres** : H1 = titre principal, H2 = grandes parties, H3 = sous-parties. Une structure claire facilite la lecture.",
          visualSchema: FIG.balises,
          exercise: trou(
            `${C}_p2_q2`,
            "Dans une page bien structurée, le titre principal est placé dans la balise ___.",
            ['H1', 'H2', 'H3', 'meta'],
            0,
            "Le titre principal visible de la page est la balise H1 ; les H2 et H3 structurent les parties et sous-parties.",
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Contenu, images, liens internes',
          stepTitle: 'Écrire pour les lecteurs, pas pour tromper le moteur',
          paragraphText:
            "La qualité prime sur les astuces.\n" +
            "• **Contenu** : pertinent pour l’intention, clair, fiable, détaillé, facile à lire, actualisé. La répétition artificielle de mots-clés est à proscrire.\n" +
            "• **Images** : format adapté, fichier compressé, nom descriptif, texte alternatif pertinent quand l’image informe (utile aussi aux technologies d’assistance).\n" +
            "• **Maillage interne** : liens entre les pages du site, qui aident la navigation et la découverte.",
          exercise: vraiFaux(
            `${C}_p2_q3`,
            "Vrai ou faux : répéter vingt fois le même mot-clé dans un court paragraphe est une bonne pratique de SEO on-page.",
            false,
            "La répétition artificielle de mots-clés pour manipuler le classement est une pratique à éviter ; le contenu doit d’abord répondre à la question du lecteur.",
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'propriete',
          stepBadge: 'Off-page',
          stepTheme: 'Backlinks et référencement local',
          stepTitle: 'Construire sa réputation hors du site',
          paragraphText:
            "Le SEO off-page agit en dehors du site.\n" +
            "• **Backlink** : lien d’un autre site vers le sien ; les liens de sites pertinents et fiables comptent, l’achat massif de liens peut être sanctionné.\n" +
            "• **Relations publiques numériques** : études, interviews, analyses, médias spécialisés.\n" +
            "• **Mentions de la marque** : citations sur des sites professionnels ou médias locaux, même sans lien.\n" +
            "• **Référencement local** : fiche d’établissement à jour (adresse, horaires, coordonnées, services, photos authentiques, réponses aux avis), informations cohérentes partout.",
          visualSchema: FIG.offPage,
          exercise: qcm(
            `${C}_p2_q4`,
            "Un journal économique reconnu publie un article qui renvoie par un lien vers le site d’une start-up. Comment appelle-t-on ce lien du point de vue de la start-up ?",
            ['Un lien interne', 'Un backlink', 'Une méta-description', 'Un sitemap'],
            1,
            "Un lien venant d’un autre site et pointant vers le sien est un backlink ; venant d’un site fiable et pertinent, il renforce la réputation.",
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'methode',
          stepBadge: 'Indicateurs',
          stepTheme: 'Impressions, clics, CTR',
          stepTitle: 'Mesurer la performance du SEO',
          paragraphText:
            "Le SEO se suit avec des indicateurs organiques (venus des résultats naturels).\n" +
            "• **Impressions organiques** : nombre d’affichages dans les résultats naturels.\n" +
            "• **Clics organiques** et **CTR** = clics ÷ impressions × 100.\n" +
            "• **Position moyenne**, **trafic organique**, **conversions** et **revenus organiques**.\n" +
            "Le nombre de visites ne s’interprète jamais seul : beaucoup de visiteurs peuvent donner peu de ventes.",
          visualSchema: FIG.mesureSeo,
          formula: {
            name: 'CTR organique',
            formula: '\\text{CTR} = \\dfrac{\\text{clics organiques}}{\\text{impressions organiques}} \\times 100',
          },
          exercise: qcm(
            `${C}_p2_q5`,
            "Une page de recettes obtient 16 000 impressions organiques et 640 clics organiques dans le mois. Quel est son CTR organique ?",
            ['0,4 %', '2,5 %', '4 %', '25 %'],
            2,
            "CTR = 640 ÷ 16 000 × 100 = 4 %.",
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'propriete',
          stepBadge: 'Outils',
          stepTheme: 'Search Console, Analytics…',
          stepTitle: 'Connaître les outils du SEO',
          paragraphText:
            "Chaque outil répond à une question.\n" +
            "• **Google Search Console** : indexation, impressions, clics et performances dans Google.\n" +
            "• **Google Analytics 4** : visites, événements et conversions sur le site.\n" +
            "• **Google Keyword Planner** : idées de mots-clés. **Google Trends** : évolution de l’intérêt pour un sujet.\n" +
            "• **Screaming Frog** : exploration du site et problèmes techniques. **Ahrefs, Semrush** : mots-clés, concurrents, liens.\n" +
            "• **PageSpeed Insights** : performance de chargement.",
          visualSchema: FIG.outilsSeo,
          exercise: trou(
            `${C}_p2_q6`,
            "Pour vérifier si ses pages sont indexées et combien de clics elles reçoivent dans Google, on utilise Google Search ___.",
            ['Console', 'Trends', 'Ads', 'Maps'],
            0,
            "Google Search Console suit l’indexation, les impressions, les clics et les performances d’un site dans Google.",
          ),
        },
        relierStep(
          7,
          'les intentions de recherche',
          "Chaque recherche cache une intention.\nAvant de continuer, vérifie que tu sais relier chaque requête à son intention, de tête.",
          relier(
            `${C}_p2_relier`,
            "Intentions de recherche : relie chaque requête à son intention.",
            [
              ['« pourquoi le pain lève-t-il ? »', 'Informationnelle'],
              ['« site officiel de ma banque »', 'Navigationnelle'],
              ['« comparatif des meilleurs fours »', 'Commerciale'],
              ['« commander un four en ligne »', 'Transactionnelle'],
            ],
            "Comprendre = informationnelle, trouver un site = navigationnelle, comparer = commerciale, agir (commander) = transactionnelle.",
          ),
        ),
      ],
    }),

    // ------------------------------------------------------------------------
    // P3 — SEA
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C}_p3`,
      order: 3,
      title: 'Le SEA : la publicité payante sur les moteurs de recherche',
      summary:
        "Définir le SEA, connaître ses objectifs, le fonctionnement de Google Ads, les types de campagnes, les correspondances de mots-clés, les enchères et modes de facturation, la page de destination et les indicateurs (CTR, CPC, taux de conversion, CPA, ROAS).",
      conceptExplanation:
        "Le SEA (Search Engine Advertising) regroupe les actions de publicité payante sur les moteurs de recherche. L’annonceur crée une campagne, choisit ses objectifs, définit un budget et détermine les mots-clés ou audiences ciblés ; quand une recherche correspond, une annonce peut s’afficher parmi les résultats sponsorisés. Outils : Google Ads et Microsoft Advertising (Bing et emplacements partenaires). À la différence du SEO, l’annonceur paie pour participer à un dispositif publicitaire, au clic, à l’impression ou selon d’autres modalités.\n\n" +
        "Objectifs : générer rapidement du trafic (sans attendre de bonnes positions naturelles), générer des prospects, augmenter les ventes, développer la notoriété, promouvoir une offre temporaire, tester la demande (mots-clés, messages, offres).\n\n" +
        "Google Ads en sept temps : définir l’objectif commercial, choisir le type de campagne, choisir mots-clés, audiences ou emplacements, rédiger les annonces, fixer budget et stratégie d’enchères, associer une page de destination pertinente, lancer et suivre. Un système d’enchères décide quelles annonces s’affichent et dans quel ordre : le montant proposé ne suffit pas, la pertinence de l’annonce et l’expérience de la page de destination comptent aussi.\n\n" +
        "Types de campagnes : Réseau de Recherche (annonces textuelles en réponse aux recherches, pour des intentions précises), Display (annonces visuelles sur des sites et applications partenaires, pour la notoriété), vidéo (notamment YouTube), Shopping (image, prix et vendeur du produit, pour l’e-commerce), applications (installations et actions dans une application).\n\n" +
        "Mots-clés : on choisit des termes pertinents pour l’offre et la page. Options de correspondance : exacte (ciblage restrictif, recherches de même intention), expression exacte (recherches qui reprennent l’expression ou une variante de même sens), requête large (ciblage étendu fondé sur le contexte et l’intention). On surveille les termes réellement déclencheurs et on ajoute des mots-clés à exclure (par exemple « gratuit » pour une offre payante).\n\n" +
        "Une annonce efficace a un titre pertinent, une proposition de valeur claire, des informations cohérentes avec la recherche, des éléments différenciants, un appel à l’action et une destination adaptée. Stratégies d’enchères : maximiser les clics, maximiser les conversions, CPA cible (coût moyen souhaité par conversion), ROAS cible (rendement publicitaire souhaité). Facturation : CPC (on paie au clic), CPM (coût pour mille impressions, pour la visibilité) ; le CPA (coût par acquisition) est surtout un indicateur de performance.\n\n" +
        "La page de destination prolonge l’annonce : titre cohérent avec l’annonce, offre claire, informations vérifiables, formulaire simple, appel à l’action visible, adaptée au mobile, rapide, éléments rassurants (coordonnées, conditions). Sans elle, on paie des clics qui ne convertissent pas.\n\n" +
        "Indicateurs : impressions, clics, CTR = clics ÷ impressions × 100, CPC moyen = dépenses ÷ clics, conversions, taux de conversion = conversions ÷ clics × 100, CPA = dépenses ÷ conversions, ROAS = valeur des conversions ÷ dépenses (ce n’est pas le bénéfice net). Avantages : trafic rapide, ciblage, contrôle du budget, mesure, tests de messages. Limites : budget nécessaire, dépenses inutiles si le ciblage est mauvais, concurrence sur certains mots-clés, résultats qui baissent quand les annonces s’arrêtent, dépendance aux règles des plateformes.",
      formulas: [
        { name: 'Coût par clic moyen et coût par acquisition', formula: '\\text{CPC} = \\dfrac{\\text{dépenses}}{\\text{clics}} \\qquad \\text{CPA} = \\dfrac{\\text{dépenses}}{\\text{conversions}}' },
        { name: 'Taux de conversion SEA', formula: '\\text{TC} = \\dfrac{\\text{conversions}}{\\text{clics}} \\times 100' },
        { name: 'Coût pour mille impressions', formula: '\\text{CPM} = \\dfrac{\\text{dépenses}}{\\text{impressions}} \\times 1\\,000' },
      ],
      keyRule:
        "En SEA, on paie la visibilité : l’enchère ne suffit pas (pertinence de l’annonce et qualité de la page comptent), et la campagne se juge sur le CPA et le ROAS, pas sur les clics.",
      workedExample: {
        title: 'Évaluer une campagne Google Ads',
        statement:
          "Un magasin de pièces auto dépense 90 000 FCFA en une semaine. Ses annonces sont affichées 30 000 fois, reçoivent 600 clics et donnent 30 commandes d’une valeur totale de 360 000 FCFA. Calculer le CTR, le CPC moyen, le taux de conversion, le CPA et le ROAS.",
        methodSteps: [
          "CTR = 600 ÷ 30 000 × 100 = 2 %.",
          "CPC moyen = 90 000 ÷ 600 = 150 FCFA.",
          "Taux de conversion = 30 ÷ 600 × 100 = 5 %.",
          "CPA = 90 000 ÷ 30 = 3 000 FCFA par commande.",
          "ROAS = 360 000 ÷ 90 000 = 4.",
        ],
        conclusion:
          "Chaque commande coûte 3 000 FCFA de publicité et chaque franc dépensé génère 4 F de ventes ; il reste à comparer avec la marge sur les pièces.",
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Les résultats sponsorisés',
          stepTitle: 'Définir le SEA',
          paragraphText:
            "Le SEA (Search Engine Advertising) est la publicité payante sur les moteurs de recherche.\n" +
            "• **Principe** : l’annonceur crée une campagne, fixe un budget, choisit mots-clés ou audiences ; son annonce peut s’afficher parmi les résultats sponsorisés.\n" +
            "• **Outils** : Google Ads ; Microsoft Advertising (Bing et partenaires).\n" +
            "• **Différence avec le SEO** : on paie pour participer au dispositif publicitaire (au clic, à l’impression…).",
          exercise: qcm(
            `${C}_p3_q1`,
            "Qu’est-ce qui distingue fondamentalement le SEA du SEO ?",
            [
              "Le SEA n’utilise pas de mots-clés",
              "Le SEA est une publicité payante qui place des annonces parmi les résultats sponsorisés",
              "Le SEA ne fonctionne que sur les réseaux sociaux",
              "Le SEA garantit la première position naturelle",
            ],
            1,
            "Le SEA achète de la visibilité publicitaire (résultats sponsorisés) ; le SEO travaille les résultats naturels sans payer chaque clic.",
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'methode',
          stepBadge: 'Google Ads',
          stepTheme: 'Sept temps et enchères',
          stepTitle: 'Comprendre le fonctionnement de Google Ads',
          paragraphText:
            "Une campagne se monte en sept temps : objectif, type de campagne, mots-clés ou audiences, annonces, budget et enchères, page de destination, lancement et suivi.\n" +
            "• **L’enchère** : un système décide quelles annonces s’affichent et dans quel ordre.\n" +
            "• **Pas seulement l’argent** : la pertinence de l’annonce et l’expérience de la page de destination comptent aussi.",
          visualSchema: FIG.ads,
          exercise: vraiFaux(
            `${C}_p3_q2`,
            "Vrai ou faux : sur Google Ads, l’annonceur qui propose l’enchère la plus élevée obtient toujours la meilleure place, quelle que soit la qualité de son annonce.",
            false,
            "Le classement des annonces ne dépend pas uniquement du montant : la pertinence de l’annonce et la qualité de la page de destination interviennent aussi.",
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'propriete',
          stepBadge: 'Campagnes',
          stepTheme: 'Recherche, Display, vidéo, Shopping, applis',
          stepTitle: 'Choisir le type de campagne',
          paragraphText:
            "Le type de campagne suit l’objectif.\n" +
            "• **Réseau de Recherche** : annonces textuelles en réponse aux recherches, pour des intentions précises.\n" +
            "• **Display** : annonces visuelles sur des sites et applications partenaires, pour la notoriété.\n" +
            "• **Vidéo** : annonces vidéo, notamment sur YouTube.\n" +
            "• **Shopping** : image, prix et vendeur du produit, adapté à l’e-commerce.\n" +
            "• **Applications** : installations et actions dans une application mobile.",
          visualSchema: FIG.types,
          exercise: qcm(
            `${C}_p3_q3`,
            "Une boutique en ligne veut que ses chaussures apparaissent avec leur photo et leur prix quand on cherche un modèle. Quel type de campagne choisir ?",
            ['Une campagne Display', 'Une campagne Shopping', 'Une campagne pour applications', 'Une campagne vidéo'],
            1,
            "Les campagnes Shopping affichent l’image, le prix et le nom du vendeur : elles sont faites pour l’e-commerce.",
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'methode',
          stepBadge: 'Mots-clés',
          stepTheme: 'Correspondances et exclusions',
          stepTitle: 'Régler les correspondances de mots-clés',
          paragraphText:
            "Les mots-clés indiquent les recherches à cibler.\n" +
            "• **Correspondance exacte** : ciblage restrictif (recherches de même intention).\n" +
            "• **Expression exacte** : recherches qui reprennent l’expression ou une variante de même sens.\n" +
            "• **Requête large** : ciblage étendu, fondé sur le contexte et l’intention estimée.\n" +
            "• **Mots-clés à exclure** : on surveille les termes réellement déclencheurs et on écarte ceux sans rapport (par exemple « gratuit » pour une offre payante).",
          visualSchema: FIG.correspondances,
          exercise: trou(
            `${C}_p3_q4`,
            "Un centre qui vend des formations payantes peut ajouter « gratuit » à sa liste de mots-clés à ___ pour éviter des clics inutiles.",
            ['exclure', 'acheter', 'doubler', 'traduire'],
            0,
            "Les mots-clés à exclure empêchent l’annonce de s’afficher sur des recherches sans rapport avec l’offre, qui coûtent des clics peu utiles.",
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'propriete',
          stepBadge: 'Facturation',
          stepTheme: 'CPC, CPM, CPA',
          stepTitle: 'Connaître enchères et modes de facturation',
          paragraphText:
            "Budget et enchères se règlent selon l’objectif.\n" +
            "• **Stratégies d’enchères** : maximiser les clics, maximiser les conversions, CPA cible, ROAS cible.\n" +
            "• **CPC (coût par clic)** : on paie quand l’internaute clique.\n" +
            "• **CPM (coût pour mille impressions)** : coût de mille affichages, utilisé pour la visibilité.\n" +
            "• **CPA (coût par acquisition)** : coût moyen d’une conversion ; c’est surtout un indicateur, pas forcément un mode de facturation.",
          visualSchema: FIG.encheres,
          formula: {
            name: 'Coût pour mille impressions',
            formula: '\\text{CPM} = \\dfrac{\\text{dépenses}}{\\text{impressions}} \\times 1\\,000',
          },
          exercise: qcm(
            `${C}_p3_q5`,
            "Une campagne de notoriété coûte 45 000 FCFA pour 150 000 impressions. Quel est son CPM (coût pour mille impressions) ?",
            ['30 FCFA', '300 FCFA', '3 000 FCFA', '0,3 FCFA'],
            1,
            "CPM = 45 000 ÷ 150 000 × 1 000 = 300 FCFA pour mille affichages.",
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'piege',
          stepBadge: 'Page de destination',
          stepTheme: 'Des clics qui ne vendent pas',
          stepTitle: 'Soigner la page de destination et lire les indicateurs',
          paragraphText:
            "Payer des clics ne sert à rien si la page qui les reçoit est mauvaise.\n" +
            "• **Bonne page** : titre cohérent avec l’annonce, offre claire, informations vérifiables, formulaire simple, appel à l’action visible, adaptée au mobile, rapide, éléments rassurants.\n" +
            "• **Indicateurs** : CTR, CPC moyen, taux de conversion = conversions ÷ clics × 100, CPA = dépenses ÷ conversions, ROAS = valeur des conversions ÷ dépenses.\n" +
            "• **Attention** : le ROAS n’est pas le bénéfice net.",
          visualSchema: FIG.seaMesure,
          exercise: qcm(
            `${C}_p3_q6`,
            "Une agence immobilière dépense 120 000 FCFA en SEA et obtient 1 500 clics, mais seulement 15 demandes de visite. Quel est son CPA, et que faut-il vérifier en priorité ?",
            [
              "CPA = 80 FCFA ; il faut augmenter le budget",
              "CPA = 8 000 FCFA ; avec beaucoup de clics et peu de demandes, il faut vérifier la page de destination",
              "CPA = 1 % ; il faut supprimer les mots-clés",
              "CPA = 800 FCFA ; tout va bien",
            ],
            1,
            "CPA = 120 000 ÷ 15 = 8 000 FCFA. Le taux de conversion n’est que de 15 ÷ 1 500 × 100 = 1 % : beaucoup de clics, peu de demandes, signe d’une page de destination à améliorer.",
          ),
        },
        relierStep(
          7,
          'les campagnes SEA',
          "Chaque type de campagne sert un objectif.\nAvant de continuer, vérifie que tu sais relier chaque campagne à son usage, de tête.",
          relier(
            `${C}_p3_relier`,
            "Types de campagnes SEA : relie chaque campagne à son usage principal.",
            [
              ['Réseau de Recherche', 'Annonces texte sur des recherches précises'],
              ['Display', 'Annonces visuelles sur des sites partenaires'],
              ['Shopping', 'Produit avec image, prix et vendeur'],
              ['Applications', 'Faire installer une appli mobile'],
            ],
            "Le Réseau de Recherche répond aux recherches, le Display travaille la notoriété par l’image, le Shopping montre les produits, les campagnes applications font installer une appli.",
          ),
        ),
      ],
    }),

    // ------------------------------------------------------------------------
    // P4 — Email marketing et comparaison
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C}_p4`,
      order: 4,
      title: 'L’email marketing, l’automatisation et la combinaison des trois leviers',
      summary:
        "Définir l’email marketing, ses objectifs et ses types, constituer une liste légitime, appliquer les bonnes pratiques, automatiser des scénarios, lire les indicateurs, puis comparer et combiner SEO, SEA et email.",
      conceptExplanation:
        "L’email marketing utilise le courrier électronique pour communiquer avec prospects et clients dans un but marketing ou commercial : informer, promouvoir, vendre, accompagner, fidéliser. Il comprend newsletters, e-mails promotionnels, séquences d’accueil, e-mails de suivi commercial, campagnes de fidélisation, messages automatisés déclenchés par une action, et communications transactionnelles (confirmations de commande), à distinguer des messages purement promotionnels.\n\n" +
        "Objectifs : informer les abonnés, promouvoir produits et services, générer des ventes, fidéliser, accompagner les prospects, réactiver les contacts inactifs (dans le respect de leurs préférences). Types : la newsletter (envoyée à intervalles réguliers), l’e-mail promotionnel (offre, lancement, réduction), l’e-mail de bienvenue (nouvel abonné ou client), l’e-mail de relance (panier abandonné, prospect intéressé), l’e-mail de fidélisation (conseils, avantages, recommandations).\n\n" +
        "La liste de contacts est décisive. On privilégie des contacts obtenus légitimement : formulaire sur le site, inscription volontaire à la newsletter, formulaire lors d’un événement, demande d’informations, relation commerciale existante quand la loi le permet. Acheter ou récupérer des listes sans base légitime expose aux plaintes, à une mauvaise délivrabilité, à une atteinte à la réputation et au non-respect de la protection des données. Il faut permettre de gérer ses préférences et de se désabonner.\n\n" +
        "Bonnes pratiques : segmenter (type de client, produits achetés, intérêts, localisation, date d’inscription, avancement dans le parcours, préférences) ; personnaliser sans excès ni impression de surveillance ; écrire un objet clair et honnête (pas d’objet trompeur) ; proposer un contenu utile, organisé, l’essentiel au début, paragraphes courts, liens vérifiés ; mettre en avant une action principale (CTA) ; adapter à la lecture sur mobile (mise en page responsive, texte lisible, boutons faciles à toucher, images légères, tests) ; choisir une fréquence adaptée et surveiller désabonnements et plaintes ; respecter la réglementation (base légitime, information, consentement si requis, expéditeur identifié, désabonnement, opposition, protection des données, pas de pratiques trompeuses).\n\n" +
        "L’automatisation envoie des messages selon des conditions ou des événements (workflows) : e-mail de bienvenue, séquence de maturation des prospects, relance de panier abandonné, suivi après achat (à distinguer des messages nécessaires à la commande), réactivation des inactifs. Étapes : définir l’objectif, identifier les destinataires, définir le déclencheur, créer les messages, tester le scénario (délais, liens, conditions, désabonnement, affichage mobile), mesurer et améliorer. Outils : Mailchimp, Brevo, HubSpot, MailerLite, ActiveCampaign, Salesforce Marketing Cloud, choisis selon le nombre de contacts, le volume, l’automatisation, les intégrations et la protection des données.\n\n" +
        "Indicateurs : taux de délivrabilité (messages acceptés par les serveurs, pas forcément en boîte principale), taux d’ouverture (à interpréter avec prudence, faussé par les protections de la vie privée), taux de clics, taux de conversion, taux de désabonnement, taux de plaintes pour spam (nuit à la réputation de l’expéditeur), revenu attribué aux e-mails.\n\n" +
        "Comparaison : le SEO obtient une visibilité naturelle (internautes qui cherchent, résultats progressifs, effets durables, coût en contenus et compétences) ; le SEA achète une visibilité publicitaire (audiences ciblées, résultats rapides, effets liés aux dépenses, indicateurs CPC, CPA, ROAS) ; l’email entretient une relation directe avec des contacts inscrits (personnalisation et fidélisation). Combinaison : le SEO attire durablement, le SEA accélère la visibilité, l’email accompagne et fidélise les visiteurs qui ont laissé leurs coordonnées.",
      keyRule:
        "L’email marketing repose sur une liste légitime et segmentée et sur des messages utiles ; combiné au SEO (attirer durablement) et au SEA (accélérer), il accompagne et fidélise.",
      workedExample: {
        title: 'Lire les résultats d’une newsletter',
        statement:
          "Une boutique de produits naturels envoie sa newsletter à 5 000 abonnés ; 4 800 messages sont délivrés, 240 destinataires cliquent, 36 achètent et 24 se désabonnent. Calculer le taux de clics (sur les messages délivrés), le taux de conversion des cliqueurs et le taux de désabonnement (sur les messages délivrés).",
        methodSteps: [
          "Taux de clics = 240 ÷ 4 800 × 100 = 5 %.",
          "Taux de conversion des cliqueurs = 36 ÷ 240 × 100 = 15 %.",
          "Taux de désabonnement = 24 ÷ 4 800 × 100 = 0,5 %.",
        ],
        conclusion:
          "La newsletter intéresse (5 % de clics) et convertit bien ses cliqueurs ; on préfère ces indicateurs au taux d’ouverture, faussé par les protections de la vie privée.",
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Newsletter, promo, bienvenue…',
          stepTitle: 'Définir l’email marketing et ses types',
          paragraphText:
            "L’email marketing utilise le courrier électronique pour informer, promouvoir, vendre, accompagner et fidéliser.\n" +
            "• **Newsletter** : envoyée à intervalles réguliers (actualités, conseils).\n" +
            "• **E-mail promotionnel** : offre, lancement, réduction.\n" +
            "• **E-mail de bienvenue** : accueille un nouvel abonné ou client.\n" +
            "• **E-mail de relance** : panier abandonné, prospect intéressé.\n" +
            "• **E-mail de fidélisation** : conseils, avantages, recommandations.\n" +
            "Les messages transactionnels (confirmation de commande) se distinguent des messages promotionnels.",
          visualSchema: FIG.emails,
          exercise: qcm(
            `${C}_p4_q1`,
            "Un client a mis deux pagnes dans son panier sur un site, puis a quitté le site sans payer. Le lendemain, il reçoit un message qui lui rappelle son panier. De quel type d’e-mail s’agit-il ?",
            ["D’une newsletter", "D’un e-mail de relance", "D’un e-mail de bienvenue", "D’une confirmation de commande"],
            1,
            "Rappeler une action inachevée comme un panier abandonné, c’est le rôle de l’e-mail de relance.",
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'piege',
          stepBadge: 'Liste de contacts',
          stepTheme: 'Des contacts légitimes',
          stepTitle: 'Constituer une liste de contacts légitime',
          paragraphText:
            "La qualité de la liste décide du succès.\n" +
            "• **Méthodes recommandées** : formulaire sur le site, inscription volontaire à la newsletter, formulaire lors d’un événement, demande d’informations, relation commerciale existante quand la loi le permet.\n" +
            "• **À éviter** : acheter ou récupérer des listes sans base légitime (plaintes, mauvaise délivrabilité, réputation abîmée, non-respect des données personnelles).\n" +
            "• **Toujours** : permettre de gérer ses préférences et de se désabonner.",
          visualSchema: FIG.liste,
          exercise: vraiFaux(
            `${C}_p4_q2`,
            "Vrai ou faux : acheter un fichier de 50 000 adresses e-mail à un inconnu est un bon moyen de lancer rapidement une campagne efficace.",
            false,
            "Une liste achetée sans base légitime entraîne plaintes, mauvaise délivrabilité, atteinte à la réputation et non-respect des règles de protection des données.",
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'methode',
          stepBadge: 'Bonnes pratiques',
          stepTheme: 'Segmenter, personnaliser, objet clair',
          stepTitle: 'Appliquer les bonnes pratiques',
          paragraphText:
            "Huit bonnes pratiques font un bon e-mail.\n" +
            "• **Segmenter** : répartir les contacts en groupes (type de client, achats, intérêts, localisation, date d’inscription, étape du parcours).\n" +
            "• **Personnaliser** sans excès ni impression de surveillance.\n" +
            "• **Objet clair et honnête**, jamais trompeur.\n" +
            "• **Contenu utile** : l’essentiel au début, paragraphes courts, liens vérifiés.\n" +
            "• **Une action principale** (CTA), **lecture sur mobile**, **fréquence adaptée**, **respect de la réglementation**.",
          visualSchema: FIG.segments,
          exercise: trou(
            `${C}_p4_q3`,
            "Répartir ses contacts en groupes selon leurs achats ou leurs intérêts pour envoyer des messages plus pertinents s’appelle la ___.",
            ['segmentation', 'délivrabilité', 'indexation', 'saturation'],
            0,
            "La segmentation répartit la base en groupes homogènes pour envoyer à chacun un message pertinent, au lieu d’un message identique à tous.",
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'methode',
          stepBadge: 'Automatisation',
          stepTheme: 'Les workflows',
          stepTitle: 'Automatiser des scénarios d’e-mails',
          paragraphText:
            "L’automatisation envoie des messages selon des conditions ou des événements (workflows).\n" +
            "• **Exemples** : e-mail de bienvenue, séquence de maturation des prospects, relance de panier abandonné, suivi après achat, réactivation des inactifs.\n" +
            "• **Six étapes** : définir l’objectif, identifier les destinataires, définir le déclencheur, créer les messages, tester le scénario, mesurer et améliorer.\n" +
            "• **Limite** : l’automatisation fait gagner du temps mais ne remplace pas une stratégie pertinente.",
          visualSchema: FIG.scenario,
          exercise: qcm(
            `${C}_p4_q4`,
            "Dans un scénario automatisé, « l’inscription d’une personne à la newsletter » qui fait partir l’e-mail de bienvenue joue le rôle de :",
            ['L’objectif', 'Le déclencheur', 'La segmentation', 'L’indicateur'],
            1,
            "L’événement qui fait démarrer le scénario (inscription, demande de brochure, achat) est le déclencheur.",
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'methode',
          stepBadge: 'Indicateurs',
          stepTheme: 'Délivrabilité, clics, désabonnements',
          stepTitle: 'Lire les indicateurs de l’email marketing',
          paragraphText:
            "Sept indicateurs suivent une campagne.\n" +
            "• **Délivrabilité** : messages acceptés par les serveurs (pas forcément en boîte principale).\n" +
            "• **Taux d’ouverture** : à interpréter avec prudence, faussé par les protections de la vie privée.\n" +
            "• **Taux de clics** et **taux de conversion**.\n" +
            "• **Taux de désabonnement** et **taux de plaintes pour spam** (qui nuit à la réputation de l’expéditeur).\n" +
            "• **Revenu attribué aux e-mails**.\n" +
            "Un taux se calcule en divisant l’effectif concerné par la base choisie (souvent les messages délivrés), puis en multipliant par 100.",
          visualSchema: FIG.emailMesure,
          exercise: qcm(
            `${C}_p4_q5`,
            "Une newsletter est délivrée à 6 000 destinataires ; 90 d’entre eux cliquent sur le lien de l’offre. Quel est le taux de clics calculé sur les messages délivrés ?",
            ['0,15 %', '1,5 %', '15 %', '9 %'],
            1,
            "Taux de clics = 90 ÷ 6 000 × 100 = 1,5 %.",
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'propriete',
          stepBadge: 'Comparaison',
          stepTheme: 'SEO, SEA, email',
          stepTitle: 'Comparer et combiner les trois leviers',
          paragraphText:
            "Les trois outils interviennent à des étapes différentes du parcours client.\n" +
            "• **SEO** : visibilité naturelle, internautes qui cherchent, résultats progressifs, effets durables.\n" +
            "• **SEA** : visibilité achetée, audiences ciblées, résultats rapides, effets liés à la poursuite des dépenses.\n" +
            "• **Email** : relation directe avec des contacts inscrits, personnalisation et fidélisation.\n" +
            "• **Combinaison** : le SEO attire durablement, le SEA accélère, l’email accompagne et fidélise.",
          visualSchema: FIG.leviers,
          exercise: trou(
            `${C}_p4_q6`,
            "Dans un parcours digital combiné, le SEO attire durablement, le SEA accélère la visibilité et l’email marketing accompagne et ___.",
            ['fidélise', 'indexe', 'enchérit', 'explore'],
            0,
            "L’email marketing entretient la relation avec les contacts qui ont donné leurs coordonnées : il accompagne et fidélise.",
          ),
        },
        relierStep(
          7,
          'SEO, SEA et email',
          "Chaque levier a sa fonction et ses indicateurs.\nAvant de continuer, vérifie que tu sais relier chaque élément au bon levier, de tête.",
          relier(
            `${C}_p4_relier`,
            "SEO, SEA ou email marketing : relie chaque description au bon levier.",
            [
              ['SEO', 'Visibilité naturelle, effets durables'],
              ['SEA', 'Visibilité achetée, résultats rapides'],
              ['Email marketing', 'Relation directe avec des contacts inscrits'],
              ['Taux de désabonnement', 'Indicateur propre à l’email'],
            ],
            "Le SEO obtient une visibilité naturelle et durable, le SEA achète une visibilité rapide, l’email entretient une relation directe ; le taux de désabonnement est un indicateur de l’email marketing.",
          ),
        ),
      ],
    }),
  ],
};
