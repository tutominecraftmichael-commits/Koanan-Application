import type { CurriculumChapter } from '../../../../lib/curriculum/types';
import { makePoint, qcm, relier, relierStep, trou, vraiFaux } from './_helpers';
import { barres, plan, processus, pyramide } from './_figures';

const C3 = 'lmd_entd_l2_droit_penal_ch3';
const C4 = 'lmd_entd_l2_droit_penal_ch4';

// Schémas dessinés par le code : ils reprennent le contenu de la carte, sans résoudre la question.
const FIG = {
  escroquerie: processus(
    'La chaîne de l’escroquerie',
    'Chaque maillon doit être prouvé, et dans cet ordre : le procédé vient d’abord, c’est lui qui détermine la victime à remettre.',
    {
      direction: 'horizontal',
      steps: [
        { label: 'Procédé frauduleux', sublabel: 'prévu par la loi', kind: 'start', color: 'orange' },
        { label: 'Victime trompée', sublabel: 'sa décision est déterminée par la fraude', kind: 'process', color: 'violet' },
        { label: 'Remise', sublabel: 'valeur, bien ou acte patrimonial', kind: 'end', color: 'blue' },
      ],
    },
  ),
  procedes: pyramide(
    'Les procédés frauduleux prévus par le texte',
    'Chaque acte relevé dans le dossier est rattaché à l’un de ces procédés, puis on explique son rôle dans la décision de la victime.',
    {
      style: 'stack',
      layers: [
        { badge: '1', title: 'Faux nom', subtitle: 'une identité utilisée pour tromper', color: 'blue' },
        { badge: '2', title: 'Fausse qualité', subtitle: 'une fonction ou une situation mensongèrement revendiquée', color: 'violet' },
        { badge: '3', title: 'Abus de qualité vraie', subtitle: 'une fonction réelle utilisée pour rendre la tromperie crédible', color: 'orange' },
        { badge: '4', title: 'Manœuvres frauduleuses', subtitle: 'mise en scène, tiers complice, ensemble de faux documents', color: 'green' },
      ],
    },
  ),
  chronologie: plan(
    'La chronologie décide',
    'Le procédé doit précéder la remise et la provoquer. Une falsification faite après le paiement, pour masquer l’emploi des fonds, relève d’une autre infraction.',
    {
      xMin: -0.4, xMax: 12.8, yMin: -1.6, yMax: 2.4, pas: 0, axes: false, hauteur: 180,
      segments: [
        { a: [-0.2, 0], b: [12.6, 0], color: 'slate', arrow: true, width: 2 },
        { a: [0.8, 0.75], b: [6, 0.75], color: 'orange', width: 5 },
        { a: [6, 0.75], b: [11.2, 0.75], color: 'violet', width: 5 },
      ],
      points: [
        { at: [0.8, 0], color: 'orange' },
        { at: [3.4, 0], color: 'orange' },
        { at: [6, 0], color: 'blue' },
        { at: [8.6, 0], color: 'violet' },
        { at: [11.2, 0], color: 'slate' },
      ],
      textes: [
        { at: [3.4, 1.95], text: 'avant la remise :', color: 'orange', bold: true },
        { at: [3.4, 1.4], text: 'escroquerie possible', color: 'orange', bold: true },
        { at: [8.6, 1.95], text: 'après la remise :', color: 'violet', bold: true },
        { at: [8.6, 1.4], text: 'autre infraction', color: 'violet', bold: true },
        { at: [0.8, -0.7], text: 'projet' },
        { at: [3.4, -0.7], text: 'documents' },
        { at: [3.4, -1.25], text: 'trompeurs' },
        { at: [6, -0.7], text: 'paiement', color: 'blue', bold: true },
        { at: [6, -1.25], text: '(remise)', color: 'blue' },
        { at: [8.6, -0.7], text: 'fausses factures' },
        { at: [8.6, -1.25], text: 'pour masquer' },
        { at: [11.2, -0.7], text: 'découverte' },
      ],
    },
  ),
  ordre: processus(
    'Qualifier une escroquerie : l’ordre conseillé',
    'On suit les quatre étapes dans l’ordre, sans sauter à la conclusion.',
    {
      direction: 'vertical',
      steps: [
        { label: '1. Procédé frauduleux et chronologie', kind: 'start', color: 'orange' },
        { label: '2. Remise et préjudice', kind: 'process', color: 'blue' },
        { label: '3. Intention au moment de la remise', kind: 'process', color: 'violet' },
        { label: '4. Autres qualifications et cumul justifié', sublabel: 'faux, usage de faux', kind: 'end', color: 'green' },
      ],
    },
  ),
  peinesEscroquerie: barres(
    'Escroquerie : emprisonnement maximal',
    'Principe : 1 à 5 ans et 300 000 à 3 000 000 F CFA d’amende. En cas d’appel au public pour l’émission de titres : jusqu’à 10 ans et 10 000 000 F CFA. La tentative est punissable.',
    {
      yLabel: 'Emprisonnement maximal',
      unit: 'ans',
      bars: [
        { label: 'Escroquerie simple', value: 5, color: 'blue', annotation: '5 ans' },
        { label: 'Appel au public (titres)', value: 10, color: 'orange', annotation: '10 ans' },
      ],
    },
  ),
  abusConfiance: processus(
    'La chaîne de l’abus de confiance',
    'Au départ, la remise est régulière ; l’infraction naît de l’usage contraire à l’obligation acceptée.',
    {
      direction: 'horizontal',
      steps: [
        { label: 'Remise régulière', sublabel: 'bien remis et accepté', kind: 'start', color: 'green' },
        { label: 'Obligation', sublabel: 'rendre, représenter ou faire un usage déterminé', kind: 'process', color: 'blue' },
        { label: 'Détourné, dissipé ou détruit', sublabel: 'au préjudice d’autrui', kind: 'end', color: 'orange' },
      ],
    },
  ),
  momentFraude: plan(
    'Où se place la fraude ?',
    'Escroquerie : la fraude vient avant et provoque la remise. Abus de confiance : la remise est régulière, la fraude vient après, dans l’usage du bien.',
    {
      xMin: -4.6, xMax: 9, yMin: -2.2, yMax: 2.8, pas: 0, axes: false, hauteur: 210,
      segments: [
        { a: [0, 1.5], b: [8.6, 1.5], color: 'slate', width: 1.5, arrow: true },
        { a: [0, -1], b: [8.6, -1], color: 'slate', width: 1.5, arrow: true },
        { a: [2.3, 1.5], b: [4.6, 1.5], color: 'orange', arrow: true, width: 3 },
        { a: [2.3, -1], b: [5.6, -1], color: 'green', width: 3 },
      ],
      points: [
        { at: [2, 1.5], color: 'red' },
        { at: [5, 1.5], color: 'blue' },
        { at: [2, -1], color: 'blue' },
        { at: [6, -1], color: 'red' },
      ],
      textes: [
        { at: [-2.4, 1.62], text: 'Escroquerie', color: 'orange', bold: true, size: 12 },
        { at: [-2.4, -0.88], text: 'Abus de confiance', color: 'green', bold: true, size: 12 },
        { at: [2, 2.15], text: 'fraude', color: 'red', bold: true },
        { at: [5, 2.15], text: 'remise', color: 'blue', bold: true },
        { at: [3.5, 0.75], text: 'provoque', color: 'orange' },
        { at: [2, -0.35], text: 'remise régulière', color: 'blue', bold: true },
        { at: [6, -0.35], text: 'détournement', color: 'red', bold: true },
        { at: [4, -1.7], text: 'usage conforme', color: 'green' },
        { at: [8.4, 0.25], text: 'temps', color: 'slate' },
      ],
    },
  ),
  qualification: processus(
    'Choisir la qualification',
    'Chaque infraction répond à une question préalable ; une fois la piste choisie, chaque élément doit encore être prouvé.',
    {
      direction: 'vertical',
      steps: [
        { label: 'Un bien est passé aux mains de l’auteur', kind: 'start', color: 'blue' },
        { label: 'Le bien lui a-t-il été remis ?', kind: 'decision', color: 'violet', branchLabel: 'Non, il l’a pris', branchTarget: 'vol (soustraction frauduleuse)' },
        { label: 'La remise a-t-elle été provoquée par un procédé frauduleux ?', kind: 'decision', color: 'orange', branchLabel: 'Oui', branchTarget: 'escroquerie' },
        { label: 'Remise régulière avec une obligation, puis détournement', sublabel: 'abus de confiance', kind: 'process', color: 'green' },
        { label: 'Un tiers détient ou profite ensuite du bien en connaissant son origine', sublabel: 'recel', kind: 'end', color: 'slate' },
      ],
    },
  ),
  recel: processus(
    'Le recel suit une autre infraction',
    'Il faut établir l’origine délictueuse du bien ET la connaissance qu’en avait le receleur ; un prix bas n’est qu’un indice.',
    {
      direction: 'horizontal',
      steps: [
        { label: 'Crime ou délit d’origine', kind: 'start', color: 'orange' },
        { label: 'Chose ou produit obtenu', kind: 'process', color: 'slate' },
        { label: 'Détenir, dissimuler, transmettre ou en bénéficier', sublabel: 'en connaissant l’origine', kind: 'end', color: 'violet' },
      ],
    },
  ),
};

