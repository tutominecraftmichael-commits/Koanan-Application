import type { CurriculumChapter } from '../../../../lib/curriculum/types';
import { makePoint, qcm, relier, relierStep, trou, vraiFaux } from './_helpers';
import { barres, chaines, echanges, emboites, entonnoir, etoile, frise, matrice, processus, pyramide } from './_figures';

const C = 'lmd_entd_l2_marketing_digital_ch1';

// Schémas dessinés par le code : contenu de la carte, jamais les données de la question.
const FIG = {
  perimetre: etoile(
    'Le périmètre du marketing digital',
    'Les réseaux sociaux ne sont qu’un canal parmi d’autres : le marketing digital rassemble tous ces canaux et outils numériques.',
    'Marketing\ndigital',
    [
      { label: 'Réseaux\nsociaux', color: 'violet' },
      { label: 'Publicité\nen ligne', color: 'orange' },
      { label: 'Référencement', color: 'green' },
      { label: 'E-mail', color: 'blue' },
      { label: 'Sites Internet', color: 'slate' },
      { label: 'Analyse\ndes données', color: 'violet' },
      { label: 'Relation client\nnumérique', color: 'orange' },
    ],
  ),
  place: emboites(
    'Une composante du marketing',
    'Le marketing digital est inclus dans le marketing : mêmes finalités, mais des moyens numériques qui permettent d’interagir et de mesurer.',
    [
      { label: 'Marketing', sub: 'finalités : comprendre le marché, créer de la valeur,\nsatisfaire les clients, contribuer à la performance', color: 'slate' },
      { label: 'Marketing digital', sub: 'moyens numériques :\ninteraction directe et mesure fine', color: 'blue' },
    ],
  ),
  six: pyramide('Les six caractéristiques : I-M-C-P-A-R', 'Une initiale par caractéristique, à réciter dans l’ordre.', {
    style: 'stack',
    layers: [
      { badge: 'I', title: 'Interactivité', subtitle: 'le client réagit, questionne, laisse un avis', color: 'blue' },
      { badge: 'M', title: 'Mesurabilité', subtitle: 'visites, clics, devis et ventes sont comptés', color: 'violet' },
      { badge: 'C', title: 'Ciblage', subtitle: 'des catégories de publics choisies', color: 'orange' },
      { badge: 'P', title: 'Personnalisation', subtitle: 'contenus adaptés à chaque client', color: 'green' },
      { badge: 'A', title: 'Accessibilité', subtitle: 'au-delà de sa zone géographique', color: 'blue' },
      { badge: 'R', title: 'Rapidité', subtitle: 'diffuser, tester, ajuster vite', color: 'violet' },
    ],
  }),
  cibler: echanges(
    'Ciblage ou personnalisation ?',
    'Le ciblage choisit les destinataires ; la personnalisation adapte le contenu reçu par chacun. Les deux dépendent des données et des autorisations.',
    [
      { titre: 'Ciblage : on choisit À QUI on parle', gauche: 'Entreprise', droite: 'Une catégorie\nde public', aller: 'un même message', couleurs: ['blue', 'orange'] },
      { titre: 'Personnalisation : on adapte CE QUE chacun reçoit', gauche: 'Entreprise', droite: 'Chaque\npersonne', aller: 'contenu adapté', couleurs: ['blue', 'green'] },
    ],
  ),
  evolution: frise('L’évolution du marketing digital', 'Des dates indicatives : chaque pays et chaque secteur avance à son rythme.', [
    { date: '1990', label: 'Internet\ncommercial :\npremiers sites', color: 'slate' },
    { date: '2000', label: 'Web\nparticipatif :\nmoteurs, blogs,\ne-commerce', color: 'blue' },
    { date: '2010', label: 'Mobile et\nréseaux sociaux :\npublicité ciblée', color: 'violet' },
    { date: '2020', label: 'IA et\nautomatisation', color: 'orange' },
  ]),
  descendante: echanges(
    'De la communication descendante au dialogue',
    'Hier, l’entreprise parlait et le public écoutait ; aujourd’hui, le public répond.',
    [
      { titre: 'Années 1990 : communication descendante', gauche: 'Entreprise', droite: 'Public', aller: 'page fixe', couleurs: ['slate', 'slate'] },
      { titre: 'Aujourd’hui : communication bidirectionnelle', gauche: 'Entreprise', droite: 'Public', aller: 'messages', retour: 'commentaires, avis', couleurs: ['blue', 'orange'] },
    ],
  ),
  communication: matrice('Traditionnel et digital : deux critères', 'Pour chaque critère, la case de gauche décrit le traditionnel, celle de droite le digital.', {
    topLeft: { title: 'Communication — traditionnel', items: ['souvent descendante', 'l’entreprise parle'], color: 'slate' },
    topRight: { title: 'Communication — digital', items: ['interactive et bidirectionnelle', 'le public répond'], color: 'blue' },
    bottomLeft: { title: 'Ciblage — traditionnel', items: ['large ou géographique', 'toute une ville'], color: 'slate' },
    bottomRight: { title: 'Ciblage — digital', items: ['plus précis selon les données', 'âge, intérêts, comportements'], color: 'blue' },
  }),
  quatreCriteres: pyramide('Coût, mesure, ajustement, portée', 'Quatre critères qui complètent la comparaison entre traditionnel et digital.', {
    style: 'stack',
    layers: [
      { badge: '1', title: 'Coût', subtitle: 'traditionnel : parfois élevé · digital : variable', color: 'orange' },
      { badge: '2', title: 'Mesure', subtitle: 'traditionnel : estimée · digital : en temps réel ou presque', color: 'violet' },
      { badge: '3', title: 'Ajustement', subtitle: 'traditionnel : long et coûteux · digital : rapide', color: 'blue' },
      { badge: '4', title: 'Portée', subtitle: 'traditionnel : locale à nationale · digital : potentiellement internationale', color: 'green' },
    ],
  }),
  forcesLimites: matrice('Forces et limites de chaque approche', 'Aucune approche n’est parfaite : on choisit selon le public visé.', {
    topLeft: { title: 'Forces — traditionnel', items: ['visibilité dans l’espace public', 'touche les personnes peu connectées', 'proximité du terrain'], color: 'green' },
    topRight: { title: 'Forces — digital', items: ['dialogue direct, audiences ciblées', 'mesure et optimisation', 'budget de départ limité'], color: 'green' },
    bottomLeft: { title: 'Limites — traditionnel', items: ['coût de certaines campagnes', 'ventes difficiles à mesurer', 'supports longs à modifier'], color: 'orange' },
    bottomRight: { title: 'Limites — digital', items: ['concurrence, dépendance aux plateformes', 'fraude, piratage, avis négatifs', 'contenus à produire sans cesse'], color: 'orange' },
  }),
  combiner: processus('Combiner les deux approches', 'Exemple du salon de coiffure : chaque canal est choisi pour le public qu’il atteint le mieux, puis les résultats décident du budget.', {
    direction: 'vertical',
    steps: [
      { label: 'Choisir chaque canal pour son public', kind: 'start', color: 'blue' },
      { label: 'Affiche devant le local', sublabel: 'traditionnel : proximité', kind: 'process', color: 'slate' },
      { label: 'Vidéos des réalisations', sublabel: 'digital : ciblage et mesure', kind: 'process', color: 'violet' },
      { label: 'Comparer les résultats de chaque canal', kind: 'process', color: 'orange' },
      { label: 'Répartir le budget', kind: 'end', color: 'green' },
    ],
  }),
  avantages: etoile(
    'Les six avantages du marketing digital',
    'Six avantages, de A à F ; à l’examen, on parle de barrières financières « réduites », jamais supprimées.',
    'Avantages du\nmarketing digital',
    [
      { label: 'A. Barrières\nfinancières réduites', color: 'green' },
      { label: 'B. Visibilité\naccrue', color: 'blue' },
      { label: 'C. Meilleur\nciblage', color: 'violet' },
      { label: 'D. Mesure des\nperformances', color: 'orange' },
      { label: 'E. Fidélisation', color: 'green' },
      { label: 'F. Connaissance\ndu marché', color: 'slate' },
    ],
  ),
  taux: entonnoir(
    'Du regard à la commande',
    'À chaque étage, une partie du public seulement passe à l’étage suivant ; les deux taux mesurent ces passages.',
    [{ label: 'Impressions' }, { label: 'Clics' }, { label: 'Visites' }, { label: 'Commandes' }],
    [
      { apres: 0, text: 'Taux de clics\n= clics ÷ impressions\n× 100' },
      { apres: 2, text: 'Taux de conversion\n= commandes ÷ visites\n× 100' },
    ],
  ),
  roas: barres('ROAS = ventes attribuées ÷ dépense (en milliers de FCFA)', 'Exemple de la carte : 300 000 FCFA de ventes pour 100 000 FCFA de publicité donnent un ROAS de 3.', {
    bars: [
      { label: 'Dépense publicitaire', value: 100, color: 'orange', annotation: '100' },
      { label: 'Ventes attribuées', value: 300, color: 'green', annotation: '300 : ROAS = 3' },
    ],
  }),
  troisNotions: emboites('Trois niveaux, du plus étroit au plus large', 'La numérisation est une étape de la digitalisation, elle-même une partie de la transformation numérique.', [
    { label: 'Transformation numérique', sub: 'toute l’entreprise évolue', color: 'violet' },
    { label: 'Digitalisation des processus', sub: 'une activité améliorée par des outils', color: 'blue' },
    { label: 'Numérisation', sub: 'information convertie en fichier', color: 'green' },
  ]),
  cinqDimensions: etoile(
    'Les cinq dimensions de la transformation numérique',
    'La transformation touche toute l’entreprise, pas seulement la vente.',
    'Transformation\nnumérique',
    [
      { label: 'Commerciale', color: 'orange' },
      { label: 'Relation client', color: 'blue' },
      { label: 'Prise de décision', color: 'violet' },
      { label: 'Opérationnelle', color: 'green' },
      { label: 'Humaine et\norganisationnelle', color: 'slate' },
    ],
    'violet',
  ),
  sixEtapes: processus('Conduire une transformation numérique', 'Six étapes, de l’état des lieux à l’amélioration continue.', {
    direction: 'vertical',
    steps: [
      { label: '1. Diagnostic', sublabel: 'difficultés, besoins, outils, ressources', kind: 'start', color: 'blue' },
      { label: '2. Objectifs', sublabel: 'ventes, délais de traitement…', kind: 'process', color: 'blue' },
      { label: '3. Outils adaptés', sublabel: 'budget, besoins, facilité, sécurité', kind: 'process', color: 'violet' },
      { label: '4. Formation des équipes', kind: 'process', color: 'violet' },
      { label: '5. Mise en œuvre progressive', sublabel: 'tester, corriger, étendre', kind: 'process', color: 'orange' },
      { label: '6. Mesure des résultats', sublabel: 'avant / après, puis amélioration continue', kind: 'end', color: 'green' },
    ],
  }),
  indicateurs: chaines(
    'Chaque solution a son indicateur',
    'On lit chaque ligne de gauche à droite : le problème, la solution numérique choisie, puis l’indicateur qui dira si elle fonctionne.',
    ['Problème', 'Solution', 'Indicateur'],
    [
      ['Faible visibilité', 'Publications\nrégulières', 'Portée et visites\ndu profil'],
      ['Peu de commandes\nà distance', 'Catalogue et\ncommande en ligne', 'Commandes\nreçues'],
      ['Erreurs de stock', 'Outil partagé\nde suivi', 'Nombre d’erreurs\nde stock'],
      ['Réclamations\nmal suivies', 'Outil de\ncentralisation', 'Délai moyen\nde réponse'],
      ['Faible fidélisation', 'Programme\nde fidélité', 'Taux de réachat'],
    ],
  ),
};

