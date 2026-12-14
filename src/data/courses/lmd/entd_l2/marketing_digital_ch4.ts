import type { CurriculumChapter } from '../../../../lib/curriculum/types';
import { makePoint, qcm, relier, relierStep, trou, vraiFaux } from './_helpers';
import { chaines, entonnoir, etoile, frise, matrice, processus, pyramide } from './_figures';

const C = 'lmd_entd_l2_marketing_digital_ch4';

// Schémas dessinés par le code : contenu de la carte, jamais les données de la question.
const FIG = {
  parcours: pyramide('Les réseaux sociaux à chaque étape du parcours client', 'De la découverte de la marque jusqu’à la recommandation par des clients satisfaits.', {
    style: 'stack',
    layers: [
      { badge: '1', title: 'Notoriété', subtitle: 'faire connaître une marque ou un produit', color: 'blue' },
      { badge: '2', title: 'Considération', subtitle: 'informer, démontrer la valeur, rassurer', color: 'violet' },
      { badge: '3', title: 'Conversion', subtitle: 'devis, inscriptions, ventes', color: 'orange' },
      { badge: '4', title: 'Fidélisation', subtitle: 'maintenir la relation, achats répétés', color: 'green' },
      { badge: '5', title: 'Recommandation', subtitle: 'des clients satisfaits devenus ambassadeurs', color: 'slate' },
    ],
  }),
  plateformes: matrice('Le positionnement de quatre réseaux', 'Chaque réseau a son public et ses formats.', {
    topLeft: { title: 'Facebook', items: ['communauté, proximité', 'pages, groupes, événements'], color: 'blue' },
    topRight: { title: 'Instagram', items: ['image de marque, inspiration', 'Reels, Stories, carrousels'], color: 'violet' },
    bottomLeft: { title: 'TikTok', items: ['vidéo courte, créativité', 'accroche immédiate, format vertical'], color: 'orange' },
    bottomRight: { title: 'LinkedIn', items: ['expertise, relations professionnelles', 'développement commercial B2B'], color: 'slate' },
  }),
  choixReseaux: etoile(
    'Cinq critères pour choisir ses réseaux',
    'Mieux vaut un seul réseau bien tenu que cinq réseaux mal tenus.',
    'Choisir\nses réseaux',
    [
      { label: 'La cible', color: 'blue' },
      { label: 'Les objectifs', color: 'violet' },
      { label: 'Le type\nde contenu', color: 'orange' },
      { label: 'Le budget', color: 'green' },
      { label: 'Les ressources\ndisponibles', color: 'slate' },
    ],
  ),
  influenceurs: frise('Quatre catégories d’influenceurs', 'De la plus petite communauté à la plus grande portée ; les seuils d’abonnés varient selon les marchés et les secteurs.', [
    { date: 'Nano', label: 'petites\ncommunautés :\nproximité,\nauthenticité', color: 'green' },
    { date: 'Micro', label: 'audiences\nciblées :\nexpertise sur\nun thème', color: 'blue' },
    { date: 'Macro', label: 'grande portée :\nnotoriété', color: 'violet' },
    { date: 'Célébrités', label: 'visibilité élevée,\ncoûts et\nexigences élevés', color: 'orange' },
  ]),
  engagement: entonnoir(
    'Évaluer une collaboration',
    'Le nombre d’abonnés ne suffit pas : on suit la portée, l’engagement réel, puis les résultats et le coût par acquisition.',
    [{ label: 'Portée' }, { label: 'Interactions' }, { label: 'Clics' }, { label: 'Leads' }, { label: 'Conversions' }],
    [{ apres: 0, text: 'taux d’engagement\n= interactions\n÷ portée × 100' }],
  ),
  publication: etoile(
    'Les cinq questions d’une publication performante',
    'On alterne ensuite contenus éducatifs, démonstrations, preuves sociales et offres, puis on ajuste selon les résultats.',
    'Une\npublication',
    [
      { label: 'À qui ?', color: 'blue' },
      { label: 'Quel problème\nrésout-elle ?', color: 'violet' },
      { label: 'Quel format ?', color: 'orange' },
      { label: 'Quelle action\nattendue ?', color: 'green' },
      { label: 'Comment\nmesurer ?', color: 'slate' },
    ],
    'violet',
  ),
  applicationsIa: matrice('Les quatre applications de l’IA en marketing', 'L’IA aide à travailler plus vite, à comprendre les clients et à adapter les communications.', {
    topLeft: { title: 'Création de contenu', items: ['idées, calendriers, e-mails', 'variantes d’annonces'], color: 'violet' },
    topRight: { title: 'Analyse des données', items: ['interactions, tendances', 'prévision des besoins'], color: 'blue' },
    bottomLeft: { title: 'Recommandation', items: ['produits, contenus, offres', 'selon les préférences observées'], color: 'orange' },
    bottomRight: { title: 'Assistance client', items: ['questions fréquentes', 'orientation, qualification'], color: 'green' },
  }),
  niveaux: frise('Quatre niveaux de personnalisation', 'Du plus simple au plus poussé ; le niveau prédictif exige des données pertinentes et fiables.', [
    { date: 'Simple', label: 'le prénom du\ndestinataire', color: 'slate' },
    { date: 'Segment', label: 'une offre\npar groupe\nde clients', color: 'blue' },
    { date: 'Comportement', label: 'selon les\ninteractions\nprécédentes', color: 'violet' },
    { date: 'Prédictive', label: 'estimer les\nbesoins futurs', color: 'orange' },
  ]),
  sansIa: chaines(
    'Personnaliser par segment, sans IA',
    'Exemple de l’organisme de formation : contenu, argumentaire et appel à l’action changent pour chaque segment.',
    ['Segment', 'Message adapté'],
    [
      ['Jeunes diplômés', 'formations pratiques et certifications'],
      ['Responsables commerciaux', 'négociation et prospection'],
      ['Dirigeants', 'programme d’équipe'],
    ],
    ['slate', 'blue'],
  ),
  campagneIa: processus('Créer une campagne avec l’IA', 'L’outil propose ; l’humain vérifie les informations, les prix et les promesses avant toute diffusion.', {
    direction: 'vertical',
    steps: [
      { label: '1. Objectif chiffré', kind: 'start', color: 'blue' },
      { label: '2. Cible', sublabel: 'fonction, secteur, besoins, freins', kind: 'process', color: 'blue' },
      { label: '3. Contexte précis donné à l’outil', sublabel: 'entreprise, offre, positionnement, ton', kind: 'process', color: 'violet' },
      { label: '4. Plusieurs propositions', sublabel: 'messages, titres, formats par canal', kind: 'process', color: 'violet' },
      { label: '5. Vérifier et adapter', sublabel: 'informations, prix, promesses, ton, conformité', kind: 'process', color: 'orange' },
      { label: '6. Mesurer', sublabel: 'clics, prospects qualifiés, conversions', kind: 'end', color: 'green' },
    ],
  }),
  consigne: chaines(
    'Ce qu’on donne à l’IA décide de ce qu’elle produit',
    'Une demande précise donne des propositions plus justes, qu’il faut quand même vérifier.',
    ['Demande', 'Résultat'],
    [
      ['Vague : « écris une publicité\npour mon restaurant »', 'texte banal'],
      ['Précise : plats phares, prix réels,\nclientèle, ton, action attendue', 'propositions plus justes,\nà vérifier'],
    ],
    ['slate', 'green'],
  ),
  automation: chaines(
    'Un événement, une action automatique',
    'Non pas plus de messages, mais le bon message, au bon moment, à la bonne personne.',
    ['Événement', 'Action automatique'],
    [
      ['Téléchargement d’un guide', 'e-mail envoyé'],
      ['Demande de devis', 'transmise au bon commercial'],
      ['Événement à venir', 'rappel envoyé'],
      ['Achat', 'enquête de satisfaction'],
    ],
    ['orange', 'blue'],
  ),
  crm: etoile(
    'Ce que contient une fiche CRM',
    'Le CRM centralise les informations sur les prospects et les clients.',
    'Fiche\nCRM',
    [
      { label: 'Coordonnées', color: 'blue' },
      { label: 'Origine\ndu prospect', color: 'orange' },
      { label: 'Intérêts', color: 'violet' },
      { label: 'Historique\ndes échanges', color: 'green' },
      { label: 'Statut\ncommercial', color: 'slate' },
      { label: 'Montant\npotentiel', color: 'orange' },
      { label: 'Prochaines\nactions', color: 'blue' },
    ],
    'blue',
  ),
  crmVsAuto: matrice('CRM ou marketing automation ?', 'Deux outils complémentaires ; un CRM peut intégrer de l’automatisation, et inversement.', {
    topLeft: { title: 'CRM — fonction', items: ['organiser la relation client', 'et le suivi commercial'], color: 'blue' },
    topRight: { title: 'Automation — fonction', items: ['automatiser les communications', 'et actions marketing'], color: 'violet' },
    bottomLeft: { title: 'CRM — utilisateurs', items: ['commerciaux, service client, direction', 'ex. : suivre une négociation'], color: 'blue' },
    bottomRight: { title: 'Automation — utilisateurs', items: ['marketing et acquisition', 'ex. : séquence d’e-mails'], color: 'violet' },
  }),
  scenario: processus('Scénario d’un organisme de formation', 'Le logiciel enchaîne les étapes ; le conseiller n’intervient que pour les demandes qualifiées.', {
    direction: 'vertical',
    steps: [
      { label: '1. Acquisition', sublabel: 'formulaire pour obtenir le programme', kind: 'start', color: 'blue' },
      { label: '2. Enregistrement dans le CRM', sublabel: 'coordonnées, source, formation demandée', kind: 'process', color: 'blue' },
      { label: '3. Réponse automatique', sublabel: 'programme et informations pratiques', kind: 'process', color: 'violet' },
      { label: '4. Qualification', sublabel: 'besoin et disponibilité', kind: 'process', color: 'violet' },
      { label: '5. Suivi commercial', sublabel: 'tâche de rappel pour un conseiller', kind: 'process', color: 'orange' },
      { label: '6. Mesure et amélioration', kind: 'end', color: 'green' },
    ],
  }),
  kpi: entonnoir(
    'Les taux clés du dispositif',
    'Coût par lead = dépenses de campagne ÷ leads obtenus ; on suit aussi le délai de traitement des demandes.',
    [{ label: 'Prospects obtenus' }, { label: 'Prospects qualifiés' }, { label: 'Prospects suivis' }, { label: 'Clients' }],
    [
      { apres: 0, text: 'taux de qualification\n= qualifiés ÷ obtenus\n× 100' },
      { apres: 2, text: 'transformation\n= clients ÷ suivis\n× 100' },
    ],
  ),
  miseEnOeuvre: pyramide('Mettre en œuvre proprement', 'On définit le parcours client avant de paramétrer le logiciel.', {
    style: 'stack',
    layers: [
      { badge: '1', title: 'Données nettoyées', subtitle: 'et mises à jour régulièrement', color: 'blue' },
      { badge: '2', title: 'Parcours client défini', subtitle: 'avant le paramétrage', color: 'violet' },
      { badge: '3', title: 'Scénarios simples', subtitle: 'au démarrage', color: 'orange' },
      { badge: '4', title: 'Consentement respecté', subtitle: 'désabonnements et préférences', color: 'green' },
      { badge: '5', title: 'Accès limité', subtitle: 'aux personnes autorisées', color: 'slate' },
      { badge: '6', title: 'Tests et vérifications', subtitle: 'avant le lancement, puis régulièrement', color: 'blue' },
    ],
  }),
};

