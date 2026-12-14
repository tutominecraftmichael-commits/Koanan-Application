import type { CurriculumChapter } from '../../../../lib/curriculum/types';
import { makePoint, qcm, relier, relierStep, trou, vraiFaux } from './_helpers';
import { chaines, echanges, entonnoir, etoile, matrice, processus, pyramide } from './_figures';

const C = 'lmd_entd_l2_marketing_digital_ch2';

// Schémas dessinés par le code : contenu de la carte, jamais les données de la question.
const FIG = {
  inbound: echanges(
    'Interrompre ou attirer ?',
    'La publicité classique interrompt le public ; l’inbound suscite l’intérêt pour que le client découvre lui-même l’entreprise.',
    [
      { titre: 'Publicité classique : l’entreprise interrompt', gauche: 'Entreprise', droite: 'Public', aller: 'message imposé', couleurs: ['slate', 'slate'] },
      { titre: 'Inbound : le client vient de lui-même', gauche: 'Client\npotentiel', droite: 'Entreprise', aller: 'trouve un contenu utile', couleurs: ['orange', 'blue'] },
    ],
  ),
  persona: matrice('Les quatre rubriques du buyer persona', 'Le persona est un profil imaginé du client idéal ; il sert à écrire des contenus qui répondent à ses vraies préoccupations.', {
    topLeft: { title: 'Identité', items: ['âge', 'situation professionnelle', 'localisation'], color: 'blue' },
    topRight: { title: 'Besoins', items: ['attentes', 'difficultés rencontrées'], color: 'green' },
    bottomLeft: { title: 'Comportement', items: ['recherche d’information', 'critères de décision d’achat'], color: 'violet' },
    bottomRight: { title: 'Freins', items: ['objections', 'obstacles à l’achat'], color: 'orange' },
  }),
  contenus: etoile(
    'Les formats de contenu',
    'Quel que soit le format, le contenu doit être pertinent, compréhensible, fiable et adapté au niveau du public.',
    'Contenu à\nvaleur ajoutée',
    [
      { label: 'Articles\nde blog', color: 'blue' },
      { label: 'Vidéos\nexplicatives', color: 'violet' },
      { label: 'Infographies', color: 'orange' },
      { label: 'Livres blancs\net guides', color: 'green' },
      { label: 'Études de cas', color: 'slate' },
      { label: 'Podcasts', color: 'blue' },
      { label: 'Webinaires', color: 'violet' },
      { label: 'Newsletters', color: 'orange' },
    ],
    'green',
  ),
  reseaux: chaines(
    'Un réseau social, deux usages',
    'Le réseau n’est ni inbound ni outbound par nature : c’est l’usage qui décide.',
    ['Usage', 'Exemples', 'Stratégie'],
    [
      ['Attirer et\ndialoguer', 'conseils, témoignages,\nréponses, directs', 'Inbound'],
      ['Pousser une offre\nvers une audience', 'publicités payantes\nciblées', 'Outbound'],
    ],
    ['slate', 'blue', 'violet'],
  ),
  atterrissage: processus('Du contenu au prospect', 'Le bouton d’appel à l’action mène à une page dédiée à une seule offre ; le formulaire transforme le visiteur en prospect, dans le respect des données personnelles.', {
    direction: 'vertical',
    steps: [
      { label: 'Le visiteur lit un contenu', sublabel: 'article, vidéo, publication', kind: 'start', color: 'slate' },
      { label: 'Appel à l’action (CTA)', sublabel: 'une seule action claire et visible', kind: 'process', color: 'orange' },
      { label: 'Page d’atterrissage', sublabel: 'l’offre et ses bénéfices', kind: 'process', color: 'blue' },
      { label: 'Formulaire court', sublabel: 'information, consentement si nécessaire', kind: 'process', color: 'violet' },
      { label: 'Le visiteur devient prospect', kind: 'end', color: 'green' },
    ],
  }),
  nurturing: processus('Entretenir le prospect pas à pas', 'Des contenus de plus en plus proches de la décision, sans pousser trop tôt à l’achat.', {
    direction: 'vertical',
    steps: [
      { label: 'Le prospect découvre l’entreprise', sublabel: 'il compare, veut comprendre, évalue le prix', kind: 'start', color: 'slate' },
      { label: 'Conseils pratiques, guides détaillés', kind: 'process', color: 'blue' },
      { label: 'Études de cas, démonstrations, témoignages', kind: 'process', color: 'violet' },
      { label: 'Informations commerciales', kind: 'process', color: 'orange' },
      { label: 'Le prospect est prêt à décider', kind: 'end', color: 'green' },
    ],
  }),
  quatreEtapes: entonnoir(
    'Les quatre étapes de l’inbound',
    'Chaque étape fait passer une partie du public à l’étage suivant ; en pratique, le parcours n’est pas toujours linéaire.',
    [{ label: 'Inconnus' }, { label: 'Visiteurs' }, { label: 'Prospects' }, { label: 'Clients' }, { label: 'Clients fidèles' }],
    [
      { apres: 0, text: '1. Attirer\nSEO, articles, vidéos' },
      { apres: 1, text: '2. Convertir\nformulaires, guides' },
      { apres: 2, text: '3. Conclure\nsuivi, démonstrations' },
      { apres: 3, text: '4. Fidéliser\nservice, newsletters' },
    ],
  ),
  mesures: pyramide('Trois familles d’indicateurs', 'Chaque taux de conversion = effectif de l’étape suivante ÷ effectif de l’étape précédente × 100.', {
    style: 'stack',
    layers: [
      { badge: '1', title: 'Trafic', subtitle: 'visiteurs du site, trafic venant des moteurs', color: 'blue' },
      { badge: '2', title: 'Conversion', subtitle: 'visiteurs → prospects, nombre de prospects, prospects → clients', color: 'violet' },
      { badge: '3', title: 'Valeur', subtitle: 'coût d’acquisition, chiffre d’affaires, fidélisation', color: 'green' },
    ],
  }),
  outils: etoile(
    'La boîte à outils de l’inbound',
    'Chaque outil a son rôle : attirer, entretenir la relation, suivre les contacts ou mesurer.',
    'Outils de\nl’inbound',
    [
      { label: 'Site Internet', color: 'blue' },
      { label: 'Blog', color: 'violet' },
      { label: 'SEO', color: 'green' },
      { label: 'Réseaux\nsociaux', color: 'orange' },
      { label: 'Email\nmarketing', color: 'blue' },
      { label: 'CRM', color: 'violet' },
      { label: 'Marketing\nautomation', color: 'green' },
      { label: 'Outils\nd’analyse', color: 'slate' },
    ],
  ),
  outbound: echanges(
    'Qui fait le premier pas ?',
    'En inbound, le prospect découvre l’entreprise ; en outbound, l’entreprise va activement à sa rencontre.',
    [
      { titre: 'Inbound : le prospect vient', gauche: 'Prospect', droite: 'Entreprise', aller: 'contenu, recherche', couleurs: ['orange', 'blue'] },
      { titre: 'Outbound : l’entreprise va vers lui', gauche: 'Entreprise', droite: 'Prospect', aller: 'publicité, appel, e-mail', couleurs: ['blue', 'orange'] },
    ],
  ),
  principes: pyramide('Les six principes de l’outbound', 'Du choix de la cible jusqu’au suivi des résultats.', {
    style: 'stack',
    layers: [
      { badge: '1', title: 'Ciblage', subtitle: 'âge, lieu, intérêts, secteur, fonction du décideur…', color: 'blue' },
      { badge: '2', title: 'Message', subtitle: 'clair, convaincant, adapté', color: 'violet' },
      { badge: '3', title: 'Prospection directe', subtitle: 'téléphone, face-à-face, e-mail, salons', color: 'orange' },
      { badge: '4', title: 'Répétition', subtitle: 'aide à mémoriser ; l’excès lasse', color: 'slate' },
      { badge: '5', title: 'Incitation à l’action', color: 'green' },
      { badge: '6', title: 'Suivi des performances', color: 'blue' },
    ],
  }),
  canaux: etoile(
    'Les six canaux de l’outbound',
    'L’entreprise prend l’initiative du contact par l’un de ces canaux.',
    'Canaux de\nl’outbound',
    [
      { label: 'Publicité\ntraditionnelle', color: 'slate' },
      { label: 'Prospection\ntéléphonique', color: 'blue' },
      { label: 'Emailing\ncommercial', color: 'violet' },
      { label: 'Salons\net foires', color: 'orange' },
      { label: 'Publicité\nnumérique payante', color: 'green' },
      { label: 'Vente directe', color: 'blue' },
    ],
    'orange',
  ),
  usage: chaines(
    'Classer selon l’usage',
    'Le même moteur de recherche sert l’une ou l’autre stratégie : tout dépend de la manière de l’utiliser.',
    ['Action', 'Usage', 'Stratégie'],
    [
      ['Annonce payante\nsur un moteur', 'pousser une offre\nde façon proactive', 'Outbound'],
      ['Article optimisé\npour le référencement', 'être trouvé par\nl’internaute qui cherche', 'Inbound'],
    ],
    ['slate', 'blue', 'violet'],
  ),
  campagne: processus('Dérouler une campagne d’outbound', 'Six étapes ; la mesure sert à améliorer le ciblage, le message ou les canaux.', {
    direction: 'vertical',
    steps: [
      { label: '1. Objectifs', sublabel: 'ventes, rendez-vous, nouveau marché', kind: 'start', color: 'blue' },
      { label: '2. Cible', kind: 'process', color: 'blue' },
      { label: '3. Canaux', sublabel: 'les plus adaptés au public', kind: 'process', color: 'violet' },
      { label: '4. Message', sublabel: 'offre, avantages, action attendue', kind: 'process', color: 'violet' },
      { label: '5. Lancement', kind: 'process', color: 'orange' },
      { label: '6. Mesure et ajustement', kind: 'end', color: 'green' },
    ],
  }),
  comparer: pyramide('Inbound et outbound : quatre critères', 'Les deux stratégies servent le développement commercial, mais pas de la même façon.', {
    style: 'stack',
    layers: [
      { badge: '1', title: 'Logique', subtitle: 'inbound : attirer · outbound : aller vers le prospect', color: 'blue' },
      { badge: '2', title: 'Point de départ', subtitle: 'inbound : besoin du prospect · outbound : initiative de l’entreprise', color: 'violet' },
      { badge: '3', title: 'Délai', subtitle: 'inbound : progressif · outbound : parfois plus rapide', color: 'orange' },
      { badge: '4', title: 'Durée des effets', subtitle: 'inbound : longue · outbound : celle de la campagne', color: 'green' },
    ],
  }),
  avantagesLimites: matrice('Avantages et limites des deux stratégies', 'L’inbound est durable mais lent ; l’outbound est rapide et contrôlé, mais coûteux et parfois mal reçu.', {
    topLeft: { title: 'Inbound — avantages', items: ['prospects déjà intéressés', 'confiance, effets durables', 'aide à la fidélisation'], color: 'green' },
    topRight: { title: 'Outbound — avantages', items: ['visibilité rapide', 'contrôle du budget et du message', 'mesure assez directe'], color: 'green' },
    bottomLeft: { title: 'Inbound — limites', items: ['résultats parfois lents', 'contenus à produire sans cesse', 'dépendance aux algorithmes'], color: 'orange' },
    bottomRight: { title: 'Outbound — limites', items: ['coûts élevés, rejet si intrusif', 'effet qui s’arrête avec la campagne', 'contraintes réglementaires'], color: 'orange' },
  }),
  methode: processus('Choisir ou combiner : la méthode', 'Les indicateurs suivent les objectifs : pour gagner des clients, les vues ne suffisent pas.', {
    direction: 'vertical',
    steps: [
      { label: '1. Objectifs', sublabel: 'notoriété, prospects, ventes, fidélisation…', kind: 'start', color: 'blue' },
      { label: '2. Public cible', sublabel: 'comment il s’informe, décide, achète', kind: 'process', color: 'blue' },
      { label: '3. Budget et ressources', sublabel: 'argent, compétences, temps, outils', kind: 'process', color: 'violet' },
      { label: '4. Canaux adaptés', kind: 'process', color: 'violet' },
      { label: '5. Indicateurs liés aux objectifs', kind: 'process', color: 'orange' },
      { label: '6. Tester, mesurer, améliorer', kind: 'end', color: 'green' },
    ],
  }),
};