// ==========================================================================
// CHAPITRE 3 : L'ESCROQUERIE
// ==========================================================================
export const DROIT_PENAL_CH3: CurriculumChapter = {
  id: C3,
  subjectId: 'lmd_droit_penal_affaires',
  gradeLevel: 'lmd_entd_l2',
  order: 3,
  title: 'Chapitre 3 — L’escroquerie',
  summary:
    "Identifier les procédés frauduleux de l’escroquerie (faux nom, fausse qualité, qualité vraie, manœuvres), distinguer manœuvres et simple mensonge, établir la remise, le lien de causalité et l’intention, et connaître la répression.",
  contentVersion: 2,
  source: 'ENTD L2 — Droit pénal des affaires, chapitre 3',
  points: [
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C3}_p1`,
      order: 1,
      title: 'La notion d’escroquerie et le procédé frauduleux',
      summary:
        "Définir l’escroquerie, reconnaître ses procédés (faux nom, fausse qualité, qualité vraie, manœuvres frauduleuses) et distinguer les manœuvres d’un simple mensonge ou d’une prévision optimiste.",
      conceptExplanation:
        "L’escroquerie est l’infraction par laquelle la victime est déterminée à remettre une valeur ou à consentir un acte patrimonial grâce à un procédé frauduleux prévu par la loi. Le texte de référence est l’article 471 du Code pénal. Il vise notamment l’usage d’un faux nom, de fausses qualités ou d’une qualité vraie, ainsi que les manœuvres frauduleuses, dans les conditions qu’il énonce.\n\n" +
        "Le faux nom concerne l’identité utilisée pour tromper. La fausse qualité porte sur une situation ou une fonction mensongèrement revendiquée : représentant habilité d’une banque, mandataire d’un propriétaire, titulaire d’un agrément inexistant. Une qualité réellement détenue peut aussi être utilisée dans le procédé : il faut alors montrer comment elle contribue à la tromperie (par exemple, un vrai notaire qui utilise sa fonction pour rendre crédible une opération fictive).\n\n" +
        "Les manœuvres frauduleuses peuvent prendre la forme d’une mise en scène, de l’intervention concertée d’un tiers ou d’un ensemble de documents destinés à donner crédit à une opération fictive. Il faut distinguer un simple mensonge des manœuvres exigées par la loi : on doit expliquer ce qui a été fait pour rendre la tromperie crédible et comment ces actes ont conduit la victime à payer.\n\n" +
        "Exemple : un entrepreneur qui affirme que son activité sera rentable fait une prévision, ce n’est pas une escroquerie. Tout autre est l’opérateur qui produit des attestations bancaires falsifiées, fait visiter un stock appartenant à un tiers et présente un faux client comme acheteur déjà engagé : ces faits précis peuvent être confrontés au texte de l’escroquerie.",
      keyRule:
        "Escroquerie = remise obtenue par un procédé frauduleux prévu par la loi (faux nom, fausse qualité, qualité vraie, manœuvres) ; un simple mensonge ou une prévision optimiste ne suffit pas, il faut des actes qui rendent la tromperie crédible.",
      workedExample: {
        title: 'Prévision optimiste ou manœuvres ?',
        statement:
          "Un premier entrepreneur promet à un investisseur des « bénéfices importants dès la première année ». Un second présente au même investisseur des attestations bancaires falsifiées, fait visiter un stock qui appartient à un tiers et appelle un complice qui se fait passer pour un client déjà engagé. Comparer.",
        methodSteps: [
          "Premier entrepreneur : une affirmation sur l’avenir, sans acte extérieur pour la rendre crédible ; c’est une prévision.",
          "Second entrepreneur : documents falsifiés, mise en scène d’un stock, intervention concertée d’un tiers.",
          "Ces actes extérieurs donnent crédit à une opération fictive : ce sont des manœuvres frauduleuses possibles.",
        ],
        conclusion:
          "Seul le second dossier fournit des faits précis à confronter au texte de l’escroquerie ; le premier relève tout au plus d’une discussion contractuelle.",
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Tromper pour obtenir',
          stepTitle: 'Définir l’escroquerie',
          paragraphText:
            "L’escroquerie consiste à déterminer une victime à remettre une valeur ou à consentir un acte patrimonial.\n" +
            "• **Par un procédé frauduleux** prévu par la loi.\n" +
            "• **La question décisive** : la remise a-t-elle été obtenue grâce à la fraude ?",
          visualSchema: FIG.escroquerie,
          exercise: trou(
            `${C3}_p1_q1`,
            "Dans l’escroquerie, la victime est déterminée à remettre une valeur par un ___ frauduleux prévu par la loi.",
            ['procédé', 'contrat', 'retard', 'bénéfice'],
            0,
            "Le cœur de l’escroquerie est le procédé frauduleux qui provoque la remise.",
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'definition',
          stepBadge: 'Procédés',
          stepTheme: 'Nom et qualité',
          stepTitle: 'Reconnaître faux nom et fausse qualité',
          paragraphText:
            "Deux premiers procédés :\n" +
            "• **Faux nom** : une identité utilisée pour tromper.\n" +
            "• **Fausse qualité** : une fonction ou une situation mensongèrement revendiquée (représentant d’une banque, mandataire, titulaire d’un agrément inexistant).",
          exercise: qcm(
            `${C3}_p1_q2`,
            "Une personne se présente comme « agent habilité d’une banque » pour obtenir des frais de dossier, alors qu’elle n’a aucun lien avec cette banque. De quel procédé s’agit-il ?",
            ["D’une fausse qualité", "D’un faux nom", "D’une qualité vraie", "D’un simple retard"],
            0,
            "Elle revendique mensongèrement une fonction : c’est l’usage d’une fausse qualité.",
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'propriete',
          stepBadge: 'Qualité vraie',
          stepTheme: 'Une vraie fonction mal utilisée',
          stepTitle: 'Comprendre l’abus de qualité vraie',
          paragraphText:
            "Une qualité réellement détenue peut aussi servir à tromper.\n" +
            "• **Exemple** : un professionnel en titre utilise sa fonction pour rendre crédible une opération fictive.\n" +
            "• **Il faut montrer** comment cette qualité contribue concrètement à la tromperie.",
          exercise: vraiFaux(
            `${C3}_p1_q3`,
            "Vrai ou faux : une personne qui possède réellement une qualité professionnelle ne peut jamais commettre une escroquerie en s’en servant.",
            false,
            "Le texte vise aussi l’usage d’une qualité vraie, lorsqu’elle est utilisée pour rendre la tromperie crédible.",
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'definition',
          stepBadge: 'Manœuvres',
          stepTheme: 'Donner crédit au mensonge',
          stepTitle: 'Identifier les manœuvres frauduleuses',
          paragraphText:
            "Les manœuvres frauduleuses rendent la tromperie crédible.\n" +
            "• **Mise en scène** : visite d’un stock appartenant à un tiers.\n" +
            "• **Intervention concertée** d’un tiers : un faux client.\n" +
            "• **Ensemble documentaire** : fausses attestations, contrats simulés.",
          exercise: qcm(
            `${C3}_p1_q4`,
            "Lequel de ces comportements constitue le plus nettement une manœuvre frauduleuse ?",
            [
              "Faire visiter à un investisseur un entrepôt rempli de marchandises appartenant à un tiers",
              "Affirmer qu’un produit « se vendra très bien »",
              "Oublier de mentionner un retard de livraison",
              "Fixer un prix élevé",
            ],
            0,
            "La mise en scène d’un stock qui n’appartient pas à l’auteur est un acte extérieur qui donne crédit au mensonge.",
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Mensonge simple',
          stepTitle: 'Distinguer mensonge et manœuvres',
          paragraphText:
            "Un simple mensonge ne suffit pas lorsque la loi exige des manœuvres.\n" +
            "• **Il faut expliquer** ce qui a été fait pour rendre la tromperie crédible.\n" +
            "• **Et montrer** comment ces actes ont conduit la victime à payer.\n" +
            "• **Une prévision optimiste** n’est pas une manœuvre.",
          exercise: vraiFaux(
            `${C3}_p1_q5`,
            "Vrai ou faux : un entrepreneur qui affirme simplement que son projet sera rentable, sans aucun acte pour appuyer cette affirmation, commet des manœuvres frauduleuses.",
            false,
            "Une affirmation sur l’avenir, sans mise en scène, tiers ou documents, est une prévision et non une manœuvre frauduleuse.",
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Décrire le procédé',
          stepTitle: 'Analyser un procédé frauduleux',
          paragraphText:
            "Pour analyser le procédé :\n" +
            "• **Lister** les actes précis : documents, mises en scène, interventions de tiers, qualité invoquée.\n" +
            "• **Rattacher** chaque acte à un procédé prévu par le texte.\n" +
            "• **Expliquer** son rôle dans la décision de la victime.",
          visualSchema: FIG.procedes,
          exercise: qcm(
            `${C3}_p1_q6`,
            "Pour démontrer le procédé frauduleux d’une escroquerie, quelle est la première chose à faire ?",
            [
              "Lister les actes précis accomplis pour tromper et les rattacher au texte",
              "Constater que la victime a perdu de l’argent",
              "Constater que l’auteur a une mauvaise réputation",
              "Calculer le bénéfice de l’auteur",
            ],
            0,
            "On part des actes concrets (documents, mise en scène, tiers, qualité) et on les confronte aux procédés prévus par la loi.",
          ),
        },
        relierStep(
          7,
          'les procédés de l’escroquerie',
          "Chaque procédé a sa forme.\nAvant de continuer, vérifie que tu sais relier chaque procédé à un exemple, de tête.",
          relier(
            `${C3}_p1_relier`,
            "Procédés : relie chaque procédé à un exemple.",
            [
              ['Faux nom', 'Se présenter sous une autre identité'],
              ['Fausse qualité', 'Se dire mandataire sans l’être'],
              ['Manœuvres frauduleuses', 'Faire visiter le stock d’un tiers'],
              ['Simple prévision', 'Pas un procédé frauduleux'],
            ],
            "Le texte vise des procédés précis ; une prévision optimiste ou un mensonge isolé ne suffisent pas.",
          ),
        ),
      ],
    }),

    // ------------------------------------------------------------------------
    makePoint({
      id: `${C3}_p2`,
      order: 2,
      title: 'La remise, l’intention et la répression de l’escroquerie',
      summary:
        "Établir la remise et son lien avec le procédé, apprécier le rôle de la victime, prouver l’intention au moment de la remise et connaître les peines encourues.",
      conceptExplanation:
        "La remise est le versement d’une somme, la délivrance d’un bien ou l’accomplissement d’un acte patrimonial visé par le texte. Il faut préciser ce qui a été remis, par qui, à qui et à quelle date. Le texte ne concerne pas que les espèces ; son énumération comprend différentes valeurs et différents actes patrimoniaux.\n\n" +
        "Lien de causalité : le procédé frauduleux doit avoir joué un rôle dans la remise. Une falsification fabriquée après la réception des fonds, pour masquer leur emploi, ne prouve pas que la remise initiale a été obtenue par escroquerie (elle peut relever d’une autre infraction). Il faut donc établir une chronologie : présentation du projet, documents remis, vérifications, paiement, découverte de l’anomalie.\n\n" +
        "Rôle de la victime : sa crédulité ne transforme pas une fraude en acte licite. Mais son consentement à un risque connu et l’information réellement reçue comptent pour apprécier la tromperie. On ne reproche pas abstraitement sa naïveté à la victime, et on ne déduit pas une fraude du seul fait qu’elle regrette son investissement.\n\n" +
        "Intention : il faut établir la connaissance du procédé et la volonté d’obtenir la remise par son moyen. Échanges préparatoires, documents inventés, absence délibérée des moyens annoncés peuvent la révéler. L’échec ultérieur de l’entreprise ne démontre pas l’intention à la date de la remise.\n\n" +
        "Répression : l’escroquerie est punie d’un à cinq ans d’emprisonnement et de 300 000 à 3 000 000 de francs CFA d’amende. Lorsqu’elle est commise par une personne ayant fait appel au public en vue de l’émission de titres de société ou d’entreprise, l’emprisonnement peut atteindre dix ans et l’amende 10 000 000 de francs CFA. La tentative est expressément punissable. Les faux documents utilisés peuvent en outre constituer un faux et un usage de faux ; le cumul des qualifications doit être justifié.",
      keyRule:
        "Il faut prouver une remise provoquée par le procédé (chronologie), et l’intention au moment de la remise ; peine : un à cinq ans et 300 000 à 3 000 000 de francs CFA, aggravée en cas d’appel au public ; la tentative est punissable.",
      workedExample: {
        title: 'Une avance obtenue avec de fausses pièces',
        statement:
          "Un opérateur sollicite une avance de 15 millions de francs CFA pour importer du matériel. Il présente un contrat signé par un « fournisseur » qui est en réalité un proche, un certificat de stock falsifié et une attestation bancaire fabriquée. Le client verse la somme en se fondant sur ces pièces. L’opérateur soutient ensuite que l’importation a échoué.",
        methodSteps: [
          "Procédé : contrat simulé, certificat et attestation falsifiés forment un ensemble de manœuvres à vérifier.",
          "Remise et causalité : le client a payé en se fondant sur ces pièces, présentées avant le paiement.",
          "Intention : la fabrication préalable des pièces révèle la volonté d’obtenir la remise par ce moyen.",
          "Autres qualifications : faux et usage de faux pour les pièces, à cumuler seulement si les faits le justifient.",
        ],
        conclusion:
          "La qualification d’escroquerie dispose d’éléments sérieux ; l’argument de l’échec commercial ne répond pas à la fabrication préalable des pièces.",
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Remise',
          stepTheme: 'Quoi, qui, quand',
          stepTitle: 'Établir la remise',
          paragraphText:
            "La remise est le versement d’une somme, la délivrance d’un bien ou un acte patrimonial.\n" +
            "• **Préciser** : ce qui a été remis, par qui, à qui et à quelle date.\n" +
            "• **Pas seulement des espèces** : le texte vise différentes valeurs et différents actes.",
          exercise: vraiFaux(
            `${C3}_p2_q1`,
            "Vrai ou faux : l’escroquerie ne peut porter que sur une remise d’argent liquide.",
            false,
            "Le texte vise différentes valeurs (fonds, biens, titres) et certains actes patrimoniaux, pas seulement des espèces.",
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'piege',
          stepBadge: 'Chronologie',
          stepTheme: 'Avant ou après ?',
          stepTitle: 'Vérifier le lien de causalité',
          paragraphText:
            "Le procédé doit avoir provoqué la remise.\n" +
            "• **Établir la chronologie** : projet, documents remis, vérifications, paiement, découverte.\n" +
            "• **Une falsification postérieure** au paiement, pour masquer l’emploi des fonds, ne prouve pas l’escroquerie initiale.\n" +
            "• **Elle peut** relever d’une autre infraction.",
          visualSchema: FIG.chronologie,
          exercise: qcm(
            `${C3}_p2_q2`,
            "Un gestionnaire reçoit des fonds d’un client de façon parfaitement régulière, puis fabrique de fausses factures pour masquer qu’il les a dépensés. L’escroquerie est-elle établie pour la remise initiale ?",
            [
              "Non : la falsification est postérieure à la remise et ne l’a pas provoquée",
              "Oui : toute fausse facture prouve une escroquerie",
              "Oui : le client a perdu de l’argent",
              "Non : les fausses factures ne sont jamais punissables",
            ],
            0,
            "Le procédé doit être antérieur ou concomitant à la remise ; ici, d’autres qualifications (faux, abus de confiance) sont à examiner.",
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'propriete',
          stepBadge: 'Victime',
          stepTheme: 'Crédulité et risque',
          stepTitle: 'Apprécier le rôle de la victime',
          paragraphText:
            "Le comportement de la victime s’apprécie avec nuance.\n" +
            "• **Sa crédulité** ne rend pas la fraude licite.\n" +
            "• **Son consentement** à un risque connu et l’information reçue comptent.\n" +
            "• **Un regret** d’investissement ne prouve pas, à lui seul, une fraude.",
          exercise: vraiFaux(
            `${C3}_p2_q3`,
            "Vrai ou faux : si la victime aurait pu découvrir la fraude en vérifiant mieux les documents, l’escroquerie disparaît.",
            false,
            "La crédulité de la victime ne transforme pas la fraude en acte licite ; ce qui compte est le procédé employé et son rôle dans la remise.",
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'methode',
          stepBadge: 'Intention',
          stepTheme: 'Au moment de la remise',
          stepTitle: 'Prouver l’intention',
          paragraphText:
            "L’intention s’apprécie au moment de la remise.\n" +
            "• **Indices** : échanges préparatoires, documents inventés, absence délibérée des moyens annoncés.\n" +
            "• **Piège** : l’échec ultérieur de l’entreprise ne prouve pas l’intention à la date de la remise.",
          exercise: qcm(
            `${C3}_p2_q4`,
            "Un porteur de projet reçoit des fonds, lance réellement son activité avec les moyens annoncés, puis fait faillite un an plus tard. Que peut-on en déduire ?",
            [
              "L’échec ultérieur ne prouve pas une intention frauduleuse au moment de la remise",
              "L’escroquerie est forcément constituée",
              "La faillite prouve des manœuvres frauduleuses",
              "Les investisseurs n’ont subi aucun préjudice",
            ],
            0,
            "L’intention se recherche à la date de la remise ; un projet réel qui échoue relève du risque économique, sauf preuve d’une fraude initiale.",
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'propriete',
          stepBadge: 'Peines',
          stepTheme: 'Répression',
          stepTitle: 'Connaître la répression',
          paragraphText:
            "Peines encourues :\n" +
            "• **Principe** : un à cinq ans d’emprisonnement et une amende de 300 000 à 3 000 000 de francs CFA.\n" +
            "• **Appel au public** pour l’émission de titres : jusqu’à dix ans et 10 000 000 de francs CFA.\n" +
            "• **La tentative** est expressément punissable.",
          visualSchema: FIG.peinesEscroquerie,
          exercise: qcm(
            `${C3}_p2_q5`,
            "Dans quel cas l’escroquerie fait-elle encourir une peine aggravée ?",
            [
              "Lorsque l’auteur a fait appel au public pour l’émission de titres de société ou d’entreprise",
              "Lorsque la victime est un commerçant",
              "Lorsque la remise a lieu un jour férié",
              "Lorsque l’auteur rembourse une partie de la somme",
            ],
            0,
            "L’appel au public en vue de l’émission de titres aggrave la répression ; les autres circonstances ne sont pas prévues comme aggravantes.",
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'methode',
          stepBadge: 'Qualifier',
          stepTheme: 'Ordre du raisonnement',
          stepTitle: 'Raisonner dans le bon ordre',
          paragraphText:
            "Ordre conseillé :\n" +
            "• **1** : le procédé frauduleux et la chronologie.\n" +
            "• **2** : la remise et le préjudice.\n" +
            "• **3** : l’intention au moment de la remise.\n" +
            "• **4** : les autres qualifications (faux, usage de faux) et leur cumul justifié.",
          visualSchema: FIG.ordre,
          exercise: trou(
            `${C3}_p2_q6`,
            "Pour qualifier une escroquerie, on commence par le procédé frauduleux et la ___, puis on établit la remise et l’intention.",
            ['chronologie', 'peine', 'faillite', 'réputation'],
            0,
            "La chronologie montre que le procédé a précédé et provoqué la remise : c’est le point de départ du raisonnement.",
          ),
        },
        relierStep(
          7,
          'la remise et la répression',
          "Chaque élément se prouve à sa manière.\nAvant de terminer, vérifie que tu sais relier chaque notion à sa règle, de tête.",
          relier(
            `${C3}_p2_relier`,
            "Escroquerie : relie chaque notion à sa règle.",
            [
              ['Remise', 'Ce qui a été remis, par qui, à qui, quand'],
              ['Causalité', 'Le procédé précède et provoque la remise'],
              ['Intention', 'S’apprécie au moment de la remise'],
              ['Tentative', 'Expressément punissable'],
            ],
            "La question décisive est celle de la remise obtenue par la fraude ; le défaut de livraison n’est qu’un indice.",
          ),
        ),
      ],
    }),
  ],
};

// ==========================================================================
// CHAPITRE 4 : L'ABUS DE CONFIANCE ET LES QUALIFICATIONS VOISINES
// ==========================================================================
export const DROIT_PENAL_CH4: CurriculumChapter = {
  id: C4,
  subjectId: 'lmd_droit_penal_affaires',
  gradeLevel: 'lmd_entd_l2',
  order: 4,
  title: 'Chapitre 4 — L’abus de confiance et les qualifications voisines',
  summary:
    "Établir une remise préalable à charge de rendre, représenter ou employer, caractériser le détournement et l’intention, connaître la répression, puis distinguer l’abus de confiance de l’escroquerie, du vol et du recel.",
  contentVersion: 2,
  source: 'ENTD L2 — Droit pénal des affaires, chapitre 4',
  points: [
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C4}_p1`,
      order: 1,
      title: 'L’abus de confiance',
      summary:
        "Identifier la remise préalable à destination déterminée, distinguer avance, prêt et bien confié, caractériser le détournement, la dissipation ou la destruction, et connaître la preuve et la répression.",
      conceptExplanation:
        "L’article 467 du Code pénal, modifié en 2021, définit l’abus de confiance comme le détournement, la dissipation ou la destruction, au préjudice d’autrui, de fonds, de valeurs ou d’un bien meuble remis et accepté à charge de le rendre, de le représenter ou d’en faire un usage ou un emploi déterminé. La remise est donc initialement régulière, mais elle comporte une obligation qui limite les pouvoirs de celui qui reçoit.\n\n" +
        "On ne s’arrête pas à l’intitulé du contrat : il faut identifier la réalité de l’obligation (garder des fonds pour autrui, encaisser pour le compte d’un mandant, restituer du matériel, affecter une somme à une opération précise). Un contrat appelé « partenariat » peut contenir une remise à charge d’emploi ; un contrat appelé « dépôt » peut cacher une autre opération. Attention à l’avance commerciale et au prêt : une somme prêtée devient en principe la propriété de l’emprunteur, qui doit rembourser une dette ; l’obligation de rembourser n’équivaut pas automatiquement à l’obligation de représenter les mêmes fonds.\n\n" +
        "Le détournement est un comportement incompatible avec la destination acceptée ; la dissipation résulte de dépenses qui rendent la restitution impossible ; la destruction est l’anéantissement du bien. Exemple : un mandataire encaisse le prix de vente d’un véhicule pour son propriétaire et utilise les fonds pour payer une dette personnelle.\n\n" +
        "Intention et preuve : l’intention suppose la conscience de méconnaître l’obligation attachée au bien. Une impossibilité de restituer due à un vol réel ou à une cause étrangère prouvée ne s’apprécie pas comme une dépense volontaire. Une fois la remise prouvée, le texte prévoit une présomption liée à l’impossibilité de rendre, représenter ou justifier l’usage prévu ; pour la renverser, il faut prouver que l’impossibilité n’a pas d’origine frauduleuse ou qu’elle n’est pas imputable au bénéficiaire. La présomption n’écarte pas les preuves contraires.\n\n" +
        "Répression : un à cinq ans d’emprisonnement et 300 000 à 3 000 000 de francs CFA d’amende ; l’amende peut atteindre le quart des restitutions et des dommages-intérêts lorsque ce montant dépasse le maximum ordinaire. Le Code prévoit des aggravations tenant notamment à certaines fonctions ou professions, et la tentative est punissable. Une promesse de remboursement ne fait pas disparaître une infraction déjà constituée.",
      keyRule:
        "Abus de confiance = bien remis régulièrement à charge de le rendre, de le représenter ou d’en faire un emploi déterminé, puis détourné, dissipé ou détruit sciemment ; un prêt ordinaire n’est pas un bien confié ; promettre de rembourser n’efface pas l’infraction.",
      workedExample: {
        title: 'Une somme confiée pour une réservation',
        statement:
          "Une agence reçoit 8 millions de francs CFA pour payer, au nom de son client, une réservation précise. Son responsable accepte la mission mais utilise la somme pour régler le loyer de l’agence. Aucun paiement n’est adressé au prestataire ; le responsable promet un remboursement prochain.",
        methodSteps: [
          "Remise : la somme est remise régulièrement, avec une destination expressément indiquée (payer la réservation).",
          "Détournement : payer le loyer de l’agence est incompatible avec la mission acceptée.",
          "Préjudice et intention : la réservation n’est pas payée ; le responsable savait que les fonds étaient affectés.",
          "Promesse de remboursement : elle ne fait pas disparaître une infraction déjà constituée.",
          "Société : sa responsabilité s’examine selon les règles des personnes morales, sans la déduire du seul versement sur son compte.",
        ],
        conclusion:
          "Les éléments d’un abus de confiance sont réunis sous réserve de vérifier les instructions, l’encaissement et l’absence du paiement prévu.",
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Remise avec obligation',
          stepTitle: 'Définir l’abus de confiance',
          paragraphText:
            "L’abus de confiance porte sur un bien remis et accepté :\n" +
            "• **À charge** de le rendre, de le représenter ou d’en faire un usage déterminé.\n" +
            "• **Puis** détourné, dissipé ou détruit au préjudice d’autrui.\n" +
            "• **La remise** est régulière au départ : c’est ce qui le distingue de l’escroquerie.",
          visualSchema: FIG.abusConfiance,
          exercise: trou(
            `${C4}_p1_q1`,
            "Dans l’abus de confiance, le bien a été remis régulièrement à charge de le rendre, de le représenter ou d’en faire un ___ déterminé.",
            ['emploi', 'vol', 'bénéfice', 'cadeau'],
            0,
            "La remise est accompagnée d’une obligation : restituer, représenter ou employer le bien d’une façon déterminée.",
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'methode',
          stepBadge: 'Contrat',
          stepTheme: 'Au-delà du titre',
          stepTitle: 'Identifier la réalité de l’obligation',
          paragraphText:
            "Le titre du contrat ne suffit pas.\n" +
            "• **Chercher** l’obligation réelle : garder pour autrui, encaisser pour un mandant, restituer, affecter à une opération.\n" +
            "• **Un « partenariat »** peut contenir une remise à charge d’emploi.\n" +
            "• **Un « dépôt »** peut cacher une autre opération.",
          exercise: qcm(
            `${C4}_p1_q2`,
            "Un contrat intitulé « partenariat » prévoit qu’une somme versée servira exclusivement à acheter des machines désignées. Comment l’analyser ?",
            [
              "Comme une remise à charge d’emploi déterminé, malgré l’intitulé",
              "Comme un simple don, puisque c’est un partenariat",
              "Comme un vol",
              "L’intitulé « partenariat » empêche toute qualification pénale",
            ],
            0,
            "On regarde la réalité de l’obligation : la somme est affectée à un emploi précis, ce qui peut fonder un abus de confiance si elle est détournée.",
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Prêt ≠ bien confié',
          stepTitle: 'Distinguer prêt, avance et bien confié',
          paragraphText:
            "Toute somme versée n’est pas un bien confié.\n" +
            "• **Prêt** : la somme devient en principe la propriété de l’emprunteur, qui doit rembourser une dette.\n" +
            "• **Rembourser une dette** n’est pas représenter les mêmes fonds.\n" +
            "• **Lire le contrat** : usage précis imposé ou libre disposition ?",
          exercise: vraiFaux(
            `${C4}_p1_q3`,
            "Vrai ou faux : un emprunteur qui ne rembourse pas un prêt ordinaire, dont il pouvait librement utiliser les fonds, commet automatiquement un abus de confiance.",
            false,
            "Dans un prêt ordinaire, les fonds deviennent la propriété de l’emprunteur : le non-remboursement est d’abord une dette civile, sauf affectation précise des fonds.",
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'definition',
          stepBadge: 'Détournement',
          stepTheme: 'Trois comportements',
          stepTitle: 'Caractériser le détournement',
          paragraphText:
            "Trois comportements sont visés :\n" +
            "• **Détournement** : usage incompatible avec la destination acceptée.\n" +
            "• **Dissipation** : dépenses qui rendent la restitution impossible.\n" +
            "• **Destruction** : anéantissement du bien.\n" +
            "• **Exemple** : un mandataire paie sa dette personnelle avec le prix encaissé pour son mandant.",
          exercise: qcm(
            `${C4}_p1_q4`,
            "Un gérant d’immeuble encaisse les loyers pour le propriétaire et s’en sert pour s’acheter une voiture personnelle. De quel comportement s’agit-il ?",
            [
              "D’un détournement de fonds remis pour le compte d’autrui",
              "D’une escroquerie, car il a menti pour obtenir les loyers",
              "D’un vol, car il a soustrait les loyers",
              "D’un simple retard de paiement sans portée pénale",
            ],
            0,
            "Les loyers lui ont été remis régulièrement pour le compte du propriétaire ; les utiliser pour lui-même est incompatible avec cette destination.",
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'propriete',
          stepBadge: 'Preuve',
          stepTheme: 'Intention et présomption',
          stepTitle: 'Prouver l’intention',
          paragraphText:
            "L’intention est la conscience de méconnaître l’obligation attachée au bien.\n" +
            "• **Un vol réel** ou une cause étrangère prouvée n’équivaut pas à une dépense volontaire.\n" +
            "• **Présomption** : une fois la remise prouvée, l’impossibilité de rendre ou de justifier l’usage fait présumer l’infraction.\n" +
            "• **Preuve contraire** : montrer que l’impossibilité n’a pas d’origine frauduleuse ou ne lui est pas imputable.",
          exercise: vraiFaux(
            `${C4}_p1_q5`,
            "Vrai ou faux : la présomption prévue par le texte empêche la personne poursuivie de prouver que l’impossibilité de restituer vient d’un vol réel dont elle a été victime.",
            false,
            "La présomption peut être renversée : la personne peut prouver que l’impossibilité n’a pas d’origine frauduleuse ou ne lui est pas imputable.",
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'methode',
          stepBadge: 'Peines',
          stepTheme: 'Amende au quart',
          stepTitle: 'Connaître la répression',
          paragraphText:
            "Peines encourues :\n" +
            "• **Principe** : un à cinq ans d’emprisonnement et une amende de 300 000 à 3 000 000 de francs CFA.\n" +
            "• **Amende** pouvant atteindre le quart des restitutions et dommages-intérêts si ce montant dépasse le maximum ordinaire.\n" +
            "• **Aggravations** liées à certaines fonctions ; **tentative** punissable.",
          exercise: qcm(
            `${C4}_p1_q6`,
            "Dans un abus de confiance, les restitutions et dommages-intérêts s’élèvent à 40 000 000 de francs CFA. Jusqu’à quel montant l’amende peut-elle aller ?",
            ['10 000 000 de francs CFA', '3 000 000 de francs CFA', '40 000 000 de francs CFA', '20 000 000 de francs CFA'],
            0,
            "Le quart de 40 000 000 est 10 000 000 de francs CFA, qui dépasse le maximum ordinaire : l’amende peut atteindre ce montant.",
          ),
        },
        relierStep(
          7,
          'l’abus de confiance',
          "Chaque élément de l’abus de confiance se vérifie.\nAvant de continuer, vérifie que tu sais relier chaque notion à sa définition, de tête.",
          relier(
            `${C4}_p1_relier`,
            "Abus de confiance : relie chaque notion à sa définition.",
            [
              ['Remise préalable', 'Régulière, avec une obligation'],
              ['Détournement', 'Usage incompatible avec la destination'],
              ['Dissipation', 'Dépenses rendant la restitution impossible'],
              ['Promesse de rembourser', 'N’efface pas l’infraction constituée'],
            ],
            "La remise est régulière, c’est l’usage contraire à l’obligation qui constitue l’infraction.",
          ),
        ),
      ],
    }),

    // ------------------------------------------------------------------------
    makePoint({
      id: `${C4}_p2`,
      order: 2,
      title: 'Vol, recel et choix de la qualification',
      summary:
        "Définir le vol et le recel, les distinguer de l’abus de confiance et de l’escroquerie, et choisir la bonne qualification grâce à une question préalable.",
      conceptExplanation:
        "Le vol est la soustraction frauduleuse d’une chose qui n’appartient pas à son auteur. L’abus de confiance suppose, au contraire, une remise préalable du bien sous une obligation. Le fait qu’un salarié travaille dans un local ne signifie pas que tous les biens qui s’y trouvent lui ont été juridiquement confiés : il faut distinguer l’accès matériel aux biens et leur remise. Un caissier à qui l’on remet une caisse à gérer peut commettre un abus de confiance ; un employé qui prend dans l’entrepôt un bien qui ne lui a jamais été confié commet plutôt un vol.\n\n" +
        "Le recel est le fait de dissimuler, détenir ou transmettre une chose, ou de servir d’intermédiaire pour sa transmission, en sachant qu’elle provient d’un crime ou d’un délit. Il vise aussi le fait de bénéficier sciemment, par tout moyen, du produit d’un crime ou d’un délit. La connaissance de l’origine illicite est essentielle. Un prix anormalement faible, des numéros de série effacés ou un circuit dissimulé sont des indices, mais ne remplacent pas la preuve des éléments de l’infraction.\n\n" +
        "Tableau de qualification, par une question préalable : escroquerie — la remise a-t-elle été provoquée par un procédé frauduleux prévu par la loi ? (preuve : procédé antérieur ou concomitant et son rôle dans la remise) ; abus de confiance — le bien a-t-il été confié avec une obligation de restitution ou d’emploi ? (destination acceptée et détournement) ; vol — y a-t-il eu soustraction frauduleuse ? (mode de prise du bien et intention) ; recel — le bien provient-il d’une infraction ? (origine et connaissance).",
      keyRule:
        "Escroquerie : remise provoquée par la fraude ; abus de confiance : bien confié puis détourné ; vol : bien pris sans remise ; recel : détenir ou profiter sciemment d’un bien d’origine délictueuse.",
      workedExample: {
        title: 'Choisir la qualification',
        statement:
          "Trois faits dans une même entreprise : (1) un magasinier emporte chez lui des cartons d’un entrepôt dont il n’a pas la garde ; (2) le comptable chargé de la caisse utilise l’argent de la caisse pour ses dépenses ; (3) un commerçant rachète ces cartons à un prix dérisoire, après qu’on lui a dit qu’ils avaient été volés.",
        methodSteps: [
          "Fait 1 : aucun bien ne lui a été confié, il prend la chose : soustraction frauduleuse, donc vol.",
          "Fait 2 : la caisse lui a été remise à charge de la gérer pour l’entreprise : détournement, donc abus de confiance.",
          "Fait 3 : il détient un bien provenant d’un délit en connaissant son origine : recel.",
        ],
        conclusion:
          "La question préalable de chaque qualification (soustraction, remise avec obligation, origine délictueuse connue) permet de trancher.",
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Vol',
          stepTheme: 'Soustraire',
          stepTitle: 'Définir le vol',
          paragraphText:
            "Le vol est la soustraction frauduleuse de la chose d’autrui.\n" +
            "• **Soustraction** : le bien est pris, il n’a pas été remis.\n" +
            "• **Preuve** : le mode de prise du bien et l’intention.",
          exercise: trou(
            `${C4}_p2_q1`,
            "Le vol est la ___ frauduleuse d’une chose qui n’appartient pas à son auteur.",
            ['soustraction', 'remise', 'location', 'vente'],
            0,
            "Le vol suppose que le bien soit pris contre la volonté du propriétaire, sans remise préalable.",
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Accès ≠ remise',
          stepTitle: 'Distinguer vol et abus de confiance',
          paragraphText:
            "L’accès matériel à un bien n’est pas une remise.\n" +
            "• **Abus de confiance** : le bien a été confié avec une obligation.\n" +
            "• **Vol** : le bien est pris sans avoir été confié.\n" +
            "• **Un salarié** n’a pas reçu juridiquement tous les biens présents dans son local de travail.",
          exercise: qcm(
            `${C4}_p2_q2`,
            "Un agent d’entretien prend un ordinateur portable posé dans un bureau où il fait le ménage. Quelle qualification examiner en priorité ?",
            [
              "Le vol : l’ordinateur ne lui avait pas été confié",
              "L’abus de confiance : il avait accès au bureau",
              "L’escroquerie : il a trompé l’entreprise",
              "Le recel : il détient un bien",
            ],
            0,
            "Avoir accès au bureau ne signifie pas que l’ordinateur lui a été remis : la prise du bien est une soustraction.",
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'definition',
          stepBadge: 'Recel',
          stepTheme: 'Profiter d’un délit',
          stepTitle: 'Définir le recel',
          paragraphText:
            "Le recel consiste, en connaissance de cause :\n" +
            "• **À dissimuler, détenir ou transmettre** une chose provenant d’un crime ou d’un délit, ou à servir d’intermédiaire.\n" +
            "• **À bénéficier sciemment** du produit d’un crime ou d’un délit.\n" +
            "• **Clé** : la connaissance de l’origine illicite.",
          visualSchema: FIG.recel,
          exercise: vraiFaux(
            `${C4}_p2_q3`,
            "Vrai ou faux : profiter sciemment d’argent provenant d’un délit, sans détenir soi-même le bien d’origine, peut constituer un recel.",
            true,
            "Le recel vise aussi le fait de bénéficier sciemment, par tout moyen, du produit d’un crime ou d’un délit.",
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'piege',
          stepBadge: 'Indices',
          stepTheme: 'Indice ≠ preuve',
          stepTitle: 'Prouver la connaissance de l’origine',
          paragraphText:
            "Certains indices orientent l’enquête :\n" +
            "• **Prix anormalement faible**, numéros de série effacés, circuit dissimulé.\n" +
            "• **Mais** ils ne remplacent pas la preuve des éléments de l’infraction.\n" +
            "• **Il faut établir** l’origine délictueuse et la connaissance de l’acheteur.",
          exercise: qcm(
            `${C4}_p2_q4`,
            "Un commerçant achète des téléphones à un prix très bas. Que faut-il établir pour retenir le recel ?",
            [
              "Que les téléphones proviennent d’une infraction et qu’il connaissait cette origine",
              "Seulement que le prix était bas",
              "Seulement qu’il a revendu les téléphones",
              "Seulement qu’il n’a pas demandé de facture",
            ],
            0,
            "Le prix bas est un indice ; le recel exige l’origine délictueuse du bien et la connaissance de cette origine.",
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'methode',
          stepBadge: 'Qualifier',
          stepTheme: 'Question préalable',
          stepTitle: 'Utiliser le tableau de qualification',
          paragraphText:
            "Une question préalable par qualification :\n" +
            "• **Escroquerie** : remise provoquée par un procédé frauduleux ?\n" +
            "• **Abus de confiance** : bien confié avec une obligation ?\n" +
            "• **Vol** : soustraction frauduleuse ?\n" +
            "• **Recel** : bien provenant d’une infraction ?",
          visualSchema: FIG.qualification,
          exercise: qcm(
            `${C4}_p2_q5`,
            "Une personne se fait remettre un véhicule en présentant une fausse carte de concessionnaire, puis disparaît avec. Quelle qualification examiner en priorité ?",
            [
              "L’escroquerie : la remise a été provoquée par une fausse qualité",
              "L’abus de confiance : le véhicule lui a été remis",
              "Le vol : elle a pris le véhicule",
              "Le recel : elle détient le véhicule",
            ],
            0,
            "La remise a été obtenue grâce à une fausse qualité, avant toute obligation : c’est le schéma de l’escroquerie, pas celui de l’abus de confiance.",
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'exemple',
          stepBadge: 'Exemple',
          stepTheme: 'Remise régulière',
          stepTitle: 'Escroquerie ou abus de confiance ?',
          paragraphText:
            "La différence tient au moment de la fraude.\n" +
            "• **Escroquerie** : la fraude provoque la remise.\n" +
            "• **Abus de confiance** : la remise est régulière, la fraude vient après, dans l’usage.\n" +
            "• **Exemple** : un mandataire qui encaisse régulièrement puis garde l’argent commet un abus de confiance.",
          visualSchema: FIG.momentFraude,
          exercise: vraiFaux(
            `${C4}_p2_q6`,
            "Vrai ou faux : un agent immobilier qui reçoit régulièrement une caution pour le compte du propriétaire, puis la garde pour lui, commet une escroquerie.",
            false,
            "La remise était régulière et accompagnée d’une obligation ; la fraude est postérieure : c’est un abus de confiance, pas une escroquerie.",
          ),
        },
        relierStep(
          7,
          'les qualifications',
          "Chaque qualification commence par une question.\nAvant de terminer, vérifie que tu sais relier chaque infraction à sa question préalable, de tête.",
          relier(
            `${C4}_p2_relier`,
            "Qualifications : relie chaque infraction à sa question préalable.",
            [
              ['Escroquerie', 'Remise provoquée par un procédé frauduleux ?'],
              ['Abus de confiance', 'Bien confié avec une obligation ?'],
              ['Vol', 'Soustraction frauduleuse ?'],
              ['Recel', 'Bien d’origine délictueuse, connue ?'],
            ],
            "La question préalable oriente vers la bonne qualification ; chaque élément doit ensuite être prouvé.",
          ),
        ),
      ],
    }),
  ],
};
