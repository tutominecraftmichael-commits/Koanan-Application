import type { CurriculumChapter } from '../../../../lib/curriculum/types';
import { makePoint, qcm, relier, relierStep, trou, vraiFaux } from './_helpers';
import { barres, courbe, plan, processus, pyramide } from './_figures';

const C5 = 'lmd_entd_l2_droit_penal_ch5';
const C6 = 'lmd_entd_l2_droit_penal_ch6';
const C7 = 'lmd_entd_l2_droit_penal_ch7';
const C8 = 'lmd_entd_l2_droit_penal_ch8';

// Schémas dessinés par le code : ils reprennent le contenu de la carte, sans résoudre la question.
const FIG = {
  faux: processus(
    'Les trois conditions du faux',
    'Une simple inexactitude ne suffit pas : il faut une altération volontaire, dans un document qui a une portée juridique, pouvant causer le préjudice exigé.',
    {
      direction: 'horizontal',
      steps: [
        { label: 'Altération volontaire de la vérité', kind: 'start', color: 'orange' },
        { label: 'Dans un document à portée juridique', sublabel: 'facture, contrat, pièce bancaire', kind: 'process', color: 'blue' },
        { label: 'Pouvant causer un préjudice', kind: 'end', color: 'violet' },
      ],
    },
  ),
  deuxFaux: pyramide(
    'Faux matériel ou faux intellectuel',
    'Le faux matériel se voit sur le document lui-même ; le faux intellectuel se cache dans un document d’apparence parfaitement régulière.',
    {
      style: 'stack',
      layers: [
        { badge: 'M', title: 'Faux matériel : la fabrication', subtitle: 'signature imitée, montant modifié, clause ajoutée, document entièrement créé', color: 'orange' },
        { badge: 'I', title: 'Faux intellectuel : le contenu', subtitle: 'bonne forme, vraie signature, mais des faits volontairement inexacts', color: 'violet' },
      ],
    },
  ),
  troisRoles: pyramide(
    'Une même fausse facture, plusieurs rôles possibles',
    'La fausse facture relève du faux et de l’usage de faux ; selon ce qu’elle a servi à faire, une autre qualification s’y ajoute. On applique ensuite les règles de concours, sans additionner mécaniquement les peines.',
    {
      style: 'stack',
      layers: [
        { badge: '1', title: 'Elle provoque un paiement', subtitle: 'escroquerie possible', color: 'orange' },
        { badge: '2', title: 'Elle justifie une dépense déjà décidée', subtitle: 'abus de biens sociaux possible', color: 'violet' },
        { badge: '3', title: 'Elle dissimule un mouvement de fonds', subtitle: 'blanchiment possible', color: 'blue' },
      ],
    },
  ),
  quatrePieces: processus(
    'Rapprocher les quatre pièces d’un achat',
    'Chaque paiement doit s’appuyer sur une commande, une livraison et une facture cohérentes. Une pièce qui manque ou ne concorde pas signale une anomalie à expliquer.',
    {
      direction: 'horizontal',
      steps: [
        { label: 'Bon de commande', kind: 'start', color: 'blue' },
        { label: 'Livraison', kind: 'process', color: 'violet' },
        { label: 'Facture', kind: 'process', color: 'orange' },
        { label: 'Paiement', kind: 'end', color: 'green' },
      ],
    },
  ),
  irregularite: pyramide(
    'De l’irrégularité à la fraude',
    'Seule la simulation intentionnelle oriente vers une infraction de constitution ; les deux premiers cas restent en principe civils ou administratifs.',
    {
      style: 'stack',
      layers: [
        { badge: '1', title: 'Formalité omise', subtitle: 'question civile ou administrative', color: 'slate' },
        { badge: '2', title: 'Erreur d’évaluation de bonne foi', subtitle: 'pas une fraude', color: 'blue' },
        { badge: '3', title: 'Simulation intentionnelle', subtitle: 'peut relever du pénal', color: 'orange' },
      ],
    },
  ),
  valeurApport: courbe(
    'La valeur se juge au jour de l’apport',
    'Exemple : un bien apporté pour sa valeur réelle de 100 millions F CFA perd 40 % deux ans plus tard. Cette baisse du marché ne rend pas l’apport frauduleux ; on recherche ce qui était connu à la date de l’apport.',
    {
      xMin: 0, xMax: 4, yMin: 0, yMax: 120, xStep: 1, yStep: 20, xLabel: 'années', yLabel: 'valeur',
      curves: [
        { label: 'valeur de marché du bien', color: 'blue', pieces: [{ expr: '100', from: 0, to: 1 }, { expr: '120-20*x', from: 1, to: 3 }, { expr: '60', from: 3, to: 4 }] },
      ],
      horizontalLines: [{ y: 100, label: 'valeur retenue à l’apport', color: 'green' }],
      points: [
        { x: 0, y: 100, label: 'apport : valeur juste', color: 'green' },
        { x: 3, y: 60, label: 'baisse ultérieure', color: 'orange' },
      ],
    },
  ),
  dividende: barres(
    'Trésorerie n’est pas bénéfice (millions F CFA)',
    'Exemple : 12 millions F CFA en banque, dont 10 empruntés, mais seulement 2 millions de bénéfice distribuable. Le dividende ne peut pas dépasser ces 2 millions.',
    {
      bars: [
        { label: 'Trésorerie disponible', value: 12, color: 'slate', annotation: '12 (dont 10 empruntés)' },
        { label: 'Bénéfice distribuable', value: 2, color: 'green', annotation: '2 : plafond du dividende' },
      ],
    },
  ),
  bilan: barres(
    'Des comptes maquillés (millions F CFA)',
    'Exemple : 15 millions F CFA de créances fictives gonflent l’actif, une dette omise de 15 millions réduit le passif. Les comptes publiés donnent une image trop favorable.',
    {
      bars: [
        { label: 'Actif réel', value: 80, color: 'blue', annotation: '80' },
        { label: 'Actif publié', value: 95, color: 'orange', annotation: '95 : +15 fictifs' },
        { label: 'Passif réel', value: 70, color: 'blue', annotation: '70' },
        { label: 'Passif publié', value: 55, color: 'orange', annotation: '55 : dette omise' },
      ],
    },
  ),
  patrimoines: plan(
    'Deux patrimoines distincts',
    'La société a son propre patrimoine. Le dirigeant le gère, il ne le possède pas : l’utiliser à des fins personnelles est un usage déloyal.',
    {
      xMin: 0, xMax: 12, yMin: -0.6, yMax: 4.6, pas: 0, axes: false, hauteur: 230,
      cercles: [
        { c: [2.8, 2], r: 1.8, color: 'green', fill: true },
        { c: [9.2, 2], r: 1.8, color: 'blue', fill: true },
      ],
      segments: [{ a: [4.7, 2.2], b: [7.2, 2.2], color: 'red', dashed: true, arrow: true, width: 2.5 }],
      textes: [
        { at: [2.8, 2.3], text: 'Patrimoine', color: 'green', bold: true, size: 12 },
        { at: [2.8, 1.7], text: 'de la société', color: 'green', bold: true, size: 12 },
        { at: [9.2, 2.3], text: 'Patrimoine', color: 'blue', bold: true, size: 12 },
        { at: [9.2, 1.7], text: 'du dirigeant', color: 'blue', bold: true, size: 12 },
        { at: [6, 2.9], text: 'usage personnel', color: 'red', bold: true },
        { at: [6, 1.4], text: 'interdit', color: 'red', bold: true },
        { at: [6, -0.2], text: 'gérer n’est pas posséder', color: 'slate', bold: true, size: 12 },
      ],
    },
  ),
  garantie: processus(
    'Engager la signature de la société',
    'Quand la société garantit la dette personnelle du dirigeant, elle prend un risque dès la signature, même si la banque ne lui demande jamais de payer.',
    {
      direction: 'horizontal',
      steps: [
        { label: 'Prêt personnel', sublabel: 'la banque prête au dirigeant', kind: 'start', color: 'blue' },
        { label: 'Garantie de la société', sublabel: 'son crédit est engagé', kind: 'process', color: 'orange' },
        { label: 'Risque imposé', sublabel: 'dès la signature, sans décaissement', kind: 'end', color: 'violet' },
      ],
    },
  ),
  filtreAbs: processus(
    'Mauvaise gestion ou abus de biens sociaux ?',
    'L’abus ne sanctionne pas l’échec : il faut réunir les trois conditions, l’une après l’autre.',
    {
      direction: 'vertical',
      steps: [
        { label: 'Usage contraire à l’intérêt social ?', kind: 'decision', color: 'blue', branchLabel: 'Non', branchTarget: 'décision de gestion, même risquée' },
        { label: 'Finalité interdite ?', sublabel: 'fins personnelles, ou société où le dirigeant est intéressé', kind: 'decision', color: 'violet', branchLabel: 'Non', branchTarget: 'pas d’abus de biens sociaux' },
        { label: 'Mauvaise foi prouvée ?', kind: 'decision', color: 'orange', branchLabel: 'Non', branchTarget: 'pas d’infraction' },
        { label: 'Abus de biens sociaux', sublabel: 'les trois conditions sont réunies', kind: 'end', color: 'green' },
      ],
    },
  ),
  procedures: pyramide(
    'Les procédures collectives OHADA',
    'Plus la situation de l’entreprise est grave, plus la procédure est lourde ; des mesures peuvent aussi viser le dirigeant.',
    {
      style: 'stack',
      layers: [
        { badge: '1', title: 'Procédures préventives', subtitle: 'conciliation, règlement préventif', color: 'green' },
        { badge: '2', title: 'Redressement judiciaire', subtitle: 'sauver l’entreprise', color: 'orange' },
        { badge: '3', title: 'Liquidation des biens', subtitle: 'réaliser l’actif pour payer les créanciers', color: 'violet' },
      ],
    },
  ),
  cessation: barres(
    'Tester la cessation des paiements (millions F CFA)',
    'Exemple : 12 millions F CFA de dettes échues, dont 2 avec un délai accordé, soit 10 millions exigibles ; 4 millions disponibles et 3 de crédit mobilisable, soit 7 millions. 7 < 10 : cessation des paiements.',
    {
      bars: [
        { label: 'Passif exigible', value: 10, color: 'orange', annotation: '12 − 2 = 10' },
        { label: 'Ressources mobilisables', value: 7, color: 'blue', annotation: '4 + 3 = 7' },
      ],
    },
  ),
  banqueroute: barres(
    'Banqueroute simple et frauduleuse',
    'Banqueroute simple : 3 mois à 2 ans et 300 000 à 1 000 000 F CFA. Banqueroute frauduleuse : 1 à 5 ans et 1 à 3 millions F CFA.',
    {
      yLabel: 'Emprisonnement maximal',
      unit: 'ans',
      bars: [
        { label: 'Banqueroute simple', value: 2, color: 'blue', annotation: '2 ans' },
        { label: 'Banqueroute frauduleuse', value: 5, color: 'orange', annotation: '5 ans' },
      ],
    },
  ),
  troisMecanismes: pyramide(
    'Trois mécanismes à ne pas confondre',
    'Ils peuvent se cumuler, chacun selon sa nature et ses propres conditions.',
    {
      style: 'stack',
      layers: [
        { badge: 'P', title: 'Banqueroute', subtitle: 'infraction pénale', color: 'orange' },
        { badge: 'S', title: 'Faillite personnelle', subtitle: 'sanction professionnelle des procédures collectives', color: 'violet' },
        { badge: 'R', title: 'Action en responsabilité', subtitle: 'faire supporter une dette au dirigeant', color: 'blue' },
      ],
    },
  ),
};