// ==========================================================================
// CHAPITRE 2 : STRATÉGIES D’INBOUND ET D’OUTBOUND MARKETING
// ==========================================================================
export const MARKETING_DIGITAL_CH2: CurriculumChapter = {
  id: C,
  subjectId: 'lmd_marketing_digital',
  gradeLevel: 'lmd_entd_l2',
  order: 2,
  title: 'Chapitre 2 — Stratégies d’inbound et d’outbound marketing',
  summary:
    "Marketing entrant (attirer par des contenus utiles) et marketing sortant (aller vers le prospect) : définitions, objectifs, principes, étapes, canaux, comparaison, avantages et limites, puis méthode pour choisir ou combiner les deux.",
  contentVersion: 2,
  source: 'ENTD L2 — Marketing digital, chapitre 2',
  points: [
    // ------------------------------------------------------------------------
    // P1 — Inbound : définition, objectifs, persona, contenus, SEO, réseaux
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C}_p1`,
      order: 1,
      title: 'L’inbound marketing : définition, objectifs et premiers principes',
      summary:
        "Définir l’inbound marketing, connaître ses cinq objectifs et ses premiers principes : buyer persona, contenus à valeur ajoutée, référencement naturel et réseaux sociaux.",
      conceptExplanation:
        "L’inbound marketing, ou marketing entrant, consiste à attirer des clients potentiels vers l’entreprise en leur proposant des contenus pertinents, utiles et adaptés à leurs besoins. Il part d’un constat : avant d’acheter, les consommateurs s’informent (moteurs de recherche, réseaux sociaux, blogs, vidéos, avis). L’entreprise cherche donc à être présente au bon endroit, au bon moment, avec le bon contenu. Au lieu d’interrompre le consommateur comme une publicité classique, elle suscite son intérêt pour qu’il la découvre lui-même.\n\n" +
        "Ses objectifs : a) attirer des visiteurs qualifiés (des personnes qui correspondent au profil des clients recherchés, pas seulement beaucoup de visiteurs) ; b) générer des prospects (un prospect est une personne ou une organisation susceptible de devenir cliente ; on obtient ses coordonnées ou son accord en échange d’un contenu utile : formulaire, guide à télécharger, newsletter, demande de devis, webinaire) ; c) convertir les prospects en clients (informations complémentaires, démonstrations, témoignages, offres adaptées) ; d) fidéliser (satisfaction, achats répétés, recommandations) ; e) renforcer la notoriété et la crédibilité en démontrant son expertise.\n\n" +
        "Premiers principes. La connaissance du client cible passe par le buyer persona, profil représentatif du client idéal : âge et situation professionnelle, localisation, besoins et attentes, difficultés, habitudes de recherche d’information, critères de décision, objections et freins à l’achat. La création de contenus à valeur ajoutée est centrale : le contenu informe, conseille, éduque, divertit ou aide à résoudre un problème (articles de blog, vidéos explicatives, infographies, livres blancs et guides, études de cas, podcasts, webinaires, newsletters, publications sociales) ; il doit être pertinent, compréhensible, fiable et adapté au niveau du public. Le référencement naturel (SEO) améliore la visibilité d’un site dans les résultats naturels des moteurs de recherche (mots-clés pertinents, contenus qui répondent aux questions, titres et descriptions optimisés, site rapide, liens internes clairs, liens venant de sites fiables) ; il génère du trafic sur le long terme, selon la concurrence et la qualité du site. Les réseaux sociaux diffusent les contenus, permettent d’interagir et de bâtir une communauté ; ils sont inbound quand ils attirent et accompagnent des personnes intéressées, outbound quand ils diffusent des publicités payantes ciblées.",
      keyRule:
        "L’inbound marketing ne pousse pas un message vers le client : il attire le client vers l’entreprise grâce à des contenus utiles, construits à partir d’un buyer persona.",
      workedExample: {
        title: 'Construire le buyer persona d’un logiciel de facturation',
        statement:
          "Une jeune entreprise vend un logiciel de facturation en ligne. Elle veut attirer des clients par des contenus utiles. Comment construire son buyer persona et quels contenus produire ?",
        methodSteps: [
          "Étape 1 : profil — responsable d’une petite entreprise de 5 à 20 salariés, qui fait encore ses factures à la main.",
          "Étape 2 : besoins et difficultés — gagner du temps, éviter les erreurs, suivre les impayés ; frein : peur d’un outil compliqué ou trop cher.",
          "Étape 3 : habitudes — cherche « modèle de facture » ou « relancer un client qui ne paie pas » sur un moteur de recherche.",
          "Étape 4 : contenus — un guide gratuit « réussir ses relances d’impayés », une vidéo de démonstration de 2 minutes, un article qui compare les coûts.",
        ],
        conclusion:
          "Le persona oriente chaque contenu : on répond aux vraies questions du client idéal, et le guide gratuit permet de recueillir ses coordonnées.",
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Attirer plutôt qu’interrompre',
          stepTitle: 'Définir l’inbound marketing',
          paragraphText:
            "L’inbound marketing (marketing entrant) attire les clients potentiels vers l’entreprise grâce à des contenus utiles.\n" +
            "• **Constat de départ** : les consommateurs s’informent avant d’acheter (moteurs, réseaux sociaux, blogs, vidéos, avis).\n" +
            "• **Principe** : être présent au bon endroit, au bon moment, avec le bon contenu.\n" +
            "• **Différence** : la publicité classique interrompt ; l’inbound suscite l’intérêt pour que le client découvre lui-même l’entreprise.",
          visualSchema: FIG.inbound,
          exercise: qcm(
            `${C}_p1_q1`,
            "Un cabinet comptable publie chaque semaine un article gratuit sur la déclaration des impôts des petites entreprises ; des lecteurs le contactent ensuite pour un devis. De quelle stratégie s’agit-il ?",
            [
              "D’outbound marketing, car le cabinet diffuse un message",
              "D’inbound marketing, car le client vient à l’entreprise attiré par un contenu utile",
              "De prospection téléphonique",
              "De publicité traditionnelle",
            ],
            1,
            "Le client découvre le cabinet par un contenu qui répond à sa question, puis le contacte lui-même : c’est l’inbound marketing.",
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'propriete',
          stepBadge: 'Objectifs',
          stepTheme: 'Cinq objectifs',
          stepTitle: 'Connaître les objectifs de l’inbound',
          paragraphText:
            "L’inbound poursuit cinq objectifs complémentaires.\n" +
            "• **Attirer des visiteurs qualifiés** : des personnes proches du profil recherché, pas seulement beaucoup de monde.\n" +
            "• **Générer des prospects** : obtenir coordonnées ou accord de contact contre un contenu utile.\n" +
            "• **Convertir** : transformer le prospect en client (démonstrations, témoignages, offres adaptées).\n" +
            "• **Fidéliser** : satisfaction, achats répétés, recommandations.\n" +
            "• **Notoriété et crédibilité** : démontrer son expertise par des contenus réguliers.",
          exercise: trou(
            `${C}_p1_q2`,
            "Une personne ou une organisation susceptible de devenir cliente s’appelle un ___.",
            ['prospect', 'persona', 'abonné', 'partenaire'],
            0,
            "Le prospect est un client potentiel ; le buyer persona, lui, est un profil type imaginé par l’entreprise.",
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'methode',
          stepBadge: 'Buyer persona',
          stepTheme: 'Le client idéal',
          stepTitle: 'Construire un buyer persona',
          paragraphText:
            "Tout commence par la connaissance du client cible, résumée dans un buyer persona (profil représentatif du client idéal).\n" +
            "• **Identité** : âge, situation professionnelle, localisation.\n" +
            "• **Besoins** : attentes et difficultés rencontrées.\n" +
            "• **Comportement** : habitudes de recherche d’information, critères de décision d’achat.\n" +
            "• **Freins** : objections et obstacles à l’achat.\n" +
            "Le persona permet d’écrire des contenus adaptés aux préoccupations réelles du client.",
          visualSchema: FIG.persona,
          exercise: qcm(
            `${C}_p1_q3`,
            "En préparant le buyer persona d’une auto-école, l’équipe note : « a peur de ne pas réussir le code du premier coup ». Dans quelle rubrique du persona cette information se range-t-elle ?",
            [
              "La localisation géographique",
              "Les objections et freins à l’achat",
              "La situation professionnelle",
              "Les habitudes de recherche d’information",
            ],
            1,
            "La peur d’échouer peut retenir la personne de s’inscrire : c’est un frein à l’achat, que les contenus devront rassurer.",
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'propriete',
          stepBadge: 'Contenus',
          stepTheme: 'Le cœur de l’inbound',
          stepTitle: 'Créer des contenus à valeur ajoutée',
          paragraphText:
            "Le contenu est l’élément central de l’inbound.\n" +
            "• **Son rôle** : informer, conseiller, éduquer, divertir ou aider à résoudre un problème.\n" +
            "• **Ses formats** : articles de blog, vidéos explicatives, infographies, livres blancs et guides pratiques, études de cas, podcasts, webinaires, newsletters, publications sociales.\n" +
            "• **Ses qualités** : pertinent, compréhensible, fiable, adapté au niveau de connaissance du public.",
          visualSchema: FIG.contenus,
          exercise: vraiFaux(
            `${C}_p1_q4`,
            "Vrai ou faux : en inbound marketing, un contenu doit avant tout vanter le produit, même s’il ne répond à aucune question du public.",
            false,
            "Un contenu inbound doit apporter une valeur réelle (informer, conseiller, aider à résoudre un problème) ; un simple éloge du produit n’attire pas un public qualifié.",
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'propriete',
          stepBadge: 'SEO',
          stepTheme: 'Être trouvé sur les moteurs',
          stepTitle: 'Le référencement naturel au service de l’inbound',
          paragraphText:
            "Le SEO (Search Engine Optimization) améliore la visibilité d’un site dans les résultats naturels des moteurs de recherche.\n" +
            "• **Pratiques** : mots-clés pertinents, contenus qui répondent aux questions, titres et descriptions optimisés, site rapide et agréable, liens internes clairs, liens venant de sites fiables.\n" +
            "• **Intérêt** : le site est découvert au moment où l’internaute cherche une information liée à l’offre.\n" +
            "• **Limite** : les résultats arrivent sur le long terme et dépendent de la concurrence, de la qualité du site et des contenus.",
          exercise: trou(
            `${C}_p1_q5`,
            "Le SEO peut générer du trafic sur le long ___, mais ses résultats dépendent de la concurrence et de la qualité du site.",
            ['terme', 'courrier', 'métrage', 'chemin'],
            0,
            "Le référencement naturel produit des effets progressifs et durables : on dit qu’il génère du trafic sur le long terme.",
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Réseaux sociaux : inbound ou outbound ?',
          stepTitle: 'Classer correctement les réseaux sociaux',
          paragraphText:
            "Un réseau social n’est ni inbound ni outbound par nature : tout dépend de l’usage.\n" +
            "• **Usage inbound** : publier des conseils, présenter les produits, partager des témoignages, répondre aux questions, organiser des directs, encourager les échanges.\n" +
            "• **Usage outbound** : diffuser des publicités payantes ciblées qui poussent une offre vers une audience.\n" +
            "Le choix du réseau (Facebook, Instagram, LinkedIn, TikTok, YouTube) dépend du public cible et des objectifs.",
          visualSchema: FIG.reseaux,
          exercise: qcm(
            `${C}_p1_q6`,
            "Une salle de sport achète une publicité payante qui s’affiche dans le fil d’actualité de femmes de 25 à 40 ans de sa ville. Comment classer cette action ?",
            [
              "Inbound, car elle a lieu sur un réseau social",
              "Outbound, car elle pousse une publicité payante ciblée vers une audience",
              "Ni l’un ni l’autre, car c’est du SEO",
              "Inbound, car l’audience est ciblée",
            ],
            1,
            "Sur un réseau social, la publicité payante ciblée qui pousse une offre relève de l’outbound ; les publications utiles qui attirent les personnes intéressées relèvent de l’inbound.",
          ),
        },
        relierStep(
          7,
          'l’inbound marketing',
          "Chaque notion de l’inbound a un rôle précis.\nAvant de continuer, vérifie que tu sais relier chaque notion à sa définition, de tête.",
          relier(
            `${C}_p1_relier`,
            "Inbound marketing : relie chaque notion à sa définition.",
            [
              ['Buyer persona', 'Profil type du client idéal'],
              ['Prospect', 'Personne susceptible de devenir cliente'],
              ['Visiteur qualifié', 'Visiteur proche du profil recherché'],
              ['SEO', 'Visibilité dans les résultats naturels'],
            ],
            "Le buyer persona est un profil imaginé, le prospect un client potentiel réel, le visiteur qualifié correspond au profil recherché, et le SEO travaille la visibilité dans les résultats naturels.",
          ),
        ),
      ],
    }),

    // ------------------------------------------------------------------------
    // P2 — Inbound : conversion, nurturing, mesure, 4 étapes, outils
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C}_p2`,
      order: 2,
      title: 'L’inbound marketing : conversion, lead nurturing et quatre étapes',
      summary:
        "Convertir les visiteurs avec un appel à l’action et une page d’atterrissage, entretenir les prospects (lead nurturing), mesurer les résultats et suivre les quatre étapes attirer, convertir, conclure, fidéliser.",
      conceptExplanation:
        "Attirer des visiteurs ne suffit pas : il faut leur proposer de poursuivre la relation. On utilise pour cela des appels à l’action (Call to Action, CTA) qui invitent à une action précise : télécharger un guide, s’inscrire à une formation, demander un devis, réserver une démonstration, s’abonner à une newsletter. Une page d’atterrissage (landing page) présente une offre précise et comporte un formulaire pour recueillir les informations nécessaires, dans le respect de la protection des données personnelles.\n\n" +
        "Le lead nurturing consiste à entretenir la relation avec les prospects par des contenus adaptés à leur niveau de maturité. Un prospect qui découvre l’entreprise n’est pas forcément prêt à acheter : il compare, veut comprendre le produit ou évaluer le prix. On lui transmet progressivement conseils pratiques, guides détaillés, études de cas, démonstrations, témoignages et informations commerciales, sans le pousser prématurément à l’achat.\n\n" +
        "La mesure et l’optimisation reposent sur des indicateurs : visiteurs du site, trafic venant des moteurs de recherche, taux de conversion des visiteurs en prospects, nombre de prospects, coût d’acquisition client, taux de conversion des prospects en clients, chiffre d’affaires généré, taux de fidélisation. L’analyse permet d’améliorer contenus, pages et parcours d’achat.\n\n" +
        "Les quatre étapes de l’inbound : 1) Attirer — générer du trafic qualifié (SEO, articles, vidéos, réseaux sociaux) ; 2) Convertir — transformer les visiteurs en prospects (formulaires, pages d’atterrissage, guides téléchargeables, demandes de devis) ; 3) Conclure — transformer les prospects en clients (suivi commercial, démonstrations, offres personnalisées, lead nurturing) ; 4) Fidéliser et satisfaire — maintenir une relation durable (service client, conseils après-vente, newsletters, programmes de fidélité). En pratique, le parcours n’est pas toujours linéaire.\n\n" +
        "Les outils : site Internet (présenter l’entreprise et ses offres), blog (contenus informatifs), SEO (visibilité dans les moteurs), réseaux sociaux (diffuser et interagir), email marketing (entretenir la relation avec les contacts consentants), CRM (centraliser et suivre les informations sur prospects et clients), marketing automation (automatiser certaines communications et tâches), outils d’analyse (mesurer trafic, conversions et performances). Le choix dépend des ressources, du secteur et du comportement des clients.",
      keyRule:
        "Attirer → convertir → conclure → fidéliser : chaque étape a ses outils, et un prospect pas encore prêt à acheter s’accompagne par le lead nurturing, pas par la pression.",
      workedExample: {
        title: 'Calculer les taux de l’entonnoir inbound',
        statement:
          "En un mois, le blog d’une école de couture reçoit 2 500 visiteurs. 125 téléchargent le guide gratuit en laissant leur adresse, et 25 de ces prospects s’inscrivent à une formation. Calculer le taux de conversion des visiteurs en prospects puis celui des prospects en clients.",
        methodSteps: [
          "Visiteurs → prospects : 125 ÷ 2 500 × 100 = 5 %.",
          "Prospects → clients : 25 ÷ 125 × 100 = 20 %.",
          "Lecture : l’étape « attirer » fournit beaucoup de visiteurs ; l’étape « convertir » en retient 5 % ; l’étape « conclure » transforme un prospect sur cinq.",
        ],
        conclusion:
          "Chaque taux mesure une étape : pour progresser, l’école peut améliorer son appel à l’action (étape convertir) ou son suivi des prospects (étape conclure).",
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'CTA',
          stepTheme: 'Inviter à l’action',
          stepTitle: 'Utiliser un appel à l’action',
          paragraphText:
            "Un visiteur qui repart sans rien laisser est perdu : il faut l’inviter à agir.\n" +
            "• **CTA (Call to Action)** : bouton ou message qui invite à une action précise.\n" +
            "• **Exemples** : télécharger un guide, s’inscrire à une formation, demander un devis, réserver une démonstration, s’abonner à une newsletter.\n" +
            "• **Bon CTA** : une seule action claire, visible, qui correspond à ce que la personne cherche.",
          exercise: trou(
            `${C}_p2_q1`,
            "Le bouton « Recevez notre guide gratuit » placé à la fin d’un article est un appel à l’___.",
            ['action', 'offre', 'avis', 'achat'],
            0,
            "Un message qui invite l’internaute à réaliser une action précise est un appel à l’action, ou CTA.",
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'definition',
          stepBadge: 'Landing page',
          stepTheme: 'Une page, une offre',
          stepTitle: 'Comprendre la page d’atterrissage',
          paragraphText:
            "Le CTA mène souvent vers une page d’atterrissage (landing page).\n" +
            "• **Rôle** : présenter une offre précise et recueillir les informations utiles grâce à un formulaire.\n" +
            "• **Contenu** : l’offre, ses bénéfices, un formulaire court.\n" +
            "• **Règle** : la collecte de données respecte la protection des données personnelles (information de la personne, consentement si nécessaire).",
          visualSchema: FIG.atterrissage,
          exercise: qcm(
            `${C}_p2_q2`,
            "Quelle est la fonction principale d’une page d’atterrissage dans une stratégie inbound ?",
            [
              "Afficher toutes les pages du site en même temps",
              "Présenter une offre précise et recueillir des informations par un formulaire",
              "Remplacer le service client",
              "Stocker les sauvegardes du site",
            ],
            1,
            "La landing page est dédiée à une offre précise (guide, démonstration, inscription) et comporte un formulaire qui transforme le visiteur en prospect.",
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'methode',
          stepBadge: 'Lead nurturing',
          stepTheme: 'Faire mûrir le prospect',
          stepTitle: 'Entretenir les prospects',
          paragraphText:
            "Le lead nurturing entretient la relation avec les prospects selon leur niveau de maturité.\n" +
            "• **Pourquoi** : un prospect qui découvre l’entreprise compare encore, veut comprendre le produit ou évaluer le prix.\n" +
            "• **Comment** : lui envoyer progressivement conseils pratiques, guides détaillés, études de cas, démonstrations, témoignages, informations commerciales.\n" +
            "• **Esprit** : l’aider à avancer dans sa réflexion sans le pousser trop tôt à l’achat.",
          visualSchema: FIG.nurturing,
          exercise: vraiFaux(
            `${C}_p2_q3`,
            "Vrai ou faux : le lead nurturing consiste à appeler le prospect tous les jours jusqu’à ce qu’il achète.",
            false,
            "Le lead nurturing accompagne le prospect avec des contenus adaptés à sa maturité, sans le pousser prématurément ; la pression répétée en est le contraire.",
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'methode',
          stepBadge: 'Quatre étapes',
          stepTheme: 'Attirer, convertir, conclure, fidéliser',
          stepTitle: 'Suivre les quatre étapes de l’inbound',
          paragraphText:
            "L’inbound structure le parcours du prospect en quatre étapes.\n" +
            "• **1. Attirer** : générer du trafic qualifié (SEO, articles, vidéos, réseaux sociaux).\n" +
            "• **2. Convertir** : transformer les visiteurs en prospects (formulaires, landing pages, guides, devis).\n" +
            "• **3. Conclure** : transformer les prospects en clients (suivi commercial, démonstrations, offres personnalisées, lead nurturing).\n" +
            "• **4. Fidéliser et satisfaire** : relation durable (service client, conseils après-vente, newsletters, fidélité).\n" +
            "En pratique, le parcours n’est pas toujours linéaire.",
          visualSchema: FIG.quatreEtapes,
          exercise: qcm(
            `${C}_p2_q4`,
            "Une agence de voyages propose une visioconférence personnalisée aux prospects qui ont déjà téléchargé sa brochure, pour finaliser leur réservation. À quelle étape de l’inbound se situe cette action ?",
            ['Attirer', 'Convertir', 'Conclure', 'Fidéliser'],
            2,
            "Le prospect est déjà identifié (brochure téléchargée) ; la démonstration personnalisée vise à le transformer en client : c’est l’étape « conclure ».",
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'methode',
          stepBadge: 'Mesure',
          stepTheme: 'Les taux de l’entonnoir',
          stepTitle: 'Mesurer les performances de l’inbound',
          paragraphText:
            "L’inbound se pilote avec des indicateurs suivis régulièrement.\n" +
            "• **Trafic** : visiteurs du site, trafic venant des moteurs de recherche.\n" +
            "• **Conversion** : taux de conversion des visiteurs en prospects, nombre de prospects, taux de conversion des prospects en clients.\n" +
            "• **Valeur** : coût d’acquisition client, chiffre d’affaires généré, taux de fidélisation.\n" +
            "Chaque taux de conversion se calcule en divisant l’effectif de l’étape suivante par celui de l’étape précédente, puis en multipliant par 100.",
          visualSchema: FIG.mesures,
          exercise: qcm(
            `${C}_p2_q5`,
            "Un site de recettes reçoit 8 000 visiteurs dans le mois ; 320 s’abonnent à sa newsletter. Quel est le taux de conversion des visiteurs en prospects ?",
            ['0,4 %', '2,5 %', '4 %', '25 %'],
            2,
            "Taux = 320 ÷ 8 000 × 100 = 4 %.",
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'propriete',
          stepBadge: 'Outils',
          stepTheme: 'Site, blog, CRM, automation…',
          stepTitle: 'Connaître les outils de l’inbound',
          paragraphText:
            "Huit outils servent l’inbound.\n" +
            "• **Site Internet** : présenter l’entreprise et ses offres. **Blog** : publier des contenus informatifs.\n" +
            "• **SEO** : visibilité dans les moteurs. **Réseaux sociaux** : diffuser et interagir.\n" +
            "• **Email marketing** : entretenir la relation avec les contacts consentants.\n" +
            "• **CRM** : centraliser et suivre les informations sur prospects et clients.\n" +
            "• **Marketing automation** : automatiser certaines communications et tâches.\n" +
            "• **Outils d’analyse** : mesurer trafic, conversions et performances.",
          visualSchema: FIG.outils,
          exercise: trou(
            `${C}_p2_q6`,
            "L’outil qui centralise et suit les informations sur les prospects et les clients s’appelle le ___.",
            ['CRM', 'SEO', 'blog', 'CTA'],
            0,
            "Le CRM (gestion de la relation client) centralise les informations et l’historique des prospects et clients.",
          ),
        },
        relierStep(
          7,
          'les étapes de l’inbound',
          "Chaque étape a ses outils typiques.\nAvant de continuer, vérifie que tu sais relier chaque étape à un moyen qui la sert, de tête.",
          relier(
            `${C}_p2_relier`,
            "Les quatre étapes de l’inbound : relie chaque étape à un moyen typique.",
            [
              ['Attirer', 'Articles optimisés pour le SEO'],
              ['Convertir', 'Formulaire et guide téléchargeable'],
              ['Conclure', 'Démonstration et offre personnalisée'],
              ['Fidéliser', 'Conseils après-vente et programme de fidélité'],
            ],
            "Attirer passe par le SEO et les contenus, convertir par les formulaires et guides, conclure par les démonstrations et offres, fidéliser par l’après-vente et la fidélité.",
          ),
        ),
      ],
    }),

    // ------------------------------------------------------------------------
    // P3 — Outbound
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C}_p3`,
      order: 3,
      title: 'L’outbound marketing : principes, canaux et campagne',
      summary:
        "Définir l’outbound marketing, connaître ses objectifs, ses six principes, ses six canaux et les six étapes d’une campagne.",
      conceptExplanation:
        "L’outbound marketing, ou marketing sortant, est une stratégie dans laquelle l’entreprise prend l’initiative de communiquer avec des personnes ou des organisations pour promouvoir ses produits ou services. Elle diffuse son message vers un public cible par la publicité, le démarchage téléphonique, le courrier commercial, l’emailing ou la prospection directe. Contrairement à l’inbound, où le prospect découvre l’entreprise par un contenu ou une recherche, l’outbound va activement à la rencontre des prospects.\n\n" +
        "Objectifs : a) accroître rapidement la notoriété ; b) générer des ventes à court terme (promotions, appels, offres limitées) ; c) identifier et contacter des prospects précis (en B2B, business to business, repérer des organisations selon des critères puis contacter les décideurs) ; d) lancer un nouveau produit ou service ; e) développer un portefeuille de clients.\n\n" +
        "Principes : le ciblage du public (âge, localisation, centres d’intérêt, comportements d’achat, catégorie socioprofessionnelle, secteur, taille de l’entreprise, fonction du décideur, budget) limite les dépenses inutiles ; le message commercial met en avant avantages, problème résolu, prix et promotions, caractéristiques, bénéfices économiques, disponibilité, invitation à agir ; il doit être clair, convaincant et adapté ; la prospection directe (téléphone, face-à-face, e-mail, LinkedIn, salons et foires, rendez-vous avec des décideurs) est très utile en B2B quand les clients potentiels sont peu nombreux et identifiables, dans le respect des règles de prospection et de protection des données ; la répétition du message renforce la mémorisation, mais l’excès lasse et nuit à l’image ; l’incitation à l’action (acheter maintenant, appeler un conseiller, demander un devis, profiter d’une promotion, réserver une démonstration, visiter un point de vente) rend la campagne mesurable ; le suivi des performances (personnes touchées, appels, taux de réponse, rendez-vous, taux de conversion, coût par prospect, coût d’acquisition, chiffre d’affaires, retour sur investissement) évalue la rentabilité.\n\n" +
        "Canaux : publicité traditionnelle (télévision, radio, presse, affiches), prospection téléphonique, emailing commercial, salons et foires, publicité numérique payante (annonces sur moteurs de recherche, publicités sur réseaux sociaux, bannières), vente directe. La distinction inbound/outbound dépend de l’usage du canal, pas du canal seul : une annonce payante diffusée de façon proactive est outbound, un article optimisé pour le référencement naturel est inbound.\n\n" +
        "Une campagne suit six étapes : définir les objectifs, identifier la cible, choisir les canaux, élaborer le message, lancer la campagne, mesurer et ajuster.",
      keyRule:
        "En outbound, c’est l’entreprise qui va vers le prospect : sa réussite dépend d’abord du ciblage, puis d’un message clair avec un appel à l’action mesurable.",
      workedExample: {
        title: 'Monter une campagne de prospection B2B',
        statement:
          "Une entreprise qui vend des fontaines à eau pour bureaux veut signer de nouveaux contrats avec des entreprises de plus de 30 salariés. Décrire sa campagne d’outbound en six étapes et dire comment mesurer son succès.",
        methodSteps: [
          "1. Objectif : signer 15 nouveaux contrats en trois mois.",
          "2. Cible : entreprises de plus de 30 salariés ; décideur visé : responsable des services généraux.",
          "3. Canaux : prospection téléphonique, puis e-mail de confirmation et visite.",
          "4. Message : eau fraîche sans corvée de bidons, entretien inclus, essai gratuit d’un mois.",
          "5. Lancement : appels selon un calendrier, relances des prospects intéressés.",
          "6. Mesure : nombre d’appels, taux de réponse, rendez-vous obtenus, essais installés, contrats signés, coût d’acquisition par contrat.",
        ],
        conclusion:
          "L’entreprise prend l’initiative du contact auprès d’une cible précise et juge la campagne sur les contrats signés et leur coût, pas sur le nombre d’appels.",
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Aller vers le prospect',
          stepTitle: 'Définir l’outbound marketing',
          paragraphText:
            "L’outbound marketing (marketing sortant) : l’entreprise prend l’initiative de communiquer avec des personnes ou des organisations.\n" +
            "• **Moyens** : publicité, démarchage téléphonique, courrier commercial, emailing, prospection directe.\n" +
            "• **Différence avec l’inbound** : en inbound, le prospect découvre l’entreprise par un contenu ou une recherche ; en outbound, l’entreprise va activement à sa rencontre.",
          visualSchema: FIG.outbound,
          exercise: trou(
            `${C}_p3_q1`,
            "L’outbound marketing est aussi appelé marketing ___.",
            ['sortant', 'entrant', 'viral', 'mobile'],
            0,
            "Outbound = marketing sortant (l’entreprise va vers le prospect) ; inbound = marketing entrant (le prospect vient à l’entreprise).",
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'propriete',
          stepBadge: 'Objectifs',
          stepTheme: 'Rapidité et prospection',
          stepTitle: 'Connaître les objectifs de l’outbound',
          paragraphText:
            "L’outbound vise surtout des résultats rapides et une prospection active.\n" +
            "• **Notoriété rapide** : diffuser une publicité auprès d’un grand nombre de personnes.\n" +
            "• **Ventes à court terme** : promotions, appels, offres limitées.\n" +
            "• **Prospects précis** : en B2B (business to business), repérer des organisations puis contacter leurs décideurs.\n" +
            "• **Lancement** d’un nouveau produit et **développement** du portefeuille de clients.",
          exercise: qcm(
            `${C}_p3_q2`,
            "Que signifie le sigle B2B souvent utilisé en prospection commerciale ?",
            [
              "Business to Business : une entreprise vend à d’autres entreprises",
              "Buy to Benefit : acheter pour revendre",
              "Brand to Buyer : la marque parle au consommateur final",
              "Back to Basics : revenir au marketing traditionnel",
            ],
            0,
            "B2B signifie Business to Business : la cible est constituée d’organisations et de leurs décideurs.",
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'methode',
          stepBadge: 'Principes',
          stepTheme: 'Ciblage, message, répétition',
          stepTitle: 'Appliquer les principes de l’outbound',
          paragraphText:
            "Six principes guident l’outbound.\n" +
            "• **Ciblage** : âge, localisation, intérêts, comportements, catégorie socioprofessionnelle, secteur, taille de l’entreprise, fonction du décideur, budget.\n" +
            "• **Message** : avantages, problème résolu, prix, bénéfices, disponibilité ; clair, convaincant, adapté.\n" +
            "• **Prospection directe** : téléphone, face-à-face, e-mail, LinkedIn, salons, rendez-vous.\n" +
            "• **Répétition** : renforce la mémorisation, mais l’excès lasse.\n" +
            "• **Incitation à l’action** et **suivi des performances**.",
          visualSchema: FIG.principes,
          exercise: vraiFaux(
            `${C}_p3_q3`,
            "Vrai ou faux : en outbound, plus on répète une publicité, mieux c’est, sans aucun risque pour l’image de l’entreprise.",
            false,
            "La répétition aide à mémoriser, mais une répétition excessive provoque de la lassitude et peut nuire à l’image de l’entreprise.",
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'propriete',
          stepBadge: 'Canaux',
          stepTheme: 'Six canaux',
          stepTitle: 'Connaître les canaux de l’outbound',
          paragraphText:
            "L’outbound utilise six grands canaux.\n" +
            "• **Publicité traditionnelle** : télévision, radio, presse, affiches et panneaux.\n" +
            "• **Prospection téléphonique** : présenter l’offre, qualifier le besoin, obtenir un rendez-vous.\n" +
            "• **Emailing commercial** : offres envoyées à des destinataires ciblés, dans le respect des règles.\n" +
            "• **Salons et foires** : présenter les produits, rencontrer des prospects, nouer des partenariats.\n" +
            "• **Publicité numérique payante** : annonces sur moteurs, publicités sur réseaux sociaux, bannières.\n" +
            "• **Vente directe** : en magasin, en visite ou en rendez-vous.",
          visualSchema: FIG.canaux,
          exercise: qcm(
            `${C}_p3_q4`,
            "Un fabricant de matériel agricole loue un stand dans une grande foire pour présenter ses machines et rencontrer des acheteurs. Quel canal outbound utilise-t-il ?",
            [
              "L’emailing commercial",
              "Les salons et foires commerciales",
              "La publicité numérique payante",
              "Le référencement naturel",
            ],
            1,
            "Tenir un stand pour présenter ses produits et rencontrer des prospects, c’est le canal des salons et foires commerciales.",
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'L’usage décide',
          stepTitle: 'Classer selon l’usage, pas selon le canal',
          paragraphText:
            "Le même canal peut servir l’une ou l’autre stratégie.\n" +
            "• **Annonce payante sur un moteur de recherche**, diffusée de façon proactive pour pousser une offre : outbound.\n" +
            "• **Article optimisé pour le référencement naturel**, trouvé par l’internaute qui cherche : inbound.\n" +
            "• **Règle** : la distinction dépend de la manière dont le canal est utilisé, et non du canal seul.",
          visualSchema: FIG.usage,
          exercise: trou(
            `${C}_p3_q5`,
            "La distinction entre inbound et outbound dépend surtout de l’___ du canal, et non du canal lui-même.",
            ['usage', 'âge', 'adresse', 'auteur'],
            0,
            "Un même canal peut être inbound ou outbound : c’est la manière de l’utiliser (attirer ou pousser) qui décide.",
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'methode',
          stepBadge: 'Campagne',
          stepTheme: 'Six étapes',
          stepTitle: 'Dérouler une campagne d’outbound',
          paragraphText:
            "Une campagne efficace se déroule en six étapes.\n" +
            "• **1. Objectifs** : ventes, promotion d’un produit, rendez-vous, nouveau marché.\n" +
            "• **2. Cible** : caractéristiques des personnes ou organisations à contacter.\n" +
            "• **3. Canaux** : les moyens les plus adaptés au public.\n" +
            "• **4. Message** : l’offre, ses avantages, l’action attendue.\n" +
            "• **5. Lancement** : diffuser ou démarcher.\n" +
            "• **6. Mesure et ajustement** : améliorer ciblage, message ou canaux.",
          visualSchema: FIG.campagne,
          exercise: qcm(
            `${C}_p3_q6`,
            "Après un mois de démarchage, une entreprise constate que ses appels aboutissent peu et décide de mieux sélectionner les entreprises appelées. Quelle étape de la campagne applique-t-elle ?",
            [
              "Définir les objectifs",
              "Élaborer le message",
              "Lancer la campagne",
              "Mesurer et ajuster",
            ],
            3,
            "Analyser les résultats puis améliorer le ciblage, le message ou les canaux : c’est la dernière étape, mesurer et ajuster.",
          ),
        },
        relierStep(
          7,
          'les canaux de l’outbound',
          "Chaque canal outbound a sa façon d’aller vers le prospect.\nAvant de continuer, vérifie que tu sais relier chaque canal à sa description, de tête.",
          relier(
            `${C}_p3_relier`,
            "Outbound marketing : relie chaque canal à sa description.",
            [
              ['Prospection téléphonique', 'Appeler pour qualifier le besoin'],
              ['Emailing commercial', 'Offres envoyées à des destinataires ciblés'],
              ['Vente directe', 'Présentation en visite ou en magasin'],
              ['Publicité traditionnelle', 'Télévision, radio, presse, affiches'],
            ],
            "Le téléphone sert à qualifier le besoin et obtenir un rendez-vous, l’emailing envoie des offres ciblées, la vente directe présente l’offre en face-à-face, la publicité traditionnelle passe par les médias classiques.",
          ),
        ),
      ],
    }),

    // ------------------------------------------------------------------------
    // P4 — Comparaison et choix
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C}_p4`,
      order: 4,
      title: 'Comparer, choisir et combiner inbound et outbound',
      summary:
        "Comparer les deux stratégies, connaître leurs avantages et limites, savoir quand privilégier chacune et appliquer une méthode de choix en six points.",
      conceptExplanation:
        "Inbound et outbound ont le même objectif général (le développement commercial) mais diffèrent par leur logique, leurs méthodes et leur horizon. Logique : attirer le prospect vers l’entreprise contre aller vers le prospect. Approche : valeur du contenu et intérêt du public contre diffusion d’un message et prospection. Point de départ : besoin exprimé par le prospect contre initiative de l’entreprise. Ciblage : intentions, recherches et centres d’intérêt contre critères démographiques, professionnels ou commerciaux. Canaux : SEO, blog, contenus, réseaux sociaux, newsletters contre publicité, appels, emailing de prospection, salons. Délai : souvent progressif contre parfois plus rapide. Investissement : contenus, outils, compétences contre achat d’espace, prospection, équipes commerciales. Durée des effets : certains contenus produisent longtemps contre effets liés à la durée et la fréquence des campagnes. Indicateurs : trafic qualifié, prospects, conversions, fidélisation contre portée, taux de réponse, rendez-vous, ventes, coût par acquisition. Ces différences ne sont pas absolues.\n\n" +
        "Avantages de l’inbound : attraction de prospects intéressés, relation de confiance, effets potentiellement durables, meilleure qualification des prospects, notoriété, contribution à la fidélisation. Limites : résultats parfois lents, production régulière de contenus, forte concurrence numérique, dépendance aux algorithmes des plateformes, conversion non garantie, compétences et outils spécifiques.\n\n" +
        "Avantages de l’outbound : visibilité rapide, contrôle direct de la diffusion (calendrier, budget, cible, message), prospection active des décideurs, utilité pour les lancements, mesure assez directe, adaptation aux marchés peu actifs en ligne. Limites : coûts potentiellement élevés, risque de rejet des sollicitations jugées intrusives, effets qui s’arrêtent avec la campagne, faible efficacité en cas de mauvais ciblage, saturation publicitaire, contraintes réglementaires (prospection, données personnelles, cookies).\n\n" +
        "Quand privilégier l’inbound : visibilité durable sur Internet, clients qui s’informent avant d’acheter, offre qui demande des explications, envie de bâtir une communauté, fidélisation prioritaire. Quand privilégier l’outbound : faire connaître vite une offre, obtenir des rendez-vous à court terme, clients identifiables précisément, campagne promotionnelle, vente qui exige un contact direct avec un décideur. Le choix dépend aussi du budget, des ressources humaines, du cycle de vente, de la concurrence et des habitudes du public. Les deux stratégies sont complémentaires.\n\n" +
        "Méthode de choix : 1) définir les objectifs commerciaux ; 2) étudier le public cible (comment il s’informe, décide et achète) ; 3) évaluer budget et ressources (un petit budget n’impose pas l’inbound, car produire des contenus de qualité demande temps et compétences) ; 4) choisir les canaux adaptés ; 5) définir des indicateurs liés aux objectifs (pour gagner des clients, les vues ne suffisent pas : prospects qualifiés, ventes, coût d’acquisition, rentabilité) ; 6) tester, mesurer et améliorer.",
      keyRule:
        "Aucune stratégie n’est supérieure dans l’absolu : on part de l’objectif et du public, on combine souvent les deux, et on juge sur des indicateurs liés à l’objectif.",
      workedExample: {
        title: 'Choisir la stratégie d’un cabinet de formation',
        statement:
          "Un cabinet lance dans deux semaines une formation intensive en gestion de projet et veut aussi, à plus long terme, être reconnu comme expert. Ses clients sont des responsables RH d’entreprises identifiables. Quelle stratégie choisir ?",
        methodSteps: [
          "Objectif court terme (remplir la session dans deux semaines) : outbound — appels et e-mails aux responsables RH identifiés, publicité ciblée.",
          "Objectif long terme (expertise reconnue) : inbound — articles sur la gestion de projet, études de cas, webinaires.",
          "Indicateurs : inscriptions et coût par inscrit pour l’outbound ; trafic qualifié et prospects générés pour l’inbound.",
        ],
        conclusion:
          "Les deux objectifs appellent deux stratégies : on les combine et on mesure chacune avec ses propres indicateurs.",
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'propriete',
          stepBadge: 'Comparaison',
          stepTheme: 'Logique et point de départ',
          stepTitle: 'Comparer les deux logiques',
          paragraphText:
            "Les deux stratégies servent le développement commercial, mais pas de la même façon.\n" +
            "• **Logique** : inbound = attirer le prospect ; outbound = aller vers lui.\n" +
            "• **Point de départ** : inbound = besoin exprimé par le prospect ; outbound = initiative de l’entreprise.\n" +
            "• **Délai** : inbound souvent progressif ; outbound parfois plus rapide.\n" +
            "• **Durée des effets** : un contenu inbound peut produire longtemps ; l’effet outbound suit la durée des campagnes.",
          visualSchema: FIG.comparer,
          exercise: qcm(
            `${C}_p4_q1`,
            "Quelle différence est correcte entre inbound et outbound marketing ?",
            [
              "L’inbound part de l’initiative de l’entreprise, l’outbound du besoin du prospect",
              "L’inbound part du besoin ou de l’intérêt du prospect, l’outbound de l’initiative de l’entreprise",
              "Les deux partent toujours de l’initiative du prospect",
              "Seul l’outbound cherche à développer les ventes",
            ],
            1,
            "En inbound, c’est le prospect qui cherche et découvre l’entreprise ; en outbound, c’est l’entreprise qui prend l’initiative du contact.",
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'propriete',
          stepBadge: 'Inbound',
          stepTheme: 'Forces et faiblesses',
          stepTitle: 'Avantages et limites de l’inbound',
          paragraphText:
            "L’inbound a des atouts durables, mais demande de la patience.\n" +
            "• **Avantages** : prospects déjà intéressés, relation de confiance, effets durables, meilleure qualification des prospects, notoriété, aide à la fidélisation.\n" +
            "• **Limites** : résultats parfois lents, contenus à produire régulièrement, forte concurrence numérique, dépendance aux algorithmes, conversion non garantie, compétences spécifiques (rédaction, SEO, analyse, graphisme, automation).",
          exercise: trou(
            `${C}_p4_q2`,
            "Un changement d’___ d’un moteur de recherche peut réduire la visibilité des contenus : c’est une limite de l’inbound.",
            ['algorithme', 'adresse', 'horaire', 'emballage'],
            0,
            "L’inbound dépend des plateformes : un changement d’algorithme d’un moteur ou d’un réseau social peut faire chuter la visibilité.",
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'propriete',
          stepBadge: 'Outbound',
          stepTheme: 'Forces et faiblesses',
          stepTitle: 'Avantages et limites de l’outbound',
          paragraphText:
            "L’outbound est rapide et contrôlé, mais coûteux et parfois mal reçu.\n" +
            "• **Avantages** : visibilité rapide, contrôle du calendrier, du budget, de la cible et du message, prospection active, lancement de produits, mesure assez directe, adapté aux marchés peu actifs en ligne.\n" +
            "• **Limites** : coûts élevés, rejet des sollicitations jugées intrusives, effet qui s’arrête avec la campagne, inefficacité si le ciblage est mauvais, saturation publicitaire, contraintes réglementaires (prospection, données, cookies).",
          visualSchema: FIG.avantagesLimites,
          exercise: vraiFaux(
            `${C}_p4_q3`,
            "Vrai ou faux : quand une campagne publicitaire payante s’arrête, la visibilité qu’elle apportait peut diminuer rapidement.",
            true,
            "C’est une limite de l’outbound : la durée d’effet de certains canaux payants est limitée à la durée de la campagne.",
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'methode',
          stepBadge: 'Choisir',
          stepTheme: 'Selon la situation',
          stepTitle: 'Savoir quand privilégier chaque stratégie',
          paragraphText:
            "La situation de l’entreprise oriente le choix.\n" +
            "• **Privilégier l’inbound** : visibilité durable sur Internet, clients qui s’informent avant d’acheter, offre qui demande des explications, communauté à bâtir, fidélisation prioritaire.\n" +
            "• **Privilégier l’outbound** : offre à faire connaître vite, rendez-vous à court terme, clients identifiables précisément, campagne promotionnelle, vente qui exige un contact direct avec un décideur.\n" +
            "• **Autres facteurs** : budget, ressources humaines, cycle de vente, concurrence, habitudes du public.",
          exercise: qcm(
            `${C}_p4_q4`,
            "Une société vend un logiciel très coûteux à seulement une vingtaine de grandes banques, et la vente exige de rencontrer leur directeur informatique. Quelle stratégie privilégier ?",
            [
              "L’inbound seul, en attendant que les banques trouvent les articles",
              "L’outbound, car les clients sont peu nombreux, identifiables, et la vente demande un contact direct avec un décideur",
              "Aucune stratégie marketing",
              "La publicité télévisée nationale uniquement",
            ],
            1,
            "Peu de clients, tous identifiables, et une vente qui passe par un décideur : c’est le cas typique où l’outbound (prospection directe) est privilégié.",
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Petit budget',
          stepTitle: 'Petit budget ne veut pas dire inbound',
          paragraphText:
            "Une idée reçue revient souvent à l’examen.\n" +
            "• **Idée fausse** : « petit budget, donc inbound ».\n" +
            "• **Réalité** : produire des contenus de qualité demande du temps et des compétences, qui ont un coût.\n" +
            "• **Et** : certaines actions outbound peuvent être menées à petite échelle (quelques appels ciblés, un petit stand).\n" +
            "On évalue donc ensemble moyens financiers, compétences, temps et outils disponibles.",
          exercise: vraiFaux(
            `${C}_p4_q5`,
            "Vrai ou faux : une entreprise qui a un budget limité doit obligatoirement choisir l’inbound marketing.",
            false,
            "Un budget limité n’impose pas l’inbound : les contenus de qualité demandent temps et compétences, et certaines actions outbound se mènent à petite échelle.",
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Six points',
          stepTitle: 'Appliquer la méthode de choix',
          paragraphText:
            "Pour choisir ou combiner, on suit six points.\n" +
            "• **1. Objectifs** : notoriété, prospects, ventes, lancement, nouveau marché, fidélisation.\n" +
            "• **2. Public cible** : comment il s’informe, décide et achète.\n" +
            "• **3. Budget et ressources** : argent, compétences, temps, outils.\n" +
            "• **4. Canaux adaptés** aux habitudes du public.\n" +
            "• **5. Indicateurs** liés aux objectifs : pour gagner des clients, les vues ne suffisent pas.\n" +
            "• **6. Tester, mesurer, améliorer** : comparer messages, canaux et segments.",
          visualSchema: FIG.methode,
          exercise: qcm(
            `${C}_p4_q6`,
            "Une entreprise veut gagner de nouveaux clients et juge sa campagne uniquement sur le nombre de vues de ses vidéos. Quelle erreur commet-elle ?",
            [
              "Aucune : les vues suffisent à mesurer de nouveaux clients",
              "Ses indicateurs ne sont pas liés à son objectif : il faut suivre prospects qualifiés, ventes, coût d’acquisition et rentabilité",
              "Elle aurait dû ne mesurer aucun indicateur",
              "Elle aurait dû compter uniquement les abonnés",
            ],
            1,
            "Les indicateurs doivent découler de l’objectif : pour de nouveaux clients, on suit les prospects qualifiés, les ventes, le coût d’acquisition et la rentabilité.",
          ),
        },
        relierStep(
          7,
          'inbound et outbound',
          "Chaque caractéristique appartient à l’une des deux stratégies.\nAvant de continuer, vérifie que tu sais relier chaque caractéristique à sa stratégie, de tête.",
          relier(
            `${C}_p4_relier`,
            "Inbound ou outbound : relie chaque élément de comparaison à la bonne description.",
            [
              ['Investissement de l’inbound', 'Contenus, outils numériques, compétences'],
              ['Investissement de l’outbound', 'Espace publicitaire, équipes commerciales'],
              ['Indicateurs de l’inbound', 'Trafic qualifié, prospects, fidélisation'],
              ['Indicateurs de l’outbound', 'Taux de réponse, rendez-vous, ventes'],
            ],
            "L’inbound investit dans les contenus et les compétences et se mesure au trafic qualifié et aux prospects ; l’outbound achète de l’espace et paie des commerciaux, et se mesure aux réponses, rendez-vous et ventes.",
          ),
        ),
      ],
    }),
  ],
};
