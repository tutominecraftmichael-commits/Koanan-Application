import type { CurriculumChapter } from '../../../../lib/curriculum/types';
import { makePoint, qcm, relier, relierStep, trou, vraiFaux } from './_helpers';
import { chaines, echanges, entonnoir, etoile, frise, processus, pyramide } from './_figures';

// Schémas dessinés par le code : contenu de la carte, jamais les données de la question.
const FIG = {
  integre: etoile(
    'Un système intégré',
    'Tous les acteurs du budget travaillent sur la même base : chaque opération est tracée et les crédits sont contrôlés en temps réel.',
    'Base de données\ncommune',
    [
      { label: 'Préparation', color: 'blue' },
      { label: 'Exécution', color: 'violet' },
      { label: 'Comptabilité', color: 'green' },
      { label: 'Clôture', color: 'orange' },
    ],
  ),
  systemes: frise('Les systèmes successifs', 'Du suivi de l’exécution à la gestion complète du budget-programme.', [
    { date: 'Dès 2000', label: 'SIGFiP, complété\npar le SIGBUD', color: 'slate' },
    { date: '2021', label: 'SIGOBE\nbudget-programme', color: 'blue' },
    { date: '2023', label: 'SIGOBE\nétendu', color: 'violet' },
    { date: 'Janvier 2024', label: 'loi de finances\nexécutable\ndans le système', color: 'green' },
  ]),
  controlesDemat: chaines(
    'Un contrôle automatique à chaque étape',
    'La chaîne dématérialisée remplace le papier et trace chaque visa.',
    ['Étape', 'Contrôle automatique'],
    [
      ['Engagement', 'crédit disponible, imputation'],
      ['Visa', 'régularité, pièces jointes'],
      ['Liquidation', 'commande, livraison, facture'],
      ['Ordonnancement', 'cohérence avec les étapes\nprécédentes'],
      ['Paiement', 'pièces, identité bancaire\ndu créancier'],
    ],
    ['slate', 'blue'],
  ),
  paiement: processus('Sécuriser le paiement', 'Le système bloque un fraudeur qui remplacerait le numéro de compte du fournisseur par le sien.', {
    direction: 'vertical',
    steps: [
      { label: 'Ordre de paiement', kind: 'start', color: 'slate' },
      { label: 'Le compte est-il celui enregistré pour ce fournisseur ?', kind: 'decision', color: 'violet', branchLabel: 'Non', branchTarget: 'paiement bloqué' },
      { label: 'Règlement rapide et tracé', kind: 'end', color: 'green' },
    ],
  }),
  risquesSI: etoile(
    'Les risques d’un système budgétaire',
    'Le numérique ajoute ses propres risques à ceux de la dépense.',
    'Système\nbudgétaire',
    [
      { label: 'Pannes', color: 'orange' },
      { label: 'Cyberattaques,\nfuites', color: 'violet' },
      { label: 'Droits d’accès\nmal gérés', color: 'blue' },
      { label: 'Données de\nmauvaise qualité', color: 'slate' },
      { label: 'Dépendance\nà un prestataire', color: 'green' },
    ],
    'orange',
  ),
  parades: chaines(
    'À chaque risque, sa parade',
    'Les mesures de maîtrise se combinent avec la formation des utilisateurs.',
    ['Risque', 'Parade'],
    [
      ['Pannes', 'sauvegardes, site de secours,\nprocédure dégradée'],
      ['Cyberattaques', 'authentification renforcée,\nmises à jour, surveillance'],
      ['Droits d’accès', 'profils séparés,\nrevue des habilitations'],
      ['Qualité des données', 'contrôles de saisie,\nformation'],
    ],
    ['orange', 'green'],
  ),
  open: chaines(
    'PDF ou données ouvertes ?',
    'Le budget ouvert publie des données complètes, à temps, accessibles et réutilisables.',
    ['Publication', 'Lisible par machine', 'Open data'],
    [
      ['PDF scanné', 'non', 'non'],
      ['Tableur, CSV,\nformat ouvert', 'oui', 'oui'],
    ],
    ['slate', 'blue', 'green'],
  ),
  huitDocs: frise('Les huit documents budgétaires clés', 'L’enquête sur le budget ouvert vérifie qu’ils sont publiés, deux par moment du cycle.', [
    { date: 'Avant le vote', label: 'déclaration préalable,\nproposition\nde l’exécutif', color: 'blue' },
    { date: 'Le vote', label: 'loi de finances\nadoptée, budget\ncitoyen', color: 'violet' },
    { date: 'Pendant', label: 'rapports en cours\nd’année, examen\nà mi-parcours', color: 'orange' },
    { date: 'Après', label: 'rapport de fin\nd’année, rapport\nd’audit', color: 'green' },
  ]),
  initiatives: etoile(
    'Les initiatives de transparence',
    'Le budget citoyen est publié depuis 2019, vulgarisé avec la société civile.',
    'Transparence\nbudgétaire',
    [
      { label: 'Portail de\ndonnées ouvertes', color: 'blue' },
      { label: 'Budget citoyen\ndepuis 2019', color: 'green' },
      { label: 'Partenariat\ninternational', color: 'violet' },
    ],
    'green',
  ),
  criteres: pyramide('Les cinq critères d’un jeu de données', 'On passe chaque fichier au crible des cinq questions.', {
    style: 'stack',
    layers: [
      { badge: '1', title: 'Exhaustivité', subtitle: 'tout le périmètre est-il couvert ?', color: 'blue' },
      { badge: '2', title: 'Actualité', subtitle: 'est-il à jour ?', color: 'violet' },
      { badge: '3', title: 'Format', subtitle: 'est-il lisible par machine ?', color: 'orange' },
      { badge: '4', title: 'Granularité', subtitle: 'descend-il au programme et à l’action ?', color: 'slate' },
      { badge: '5', title: 'Réutilisabilité', subtitle: 'variables documentées, licence claire ?', color: 'green' },
    ],
  }),
  teleproc: echanges('Le portail de téléprocédures', 'Sans déplacement, de façon sécurisée, avec l’historique du dossier.', [
    { gauche: 'Entreprise', droite: 'Portail\nfiscal', aller: 'déclaration, paiement', retour: 'historique, justificatifs', couleurs: ['slate', 'blue'] },
  ]),
  parcours: processus('Le parcours du contribuable en ligne', 'Six étapes, de l’activation du compte au suivi du dossier.', {
    direction: 'vertical',
    steps: [
      { label: '1. Identification', sublabel: 'compte activé', kind: 'start', color: 'slate' },
      { label: '2. Authentification', sublabel: 'identifiants sécurisés', kind: 'process', color: 'blue' },
      { label: '3. Télédéclaration', sublabel: 'cohérence automatique des montants', kind: 'process', color: 'violet' },
      { label: '4. Validation', sublabel: 'signature électronique, accusé de réception', kind: 'process', color: 'orange' },
      { label: '5. Télépaiement', sublabel: 'montant et référence exacts', kind: 'process', color: 'blue' },
      { label: '6. Suivi', sublabel: 'historique et justificatifs', kind: 'end', color: 'green' },
    ],
  }),
  fne: etoile(
    'La certification d’une facture électronique',
    'Elle s’émet depuis un logiciel de gestion, une plateforme web ou une application mobile.',
    'Facture\ncertifiée',
    [
      { label: 'Numéro fiscal\nen temps réel', color: 'blue' },
      { label: 'QR code', color: 'violet' },
      { label: 'Cachet fiscal\nélectronique', color: 'green' },
    ],
    'violet',
  ),
  recoupement: echanges('Le recoupement de la TVA', 'Les deux montants deviennent comparables : fausses factures et ventes non déclarées apparaissent.', [
    { gauche: 'Fournisseur', droite: 'Administration\nfiscale', aller: 'TVA collectée', couleurs: ['slate', 'blue'] },
    { gauche: 'Client', droite: 'Administration\nfiscale', aller: 'TVA déduite', couleurs: ['slate', 'blue'] },
  ]),
  ecart: chaines(
    'Un écart repéré par recoupement',
    'Exemple de la carte : l’écart de 1 440 000 − 540 000 = 900 000 FCFA déclenche un contrôle ciblé.',
    ['Déclarant', 'Montant HT', 'TVA à 18 %'],
    [
      ['Client', '8 000 000', 'déduite :\n1 440 000'],
      ['Fournisseur', '3 000 000', 'collectée :\n540 000'],
    ],
    ['slate', 'blue', 'orange'],
  ),
  progressif: frise('Un déploiement progressif', 'Imposer tout d’un coup à tous risquerait de pousser les petits vers l’informel.', [
    { date: 'D’abord', label: 'grandes\nentreprises', color: 'blue' },
    { date: 'Ensuite', label: 'petites entreprises,\naccompagnées', color: 'violet' },
    { date: 'Pour tous', label: 'outils compatibles\net formation', color: 'green' },
  ]),
  guichet: echanges('Le guichet unique électronique', 'Un point de dépôt unique au lieu de plusieurs administrations.', [
    { gauche: 'Opérateur', droite: 'Guichet\nunique', aller: 'documents', couleurs: ['slate', 'blue'] },
    { gauche: 'Guichet\nunique', droite: 'Système de\ndédouanement', aller: 'dossier', retour: 'droits et taxes', couleurs: ['blue', 'violet'] },
  ]),
  dedouanement: processus('Les étapes d’une importation', 'Du dossier préalable à l’enlèvement de la marchandise.', {
    direction: 'vertical',
    steps: [
      { label: '1. Dossier préalable', sublabel: 'documents, autorisations : guichet unique', kind: 'start', color: 'blue' },
      { label: '2. Classification et valeur', sublabel: 'rapport final de classification et de valeur', kind: 'process', color: 'violet' },
      { label: '3. Déclaration en douane', sublabel: 'par le transitaire, dans le système', kind: 'process', color: 'orange' },
      { label: '4. Liquidation et paiement', sublabel: 'droits et taxes, avec la banque', kind: 'process', color: 'slate' },
      { label: '5. Contrôle puis enlèvement', sublabel: 'documentaire, scanner, physique', kind: 'end', color: 'green' },
    ],
  }),
  recouvrement: processus('Le recouvrement par paiement mobile', 'Six étapes, de l’avis de paiement au justificatif.', {
    direction: 'vertical',
    steps: [
      { label: '1. Avis de paiement', sublabel: 'montant et référence', kind: 'start', color: 'slate' },
      { label: '2. Choix du canal', sublabel: 'banque, carte, mobile', kind: 'process', color: 'blue' },
      { label: '3. Paiement', sublabel: 'confirmation en temps réel', kind: 'process', color: 'violet' },
      { label: '4. Notification', sublabel: 'rapprochement automatique', kind: 'process', color: 'orange' },
      { label: '5. Reversement au Trésor', sublabel: 'comptabilisation', kind: 'process', color: 'blue' },
      { label: '6. Justificatif', sublabel: 'mise à jour du dossier', kind: 'end', color: 'green' },
    ],
  }),
  indicateurs: entonnoir(
    'Le taux de télédéclaration',
    'Exemple de la carte : la part des déclarations déposées en ligne.',
    [{ label: '12 000 déclarations' }, { label: '9 000 en ligne' }],
    [{ apres: 0, text: 'taux = 9 000 ÷ 12 000\n= 75 %' }],
  ),
  cout: entonnoir(
    'Le coût de collecte',
    'Exemple de la carte : plus le coût est faible, plus le recouvrement est efficace.',
    [{ label: 'recettes : 400 millions' }, { label: 'coûts : 2 millions' }],
    [{ apres: 0, text: 'coût = 2 ÷ 400 × 100\n= 0,5 %' }],
  ),
};