// ==========================================================================
// CHAPITRE 5 : LE FAUX ET L'USAGE DE FAUX DANS LES AFFAIRES
// ==========================================================================
export const DROIT_PENAL_CH5: CurriculumChapter = {
  id: C5,
  subjectId: 'lmd_droit_penal_affaires',
  gradeLevel: 'lmd_entd_l2',
  order: 5,
  title: 'Chapitre 5 — Le faux et l’usage de faux dans les affaires',
  summary:
    "Définir le faux en écriture privée, de commerce ou de banque, le distinguer des fausses attestations, opposer faux matériel et faux intellectuel, caractériser l’usage de faux et réunir les preuves documentaires.",
  contentVersion: 2,
  source: 'ENTD L2 — Droit pénal des affaires, chapitre 5',
  points: [
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C5}_p1`,
      order: 1,
      title: 'Le faux : notion, régimes et formes',
      summary:
        "Comprendre ce que protège le faux, distinguer le faux en écriture privée, de commerce ou de banque et les fausses attestations, et opposer faux matériel et faux intellectuel.",
      conceptExplanation:
        "Les affaires reposent sur des écrits qui établissent des pouvoirs, des engagements ou des opérations : factures, contrats, attestations, procès-verbaux, pièces bancaires. Le faux porte atteinte à la confiance attachée à ces documents.\n\n" +
        "L’article 479 du Code pénal sanctionne le faux en écriture privée, de commerce ou de banque, en renvoyant aux procédés décrits par le Code. Il prévoit un à cinq ans d’emprisonnement et 300 000 à 3 000 000 de francs CFA d’amende, et punit aussi la tentative de faux, l’usage conscient de la pièce fausse et la tentative d’usage. Les faux certificats et fausses attestations (article 481) obéissent à un régime distinct, moins sévère : l’établissement conscient d’une attestation matériellement inexacte, sa falsification et son usage conscient sont punis de six mois à deux ans d’emprisonnement et de 50 000 à 500 000 francs CFA d’amende, ou de l’une de ces peines seulement, avec une aggravation lorsque le document est établi par un agent public dans ses fonctions. Le régime applicable dépend donc de la nature exacte de la pièce.\n\n" +
        "Pour établir un faux, il faut montrer que la vérité a été volontairement modifiée dans un document ayant une portée juridique, et que cette modification peut causer le préjudice exigé par la loi. Une inexactitude sans portée juridique ne se confond pas avec la fabrication d’une preuve de paiement ou d’une autorisation.\n\n" +
        "Le faux matériel affecte la fabrication ou l’apparence du document : signature imitée, montant modifié, clause ajoutée, document entièrement créé. Le faux intellectuel porte sur le contenu : le document semble régulier, mais il rapporte volontairement des faits inexacts. Cette distinction est un outil d’analyse ; elle ne dispense pas d’identifier le texte exact.",
      keyRule:
        "Faux = altération volontaire de la vérité dans un document à portée juridique, pouvant causer un préjudice ; faux matériel (apparence) ou intellectuel (contenu) ; faux en écriture de commerce et fausse attestation n’ont pas le même régime.",
      workedExample: {
        title: 'Classer trois anomalies documentaires',
        statement:
          "Dans une entreprise : (1) une facture exacte a été classée dans le mauvais dossier ; (2) le montant d’un bon de commande a été gratté et augmenté ; (3) une facture d’apparence parfaite décrit une prestation qui n’a jamais eu lieu.",
        methodSteps: [
          "Anomalie 1 : erreur d’archivage, la vérité du document n’est pas altérée : pas de faux.",
          "Anomalie 2 : l’apparence du document a été modifiée (montant) : faux matériel à examiner.",
          "Anomalie 3 : le document est régulier en apparence mais son contenu est mensonger : faux intellectuel à examiner.",
          "Dans les cas 2 et 3, vérifier la portée juridique, le préjudice possible et l’intention, puis le texte exact.",
        ],
        conclusion:
          "Seules les anomalies 2 et 3 peuvent relever du faux ; la première est une erreur de classement sans altération de la vérité.",
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Faux',
          stepTheme: 'Altérer la vérité',
          stepTitle: 'Définir le faux',
          paragraphText:
            "Le faux protège la confiance attachée aux écrits des affaires.\n" +
            "• **Altération volontaire** de la vérité.\n" +
            "• **Dans un document** ayant une portée juridique (facture, contrat, pièce bancaire).\n" +
            "• **Pouvant causer** le préjudice exigé par la loi.",
          visualSchema: FIG.faux,
          exercise: vraiFaux(
            `${C5}_p1_q1`,
            "Vrai ou faux : toute inexactitude dans un document, même sans portée juridique, constitue un faux.",
            false,
            "Le faux suppose une altération volontaire dans un document ayant une portée juridique et pouvant causer un préjudice.",
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'propriete',
          stepBadge: 'Régimes',
          stepTheme: 'Nature de la pièce',
          stepTitle: 'Distinguer les régimes de faux',
          paragraphText:
            "Deux régimes principaux :\n" +
            "• **Faux en écriture privée, de commerce ou de banque** : un à cinq ans et 300 000 à 3 000 000 de francs CFA.\n" +
            "• **Fausse attestation ou faux certificat** : régime distinct, moins sévère, aggravé si établi par un agent public.\n" +
            "• **Le régime** dépend de la nature exacte de la pièce.",
          exercise: qcm(
            `${C5}_p1_q2`,
            "Pourquoi faut-il identifier précisément la nature d’un document faux avant de citer une peine ?",
            [
              "Parce que le faux en écriture de commerce et la fausse attestation n’ont pas le même régime",
              "Parce que tous les faux ont exactement la même peine",
              "Parce que seule la couleur du papier compte",
              "Parce que les fausses attestations ne sont jamais punies",
            ],
            0,
            "Le Code prévoit des régimes distincts selon la pièce : écriture de commerce ou de banque d’un côté, attestation ou certificat de l’autre.",
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'definition',
          stepBadge: 'Matériel',
          stepTheme: 'L’apparence',
          stepTitle: 'Reconnaître le faux matériel',
          paragraphText:
            "Le faux matériel touche la fabrication ou l’apparence du document.\n" +
            "• **Exemples** : signature imitée, montant modifié, clause ajoutée.\n" +
            "• **Ou** document entièrement créé.",
          exercise: trou(
            `${C5}_p1_q3`,
            "Imiter la signature d’un fournisseur sur un bon de livraison est un faux ___.",
            ['matériel', 'intellectuel', 'moral', 'légal'],
            0,
            "L’imitation d’une signature modifie la fabrication du document : c’est un faux matériel.",
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'definition',
          stepBadge: 'Intellectuel',
          stepTheme: 'Le contenu',
          stepTitle: 'Reconnaître le faux intellectuel',
          paragraphText:
            "Le faux intellectuel porte sur le contenu.\n" +
            "• **Le document semble régulier** : bonne forme, vraie signature.\n" +
            "• **Mais il rapporte volontairement** des faits inexacts.\n" +
            "• **Exemple** : une facture authentique pour une prestation inexistante.",
          visualSchema: FIG.deuxFaux,
          exercise: qcm(
            `${C5}_p1_q4`,
            "Un prestataire établit, avec son vrai papier à en-tête et sa vraie signature, une facture pour une mission qu’il n’a jamais réalisée. De quelle forme de faux s’agit-il ?",
            ["D’un faux intellectuel", "D’un faux matériel", "D’une simple erreur de classement", "D’aucun faux"],
            0,
            "Le document est authentique dans sa forme mais mensonger dans son contenu : c’est un faux intellectuel.",
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Erreur ≠ faux',
          stepTitle: 'Ne pas confondre erreur et faux',
          paragraphText:
            "Une erreur n’est pas une falsification.\n" +
            "• **Facture exacte mal classée** : erreur d’archivage, pas de faux.\n" +
            "• **Facture créée** pour une prestation inexistante afin de justifier un paiement : support falsifié à analyser.\n" +
            "• **Le critère** : l’altération volontaire de la vérité.",
          exercise: vraiFaux(
            `${C5}_p1_q5`,
            "Vrai ou faux : une facture exacte mais classée dans le mauvais dossier par un comptable constitue un faux.",
            false,
            "La vérité du document n’est pas altérée : une erreur d’archivage ne prouve pas un faux.",
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'propriete',
          stepBadge: 'Tentative',
          stepTheme: 'Ce qui est puni',
          stepTitle: 'Connaître les comportements punis',
          paragraphText:
            "Le texte sur le faux en écriture de commerce ou de banque punit :\n" +
            "• **Le faux** lui-même et sa **tentative**.\n" +
            "• **L’usage conscient** de la pièce fausse et sa **tentative**.\n" +
            "• **Fabriquer** et **utiliser** sont donc deux comportements distincts.",
          exercise: qcm(
            `${C5}_p1_q6`,
            "Lequel de ces comportements n’est PAS visé par le texte sur le faux en écriture de commerce ?",
            [
              "Recevoir un document faux sans savoir qu’il l’est",
              "Fabriquer une fausse facture",
              "Utiliser sciemment une fausse facture",
              "Tenter de fabriquer une fausse facture",
            ],
            0,
            "Le texte punit le faux, l’usage conscient et leurs tentatives ; recevoir un faux sans le savoir n’est pas un usage conscient.",
          ),
        },
        relierStep(
          7,
          'les formes de faux',
          "Chaque anomalie a sa qualification.\nAvant de continuer, vérifie que tu sais relier chaque situation à sa forme, de tête.",
          relier(
            `${C5}_p1_relier`,
            "Faux : relie chaque situation à sa qualification.",
            [
              ['Montant gratté et modifié', 'Faux matériel'],
              ['Facture régulière, prestation inventée', 'Faux intellectuel'],
              ['Facture exacte mal classée', 'Pas de faux'],
              ['Attestation inexacte établie sciemment', 'Régime des fausses attestations'],
            ],
            "Le faux suppose une altération volontaire de la vérité ; la nature de la pièce détermine le régime.",
          ),
        ),
      ],
    }),

    // ------------------------------------------------------------------------
    makePoint({
      id: `${C5}_p2`,
      order: 2,
      title: 'L’usage de faux et la preuve documentaire',
      summary:
        "Caractériser l’usage de faux, articuler les qualifications autour d’une facture, et réunir les preuves documentaires sans conclure trop vite contre le signataire.",
      conceptExplanation:
        "L’usage de faux consiste à se servir sciemment du document faux dans les conditions sanctionnées par la loi. Le fabricant et l’utilisateur peuvent être des personnes différentes ; il faut dater la création et chaque usage utile. Recevoir un document faux ne suffit pas à établir un usage conscient.\n\n" +
        "Une facture peut jouer plusieurs rôles : provoquer un paiement, justifier une dépense déjà décidée ou dissimuler un mouvement de trésorerie. Le rôle retenu oriente les qualifications : faux, usage de faux, escroquerie, abus de biens sociaux ou blanchiment selon les faits. Il faut ensuite appliquer les règles de concours d’infractions, et non additionner mécaniquement toutes les peines possibles.\n\n" +
        "Preuve : on examine l’original disponible, les versions successives, les signataires, les métadonnées et la réalité de l’opération. En comparant bon de commande, livraison, facture et paiement, on repère les incohérences. Une anomalie ne prouve pas seule la culpabilité de celui dont le nom apparaît sur la pièce. La signature et l’origine d’un fichier se discutent : une adresse électronique ou un compte utilisateur peut avoir été partagé ou compromis. Il faut vérifier qui avait accès au fichier, quelles instructions ont été données et quelles autres traces confirment les faits. Les pièces sont conservées sans modification.\n\n" +
        "Exemple : un responsable achats crée trois factures de prestations inexistantes ; le directeur les valide en sachant que les sommes serviront à sa dépense privée ; le comptable, qui ignore la fiction, les enregistre. La fabrication peut constituer un faux ; la validation consciente, un usage de faux et un moyen de détourner les fonds sociaux ; le comptable n’est pas automatiquement coupable : sa connaissance doit être établie. Un visa hiérarchique ne prouve ni la régularité de l’opération ni la culpabilité de tous les intervenants.",
      keyRule:
        "Usage de faux = se servir sciemment d’un document faux ; fabricant et utilisateur peuvent différer ; on compare commande, livraison, facture et paiement, et on ne déduit pas la culpabilité du seul nom figurant sur la pièce.",
      workedExample: {
        title: 'Rapprocher les pièces d’un achat',
        statement:
          "Une facture de 4 millions de francs CFA a été payée à un fournisseur. Il existe un bon de commande, mais aucun bon de livraison, et le fournisseur est inconnu des services techniques. Comment procéder ?",
        methodSteps: [
          "Comparer les quatre pièces : bon de commande, livraison, facture, paiement ; ici, la livraison manque.",
          "Vérifier la réalité de l’opération : la prestation a-t-elle été exécutée ? par qui ?",
          "Examiner l’original, les versions successives, les signataires et les métadonnées du fichier.",
          "Identifier qui a créé, validé et utilisé la facture, et ce que chacun savait.",
        ],
        conclusion:
          "L’absence de livraison est une incohérence sérieuse, mais elle ne désigne pas à elle seule un coupable : il faut établir la création, l’usage et la connaissance de chacun.",
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Usage',
          stepTheme: 'Se servir sciemment',
          stepTitle: 'Définir l’usage de faux',
          paragraphText:
            "L’usage de faux consiste à se servir sciemment d’un document faux.\n" +
            "• **Fabricant et utilisateur** peuvent être des personnes différentes.\n" +
            "• **Dater** la création et chaque usage.\n" +
            "• **Recevoir** un faux ne suffit pas.",
          exercise: trou(
            `${C5}_p2_q1`,
            "L’usage de faux consiste à se servir ___ d’un document que l’on sait faux.",
            ['sciemment', 'gratuitement', 'publiquement', 'rarement'],
            0,
            "L’usage n’est punissable que s’il est conscient : la personne sait que le document est faux.",
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Recevoir ≠ utiliser',
          stepTitle: 'Distinguer réception et usage conscient',
          paragraphText:
            "Avoir un faux entre les mains ne suffit pas.\n" +
            "• **Il faut prouver** que la personne savait que le document était faux.\n" +
            "• **Et** qu’elle s’en est servie dans les conditions prévues par la loi.",
          exercise: vraiFaux(
            `${C5}_p2_q2`,
            "Vrai ou faux : un employé qui transmet à la comptabilité une facture fausse qu’il croit authentique commet un usage de faux.",
            false,
            "L’usage de faux suppose la connaissance de la fausseté ; sans elle, il n’y a pas d’usage conscient.",
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'methode',
          stepBadge: 'Rôle',
          stepTheme: 'Que fait la facture ?',
          stepTitle: 'Articuler les qualifications',
          paragraphText:
            "Une même facture peut avoir plusieurs rôles :\n" +
            "• **Provoquer un paiement** : escroquerie possible.\n" +
            "• **Justifier une dépense** déjà décidée : abus de biens sociaux possible.\n" +
            "• **Dissimuler** un mouvement de fonds : blanchiment possible.\n" +
            "• **Puis** appliquer les règles de concours, sans additionner mécaniquement les peines.",
          visualSchema: FIG.troisRoles,
          exercise: qcm(
            `${C5}_p2_q3`,
            "Un dirigeant fait établir une fausse facture pour justifier en comptabilité un paiement qu’il s’est fait à lui-même avec les fonds de la société. Quelles qualifications examiner ?",
            [
              "Le faux et l’usage de faux, ainsi que l’atteinte aux fonds sociaux",
              "Seulement une erreur comptable",
              "Uniquement le vol, puisqu’il a pris de l’argent",
              "Aucune, puisque le paiement a été comptabilisé",
            ],
            0,
            "La facture sert à justifier une dépense personnelle : faux, usage de faux et abus de biens sociaux sont à examiner, avec les règles de concours.",
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'methode',
          stepBadge: 'Preuve',
          stepTheme: 'Rapprocher les pièces',
          stepTitle: 'Réunir la preuve documentaire',
          paragraphText:
            "Pour prouver un faux :\n" +
            "• **Examiner** l’original, les versions successives, les signataires, les métadonnées.\n" +
            "• **Rapprocher** bon de commande, livraison, facture et paiement.\n" +
            "• **Conserver** les pièces sans les modifier.",
          visualSchema: FIG.quatrePieces,
          exercise: qcm(
            `${C5}_p2_q4`,
            "Quel rapprochement permet le mieux de repérer une facture de complaisance ?",
            [
              "Comparer le bon de commande, la livraison, la facture et le paiement",
              "Vérifier seulement que la facture est signée",
              "Vérifier seulement le montant total des ventes de l’année",
              "Demander l’avis d’un client au hasard",
            ],
            0,
            "Le rapprochement des quatre pièces révèle les incohérences, par exemple une facture payée sans aucune livraison.",
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Le nom sur la pièce',
          stepTitle: 'Ne pas accuser le seul signataire apparent',
          paragraphText:
            "Une anomalie ne désigne pas automatiquement un coupable.\n" +
            "• **Un compte utilisateur** ou une adresse électronique a pu être partagé ou piraté.\n" +
            "• **Vérifier** qui avait accès au fichier, quelles instructions ont été données, quelles autres traces existent.",
          exercise: vraiFaux(
            `${C5}_p2_q5`,
            "Vrai ou faux : si une fausse facture a été envoyée depuis la messagerie d’un salarié, ce salarié est forcément l’auteur du faux.",
            false,
            "Le compte a pu être partagé ou compromis : il faut vérifier les accès, les instructions et d’autres traces.",
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'exemple',
          stepBadge: 'Exemple',
          stepTheme: 'Trois intervenants',
          stepTitle: 'Analyser chaque intervenant',
          paragraphText:
            "Dans une chaîne de validation :\n" +
            "• **Celui qui fabrique** la fausse facture : faux.\n" +
            "• **Celui qui valide sciemment** pour détourner des fonds : usage de faux et atteinte aux fonds sociaux.\n" +
            "• **Celui qui enregistre** sans connaître la fiction : pas automatiquement coupable.\n" +
            "• **Un visa hiérarchique** ne prouve ni la régularité ni la culpabilité de tous.",
          exercise: qcm(
            `${C5}_p2_q6`,
            "Un comptable enregistre des factures validées par sa direction, sans savoir qu’elles sont fictives. Quelle est sa situation ?",
            [
              "Il n’est pas automatiquement coupable : sa connaissance doit être établie",
              "Il est forcément coupable de faux",
              "Il est forcément coupable d’usage de faux",
              "Il est responsable à la place de la direction",
            ],
            0,
            "L’enregistrement d’une pièce validée ne prouve pas la connaissance de la fraude ; il faut établir ce qu’il savait.",
          ),
        },
        relierStep(
          7,
          'l’usage de faux',
          "Chaque étape de la chaîne a son analyse.\nAvant de terminer, vérifie que tu sais relier chaque notion à sa règle, de tête.",
          relier(
            `${C5}_p2_relier`,
            "Usage de faux : relie chaque notion à sa règle.",
            [
              ['Usage de faux', 'Se servir sciemment d’un faux'],
              ['Rapprochement des pièces', 'Commande, livraison, facture, paiement'],
              ['Compte utilisateur', 'Peut avoir été partagé ou piraté'],
              ['Visa hiérarchique', 'Ne prouve pas la régularité'],
            ],
            "On prouve la fabrication, l’usage et la connaissance de chacun ; les pièces se croisent et se conservent intactes.",
          ),
        ),
      ],
    }),
  ],
};

// ==========================================================================
// CHAPITRE 6 : LES INFRACTIONS RELATIVES À LA CONSTITUTION ET À L'INFORMATION SOCIALE
// ==========================================================================
export const DROIT_PENAL_CH6: CurriculumChapter = {
  id: C6,
  subjectId: 'lmd_droit_penal_affaires',
  gradeLevel: 'lmd_entd_l2',
  order: 6,
  title: 'Chapitre 6 — Les infractions relatives à la constitution et à l’information sociale',
  summary:
    "Identifier les infractions liées à la constitution (souscriptions, versements, apports surévalués), aux dividendes fictifs et aux états financiers ne donnant pas une image fidèle, et situer le rôle des organes de contrôle.",
  contentVersion: 2,
  source: 'ENTD L2 — Droit pénal des affaires, chapitre 6',
  points: [
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C6}_p1`,
      order: 1,
      title: 'La constitution de la société et les apports',
      summary:
        "Comprendre ce que protège le droit pénal lors de la constitution, distinguer souscription et versement, et reconnaître la surévaluation frauduleuse d’un apport.",
      conceptExplanation:
        "La constitution d’une société organise des apports, des droits sociaux et un patrimoine distinct. Les tiers et les associés doivent pouvoir se fier à la réalité des opérations déclarées. L’Acte uniforme relatif au droit des sociétés commerciales (AUSCGIE), à partir de son article 886, définit des comportements pénalement répréhensibles liés à la constitution ; leur champ varie selon les actes et les qualités visés.\n\n" +
        "Ces infractions peuvent porter sur la réalité des souscriptions au capital, des versements ou des apports. La souscription est l’engagement d’apporter une somme ou un bien ; le versement est l’exécution de cet engagement. La qualification ne se déduit pas d’une constitution simplement irrégulière : une formalité omise, une erreur d’évaluation et une simulation intentionnelle doivent être distinguées.\n\n" +
        "La surévaluation frauduleuse consiste à attribuer volontairement à un bien apporté une valeur supérieure à sa valeur réelle, dans les conditions prévues par la loi. Il faut rechercher la valeur retenue, les méthodes disponibles, les informations connues et l’intervention de chaque personne. Une variation ultérieure du marché ne prouve pas que l’estimation était frauduleuse au moment de l’apport. Exemple : un équipement annoncé comme neuf et opérationnel est en réalité hors service, ce que les intervenants savaient et ont dissimulé ; l’enjeu n’est pas seulement l’écart de prix, mais la construction délibérée d’une image trompeuse de la contribution au capital.",
      keyRule:
        "Souscription = engagement d’apporter ; versement = exécution ; la surévaluation n’est frauduleuse que si la valeur a été volontairement gonflée avec les informations connues au moment de l’apport.",
      workedExample: {
        title: 'Apport surévalué ou marché défavorable ?',
        statement:
          "Deux associés apportent chacun une machine évaluée à 20 millions de francs CFA. Un an plus tard, la première vaut 12 millions à cause d’une baisse générale des prix. La seconde était, dès l’apport, en panne définitive, ce que son apporteur savait et a caché.",
        methodSteps: [
          "Première machine : la baisse vient du marché après l’apport ; elle ne prouve pas une estimation frauduleuse.",
          "Seconde machine : au moment de l’apport, sa valeur réelle était très inférieure et l’apporteur le savait.",
          "La dissimulation de la panne construit une image trompeuse de l’apport au capital.",
        ],
        conclusion:
          "Seule la seconde situation peut relever de la surévaluation frauduleuse ; la première relève du risque économique.",
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Constitution',
          stepTheme: 'Ce qui est protégé',
          stepTitle: 'Comprendre la protection de la constitution',
          paragraphText:
            "Créer une société, c’est réunir des apports et former un patrimoine distinct.\n" +
            "• **Tiers et associés** doivent pouvoir se fier aux opérations déclarées.\n" +
            "• **L’AUSCGIE** définit des comportements punissables liés à la constitution.\n" +
            "• **Leur champ** varie selon les actes et les qualités visés.",
          exercise: qcm(
            `${C6}_p1_q1`,
            "Que protègent principalement les infractions liées à la constitution d’une société ?",
            [
              "La confiance des tiers et des associés dans la réalité des apports et du capital",
              "Le droit du dirigeant de fixer librement son salaire",
              "Le secret des délibérations",
              "La liberté des prix",
            ],
            0,
            "Ces infractions protègent la réalité du capital et des apports, sur laquelle se fondent les tiers et les associés.",
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'definition',
          stepBadge: 'Capital',
          stepTheme: 'Promettre et payer',
          stepTitle: 'Distinguer souscription et versement',
          paragraphText:
            "Deux étapes à distinguer :\n" +
            "• **Souscription** : l’engagement d’apporter une somme ou un bien.\n" +
            "• **Versement** : l’exécution de cet engagement.\n" +
            "• **Les infractions** peuvent porter sur la réalité de l’une ou de l’autre.",
          exercise: trou(
            `${C6}_p1_q2`,
            "La souscription est l’engagement d’apporter ; le ___ est l’exécution de cet engagement.",
            ['versement', 'dividende', 'bilan', 'contrôle'],
            0,
            "Souscrire, c’est promettre ; verser, c’est exécuter la promesse.",
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Irrégulier ≠ pénal',
          stepTitle: 'Distinguer irrégularité et infraction',
          paragraphText:
            "Une constitution irrégulière n’est pas forcément pénale.\n" +
            "• **Formalité omise** : souvent une question civile ou administrative.\n" +
            "• **Erreur d’évaluation** de bonne foi : pas une fraude.\n" +
            "• **Simulation intentionnelle** : peut relever du pénal.",
          visualSchema: FIG.irregularite,
          exercise: vraiFaux(
            `${C6}_p1_q3`,
            "Vrai ou faux : l’oubli d’une formalité lors de la création d’une société suffit à constituer une infraction pénale de constitution.",
            false,
            "Il faut distinguer la formalité omise, l’erreur d’évaluation et la simulation intentionnelle ; seule cette dernière oriente vers une infraction.",
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'definition',
          stepBadge: 'Surévaluation',
          stepTheme: 'Gonfler un apport',
          stepTitle: 'Reconnaître la surévaluation frauduleuse',
          paragraphText:
            "La surévaluation frauduleuse attribue volontairement à un bien apporté une valeur supérieure à sa valeur réelle.\n" +
            "• **Rechercher** la valeur retenue, les méthodes disponibles, les informations connues.\n" +
            "• **Identifier** l’intervention de chaque personne.",
          exercise: qcm(
            `${C6}_p1_q4`,
            "Lequel de ces faits oriente le plus vers une surévaluation frauduleuse d’apport ?",
            [
              "Un véhicule apporté comme « neuf et en état de marche » alors que l’apporteur savait qu’il était hors d’usage",
              "Un terrain dont la valeur a baissé deux ans après l’apport",
              "Un logiciel dont la valeur a été estimée selon une méthode reconnue",
              "Un apport en numéraire entièrement versé",
            ],
            0,
            "La dissimulation consciente de l’état réel du bien au moment de l’apport révèle une surévaluation volontaire.",
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Le marché après coup',
          stepTitle: 'Apprécier la valeur au moment de l’apport',
          paragraphText:
            "La valeur s’apprécie au moment de l’apport.\n" +
            "• **Une baisse ultérieure** du marché ne prouve pas une estimation frauduleuse.\n" +
            "• **Il faut montrer** ce que les intervenants savaient à la date de l’apport.",
          visualSchema: FIG.valeurApport,
          exercise: vraiFaux(
            `${C6}_p1_q5`,
            "Vrai ou faux : si un bien apporté perd la moitié de sa valeur trois ans après la création de la société, l’apport était forcément frauduleusement surévalué.",
            false,
            "Une variation ultérieure du marché ne prouve pas que l’estimation était frauduleuse au moment de l’apport.",
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Analyser un apport',
          stepTitle: 'Analyser un apport contesté',
          paragraphText:
            "Démarche :\n" +
            "• **Identifier** le bien, sa valeur retenue et la méthode utilisée.\n" +
            "• **Reconstituer** les informations disponibles à la date de l’apport.\n" +
            "• **Établir** qui a évalué, qui savait et qui a dissimulé.",
          exercise: qcm(
            `${C6}_p1_q6`,
            "Pour apprécier un apport contesté, à quelle date faut-il se placer ?",
            [
              "À la date de l’apport, avec les informations alors connues",
              "À la date du procès",
              "À la date de la dernière assemblée",
              "À la date de dissolution de la société",
            ],
            0,
            "La fraude s’apprécie au moment de l’apport : valeur réelle, informations connues et comportement des intervenants à cette date.",
          ),
        },
        relierStep(
          7,
          'la constitution',
          "Chaque notion a sa définition.\nAvant de continuer, vérifie que tu sais relier chaque notion à sa définition, de tête.",
          relier(
            `${C6}_p1_relier`,
            "Constitution : relie chaque notion à sa définition.",
            [
              ['Souscription', 'Engagement d’apporter'],
              ['Versement', 'Exécution de l’engagement'],
              ['Surévaluation frauduleuse', 'Valeur volontairement gonflée'],
              ['Baisse ultérieure du marché', 'Ne prouve pas une fraude'],
            ],
            "La réalité du capital se juge au moment de la constitution, en distinguant erreur, irrégularité et fraude.",
          ),
        ),
      ],
    }),

    // ------------------------------------------------------------------------
    makePoint({
      id: `${C6}_p2`,
      order: 2,
      title: 'Les dividendes fictifs',
      summary:
        "Distinguer bénéfice distribuable et trésorerie, connaître les conditions de la répartition de dividendes fictifs et les peines prévues.",
      conceptExplanation:
        "Le dividende est une distribution décidée sur la base des sommes légalement distribuables. Il ne se confond pas avec la trésorerie disponible : une société peut détenir des fonds empruntés sans avoir réalisé de bénéfice distribuable. L’existence de liquidités ne justifie donc pas, à elle seule, une distribution.\n\n" +
        "L’article 889 de l’AUSCGIE vise les dirigeants qui opèrent sciemment une répartition de dividendes fictifs, en l’absence d’inventaire ou au moyen d’inventaires frauduleux. Il faut établir la distribution, son caractère fictif, et les modalités et connaissances exigées. Une simple proposition de distribution doit être distinguée d’une répartition effectivement opérée.\n\n" +
        "La protection concerne le patrimoine social, les associés et les créanciers : prélever un bénéfice inexistant diminue les ressources qui garantissent les engagements de la société. La restitution éventuellement demandée et la responsabilité pénale sont des conséquences distinctes. La loi nationale de sanction de 2017 prévoit un à cinq ans d’emprisonnement et 1 à 5 millions de francs CFA d’amende.",
      keyRule:
        "Un dividende se distribue sur un bénéfice distribuable, pas sur la trésorerie ; le dirigeant qui répartit sciemment des dividendes fictifs (sans inventaire ou avec un inventaire frauduleux) commet une infraction, même si les actionnaires remboursent ensuite.",
      workedExample: {
        title: 'De la trésorerie sans bénéfice',
        statement:
          "Une société anonyme dispose de 50 millions de francs CFA de trésorerie provenant d’un emprunt bancaire. Ses dirigeants masquent des pertes par des créances inventées et font distribuer 10 millions aux actionnaires. Analyser.",
        methodSteps: [
          "La trésorerie vient d’un emprunt : elle ne prouve pas l’existence d’un bénéfice distribuable.",
          "Reconstituer les sommes légalement distribuables et vérifier l’inventaire : les créances inventées le rendent frauduleux.",
          "La distribution de 10 millions a été effectivement opérée, sciemment, par les dirigeants.",
          "Examiner aussi les états financiers trompeurs, infraction distincte aux conditions différentes.",
        ],
        conclusion:
          "La répartition de dividendes fictifs peut être retenue ; un cumul avec les états financiers trompeurs doit être justifié par des faits distincts.",
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Dividende',
          stepTheme: 'Bénéfice ≠ trésorerie',
          stepTitle: 'Comprendre ce qu’est un dividende',
          paragraphText:
            "Le dividende se distribue sur les sommes légalement distribuables.\n" +
            "• **Ce n’est pas** la trésorerie disponible.\n" +
            "• **Une société** peut avoir des fonds empruntés sans aucun bénéfice.\n" +
            "• **Des liquidités** ne justifient pas, à elles seules, une distribution.",
          visualSchema: FIG.dividende,
          exercise: qcm(
            `${C6}_p2_q1`,
            "Une société a 30 millions de francs CFA sur son compte, tous issus d’un prêt, et a subi une perte sur l’exercice. Peut-elle distribuer un dividende ?",
            [
              "Non : la trésorerie empruntée n’est pas un bénéfice distribuable",
              "Oui : elle dispose de l’argent",
              "Oui, à condition de distribuer moins de la moitié",
              "Oui, si les actionnaires sont d’accord",
            ],
            0,
            "Le dividende suppose un bénéfice distribuable ; des fonds empruntés ne sont pas un bénéfice.",
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'definition',
          stepBadge: 'Infraction',
          stepTheme: 'Dividendes fictifs',
          stepTitle: 'Définir la répartition de dividendes fictifs',
          paragraphText:
            "L’AUSCGIE vise les dirigeants qui opèrent sciemment une répartition de dividendes fictifs :\n" +
            "• **Sans inventaire**, ou\n" +
            "• **Au moyen d’inventaires frauduleux**.\n" +
            "• **À prouver** : la distribution, son caractère fictif, la connaissance du dirigeant.",
          exercise: trou(
            `${C6}_p2_q2`,
            "Les dividendes fictifs sont répartis en l’absence d’inventaire ou au moyen d’inventaires ___.",
            ['frauduleux', 'publics', 'annuels', 'provisoires'],
            0,
            "Le texte vise la répartition sans inventaire ou sur la base d’inventaires frauduleux.",
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Proposer ≠ répartir',
          stepTitle: 'Distinguer proposition et répartition',
          paragraphText:
            "L’infraction vise une répartition effectivement opérée.\n" +
            "• **Une simple proposition** de distribution doit en être distinguée.\n" +
            "• **Il faut établir** que la distribution a bien eu lieu.",
          exercise: vraiFaux(
            `${C6}_p2_q3`,
            "Vrai ou faux : un dirigeant qui se contente de proposer une distribution de dividendes, finalement refusée par l’assemblée, a opéré une répartition de dividendes fictifs.",
            false,
            "Le texte vise une répartition effectivement opérée ; une proposition rejetée n’est pas une répartition.",
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'propriete',
          stepBadge: 'Protection',
          stepTheme: 'Qui est protégé',
          stepTitle: 'Identifier les personnes protégées',
          paragraphText:
            "La répression protège :\n" +
            "• **Le patrimoine social**.\n" +
            "• **Les associés**.\n" +
            "• **Les créanciers** : distribuer un bénéfice inexistant réduit les ressources qui garantissent leurs créances.",
          exercise: qcm(
            `${C6}_p2_q4`,
            "Pourquoi les créanciers sont-ils protégés contre les dividendes fictifs ?",
            [
              "Parce que la distribution réduit les ressources qui garantissent les dettes de la société",
              "Parce qu’ils reçoivent eux aussi des dividendes",
              "Parce qu’ils votent en assemblée",
              "Ils ne sont pas concernés",
            ],
            0,
            "Le patrimoine social est le gage des créanciers ; le vider par une distribution fictive les expose.",
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'propriete',
          stepBadge: 'Peines',
          stepTheme: 'Sanction nationale',
          stepTitle: 'Connaître la sanction',
          paragraphText:
            "L’Acte uniforme décrit l’infraction ; la loi nationale de 2017 fixe la peine.\n" +
            "• **Peine** : un à cinq ans d’emprisonnement et 1 à 5 millions de francs CFA d’amende.\n" +
            "• **Restitution** et responsabilité pénale sont des conséquences distinctes.",
          exercise: vraiFaux(
            `${C6}_p2_q5`,
            "Vrai ou faux : si les actionnaires restituent les dividendes fictifs perçus, la responsabilité pénale du dirigeant disparaît automatiquement.",
            false,
            "La restitution et la responsabilité pénale sont des conséquences distinctes : l’infraction était constituée lors de la répartition.",
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Les étapes',
          stepTitle: 'Analyser une distribution suspecte',
          paragraphText:
            "Démarche :\n" +
            "• **Reconstituer** les sommes légalement distribuables.\n" +
            "• **Vérifier** l’existence et la sincérité de l’inventaire.\n" +
            "• **Établir** la distribution effective et la connaissance des dirigeants.",
          exercise: qcm(
            `${C6}_p2_q6`,
            "Quelle est la première vérification pour savoir si un dividende versé était fictif ?",
            [
              "Reconstituer les sommes légalement distribuables à partir d’un inventaire sincère",
              "Compter le nombre d’actionnaires",
              "Vérifier le solde du compte bancaire le jour du versement",
              "Demander si les actionnaires étaient satisfaits",
            ],
            0,
            "Le caractère fictif se juge par rapport au bénéfice réellement distribuable, établi par un inventaire sincère.",
          ),
        },
        relierStep(
          7,
          'les dividendes fictifs',
          "Chaque notion compte.\nAvant de continuer, vérifie que tu sais relier chaque notion à sa règle, de tête.",
          relier(
            `${C6}_p2_relier`,
            "Dividendes : relie chaque notion à sa règle.",
            [
              ['Dividende', 'Fondé sur un bénéfice distribuable'],
              ['Trésorerie empruntée', 'Ne justifie pas une distribution'],
              ['Dividende fictif', 'Sans inventaire ou inventaire frauduleux'],
              ['Restitution', 'Distincte de la responsabilité pénale'],
            ],
            "Le dividende vient du bénéfice, pas de la caisse ; la répartition fictive est punie même si l’argent revient.",
          ),
        ),
      ],
    }),

    // ------------------------------------------------------------------------
    makePoint({
      id: `${C6}_p3`,
      order: 3,
      title: 'Les états financiers trompeurs et le contrôle',
      summary:
        "Définir l’infraction d’états financiers ne donnant pas une image fidèle, reconnaître les manipulations comptables, distinguer erreur et dissimulation, et situer le rôle des organes de contrôle.",
      conceptExplanation:
        "L’article 890 de l’AUSCGIE vise la publication ou la présentation consciente d’états financiers ne donnant pas une image fidèle des opérations et de la situation de la société, dans le dessein de dissimuler sa véritable situation, même sans distribution de dividendes.\n\n" +
        "Manipulations typiques : des créances fictives gonflent l’actif ; l’omission d’une dette minore le passif ; une écriture volontairement déplacée transforme la perception du résultat. Une erreur comptable ne suffit pas : il faut identifier le dirigeant concerné, les états financiers publiés ou présentés et sa volonté de cacher la véritable situation. Une différence d’appréciation sur une provision ne prouve pas à elle seule une infraction ; il faut examiner les normes, les données disponibles et la volonté éventuelle de dissimuler. À l’inverse, dire que « tout est passé en comptabilité » ne justifie pas des écritures dont la substance est fictive.\n\n" +
        "Sanction : la loi nationale de 2017 prévoit un à cinq ans d’emprisonnement et 1 à 5 millions de francs CFA d’amende ; elle exclut le sursis et les circonstances atténuantes pour les infractions relatives à la gérance, à l’administration et à la direction des sociétés.\n\n" +
        "Contrôle : le contrôle légal vise à fiabiliser l’information et à signaler les difficultés. L’AUSCGIE incrimine certaines entraves aux vérifications et certains comportements des commissaires aux comptes. La certification des comptes ne décharge pas le dirigeant de ses propres responsabilités. Le droit comptable OHADA complète le droit des sociétés ; les entités à but non lucratif ont un système comptable spécifique, et l’on n’applique pas sans vérification à une association toutes les règles d’une société commerciale.",
      keyRule:
        "Présenter ou publier sciemment des états financiers infidèles pour dissimuler la situation de la société est punissable même sans dividende ; une erreur ou un désaccord sur une provision ne suffit pas ; la certification ne décharge pas le dirigeant.",
      workedExample: {
        title: 'Une dette omise dans les comptes',
        statement:
          "Les dirigeants d’une société présentent à l’assemblée des états financiers qui omettent un emprunt bancaire important et inscrivent des créances sur des clients inexistants. Aucun dividende n’est distribué. L’infraction peut-elle être retenue ?",
        methodSteps: [
          "Comportement : présentation d’états financiers à l’assemblée.",
          "Infidélité : le passif est minoré (dette omise) et l’actif gonflé (créances fictives).",
          "Dessein : ces manipulations cachent la véritable situation de la société.",
          "Absence de dividende : sans incidence, le texte s’applique même sans distribution.",
        ],
        conclusion:
          "L’infraction d’états financiers trompeurs peut être retenue, sous réserve de prouver la connaissance et la volonté de dissimuler des dirigeants.",
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Image fidèle',
          stepTheme: 'Comptes trompeurs',
          stepTitle: 'Définir l’infraction d’états financiers trompeurs',
          paragraphText:
            "L’infraction vise la publication ou la présentation consciente d’états financiers :\n" +
            "• **Ne donnant pas une image fidèle** des opérations et de la situation.\n" +
            "• **Dans le dessein** de dissimuler la véritable situation de la société.\n" +
            "• **Même sans** distribution de dividendes.",
          exercise: vraiFaux(
            `${C6}_p3_q1`,
            "Vrai ou faux : l’infraction d’états financiers ne donnant pas une image fidèle suppose obligatoirement qu’un dividende ait été distribué.",
            false,
            "Le texte s’applique même sans distribution de dividendes : c’est la dissimulation de la situation qui est sanctionnée.",
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'exemple',
          stepBadge: 'Manipulations',
          stepTheme: 'Actif, passif, résultat',
          stepTitle: 'Reconnaître les manipulations comptables',
          paragraphText:
            "Trois manipulations typiques :\n" +
            "• **Créances fictives** : gonflent l’actif.\n" +
            "• **Dette omise** : minore le passif.\n" +
            "• **Écriture déplacée** volontairement : change la perception du résultat.",
          visualSchema: FIG.bilan,
          exercise: qcm(
            `${C6}_p3_q2`,
            "Une société inscrit dans ses comptes des créances sur des clients qui n’existent pas. Quel est l’effet de cette manipulation ?",
            [
              "Elle gonfle l’actif et embellit la situation apparente",
              "Elle augmente le passif",
              "Elle réduit le chiffre d’affaires",
              "Elle n’a aucun effet sur l’image des comptes",
            ],
            0,
            "Des créances fictives augmentent artificiellement l’actif et donnent une image trop favorable de la société.",
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Erreur ou dissimulation',
          stepTitle: 'Distinguer erreur et dissimulation',
          paragraphText:
            "Une erreur comptable ne suffit pas.\n" +
            "• **Une différence d’appréciation** sur une provision ne prouve pas une infraction.\n" +
            "• **Il faut examiner** les normes, les données disponibles et la volonté de dissimuler.\n" +
            "• **À l’inverse**, « tout est passé en comptabilité » ne justifie pas des écritures fictives.",
          exercise: qcm(
            `${C6}_p3_q3`,
            "Un commissaire aux comptes estime qu’une provision aurait dû être plus élevée, alors que le dirigeant a appliqué une méthode reconnue avec les données disponibles. Que peut-on en conclure ?",
            [
              "Ce désaccord ne prouve pas à lui seul une volonté de dissimuler",
              "L’infraction est automatiquement constituée",
              "Le dirigeant doit être poursuivi pour faux",
              "Les comptes sont forcément frauduleux",
            ],
            0,
            "Une différence d’appréciation sur une provision n’établit pas la volonté de cacher la situation ; il faut d’autres éléments.",
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'propriete',
          stepBadge: 'Sanction',
          stepTheme: 'Ni sursis ni atténuantes',
          stepTitle: 'Connaître la sanction',
          paragraphText:
            "La loi nationale de 2017 fixe la sanction :\n" +
            "• **Un à cinq ans** d’emprisonnement et 1 à 5 millions de francs CFA d’amende.\n" +
            "• **Pas de sursis** ni de circonstances atténuantes pour les infractions de direction des sociétés.",
          exercise: trou(
            `${C6}_p3_q4`,
            "Pour les infractions relatives à la direction des sociétés, la loi de sanction exclut le sursis et les circonstances ___.",
            ['atténuantes', 'aggravantes', 'civiles', 'fiscales'],
            0,
            "La loi exclut le sursis et les circonstances atténuantes pour ces infractions, ce qui renforce leur sévérité.",
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'propriete',
          stepBadge: 'Contrôle',
          stepTheme: 'Commissaire aux comptes',
          stepTitle: 'Situer le rôle des organes de contrôle',
          paragraphText:
            "Le contrôle légal fiabilise l’information.\n" +
            "• **Il signale** les difficultés dans le cadre des missions prévues.\n" +
            "• **L’AUSCGIE** punit certaines entraves aux vérifications et certains comportements des commissaires aux comptes.\n" +
            "• **La certification** ne décharge pas le dirigeant.",
          exercise: vraiFaux(
            `${C6}_p3_q5`,
            "Vrai ou faux : dès lors que les comptes ont été certifiés par un commissaire aux comptes, le dirigeant ne peut plus être poursuivi pour des états financiers trompeurs.",
            false,
            "La certification ne décharge pas le dirigeant de ses propres responsabilités ; chaque acteur répond de ses obligations.",
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Associations',
          stepTitle: 'Adapter les règles à l’entité',
          paragraphText:
            "Le droit comptable OHADA complète le droit des sociétés.\n" +
            "• **Distinguer** les obligations de tenue des comptes et les conditions des infractions.\n" +
            "• **Les entités à but non lucratif** ont un système comptable spécifique.\n" +
            "• **Ne pas appliquer** sans vérification à une association toutes les règles d’une société commerciale.",
          exercise: qcm(
            `${C6}_p3_q6`,
            "Une association présente des comptes contestés. Quelle précaution prendre ?",
            [
              "Vérifier les règles comptables propres aux entités à but non lucratif avant de raisonner",
              "Appliquer automatiquement toutes les règles des sociétés anonymes",
              "Considérer qu’une association n’a aucune obligation comptable",
              "Appliquer les règles d’un pays étranger",
            ],
            0,
            "Les entités à but non lucratif ont un système comptable spécifique : on ne transpose pas mécaniquement les règles des sociétés commerciales.",
          ),
        },
        relierStep(
          7,
          'l’information financière',
          "Chaque situation comptable a sa portée.\nAvant de terminer, vérifie que tu sais relier chaque situation à sa conséquence, de tête.",
          relier(
            `${C6}_p3_relier`,
            "Information financière : relie chaque situation à sa portée.",
            [
              ['Créances fictives', 'Gonflent l’actif'],
              ['Dette omise', 'Minore le passif'],
              ['Désaccord sur une provision', 'Ne prouve pas seul l’infraction'],
              ['Comptes certifiés', 'Ne déchargent pas le dirigeant'],
            ],
            "L’infraction suppose des états infidèles présentés sciemment pour cacher la situation ; erreurs et désaccords ne suffisent pas.",
          ),
        ),
      ],
    }),
  ],
};

// ==========================================================================
// CHAPITRE 7 : L'ABUS DE BIENS SOCIAUX ET DU CRÉDIT SOCIAL
// ==========================================================================
export const DROIT_PENAL_CH7: CurriculumChapter = {
  id: C7,
  subjectId: 'lmd_droit_penal_affaires',
  gradeLevel: 'lmd_entd_l2',
  order: 7,
  title: 'Chapitre 7 — L’abus de biens sociaux et du crédit social',
  summary:
    "Identifier les dirigeants visés, l’usage des biens ou du crédit de la société, la contrariété à l’intérêt social, la finalité personnelle et la mauvaise foi, et écarter les justifications insuffisantes.",
  contentVersion: 2,
  source: 'ENTD L2 — Droit pénal des affaires, chapitre 7',
  points: [
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C7}_p1`,
      order: 1,
      title: 'Les auteurs et l’usage des biens ou du crédit social',
      summary:
        "Comprendre le fondement de l’abus de biens sociaux, identifier les dirigeants visés (dont le dirigeant de fait), et décrire l’usage des biens ou du crédit de la société.",
      conceptExplanation:
        "La personnalité morale sépare le patrimoine de la société de celui des associés et des dirigeants. Le pouvoir de gérer n’est pas un droit de propriété sur les ressources sociales. L’abus de biens sociaux protège cette autonomie contre certains usages déloyaux par les dirigeants.\n\n" +
        "L’article 891 de l’AUSCGIE concerne notamment le gérant de SARL, les dirigeants de SA qu’il énumère et le président de SAS. Il réprime l’usage de mauvaise foi des biens ou du crédit de la société, sciemment contraire à son intérêt, à des fins personnelles ou pour favoriser une autre personne morale dans laquelle l’auteur est intéressé directement ou indirectement.\n\n" +
        "Le dirigeant de fait est celui qui exerce réellement les fonctions de direction sans avoir été régulièrement nommé. Sa responsabilité dépend des dispositions qui lui sont applicables et ne peut pas se déduire de sa seule ressemblance avec un dirigeant de droit. Elle ne se déduit pas non plus de la seule influence économique d’un associé : il faut prouver qu’il a réellement pris et fait exécuter des décisions de direction. Un conseil occasionnel n’est pas une direction.\n\n" +
        "Les biens sociaux sont les ressources appartenant à la société : fonds, équipements, véhicules, autres éléments de son patrimoine. L’usage peut être un paiement, une mise à disposition ou une opération utilisant ces ressources ; il faut décrire précisément le bien et l’acte. Le crédit social est la confiance financière dont bénéficie la société : il lui permet d’emprunter ou de garantir une dette en engageant sa signature. Une garantie consentie pour une dette personnelle met en jeu ce crédit, même sans sortie immédiate d’argent ; elle n’est pas licite au seul motif qu’elle n’a pas encore été appelée.",
      keyRule:
        "L’abus de biens sociaux vise les dirigeants (gérant de SARL, dirigeants de SA, président de SAS, dirigeant de fait selon les textes) qui utilisent les biens ou le crédit de la société ; une garantie pour une dette personnelle est un usage du crédit, même sans décaissement.",
      workedExample: {
        title: 'Une garantie pour le prêt du dirigeant',
        statement:
          "Une société se porte caution, sans lien avec son activité, du prêt immobilier personnel de son président. Aucune somme n’a encore été payée par la société. Y a-t-il matière à abus du crédit social ?",
        methodSteps: [
          "Auteur : le président fait partie des dirigeants visés.",
          "Usage : la caution engage la signature de la société, donc son crédit, même sans décaissement.",
          "Intérêt social : la société supporte un risque sans contrepartie liée à son activité.",
          "Finalité et mauvaise foi : avantage personnel du président, à établir avec sa connaissance.",
        ],
        conclusion:
          "L’analyse de l’abus du crédit social est justifiée ; le fait que la garantie n’ait pas encore été appelée ne la rend pas licite.",
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Fondement',
          stepTheme: 'Patrimoine distinct',
          stepTitle: 'Comprendre le fondement de l’infraction',
          paragraphText:
            "La société a un patrimoine distinct de celui de ses associés et dirigeants.\n" +
            "• **Gérer** n’est pas posséder.\n" +
            "• **L’abus de biens sociaux** protège cette autonomie contre les usages déloyaux des dirigeants.",
          visualSchema: FIG.patrimoines,
          exercise: vraiFaux(
            `${C7}_p1_q1`,
            "Vrai ou faux : un associé majoritaire qui dirige sa société peut utiliser librement les fonds sociaux comme s’ils étaient les siens.",
            false,
            "La personnalité morale sépare les patrimoines : le pouvoir de gérer n’est pas un droit de propriété sur les biens sociaux.",
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'definition',
          stepBadge: 'Auteurs',
          stepTheme: 'Dirigeants visés',
          stepTitle: 'Identifier les dirigeants visés',
          paragraphText:
            "Le texte vise notamment :\n" +
            "• **Le gérant** de SARL.\n" +
            "• **Les dirigeants** de SA qu’il énumère.\n" +
            "• **Le président** de SAS.\n" +
            "• **Le dirigeant de fait**, selon les dispositions qui lui sont applicables.",
          exercise: qcm(
            `${C7}_p1_q2`,
            "Lequel de ces acteurs fait partie des dirigeants expressément visés par l’abus de biens sociaux ?",
            ["Le gérant d’une SARL", "Un simple client de la société", "Un fournisseur occasionnel", "Un salarié sans pouvoir de direction"],
            0,
            "Le texte vise des dirigeants : gérant de SARL, dirigeants de SA, président de SAS ; un client ou un salarié ordinaire n’en font pas partie.",
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'piege',
          stepBadge: 'Dirigeant de fait',
          stepTheme: 'Diriger réellement',
          stepTitle: 'Caractériser le dirigeant de fait',
          paragraphText:
            "Le dirigeant de fait exerce réellement la direction sans nomination régulière.\n" +
            "• **Il faut prouver** qu’il a pris et fait exécuter des décisions de direction.\n" +
            "• **L’influence économique** d’un associé ne suffit pas.\n" +
            "• **Un conseil occasionnel** n’est pas une direction.",
          exercise: vraiFaux(
            `${C7}_p1_q3`,
            "Vrai ou faux : un associé qui donne de temps en temps des conseils au gérant devient, de ce seul fait, dirigeant de fait.",
            false,
            "Le dirigeant de fait prend et fait exécuter des décisions de direction ; un conseil occasionnel ne suffit pas.",
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'definition',
          stepBadge: 'Biens',
          stepTheme: 'Ressources sociales',
          stepTitle: 'Décrire l’usage des biens sociaux',
          paragraphText:
            "Les biens sociaux sont les ressources de la société : fonds, équipements, véhicules…\n" +
            "• **L’usage** peut être un paiement, une mise à disposition ou une opération.\n" +
            "• **Décrire** précisément le bien et l’acte.",
          exercise: qcm(
            `${C7}_p1_q4`,
            "Un gérant met gratuitement à la disposition de sa famille, pour ses vacances, un véhicule appartenant à la société. Quel élément de l’abus de biens sociaux est ainsi caractérisé ?",
            [
              "L’usage d’un bien social",
              "L’usage du crédit social",
              "Une souscription au capital",
              "Une répartition de dividendes",
            ],
            0,
            "Le véhicule est un bien de la société ; sa mise à disposition est un usage de ce bien, dont il faudra ensuite apprécier la contrariété à l’intérêt social.",
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'definition',
          stepBadge: 'Crédit',
          stepTheme: 'Engager la signature',
          stepTitle: 'Comprendre le crédit social',
          paragraphText:
            "Le crédit social est la confiance financière dont bénéficie la société.\n" +
            "• **Il permet** d’emprunter ou de garantir une dette.\n" +
            "• **Une garantie** pour une dette personnelle met ce crédit en jeu.\n" +
            "• **Même sans** sortie immédiate d’argent.",
          exercise: trou(
            `${C7}_p1_q5`,
            "Faire garantir par la société le prêt personnel du dirigeant met en jeu le ___ social, même sans décaissement.",
            ['crédit', 'capital', 'siège', 'objet'],
            0,
            "La garantie engage la signature et la confiance financière de la société : c’est un usage du crédit social.",
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Garantie non appelée',
          stepTitle: 'Ne pas attendre le décaissement',
          paragraphText:
            "Une garantie n’est pas licite parce qu’elle n’a pas été appelée.\n" +
            "• **Le risque** est imposé à la société dès la signature.\n" +
            "• **Analyser** les conditions de la garantie, l’intérêt poursuivi et la connaissance de l’auteur.",
          visualSchema: FIG.garantie,
          exercise: vraiFaux(
            `${C7}_p1_q6`,
            "Vrai ou faux : tant que la banque n’a pas demandé à la société de payer, la caution donnée pour la dette personnelle du dirigeant ne peut pas constituer un abus du crédit social.",
            false,
            "Le risque est imposé à la société dès l’engagement ; l’absence d’appel de la garantie ne la rend pas licite.",
          ),
        },
        relierStep(
          7,
          'les biens et le crédit',
          "Chaque notion a sa définition.\nAvant de continuer, vérifie que tu sais relier chaque notion à sa définition, de tête.",
          relier(
            `${C7}_p1_relier`,
            "Abus de biens sociaux : relie chaque notion à sa définition.",
            [
              ['Biens sociaux', 'Ressources appartenant à la société'],
              ['Crédit social', 'Confiance financière, signature de la société'],
              ['Dirigeant de fait', 'Dirige réellement sans être nommé'],
              ['Garantie non appelée', 'Peut déjà constituer un usage du crédit'],
            ],
            "L’infraction protège le patrimoine et la signature de la société contre les usages déloyaux des dirigeants.",
          ),
        ),
      ],
    }),

    // ------------------------------------------------------------------------
    makePoint({
      id: `${C7}_p2`,
      order: 2,
      title: 'Intérêt social, finalité personnelle et mauvaise foi',
      summary:
        "Apprécier la contrariété à l’intérêt social, identifier l’avantage personnel ou l’intérêt dans une autre personne morale, prouver la mauvaise foi et écarter les justifications insuffisantes.",
      conceptExplanation:
        "L’intérêt social s’apprécie au regard de la société concernée, de son activité et des conditions de l’opération. Il ne se confond ni avec l’intérêt immédiat d’un associé ni avec la seule rentabilité ultérieure. Une opération risquée peut être une décision de gestion justifiée ; une dépense personnelle masquée ne devient pas sociale parce que l’entreprise se porte bien.\n\n" +
        "L’avantage personnel recherché peut être matériel (une somme d’argent) ou moral, selon le texte : ce n’est pas forcément un versement reçu directement par le dirigeant. Pour une opération au bénéfice d’une autre société, il faut rechercher l’intérêt direct ou indirect du dirigeant dans cette personne morale. Les relations de groupe ne sont pas une justification automatique : il faut vérifier la réalité de la raison économique, les contreparties, la proportion et la compatibilité avec la situation de la société qui aide. Une solution jurisprudentielle étrangère sur les groupes ne s’importe pas sans démontrer sa pertinence.\n\n" +
        "La mauvaise foi suppose la connaissance de l’usage contraire à l’intérêt social et la poursuite du but interdit. Une facture fictive, une dissimulation ou des avertissements ignorés peuvent l’étayer ; le simple caractère contestable d’une décision ne suffit pas.\n\n" +
        "Justifications insuffisantes : l’accord des associés, la détention de la majorité du capital ou le remboursement ultérieur ne font pas automatiquement disparaître l’infraction ; ils peuvent aider à apprécier l’affaire ou réduire le dommage à réparer, mais l’infraction était déjà constituée au moment de l’opération. L’abus de biens sociaux ne sanctionne pas toute mauvaise gestion : il exige la réunion des conditions tenant à l’auteur, à l’usage, à l’intérêt social, à la finalité et à la mauvaise foi.",
      keyRule:
        "Cinq conditions : un dirigeant visé, un usage des biens ou du crédit, contraire à l’intérêt social, à des fins personnelles ou pour une entité où il est intéressé, et de mauvaise foi ; ni l’accord des associés, ni la majorité du capital, ni le remboursement n’effacent l’infraction.",
      workedExample: {
        title: 'La gérante majoritaire',
        statement:
          "La gérante d’une SARL, qui en détient 90 % du capital, fait payer par la société 6 millions de francs CFA de dépenses familiales, comptabilisées comme « assistance commerciale ». Après la protestation d’un associé, elle rembourse et affirme que « la société lui appartient ».",
        methodSteps: [
          "Auteur : la gérante de SARL est visée par le texte.",
          "Usage et intérêt social : des fonds sociaux paient des dépenses familiales, sans lien avec l’activité.",
          "Finalité et mauvaise foi : avantage personnel ; le libellé artificiel est un indice de connaissance.",
          "Justifications : la société a un patrimoine distinct malgré les 90 % ; le remboursement répare sans effacer l’infraction.",
          "Autres pistes : l’écriture fictive peut relever du faux ou des états financiers trompeurs ; la société est ici victime, pas responsable.",
        ],
        conclusion:
          "Les conditions de l’abus de biens sociaux paraissent réunies ; le remboursement et la participation majoritaire ne les font pas disparaître.",
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Intérêt social',
          stepTheme: 'L’intérêt de la société',
          stepTitle: 'Apprécier l’intérêt social',
          paragraphText:
            "L’intérêt social s’apprécie pour la société concernée, son activité et les conditions de l’opération.\n" +
            "• **Ce n’est pas** l’intérêt immédiat d’un associé.\n" +
            "• **Ce n’est pas** la seule rentabilité ultérieure.\n" +
            "• **Une opération risquée** peut être une décision de gestion légitime.",
          exercise: vraiFaux(
            `${C7}_p2_q1`,
            "Vrai ou faux : une dépense personnelle du dirigeant devient conforme à l’intérêt social si la société réalise de bons résultats la même année.",
            false,
            "L’intérêt social s’apprécie au regard de l’opération elle-même ; une dépense personnelle masquée ne devient pas sociale grâce aux bons résultats.",
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Risque ≠ abus',
          stepTitle: 'Distinguer décision risquée et abus',
          paragraphText:
            "L’abus de biens sociaux ne sanctionne pas toute mauvaise gestion.\n" +
            "• **Une décision risquée** prise pour l’activité peut être légitime, même si elle échoue.\n" +
            "• **Il faut** un usage contraire à l’intérêt social, une finalité interdite et la mauvaise foi.",
          visualSchema: FIG.filtreAbs,
          exercise: qcm(
            `${C7}_p2_q2`,
            "Un gérant investit les fonds de sa société dans un nouveau marché prometteur qui échoue finalement. Est-ce un abus de biens sociaux ?",
            [
              "Pas en soi : une décision de gestion risquée prise pour l’activité n’est pas un abus",
              "Oui, toute perte est un abus de biens sociaux",
              "Oui, car l’investissement a échoué",
              "Oui, si un associé n’était pas d’accord",
            ],
            0,
            "L’échec d’une décision prise dans l’intérêt de l’activité relève du risque de gestion ; l’abus exige une finalité personnelle et la mauvaise foi.",
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'definition',
          stepBadge: 'Finalité',
          stepTheme: 'Pour qui ?',
          stepTitle: 'Identifier la finalité interdite',
          paragraphText:
            "L’usage doit poursuivre une finalité interdite :\n" +
            "• **Des fins personnelles** : avantage matériel ou moral, pas forcément un versement direct.\n" +
            "• **Ou favoriser** une autre personne morale où le dirigeant est intéressé directement ou indirectement.",
          exercise: qcm(
            `${C7}_p2_q3`,
            "Un gérant fait acheter par sa société, à un prix excessif, des services à une autre entreprise dont il est l’associé principal. Quelle finalité examiner ?",
            [
              "Favoriser une autre personne morale dans laquelle il est intéressé",
              "Aucune, puisqu’il n’a reçu aucun versement personnel",
              "L’intérêt social de sa société",
              "Une décision de groupe automatiquement justifiée",
            ],
            0,
            "Le texte vise aussi le fait de favoriser une autre personne morale dans laquelle le dirigeant est intéressé, même sans versement direct à lui.",
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'piege',
          stepBadge: 'Groupe',
          stepTheme: 'Pas d’excuse automatique',
          stepTitle: 'Apprécier une aide au sein d’un groupe',
          paragraphText:
            "Les relations de groupe ne justifient pas tout.\n" +
            "• **Vérifier** la réalité de la raison économique.\n" +
            "• **Vérifier** les contreparties et la proportion de l’aide.\n" +
            "• **Vérifier** la compatibilité avec la situation de la société qui aide.",
          exercise: vraiFaux(
            `${C7}_p2_q4`,
            "Vrai ou faux : dès que deux sociétés appartiennent au même groupe, toute aide financière de l’une à l’autre est automatiquement justifiée.",
            false,
            "L’appartenance à un groupe n’est pas une justification automatique : raison économique, contreparties et proportion doivent être vérifiées.",
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'methode',
          stepBadge: 'Mauvaise foi',
          stepTheme: 'Savoir et vouloir',
          stepTitle: 'Prouver la mauvaise foi',
          paragraphText:
            "La mauvaise foi suppose la connaissance de l’usage contraire à l’intérêt social et le but interdit.\n" +
            "• **Indices** : facture fictive, dissimulation, libellé artificiel, avertissements ignorés.\n" +
            "• **Insuffisant** : le simple caractère contestable d’une décision.",
          exercise: trou(
            `${C7}_p2_q5`,
            "Comptabiliser des dépenses familiales sous un libellé artificiel comme « assistance commerciale » est un indice de mauvaise ___.",
            ['foi', 'gestion', 'humeur', 'chance'],
            0,
            "La dissimulation par un libellé trompeur révèle la connaissance du caractère personnel de la dépense.",
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Fausses excuses',
          stepTitle: 'Écarter les justifications insuffisantes',
          paragraphText:
            "Ces circonstances n’effacent pas automatiquement l’infraction :\n" +
            "• **L’accord** des associés.\n" +
            "• **La détention** de la majorité du capital.\n" +
            "• **Le remboursement** ultérieur.\n" +
            "• **Elles peuvent** réduire le dommage à réparer, mais l’infraction était constituée lors de l’opération.",
          exercise: qcm(
            `${C7}_p2_q6`,
            "Une gérante qui détient presque tout le capital rembourse les dépenses personnelles réglées par la société, après la protestation d’un associé. Quel est l’effet de ce remboursement ?",
            [
              "Il peut réparer le préjudice, mais n’efface pas automatiquement l’infraction",
              "Il fait disparaître l’infraction",
              "Il transforme la dépense en dépense sociale",
              "Il rend la société responsable à sa place",
            ],
            0,
            "Le remboursement intervient après l’opération : il répare le dommage sans effacer une infraction déjà constituée ; la majorité du capital ne supprime pas non plus le patrimoine distinct.",
          ),
        },
        relierStep(
          7,
          'les conditions de l’abus de biens sociaux',
          "L’abus de biens sociaux exige toutes ses conditions.\nAvant de terminer, vérifie que tu sais relier chaque notion à sa règle, de tête.",
          relier(
            `${C7}_p2_relier`,
            "Abus de biens sociaux : relie chaque notion à sa règle.",
            [
              ['Intérêt social', 'Apprécié pour la société et l’opération'],
              ['Finalité interdite', 'Fins personnelles ou entité intéressée'],
              ['Mauvaise foi', 'Connaissance de l’usage contraire'],
              ['Remboursement ultérieur', 'N’efface pas l’infraction'],
            ],
            "L’infraction n’est pas toute mauvaise gestion : auteur, usage, intérêt social, finalité et mauvaise foi doivent être démontrés.",
          ),
        ),
      ],
    }),
  ],
};

// ==========================================================================
// CHAPITRE 8 : LES INFRACTIONS LIÉES AUX DIFFICULTÉS DE L'ENTREPRISE
// ==========================================================================
export const DROIT_PENAL_CH8: CurriculumChapter = {
  id: C8,
  subjectId: 'lmd_droit_penal_affaires',
  gradeLevel: 'lmd_entd_l2',
  order: 8,
  title: 'Chapitre 8 — Les infractions liées aux difficultés de l’entreprise',
  summary:
    "Situer les procédures collectives, définir et dater la cessation des paiements, distinguer banqueroute simple et frauduleuse et infractions assimilées, et ne pas confondre banqueroute et faillite personnelle.",
  contentVersion: 2,
  source: 'ENTD L2 — Droit pénal des affaires, chapitre 8',
  points: [
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C8}_p1`,
      order: 1,
      title: 'Les procédures collectives et la cessation des paiements',
      summary:
        "Connaître le cadre des procédures collectives OHADA, définir la cessation des paiements, la distinguer d’une perte ou d’un actif important, et comprendre l’importance de sa date.",
      conceptExplanation:
        "L’Acte uniforme du 10 septembre 2015 portant organisation des procédures collectives d’apurement du passif (AUPC) organise la prévention et le traitement des difficultés des entreprises. Il distingue les procédures préventives (conciliation, règlement préventif) du redressement judiciaire et de la liquidation des biens. Il prévoit des mesures qui peuvent toucher le patrimoine du dirigeant, son droit d’exercer certaines fonctions ou sa responsabilité pénale, chacune avec ses conditions.\n\n" +
        "La cessation des paiements est l’impossibilité de faire face au passif exigible (les dettes arrivées à échéance) avec l’actif disponible (les ressources immédiatement mobilisables), en tenant compte des crédits mobilisables et des délais de paiement accordés par les créanciers. Elle ne se confond ni avec une perte comptable ni avec l’existence d’un immeuble de valeur : une entreprise peut détenir un actif important mais ne pas disposer des ressources immédiatement mobilisables pour ses échéances.\n\n" +
        "La date de cessation des paiements est essentielle : un comportement antérieur, contemporain ou postérieur à cette date peut être soumis à des conditions différentes. Il faut donc comparer les dates des dettes, les sommes disponibles, les crédits utilisables, les décisions de gestion et les décisions judiciaires.",
      keyRule:
        "Cessation des paiements = impossibilité de payer les dettes échues avec l’actif disponible et les crédits mobilisables ; une perte ou un immeuble de valeur ne suffisent pas à la prouver ou à l’écarter ; sa date conditionne la qualification des actes du dirigeant.",
      workedExample: {
        title: 'Riche mais en cessation des paiements ?',
        statement:
          "Une entreprise possède un immeuble estimé à 200 millions de francs CFA. Elle a 35 millions de dettes échues, 8 millions en banque et une ligne de crédit encore utilisable de 6 millions. Aucun créancier n’a accordé de délai. Est-elle en cessation des paiements ?",
        methodSteps: [
          "Passif exigible : 35 millions de dettes échues.",
          "Actif disponible et crédits mobilisables : 8 + 6 = 14 millions.",
          "14 millions < 35 millions : elle ne peut pas payer ses dettes échues.",
          "L’immeuble n’est pas une ressource immédiatement mobilisable : il ne change pas la conclusion.",
        ],
        conclusion:
          "L’entreprise est en cessation des paiements malgré un actif immobilier important ; il faut ensuite en fixer la date.",
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Procédures',
          stepTheme: 'Prévenir et traiter',
          stepTitle: 'Situer les procédures collectives',
          paragraphText:
            "L’Acte uniforme sur les procédures collectives organise :\n" +
            "• **Les procédures préventives** : conciliation, règlement préventif.\n" +
            "• **Le redressement judiciaire**.\n" +
            "• **La liquidation des biens**.\n" +
            "• **Des mesures** visant le patrimoine du dirigeant, ses fonctions ou sa responsabilité pénale.",
          visualSchema: FIG.procedures,
          exercise: qcm(
            `${C8}_p1_q1`,
            "Laquelle de ces procédures n’appartient PAS au droit des procédures collectives OHADA ?",
            ["La répartition de dividendes", "Le règlement préventif", "Le redressement judiciaire", "La liquidation des biens"],
            0,
            "Les procédures collectives comprennent les procédures préventives, le redressement judiciaire et la liquidation des biens ; la répartition de dividendes relève du droit des sociétés.",
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'definition',
          stepBadge: 'Cessation',
          stepTheme: 'Dettes échues et disponible',
          stepTitle: 'Définir la cessation des paiements',
          paragraphText:
            "La cessation des paiements est l’impossibilité de payer les dettes arrivées à échéance :\n" +
            "• **Avec l’actif disponible** : ressources immédiatement mobilisables.\n" +
            "• **En tenant compte** des crédits mobilisables et des délais accordés par les créanciers.",
          exercise: trou(
            `${C8}_p1_q2`,
            "La cessation des paiements est l’impossibilité de faire face aux dettes échues avec l’actif ___.",
            ['disponible', 'immobilier', 'total', 'futur'],
            0,
            "On compare les dettes échues aux ressources immédiatement mobilisables, et non à l’ensemble du patrimoine.",
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'methode',
          stepBadge: 'Calcul',
          stepTheme: 'Comparer',
          stepTitle: 'Vérifier la cessation des paiements',
          paragraphText:
            "Méthode :\n" +
            "• **Passif exigible** : les dettes échues, hors délais accordés.\n" +
            "• **Ressources** : disponible + crédits mobilisables.\n" +
            "• **Comparer** : si les ressources sont inférieures, il y a cessation des paiements.",
          visualSchema: FIG.cessation,
          exercise: qcm(
            `${C8}_p1_q3`,
            "Une entreprise a 20 millions de francs CFA de dettes échues, 5 millions en caisse et en banque, un crédit mobilisable de 3 millions, et un créancier lui accorde un délai sur 4 millions de dettes. Est-elle en cessation des paiements ?",
            [
              "Oui : 16 millions de dettes exigibles contre 8 millions de ressources",
              "Non : le délai accordé suffit à tout régler",
              "Non : elle a encore de l’argent en banque",
              "Oui : 20 millions de dettes contre 5 millions en banque, sans autre calcul",
            ],
            0,
            "Dettes exigibles : 20 − 4 = 16 millions. Ressources : 5 + 3 = 8 millions. 8 < 16 : cessation des paiements.",
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Perte ou immeuble',
          stepTitle: 'Ne pas confondre cessation des paiements et perte',
          paragraphText:
            "La cessation des paiements est une question de liquidité.\n" +
            "• **Une perte comptable** ne la prouve pas : on peut perdre de l’argent et payer ses échéances.\n" +
            "• **Un immeuble de valeur** ne l’écarte pas : il n’est pas immédiatement mobilisable.",
          exercise: vraiFaux(
            `${C8}_p1_q4`,
            "Vrai ou faux : une entreprise propriétaire d’un immeuble de grande valeur ne peut pas être en cessation des paiements.",
            false,
            "Un immeuble n’est pas une ressource immédiatement mobilisable : l’entreprise peut être incapable de payer ses dettes échues malgré son patrimoine.",
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'propriete',
          stepBadge: 'Date',
          stepTheme: 'Avant, pendant, après',
          stepTitle: 'Dater la cessation des paiements',
          paragraphText:
            "La date de cessation des paiements est essentielle.\n" +
            "• **Un acte** antérieur, contemporain ou postérieur peut obéir à des conditions différentes.\n" +
            "• **Comparer** les dates des dettes, les sommes disponibles, les crédits, les décisions de gestion et de justice.",
          exercise: qcm(
            `${C8}_p1_q5`,
            "Pourquoi faut-il fixer précisément la date de cessation des paiements ?",
            [
              "Parce que la qualification des actes du dirigeant dépend souvent de leur position par rapport à cette date",
              "Parce qu’elle fixe le montant des dividendes",
              "Parce qu’elle détermine le nom de la société",
              "Elle n’a aucune importance pénale",
            ],
            0,
            "Un même acte peut être apprécié différemment selon qu’il est antérieur ou postérieur à la cessation des paiements.",
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Rien n’est présumé',
          stepTitle: 'Ne pas présumer les infractions',
          paragraphText:
            "L’ouverture d’une procédure n’établit pas une infraction.\n" +
            "• **Une liquidation** n’emporte pas, à elle seule, la culpabilité du dirigeant.\n" +
            "• **Chaque condition** (situation, date, qualité, acte, intention) doit être prouvée.",
          exercise: vraiFaux(
            `${C8}_p1_q6`,
            "Vrai ou faux : l’ouverture d’une liquidation des biens suffit à prouver que le dirigeant a commis une infraction.",
            false,
            "Les conditions des infractions ne sont pas présumées du seul fait de l’ouverture d’une liquidation : il faut prouver des actes précis.",
          ),
        },
        relierStep(
          7,
          'la cessation des paiements',
          "Chaque notion a son rôle.\nAvant de continuer, vérifie que tu sais relier chaque notion à sa définition, de tête.",
          relier(
            `${C8}_p1_relier`,
            "Difficultés : relie chaque notion à sa définition.",
            [
              ['Passif exigible', 'Dettes arrivées à échéance'],
              ['Actif disponible', 'Ressources immédiatement mobilisables'],
              ['Perte comptable', 'Ne prouve pas la cessation des paiements'],
              ['Date de cessation', 'Conditionne la qualification des actes'],
            ],
            "La cessation des paiements est une question de liquidité, appréciée à une date précise.",
          ),
        ),
      ],
    }),

    // ------------------------------------------------------------------------
    makePoint({
      id: `${C8}_p2`,
      order: 2,
      title: 'La banqueroute et les infractions assimilées',
      summary:
        "Distinguer banqueroute simple et frauduleuse, connaître les infractions assimilées pour les dirigeants de personnes morales, et ne pas confondre banqueroute, faillite personnelle et action en responsabilité.",
      conceptExplanation:
        "La banqueroute sanctionne des comportements déterminés liés à la défaillance, et non le seul fait d’avoir échoué. L’AUPC, à partir de son article 226, organise la banqueroute et les infractions assimilées ; les personnes visées et les conditions propres aux dirigeants doivent être distinguées.\n\n" +
        "La banqueroute simple concerne des comportements expressément énumérés : par exemple, pour les personnes physiques visées, des engagements disproportionnés sans contrepartie, l’emploi de moyens ruineux pour retarder la constatation de la cessation des paiements et certaines carences comptables. La loi nationale de 2017 la punit de trois mois à deux ans d’emprisonnement et de 300 000 à 1 000 000 de francs CFA d’amende. La banqueroute frauduleuse vise des actes de fraude : dissimulation ou détournement d’actifs, fabrication d’un passif fictif, certaines manipulations documentaires ; elle est punie d’un à cinq ans et de 1 à 3 millions de francs CFA. La loi applicable se détermine selon la date des faits.\n\n" +
        "Pour les personnes morales, on examine les infractions assimilées, qui visent les dirigeants de droit ou de fait et ceux qui ont administré, géré ou liquidé sous le couvert ou au lieu des représentants légaux : emploi de moyens ruineux, carences comptables, détournement d’actifs, création d’un passif fictif. Les comportements frauduleux sont punis d’un à cinq ans et de 1 à 3 millions de francs CFA.\n\n" +
        "La banqueroute est une qualification précise, pas un synonyme de mauvaise gestion : pour chaque acte, il faut identifier le cas légal, la qualité de la personne, la situation financière requise et l’élément moral. Une comptabilité imparfaite n’équivaut pas à une comptabilité frauduleusement supprimée. La soustraction de stocks, la reconnaissance d’une dette fictive ou la destruction de pièces compromettent les droits des créanciers ; le droit pénal peut alors se combiner avec la remise en cause d’actes. Enfin, la faillite personnelle est une sanction professionnelle des procédures collectives, distincte de la banqueroute pénale ; l’action qui fait supporter une dette au dirigeant a encore un autre objet. Le cumul éventuel respecte la nature et les conditions de chaque mécanisme.",
      keyRule:
        "Banqueroute simple : comportements énumérés (engagements excessifs, moyens ruineux, carences comptables) ; banqueroute frauduleuse : fraude (actifs détournés, passif fictif, documents détruits) ; ni l’échec ni une comptabilité imparfaite ne suffisent ; la faillite personnelle n’est pas la banqueroute.",
      workedExample: {
        title: 'Un dirigeant face à la cessation des paiements',
        statement:
          "Une entreprise ne paie plus ses échéances et n’a aucun crédit mobilisable. Son dirigeant transfère gratuitement des marchandises à une structure qu’il contrôle, fait enregistrer une dette fictive au profit d’un proche et détruit plusieurs registres comptables.",
        methodSteps: [
          "Établir la cessation des paiements et sa date, puis la qualité de dirigeant.",
          "Transfert gratuit de marchandises : détournement d’actifs possible.",
          "Dette fictive au profit d’un proche : création d’un passif fictif possible.",
          "Destruction de registres : manipulation documentaire possible.",
          "Établir le caractère frauduleux de chaque acte ; examiner les autres infractions sans cumul automatique.",
        ],
        conclusion:
          "Ces actes orientent vers la banqueroute frauduleuse ou les infractions assimilées des dirigeants ; rien n’est présumé du seul fait de la liquidation.",
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Banqueroute',
          stepTheme: 'Des actes, pas l’échec',
          stepTitle: 'Comprendre la banqueroute',
          paragraphText:
            "La banqueroute sanctionne des comportements déterminés liés à la défaillance.\n" +
            "• **Pas le seul échec** de l’entreprise.\n" +
            "• **Distinguer** les personnes visées et les conditions propres aux dirigeants.",
          exercise: vraiFaux(
            `${C8}_p2_q1`,
            "Vrai ou faux : tout dirigeant dont l’entreprise fait faillite commet une banqueroute.",
            false,
            "La banqueroute exige des comportements précis prévus par la loi ; l’échec de l’entreprise ne suffit pas.",
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'definition',
          stepBadge: 'Simple',
          stepTheme: 'Comportements énumérés',
          stepTitle: 'Reconnaître la banqueroute simple',
          paragraphText:
            "La banqueroute simple vise des comportements énumérés, par exemple :\n" +
            "• **Engagements disproportionnés** sans contrepartie.\n" +
            "• **Moyens ruineux** pour retarder la constatation de la cessation des paiements.\n" +
            "• **Certaines carences** comptables.\n" +
            "• **Peine** : trois mois à deux ans et 300 000 à 1 000 000 de francs CFA.",
          exercise: qcm(
            `${C8}_p2_q2`,
            "Un commerçant en grande difficulté emprunte à des taux exorbitants uniquement pour retarder le constat de sa cessation des paiements. Quelle qualification examiner ?",
            [
              "La banqueroute simple, pour emploi de moyens ruineux",
              "La banqueroute frauduleuse, pour passif fictif",
              "L’escroquerie",
              "Aucune, car emprunter est toujours licite",
            ],
            0,
            "L’emploi de moyens ruineux pour retarder la constatation de la cessation des paiements fait partie des cas de banqueroute simple.",
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'definition',
          stepBadge: 'Frauduleuse',
          stepTheme: 'Actes de fraude',
          stepTitle: 'Reconnaître la banqueroute frauduleuse',
          paragraphText:
            "La banqueroute frauduleuse vise des actes de fraude :\n" +
            "• **Dissimulation ou détournement** d’actifs.\n" +
            "• **Fabrication** d’un passif fictif.\n" +
            "• **Manipulations** documentaires, comme la destruction de registres.\n" +
            "• **Peine** : un à cinq ans et 1 à 3 millions de francs CFA.",
          visualSchema: FIG.banqueroute,
          exercise: qcm(
            `${C8}_p2_q3`,
            "Après la cessation des paiements, un dirigeant fait reconnaître par sa société une dette inexistante au profit d’un ami. Quel acte de banqueroute frauduleuse est en cause ?",
            ["La création d’un passif fictif", "L’emploi de moyens ruineux", "Une simple carence comptable", "Une décision de gestion risquée"],
            0,
            "Reconnaître une dette inexistante gonfle artificiellement le passif au détriment des vrais créanciers : c’est un passif fictif.",
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'propriete',
          stepBadge: 'Personnes morales',
          stepTheme: 'Infractions assimilées',
          stepTitle: 'Connaître les infractions assimilées',
          paragraphText:
            "Pour les personnes morales, on examine les infractions assimilées.\n" +
            "• **Personnes visées** : dirigeants de droit ou de fait, et ceux qui ont géré ou liquidé sous le couvert ou au lieu des représentants légaux.\n" +
            "• **Actes** : moyens ruineux, carences comptables, détournement d’actifs, passif fictif.",
          exercise: trou(
            `${C8}_p2_q4`,
            "Les infractions assimilées à la banqueroute visent les dirigeants de droit ou de ___ des personnes morales.",
            ['fait', 'groupe', 'contrôle', 'secteur'],
            0,
            "Le texte vise les dirigeants de droit ou de fait, ainsi que ceux qui ont géré sous le couvert ou au lieu des représentants légaux.",
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Imparfait ≠ frauduleux',
          stepTitle: 'Distinguer carence et fraude comptable',
          paragraphText:
            "Pour chaque acte, identifier le cas légal, la qualité, la situation financière et l’élément moral.\n" +
            "• **Une comptabilité imparfaite** n’est pas une comptabilité frauduleusement supprimée.\n" +
            "• **La banqueroute** n’est pas un synonyme de mauvaise gestion.",
          exercise: vraiFaux(
            `${C8}_p2_q5`,
            "Vrai ou faux : une comptabilité tenue avec quelques retards et erreurs équivaut à une comptabilité frauduleusement détruite.",
            false,
            "Une comptabilité imparfaite peut relever d’une carence ; la suppression frauduleuse suppose une volonté de faire disparaître les pièces.",
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'piege',
          stepBadge: 'Distinguer',
          stepTheme: 'Trois mécanismes',
          stepTitle: 'Ne pas confondre banqueroute et faillite personnelle',
          paragraphText:
            "Trois mécanismes distincts :\n" +
            "• **Banqueroute** : infraction pénale.\n" +
            "• **Faillite personnelle** : sanction professionnelle des procédures collectives.\n" +
            "• **Action en responsabilité** : faire supporter une dette au dirigeant.\n" +
            "• **Le cumul** respecte la nature et les conditions de chacun.",
          visualSchema: FIG.troisMecanismes,
          exercise: qcm(
            `${C8}_p2_q6`,
            "Quelle est la nature de la faillite personnelle ?",
            [
              "Une sanction professionnelle prévue par le droit des procédures collectives",
              "Une infraction pénale identique à la banqueroute",
              "Une amende fiscale",
              "Une procédure préventive de conciliation",
            ],
            0,
            "La faillite personnelle est une sanction professionnelle ; elle ne se confond pas avec la banqueroute, qui est une infraction pénale.",
          ),
        },
        relierStep(
          7,
          'la banqueroute',
          "Chaque mécanisme a sa nature.\nAvant de terminer, vérifie que tu sais relier chaque notion à sa définition, de tête.",
          relier(
            `${C8}_p2_relier`,
            "Banqueroute : relie chaque notion à sa définition.",
            [
              ['Banqueroute simple', 'Moyens ruineux, carences comptables'],
              ['Banqueroute frauduleuse', 'Actifs détournés, passif fictif'],
              ['Infractions assimilées', 'Dirigeants de personnes morales'],
              ['Faillite personnelle', 'Sanction professionnelle, pas pénale'],
            ],
            "La banqueroute sanctionne des actes précis liés à la défaillance ; elle se distingue des autres sanctions des procédures collectives.",
          ),
        ),
      ],
    }),
  ],
};