// ==========================================================================
// CHAPITRE 4 : TENDANCES EN MARKETING DIGITAL
// ==========================================================================
export const MARKETING_DIGITAL_CH4: CurriculumChapter = {
  id: C,
  subjectId: 'lmd_marketing_digital',
  gradeLevel: 'lmd_entd_l2',
  order: 4,
  title: 'Chapitre 4 — Tendances en marketing digital',
  summary:
    "L’influence des réseaux sociaux et le marketing d’influence, l’intelligence artificielle et la personnalisation, puis le marketing automation et le CRM.",
  contentVersion: 2,
  source: 'ENTD L2 — Marketing digital, chapitre 4',
  points: [
    // ------------------------------------------------------------------------
    // P1 — Réseaux sociaux et influence
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C}_p1`,
      order: 1,
      title: 'L’influence des réseaux sociaux et le marketing d’influence',
      summary:
        "Situer les réseaux sociaux dans le parcours client, connaître les spécificités de Facebook, Instagram, TikTok et LinkedIn, comprendre le marketing d’influence et bâtir une stratégie de contenu.",
      conceptExplanation:
        "Les réseaux sociaux sont des canaux stratégiques pour attirer l’attention, créer une relation, développer une communauté et contribuer aux ventes. Ils interviennent à toutes les étapes du parcours client : notoriété (faire connaître), considération (informer, démontrer la valeur, rassurer), conversion (devis, inscriptions, ventes), fidélisation (maintenir la relation, encourager le réachat), recommandation (transformer les clients satisfaits en ambassadeurs).\n\n" +
        "Chaque plateforme a sa spécificité. Facebook : communauté, proximité et diffusion de contenus ; objectifs de visibilité, d’animation de communauté, de trafic et de prospects ; témoignages, vidéos, annonces, événements ; pages, groupes, publicités, Messenger. Instagram : image de marque, inspiration, mise en valeur des produits ; Reels, Stories, carrousels, tutoriels, coulisses. TikTok : vidéo courte, créativité, découverte ; accroche immédiate, message simple, format vertical, appel à l’action clair. LinkedIn : expertise, relations professionnelles, développement commercial B2B ; analyses, études de cas, articles d’expertise. Il ne faut pas être présent partout par principe : le choix dépend de la cible, des objectifs, du type de contenu, du budget et des ressources.\n\n" +
        "Le marketing d’influence consiste à collaborer avec des créateurs de contenu disposant d’une audience pour faire connaître une marque, valoriser une offre ou influencer une décision d’achat. Catégories : nano-influenceurs (petites communautés, proximité et authenticité), micro-influenceurs (audiences ciblées, expertise sur un thème), macro-influenceurs (grande portée, notoriété), célébrités et très grands créateurs (visibilité élevée, coûts et exigences plus importants). Les seuils d’abonnés varient selon les marchés, et le nombre d’abonnés ne suffit pas pour choisir. Critères de sélection : adéquation entre l’audience et la cible, qualité et cohérence des contenus, engagement réel de la communauté, crédibilité, coût total et résultats attendus, transparence des partenariats commerciaux. Indicateurs : portée, taux d’engagement (interactions rapportées à une base clairement définie), clics, leads, conversions, coût par acquisition.\n\n" +
        "Une stratégie de contenu efficace répond à cinq questions pour chaque publication : à qui s’adresse-t-elle ? quel problème résout-elle ? quel format convient ? quelle action attend-on ? comment mesure-t-on le résultat ? Pour démarrer, on peut alterner contenus éducatifs, démonstrations de produits, preuves sociales et offres commerciales, puis ajuster selon les résultats observés.",
      formulas: [
        { name: 'Taux d’engagement (base : portée)', formula: '\\text{TE} = \\dfrac{\\text{interactions}}{\\text{portée}} \\times 100' },
      ],
      keyRule:
        "On choisit un réseau social selon la cible et l’objectif, pas par habitude ; et on choisit un influenceur sur l’adéquation de son audience et l’engagement réel, pas sur son seul nombre d’abonnés.",
      workedExample: {
        title: 'Comparer deux influenceurs',
        statement:
          "Une marque de crèmes pour peaux sensibles hésite entre deux créateurs. A a 400 000 abonnés ; sa dernière publication a atteint 100 000 personnes et reçu 1 000 interactions. B a 25 000 abonnés, parle surtout de soins de la peau ; sa dernière publication a atteint 20 000 personnes et reçu 1 600 interactions. Calculer le taux d’engagement de chacun (base : portée) et conseiller la marque.",
        methodSteps: [
          "A : 1 000 ÷ 100 000 × 100 = 1 %.",
          "B : 1 600 ÷ 20 000 × 100 = 8 %.",
          "B est un micro-influenceur spécialisé dans les soins : son audience correspond mieux à la cible et s’engage beaucoup plus.",
        ],
        conclusion:
          "Le nombre d’abonnés ne suffit pas : B, plus petit mais plus engagé et mieux ciblé, est le meilleur choix, à confirmer par les clics et les ventes obtenus.",
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'propriete',
          stepBadge: 'Parcours client',
          stepTheme: 'Cinq étapes',
          stepTitle: 'Situer les réseaux sociaux dans le parcours client',
          paragraphText:
            "Les réseaux sociaux interviennent à toutes les étapes du parcours client.\n" +
            "• **Notoriété** : faire connaître une marque ou un produit.\n" +
            "• **Considération** : informer, démontrer la valeur, rassurer.\n" +
            "• **Conversion** : générer devis, inscriptions ou ventes.\n" +
            "• **Fidélisation** : maintenir la relation, encourager les achats répétés.\n" +
            "• **Recommandation** : transformer les clients satisfaits en ambassadeurs.",
          visualSchema: FIG.parcours,
          exercise: qcm(
            `${C}_p1_q1`,
            "Une marque de cosmétiques partage sur son compte les avis détaillés de clientes qui ont testé un sérum, pour rassurer celles qui hésitent. À quelle étape du parcours client cette action correspond-elle ?",
            ['La notoriété', 'La considération', 'La fidélisation', 'La recommandation'],
            1,
            "Informer et rassurer une personne qui hésite, en démontrant la valeur du produit, relève de la considération.",
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'propriete',
          stepBadge: 'Plateformes',
          stepTheme: 'Facebook, Instagram, TikTok, LinkedIn',
          stepTitle: 'Connaître la spécificité de chaque plateforme',
          paragraphText:
            "Chaque réseau a son positionnement.\n" +
            "• **Facebook** : communauté, proximité, diffusion de contenus (pages, groupes, événements, Messenger).\n" +
            "• **Instagram** : image de marque, inspiration, mise en valeur des produits (Reels, Stories, carrousels).\n" +
            "• **TikTok** : vidéo courte, créativité, découverte ; accroche immédiate, format vertical.\n" +
            "• **LinkedIn** : expertise, relations professionnelles, développement commercial B2B.",
          visualSchema: FIG.plateformes,
          exercise: qcm(
            `${C}_p1_q2`,
            "Un cabinet de conseil veut attirer des directeurs financiers d’entreprises en publiant des études de cas chiffrées. Quel réseau correspond le mieux à cet objectif ?",
            ['TikTok', 'Instagram', 'LinkedIn', 'Aucun réseau social'],
            2,
            "LinkedIn est positionné sur l’expertise et le développement commercial B2B : c’est le réseau des décideurs professionnels.",
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Être partout ?',
          stepTitle: 'Ne pas vouloir être présent partout',
          paragraphText:
            "Ouvrir un compte sur chaque réseau disperse les efforts.\n" +
            "• **Règle** : il ne faut pas être présent partout par principe.\n" +
            "• **Critères de choix** : la cible, les objectifs, le type de contenu, le budget et les ressources disponibles.\n" +
            "• **Exemple** : une entreprise B2B qui n’a qu’une personne pour la communication fera mieux sur un seul réseau bien choisi que sur cinq réseaux mal tenus.",
          visualSchema: FIG.choixReseaux,
          exercise: vraiFaux(
            `${C}_p1_q3`,
            "Vrai ou faux : pour réussir, une entreprise doit obligatoirement être active sur tous les réseaux sociaux existants.",
            false,
            "Le cours le dit : il ne faut pas être présent partout par principe ; le choix dépend de la cible, des objectifs, du contenu, du budget et des ressources.",
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'definition',
          stepBadge: 'Influence',
          stepTheme: 'Nano, micro, macro, célébrités',
          stepTitle: 'Comprendre le marketing d’influence',
          paragraphText:
            "Le marketing d’influence fait collaborer une marque avec des créateurs de contenu qui ont une audience.\n" +
            "• **Nano-influenceurs** : petites communautés, proximité et authenticité.\n" +
            "• **Micro-influenceurs** : audiences ciblées, expertise sur un thème.\n" +
            "• **Macro-influenceurs** : grande portée, potentiel de notoriété.\n" +
            "• **Célébrités et très grands créateurs** : visibilité élevée, mais coûts et exigences plus importants.\n" +
            "Les seuils d’abonnés varient selon les marchés et les secteurs.",
          visualSchema: FIG.influenceurs,
          exercise: trou(
            `${C}_p1_q4`,
            "Un créateur suivi par une audience ciblée, reconnu pour son expertise sur un thème précis, est un ___-influenceur.",
            ['micro', 'macro', 'méga', 'hyper'],
            0,
            "Les micro-influenceurs se caractérisent par une audience ciblée et une expertise thématique ; les macro-influenceurs, par une grande portée.",
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'methode',
          stepBadge: 'Sélection',
          stepTheme: 'Critères et indicateurs',
          stepTitle: 'Choisir et évaluer un influenceur',
          paragraphText:
            "Le nombre d’abonnés ne suffit pas pour choisir.\n" +
            "• **Critères** : adéquation de l’audience avec la cible, qualité et cohérence des contenus, engagement réel, crédibilité, coût total et résultats attendus, transparence des partenariats.\n" +
            "• **Indicateurs** : portée, taux d’engagement, clics, leads, conversions, coût par acquisition.\n" +
            "• **Taux d’engagement** : interactions rapportées à une base clairement définie (par exemple la portée), multipliées par 100.",
          visualSchema: FIG.engagement,
          formula: {
            name: 'Taux d’engagement (base : portée)',
            formula: '\\text{TE} = \\dfrac{\\text{interactions}}{\\text{portée}} \\times 100',
          },
          exercise: qcm(
            `${C}_p1_q5`,
            "La publication sponsorisée d’une créatrice culinaire a atteint 30 000 personnes et a reçu 1 800 interactions. Quel est son taux d’engagement calculé sur la portée ?",
            ['0,6 %', '6 %', '16,7 %', '60 %'],
            1,
            "Taux d’engagement = 1 800 ÷ 30 000 × 100 = 6 %.",
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'methode',
          stepBadge: 'Contenu',
          stepTheme: 'Cinq questions',
          stepTitle: 'Bâtir une stratégie de contenu',
          paragraphText:
            "Une publication performante répond à cinq questions.\n" +
            "• **À qui** s’adresse-t-elle ?\n" +
            "• **Quel problème** résout-elle ?\n" +
            "• **Quel format** convient au message ?\n" +
            "• **Quelle action** attend-on du public ?\n" +
            "• **Comment mesure-t-on** le résultat ?\n" +
            "Pour démarrer, on alterne contenus éducatifs, démonstrations de produits, preuves sociales et offres commerciales, puis on ajuste selon les résultats observés.",
          visualSchema: FIG.publication,
          exercise: trou(
            `${C}_p1_q6`,
            "Une répartition éditoriale de départ doit être ajustée aux ___ observés, et non appliquée comme une règle universelle.",
            ['résultats', 'horaires', 'concurrents', 'abonnés'],
            0,
            "Le cours précise que la répartition (éducatif, démonstration, preuve sociale, offre) s’ajuste selon les résultats observés.",
          ),
        },
        relierStep(
          7,
          'les réseaux sociaux',
          "Chaque réseau a son positionnement.\nAvant de continuer, vérifie que tu sais relier chaque réseau à ce qui le caractérise, de tête.",
          relier(
            `${C}_p1_relier`,
            "Réseaux sociaux : relie chaque plateforme à son positionnement.",
            [
              ['Facebook', 'Communauté et proximité'],
              ['Instagram', 'Image de marque et inspiration'],
              ['TikTok', 'Vidéo courte et découverte'],
              ['LinkedIn', 'Expertise et relations B2B'],
            ],
            "Facebook mise sur la communauté, Instagram sur l’image de marque, TikTok sur la vidéo courte et la découverte, LinkedIn sur l’expertise professionnelle et le B2B.",
          ),
        ),
      ],
    }),

    // ------------------------------------------------------------------------
    // P2 — IA et personnalisation
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C}_p2`,
      order: 2,
      title: 'L’intelligence artificielle et la personnalisation',
      summary:
        "Connaître les applications de l’IA en marketing digital, les quatre niveaux de personnalisation et la démarche en six étapes pour créer une campagne avec l’IA.",
      conceptExplanation:
        "L’intelligence artificielle (IA) regroupe des technologies capables d’analyser des données, reconnaître des tendances, produire du contenu, classer des informations ou générer des recommandations. En marketing digital, elle aide à travailler plus vite, à mieux comprendre les besoins des clients et à adapter les communications. Quatre applications principales : la création de contenu (idées de publications, calendriers éditoriaux, e-mails, variantes d’annonces, adaptation à plusieurs plateformes, avec des outils comme ChatGPT, Canva ou des assistants rédactionnels) ; l’analyse des données (contenus qui génèrent des interactions, comparaison des campagnes, tendances, prévision des besoins) ; la recommandation et la personnalisation (produits, contenus ou offres selon les préférences et interactions observées) ; l’assistance client (questions fréquentes, orientation des visiteurs, qualification des demandes, aide aux équipes commerciales).\n\n" +
        "La personnalisation adapte un message, une offre ou une expérience aux caractéristiques et besoins d’un client ou d’un segment. Quatre niveaux : simple (utiliser le prénom dans un e-mail) ; par segment (offres différentes pour nouveaux clients et clients fidèles) ; comportementale (messages adaptés aux interactions précédentes) ; prédictive (estimer les besoins futurs à partir de données pertinentes et fiables). Exemple : un organisme de formation distingue les jeunes diplômés (besoin : développer leurs compétences ; message : formations pratiques et certifications), les responsables commerciaux (améliorer les ventes ; formation en négociation et prospection) et les dirigeants (accroître la performance ; programme pour les équipes). La personnalisation n’exige pas toujours une IA : une segmentation bien conçue et des données fiables améliorent déjà la pertinence.\n\n" +
        "Créer une campagne avec l’IA en six étapes : 1) définir l’objectif (par exemple obtenir 30 demandes de renseignements en un mois) ; 2) décrire la cible (fonction, secteur, besoins, freins, niveau de connaissance de l’offre) ; 3) fournir un contexte précis à l’outil (entreprise, offre, positionnement, ton) ; 4) générer plusieurs propositions (messages, titres, formats par canal) ; 5) vérifier et adapter (informations, prix, promesses, ton, conformité) ; 6) mesurer les résultats (clics, prospects qualifiés, conversions).",
      keyRule:
        "L’IA propose, l’humain vérifie : on lui donne un objectif, une cible et un contexte précis, puis on contrôle prix, promesses et conformité avant toute diffusion.",
      workedExample: {
        title: 'Préparer une campagne avec un assistant IA',
        statement:
          "Une agence de voyages veut 40 réservations de séjours au bord de la mer pour les vacances de Pâques, auprès de familles avec enfants. Comment utiliser un assistant IA selon les six étapes ?",
        methodSteps: [
          "1. Objectif : 40 réservations avant la date choisie.",
          "2. Cible : parents de 30 à 45 ans, budget moyen, frein principal : la sécurité des enfants et le prix.",
          "3. Contexte donné à l’IA : nom de l’agence, séjours proposés, prix réels, ton chaleureux et rassurant.",
          "4. Propositions : trois accroches, deux e-mails, un texte pour une vidéo courte.",
          "5. Vérification : corriger un prix inventé par l’outil et une promesse de « plage privée » qui n’existe pas.",
          "6. Mesure : clics, demandes de devis, réservations obtenues par canal.",
        ],
        conclusion:
          "L’IA accélère la production, mais l’étape de vérification évite de diffuser de fausses informations aux clients.",
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'IA',
          stepTheme: 'Ce que fait l’IA',
          stepTitle: 'Comprendre l’IA appliquée au marketing',
          paragraphText:
            "L’intelligence artificielle regroupe des technologies capables d’analyser des données, reconnaître des tendances, produire du contenu, classer des informations ou générer des recommandations.\n" +
            "• **En marketing digital** : travailler plus vite, mieux comprendre les besoins des clients, adapter les communications.\n" +
            "• **Exemples d’outils** : assistants conversationnels, outils de création visuelle, assistants rédactionnels.",
          exercise: vraiFaux(
            `${C}_p2_q1`,
            "Vrai ou faux : en marketing digital, l’IA peut servir à analyser les données des campagnes et à repérer des tendances.",
            true,
            "L’analyse des données (contenus qui génèrent des interactions, comparaison des campagnes, tendances) est l’une des quatre grandes applications de l’IA en marketing.",
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'propriete',
          stepBadge: 'Applications',
          stepTheme: 'Quatre usages',
          stepTitle: 'Connaître les quatre applications de l’IA',
          paragraphText:
            "L’IA sert le marketing de quatre façons.\n" +
            "• **Création de contenu** : idées de publications, calendriers éditoriaux, e-mails, variantes d’annonces, adaptation à plusieurs plateformes.\n" +
            "• **Analyse des données** : interactions, comparaison des campagnes, tendances, prévision des besoins.\n" +
            "• **Recommandation et personnalisation** : produits, contenus ou offres selon les préférences observées.\n" +
            "• **Assistance client** : questions fréquentes, orientation, qualification des demandes.",
          visualSchema: FIG.applicationsIa,
          exercise: qcm(
            `${C}_p2_q2`,
            "Le site d’une banque propose un assistant qui répond jour et nuit aux questions fréquentes sur l’ouverture de compte et oriente les visiteurs vers le bon conseiller. Quelle application de l’IA est utilisée ?",
            ["La création de contenu", "L’analyse des données", "L’assistance client", "Le référencement local"],
            2,
            "Répondre aux questions fréquentes, orienter les visiteurs et qualifier les demandes relève de l’assistance client.",
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'definition',
          stepBadge: 'Personnalisation',
          stepTheme: 'Quatre niveaux',
          stepTitle: 'Distinguer les quatre niveaux de personnalisation',
          paragraphText:
            "La personnalisation adapte un message, une offre ou une expérience à un client ou à un segment.\n" +
            "• **Simple** : utiliser le prénom du destinataire.\n" +
            "• **Par segment** : offres différentes pour nouveaux clients et clients fidèles.\n" +
            "• **Comportementale** : messages adaptés aux interactions précédentes.\n" +
            "• **Prédictive** : estimer les besoins futurs à partir de données pertinentes et fiables.",
          visualSchema: FIG.niveaux,
          exercise: qcm(
            `${C}_p2_q3`,
            "Un supermarché en ligne estime, d’après le rythme d’achat d’un client, qu’il aura bientôt besoin de lait pour bébé et lui envoie une offre avant qu’il en manque. Quel niveau de personnalisation est-ce ?",
            ['Simple', 'Par segment', 'Comportementale', 'Prédictive'],
            3,
            "Estimer un besoin futur à partir des données d’achat, c’est la personnalisation prédictive.",
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Pas toujours besoin d’IA',
          stepTitle: 'Personnaliser sans IA',
          paragraphText:
            "La personnalisation n’exige pas toujours une IA.\n" +
            "• **Une bonne segmentation** et des données fiables améliorent déjà fortement la pertinence.\n" +
            "• **Exemple** : un organisme de formation écrit trois messages — formations pratiques et certifications pour les jeunes diplômés, négociation et prospection pour les responsables commerciaux, programme d’équipe pour les dirigeants.\n" +
            "• **Idée clé** : on adapte contenu, argumentaire et appel à l’action à chaque segment.",
          visualSchema: FIG.sansIa,
          exercise: trou(
            `${C}_p2_q4`,
            "Même sans IA, une ___ bien conçue et des données fiables peuvent améliorer la pertinence des campagnes.",
            ['segmentation', 'publicité', 'enchère', 'indexation'],
            0,
            "Découper sa base en segments et écrire un message adapté à chacun suffit déjà à personnaliser, sans outil d’IA.",
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Six étapes',
          stepTitle: 'Créer une campagne avec l’IA',
          paragraphText:
            "Une démarche professionnelle suit six étapes.\n" +
            "• **1. Objectif** : par exemple 30 demandes de renseignements en un mois.\n" +
            "• **2. Cible** : fonction, secteur, besoins, freins, connaissance de l’offre.\n" +
            "• **3. Contexte précis** donné à l’outil : entreprise, offre, positionnement, ton.\n" +
            "• **4. Plusieurs propositions** : messages, titres, formats par canal.\n" +
            "• **5. Vérifier et adapter** : informations, prix, promesses, ton, conformité.\n" +
            "• **6. Mesurer** : clics, prospects qualifiés, conversions.",
          visualSchema: FIG.campagneIa,
          exercise: qcm(
            `${C}_p2_q5`,
            "Un assistant IA a rédigé une annonce qui promet « livraison gratuite partout », alors que l’entreprise ne livre gratuitement que dans une seule ville. Quelle étape de la démarche permet d’éviter cette erreur ?",
            [
              "Définir l’objectif",
              "Générer plusieurs propositions",
              "Vérifier et adapter",
              "Décrire la cible",
            ],
            2,
            "L’étape « vérifier et adapter » contrôle les informations, les prix et les promesses avant la diffusion : elle corrige ici une promesse fausse.",
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'exemple',
          stepBadge: 'Application',
          stepTheme: 'Le contexte donné à l’outil',
          stepTitle: 'Bien renseigner l’outil d’IA',
          paragraphText:
            "La qualité de ce que produit l’IA dépend de ce qu’on lui donne.\n" +
            "• **Demande vague** : « écris une publicité pour mon restaurant » donne un texte banal.\n" +
            "• **Demande précise** : nom du restaurant, plats phares, prix réels, clientèle visée (employés de bureau à midi), ton souhaité, action attendue (réserver par message).\n" +
            "• **Résultat** : des propositions plus justes, qu’il faudra quand même vérifier.",
          visualSchema: FIG.consigne,
          exercise: vraiFaux(
            `${C}_p2_q6`,
            "Vrai ou faux : plus le contexte fourni à l’outil d’IA est précis (offre, cible, positionnement, ton), plus les propositions obtenues sont pertinentes.",
            true,
            "L’étape 3 de la démarche consiste justement à fournir un contexte précis : entreprise, offre, positionnement et ton souhaité.",
          ),
        },
        relierStep(
          7,
          'les niveaux de personnalisation',
          "Chaque niveau de personnalisation va plus loin que le précédent.\nAvant de continuer, vérifie que tu sais relier chaque exemple à son niveau, de tête.",
          relier(
            `${C}_p2_relier`,
            "Personnalisation : relie chaque exemple au niveau qu’il illustre.",
            [
              ['« Bonjour Awa » en tête d’e-mail', 'Personnalisation simple'],
              ['Offre réservée aux clients fidèles', 'Personnalisation par segment'],
              ['Message après un produit consulté', 'Personnalisation comportementale'],
              ['Offre avant un besoin estimé', 'Personnalisation prédictive'],
            ],
            "Le prénom = simple ; une offre par groupe de clients = par segment ; une réaction aux interactions = comportementale ; anticiper un besoin futur = prédictive.",
          ),
        ),
      ],
    }),

    // ------------------------------------------------------------------------
    // P3 — Marketing automation et CRM
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C}_p3`,
      order: 3,
      title: 'Le marketing automation et le CRM',
      summary:
        "Définir le marketing automation et le CRM, les distinguer, concevoir un scénario d’automatisation en six étapes, calculer les indicateurs clés et appliquer les bonnes pratiques.",
      conceptExplanation:
        "Le marketing automation (automatisation marketing) utilise des logiciels pour déclencher automatiquement des actions marketing selon des règles, des événements ou le comportement d’un prospect ou d’un client. Objectifs : gagner du temps, assurer un suivi régulier, mieux qualifier les prospects, améliorer la conversion. Exemples : envoyer un e-mail après le téléchargement d’un guide, transmettre une demande de devis au bon commercial, envoyer un rappel avant un événement, relancer un prospect sans réponse selon des règles définies, envoyer une enquête de satisfaction après un achat, réactiver des clients inactifs. Automatiser ne signifie pas envoyer plus de messages, mais le bon message, au bon moment, à la bonne personne, en respectant ses préférences.\n\n" +
        "Le CRM désigne une démarche et, généralement, un système qui centralise et organise les informations sur les prospects et clients : coordonnées professionnelles, origine du prospect (site, publicité, réseau social, recommandation), produits qui l’intéressent, historique des échanges et rendez-vous, statut commercial, montant potentiel de l’opportunité, prochaines actions.\n\n" +
        "Différence : le CRM organise la relation client et le suivi commercial (utilisé par les commerciaux, le service client, la direction ; exemple : suivre une négociation ; résultat : meilleure connaissance client), le marketing automation automatise les communications et actions marketing (utilisé par le marketing et l’acquisition ; exemple : séquence d’e-mails selon les interactions ; résultat : campagnes cohérentes, moins de tâches manuelles). Les deux sont complémentaires et leurs frontières varient selon les logiciels.\n\n" +
        "Scénario type pour des formations professionnelles : 1) acquisition (le prospect remplit un formulaire pour obtenir le programme) ; 2) enregistrement dans le CRM (coordonnées, source, formation demandée) ; 3) réponse automatique (programme et informations pratiques) ; 4) qualification (besoin et disponibilité identifiés) ; 5) suivi commercial (un conseiller reçoit une tâche de rappel pour les demandes qualifiées) ; 6) mesure et amélioration (demandes, rendez-vous, inscriptions, coûts). Mieux vaut commencer simple, tester, puis enrichir.\n\n" +
        "Indicateurs : taux d’ouverture (e-mails ouverts ÷ e-mails délivrés, avec prudence), taux de clic, taux de conversion, taux de qualification (prospects qualifiés ÷ prospects obtenus), taux de transformation commerciale (clients obtenus ÷ prospects suivis), coût par lead (dépenses ÷ leads obtenus), délai de traitement (temps entre réception d’une demande et prise en charge). On privilégie aussi clics, réponses, demandes qualifiées et conversions, car les ouvertures sont faussées par certaines protections de confidentialité.\n\n" +
        "Bonnes pratiques : nettoyer et mettre à jour les données, définir le parcours client avant de paramétrer le logiciel, éviter les scénarios trop complexes au départ, respecter consentement, désabonnements et préférences, limiter l’accès aux données aux personnes autorisées, tester avant de lancer, vérifier régulièrement les messages et les automatismes.",
      formulas: [
        { name: 'Taux de qualification et taux de transformation', formula: '\\text{TQ} = \\dfrac{\\text{prospects qualifiés}}{\\text{prospects obtenus}} \\times 100 \\qquad \\text{TT} = \\dfrac{\\text{clients obtenus}}{\\text{prospects suivis}} \\times 100' },
        { name: 'Coût par lead', formula: '\\text{CPL} = \\dfrac{\\text{dépenses de campagne}}{\\text{leads obtenus}}' },
      ],
      keyRule:
        "Le CRM organise la relation et le suivi commercial ; le marketing automation envoie le bon message au bon moment ; les deux se combinent dans un scénario simple, testé, puis amélioré.",
      workedExample: {
        title: 'Calculer les indicateurs d’un dispositif automatisé',
        statement:
          "Une école de commerce dépense 200 000 FCFA dans une campagne qui lui apporte 250 leads. Le système en qualifie 100 ; les conseillers suivent ces 100 prospects et obtiennent 30 inscriptions. Calculer le coût par lead, le taux de qualification et le taux de transformation commerciale.",
        methodSteps: [
          "Coût par lead = 200 000 ÷ 250 = 800 FCFA.",
          "Taux de qualification = 100 ÷ 250 × 100 = 40 %.",
          "Taux de transformation commerciale = 30 ÷ 100 × 100 = 30 %.",
        ],
        conclusion:
          "Chaque lead coûte 800 FCFA ; 40 % sont qualifiés et 30 % des prospects suivis s’inscrivent, soit un coût de 200 000 ÷ 30 ≈ 6 667 FCFA par inscrit.",
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Automation',
          stepTheme: 'Le bon message au bon moment',
          stepTitle: 'Définir le marketing automation',
          paragraphText:
            "Le marketing automation utilise des logiciels pour déclencher automatiquement des actions selon des règles, des événements ou le comportement d’un contact.\n" +
            "• **Buts** : gagner du temps, assurer un suivi régulier, mieux qualifier, mieux convertir.\n" +
            "• **Exemples** : e-mail après téléchargement d’un guide, demande de devis transmise au bon commercial, rappel avant un événement, enquête de satisfaction après achat.\n" +
            "• **Principe** : non pas plus de messages, mais le bon message, au bon moment, à la bonne personne.",
          visualSchema: FIG.automation,
          exercise: vraiFaux(
            `${C}_p3_q1`,
            "Vrai ou faux : le marketing automation consiste surtout à envoyer le plus grand nombre possible de messages à tous les contacts.",
            false,
            "Automatiser, c’est envoyer le bon message au bon moment à la bonne personne, en respectant ses préférences ; ce n’est pas multiplier les envois.",
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'definition',
          stepBadge: 'CRM',
          stepTheme: 'La mémoire de la relation client',
          stepTitle: 'Définir le CRM',
          paragraphText:
            "Le CRM est une démarche et, en général, un système qui centralise les informations sur prospects et clients.\n" +
            "• **Coordonnées** professionnelles et **origine** du prospect (site, publicité, réseau social, recommandation).\n" +
            "• **Intérêts** : produits ou services qui l’intéressent.\n" +
            "• **Historique** des échanges et rendez-vous, **statut** commercial, **montant** potentiel.\n" +
            "• **Prochaines actions** à effectuer.",
          visualSchema: FIG.crm,
          exercise: trou(
            `${C}_p3_q2`,
            "Dans un CRM, l’information « est venu par une publicité sur un réseau social » renseigne l’___ du prospect.",
            ['origine', 'âge', 'adresse', 'salaire'],
            0,
            "Le CRM enregistre l’origine du prospect (site web, publicité, réseau social, recommandation), utile pour savoir quels canaux apportent des clients.",
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'piege',
          stepBadge: 'Différence',
          stepTheme: 'CRM ou automation ?',
          stepTitle: 'Distinguer CRM et marketing automation',
          paragraphText:
            "Les deux outils sont complémentaires mais n’ont pas la même fonction.\n" +
            "• **CRM** : organiser la relation client et le suivi commercial ; utilisé par les commerciaux, le service client, la direction ; exemple : suivre une négociation en cours.\n" +
            "• **Marketing automation** : automatiser les communications et actions marketing ; utilisé par le marketing et l’acquisition ; exemple : séquence d’e-mails selon les interactions.\n" +
            "• **Nuance** : un CRM peut intégrer de l’automatisation, et inversement ; les limites varient selon les logiciels.",
          visualSchema: FIG.crmVsAuto,
          exercise: qcm(
            `${C}_p3_q3`,
            "Une commerciale consulte la fiche d’un client pour voir l’historique de ses rendez-vous et l’état de la négociation en cours. Quel outil utilise-t-elle d’abord ?",
            ['Le marketing automation', 'Le CRM', 'Le SEO', 'Le sitemap'],
            1,
            "Suivre l’historique et une négociation en cours relève du CRM, qui organise la relation client et le suivi commercial.",
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'methode',
          stepBadge: 'Scénario',
          stepTheme: 'Six étapes',
          stepTitle: 'Concevoir un scénario d’automatisation',
          paragraphText:
            "Exemple d’un organisme qui vend des formations professionnelles.\n" +
            "• **1. Acquisition** : un prospect remplit un formulaire pour obtenir le programme.\n" +
            "• **2. Enregistrement dans le CRM** : coordonnées, source, formation demandée.\n" +
            "• **3. Réponse automatique** : programme et informations pratiques.\n" +
            "• **4. Qualification** : besoin et disponibilité identifiés.\n" +
            "• **5. Suivi commercial** : un conseiller reçoit une tâche de rappel pour les demandes qualifiées.\n" +
            "• **6. Mesure et amélioration** : demandes, rendez-vous, inscriptions, coûts.",
          visualSchema: FIG.scenario,
          exercise: qcm(
            `${C}_p3_q4`,
            "Dans ce scénario, à quelle étape un conseiller reçoit-il une tâche pour rappeler les prospects dont la demande est qualifiée ?",
            ['L’acquisition', 'La réponse automatique', 'Le suivi commercial', 'La mesure et l’amélioration'],
            2,
            "La tâche de rappel confiée au conseiller pour les demandes qualifiées correspond à l’étape 5, le suivi commercial.",
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'methode',
          stepBadge: 'KPI',
          stepTheme: 'Qualification, transformation, coût par lead',
          stepTitle: 'Calculer les indicateurs clés',
          paragraphText:
            "Les KPI (Key Performance Indicators) mesurent l’efficacité du dispositif.\n" +
            "• **Taux de qualification** = prospects qualifiés ÷ prospects obtenus × 100.\n" +
            "• **Taux de transformation commerciale** = clients obtenus ÷ prospects suivis × 100.\n" +
            "• **Coût par lead** = dépenses de campagne ÷ nombre de leads obtenus.\n" +
            "• **Délai de traitement** : temps entre la réception d’une demande et sa prise en charge.\n" +
            "Les taux d’ouverture se lisent avec prudence ; on privilégie aussi clics, réponses et conversions.",
          visualSchema: FIG.kpi,
          formula: {
            name: 'Coût par lead',
            formula: '\\text{CPL} = \\dfrac{\\text{dépenses de campagne}}{\\text{leads obtenus}}',
          },
          exercise: qcm(
            `${C}_p3_q5`,
            "Une campagne coûte 96 000 FCFA et rapporte 160 leads, dont 48 sont qualifiés. Quels sont le coût par lead et le taux de qualification ?",
            [
              "600 FCFA par lead et 30 %",
              "2 000 FCFA par lead et 30 %",
              "600 FCFA par lead et 48 %",
              "1 667 FCFA par lead et 33 %",
            ],
            0,
            "Coût par lead = 96 000 ÷ 160 = 600 FCFA ; taux de qualification = 48 ÷ 160 × 100 = 30 %.",
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'propriete',
          stepBadge: 'Bonnes pratiques',
          stepTheme: 'Simple, propre, conforme',
          stepTitle: 'Mettre en œuvre proprement',
          paragraphText:
            "Sept bonnes pratiques sécurisent le dispositif.\n" +
            "• **Données** nettoyées et mises à jour régulièrement.\n" +
            "• **Parcours client** défini avant de paramétrer le logiciel.\n" +
            "• **Scénarios simples** au démarrage.\n" +
            "• **Consentement**, désabonnements et préférences respectés.\n" +
            "• **Accès aux données** limité aux personnes autorisées.\n" +
            "• **Tests** avant le lancement, **vérifications** régulières ensuite.",
          visualSchema: FIG.miseEnOeuvre,
          exercise: trou(
            `${C}_p3_q6`,
            "Avant de paramétrer le logiciel, il faut d’abord définir les étapes du ___ client.",
            ['parcours', 'salaire', 'contrat', 'dossier'],
            0,
            "Le cours recommande de définir les étapes du parcours client avant tout paramétrage, pour que l’automatisation serve une démarche claire.",
          ),
        },
        relierStep(
          7,
          'CRM et automatisation',
          "Chaque indicateur rapporte une quantité à une autre.\nAvant de continuer, vérifie que tu sais relier chaque indicateur à son calcul, de tête.",
          relier(
            `${C}_p3_relier`,
            "Indicateurs du marketing automation : relie chaque indicateur à son calcul ou à sa définition.",
            [
              ['Taux de qualification', 'Prospects qualifiés ÷ prospects obtenus'],
              ['Taux de transformation', 'Clients obtenus ÷ prospects suivis'],
              ['Coût par lead', 'Dépenses ÷ leads obtenus'],
              ['Délai de traitement', 'Temps avant la prise en charge'],
            ],
            "La qualification rapporte les prospects qualifiés aux prospects obtenus, la transformation les clients aux prospects suivis, le coût par lead la dépense aux leads ; le délai de traitement mesure la réactivité.",
          ),
        ),
      ],
    }),
  ],
};