const C5 = 'lmd_entd_l2_finances_publiques_ch5';
const C6 = 'lmd_entd_l2_finances_publiques_ch6';

// ==========================================================================
// CHAPITRE 5 : NUMÉRISATION DE LA GESTION BUDGÉTAIRE ET FINANCIÈRE DE L'ÉTAT
// ==========================================================================
export const FINANCES_PUBLIQUES_CH5: CurriculumChapter = {
  id: C5,
  subjectId: 'lmd_finances_publiques',
  gradeLevel: 'lmd_entd_l2',
  order: 5,
  title: 'Chapitre 5 — Numérisation de la gestion budgétaire et financière de l’État',
  summary:
    "Situer les systèmes intégrés de gestion des finances publiques (SIGFiP, SIGBUD, SIGOBE), décrire la dématérialisation de la chaîne de la dépense et ses risques, puis évaluer un budget ouvert et un portail de données budgétaires.",
  contentVersion: 2,
  source: 'ENTD L2 — Finances publiques à l’ère du numérique, chapitre 5',
  points: [
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C5}_p1`,
      order: 1,
      title: 'Les systèmes intégrés et la chaîne de la dépense dématérialisée',
      summary:
        "Connaître les systèmes intégrés de gestion des finances publiques, les contrôles automatiques d’une chaîne de la dépense dématérialisée, ses gains et ses risques.",
      conceptExplanation:
        "Un système intégré de gestion des finances publiques est un ensemble d’applications qui relie les acteurs du budget autour d’une base de données commune : préparation, exécution, comptabilité et clôture. Objectifs : tracer chaque opération, contrôler la disponibilité des crédits en temps réel et produire rapidement des états fiables.\n\n" +
        "Trois systèmes se sont succédé. Le SIGFiP (système intégré de gestion des finances publiques), déployé dès 2000 par la société nationale de développement informatique, suit l’exécution du budget et la chaîne de la dépense. Le SIGBUD, complément du SIGFiP, sert à préparer le budget annuel, transféré ensuite dans le SIGFiP après le vote. Le SIGOBE (système intégré de gestion des opérations budgétaires de l’État), mis en place en 2021 pour le budget-programme et étendu en 2023 aux établissements publics nationaux et aux représentations à l’étranger, couvre l’élaboration, l’exécution et la clôture du budget. Un arrêté de janvier 2024 fixe les circuits d’exécution du budget via le SIGOBE : après promulgation de la loi de finances, la direction du budget rend exécutables dans le système les prévisions de recettes et de dépenses ; la loi de finances est donc directement transposée dans l’outil.\n\n" +
        "Dans une chaîne dématérialisée, chaque étape se fait dans le système, avec des contrôles automatiques et des traces. Engagement (gestionnaire de crédits) : contrôle automatique de la disponibilité du crédit et de l’imputation budgétaire ; gain : fin des engagements sans crédit. Visa du contrôle financier : régularité de la procédure, pièces jointes ; gain : délais réduits, traçabilité du visa. Liquidation (ordonnateur) : rapprochement commande, livraison, facture ; gain : moins d’erreurs de montant. Ordonnancement (ordonnateur) : cohérence avec l’engagement et la liquidation ; gain : suppression des circuits papier. Paiement (comptable public) : contrôle des pièces et de l’identité bancaire du créancier ; gain : règlement rapide et tracé.\n\n" +
        "Un système d’information budgétaire comporte aussi des risques : pannes et indisponibilité qui bloquent toute l’exécution, cyberattaques et fuites de données, droits d’accès mal gérés (un agent qui peut à la fois engager et valider), mauvaise qualité des données saisies, dépendance envers un prestataire et besoin de formation des utilisateurs.",
      keyRule:
        "Un système intégré relie préparation, exécution, comptabilité et clôture sur une base commune ; la dématérialisation ajoute des contrôles automatiques à chaque étape, mais exige sécurité, droits d’accès séparés et données fiables.",
      workedExample: {
        title: 'Voir l’apport d’un contrôle automatique',
        statement:
          "Avant la dématérialisation, un gestionnaire a signé un bon de commande de 15 millions de FCFA alors qu’il ne restait que 9 millions de crédits sur la ligne. Que se passe-t-il dans une chaîne dématérialisée ? Quel risque nouveau faut-il surveiller ?",
        methodSteps: [
          "À l’engagement, le système compare le montant (15 millions) au crédit disponible (9 millions).",
          "Le crédit est insuffisant : le système bloque l’engagement ; la dépense hors procédure est évitée.",
          "L’opération est tracée : on sait qui a tenté l’engagement et quand.",
          "Risque nouveau : si les droits d’accès sont mal séparés, un même agent pourrait modifier les crédits et engager ; il faut séparer les profils.",
        ],
        conclusion:
          "Le contrôle automatique empêche l’engagement sans crédit, à condition que les droits d’accès respectent la séparation des fonctions.",
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Système intégré',
          stepTheme: 'Une base commune',
          stepTitle: 'Définir un système intégré de gestion des finances publiques',
          paragraphText:
            "Un système intégré relie tous les acteurs du budget autour d’une base de données commune.\n" +
            "• **Couvre** : préparation, exécution, comptabilité et clôture.\n" +
            "• **Objectifs** : tracer chaque opération, contrôler les crédits en temps réel, produire rapidement des états fiables.",
          visualSchema: FIG.integre,
          exercise: qcm(
            `${C5}_p1_q1`,
            "Quel est l’un des objectifs principaux d’un système intégré de gestion des finances publiques ?",
            [
              "Supprimer le vote du budget par le Parlement",
              "Contrôler la disponibilité des crédits en temps réel et tracer chaque opération",
              "Remplacer les impôts par des dons",
              "Imprimer davantage de documents papier",
            ],
            1,
            "Le système intégré trace chaque opération et vérifie en temps réel la disponibilité des crédits, ce qui fiabilise l’exécution.",
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'propriete',
          stepBadge: 'Systèmes',
          stepTheme: 'SIGFiP, SIGBUD, SIGOBE',
          stepTitle: 'Connaître les systèmes successifs',
          paragraphText:
            "Trois systèmes se sont succédé.\n" +
            "• **SIGFiP** (dès 2000) : suivi de l’exécution du budget et de la chaîne de la dépense.\n" +
            "• **SIGBUD** : complément du SIGFiP pour préparer le budget annuel, transféré au SIGFiP après le vote.\n" +
            "• **SIGOBE** (2021, étendu en 2023) : élaboration, exécution et clôture du budget-programme.\n" +
            "• **Arrêté de janvier 2024** : la loi de finances promulguée est rendue exécutable directement dans le SIGOBE.",
          visualSchema: FIG.systemes,
          exercise: trou(
            `${C5}_p1_q2`,
            "Le système mis en place en 2021 pour gérer l’élaboration, l’exécution et la clôture du budget-programme s’appelle le ___.",
            ['SIGOBE', 'SIGBUD', 'TOFE', 'DPBEP'],
            0,
            "Le SIGOBE (système intégré de gestion des opérations budgétaires de l’État) accompagne le budget-programme depuis 2021.",
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'methode',
          stepBadge: 'Dématérialisation',
          stepTheme: 'Contrôles automatiques',
          stepTitle: 'Connaître les contrôles de la chaîne dématérialisée',
          paragraphText:
            "Chaque étape a son contrôle automatique.\n" +
            "• **Engagement** : disponibilité du crédit, imputation ; fin des engagements sans crédit.\n" +
            "• **Visa** : régularité, pièces jointes ; délais réduits, visa tracé.\n" +
            "• **Liquidation** : rapprochement commande, livraison, facture ; moins d’erreurs.\n" +
            "• **Ordonnancement** : cohérence avec engagement et liquidation ; fin du papier.\n" +
            "• **Paiement** : pièces et identité bancaire du créancier ; règlement rapide et tracé.",
          visualSchema: FIG.controlesDemat,
          exercise: qcm(
            `${C5}_p1_q3`,
            "Dans une chaîne de la dépense dématérialisée, quel contrôle automatique est effectué au moment de la liquidation ?",
            [
              "Le rapprochement entre la commande, la livraison et la facture",
              "Le vote du Parlement",
              "Le calcul de la pression fiscale",
              "La publication du budget citoyen",
            ],
            0,
            "À la liquidation, le système rapproche commande, livraison et facture, ce qui réduit les erreurs de montant.",
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'exemple',
          stepBadge: 'Paiement',
          stepTheme: 'Le bon créancier',
          stepTitle: 'Sécuriser le paiement',
          paragraphText:
            "Au paiement, le système vérifie l’identité bancaire du créancier.\n" +
            "• **Risque évité** : un fraudeur remplace le numéro de compte du fournisseur par le sien.\n" +
            "• **Contrôle** : le compte bancaire doit correspondre à celui enregistré pour ce fournisseur.\n" +
            "• **Gain** : règlement rapide et tracé, fraude plus difficile.",
          visualSchema: FIG.paiement,
          exercise: vraiFaux(
            `${C5}_p1_q4`,
            "Vrai ou faux : dans une chaîne dématérialisée, le contrôle de l’identité bancaire du créancier au moment du paiement aide à éviter les détournements vers un faux compte.",
            true,
            "Vérifier que le compte bancaire est bien celui du fournisseur enregistré empêche de détourner le paiement vers un autre compte.",
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'piege',
          stepBadge: 'Risques',
          stepTheme: 'Le système peut faillir',
          stepTitle: 'Identifier les risques d’un système d’information budgétaire',
          paragraphText:
            "Un système budgétaire a ses propres risques.\n" +
            "• **Pannes** : une indisponibilité bloque toute l’exécution.\n" +
            "• **Cyberattaques et fuites** de données.\n" +
            "• **Droits d’accès mal gérés** : un même agent qui peut engager et valider.\n" +
            "• **Données de mauvaise qualité**, dépendance envers un prestataire, besoin de formation.",
          visualSchema: FIG.risquesSI,
          exercise: qcm(
            `${C5}_p1_q5`,
            "Dans un système budgétaire, un agent dispose des droits pour créer un engagement ET pour le valider lui-même. Quel principe est menacé ?",
            [
              "La séparation des fonctions",
              "Le principe d’annualité",
              "La pression fiscale",
              "La sincérité des recettes",
            ],
            0,
            "Des droits d’accès mal séparés reproduisent le cumul de fonctions que la séparation ordonnateur-comptable cherche à éviter.",
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'methode',
          stepBadge: 'Remèdes',
          stepTheme: 'Maîtriser les risques',
          stepTitle: 'Proposer des mesures de maîtrise',
          paragraphText:
            "Chaque risque a sa parade.\n" +
            "• **Pannes** : sauvegardes, site de secours, procédure dégradée.\n" +
            "• **Cyberattaques** : authentification forte, mises à jour, surveillance.\n" +
            "• **Droits d’accès** : profils séparés, revue régulière des habilitations.\n" +
            "• **Qualité des données** : contrôles de saisie, formation des utilisateurs.",
          visualSchema: FIG.parades,
          exercise: trou(
            `${C5}_p1_q6`,
            "Pour éviter qu’un pirate se connecte avec un simple mot de passe volé, on impose une authentification ___.",
            ['forte', 'gratuite', 'annuelle', 'papier'],
            0,
            "L’authentification forte (mot de passe et code reçu sur un autre appareil, par exemple) protège les accès au système budgétaire.",
          ),
        },
        relierStep(
          7,
          'la dématérialisation de la dépense',
          "Chaque étape dématérialisée apporte un gain précis.\nAvant de continuer, vérifie que tu sais relier chaque étape à son gain, de tête.",
          relier(
            `${C5}_p1_relier`,
            "Chaîne dématérialisée : relie chaque étape à son gain attendu.",
            [
              ['Engagement', 'Fin des engagements sans crédit'],
              ['Visa du contrôle financier', 'Délais réduits et visa tracé'],
              ['Liquidation', 'Moins d’erreurs de montant'],
              ['Paiement', 'Règlement rapide et tracé'],
            ],
            "Le système contrôle automatiquement chaque étape : crédit disponible, régularité, rapprochement, identité du créancier.",
          ),
        ),
      ],
    }),

    // ------------------------------------------------------------------------
    makePoint({
      id: `${C5}_p2`,
      order: 2,
      title: 'Le budget ouvert et les portails de transparence',
      summary:
        "Définir le budget ouvert et l’open data budgétaire, connaître les huit documents clés de l’enquête sur le budget ouvert et les cinq critères pour juger un jeu de données.",
      conceptExplanation:
        "Un budget ouvert est un budget dont les documents et les données sont publiés de façon complète, à temps, accessible et réutilisable. L’open data budgétaire va plus loin que la publication de PDF : il s’agit de fournir des fichiers exploitables (tableurs, formats ouverts) qui permettent l’analyse par des chercheurs, des médias et des citoyens.\n\n" +
        "L’enquête internationale sur le budget ouvert (Open Budget Survey) évalue la disponibilité de huit documents budgétaires clés : la déclaration préalable au budget (hypothèses et orientations avant le dépôt du projet) ; la proposition de budget de l’exécutif (projet de loi de finances et annexes) ; la loi de finances adoptée (texte voté) ; le budget citoyen (version simplifiée pour le grand public) ; les rapports en cours d’année (situation d’exécution périodique) ; l’examen à mi-parcours (bilan à mi-année) ; le rapport de fin d’année (résultats de l’exercice) ; le rapport d’audit (conclusions de l’institution supérieure de contrôle).\n\n" +
        "Plusieurs initiatives de transparence existent : portail de données ouvertes, publication d’un budget citoyen depuis 2019, participation de la société civile à sa vulgarisation, engagements dans le cadre du Partenariat pour un gouvernement ouvert.\n\n" +
        "Cinq critères permettent de juger un jeu de données budgétaires. L’exhaustivité : périmètre couvert (recettes, dépenses, programmes, dette). L’actualité : date de mise à jour par rapport à l’exercice. Le format : lisible par machine (CSV, tableur) plutôt qu’un PDF image. La granularité : niveau de détail (programme, action, nature). La réutilisabilité : documentation des variables, licence d’usage claire.",
      keyRule:
        "Un budget ouvert publie des données complètes, à temps, accessibles et réutilisables ; on juge un jeu de données sur cinq critères : exhaustivité, actualité, format, granularité, réutilisabilité.",
      workedExample: {
        title: 'Évaluer un jeu de données budgétaires',
        statement:
          "Un portail publie le budget d’exécution sous forme d’un PDF scanné, mis à jour il y a trois ans, qui ne présente que les dépenses par ministère, sans recettes ni programmes, et sans aucune licence d’utilisation. Évaluer ce jeu de données selon les cinq critères.",
        methodSteps: [
          "Exhaustivité : faible, ni recettes, ni programmes, ni dette.",
          "Actualité : faible, données vieilles de trois ans.",
          "Format : faible, un PDF scanné n’est pas lisible par machine.",
          "Granularité : faible, niveau ministère seulement, sans programme ni action.",
          "Réutilisabilité : faible, aucune licence ni documentation des variables.",
        ],
        conclusion:
          "Ce jeu échoue sur les cinq critères : publier un document n’est pas ouvrir le budget. Il faudrait un fichier CSV à jour, détaillé par programme et action, avec une licence claire.",
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Budget ouvert',
          stepTheme: 'Complet, à temps, réutilisable',
          stepTitle: 'Définir le budget ouvert',
          paragraphText:
            "Un budget ouvert publie ses documents et ses données de façon complète, à temps, accessible et réutilisable.\n" +
            "• **Open data budgétaire** : des fichiers exploitables (tableurs, formats ouverts), pas seulement des PDF.\n" +
            "• **Utilisateurs** : chercheurs, médias, citoyens.",
          visualSchema: FIG.open,
          exercise: vraiFaux(
            `${C5}_p2_q1`,
            "Vrai ou faux : publier le budget uniquement sous forme de PDF scannés suffit pour parler d’open data budgétaire.",
            false,
            "L’open data budgétaire exige des fichiers exploitables par machine (tableurs, formats ouverts), pas seulement des PDF.",
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'propriete',
          stepBadge: 'Huit documents',
          stepTheme: 'Open Budget Survey',
          stepTitle: 'Connaître les huit documents budgétaires clés',
          paragraphText:
            "L’enquête sur le budget ouvert évalue huit documents.\n" +
            "• **Avant le vote** : déclaration préalable, proposition de l’exécutif.\n" +
            "• **Le vote** : loi de finances adoptée, budget citoyen.\n" +
            "• **Pendant l’exécution** : rapports en cours d’année, examen à mi-parcours.\n" +
            "• **Après** : rapport de fin d’année, rapport d’audit.",
          visualSchema: FIG.huitDocs,
          exercise: qcm(
            `${C5}_p2_q2`,
            "Parmi les huit documents de l’enquête sur le budget ouvert, lequel présente les conclusions de l’institution supérieure de contrôle ?",
            ['Le budget citoyen', 'L’examen à mi-parcours', 'Le rapport d’audit', 'La déclaration préalable au budget'],
            2,
            "Le rapport d’audit présente les conclusions de l’institution supérieure de contrôle, comme la Cour des comptes.",
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'exemple',
          stepBadge: 'Transparence',
          stepTheme: 'Initiatives',
          stepTitle: 'Connaître les initiatives de transparence',
          paragraphText:
            "Plusieurs initiatives soutiennent la transparence budgétaire.\n" +
            "• **Portail de données ouvertes**.\n" +
            "• **Budget citoyen** publié depuis 2019, vulgarisé avec la société civile.\n" +
            "• **Partenariat pour un gouvernement ouvert** : engagements internationaux de transparence.",
          visualSchema: FIG.initiatives,
          exercise: trou(
            `${C5}_p2_q3`,
            "Le partenariat international dans lequel des États prennent des engagements de transparence s’appelle le Partenariat pour un gouvernement ___.",
            ['ouvert', 'fermé', 'fédéral', 'numérique'],
            0,
            "Le Partenariat pour un gouvernement ouvert réunit des États qui s’engagent sur la transparence et la participation citoyenne.",
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'propriete',
          stepBadge: 'Critères',
          stepTheme: 'Exhaustivité, actualité',
          stepTitle: 'Juger l’exhaustivité et l’actualité',
          paragraphText:
            "Deux premiers critères pour juger un jeu de données.\n" +
            "• **Exhaustivité** : périmètre couvert (recettes, dépenses, programmes, dette).\n" +
            "• **Actualité** : date de mise à jour par rapport à l’exercice.\n" +
            "• **Exemple** : un fichier de l’exécution de l’année en cours mis à jour chaque trimestre est actuel.",
          exercise: qcm(
            `${C5}_p2_q4`,
            "Un portail publie un fichier très détaillé des dépenses, mais rien sur les recettes ni sur la dette. Quel critère est insuffisant ?",
            ['L’exhaustivité', 'Le format', 'La granularité', 'La réutilisabilité'],
            0,
            "Il manque une partie du périmètre (recettes, dette) : c’est l’exhaustivité qui fait défaut.",
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'propriete',
          stepBadge: 'Critères',
          stepTheme: 'Format, granularité, réutilisabilité',
          stepTitle: 'Juger le format, la granularité et la réutilisabilité',
          paragraphText:
            "Trois autres critères.\n" +
            "• **Format** : lisible par machine (CSV, tableur) plutôt qu’un PDF image.\n" +
            "• **Granularité** : niveau de détail (programme, action, nature).\n" +
            "• **Réutilisabilité** : documentation des variables, licence d’usage claire.",
          exercise: trou(
            `${C5}_p2_q5`,
            "Le critère qui mesure le niveau de détail d’un jeu de données budgétaires (programme, action, nature) s’appelle la ___.",
            ['granularité', 'actualité', 'licence', 'sincérité'],
            0,
            "La granularité indique jusqu’à quel niveau de détail les données descendent.",
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'methode',
          stepBadge: 'Évaluer',
          stepTheme: 'Grille en cinq points',
          stepTitle: 'Évaluer un portail de données',
          paragraphText:
            "On passe le jeu de données au crible des cinq critères.\n" +
            "• **Exhaustivité** : tout le périmètre est-il couvert ?\n" +
            "• **Actualité** : est-il à jour ?\n" +
            "• **Format** : est-il lisible par machine ?\n" +
            "• **Granularité** : descend-il au programme et à l’action ?\n" +
            "• **Réutilisabilité** : variables documentées, licence claire ?",
          visualSchema: FIG.criteres,
          exercise: qcm(
            `${C5}_p2_q6`,
            "Un fichier CSV à jour, complet et détaillé par action est publié, mais sans aucune explication des colonnes ni licence d’utilisation. Quel critère reste à améliorer ?",
            ['L’exhaustivité', 'L’actualité', 'Le format', 'La réutilisabilité'],
            3,
            "Sans documentation des variables ni licence, les utilisateurs ne savent pas comment lire ni réutiliser les données : c’est la réutilisabilité qui manque.",
          ),
        },
        relierStep(
          7,
          'les critères des données ouvertes',
          "Chaque critère juge un aspect d’un jeu de données.\nAvant de terminer, vérifie que tu sais relier chaque critère à sa définition, de tête.",
          relier(
            `${C5}_p2_relier`,
            "Données budgétaires : relie chaque critère à sa définition.",
            [
              ['Exhaustivité', 'Périmètre couvert : recettes, dépenses, dette'],
              ['Actualité', 'Date de mise à jour'],
              ['Format', 'Lisible par machine, comme un CSV'],
              ['Réutilisabilité', 'Variables documentées et licence claire'],
            ],
            "Avec la granularité, ces quatre critères permettent de juger si un budget est vraiment ouvert.",
          ),
        ),
      ],
    }),
  ],
};

// ==========================================================================
// CHAPITRE 6 : DIGITALISATION DE LA FISCALITÉ, DE LA DOUANE ET DU RECOUVREMENT
// ==========================================================================
export const FINANCES_PUBLIQUES_CH6: CurriculumChapter = {
  id: C6,
  subjectId: 'lmd_finances_publiques',
  gradeLevel: 'lmd_entd_l2',
  order: 6,
  title: 'Chapitre 6 — Digitalisation de la fiscalité, de la douane et du recouvrement',
  summary:
    "Décrire les téléprocédures fiscales et la facture normalisée électronique, expliquer le guichet unique et le dédouanement automatisé, analyser l’apport et les limites du paiement mobile pour le recouvrement, et suivre les indicateurs.",
  contentVersion: 2,
  source: 'ENTD L2 — Finances publiques à l’ère du numérique, chapitre 6',
  points: [
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C6}_p1`,
      order: 1,
      title: 'Téléprocédures fiscales et facture normalisée électronique',
      summary:
        "Suivre le parcours d’un contribuable sur le portail de téléprocédures, comprendre la facture normalisée électronique et pourquoi elle mobilise les recettes.",
      conceptExplanation:
        "L’administration fiscale met à disposition un portail de téléprocédures (e-impôts) qui permet de déclarer et de payer ses impôts en ligne, sans déplacement, de façon sécurisée et avec l’historique du dossier. Le contribuable est identifié par son numéro de compte contribuable.\n\n" +
        "Le parcours type compte six étapes, chacune avec son point de contrôle. 1. Identification : disposer du numéro de compte contribuable et créer ou activer son compte ; contrôle : exactitude de l’identité fiscale. 2. Authentification : se connecter avec ses identifiants sécurisés ; contrôle : protection des accès (mot de passe, droits délégués). 3. Télédéclaration : choisir la déclaration (TVA, retenues, IS), saisir ou importer les données ; contrôle : cohérence automatique des montants et période concernée. 4. Validation : valider et signer électroniquement ; contrôle : accusé de réception et date de dépôt. 5. Télépaiement : générer l’ordre de virement et régler selon les canaux ouverts ; contrôle : montant exact et référence de l’ordre. 6. Suivi : consulter l’historique et récupérer les justificatifs ; contrôle : rapprochement avec la comptabilité de l’entreprise.\n\n" +
        "La facture normalisée électronique (FNE) et le reçu normalisé électronique (RNE) ont été déployés progressivement en 2025, par catégorie de contribuables (d’abord le régime réel normal, puis les régimes simplifiés et les micro-entreprises). Chaque facture est certifiée : numéro fiscal généré en temps réel, QR code, cachet fiscal électronique. Elle peut être émise par un logiciel de gestion intégré, une plateforme web ou une application mobile.\n\n" +
        "C’est un levier de mobilisation des recettes : chaque transaction est visible de l’administration au moment où elle a lieu ; la TVA collectée par le fournisseur et la TVA déduite par le client deviennent recoupables ; la fraude par fausse facture ou facture non déclarée devient plus difficile. Pour l’entreprise, cela crée une exigence de conformité et un besoin d’outils compatibles.",
      keyRule:
        "Téléprocédures : identification, authentification, télédéclaration, validation, télépaiement, suivi ; la facture normalisée électronique, certifiée en temps réel (numéro fiscal, QR code, cachet), rend la TVA recoupable entre fournisseur et client.",
      workedExample: {
        title: 'Détecter une fraude grâce à la FNE',
        statement:
          "Un client déclare avoir acheté pour 8 000 000 FCFA hors taxe à un fournisseur et déduit 1 440 000 FCFA de TVA. Le fournisseur, lui, n’a déclaré que 3 000 000 FCFA de ventes à ce client. Comment la facture normalisée électronique permet-elle de repérer l’anomalie ?",
        methodSteps: [
          "Chaque FNE est certifiée en temps réel : l’administration connaît le montant réel facturé.",
          "TVA déduite par le client : 18 % × 8 000 000 = 1 440 000 FCFA.",
          "TVA collectée déclarée par le fournisseur : 18 % × 3 000 000 = 540 000 FCFA.",
          "Écart : 1 440 000 − 540 000 = 900 000 FCFA ; le recoupement automatique signale l’anomalie et déclenche un contrôle ciblé.",
        ],
        conclusion:
          "En rendant la TVA recoupable entre fournisseur et client, la FNE fait apparaître les ventes non déclarées ou les fausses factures.",
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'e-impôts',
          stepTheme: 'Déclarer et payer en ligne',
          stepTitle: 'Comprendre le portail de téléprocédures',
          paragraphText:
            "Le portail de téléprocédures fiscales permet de déclarer et de payer ses impôts en ligne.\n" +
            "• **Avantages** : sans déplacement, sécurisé, avec l’historique du dossier.\n" +
            "• **Identifiant** : le numéro de compte contribuable.",
          visualSchema: FIG.teleproc,
          exercise: trou(
            `${C6}_p1_q1`,
            "Sur le portail de téléprocédures fiscales, le contribuable est identifié par son numéro de compte ___.",
            ['contribuable', 'bancaire', 'client', 'mobile'],
            0,
            "Le numéro de compte contribuable identifie l’entreprise ou la personne auprès de l’administration fiscale.",
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'methode',
          stepBadge: 'Parcours',
          stepTheme: 'Six étapes',
          stepTitle: 'Suivre le parcours d’un contribuable',
          paragraphText:
            "Le parcours compte six étapes.\n" +
            "• **1. Identification** : compte contribuable activé.\n" +
            "• **2. Authentification** : identifiants sécurisés.\n" +
            "• **3. Télédéclaration** : TVA, retenues, IS ; cohérence automatique des montants.\n" +
            "• **4. Validation** : signature électronique, accusé de réception.\n" +
            "• **5. Télépaiement** : ordre de virement, montant et référence exacts.\n" +
            "• **6. Suivi** : historique et justificatifs.",
          visualSchema: FIG.parcours,
          exercise: qcm(
            `${C6}_p1_q2`,
            "À quelle étape du parcours de téléprocédure le contribuable obtient-il un accusé de réception daté de son dépôt ?",
            ['L’identification', 'La télédéclaration', 'La validation', 'Le suivi'],
            2,
            "La validation, avec signature électronique, produit l’accusé de réception et la date de dépôt.",
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'definition',
          stepBadge: 'FNE',
          stepTheme: 'Facture certifiée',
          stepTitle: 'Comprendre la facture normalisée électronique',
          paragraphText:
            "La facture normalisée électronique (FNE) et le reçu normalisé électronique (RNE) :\n" +
            "• **Déploiement** : progressif en 2025, d’abord le régime réel normal, puis les régimes simplifiés et les micro-entreprises.\n" +
            "• **Certification** : numéro fiscal généré en temps réel, QR code, cachet fiscal électronique.\n" +
            "• **Émission** : logiciel de gestion intégré, plateforme web ou application mobile.",
          visualSchema: FIG.fne,
          exercise: qcm(
            `${C6}_p1_q3`,
            "Quel élément ne fait PAS partie de la certification d’une facture normalisée électronique ?",
            [
              "Un numéro fiscal généré en temps réel",
              "Un QR code",
              "Un cachet fiscal électronique",
              "La signature manuscrite du ministre",
            ],
            3,
            "La FNE est certifiée par un numéro fiscal en temps réel, un QR code et un cachet fiscal électronique, sans signature manuscrite.",
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'propriete',
          stepBadge: 'Levier',
          stepTheme: 'Mobiliser les recettes',
          stepTitle: 'Comprendre pourquoi la FNE mobilise les recettes',
          paragraphText:
            "La FNE renforce le recouvrement de trois façons.\n" +
            "• **Visibilité** : chaque transaction est connue au moment où elle a lieu.\n" +
            "• **Recoupement** : TVA collectée par le fournisseur et TVA déduite par le client deviennent comparables.\n" +
            "• **Fraude plus difficile** : fausses factures et ventes non déclarées apparaissent.\n" +
            "• **Pour l’entreprise** : exigence de conformité et outils compatibles.",
          visualSchema: FIG.recoupement,
          exercise: vraiFaux(
            `${C6}_p1_q4`,
            "Vrai ou faux : avec la facture normalisée électronique, l’administration peut comparer la TVA collectée par un fournisseur avec la TVA déduite par son client.",
            true,
            "Les factures certifiées en temps réel rendent la TVA recoupable entre fournisseur et client, ce qui fait apparaître les écarts.",
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'methode',
          stepBadge: 'Calcul',
          stepTheme: 'Écart de TVA',
          stepTitle: 'Calculer un écart de TVA repéré par recoupement',
          paragraphText:
            "On compare la TVA déduite par le client et celle déclarée par le fournisseur.\n" +
            "• **Exemple** : client 8 000 000 HT, TVA déduite 1 440 000 ; fournisseur 3 000 000 HT déclarés, TVA collectée 540 000.\n" +
            "• **Écart** : 1 440 000 − 540 000 = 900 000 FCFA, qui déclenche un contrôle ciblé.",
          visualSchema: FIG.ecart,
          exercise: qcm(
            `${C6}_p1_q5`,
            "Un client déduit la TVA sur 4 000 000 FCFA hors taxe d’achats auprès d’un fournisseur, qui n’a déclaré que 2 500 000 FCFA de ventes à ce client, au taux de 18 %. Quel est l’écart de TVA repéré ?",
            ['270 000 FCFA', '450 000 FCFA', '720 000 FCFA', '1 500 000 FCFA'],
            0,
            "TVA déduite : 18 % × 4 000 000 = 720 000 ; TVA collectée déclarée : 18 % × 2 500 000 = 450 000 ; écart : 720 000 − 450 000 = 270 000 FCFA.",
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Conformité',
          stepTitle: 'Ne pas oublier les contraintes pour les entreprises',
          paragraphText:
            "La digitalisation a aussi un coût pour les contribuables.\n" +
            "• **Outils compatibles** : logiciel, connexion, téléphone.\n" +
            "• **Formation** : savoir émettre une facture certifiée.\n" +
            "• **Déploiement progressif** : commencer par les grandes entreprises, accompagner ensuite les petites.\n" +
            "• **Piège** : imposer d’un coup à tous, au risque de pousser les petits vers l’informel.",
          visualSchema: FIG.progressif,
          exercise: trou(
            `${C6}_p1_q6`,
            "La facture normalisée électronique a été déployée par étapes, en commençant par les entreprises du régime ___ normal.",
            ['réel', 'simplifié', 'informel', 'forfaitaire'],
            0,
            "Le déploiement a commencé par le régime réel normal, puis s’est étendu aux régimes simplifiés et aux micro-entreprises.",
          ),
        },
        relierStep(
          7,
          'le parcours de téléprocédure',
          "Chaque étape du parcours a son point de contrôle.\nAvant de continuer, vérifie que tu sais relier chaque étape à son contrôle, de tête.",
          relier(
            `${C6}_p1_relier`,
            "Téléprocédures : relie chaque étape à son point de contrôle.",
            [
              ['Authentification', 'Protection des accès'],
              ['Télédéclaration', 'Cohérence automatique des montants'],
              ['Validation', 'Accusé de réception et date de dépôt'],
              ['Télépaiement', 'Montant exact et référence de l’ordre'],
            ],
            "Chaque étape est contrôlée : accès protégés, montants cohérents, dépôt daté, paiement référencé.",
          ),
        ),
      ],
    }),

    // ------------------------------------------------------------------------
    makePoint({
      id: `${C6}_p2`,
      order: 2,
      title: 'Guichet unique douanier, paiement mobile et indicateurs',
      summary:
        "Expliquer le guichet unique et le dédouanement automatisé, la chaîne de recouvrement par paiement mobile, ses conditions de réussite, ses atouts et ses limites, et calculer les indicateurs de suivi.",
      conceptExplanation:
        "Le guichet unique électronique du commerce extérieur centralise les formalités des importations et des exportations : l’opérateur dépose ses documents en un point unique au lieu de se rendre successivement dans plusieurs administrations. Il est relié au système de dédouanement automatisé, qui traite les déclarations et calcule les droits et taxes. Étapes d’une importation : dossier préalable (documents commerciaux, autorisations) sur le guichet unique ; classification et valeur des marchandises (rapport final de classification et de valeur) ; déclaration en douane par le déclarant (transitaire) dans le système de dédouanement ; liquidation et paiement des droits et taxes avec la banque ; contrôle (documentaire, scanner ou physique) puis enlèvement de la marchandise.\n\n" +
        "Le paiement mobile (mobile money) permet de payer depuis un téléphone, sans compte bancaire. Il ouvre des canaux de recouvrement vers des contribuables peu bancarisés : petites entreprises, commerçants, contribuables locaux, usagers de services publics. La chaîne de recouvrement numérique compte six étapes : 1. déclaration ou avis de paiement (montant, référence unique) ; 2. choix du canal (banque, carte, mobile) ; 3. paiement et confirmation en temps réel ; 4. notification à l’administration et rapprochement automatique ; 5. reversement au Trésor et comptabilisation ; 6. justificatif et mise à jour du dossier.\n\n" +
        "Conditions de réussite : interopérabilité technique et contractuelle avec les opérateurs ; référence de paiement unique pour le rapprochement automatique ; frais lisibles et prévisibles ; sécurité et protection des données ; accompagnement des usagers. Atouts : accessibilité, rapidité et traçabilité, moins d’espèces et de détournements, inclusion financière des petits contribuables. Limites : frais de transaction, fraude, usurpation d’identité et hameçonnage, interopérabilité imparfaite, rapprochement comptable exigeant, fracture numérique et couverture réseau.\n\n" +
        "Indicateurs de suivi : taux de télédéclaration et de télépaiement (part des opérations faites en ligne) ; délai moyen entre échéance et encaissement ; coût de collecte rapporté aux recettes collectées ; taux d’erreurs et de rejets de paiement. Exemple : 9 000 déclarations en ligne sur 12 000 donnent un taux de télédéclaration de 75 % ; 2 millions de FCFA de coûts pour 400 millions collectés donnent un coût de collecte de 0,5 %.",
      formulas: [
        { name: 'Taux de télédéclaration', formula: '\\text{taux} = \\dfrac{\\text{déclarations en ligne}}{\\text{déclarations totales}} \\times 100' },
        { name: 'Coût de collecte', formula: '\\text{coût de collecte} = \\dfrac{\\text{coûts de collecte}}{\\text{recettes collectées}} \\times 100' },
      ],
      keyRule:
        "Le guichet unique centralise les formalités et le système douanier calcule les droits ; le paiement mobile rapproche l’impôt des petits contribuables, à condition d’une référence unique, de frais lisibles et d’une sécurité solide.",
      workedExample: {
        title: 'Évaluer un dispositif de paiement mobile',
        statement:
          "Une commune propose le paiement de sa taxe sur les marchés par téléphone. Sur 12 000 paiements de l’année, 9 000 sont faits en ligne. La collecte a coûté 2 millions de FCFA pour 400 millions encaissés. Les commerçants se plaignent de paiements non reconnus faute de référence. Calculer les indicateurs et proposer une amélioration.",
        methodSteps: [
          "Taux de télépaiement : 9 000 ÷ 12 000 = 75 %.",
          "Coût de collecte : 2 ÷ 400 = 0,005, soit 0,5 % des recettes.",
          "Problème : sans référence de paiement unique, le rapprochement automatique échoue.",
          "Amélioration : générer un avis de paiement avec une référence unique par commerçant et par échéance.",
        ],
        conclusion:
          "Le dispositif est largement adopté et peu coûteux, mais il lui manque une condition de réussite essentielle : la référence de paiement unique.",
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Guichet unique',
          stepTheme: 'Un seul point d’accès',
          stepTitle: 'Comprendre le guichet unique du commerce extérieur',
          paragraphText:
            "Le guichet unique électronique centralise les formalités d’import et d’export.\n" +
            "• **Principe** : l’opérateur dépose ses documents en un point unique, au lieu de passer par plusieurs administrations.\n" +
            "• **Lien** : il est relié au système de dédouanement automatisé, qui traite les déclarations et calcule les droits et taxes.",
          visualSchema: FIG.guichet,
          exercise: vraiFaux(
            `${C6}_p2_q1`,
            "Vrai ou faux : grâce au guichet unique électronique, un importateur dépose ses documents en un seul point au lieu de se rendre dans plusieurs administrations.",
            true,
            "C’est le principe du guichet unique : un point d’accès électronique unique pour toutes les formalités du commerce extérieur.",
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'methode',
          stepBadge: 'Dédouanement',
          stepTheme: 'Les étapes',
          stepTitle: 'Suivre les étapes d’un dédouanement',
          paragraphText:
            "Les étapes d’une importation :\n" +
            "• **1. Dossier préalable** (documents, autorisations) : guichet unique.\n" +
            "• **2. Classification et valeur** des marchandises : rapport final de classification et de valeur.\n" +
            "• **3. Déclaration en douane** : le transitaire, dans le système de dédouanement.\n" +
            "• **4. Liquidation et paiement** des droits et taxes, avec la banque.\n" +
            "• **5. Contrôle** (documentaire, scanner, physique) puis enlèvement.",
          visualSchema: FIG.dedouanement,
          exercise: qcm(
            `${C6}_p2_q2`,
            "Quel acteur dépose en principe la déclaration en douane dans le système de dédouanement pour le compte de l’importateur ?",
            ['Le comptable public', 'Le déclarant en douane, ou transitaire', 'La Cour des comptes', 'Le contribuable local'],
            1,
            "La déclaration en douane est déposée par le déclarant (transitaire) dans le système de dédouanement automatisé.",
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'methode',
          stepBadge: 'Recouvrement',
          stepTheme: 'Chaîne numérique',
          stepTitle: 'Suivre la chaîne de recouvrement par paiement mobile',
          paragraphText:
            "Le recouvrement numérique suit six étapes.\n" +
            "• **1.** Avis de paiement avec montant et référence unique.\n" +
            "• **2.** Choix du canal : banque, carte, mobile.\n" +
            "• **3.** Paiement et confirmation en temps réel.\n" +
            "• **4.** Notification à l’administration et rapprochement automatique.\n" +
            "• **5.** Reversement au Trésor et comptabilisation.\n" +
            "• **6.** Justificatif et mise à jour du dossier.",
          visualSchema: FIG.recouvrement,
          exercise: trou(
            `${C6}_p2_q3`,
            "Pour que l’administration puisse rapprocher automatiquement un paiement mobile du bon contribuable, chaque avis de paiement doit porter une référence ___.",
            ['unique', 'manuscrite', 'facultative', 'commune'],
            0,
            "La référence de paiement unique permet le rapprochement automatique ; sans elle, le paiement reste orphelin.",
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'propriete',
          stepBadge: 'Bilan',
          stepTheme: 'Atouts et limites',
          stepTitle: 'Peser les atouts et les limites du paiement mobile',
          paragraphText:
            "Le paiement mobile a des atouts et des limites.\n" +
            "• **Atouts** : accessibilité, rapidité, traçabilité, moins d’espèces et de détournements, inclusion des petits contribuables.\n" +
            "• **Limites** : frais de transaction, fraude, usurpation d’identité et hameçonnage, interopérabilité imparfaite, rapprochement exigeant, fracture numérique et couverture réseau.",
          exercise: qcm(
            `${C6}_p2_q4`,
            "Un contribuable reçoit un faux message qui l’invite à payer son impôt sur un numéro qui n’appartient pas à l’administration. Quelle limite du paiement mobile cela illustre-t-il ?",
            [
              "L’inclusion financière",
              "La fraude par hameçonnage",
              "La traçabilité",
              "La réduction des paiements en espèces",
            ],
            1,
            "Les faux messages qui détournent les paiements relèvent de la fraude par hameçonnage, une limite à prévenir par l’information et la sécurité.",
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'methode',
          stepBadge: 'Indicateurs',
          stepTheme: 'Taux et coût',
          stepTitle: 'Calculer les indicateurs de suivi',
          paragraphText:
            "Deux indicateurs clés.\n" +
            "• **Taux de télédéclaration** : déclarations en ligne ÷ déclarations totales ; exemple 9 000 ÷ 12 000 = 75 %.\n" +
            "• **Coût de collecte** : coûts ÷ recettes collectées ; exemple 2 millions ÷ 400 millions = 0,5 %.\n" +
            "• **Autres** : délai entre échéance et encaissement, taux d’erreurs et de rejets.",
          visualSchema: FIG.indicateurs,
          formula: { name: 'Taux de télédéclaration', formula: '\\dfrac{\\text{déclarations en ligne}}{\\text{déclarations totales}} \\times 100' },
          exercise: qcm(
            `${C6}_p2_q5`,
            "Sur 9 000 déclarations de l’année, 6 300 ont été déposées en ligne. Quel est le taux de télédéclaration ?",
            ['63 %', '70 %', '75 %', '143 %'],
            1,
            "Taux de télédéclaration = 6 300 ÷ 9 000 = 0,7, soit 70 %.",
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'exemple',
          stepBadge: 'Indicateurs',
          stepTheme: 'Coût de collecte',
          stepTitle: 'Interpréter le coût de collecte',
          paragraphText:
            "Le coût de collecte mesure ce que coûte chaque franc encaissé.\n" +
            "• **Formule** : coûts de collecte ÷ recettes collectées × 100.\n" +
            "• **Lecture** : plus il est faible, plus le recouvrement est efficace.\n" +
            "• **Intérêt** : comparer un canal numérique et un guichet physique.",
          visualSchema: FIG.cout,
          formula: { name: 'Coût de collecte', formula: '\\dfrac{\\text{coûts de collecte}}{\\text{recettes collectées}} \\times 100' },
          exercise: qcm(
            `${C6}_p2_q6`,
            "Un service local a dépensé 3 millions de FCFA pour collecter 150 millions de FCFA de recettes. Quel est son coût de collecte ?",
            ['0,5 %', '2 %', '3 %', '50 %'],
            1,
            "Coût de collecte = 3 ÷ 150 = 0,02, soit 2 % des recettes collectées.",
          ),
        },
        relierStep(
          7,
          'la digitalisation du recouvrement',
          "Chaque outil numérique sert une étape du recouvrement.\nAvant de terminer, vérifie que tu sais relier chaque notion à sa définition, de tête.",
          relier(
            `${C6}_p2_relier`,
            "Recouvrement numérique : relie chaque notion à sa définition.",
            [
              ['Guichet unique', 'Point d’accès unique aux formalités'],
              ['Système de dédouanement', 'Traite les déclarations, calcule les droits'],
              ['Référence de paiement unique', 'Permet le rapprochement automatique'],
              ['Coût de collecte', 'Coûts rapportés aux recettes collectées'],
            ],
            "Le guichet unique et le système douanier digitalisent l’importation ; la référence unique et le coût de collecte servent le recouvrement par paiement mobile.",
          ),
        ),
      ],
    }),
  ],
};