// ==========================================================================
// CHAPITRE 1 : GÉNÉRALITÉS SUR LE MARKETING DIGITAL
// ==========================================================================
export const MARKETING_DIGITAL_CH1: CurriculumChapter = {
  id: C,
  subjectId: 'lmd_marketing_digital',
  gradeLevel: 'lmd_entd_l2',
  order: 1,
  title: 'Chapitre 1 — Généralités sur le marketing digital',
  summary:
    "Définition, caractéristiques et évolution du marketing digital, comparaison avec le marketing traditionnel, avantages, enjeux et indicateurs de performance, puis transformation numérique des entreprises.",
  contentVersion: 2,
  source: 'ENTD L2 — Marketing digital, chapitre 1',
  points: [
    // ------------------------------------------------------------------------
    // P1 — Définition, caractéristiques et évolution
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C}_p1`,
      order: 1,
      title: 'Définition, caractéristiques et évolution du marketing digital',
      summary:
        "Savoir définir le marketing digital, citer ses six caractéristiques et retracer son évolution depuis les années 1990.",
      conceptExplanation:
        "Le marketing digital, aussi appelé marketing numérique, désigne l’ensemble des stratégies et des actions marketing qui utilisent les technologies numériques et les canaux digitaux pour faire connaître une offre, attirer des prospects, fidéliser les clients et développer les ventes. Il ne se limite pas aux publications sur les réseaux sociaux : il comprend aussi la publicité en ligne, le référencement, le marketing par e-mail, les sites Internet, l’analyse des données et la relation client numérique.\n\n" +
        "C’est une composante du marketing : il poursuit les mêmes finalités (comprendre le marché, créer de la valeur, satisfaire les clients, contribuer à la performance de l’entreprise). Sa particularité tient aux moyens utilisés et aux possibilités d’interaction et de mesure qu’offrent les outils numériques.\n\n" +
        "Six caractéristiques le distinguent : l’interactivité (le client réagit, questionne, laisse un avis), la mesurabilité (visites, clics, demandes de devis, ventes), le ciblage (messages adaptés à des catégories de publics, dans le respect de la protection des données), la personnalisation (contenus adaptés aux intérêts et au parcours du client, quand les données et les autorisations le permettent), l’accessibilité (communiquer au-delà de sa zone habituelle, selon ses capacités logistiques) et la rapidité (campagnes diffusées, testées et ajustées vite).\n\n" +
        "Son évolution suit celle d’Internet : années 1990, débuts de l’Internet commercial (premiers sites, communication descendante) ; années 2000, Web participatif (moteurs de recherche, blogs, commerce électronique, communautés) ; années 2010, essor du mobile et des réseaux sociaux (smartphones, applications, vidéo, publicité ciblée) ; années 2020, intelligence artificielle et automatisation (IA générative, assistants conversationnels, campagnes automatisées, avec une attention nouvelle à la vie privée et à la qualité des contenus). Ces périodes sont indicatives : chaque pays et chaque secteur avance à son rythme.",
      keyRule:
        "Le marketing digital garde les finalités du marketing classique ; ce qui change, ce sont les moyens (canaux numériques) et deux possibilités nouvelles : interagir avec le client et mesurer précisément les résultats.",
      workedExample: {
        title: 'Reconnaître les caractéristiques dans une campagne',
        statement:
          "Une pâtisserie publie une vidéo de ses gâteaux. Les internautes posent des questions en commentaire, la pâtisserie voit que la vidéo a été vue 4 200 fois et a reçu 35 commandes, puis elle change le texte de sa publicité dès le lendemain. Quelles caractéristiques du marketing digital apparaissent ?",
        methodSteps: [
          "Étape 1 : les questions en commentaire montrent l’interactivité (le client réagit directement).",
          "Étape 2 : le nombre de vues et de commandes connu montre la mesurabilité.",
          "Étape 3 : la modification du texte dès le lendemain montre la rapidité d’ajustement.",
        ],
        conclusion:
          "On retrouve l’interactivité, la mesurabilité et la rapidité : trois des six caractéristiques du marketing digital.",
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Ce que recouvre le marketing digital',
          stepTitle: 'Définir le marketing digital',
          paragraphText:
            "Le marketing digital est l’ensemble des stratégies et actions marketing qui utilisent les technologies et les canaux numériques.\n" +
            "• **Ses buts** : faire connaître une offre, attirer des prospects, fidéliser les clients, développer les ventes.\n" +
            "• **Son périmètre** : réseaux sociaux, mais aussi publicité en ligne, référencement, e-mail, sites Internet, analyse des données et relation client numérique.\n" +
            "• **Sa place** : c’est une composante du marketing, avec les mêmes finalités (comprendre le marché, créer de la valeur, satisfaire le client).",
          visualSchema: FIG.perimetre,
          keyRule:
            "Réduire le marketing digital aux réseaux sociaux est une erreur classique : c’est un ensemble de canaux et d’outils.",
          exercise: qcm(
            `${C}_p1_q1`,
            "Un gérant affirme : « Faire du marketing digital, c’est seulement publier sur les réseaux sociaux. » Quelle réponse est la plus juste ?",
            [
              "C’est exact : les réseaux sociaux sont le seul canal numérique",
              "C’est faux : il comprend aussi la publicité en ligne, le référencement, l’e-mail, les sites et l’analyse des données",
              "C’est faux : le marketing digital ne concerne que la publicité télévisée",
              "C’est exact, à condition de publier tous les jours",
            ],
            1,
            "Le marketing digital couvre tous les canaux numériques : publicité en ligne, SEO, e-mail, sites Internet, analyse des données et relation client numérique, en plus des réseaux sociaux.",
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'propriete',
          stepBadge: 'Finalités',
          stepTheme: 'Mêmes buts, autres moyens',
          stepTitle: 'Situer le marketing digital par rapport au marketing',
          paragraphText:
            "Le marketing digital ne remplace pas le marketing : il en fait partie.\n" +
            "• **Finalités identiques** : comprendre le marché, créer de la valeur, satisfaire les clients, contribuer à la performance.\n" +
            "• **Moyens différents** : technologies, plateformes et canaux numériques pour concevoir, promouvoir, distribuer et améliorer les offres.\n" +
            "• **Apports propres** : l’interaction directe avec le public et la mesure fine des résultats.",
          visualSchema: FIG.place,
          exercise: trou(
            `${C}_p1_q2`,
            "Le marketing digital poursuit les mêmes finalités que le marketing classique ; sa particularité réside surtout dans les ___ utilisés.",
            ['moyens', 'objectifs', 'clients', 'prix'],
            0,
            "Les finalités restent les mêmes (marché, valeur, satisfaction, performance) ; ce sont les moyens, c’est-à-dire les canaux et outils numériques, qui changent.",
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'definition',
          stepBadge: '6 caractéristiques',
          stepTheme: 'Interactivité, mesurabilité, ciblage…',
          stepTitle: 'Connaître les six caractéristiques',
          paragraphText:
            "Six traits caractérisent le marketing digital :\n" +
            "• **Interactivité** : le consommateur réagit, pose une question, laisse un avis, contacte l’entreprise.\n" +
            "• **Mesurabilité** : visites, clics, demandes de devis et ventes sont comptés.\n" +
            "• **Ciblage** : les messages visent des catégories de publics choisies, dans le respect de la protection des données.\n" +
            "• **Personnalisation** : contenus et offres adaptés aux intérêts et au parcours de chaque client, si les données et autorisations le permettent.\n" +
            "• **Accessibilité** : on communique au-delà de sa zone géographique, selon ses capacités logistiques.\n" +
            "• **Rapidité** : on diffuse, on teste et on ajuste une campagne en peu de temps.",
          visualSchema: FIG.six,
          konanTip:
            "Pour retenir les six : « I-M-C-P-A-R » (Interactivité, Mesurabilité, Ciblage, Personnalisation, Accessibilité, Rapidité).",
          exercise: qcm(
            `${C}_p1_q3`,
            "Une banque envoie une offre de prêt étudiant uniquement aux clients de 18 à 25 ans inscrits dans une université. Quelle caractéristique du marketing digital est mise en œuvre ?",
            ['L’interactivité', 'Le ciblage', 'La rapidité', 'L’accessibilité'],
            1,
            "Choisir une catégorie précise de destinataires (18-25 ans, étudiants) relève du ciblage.",
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Ciblage ou personnalisation ?',
          stepTitle: 'Distinguer ciblage et personnalisation',
          paragraphText:
            "Deux caractéristiques sont souvent confondues.\n" +
            "• **Ciblage** : choisir À QUI on envoie le message (une catégorie de public : âge, ville, centre d’intérêt).\n" +
            "• **Personnalisation** : adapter CE QUE reçoit chaque personne (contenu ou offre selon ses intérêts ou son parcours).\n" +
            "• **Limite commune** : les deux dépendent des données disponibles et des autorisations de la personne.",
          visualSchema: FIG.cibler,
          exercise: vraiFaux(
            `${C}_p1_q4`,
            "Vrai ou faux : un site de vente qui affiche à chaque visiteur des chaussures proches de celles qu’il a déjà consultées pratique la personnalisation.",
            true,
            "Adapter le contenu affiché aux produits consultés par la personne, c’est de la personnalisation (on adapte ce que reçoit chacun).",
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'propriete',
          stepBadge: 'Évolution',
          stepTheme: 'Des années 1990 aux années 2020',
          stepTitle: 'Retracer l’évolution du marketing digital',
          paragraphText:
            "Le marketing digital a grandi avec Internet, le mobile et les données.\n" +
            "• **Années 1990 — Internet commercial** : premiers sites d’entreprise, premières publicités en ligne, communication surtout descendante.\n" +
            "• **Années 2000 — Web participatif** : moteurs de recherche, blogs, commerce électronique, grandes communautés en ligne.\n" +
            "• **Années 2010 — mobile et réseaux sociaux** : smartphones, applications, vidéo en ligne, publicité ciblée.\n" +
            "• **Années 2020 — IA et automatisation** : IA générative, assistants conversationnels, campagnes automatisées ; la vie privée et la qualité des contenus deviennent des préoccupations fortes.",
          visualSchema: FIG.evolution,
          keyRule:
            "Ces dates sont indicatives : les technologies se diffusent à des rythmes différents selon les pays, les secteurs et les entreprises.",
          exercise: qcm(
            `${C}_p1_q5`,
            "À quelle période du marketing digital associe-t-on l’essor des smartphones, des applications et de la publicité ciblée ?",
            ['Les années 1990', 'Les années 2000', 'Les années 2010', 'Les années 2020'],
            2,
            "Les années 2010 sont celles du mobile et des réseaux sociaux : smartphones, applications, vidéo en ligne et publicité ciblée.",
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'exemple',
          stepBadge: 'Application',
          stepTheme: 'Lire une période',
          stepTitle: 'Reconnaître la communication descendante',
          paragraphText:
            "Dans les années 1990, l’entreprise parle et le public écoute : c’est la communication descendante.\n" +
            "• **Avant** : une page d’information fixe, sans réponse possible du visiteur.\n" +
            "• **Aujourd’hui** : commentaires, messageries et avis rendent la communication bidirectionnelle.\n" +
            "Exemple : une page web de 1998 qui présente seulement l’adresse et les horaires d’un magasin est typique de la communication descendante.",
          visualSchema: FIG.descendante,
          exercise: trou(
            `${C}_p1_q6`,
            "Dans les années 1990, avec les premiers sites d’entreprise, la communication était principalement ___.",
            ['descendante', 'automatisée', 'personnalisée', 'participative'],
            0,
            "Les premiers sites diffusaient de l’information sans dialogue : l’entreprise parlait, le public recevait. C’est la communication descendante.",
          ),
        },
        relierStep(
          7,
          'les périodes du marketing digital',
          "Chaque période a apporté ses outils.\nAvant de continuer, vérifie que tu sais relier chaque période à ce qui la marque, de tête.",
          relier(
            `${C}_p1_relier`,
            "Évolution du marketing digital : relie chaque période à ce qui la caractérise.",
            [
              ['Années 1990', 'Premiers sites, communication descendante'],
              ['Années 2000', 'Moteurs de recherche, blogs, e-commerce'],
              ['Années 2010', 'Smartphones, applications, réseaux sociaux'],
              ['Années 2020', 'IA générative et automatisation'],
            ],
            "1990 : Internet commercial et premiers sites ; 2000 : Web participatif (moteurs, blogs, e-commerce) ; 2010 : mobile et réseaux sociaux ; 2020 : intelligence artificielle et automatisation.",
          ),
        ),
      ],
    }),

    // ------------------------------------------------------------------------
    // P2 — Marketing traditionnel et marketing digital
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C}_p2`,
      order: 2,
      title: 'Marketing traditionnel et marketing digital',
      summary:
        "Définir le marketing traditionnel, comparer les deux approches critère par critère et connaître les forces et limites de chacune.",
      conceptExplanation:
        "Le marketing traditionnel regroupe les méthodes de communication et de promotion qui utilisent surtout les médias et supports classiques : télévision, radio, presse écrite, affichage, prospectus, brochures et événements physiques. Il sert à faire connaître une marque, promouvoir un produit et toucher un public local ou national. Traditionnel ne veut pas dire dépassé : ces méthodes restent efficaces pour certains publics, pour la notoriété locale ou pour la confiance.\n\n" +
        "Comparaison critère par critère :\n" +
        "– Supports : radio, télévision, affiches, presse contre sites web, réseaux sociaux, e-mails, moteurs de recherche.\n" +
        "– Communication : souvent descendante contre interactive et souvent bidirectionnelle.\n" +
        "– Ciblage : souvent large ou géographique contre plus précis selon les données disponibles.\n" +
        "– Coût : budgets parfois élevés contre budgets variables.\n" +
        "– Mesure des résultats : parfois indirecte ou estimée contre indicateurs numériques en temps réel ou presque.\n" +
        "– Vitesse d’ajustement : modifications longues et coûteuses contre campagnes ajustables rapidement.\n" +
        "– Portée : locale, régionale ou nationale contre potentiellement internationale.\n\n" +
        "Forces du traditionnel : visibilité dans l’espace public, possibilité de toucher les personnes peu présentes sur Internet, mémorisation facilitée par certains supports audiovisuels, proximité créée par les événements et le terrain. Limites : coût de certaines campagnes, difficulté à mesurer les ventes générées, temps pour modifier les supports.\n\n" +
        "Forces du digital : communication directe avec les clients, audiences ciblées, mesure et optimisation des campagnes, démarrage possible avec un petit budget. Limites : concurrence élevée, dépendance aux plateformes, risques de fraude ou de piratage, commentaires négatifs publics, obligation de produire régulièrement des contenus pertinents.\n\n" +
        "Les deux approches ne s’opposent pas : une stratégie efficace combine souvent médias traditionnels et canaux numériques.",
      keyRule:
        "On ne choisit pas « le digital contre le traditionnel » : on combine les deux selon le public visé, le budget et l’objectif.",
      workedExample: {
        title: 'Choisir un mix de canaux pour une coopérative',
        statement:
          "Une coopérative agricole veut faire connaître son nouveau jus de fruits dans des villages où peu de personnes utilisent Internet, et auprès de jeunes citadins très connectés. Que lui conseiller ?",
        methodSteps: [
          "Étape 1 : pour les villages peu connectés, le marketing traditionnel (radio locale, affiches, dégustations sur les marchés) touche des personnes absentes d’Internet.",
          "Étape 2 : pour les jeunes citadins, le digital (vidéos courtes sur les réseaux sociaux, publicité ciblée) permet ciblage et mesure.",
          "Étape 3 : on combine les deux et on suit les résultats de chaque canal.",
        ],
        conclusion:
          "La bonne stratégie associe les deux approches, chacune pour le public qu’elle atteint le mieux.",
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Les médias classiques',
          stepTitle: 'Définir le marketing traditionnel',
          paragraphText:
            "Le marketing traditionnel utilise surtout les médias et supports classiques.\n" +
            "• **Supports** : télévision, radio, presse écrite, affichage, prospectus, brochures, événements physiques.\n" +
            "• **Rôle** : faire connaître une marque, promouvoir un produit, toucher un public local ou national.\n" +
            "• **Attention** : traditionnel ne veut pas dire dépassé ; ces méthodes restent efficaces pour certains publics et pour la confiance.",
          exercise: qcm(
            `${C}_p2_q1`,
            "Parmi ces actions, laquelle relève du marketing traditionnel ?",
            [
              "Une campagne de publicité sur un moteur de recherche",
              "Une newsletter envoyée aux abonnés",
              "Un spot diffusé sur une radio régionale",
              "Une vidéo publiée sur un réseau social",
            ],
            2,
            "La radio fait partie des médias classiques du marketing traditionnel ; les trois autres actions utilisent des canaux numériques.",
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'propriete',
          stepBadge: 'Comparaison',
          stepTheme: 'Communication et ciblage',
          stepTitle: 'Comparer la communication et le ciblage',
          paragraphText:
            "Deux critères montrent bien la différence.\n" +
            "• **Communication** : souvent descendante en traditionnel (l’entreprise parle), interactive et bidirectionnelle en digital (le public répond).\n" +
            "• **Ciblage** : souvent large ou géographique en traditionnel (toute une ville), plus précis en digital selon les données disponibles (âge, intérêts, comportements).",
          visualSchema: FIG.communication,
          exercise: trou(
            `${C}_p2_q2`,
            "En marketing traditionnel, le ciblage est souvent large ou ___, alors qu’en digital il peut être plus précis selon les données.",
            ['géographique', 'individuel', 'automatique', 'prédictif'],
            0,
            "Une affiche ou une radio touche toute une zone : le ciblage traditionnel est surtout large ou géographique.",
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'propriete',
          stepBadge: 'Comparaison',
          stepTheme: 'Coût, mesure, ajustement, portée',
          stepTitle: 'Comparer coût, mesure, ajustement et portée',
          paragraphText:
            "Quatre autres critères complètent la comparaison.\n" +
            "• **Coût** : budgets parfois élevés en traditionnel, budgets variables en digital.\n" +
            "• **Mesure** : souvent indirecte ou estimée en traditionnel, indicateurs numériques en temps réel ou presque en digital.\n" +
            "• **Ajustement** : modifier une affiche ou un spot est long et coûteux ; une campagne digitale se corrige vite.\n" +
            "• **Portée** : locale, régionale ou nationale en traditionnel ; potentiellement internationale en digital.",
          visualSchema: FIG.quatreCriteres,
          exercise: vraiFaux(
            `${C}_p2_q3`,
            "Vrai ou faux : une entreprise qui a imprimé 5 000 affiches peut en changer le message aussi vite et à aussi faible coût qu’une annonce en ligne.",
            false,
            "Réimprimer et reposer des affiches demande du temps et de l’argent ; une annonce en ligne se modifie en quelques minutes. La vitesse d’ajustement est un avantage du digital.",
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'propriete',
          stepBadge: 'Forces',
          stepTheme: 'Ce que chaque approche fait bien',
          stepTitle: 'Connaître les forces de chaque approche',
          paragraphText:
            "Chaque approche a ses atouts.\n" +
            "• **Traditionnel** : visibilité dans l’espace public, accès aux personnes peu présentes sur Internet, mémorisation par certains supports visuels ou audiovisuels, proximité des événements et du terrain.\n" +
            "• **Digital** : communication directe avec les clients, audiences ciblées, mesure et optimisation des campagnes, démarrage possible avec un budget limité.",
          exercise: qcm(
            `${C}_p2_q4`,
            "Une ONG veut informer des personnes âgées vivant dans des zones rurales peu connectées. Quel atout du marketing traditionnel est décisif ici ?",
            [
              "La mesure des résultats en temps réel",
              "La possibilité de toucher des personnes peu présentes sur Internet",
              "Le ciblage selon les centres d’intérêt",
              "La portée internationale",
            ],
            1,
            "La radio, les affiches et les rencontres de terrain atteignent les personnes qui n’utilisent pas ou peu Internet : c’est un atout propre au marketing traditionnel.",
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'piege',
          stepBadge: 'Limites',
          stepTheme: 'Les risques du digital',
          stepTitle: 'Connaître les limites de chaque approche',
          paragraphText:
            "Aucune approche n’est parfaite.\n" +
            "• **Limites du traditionnel** : coût de certaines campagnes, difficulté à mesurer précisément les ventes générées, temps nécessaire pour modifier les supports.\n" +
            "• **Limites du digital** : concurrence élevée, dépendance aux plateformes, risques de fraude ou de piratage, commentaires négatifs visibles de tous, obligation de produire régulièrement des contenus pertinents.",
          visualSchema: FIG.forcesLimites,
          exercise: qcm(
            `${C}_p2_q5`,
            "Un réseau social change ses règles et la page d’une boutique perd la moitié de ses vues en un mois. Quelle limite du marketing digital cette situation illustre-t-elle ?",
            [
              "La dépendance aux plateformes",
              "Le coût élevé des affiches",
              "La difficulté à toucher un public local",
              "L’absence totale d’indicateurs",
            ],
            0,
            "La boutique ne maîtrise pas les règles du réseau social : c’est la dépendance aux plateformes, une limite du marketing digital.",
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Combiner les deux',
          stepTitle: 'Combiner traditionnel et digital',
          paragraphText:
            "Les deux approches ne s’opposent pas nécessairement.\n" +
            "• **Principe** : choisir chaque canal pour le public qu’il atteint le mieux.\n" +
            "• **Exemple** : un salon de coiffure pose une affiche devant son local (proximité) et publie ses réalisations en vidéo (ciblage, mesure).\n" +
            "• **Suivi** : on compare ensuite les résultats de chaque canal pour répartir le budget.",
          visualSchema: FIG.combiner,
          exercise: trou(
            `${C}_p2_q6`,
            "Une stratégie marketing efficace peut ___ les médias traditionnels et les canaux numériques.",
            ['combiner', 'interdire', 'remplacer', 'ignorer'],
            0,
            "Le cours insiste : les deux approches ne s’opposent pas, une stratégie efficace peut les combiner.",
          ),
        },
        relierStep(
          7,
          'traditionnel et digital',
          "Chaque critère se lit différemment selon l’approche.\nAvant de continuer, vérifie que tu sais relier chaque description à son approche et à son critère, de tête.",
          relier(
            `${C}_p2_relier`,
            "Marketing traditionnel ou digital : relie chaque critère à la description qui convient.",
            [
              ['Mesure en traditionnel', 'Souvent indirecte ou estimée'],
              ['Mesure en digital', 'Indicateurs en temps réel ou presque'],
              ['Portée en digital', 'Potentiellement internationale'],
              ['Communication en traditionnel', 'Souvent descendante'],
            ],
            "En traditionnel, la mesure est souvent estimée et la communication descendante ; en digital, les indicateurs arrivent en temps réel et la portée peut être internationale.",
          ),
        ),
      ],
    }),

    // ------------------------------------------------------------------------
    // P3 — Avantages, enjeux et indicateurs
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C}_p3`,
      order: 3,
      title: 'Avantages, enjeux et indicateurs de performance',
      summary:
        "Connaître les six avantages et les six enjeux du marketing digital, puis calculer et interpréter les indicateurs : portée, CTR, taux de conversion, CPC, CAC et ROAS.",
      conceptExplanation:
        "Avantages du marketing digital : (A) réduire certaines barrières financières (une petite entreprise peut exister en ligne sans acheter tout de suite des espaces coûteux, mais le digital n’est pas gratuit : contenus, outils, publicité, formation et gestion ont un coût) ; (B) accroître la visibilité (être découvert par des clients qui ne connaissent pas l’adresse ni la marque) ; (C) mieux cibler (localisation, centres d’intérêt, comportements disponibles légalement) ; (D) mesurer les performances (visiteurs, vues et interactions, clics, demandes de renseignements, commandes, coût d’acquisition) ; (E) fidéliser (newsletters, programmes de fidélité numériques, messages de suivi, avec les autorisations requises) ; (F) mieux connaître le marché (avis, commentaires, questions et données de campagne).\n\n" +
        "Enjeux à maîtriser : la protection des données personnelles (encadrer la collecte, sécuriser, recueillir le consentement quand il est nécessaire) ; la réputation en ligne (répondre avec professionnalisme aux avis négatifs et traiter les vrais problèmes) ; la cybersécurité (piratage, hameçonnage, usurpation d’identité : mots de passe robustes, authentification multifacteur, sauvegardes) ; la concurrence et la saturation des contenus (se différencier par la qualité, la pertinence et la crédibilité) ; la fracture numérique (accès, coût des appareils, compétences variables : choisir ses canaux selon sa cible) ; l’éthique et la transparence (pas de messages trompeurs, de faux avis ni de publicité dissimulée).\n\n" +
        "Indicateurs de performance : la portée est le nombre de personnes uniques exposées. Le taux de clics (CTR) est la part des impressions qui donnent un clic : CTR = clics ÷ impressions × 100. Le taux de conversion est la part des visiteurs qui font l’action attendue : conversions ÷ visites × 100. Le coût par clic (CPC) est la dépense moyenne par clic : dépense ÷ clics. Le coût d’acquisition client (CAC) est le coût moyen d’un nouveau client : dépense ÷ nouveaux clients. Le retour sur dépenses publicitaires (ROAS) est le chiffre d’affaires attribué à la publicité divisé par la dépense publicitaire (un ROAS de 3 signifie 3 F de ventes pour 1 F de publicité).",
      formulas: [
        { name: 'Taux de clics', formula: '\\text{CTR} = \\dfrac{\\text{clics}}{\\text{impressions}} \\times 100' },
        { name: 'Taux de conversion', formula: '\\text{TC} = \\dfrac{\\text{conversions}}{\\text{visites}} \\times 100' },
        { name: 'Coût par clic et coût d’acquisition client', formula: '\\text{CPC} = \\dfrac{\\text{dépense}}{\\text{clics}} \\qquad \\text{CAC} = \\dfrac{\\text{dépense}}{\\text{nouveaux clients}}' },
        { name: 'Retour sur dépenses publicitaires', formula: '\\text{ROAS} = \\dfrac{\\text{chiffre d’affaires attribué}}{\\text{dépense publicitaire}}' },
      ],
      keyRule:
        "Un avantage du digital s’accompagne toujours d’une condition à maîtriser ; et une campagne se juge sur des indicateurs liés à son objectif, pas sur les seules vues.",
      workedExample: {
        title: 'Calculer les indicateurs d’une campagne',
        statement:
          "Une librairie dépense 60 000 FCFA en publicité. L’annonce est affichée 24 000 fois, reçoit 480 clics, et 24 visiteurs achètent, dont 20 nouveaux clients. Les ventes attribuées à la publicité valent 180 000 FCFA. Calculer le CTR, le taux de conversion, le CPC, le CAC et le ROAS.",
        methodSteps: [
          "CTR = 480 ÷ 24 000 × 100 = 2 %.",
          "Taux de conversion = 24 ÷ 480 × 100 = 5 % (on rapporte les achats aux visites issues des clics).",
          "CPC = 60 000 ÷ 480 = 125 FCFA par clic.",
          "CAC = 60 000 ÷ 20 = 3 000 FCFA par nouveau client.",
          "ROAS = 180 000 ÷ 60 000 = 3.",
        ],
        conclusion:
          "Chaque franc de publicité a rapporté 3 F de ventes ; il faut encore vérifier la marge pour savoir si la campagne est rentable.",
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'propriete',
          stepBadge: 'Avantages',
          stepTheme: 'Six avantages',
          stepTitle: 'Connaître les avantages du marketing digital',
          paragraphText:
            "Le marketing digital apporte six avantages principaux.\n" +
            "• **A. Barrières financières réduites** : exister en ligne sans acheter d’emblée des espaces coûteux.\n" +
            "• **B. Visibilité accrue** : être découvert par des clients qui ne connaissent ni l’adresse ni la marque.\n" +
            "• **C. Meilleur ciblage** : localisation, centres d’intérêt, comportements disponibles légalement.\n" +
            "• **D. Mesure des performances** : visiteurs, interactions, clics, demandes, commandes, coût d’acquisition.\n" +
            "• **E. Fidélisation** : newsletters, programmes de fidélité, messages de suivi.\n" +
            "• **F. Connaissance du marché** : avis, commentaires et questions révèlent les attentes.",
          visualSchema: FIG.avantages,
          exercise: qcm(
            `${C}_p3_q1`,
            "Un restaurant lit chaque semaine les commentaires de ses clients en ligne et découvre une forte demande de plats sans piment. Quel avantage du marketing digital exploite-t-il ?",
            [
              "La réduction des barrières financières",
              "L’amélioration de la connaissance du marché",
              "La portée internationale",
              "La cybersécurité",
            ],
            1,
            "Les avis et commentaires des internautes renseignent sur leurs attentes : c’est l’avantage « améliorer la connaissance du marché ».",
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Le digital n’est pas gratuit',
          stepTitle: 'Ne pas confondre faible coût et gratuité',
          paragraphText:
            "Le premier avantage est souvent mal compris.\n" +
            "• **Vrai** : une petite entreprise peut créer une présence en ligne sans acheter tout de suite des espaces publicitaires.\n" +
            "• **Mais** : produire des contenus, payer des outils, de la publicité, de la formation et du temps de gestion coûte de l’argent.\n" +
            "• **À l’examen** : on parle de barrières financières « réduites », jamais supprimées.",
          exercise: vraiFaux(
            `${C}_p3_q2`,
            "Vrai ou faux : comme il suffit d’ouvrir un compte sur un réseau social, le marketing digital ne coûte rien à une entreprise.",
            false,
            "Ouvrir un compte est gratuit, mais la production de contenus, les outils, la publicité, la formation et la gestion des campagnes représentent des coûts.",
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'propriete',
          stepBadge: 'Enjeux',
          stepTheme: 'Six conditions à maîtriser',
          stepTitle: 'Connaître les enjeux du marketing digital',
          paragraphText:
            "Chaque avantage s’accompagne de conditions à maîtriser.\n" +
            "• **Protection des données** : encadrer la collecte, sécuriser, recueillir le consentement si nécessaire.\n" +
            "• **Réputation en ligne** : répondre avec professionnalisme aux avis négatifs et régler les vrais problèmes.\n" +
            "• **Cybersécurité** : piratage, hameçonnage, usurpation ; mots de passe robustes, authentification multifacteur, sauvegardes.\n" +
            "• **Saturation des contenus** : se différencier par la qualité et la crédibilité.\n" +
            "• **Fracture numérique** : tous les clients ne sont pas connectés de la même façon.\n" +
            "• **Éthique et transparence** : ni faux avis, ni publicité dissimulée, ni message trompeur.",
          exercise: trou(
            `${C}_p3_q3`,
            "Choisir ses canaux selon sa cible, parce que l’accès à Internet et les compétences varient, répond à l’enjeu de la fracture ___.",
            ['numérique', 'sociale', 'fiscale', 'commerciale'],
            0,
            "L’accès, le coût des appareils et les compétences numériques varient : c’est la fracture numérique, qui oblige à choisir les canaux selon la cible.",
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'methode',
          stepBadge: 'Indicateur',
          stepTheme: 'CTR et taux de conversion',
          stepTitle: 'Calculer le taux de clics et le taux de conversion',
          paragraphText:
            "Deux taux s’expriment en pourcentage.\n" +
            "• **Taux de clics (CTR)** : clics divisés par impressions, multipliés par 100. Il mesure l’attrait de l’annonce.\n" +
            "• **Taux de conversion** : actions attendues (commandes, inscriptions) divisées par les visites, multipliées par 100. Il mesure l’efficacité de la page et de l’offre.\n" +
            "Exemple : 300 clics pour 10 000 impressions donnent un CTR de 3 % ; 40 commandes pour 1 000 visites donnent un taux de conversion de 4 %.",
          visualSchema: FIG.taux,
          formula: {
            name: 'Les deux taux',
            formula: '\\text{CTR} = \\dfrac{\\text{clics}}{\\text{impressions}} \\times 100 \\qquad \\text{TC} = \\dfrac{\\text{conversions}}{\\text{visites}} \\times 100',
          },
          exercise: qcm(
            `${C}_p3_q4`,
            "Une annonce pour un service de livraison est affichée 25 000 fois et reçoit 750 clics. Quel est son taux de clics (CTR) ?",
            ['0,3 %', '3 %', '7,5 %', '33 %'],
            1,
            "CTR = 750 ÷ 25 000 × 100 = 3 %.",
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'methode',
          stepBadge: 'Indicateur',
          stepTheme: 'CPC, CAC et ROAS',
          stepTitle: 'Calculer les coûts et le retour publicitaire',
          paragraphText:
            "Trois indicateurs relient résultats et argent dépensé.\n" +
            "• **Coût par clic (CPC)** : dépense divisée par le nombre de clics.\n" +
            "• **Coût d’acquisition client (CAC)** : dépense divisée par le nombre de nouveaux clients.\n" +
            "• **ROAS** : chiffre d’affaires attribué à la publicité divisé par la dépense publicitaire.\n" +
            "Exemple : 20 000 FCFA pour 400 clics donnent un CPC de 50 FCFA ; 300 000 FCFA de ventes pour 100 000 FCFA de publicité donnent un ROAS de 3.",
          visualSchema: FIG.roas,
          formula: {
            name: 'Coûts et retour',
            formula: '\\text{CPC} = \\dfrac{\\text{dépense}}{\\text{clics}} \\qquad \\text{CAC} = \\dfrac{\\text{dépense}}{\\text{nouveaux clients}} \\qquad \\text{ROAS} = \\dfrac{\\text{CA attribué}}{\\text{dépense}}',
          },
          exercise: qcm(
            `${C}_p3_q5`,
            "Une école de langues dépense 150 000 FCFA en publicité et obtient 60 nouveaux inscrits. Quel est son coût d’acquisition client (CAC) ?",
            ['900 FCFA', '2 500 FCFA', '9 000 FCFA', '25 000 FCFA'],
            1,
            "CAC = 150 000 ÷ 60 = 2 500 FCFA par nouveau client.",
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Lire un ROAS',
          stepTitle: 'Interpréter correctement le ROAS',
          paragraphText:
            "Le ROAS se lit comme un rapport, pas comme un bénéfice.\n" +
            "• **ROAS de 4** : 4 F de ventes attribuées pour 1 F de publicité.\n" +
            "• **Ce qu’il ne dit pas** : il ne retire ni le coût des produits, ni la livraison, ni le personnel. Un ROAS supérieur à 1 ne garantit donc pas un bénéfice.\n" +
            "• **Bon réflexe** : comparer le ROAS à la marge réalisée sur les ventes.",
          exercise: qcm(
            `${C}_p3_q6`,
            "Une boutique de téléphones dépense 80 000 FCFA en publicité ; les ventes attribuées à cette publicité atteignent 320 000 FCFA. Quel est le ROAS et que signifie-t-il ?",
            [
              "ROAS = 0,25 : la boutique perd 75 % de sa mise",
              "ROAS = 4 : 4 F de ventes pour 1 F de publicité, sans compter les autres coûts",
              "ROAS = 4 : le bénéfice net est de 4 F pour 1 F investi",
              "ROAS = 240 000 : c’est le bénéfice de la campagne",
            ],
            1,
            "ROAS = 320 000 ÷ 80 000 = 4. Il mesure les ventes attribuées par franc de publicité ; ce n’est pas le bénéfice net, car les coûts des produits et de livraison ne sont pas retirés.",
          ),
        },
        relierStep(
          7,
          'les indicateurs',
          "Chaque indicateur répond à une question précise.\nAvant de continuer, vérifie que tu sais relier chaque indicateur à son calcul, de tête.",
          relier(
            `${C}_p3_relier`,
            "Indicateurs de performance marketing : relie chaque indicateur à son calcul.",
            [
              ['CTR', 'Clics ÷ impressions × 100'],
              ['CPC', 'Dépense ÷ nombre de clics'],
              ['CAC', 'Dépense ÷ nouveaux clients'],
              ['ROAS', 'Ventes attribuées ÷ dépense publicitaire'],
            ],
            "Le CTR rapporte les clics aux impressions, le CPC la dépense aux clics, le CAC la dépense aux nouveaux clients, et le ROAS les ventes attribuées à la dépense publicitaire.",
          ),
        ),
      ],
    }),

    // ------------------------------------------------------------------------
    // P4 — Transformation numérique des entreprises
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C}_p4`,
      order: 4,
      title: 'La transformation numérique des entreprises',
      summary:
        "Définir la transformation numérique, la distinguer de la numérisation et de la digitalisation, connaître ses cinq dimensions, son lien avec le marketing digital et les six étapes d’un projet réussi.",
      conceptExplanation:
        "La transformation numérique est le processus par lequel une entreprise intègre les technologies numériques dans ses activités, ses méthodes de travail, sa relation client, ses décisions et parfois son modèle économique. Ce n’est pas seulement remplacer le papier par des fichiers : elle fait évoluer l’organisation, les compétences, la culture d’entreprise et la façon de créer de la valeur.\n\n" +
        "Trois notions à distinguer : la numérisation convertit une information analogique en format numérique (scanner une facture papier) ; la digitalisation des processus utilise les outils numériques pour améliorer une activité (automatiser la facturation et le suivi des commandes) ; la transformation numérique est une évolution globale de l’entreprise (passer d’un magasin physique à un modèle qui combine boutique, commandes en ligne, paiement numérique et livraison).\n\n" +
        "Cinq dimensions : commerciale (nouveaux canaux de vente : site marchand, réseaux sociaux, applications, plateformes d’e-commerce) ; relation client (outils CRM pour centraliser les demandes, suivre les prospects, organiser les relances, améliorer l’après-vente) ; prise de décision (tableaux de bord et outils d’analyse des ventes, des stocks, des campagnes, de la satisfaction) ; opérationnelle (logiciels de gestion, paiements numériques, suivi des stocks) ; humaine et organisationnelle (nouvelles compétences, nouvelles méthodes, usage responsable des outils).\n\n" +
        "Le marketing digital est une composante de la transformation numérique, mais pas son équivalent : il se concentre sur les actions marketing et la relation avec les publics (publicité en ligne, SEO, réseaux sociaux ; attirer, convertir, fidéliser) et peut commencer par une simple campagne, tandis que la transformation numérique concerne toute l’organisation (outils commerciaux, financiers, opérationnels et organisationnels) et demande une réflexion plus large. Le marketing digital peut en être le point de départ.\n\n" +
        "Six étapes d’une transformation réussie : 1) réaliser un diagnostic (difficultés, besoins des clients, outils existants, ressources) ; 2) définir les objectifs (ventes, délais, satisfaction) ; 3) choisir les outils adaptés (budget, besoins réels, facilité d’usage, sécurité) ; 4) former les équipes ; 5) mettre en œuvre progressivement (tester sur une activité limitée, corriger, puis étendre) ; 6) mesurer les résultats (comparer avant et après, puis améliorer en continu).",
      keyRule:
        "Numériser un document n’est pas transformer l’entreprise : la transformation numérique change l’organisation et la façon de créer de la valeur, et elle se conduit en six étapes, du diagnostic à la mesure.",
      workedExample: {
        title: 'Analyser le projet d’une boutique de vêtements',
        statement:
          "Une boutique de vêtements vend seulement en magasin, communique par le bouche-à-oreille et des affiches, suit ses stocks à la main et centralise mal ses réclamations. Elle publie désormais régulièrement sur les réseaux sociaux, met un catalogue en ligne avec prise de commande, adopte un outil partagé de suivi des stocks et un outil de centralisation des demandes clients. Quelles actions relèvent du marketing digital, lesquelles de la transformation numérique globale, et comment mesurer le succès ?",
        methodSteps: [
          "Étape 1 : les publications sur les réseaux sociaux (suivies par la portée et les visites du profil) relèvent du marketing digital.",
          "Étape 2 : le catalogue en ligne (suivi par le nombre de commandes reçues) touche la vente : dimension commerciale.",
          "Étape 3 : l’outil de suivi des stocks (nombre d’erreurs de stock) et la centralisation des demandes (délai moyen de réponse) relèvent de la transformation opérationnelle et de la relation client, donc de la transformation globale.",
          "Étape 4 : on compare chaque indicateur avant et après le projet.",
        ],
        conclusion:
          "Le projet commence par du marketing digital puis devient une vraie transformation numérique ; il se juge sur des indicateurs mesurés avant et après.",
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Un processus global',
          stepTitle: 'Définir la transformation numérique',
          paragraphText:
            "La transformation numérique intègre les technologies numériques dans toute la vie de l’entreprise.\n" +
            "• **Ce qu’elle touche** : activités, méthodes de travail, relation client, décisions et parfois le modèle économique.\n" +
            "• **Ce qu’elle n’est pas** : simplement remplacer le papier par des fichiers.\n" +
            "• **Ce qu’elle change** : l’organisation, les compétences, la culture d’entreprise et la création de valeur.",
          exercise: qcm(
            `${C}_p4_q1`,
            "Quelle affirmation décrit le mieux la transformation numérique d’une entreprise ?",
            [
              "Remplacer tous les dossiers papier par des fichiers informatiques",
              "Ouvrir une page sur un réseau social",
              "Intégrer le numérique dans ses activités, ses méthodes, sa relation client et parfois son modèle économique",
              "Acheter des ordinateurs neufs pour tous les salariés",
            ],
            2,
            "La transformation numérique est un processus global qui touche les activités, les méthodes de travail, la relation client, les décisions et parfois le modèle économique ; elle ne se limite pas à un achat d’outils ou à la fin du papier.",
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'piege',
          stepBadge: 'Trois notions',
          stepTheme: 'Numérisation, digitalisation, transformation',
          stepTitle: 'Distinguer les trois notions',
          paragraphText:
            "Trois mots proches désignent trois niveaux différents.\n" +
            "• **Numérisation** : convertir une information analogique en format numérique. Exemple : scanner une facture papier.\n" +
            "• **Digitalisation des processus** : utiliser des outils numériques pour améliorer une activité. Exemple : automatiser la facturation et le suivi des commandes.\n" +
            "• **Transformation numérique** : faire évoluer toute l’entreprise. Exemple : passer d’un magasin physique à un modèle boutique + commandes en ligne + paiement numérique + livraison.",
          visualSchema: FIG.troisNotions,
          exercise: trou(
            `${C}_p4_q2`,
            "Photographier les anciens registres de ventes pour les conserver sous forme de fichiers relève de la ___.",
            ['numérisation', 'digitalisation', 'transformation', 'fidélisation'],
            0,
            "Convertir une information sur papier en fichier numérique, sans changer le processus, c’est la numérisation.",
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'propriete',
          stepBadge: 'Cinq dimensions',
          stepTheme: 'Commerciale, client, décision…',
          stepTitle: 'Connaître les cinq dimensions',
          paragraphText:
            "La transformation numérique se déploie dans cinq dimensions.\n" +
            "• **Commerciale** : nouveaux canaux de vente (site marchand, réseaux sociaux, applications, plateformes d’e-commerce).\n" +
            "• **Relation client** : un CRM centralise les demandes, suit les prospects, organise les relances, améliore l’après-vente.\n" +
            "• **Prise de décision** : tableaux de bord et outils d’analyse (ventes, stocks, campagnes, satisfaction).\n" +
            "• **Opérationnelle** : logiciels de gestion, paiements numériques, suivi des stocks.\n" +
            "• **Humaine et organisationnelle** : nouvelles compétences et méthodes, usage responsable des outils.",
          visualSchema: FIG.cinqDimensions,
          exercise: qcm(
            `${C}_p4_q3`,
            "Une quincaillerie adopte un logiciel qui met à jour ses stocks à chaque vente et accepte le paiement mobile. À quelle dimension de la transformation numérique ce changement appartient-il surtout ?",
            [
              "La dimension opérationnelle",
              "La dimension humaine et organisationnelle",
              "La dimension de la prise de décision",
              "La dimension de la relation client",
            ],
            0,
            "Les logiciels de gestion, le suivi des stocks et les paiements numériques réduisent les tâches manuelles : c’est la transformation opérationnelle.",
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'propriete',
          stepBadge: 'Lien',
          stepTheme: 'Une partie du tout',
          stepTitle: 'Relier marketing digital et transformation numérique',
          paragraphText:
            "Le marketing digital est une composante de la transformation numérique, pas son équivalent.\n" +
            "• **Marketing digital** : actions marketing et relation avec les publics (publicité en ligne, SEO, réseaux sociaux) pour attirer, convertir, fidéliser ; il peut démarrer par une simple campagne.\n" +
            "• **Transformation numérique** : toute l’organisation (outils commerciaux, financiers, opérationnels, organisationnels) ; elle demande une réflexion large sur les méthodes et les objectifs.\n" +
            "• **Lien** : le marketing digital peut servir de point de départ à une transformation plus globale.",
          exercise: vraiFaux(
            `${C}_p4_q4`,
            "Vrai ou faux : une entreprise qui lance sa première campagne de publicité sur un réseau social a, de ce seul fait, achevé sa transformation numérique.",
            false,
            "Une campagne relève du marketing digital ; la transformation numérique concerne toute l’organisation (outils, méthodes, compétences) et va bien au-delà.",
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'methode',
          stepBadge: 'Six étapes',
          stepTheme: 'Du diagnostic à la mesure',
          stepTitle: 'Conduire une transformation numérique',
          paragraphText:
            "Un projet réussi suit six étapes.\n" +
            "• **1. Diagnostic** : difficultés, besoins des clients, outils existants, ressources.\n" +
            "• **2. Objectifs** : par exemple augmenter les ventes ou réduire les délais de traitement des commandes.\n" +
            "• **3. Outils adaptés** : selon le budget, les besoins réels, la facilité d’usage et la sécurité.\n" +
            "• **4. Formation des équipes** : préparer les salariés aux nouveaux outils et méthodes.\n" +
            "• **5. Mise en œuvre progressive** : tester sur une activité limitée, corriger, puis étendre.\n" +
            "• **6. Mesure des résultats** : comparer avant et après, puis améliorer en continu.",
          visualSchema: FIG.sixEtapes,
          exercise: qcm(
            `${C}_p4_q5`,
            "Une pharmacie teste d’abord son nouveau système de commande en ligne sur une seule catégorie de produits, recueille les remarques et corrige les problèmes avant de l’étendre. Quelle étape applique-t-elle ?",
            [
              "Réaliser un diagnostic",
              "Former les équipes",
              "Mettre en œuvre progressivement",
              "Définir les objectifs",
            ],
            2,
            "Tester sur une activité limitée, recueillir les retours et corriger avant un déploiement plus large : c’est la mise en œuvre progressive (étape 5).",
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'exemple',
          stepBadge: 'Étude de cas',
          stepTheme: 'Problème, solution, indicateur',
          stepTitle: 'Associer chaque solution à un indicateur',
          paragraphText:
            "Dans un projet, chaque solution numérique se suit avec un indicateur.\n" +
            "• **Faible visibilité** → publications régulières sur les réseaux sociaux → portée et visites du profil.\n" +
            "• **Peu de commandes à distance** → catalogue en ligne et prise de commande → nombre de commandes reçues.\n" +
            "• **Erreurs de stock** → outil partagé de suivi → nombre d’erreurs de stock.\n" +
            "• **Réclamations mal suivies** → outil de centralisation → délai moyen de réponse.\n" +
            "• **Faible fidélisation** → programme de fidélité → taux de réachat.",
          visualSchema: FIG.indicateurs,
          exercise: trou(
            `${C}_p4_q6`,
            "Pour savoir si un programme de fidélité fonctionne, l’indicateur le plus adapté est le taux de ___.",
            ['réachat', 'clics', 'rebond', 'impression'],
            0,
            "Un programme de fidélité vise à faire revenir les clients : on le juge sur le taux de réachat.",
          ),
        },
        relierStep(
          7,
          'les notions de transformation',
          "Les exemples aident à classer les notions.\nAvant de continuer, vérifie que tu sais relier chaque exemple à la notion qu’il illustre, de tête.",
          relier(
            `${C}_p4_relier`,
            "Transformation numérique : relie chaque exemple à la notion ou à la dimension qu’il illustre.",
            [
              ['Scanner une facture papier', 'Numérisation'],
              ['Automatiser la facturation', 'Digitalisation des processus'],
              ['Boutique + vente en ligne + livraison', 'Transformation numérique'],
              ['Un CRM qui organise les relances', 'Dimension relation client'],
            ],
            "Scanner, c’est numériser ; automatiser une activité, c’est la digitaliser ; changer tout le modèle, c’est la transformation numérique ; le CRM relève de la relation client.",
          ),
        ),
      ],
    }),
  ],
};
