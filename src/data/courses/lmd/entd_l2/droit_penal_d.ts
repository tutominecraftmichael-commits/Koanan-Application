import type { CurriculumChapter } from '../../../../lib/curriculum/types';
import { makePoint, qcm, relier, relierStep, trou, vraiFaux } from './_helpers';
import { barres, plan, processus, pyramide } from './_figures';

const C9 = 'lmd_entd_l2_droit_penal_ch9';
const C10 = 'lmd_entd_l2_droit_penal_ch10';
const C11 = 'lmd_entd_l2_droit_penal_ch11';
const C12 = 'lmd_entd_l2_droit_penal_ch12';

// Schémas dessinés par le code : ils reprennent le contenu de la carte, sans résoudre la question.
const FIG = {
  corruption: plan(
    'Les deux faces de la corruption',
    'Celui qui propose ou accorde l’avantage commet une corruption active ; l’agent qui le sollicite ou l’accepte, une corruption passive. Chaque comportement est puni pour lui-même.',
    {
      xMin: -0.5, xMax: 12.5, yMin: -1.4, yMax: 2.6, pas: 0, axes: false, hauteur: 200,
      zones: [
        { pts: [[0, 0], [4, 0], [4, 2], [0, 2]], color: 'orange', opacity: 0.7 },
        { pts: [[8, 0], [12, 0], [12, 2], [8, 2]], color: 'violet', opacity: 0.7 },
      ],
      segments: [
        { a: [4.2, 1.45], b: [7.75, 1.45], color: 'orange', arrow: true, width: 2.5 },
        { a: [7.8, 0.55], b: [4.25, 0.55], color: 'violet', arrow: true, width: 2.5 },
      ],
      textes: [
        { at: [2, 1.15], text: 'Corrupteur', color: 'orange', bold: true, size: 13 },
        { at: [2, 0.55], text: 'propose, accorde', color: 'orange' },
        { at: [10, 1.15], text: 'Agent', color: 'violet', bold: true, size: 13 },
        { at: [10, 0.55], text: 'sollicite, accepte', color: 'violet' },
        { at: [6, 1.8], text: 'avantage indu', color: 'orange', bold: true },
        { at: [6, -0.2], text: 'acte ou abstention', color: 'violet', bold: true },
        { at: [2, -0.95], text: 'corruption active', color: 'orange', bold: true, size: 12 },
        { at: [10, -0.95], text: 'corruption passive', color: 'violet', bold: true, size: 12 },
      ],
    },
  ),
  elementsCorruption: pyramide(
    'Ce qu’il faut prouver',
    'Les quatre éléments s’établissent un par un ; l’avantage peut profiter à un tiers.',
    {
      style: 'stack',
      layers: [
        { badge: '1', title: 'L’avantage indu', subtitle: 'et son destinataire, qui peut être un tiers', color: 'orange' },
        { badge: '2', title: 'La fonction de l’agent', color: 'blue' },
        { badge: '3', title: 'L’acte ou l’abstention recherchés', color: 'violet' },
        { badge: '4', title: 'L’intention', color: 'slate' },
      ],
    },
  ),
  trafic: plan(
    'Les trois rôles du trafic d’influence',
    'La personne payée ne décide pas : elle vend son influence, réelle ou supposée, sur celui qui décide.',
    {
      xMin: -0.5, xMax: 12.5, yMin: -1.1, yMax: 5.4, pas: 0, axes: false, hauteur: 260,
      zones: [
        { pts: [[0, 0], [4, 0], [4, 1.6], [0, 1.6]], color: 'orange', opacity: 0.7 },
        { pts: [[8, 0], [12, 0], [12, 1.6], [8, 1.6]], color: 'violet', opacity: 0.7 },
        { pts: [[4, 3.4], [8, 3.4], [8, 5], [4, 5]], color: 'blue', opacity: 0.7 },
      ],
      segments: [
        { a: [4.2, 0.8], b: [7.75, 0.8], color: 'orange', arrow: true, width: 2.5 },
        { a: [10, 1.8], b: [8.1, 3.3], color: 'violet', arrow: true, dashed: true, width: 2.5 },
      ],
      textes: [
        { at: [2, 0.95], text: 'Celui qui paie', color: 'orange', bold: true, size: 12 },
        { at: [10, 0.95], text: 'L’intermédiaire', color: 'violet', bold: true, size: 12 },
        { at: [6, 4.35], text: 'Le décideur', color: 'blue', bold: true, size: 12 },
        { at: [6, 3.85], text: 'ne reçoit rien', color: 'blue' },
        { at: [6, 0.3], text: 'paie l’influence', color: 'orange', bold: true },
        { at: [11.2, 2.7], text: 'promet d’influencer', color: 'violet', bold: true },
        { at: [10, -0.6], text: 'influence réelle ou supposée', color: 'violet' },
      ],
    },
  ),
  origine: processus(
    'Du crime d’origine au blanchiment',
    'Le blanchiment porte sur le produit d’une autre infraction, même commise par la même personne (autoblanchiment). Aucune condamnation préalable n’est exigée, mais l’origine doit être établie par les faits.',
    {
      direction: 'horizontal',
      steps: [
        { label: 'Infraction d’origine', sublabel: 'escroquerie, corruption…', kind: 'start', color: 'orange' },
        { label: 'Produit', sublabel: 'fonds ou biens obtenus', kind: 'process', color: 'slate' },
        { label: 'Blanchiment', sublabel: 'convertir, dissimuler, acquérir, détenir', kind: 'end', color: 'violet' },
      ],
    },
  ),
  phases: processus(
    'Le modèle en trois phases',
    'Un modèle pour comprendre, pas une condition légale : il n’est pas nécessaire de prouver les trois phases.',
    {
      direction: 'horizontal',
      steps: [
        { label: 'Placement', sublabel: 'introduire les fonds dans un circuit', kind: 'start', color: 'orange' },
        { label: 'Empilement', sublabel: 'multiplier les opérations pour brouiller les liens', kind: 'process', color: 'violet' },
        { label: 'Intégration', sublabel: 'apparence économique régulière', kind: 'end', color: 'green' },
      ],
    },
  ),
  soupcon: processus(
    'Le parcours d’une déclaration de soupçon',
    'La déclaration est un renseignement, pas une accusation : elle reste confidentielle et seules les juridictions jugent.',
    {
      direction: 'vertical',
      steps: [
        { label: 'L’assujetti repère une opération inhabituelle', kind: 'start', color: 'blue' },
        { label: 'Déclaration à la cellule de renseignement financier', sublabel: 'confidentielle : le client n’est pas informé', kind: 'process', color: 'violet' },
        { label: 'Analyse et transmission éventuelle', kind: 'process', color: 'orange' },
        { label: 'Enquête, poursuite, jugement', sublabel: 'par les autorités judiciaires', kind: 'end', color: 'green' },
      ],
    },
  ),
  amendeBlanchiment: barres(
    'Blanchiment : une amende au triple (millions F CFA)',
    'Exemple : pour 5 millions F CFA blanchis, l’amende encourue par une personne physique est 3 × 5 = 15 millions, en plus de 3 à 7 ans d’emprisonnement, sans sursis.',
    {
      bars: [
        { label: 'Fonds blanchis', value: 5, color: 'slate', annotation: '5' },
        { label: 'Amende encourue', value: 15, color: 'orange', annotation: '3 × 5 = 15' },
      ],
    },
  ),
  dic: pyramide(
    'Trois propriétés des données',
    'Ces notions techniques orientent l’analyse ; la qualification légale vient ensuite du texte.',
    {
      style: 'stack',
      layers: [
        { badge: 'D', title: 'Disponibilité', subtitle: 'atteinte par la suppression d’un fichier', color: 'blue' },
        { badge: 'I', title: 'Intégrité', subtitle: 'atteinte par l’altération d’une donnée', color: 'violet' },
        { badge: 'C', title: 'Confidentialité', subtitle: 'atteinte par la communication à un tiers', color: 'orange' },
      ],
    },
  ),
  actes: processus(
    'Découper un dossier numérique',
    'Chaque acte est qualifié séparément, puis les qualifications sont articulées entre elles.',
    {
      direction: 'horizontal',
      steps: [
        { label: 'Accès au système', sublabel: 'atteinte au système ?', kind: 'start', color: 'blue' },
        { label: 'Extraction ou modification', sublabel: 'atteinte aux données ?', kind: 'process', color: 'violet' },
        { label: 'Obtention d’un paiement', sublabel: 'infraction patrimoniale ?', kind: 'end', color: 'orange' },
      ],
    },
  ),
  faussOrdre: processus(
    'Anatomie d’un faux ordre de virement',
    'On distingue chaque étape ; l’agent trompé qui exécute de bonne foi est une victime du procédé, sauf preuve de sa connaissance.',
    {
      direction: 'vertical',
      steps: [
        { label: 'Compromission', sublabel: 'messagerie ou accès détourné', kind: 'start', color: 'slate' },
        { label: 'Message trompeur', sublabel: 'se fait passer pour la direction ou un fournisseur', kind: 'process', color: 'orange' },
        { label: 'Modification', sublabel: 'coordonnées bancaires changées', kind: 'process', color: 'violet' },
        { label: 'Paiement', sublabel: 'traces d’authentification et circuit des fonds à suivre', kind: 'end', color: 'blue' },
      ],
    },
  ),
  actions: pyramide(
    'Punir et réparer : deux actions',
    'Une plainte, une enquête ou une poursuite ne sont pas une condamnation ; et réparer le dommage n’éteint pas forcément l’action publique.',
    {
      style: 'stack',
      layers: [
        { badge: 'P', title: 'Action publique', subtitle: 'appliquer la loi pénale : la peine', color: 'violet' },
        { badge: 'C', title: 'Action civile', subtitle: 'réparer le dommage : les dommages-intérêts', color: 'green' },
      ],
    },
  ),
  institutions: pyramide(
    'Chaque institution, sa fonction',
    'Seules les juridictions jugent et condamnent ; les autres institutions renseignent, préviennent ou transmettent.',
    {
      style: 'stack',
      layers: [
        { badge: '1', title: 'Collecte d’information financière', subtitle: 'cellule de renseignement financier', color: 'blue' },
        { badge: '2', title: 'Prévention', subtitle: 'autorité anticorruption', color: 'violet' },
        { badge: '3', title: 'Enquête et poursuite', subtitle: 'autorités judiciaires', color: 'orange' },
        { badge: '4', title: 'Jugement', subtitle: 'juridictions pénales : elles seules condamnent', color: 'green' },
      ],
    },
  ),
  casPratique: processus(
    'La méthode du cas pratique',
    'Cinq étapes dans l’ordre ; si un fait manque, on raisonne par hypothèses au lieu de l’inventer.',
    {
      direction: 'vertical',
      steps: [
        { label: '1. Retenir les faits utiles', kind: 'start', color: 'blue' },
        { label: '2. Poser la question juridique', kind: 'process', color: 'violet' },
        { label: '3. Présenter la règle', kind: 'process', color: 'orange' },
        { label: '4. L’appliquer à chaque fait', kind: 'process', color: 'slate' },
        { label: '5. Conclure', kind: 'end', color: 'green' },
      ],
    },
  ),
  faitUnique: barres(
    'Un même fait, deux qualifications (années de prison)',
    'Exemple : un fait unique relève d’une qualification punie de 2 ans au plus et d’une autre punie de 5 ans au plus. Seules les peines de la plus sévère s’appliquent : 5 ans au plus, pas 7.',
    {
      bars: [
        { label: 'Qualification A', value: 2, color: 'slate', annotation: '2 ans' },
        { label: 'Qualification B', value: 5, color: 'orange', annotation: '5 ans' },
        { label: 'Peine maximale', value: 5, color: 'green', annotation: '5 ans, pas 2 + 5' },
      ],
    },
  ),
};

// ==========================================================================
// CHAPITRE 9 : LA CORRUPTION ET LES INFRACTIONS ASSIMILÉES
// ==========================================================================
export const DROIT_PENAL_CH9: CurriculumChapter = {
  id: C9,
  subjectId: 'lmd_droit_penal_affaires',
  gradeLevel: 'lmd_entd_l2',
  order: 9,
  title: 'Chapitre 9 — La corruption et les infractions assimilées',
  summary:
    "Distinguer corruption active et passive, identifier l’avantage indu et la contrepartie, comprendre l’autonomie des comportements et la répression, et différencier trafic d’influence, concussion, conflit d’intérêts et corruption privée.",
  contentVersion: 2,
  source: 'ENTD L2 — Droit pénal des affaires, chapitre 9',
  points: [
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C9}_p1`,
      order: 1,
      title: 'La corruption active et passive',
      summary:
        "Définir corruption active et passive, identifier l’avantage indu, son destinataire et la contrepartie recherchée, et comprendre que la proposition ou la sollicitation sont punissables par elles-mêmes.",
      conceptExplanation:
        "L’ordonnance n° 2013-660 du 20 septembre 2013, modifiée, est le texte central de la lutte contre la corruption. Elle concerne les agents publics, mais aussi le secteur privé dans les cas qu’elle prévoit. Chaque infraction exige d’identifier les personnes visées et le but de leur comportement.\n\n" +
        "La corruption passive est le comportement de celui qui sollicite ou accepte l’avantage en relation avec sa fonction. La corruption active est le comportement de celui qui propose ou accorde l’avantage. Le mot « passif » ne signifie pas que la personne reste inactive : c’est souvent elle qui prend l’initiative de solliciter.\n\n" +
        "L’analyse identifie l’avantage indu, son destinataire, la fonction, l’acte ou l’abstention recherchés et l’intention. L’avantage peut profiter à une autre personne ou entité (un proche, une société) : l’enquête ne se limite pas au compte personnel de l’agent. Il faut aussi distinguer la décision attendue et le moyen utilisé pour l’obtenir : un paiement indu ne devient pas régulier parce que le demandeur estime remplir les conditions de l’autorisation.\n\n" +
        "Autonomie des comportements : lorsque le texte incrimine une proposition ou une sollicitation, il n’est pas nécessaire que la prestation recherchée ait été accomplie. Proposer, solliciter, accepter ou recevoir ne sont pas le même acte ; on peut être poursuivi pour avoir proposé un avantage indu même si le destinataire l’a refusé. La corruption d’agents publics nationaux est punie de cinq à dix ans d’emprisonnement et de 5 à 10 millions de francs CFA d’amende, sous réserve des dispositions particulières. Le texte traite aussi de la rémunération reçue pour un acte déjà accompli : un paiement postérieur n’échappe pas nécessairement à la répression.",
      keyRule:
        "Corruption passive : solliciter ou accepter ; corruption active : proposer ou accorder ; l’avantage peut aller à un tiers ; la proposition est punissable même refusée ; un dossier régulier ne justifie pas un avantage indu.",
      workedExample: {
        title: 'Un dossier régulier et un avantage proposé',
        statement:
          "Un entrepreneur propose 2 millions de francs CFA à un agent public pour que son dossier, régulier, soit traité immédiatement. L’agent refuse. Y a-t-il matière à poursuite ?",
        methodSteps: [
          "Comportement : l’entrepreneur propose un avantage à un agent public, en relation avec sa fonction.",
          "Avantage indu : rien ne justifie ce paiement, même si le dossier est régulier.",
          "Contrepartie recherchée : un traitement accéléré, acte lié à la fonction.",
          "Refus de l’agent : sans effet sur la proposition, punissable par elle-même.",
        ],
        conclusion:
          "La corruption active peut être examinée contre l’entrepreneur malgré le refus ; l’agent, qui a refusé, n’a commis aucune corruption passive.",
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Passive',
          stepTheme: 'Solliciter ou accepter',
          stepTitle: 'Définir la corruption passive',
          paragraphText:
            "La corruption passive est le fait de solliciter ou d’accepter un avantage en relation avec sa fonction.\n" +
            "• **« Passif »** ne veut pas dire inactif.\n" +
            "• **C’est souvent** l’agent qui prend l’initiative de demander.",
          exercise: qcm(
            `${C9}_p1_q1`,
            "Un agent demande lui-même une somme à un usager pour accélérer son dossier. De quelle forme de corruption s’agit-il pour l’agent ?",
            ["De corruption passive", "De corruption active", "De trafic d’influence", "De concussion obligatoirement"],
            0,
            "Solliciter un avantage en relation avec sa fonction est une corruption passive, même si l’agent a pris l’initiative.",
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'definition',
          stepBadge: 'Active',
          stepTheme: 'Proposer ou accorder',
          stepTitle: 'Définir la corruption active',
          paragraphText:
            "La corruption active est le fait de proposer ou d’accorder l’avantage indu.\n" +
            "• **Elle vise** celui qui offre ou paie.\n" +
            "• **Elle se combine** souvent avec une corruption passive de l’autre côté.",
          visualSchema: FIG.corruption,
          exercise: trou(
            `${C9}_p1_q2`,
            "Celui qui propose ou accorde un avantage indu à un agent public commet une corruption ___.",
            ['active', 'passive', 'privée', 'involontaire'],
            0,
            "Proposer ou accorder l’avantage relève de la corruption active ; solliciter ou accepter relève de la corruption passive.",
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'methode',
          stepBadge: 'Éléments',
          stepTheme: 'Avantage et contrepartie',
          stepTitle: 'Identifier les éléments à prouver',
          paragraphText:
            "L’analyse identifie :\n" +
            "• **L’avantage indu** et son destinataire (qui peut être un tiers).\n" +
            "• **La fonction** de l’agent.\n" +
            "• **L’acte ou l’abstention** recherchés.\n" +
            "• **L’intention**.",
          visualSchema: FIG.elementsCorruption,
          exercise: vraiFaux(
            `${C9}_p1_q3`,
            "Vrai ou faux : il n’y a pas de corruption si l’avantage a été versé à la société d’un proche de l’agent plutôt que sur le compte de l’agent lui-même.",
            false,
            "L’avantage peut profiter à une autre personne ou entité selon les hypothèses prévues : l’enquête ne se limite pas au compte de l’agent.",
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Dossier régulier',
          stepTitle: 'Distinguer la décision et le moyen',
          paragraphText:
            "Une décision licite ne justifie pas un moyen illicite.\n" +
            "• **Un paiement indu** reste indu même si le demandeur remplit les conditions.\n" +
            "• **Exemple** : payer pour accélérer un dossier régulier.",
          exercise: vraiFaux(
            `${C9}_p1_q4`,
            "Vrai ou faux : verser une somme à un agent pour obtenir une autorisation à laquelle on a réellement droit n’est pas de la corruption.",
            false,
            "Le caractère licite de la décision attendue ne rend pas régulier le paiement indu utilisé pour l’obtenir.",
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'propriete',
          stepBadge: 'Autonomie',
          stepTheme: 'Proposer suffit',
          stepTitle: 'Comprendre l’autonomie des comportements',
          paragraphText:
            "Proposer, solliciter, accepter et recevoir sont des actes distincts.\n" +
            "• **La proposition** est punissable même si elle est refusée, lorsque le texte la vise.\n" +
            "• **Pas besoin** que la prestation recherchée ait été accomplie.\n" +
            "• **Un paiement après coup** pour un acte déjà accompli peut aussi être réprimé.",
          exercise: qcm(
            `${C9}_p1_q5`,
            "Un fournisseur propose un cadeau de valeur à un responsable des achats publics pour remporter un marché, mais celui-ci refuse. Que peut-on dire ?",
            [
              "La proposition peut être poursuivie comme corruption active malgré le refus",
              "Aucune infraction, puisque le cadeau a été refusé",
              "Seul le responsable des achats peut être poursuivi",
              "Il faut attendre l’attribution du marché pour agir",
            ],
            0,
            "Lorsque le texte punit la proposition, l’infraction existe dès l’offre, indépendamment du refus ou de l’obtention du marché.",
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'propriete',
          stepBadge: 'Peines',
          stepTheme: 'Répression',
          stepTitle: 'Connaître la répression',
          paragraphText:
            "Pour la corruption d’agents publics nationaux :\n" +
            "• **Cinq à dix ans** d’emprisonnement.\n" +
            "• **5 à 10 millions** de francs CFA d’amende.\n" +
            "• **Sous réserve** des dispositions particulières.",
          exercise: qcm(
            `${C9}_p1_q6`,
            "Quelle affirmation sur la corruption d’un agent public est exacte ?",
            [
              "Elle est punie d’une peine d’emprisonnement de plusieurs années et d’une amende de plusieurs millions",
              "Elle n’est punie que d’une simple amende de principe",
              "Elle n’est punie que si l’agent a effectivement accompli l’acte demandé",
              "Elle n’est jamais punie si le paiement intervient après l’acte",
            ],
            0,
            "Les peines sont de cinq à dix ans et de 5 à 10 millions de francs CFA ; la proposition et le paiement postérieur peuvent aussi être réprimés.",
          ),
        },
        relierStep(
          7,
          'la corruption',
          "Chaque acte a sa qualification.\nAvant de continuer, vérifie que tu sais relier chaque comportement à sa qualification, de tête.",
          relier(
            `${C9}_p1_relier`,
            "Corruption : relie chaque comportement à sa qualification.",
            [
              ['Solliciter un avantage', 'Corruption passive'],
              ['Proposer un avantage', 'Corruption active'],
              ['Proposition refusée', 'Peut rester punissable'],
              ['Avantage versé à un proche', 'Peut constituer l’avantage indu'],
            ],
            "Chaque comportement est autonome ; l’avantage peut aller à un tiers, et la proposition suffit lorsque le texte la vise.",
          ),
        ),
      ],
    }),

    // ------------------------------------------------------------------------
    makePoint({
      id: `${C9}_p2`,
      order: 2,
      title: 'Trafic d’influence, concussion, conflit d’intérêts et preuve',
      summary:
        "Distinguer le trafic d’influence, la concussion, le conflit d’intérêts et la corruption privée, situer le rôle des autorités et réunir la preuve d’un pacte.",
      conceptExplanation:
        "Le trafic d’influence consiste à monnayer une influence réelle ou supposée pour obtenir une décision ou un avantage. La personne rémunérée ne promet pas de prendre elle-même la décision : elle promet d’influencer celui qui a le pouvoir. Il faut distinguer celui qui décide, celui qui prétend influencer et celui qui paie. La seule existence de relations professionnelles ne suffit pas.\n\n" +
        "La concussion concerne notamment la perception ou l’exigence de sommes dont l’agent sait qu’elles ne sont pas dues ou excèdent ce qui est dû. Une simple erreur de calcul ne suffit pas. L’abus de fonction, le détournement de ressources et la prise illégale d’intérêts ont aussi leurs éléments propres : ce ne sont pas des synonymes de corruption.\n\n" +
        "Le conflit d’intérêts est une situation d’interférence entre un intérêt privé et l’exercice normal d’une fonction. Il faut distinguer la situation, l’obligation de déclaration et l’infraction qui sanctionne un manquement ; dire qu’une personne « connaît le fournisseur » ne suffit pas. La corruption privée s’étudie à partir de ses propres dispositions : lien professionnel, avantage promis ou reçu, manquement aux obligations du bénéficiaire. Toute commission commerciale n’est pas illicite : sa réalité, sa transparence, sa finalité et son rapport avec les obligations de la personne sont déterminants.\n\n" +
        "Autorités et preuve : l’autorité administrative chargée de la prévention de la corruption intervient selon ses attributions ; seules les juridictions pénales prononcent les condamnations, et un signalement ou une enquête ne vaut pas culpabilité. La preuve peut résulter de messages, flux financiers, factures fictives, agendas, témoignages et concordances chronologiques ; le lien entre paiement et décision doit être démontré. Une prestation de conseil réelle ne se présume pas fictive ; inversement, un contrat de conseil ne justifie pas un avantage lorsque la prestation n’existe pas.",
      keyRule:
        "Trafic d’influence : payer pour une influence sur le décideur ; concussion : exiger sciemment des sommes non dues ; conflit d’intérêts : une situation, pas une infraction en soi ; la preuve doit relier le paiement à la décision.",
      workedExample: {
        title: 'Une société de conseil pour « débloquer » un dossier',
        statement:
          "Un intermédiaire propose à un entrepreneur de payer une société de conseil appartenant au frère d’un décideur pour « débloquer une autorisation ». Aucune prestation de conseil n’est décrite. Que faut-il examiner ?",
        methodSteps: [
          "Identifier la prestation réelle de la société de conseil : existe-t-elle ?",
          "Identifier l’avantage, son destinataire (la société du frère) et la contrepartie (l’autorisation).",
          "Selon les faits : corruption si le décideur est la cible du pacte, trafic d’influence si l’on paie une influence sur lui, ou fraude de l’intermédiaire.",
          "Le lien familial est une donnée d’enquête, pas une preuve suffisante.",
        ],
        conclusion:
          "La qualification dépend des faits établis : prestation fictive, destinataire réel de l’avantage et rôle de chacun.",
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Influence',
          stepTheme: 'Monnayer une influence',
          stepTitle: 'Définir le trafic d’influence',
          paragraphText:
            "Le trafic d’influence consiste à monnayer une influence réelle ou supposée.\n" +
            "• **La personne payée** promet d’influencer le décideur, pas de décider elle-même.\n" +
            "• **Trois rôles** : celui qui décide, celui qui prétend influencer, celui qui paie.",
          visualSchema: FIG.trafic,
          exercise: qcm(
            `${C9}_p2_q1`,
            "Une personne sans pouvoir de décision se fait payer en promettant d’intervenir auprès d’un ministre pour faire attribuer un marché. Quelle qualification examiner ?",
            ["Le trafic d’influence", "La corruption passive du ministre", "La concussion", "L’abus de biens sociaux"],
            0,
            "Elle monnaye une influence sur le décideur sans décider elle-même : c’est le schéma du trafic d’influence.",
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'definition',
          stepBadge: 'Concussion',
          stepTheme: 'Exiger l’indu',
          stepTitle: 'Définir la concussion',
          paragraphText:
            "La concussion est le fait, pour un agent, de percevoir ou d’exiger sciemment des sommes non dues ou excédant ce qui est dû.\n" +
            "• **Une erreur de calcul** ne suffit pas.\n" +
            "• **Abus de fonction**, détournement et prise illégale d’intérêts ont leurs propres éléments.",
          exercise: vraiFaux(
            `${C9}_p2_q2`,
            "Vrai ou faux : un agent qui, par une erreur de calcul involontaire, réclame un montant de taxe trop élevé commet une concussion.",
            false,
            "La concussion suppose que l’agent sache que les sommes ne sont pas dues ou excèdent ce qui est dû ; une erreur involontaire ne suffit pas.",
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'piege',
          stepBadge: 'Conflit',
          stepTheme: 'Situation ≠ infraction',
          stepTitle: 'Comprendre le conflit d’intérêts',
          paragraphText:
            "Le conflit d’intérêts est une situation d’interférence entre un intérêt privé et une fonction.\n" +
            "• **Distinguer** la situation, l’obligation de la déclarer et l’infraction qui sanctionne un manquement.\n" +
            "• **« Il connaît le fournisseur »** ne suffit pas à conclure.",
          exercise: trou(
            `${C9}_p2_q3`,
            "Le conflit d’intérêts est d’abord une ___ ; seul un manquement prévu par un texte en fait une infraction.",
            ['situation', 'condamnation', 'amende', 'plainte'],
            0,
            "La situation de conflit doit être distinguée de l’obligation de déclaration et de l’infraction qui sanctionne un manquement.",
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'piege',
          stepBadge: 'Privé',
          stepTheme: 'Commission licite ?',
          stepTitle: 'Apprécier une commission commerciale',
          paragraphText:
            "La corruption privée a ses propres dispositions.\n" +
            "• **Identifier** le lien professionnel, l’avantage et le manquement aux obligations du bénéficiaire.\n" +
            "• **Toute commission** n’est pas illicite : réalité, transparence, finalité et rapport avec les obligations comptent.",
          exercise: qcm(
            `${C9}_p2_q4`,
            "Un apporteur d’affaires perçoit une commission prévue par un contrat écrit, connue de tous et correspondant à un service réel. Que peut-on en dire ?",
            [
              "Elle n’est pas illicite en soi : sa réalité et sa transparence comptent",
              "Elle constitue forcément une corruption privée",
              "Elle constitue forcément un trafic d’influence",
              "Elle constitue forcément une concussion",
            ],
            0,
            "Une commission réelle, transparente et justifiée par un service n’est pas une corruption ; c’est la dissimulation et le manquement aux obligations qui posent problème.",
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'propriete',
          stepBadge: 'Autorités',
          stepTheme: 'Qui condamne ?',
          stepTitle: 'Distinguer les autorités',
          paragraphText:
            "Plusieurs autorités interviennent, avec des rôles différents.\n" +
            "• **L’autorité administrative** de prévention de la corruption agit selon ses attributions.\n" +
            "• **Les juridictions pénales** seules prononcent les condamnations.\n" +
            "• **Un signalement** ou une enquête ne vaut pas culpabilité.",
          exercise: vraiFaux(
            `${C9}_p2_q5`,
            "Vrai ou faux : l’ouverture d’une enquête pour corruption équivaut à une déclaration de culpabilité.",
            false,
            "Seules les juridictions pénales condamnent ; un signalement ou une enquête n’établit pas la culpabilité.",
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'methode',
          stepBadge: 'Preuve',
          stepTheme: 'Relier paiement et décision',
          stepTitle: 'Prouver un pacte de corruption',
          paragraphText:
            "La preuve peut venir de :\n" +
            "• **Messages**, flux financiers, factures fictives, agendas, témoignages.\n" +
            "• **Concordances** chronologiques entre paiement et décision.\n" +
            "• **Mais** une prestation de conseil réelle ne se présume pas fictive.",
          exercise: qcm(
            `${C9}_p2_q6`,
            "Quel élément renforce le plus la preuve d’un lien entre un paiement et une décision administrative ?",
            [
              "Un virement intervenu la veille de la décision, justifié par une facture de conseil sans aucune prestation réelle",
              "Le fait que le payeur et l’agent se connaissent",
              "Le fait que la décision soit favorable au payeur",
              "Le fait que l’agent ait un salaire modeste",
            ],
            0,
            "La concordance chronologique et une facture sans prestation réelle relient le paiement à la décision ; une simple relation ou une décision favorable ne suffisent pas.",
          ),
        },
        relierStep(
          7,
          'les infractions voisines',
          "Chaque infraction a son schéma.\nAvant de terminer, vérifie que tu sais relier chaque infraction à sa définition, de tête.",
          relier(
            `${C9}_p2_relier`,
            "Infractions voisines : relie chaque notion à sa définition.",
            [
              ['Trafic d’influence', 'Payer une influence sur le décideur'],
              ['Concussion', 'Exiger sciemment des sommes non dues'],
              ['Conflit d’intérêts', 'Situation d’interférence privée'],
              ['Commission transparente', 'Pas illicite en soi'],
            ],
            "Ces infractions ne sont pas des synonymes de corruption : chacune a ses éléments propres.",
          ),
        ),
      ],
    }),
  ],
};

// ==========================================================================
// CHAPITRE 10 : LE BLANCHIMENT DE CAPITAUX
// ==========================================================================
export const DROIT_PENAL_CH10: CurriculumChapter = {
  id: C10,
  subjectId: 'lmd_droit_penal_affaires',
  gradeLevel: 'lmd_entd_l2',
  order: 10,
  title: 'Chapitre 10 — Le blanchiment de capitaux',
  summary:
    "Définir le blanchiment et l’infraction d’origine, comprendre les phases de placement, empilement et intégration, prouver la connaissance, et connaître les obligations de vigilance, la déclaration de soupçon et les sanctions.",
  contentVersion: 2,
  source: 'ENTD L2 — Droit pénal des affaires, chapitre 10',
  points: [
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C10}_p1`,
      order: 1,
      title: 'La notion de blanchiment et ses mécanismes',
      summary:
        "Définir le blanchiment, comprendre le rôle de l’infraction d’origine, l’autoblanchiment, les phases explicatives et la preuve de la connaissance.",
      conceptExplanation:
        "Le blanchiment porte sur des biens provenant d’une activité criminelle et sur les actes que la loi incrimine à leur égard. Le dispositif repose notamment sur l’ordonnance n° 2023-875 du 23 novembre 2023 relative à la lutte contre le blanchiment de capitaux, le financement du terrorisme et le financement de la prolifération des armes de destruction massive (LBC FT FP), ratifiée en 2024.\n\n" +
        "Le texte vise notamment la conversion ou le transfert de biens destinés à dissimuler leur origine ou à aider un auteur à échapper aux conséquences juridiques ; la dissimulation ou le déguisement des caractéristiques des biens ; leur acquisition, détention ou utilisation, lorsque la personne sait ou aurait dû savoir qu’ils proviennent d’un crime ou d’un délit. L’infraction d’origine fournit le produit : par exemple les fonds d’une escroquerie ou d’une corruption. Le blanchiment du produit de sa propre infraction (autoblanchiment) peut être retenu, et une poursuite ou condamnation préalable pour l’infraction d’origine n’est pas exigée. Mais l’origine criminelle doit être établie par les faits.\n\n" +
        "Le blanchiment ne se prouve pas par le seul montant élevé d’un paiement ou son caractère international ; l’absence de justification économique crédible est un indice, pas une qualification complète.\n\n" +
        "Le modèle placement – empilement – intégration est explicatif : le placement introduit les ressources dans un circuit ; l’empilement multiplie les opérations pour brouiller les liens ; l’intégration leur donne une apparence économique régulière. Ces phases ne sont ni obligatoires ni des éléments légaux à établir toutes ensemble. La connaissance peut se déduire de circonstances factuelles objectives : informations reçues, liens avec l’infraction d’origine, factures sans substance, circuit artificiel, explications contradictoires. La responsabilité de chaque personne se prouve séparément : intervenir dans une opération bancaire ne rend pas automatiquement complice.",
      keyRule:
        "Blanchiment = convertir, transférer, dissimuler, acquérir, détenir ou utiliser des biens d’origine criminelle en le sachant (ou en devant le savoir) ; l’origine doit être prouvée, mais pas la condamnation préalable ; placement, empilement et intégration ne sont qu’un modèle.",
      workedExample: {
        title: 'Suivre des fonds issus d’une fraude',
        statement:
          "Des fonds tirés d’une escroquerie sont versés dans une entreprise de services, transférés à plusieurs structures au titre de prestations fictives, puis utilisés pour acheter un immeuble. Comment analyser ?",
        methodSteps: [
          "Infraction d’origine : l’escroquerie, qui doit être établie par les faits.",
          "Placement : versement des fonds dans l’entreprise de services.",
          "Empilement : transferts multiples justifiés par des prestations fictives.",
          "Intégration : achat de l’immeuble, qui donne une apparence régulière.",
          "Relier chaque opération au produit initial et établir ce que savait chaque intervenant.",
        ],
        conclusion:
          "Le blanchiment peut être retenu contre ceux dont la connaissance est établie ; le modèle en trois phases aide à comprendre, mais chaque acte et chaque personne s’analysent séparément.",
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Blanchiment',
          stepTheme: 'Les actes visés',
          stepTitle: 'Définir le blanchiment',
          paragraphText:
            "Le blanchiment vise plusieurs actes sur des biens d’origine criminelle :\n" +
            "• **Conversion ou transfert** pour dissimuler l’origine ou aider l’auteur.\n" +
            "• **Dissimulation** ou déguisement des caractéristiques des biens.\n" +
            "• **Acquisition, détention ou utilisation**, en sachant ou en devant savoir leur origine.",
          exercise: qcm(
            `${C10}_p1_q1`,
            "Lequel de ces actes peut constituer un blanchiment ?",
            [
              "Acheter un bien avec des fonds dont on sait qu’ils proviennent d’une escroquerie",
              "Recevoir un salaire régulier pour un travail effectué",
              "Emprunter à une banque pour investir",
              "Payer ses impôts en retard",
            ],
            0,
            "L’acquisition d’un bien avec des fonds dont on connaît l’origine délictueuse fait partie des actes de blanchiment.",
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'propriete',
          stepBadge: 'Origine',
          stepTheme: 'Infraction d’origine',
          stepTitle: 'Comprendre l’infraction d’origine',
          paragraphText:
            "L’infraction d’origine fournit le produit blanchi.\n" +
            "• **Exemples** : escroquerie, corruption.\n" +
            "• **Autoblanchiment** : on peut blanchir le produit de sa propre infraction.\n" +
            "• **Pas de condamnation préalable** exigée, mais l’origine doit être établie par les faits.",
          visualSchema: FIG.origine,
          exercise: vraiFaux(
            `${C10}_p1_q2`,
            "Vrai ou faux : on ne peut poursuivre pour blanchiment que si l’auteur de l’infraction d’origine a déjà été condamné.",
            false,
            "Le texte n’exige pas de poursuite ni de condamnation préalable ; l’origine criminelle des biens doit néanmoins être prouvée.",
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Gros montant ≠ blanchiment',
          stepTitle: 'Ne pas déduire le blanchiment des apparences',
          paragraphText:
            "Certains signaux ne suffisent pas :\n" +
            "• **Un montant élevé**.\n" +
            "• **Un caractère international**.\n" +
            "• **L’absence de justification économique** : indice, pas qualification.\n" +
            "• **Il faut** rattacher les biens à une origine illicite et prouver les actes et la connaissance.",
          exercise: vraiFaux(
            `${C10}_p1_q3`,
            "Vrai ou faux : un virement international très important constitue à lui seul la preuve d’un blanchiment.",
            false,
            "Le montant et le caractère international sont au mieux des indices ; il faut établir l’origine illicite des fonds et la connaissance.",
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'definition',
          stepBadge: 'Phases',
          stepTheme: 'Un modèle explicatif',
          stepTitle: 'Connaître les trois phases',
          paragraphText:
            "Le modèle classique en trois phases :\n" +
            "• **Placement** : introduire les fonds dans un circuit.\n" +
            "• **Empilement** : multiplier les opérations pour brouiller les liens.\n" +
            "• **Intégration** : donner une apparence économique régulière.\n" +
            "• **Ce modèle** n’est pas un élément légal à prouver en entier.",
          visualSchema: FIG.phases,
          exercise: qcm(
            `${C10}_p1_q4`,
            "Des fonds illicites passent successivement par cinq sociétés au moyen de factures croisées, afin de rendre leur origine impossible à suivre. Quelle phase est illustrée ?",
            ["L’empilement", "Le placement", "L’intégration", "La déclaration de soupçon"],
            0,
            "Multiplier les opérations pour brouiller les liens avec l’origine correspond à l’empilement.",
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'methode',
          stepBadge: 'Connaissance',
          stepTheme: 'Circonstances objectives',
          stepTitle: 'Prouver la connaissance',
          paragraphText:
            "La connaissance peut se déduire de circonstances objectives :\n" +
            "• **Informations** reçues sur l’origine des fonds.\n" +
            "• **Factures** sans substance, circuit artificiel.\n" +
            "• **Explications** contradictoires.\n" +
            "• **Chaque personne** se juge séparément.",
          exercise: trou(
            `${C10}_p1_q5`,
            "La connaissance de l’origine illicite peut se déduire de circonstances factuelles ___.",
            ['objectives', 'imaginaires', 'futures', 'secrètes'],
            0,
            "Le texte permet de déduire la connaissance de circonstances objectives, qu’il faut exposer précisément.",
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Intervenir ≠ participer',
          stepTitle: 'Ne pas présumer la complicité',
          paragraphText:
            "Intervenir dans une opération ne suffit pas.\n" +
            "• **Un employé de banque** qui exécute un virement n’est pas automatiquement complice.\n" +
            "• **Il faut** établir ses actes et ce qu’il savait ou aurait dû savoir.",
          exercise: qcm(
            `${C10}_p1_q6`,
            "Un guichetier exécute un virement ordinaire demandé par un client, sans aucun élément suspect. Ce virement transporte en réalité des fonds illicites. Le guichetier est-il complice de blanchiment ?",
            [
              "Pas automatiquement : sa connaissance et ses actes doivent être établis",
              "Oui, toujours, car il a exécuté l’opération",
              "Oui, car tout employé de banque est responsable des fonds",
              "Oui, s’il travaille dans la banque depuis longtemps",
            ],
            0,
            "Intervenir dans une opération bancaire ne rend pas automatiquement complice : la responsabilité de chacun se prouve séparément.",
          ),
        },
        relierStep(
          7,
          'le blanchiment',
          "Chaque phase et chaque notion ont leur sens.\nAvant de continuer, vérifie que tu sais relier chaque notion à sa définition, de tête.",
          relier(
            `${C10}_p1_relier`,
            "Blanchiment : relie chaque notion à sa définition.",
            [
              ['Placement', 'Introduire les fonds dans un circuit'],
              ['Empilement', 'Multiplier les opérations pour brouiller'],
              ['Intégration', 'Donner une apparence régulière'],
              ['Infraction d’origine', 'Fournit le produit blanchi'],
            ],
            "Le modèle en trois phases aide à comprendre ; l’origine des fonds et la connaissance restent à prouver.",
          ),
        ),
      ],
    }),

    // ------------------------------------------------------------------------
    makePoint({
      id: `${C10}_p2`,
      order: 2,
      title: 'Prévention, déclaration de soupçon et sanctions',
      summary:
        "Connaître les obligations des assujettis (identification du client et du bénéficiaire effectif, vigilance adaptée), la déclaration d’opération suspecte et sa confidentialité, les sanctions et la différence avec le financement du terrorisme.",
      conceptExplanation:
        "Les obligations de prévention s’appliquent aux professionnels et activités désignés par les textes, appelés assujettis. Ils doivent identifier le client, le bénéficiaire effectif, l’objet de la relation et les opérations inhabituelles. Le bénéficiaire effectif est la personne physique qui possède ou contrôle en dernier ressort le client ; il peut être différent de la personne qui signe ou représente officiellement la société.\n\n" +
        "La vigilance est adaptée au risque présenté par le client ou l’opération ; elle ne se limite pas à collecter une pièce d’identité à l’ouverture du dossier : il faut comprendre la relation, actualiser les informations et examiner les anomalies significatives.\n\n" +
        "La déclaration d’opération suspecte est adressée à la cellule nationale de renseignement financier. Elle ne suppose pas que le professionnel ait démontré une culpabilité : c’est un mécanisme de renseignement, distinct du jugement. Elle est confidentielle : on ne peut pas en informer librement le client ou des tiers. Demander des explications sur une opération et révéler une déclaration sont deux actes différents. Le professionnel qui déclare de bonne foi bénéficie des protections prévues, s’il en respecte les exigences.\n\n" +
        "Sanctions : pour les personnes physiques, trois à sept ans d’emprisonnement et une amende égale au triple de la valeur des biens ou fonds concernés ; des aggravations sont prévues et le sursis est exclu pour le blanchiment. Les personnes morales, les peines complémentaires et la confiscation ont des dispositions propres. Le financement du terrorisme se distingue par la destination des ressources, qui peuvent avoir une origine licite : toutes les infractions du dispositif ne sont donc pas une dissimulation de fonds criminels.",
      keyRule:
        "Les assujettis identifient le client et le bénéficiaire effectif et adaptent leur vigilance au risque ; la déclaration de soupçon n’exige pas de preuve de culpabilité et reste confidentielle ; le blanchiment est puni de trois à sept ans et d’une amende égale au triple des fonds, sans sursis.",
      workedExample: {
        title: 'Calculer l’amende de blanchiment',
        statement:
          "Une personne est condamnée pour avoir blanchi 25 millions de francs CFA. Quelle amende encourt-elle selon la règle générale applicable aux personnes physiques ?",
        methodSteps: [
          "Règle : amende égale au triple de la valeur des biens ou fonds concernés.",
          "Calcul : 3 × 25 000 000 = 75 000 000 de francs CFA.",
          "S’y ajoutent trois à sept ans d’emprisonnement, sans sursis, et la confiscation selon ses règles propres.",
        ],
        conclusion:
          "L’amende encourue est de 75 millions de francs CFA : la sanction est proportionnelle aux fonds blanchis.",
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Assujettis',
          stepTheme: 'Qui doit être vigilant',
          stepTitle: 'Identifier les assujettis et leurs obligations',
          paragraphText:
            "Les assujettis sont les professionnels désignés par les textes.\n" +
            "• **Identifier** le client et le bénéficiaire effectif.\n" +
            "• **Comprendre** l’objet de la relation.\n" +
            "• **Repérer** les opérations inhabituelles.",
          exercise: trou(
            `${C10}_p2_q1`,
            "Les professionnels soumis aux obligations de prévention du blanchiment sont appelés les ___.",
            ['assujettis', 'débiteurs', 'mandataires', 'actionnaires'],
            0,
            "Les assujettis sont les professionnels et activités désignés par les textes, soumis aux obligations de vigilance.",
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'definition',
          stepBadge: 'Bénéficiaire',
          stepTheme: 'Qui contrôle vraiment',
          stepTitle: 'Identifier le bénéficiaire effectif',
          paragraphText:
            "Le bénéficiaire effectif est la personne physique qui possède ou contrôle en dernier ressort le client.\n" +
            "• **Il peut être différent** du signataire ou du représentant officiel.\n" +
            "• **Exemple** : une société représentée par un gérant, mais contrôlée par une autre personne.",
          exercise: qcm(
            `${C10}_p2_q2`,
            "Une société cliente est dirigée officiellement par une gérante salariée, mais une autre personne détient en réalité tout son capital et prend les décisions. Qui est le bénéficiaire effectif ?",
            [
              "La personne qui détient le capital et contrôle réellement la société",
              "La gérante, puisqu’elle signe les documents",
              "Le comptable de la société",
              "La banque qui tient le compte",
            ],
            0,
            "Le bénéficiaire effectif est la personne physique qui possède ou contrôle en dernier ressort, pas forcément le signataire.",
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'piege',
          stepBadge: 'Vigilance',
          stepTheme: 'Plus qu’une pièce d’identité',
          stepTitle: 'Adapter la vigilance au risque',
          paragraphText:
            "La vigilance est proportionnée au risque.\n" +
            "• **Elle ne se limite pas** à une pièce d’identité à l’ouverture du dossier.\n" +
            "• **Il faut** comprendre la relation, actualiser les informations, examiner les anomalies.",
          exercise: vraiFaux(
            `${C10}_p2_q3`,
            "Vrai ou faux : une banque a rempli toutes ses obligations de vigilance dès qu’elle a copié la pièce d’identité du client à l’ouverture du compte.",
            false,
            "La vigilance continue : comprendre la relation, actualiser les informations et examiner les opérations inhabituelles.",
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'propriete',
          stepBadge: 'Déclaration',
          stepTheme: 'Soupçon, pas preuve',
          stepTitle: 'Comprendre la déclaration de soupçon',
          paragraphText:
            "La déclaration d’opération suspecte est adressée à la cellule nationale de renseignement financier.\n" +
            "• **Elle ne suppose pas** que le professionnel ait prouvé une culpabilité.\n" +
            "• **C’est un mécanisme** de renseignement, distinct du jugement.\n" +
            "• **Elle est confidentielle** : ne pas en informer le client.",
          visualSchema: FIG.soupcon,
          exercise: qcm(
            `${C10}_p2_q4`,
            "Un professionnel assujetti a fait une déclaration de soupçon sur un client. Le client lui demande s’il a fait l’objet d’une déclaration. Que doit faire le professionnel ?",
            [
              "Ne pas révéler la déclaration, qui est confidentielle",
              "Informer le client pour qu’il puisse se défendre",
              "Annuler la déclaration",
              "Publier l’information sur son site",
            ],
            0,
            "La déclaration est confidentielle : on ne l’annonce ni au client ni aux tiers ; demander des explications sur une opération est un autre acte.",
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'methode',
          stepBadge: 'Sanctions',
          stepTheme: 'Le triple des fonds',
          stepTitle: 'Connaître les sanctions',
          paragraphText:
            "Pour les personnes physiques :\n" +
            "• **Trois à sept ans** d’emprisonnement.\n" +
            "• **Amende** égale au triple de la valeur des biens ou fonds concernés.\n" +
            "• **Sursis exclu** pour le blanchiment ; aggravations, confiscation et régime des personnes morales ont leurs règles.",
          visualSchema: FIG.amendeBlanchiment,
          exercise: qcm(
            `${C10}_p2_q5`,
            "Une personne a blanchi 12 millions de francs CFA. Quelle amende encourt-elle selon la règle générale ?",
            ['36 millions de francs CFA', '12 millions de francs CFA', '24 millions de francs CFA', '4 millions de francs CFA'],
            0,
            "L’amende est égale au triple de la valeur des fonds : 3 × 12 millions = 36 millions de francs CFA.",
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Terrorisme',
          stepTitle: 'Distinguer blanchiment et financement du terrorisme',
          paragraphText:
            "Le financement du terrorisme se distingue par la destination des fonds.\n" +
            "• **Les ressources** peuvent avoir une origine parfaitement licite.\n" +
            "• **Le blanchiment**, lui, porte sur des biens d’origine criminelle.\n" +
            "• **La qualification** dépend de l’acte, de la destination et de la connaissance.",
          exercise: vraiFaux(
            `${C10}_p2_q6`,
            "Vrai ou faux : le financement du terrorisme suppose toujours que les fonds utilisés proviennent d’une infraction.",
            false,
            "Le financement du terrorisme se définit par la destination des fonds, qui peuvent avoir une origine licite.",
          ),
        },
        relierStep(
          7,
          'la prévention du blanchiment',
          "Chaque obligation a son contenu.\nAvant de terminer, vérifie que tu sais relier chaque notion à sa règle, de tête.",
          relier(
            `${C10}_p2_relier`,
            "Prévention : relie chaque notion à sa règle.",
            [
              ['Bénéficiaire effectif', 'Personne qui contrôle en dernier ressort'],
              ['Déclaration de soupçon', 'Confidentielle, sans preuve de culpabilité'],
              ['Amende de blanchiment', 'Triple de la valeur des fonds'],
              ['Financement du terrorisme', 'Défini par la destination des fonds'],
            ],
            "La prévention repose sur la connaissance du client et le renseignement financier ; la répression est lourde et proportionnelle aux fonds.",
          ),
        ),
      ],
    }),
  ],
};

// ==========================================================================
// CHAPITRE 11 : LA CYBERCRIMINALITÉ DANS LES AFFAIRES
// ==========================================================================
export const DROIT_PENAL_CH11: CurriculumChapter = {
  id: C11,
  subjectId: 'lmd_droit_penal_affaires',
  gradeLevel: 'lmd_entd_l2',
  order: 11,
  title: 'Chapitre 11 — La cybercriminalité dans les affaires',
  summary:
    "Distinguer les atteintes aux systèmes et aux données et les infractions commises au moyen du numérique, apprécier l’accès frauduleux au regard des habilitations, qualifier une fraude numérique et fiabiliser la preuve électronique.",
  contentVersion: 2,
  source: 'ENTD L2 — Droit pénal des affaires, chapitre 11',
  points: [
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C11}_p1`,
      order: 1,
      title: 'Les atteintes aux systèmes et aux données',
      summary:
        "Connaître le cadre légal, distinguer atteintes aux systèmes et infractions utilisant le numérique, apprécier l’accès frauduleux et les atteintes aux données.",
      conceptExplanation:
        "La loi n° 2013-451 du 19 juin 2013 relative à la lutte contre la cybercriminalité est le texte central ; elle a été modifiée en 2023 sur plusieurs articles et doit être lue avec ces modifications.\n\n" +
        "On distingue les atteintes qui visent un système ou des données (intrusion, modification, suppression) et les infractions qui utilisent le numérique comme moyen (une escroquerie menée par courrier électronique). Un dossier peut réunir plusieurs actes successifs : accès, extraction, modification d’une donnée, obtention d’un paiement.\n\n" +
        "L’accès et le maintien frauduleux s’examinent au regard des autorisations réelles. Un mot de passe valide ne prouve pas que toute opération est autorisée ; à l’inverse, la violation d’une simple consigne interne ne doit pas être assimilée sans analyse à une intrusion : il faut caractériser l’acte et le champ de l’habilitation.\n\n" +
        "Les atteintes aux données peuvent être des modifications, suppressions ou autres opérations visées par la loi ; leur objet et leur effet doivent être établis. Trois notions techniques aident à comprendre : supprimer un fichier affecte la disponibilité ; l’altérer affecte l’intégrité ; le communiquer à un tiers affecte la confidentialité. Elles orientent l’analyse sans remplacer les qualifications légales. Exemple : un salarié habilité à consulter un répertoire modifie les coordonnées bancaires d’un fournisseur pour détourner un paiement ; l’accès initial et la modification ont des objets distincts : il faut étudier son pouvoir de modifier, la trace du changement et le circuit du paiement.",
      keyRule:
        "Distinguer atteinte au système ou aux données et infraction commise au moyen du numérique ; l’accès s’apprécie selon l’habilitation réelle (un mot de passe valide n’autorise pas tout) ; disponibilité, intégrité, confidentialité orientent sans remplacer la qualification.",
      workedExample: {
        title: 'Un salarié habilité qui modifie un RIB',
        statement:
          "Un salarié autorisé à consulter le fichier des fournisseurs modifie les coordonnées bancaires de l’un d’eux pour que le prochain paiement arrive sur son propre compte. Il invoque son mot de passe professionnel.",
        methodSteps: [
          "Accès : il était autorisé à consulter, pas forcément à modifier ; vérifier le champ de son habilitation.",
          "Atteinte aux données : la modification altère l’intégrité du fichier ; vérifier la trace du changement.",
          "Infraction utilisant le numérique : le détournement du paiement s’analyse à part (atteinte patrimoniale).",
          "Le mot de passe valide ne prouve pas que la modification était autorisée.",
        ],
        conclusion:
          "On distingue l’atteinte aux données et l’infraction patrimoniale ; l’argument du mot de passe ne couvre pas un acte hors de l’habilitation.",
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Distinguer',
          stepTheme: 'Cible ou moyen',
          stepTitle: 'Distinguer les deux familles d’infractions',
          paragraphText:
            "Deux familles d’infractions numériques :\n" +
            "• **Le numérique comme cible** : intrusion, modification ou suppression de données.\n" +
            "• **Le numérique comme moyen** : escroquerie par courrier électronique.\n" +
            "• **Un même dossier** peut cumuler accès, extraction, modification et paiement.",
          exercise: qcm(
            `${C11}_p1_q1`,
            "Un fraudeur envoie de faux courriels pour convaincre une entreprise de lui verser de l’argent, sans pénétrer aucun système. Dans quelle famille se situe ce comportement ?",
            [
              "Une infraction utilisant le numérique comme moyen",
              "Une atteinte au système informatique",
              "Une atteinte à l’intégrité des données",
              "Aucune infraction",
            ],
            0,
            "Le numérique sert d’outil pour tromper et obtenir une remise : c’est une infraction commise au moyen du numérique.",
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'piege',
          stepBadge: 'Accès',
          stepTheme: 'Mot de passe ≠ autorisation',
          stepTitle: 'Apprécier un accès au regard de l’habilitation',
          paragraphText:
            "L’accès s’apprécie au regard des autorisations réelles.\n" +
            "• **Un mot de passe valide** ne prouve pas que toute opération est autorisée.\n" +
            "• **Une consigne interne** violée n’est pas forcément une intrusion.\n" +
            "• **Il faut** caractériser l’acte et le champ de l’habilitation.",
          exercise: vraiFaux(
            `${C11}_p1_q2`,
            "Vrai ou faux : un salarié qui dispose d’un mot de passe valide est autorisé à effectuer toutes les opérations possibles dans le système.",
            false,
            "Le mot de passe ouvre un accès, mais l’habilitation peut être limitée (consulter sans modifier) ; il faut vérifier son champ réel.",
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'definition',
          stepBadge: 'Données',
          stepTheme: 'Trois propriétés',
          stepTitle: 'Comprendre les atteintes aux données',
          paragraphText:
            "Trois notions techniques orientent l’analyse :\n" +
            "• **Disponibilité** : atteinte par la suppression d’un fichier.\n" +
            "• **Intégrité** : atteinte par l’altération d’une donnée.\n" +
            "• **Confidentialité** : atteinte par la communication à un tiers.",
          visualSchema: FIG.dic,
          exercise: trou(
            `${C11}_p1_q3`,
            "Modifier frauduleusement un montant dans une base de données porte atteinte à l’___ de cette donnée.",
            ['intégrité', 'disponibilité', 'confidentialité', 'esthétique'],
            0,
            "Altérer une donnée porte atteinte à son intégrité ; la supprimer, à sa disponibilité ; la divulguer, à sa confidentialité.",
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'exemple',
          stepBadge: 'Exemple',
          stepTheme: 'Classer les atteintes',
          stepTitle: 'Classer une atteinte aux données',
          paragraphText:
            "Exemples d’atteintes :\n" +
            "• **Effacer** la base clients d’un concurrent : disponibilité.\n" +
            "• **Changer** un RIB fournisseur : intégrité.\n" +
            "• **Vendre** le fichier clients à un tiers : confidentialité.\n" +
            "• **Ces notions** n’ont pas valeur de qualification légale à elles seules.",
          exercise: qcm(
            `${C11}_p1_q4`,
            "Un employé copie le fichier des clients de son entreprise et le transmet à un concurrent. Quelle propriété des données est principalement atteinte ?",
            ["La confidentialité", "La disponibilité", "L’intégrité", "Aucune"],
            0,
            "La communication des données à un tiers non autorisé porte atteinte à leur confidentialité ; le fichier n’est ni supprimé ni modifié.",
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'propriete',
          stepBadge: 'Cadre',
          stepTheme: 'Lire la version à jour',
          stepTitle: 'Lire la loi dans sa version modifiée',
          paragraphText:
            "La loi de 2013 sur la cybercriminalité a été modifiée en 2023.\n" +
            "• **Plusieurs articles** ont changé.\n" +
            "• **Il faut** la lire avec ces modifications.\n" +
            "• **Toujours** vérifier la version applicable à la date des faits.",
          exercise: vraiFaux(
            `${C11}_p1_q5`,
            "Vrai ou faux : pour analyser des faits récents de cybercriminalité, on peut se contenter de la version d’origine de la loi, sans tenir compte des modifications ultérieures.",
            false,
            "La loi a été modifiée : il faut appliquer la version en vigueur à la date des faits.",
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Découper les actes',
          stepTitle: 'Découper un dossier en actes successifs',
          paragraphText:
            "Un dossier numérique se découpe en actes :\n" +
            "• **Accès** au système.\n" +
            "• **Extraction** ou **modification** de données.\n" +
            "• **Obtention** d’un paiement.\n" +
            "• **Chaque acte** est qualifié séparément, puis les qualifications sont articulées.",
          visualSchema: FIG.actes,
          exercise: qcm(
            `${C11}_p1_q6`,
            "Un pirate s’introduit dans un système, modifie une facture et obtient un paiement. Comment procéder ?",
            [
              "Analyser séparément l’accès, la modification et l’obtention du paiement, puis articuler les qualifications",
              "Retenir uniquement le terme « cyberfraude »",
              "Retenir uniquement l’accès frauduleux",
              "Attendre que le pirate rembourse",
            ],
            0,
            "Chaque acte a son objet : atteinte au système, atteinte aux données, infraction patrimoniale ; on les qualifie puis on les articule.",
          ),
        },
        relierStep(
          7,
          'les atteintes numériques',
          "Chaque atteinte a sa cible.\nAvant de continuer, vérifie que tu sais relier chaque acte à la propriété atteinte, de tête.",
          relier(
            `${C11}_p1_relier`,
            "Atteintes : relie chaque acte à ce qu’il affecte.",
            [
              ['Supprimer un fichier', 'Disponibilité'],
              ['Altérer une donnée', 'Intégrité'],
              ['Communiquer à un tiers', 'Confidentialité'],
              ['Mot de passe valide', 'N’autorise pas tout'],
            ],
            "Les notions techniques orientent l’analyse ; l’habilitation réelle et le texte légal tranchent.",
          ),
        ),
      ],
    }),

    // ------------------------------------------------------------------------
    makePoint({
      id: `${C11}_p2`,
      order: 2,
      title: 'Fraude numérique, données personnelles et preuve électronique',
      summary:
        "Qualifier une fraude au faux ordre de virement, situer le droit des données personnelles, et fiabiliser la preuve électronique sans présumer l’auteur.",
      conceptExplanation:
        "L’usurpation d’une messagerie ou l’envoi d’une fausse instruction peut viser une remise de fonds. La qualification patrimoniale (escroquerie notamment) dépend de ses éléments propres ; les infractions numériques s’examinent séparément. Le mot « cyberfraude » décrit un phénomène, mais ne constitue pas à lui seul une qualification juridique.\n\n" +
        "La réutilisation ou la divulgation de données peut aussi relever du droit des données personnelles. Le consentement à un traitement déterminé n’est pas une autorisation générale. Il faut identifier la loi applicable, la qualité de chaque acteur, la finalité et les obligations concernées, sans confondre toute irrégularité de traitement avec une infraction pénale.\n\n" +
        "Preuve électronique : journaux de connexion, messages, métadonnées, historiques d’accès et traces bancaires sont complémentaires. Une capture d’écran peut être utile, mais ne suffit pas toujours à savoir quand le message a été envoyé, s’il a été modifié ou qui l’a rédigé. Pour fiabiliser les preuves, on conserve les originaux et on note comment les données ont été copiées, extraites et manipulées. Une adresse IP ou un identifiant sont des indices techniques ; l’attribution à une personne exige de les relier aux accès, aux équipements et aux autres faits. La collecte respecte les règles de procédure et les droits des personnes.\n\n" +
        "Exemple : un agent reçoit un message semblant venir du directeur financier et modifie les coordonnées d’un fournisseur ; le paiement est détourné ; la messagerie d’un salarié a été compromise. Il faut distinguer la compromission, le message trompeur, la modification et le paiement ; la responsabilité du titulaire du compte ne se présume pas de sa seule adresse, et l’agent exécutant n’est pas automatiquement complice.",
      keyRule:
        "« Cyberfraude » n’est pas une qualification : on qualifie séparément l’atteinte numérique et l’atteinte patrimoniale ; une capture d’écran ou une adresse IP sont des indices ; l’auteur ne se présume pas du titulaire du compte.",
      workedExample: {
        title: 'Un faux ordre de virement',
        statement:
          "Un comptable reçoit un courriel qui semble venir du directeur financier et lui demande de changer le RIB d’un fournisseur. Il exécute ; le paiement est détourné. L’enquête montre que la messagerie d’un salarié a été piratée, sans savoir encore qui l’utilisait.",
        methodSteps: [
          "Découper : compromission de la messagerie, message trompeur, modification du RIB, paiement.",
          "Le titulaire de la messagerie piratée n’est pas présumé auteur.",
          "Le comptable trompé n’est pas automatiquement complice : sa connaissance est à établir.",
          "Rechercher les traces d’authentification, les échanges et le circuit des fonds.",
        ],
        conclusion:
          "Les infractions numériques (accès, données) et patrimoniales (escroquerie) s’examinent séparément ; l’auteur reste à identifier par des preuves recoupées.",
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Un mot, pas une qualification',
          stepTitle: 'Qualifier une fraude numérique',
          paragraphText:
            "La « cyberfraude » décrit un phénomène.\n" +
            "• **Ce n’est pas** une qualification juridique suffisante.\n" +
            "• **La qualification patrimoniale** (escroquerie…) dépend de ses éléments propres.\n" +
            "• **Les infractions numériques** s’examinent séparément.",
          exercise: vraiFaux(
            `${C11}_p2_q1`,
            "Vrai ou faux : dans un jugement, il suffit d’écrire que les faits constituent une « cyberfraude » pour qualifier juridiquement l’infraction.",
            false,
            "« Cyberfraude » décrit un phénomène ; il faut retenir des qualifications légales précises, patrimoniales et numériques.",
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'propriete',
          stepBadge: 'Données personnelles',
          stepTheme: 'Consentement limité',
          stepTitle: 'Situer le droit des données personnelles',
          paragraphText:
            "La réutilisation ou divulgation de données peut relever du droit des données personnelles.\n" +
            "• **Le consentement** à un traitement précis n’est pas une autorisation générale.\n" +
            "• **Identifier** la loi, la qualité des acteurs, la finalité et les obligations.\n" +
            "• **Toute irrégularité** n’est pas une infraction pénale.",
          exercise: qcm(
            `${C11}_p2_q2`,
            "Un client a accepté que son numéro serve à le prévenir de ses livraisons. L’entreprise le vend ensuite à des agences publicitaires. Que dire ?",
            [
              "Le consentement donné pour les livraisons ne couvre pas cette autre finalité",
              "Le client a consenti, donc tout usage est permis",
              "Il n’y a aucune question juridique",
              "Seule la publicité est en cause, pas les données",
            ],
            0,
            "Le consentement vaut pour un traitement déterminé ; une nouvelle finalité doit être examinée au regard du droit des données personnelles.",
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'piege',
          stepBadge: 'Capture',
          stepTheme: 'Indice fragile',
          stepTitle: 'Apprécier une capture d’écran',
          paragraphText:
            "Une capture d’écran peut être utile, mais elle a des limites.\n" +
            "• **Elle ne dit pas toujours** quand le message a été envoyé.\n" +
            "• **Ni** s’il a été modifié.\n" +
            "• **Ni** qui l’a réellement rédigé.",
          exercise: vraiFaux(
            `${C11}_p2_q3`,
            "Vrai ou faux : une capture d’écran d’un message suffit toujours à prouver la date d’envoi et l’identité de son auteur.",
            false,
            "Une capture ne permet pas toujours de savoir quand le message a été envoyé, s’il a été modifié ou qui l’a rédigé : elle doit être recoupée.",
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'methode',
          stepBadge: 'Preuve',
          stepTheme: 'Fiabiliser',
          stepTitle: 'Fiabiliser la preuve électronique',
          paragraphText:
            "Pour une preuve fiable :\n" +
            "• **Réunir** journaux de connexion, messages, métadonnées, historiques d’accès, traces bancaires.\n" +
            "• **Conserver** les originaux.\n" +
            "• **Noter** comment les données ont été copiées, extraites et manipulées.\n" +
            "• **Respecter** les règles de procédure et les droits des personnes.",
          exercise: trou(
            `${C11}_p2_q4`,
            "Pour fiabiliser une preuve numérique, il faut conserver les ___ et noter comment les données ont été copiées.",
            ['originaux', 'résumés', 'brouillons', 'commentaires'],
            0,
            "La conservation des originaux et la traçabilité des manipulations permettent de discuter la fiabilité de la preuve.",
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'piege',
          stepBadge: 'Attribution',
          stepTheme: 'IP ≠ auteur',
          stepTitle: 'Attribuer un acte à une personne',
          paragraphText:
            "Une adresse IP ou un identifiant sont des indices techniques.\n" +
            "• **L’attribution** exige de les relier aux accès, aux équipements et aux autres faits.\n" +
            "• **Le titulaire** d’un compte piraté n’est pas présumé auteur.",
          exercise: qcm(
            `${C11}_p2_q5`,
            "Une fraude a été commise depuis le compte de messagerie d’une salariée, dont l’enquête révèle qu’il a été piraté. Que conclure à son sujet ?",
            [
              "Sa responsabilité ne peut pas être présumée de sa seule adresse : il faut d’autres preuves",
              "Elle est forcément l’auteure de la fraude",
              "Elle est forcément complice",
              "Elle doit rembourser le préjudice",
            ],
            0,
            "Un compte compromis peut être utilisé par un tiers : l’attribution exige de recouper accès, équipements et autres faits.",
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'exemple',
          stepBadge: 'Exemple',
          stepTheme: 'Faux ordre de virement',
          stepTitle: 'Analyser un faux ordre de virement',
          paragraphText:
            "Dans une fraude au faux ordre de virement :\n" +
            "• **Distinguer** la compromission, le message trompeur, la modification et le paiement.\n" +
            "• **L’agent trompé** qui exécute n’est pas automatiquement complice.\n" +
            "• **Les traces** d’authentification et le circuit des fonds orientent l’enquête.",
          visualSchema: FIG.faussOrdre,
          exercise: vraiFaux(
            `${C11}_p2_q6`,
            "Vrai ou faux : le comptable qui exécute de bonne foi un faux ordre de virement, croyant qu’il vient de sa direction, est automatiquement complice de la fraude.",
            false,
            "La complicité suppose la connaissance ; un agent trompé de bonne foi est une victime du procédé, sa connaissance devant être établie.",
          ),
        },
        relierStep(
          7,
          'la preuve électronique',
          "Chaque trace a sa valeur.\nAvant de terminer, vérifie que tu sais relier chaque élément à sa portée, de tête.",
          relier(
            `${C11}_p2_relier`,
            "Preuve numérique : relie chaque élément à sa portée.",
            [
              ['Capture d’écran', 'Utile, mais à recouper'],
              ['Adresse IP', 'Indice technique, pas un auteur'],
              ['« Cyberfraude »', 'Phénomène, pas une qualification'],
              ['Consentement à un traitement', 'Limité à sa finalité'],
            ],
            "La preuve numérique se recoupe et se conserve ; la qualification reste juridique et précise.",
          ),
        ),
      ],
    }),
  ],
};

// ==========================================================================
// CHAPITRE 12 : LA PREUVE ET LES VOIES DE RESPONSABILITÉ
// ==========================================================================
export const DROIT_PENAL_CH12: CurriculumChapter = {
  id: C12,
  subjectId: 'lmd_droit_penal_affaires',
  gradeLevel: 'lmd_entd_l2',
  order: 12,
  title: 'Chapitre 12 — La preuve et les voies de responsabilité',
  summary:
    "Distinguer action publique et action civile, situer les institutions compétentes, construire un dossier de preuve objectif, appliquer les règles de pluralité de qualifications et de non-cumul des peines, et organiser la prévention dans l’entreprise.",
  contentVersion: 2,
  source: 'ENTD L2 — Droit pénal des affaires, chapitre 12 et applications de synthèse',
  points: [
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C12}_p1`,
      order: 1,
      title: 'Action publique, action civile et institutions',
      summary:
        "Distinguer action publique et action civile, identifier le préjudice de la victime (société ou associé), comprendre que le remboursement ou le retrait de plainte n’éteignent pas toujours les poursuites, et situer les institutions.",
      conceptExplanation:
        "L’action publique tend à l’application de la loi pénale ; l’action civile vise la réparation du dommage. Le Code de procédure pénale issu de la loi n° 2018-975 du 27 décembre 2018, et ses modifications, organisent leur mise en œuvre. Une plainte, une enquête ou une poursuite ne sont pas une condamnation.\n\n" +
        "La victime doit identifier son préjudice personnel et son lien avec les faits. Dans les sociétés, le dommage subi par la personne morale se distingue du dommage personnel d’un associé : la perte de valeur des parts ou actions, qui découle du dommage subi par la société, n’est pas un dommage personnel direct de l’associé. Cette distinction détermine qui peut demander réparation.\n\n" +
        "Le remboursement, l’accord amiable et le retrait d’une plainte n’éteignent pas uniformément l’action publique : il faut rechercher les causes légales d’extinction et les règles spéciales de transaction. Une quittance prouve une réparation ; elle ne donne pas, en toutes matières, le pouvoir de disposer des poursuites.\n\n" +
        "La compétence dépend de la nature de l’infraction, des personnes et du territoire. Des organes spécialisés peuvent intervenir dans les dossiers économiques et financiers, dans le champ de leurs attributions. La Cour commune de justice et d’arbitrage (CCJA) de l’OHADA a une compétence de cassation définie par l’article 14 du Traité, avec une exclusion pour les décisions appliquant des sanctions pénales : rattacher une incrimination à un Acte uniforme ne permet donc pas d’affirmer que toute condamnation pénale relève de la CCJA. Enfin, il faut distinguer la collecte d’information (cellule de renseignement financier), la prévention (autorité anticorruption), l’enquête, la poursuite et le jugement.",
      keyRule:
        "Action publique = appliquer la loi pénale ; action civile = réparer ; le dommage de la société n’est pas celui de l’associé ; rembourser ou retirer sa plainte n’arrête pas forcément les poursuites ; la CCJA ne juge pas en cassation les sanctions pénales.",
      workedExample: {
        title: 'Une lettre de « plus aucune suite »',
        statement:
          "Une société découvre un paiement personnel effectué par son dirigeant grâce à une fausse facture. Le dirigeant rembourse et obtient de l’associé majoritaire une lettre indiquant qu’il n’y aura « plus aucune suite ». Tout risque a-t-il disparu ?",
        methodSteps: [
          "Le remboursement concerne la réparation ; l’infraction s’analyse à la date des faits.",
          "La lettre de l’associé ne dispose pas de l’action publique, exercée par le ministère public au nom de l’intérêt général.",
          "Examiner les pouvoirs du signataire, le préjudice de la société, l’infraction sociétaire et le faux.",
          "Conserver les pièces ; distinguer conséquences pénales, civiles, sociales et disciplinaires.",
        ],
        conclusion:
          "Le risque pénal subsiste : ni le remboursement ni la lettre de l’associé n’éteignent par eux-mêmes l’action publique.",
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Actions',
          stepTheme: 'Punir et réparer',
          stepTitle: 'Distinguer action publique et action civile',
          paragraphText:
            "Deux actions distinctes :\n" +
            "• **Action publique** : application de la loi pénale.\n" +
            "• **Action civile** : réparation du dommage.\n" +
            "• **Une plainte**, une enquête ou une poursuite ne sont pas une condamnation.",
          visualSchema: FIG.actions,
          exercise: trou(
            `${C12}_p1_q1`,
            "L’action ___ vise la réparation du dommage subi par la victime.",
            ['civile', 'publique', 'pénale', 'administrative'],
            0,
            "L’action publique tend à l’application de la loi pénale ; l’action civile, à la réparation du dommage.",
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'piege',
          stepBadge: 'Préjudice',
          stepTheme: 'Société ou associé',
          stepTitle: 'Identifier qui a subi le dommage',
          paragraphText:
            "Dans une société, deux dommages se distinguent :\n" +
            "• **Le dommage de la société** (fonds détournés).\n" +
            "• **Le dommage personnel** direct d’un associé.\n" +
            "• **La perte de valeur des parts** découle en général du dommage de la société.",
          exercise: qcm(
            `${C12}_p1_q2`,
            "Un dirigeant détourne des fonds de la société ; la valeur des actions de chaque actionnaire baisse en conséquence. Qui subit en principe le dommage direct ?",
            [
              "La société, dont la perte se répercute sur la valeur des actions",
              "Chaque actionnaire, à titre personnel et direct",
              "Le commissaire aux comptes",
              "Les clients de la société",
            ],
            0,
            "La baisse de valeur des actions découle du dommage subi par la société ; c’est elle qui subit le préjudice direct.",
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'piege',
          stepBadge: 'Extinction',
          stepTheme: 'Rembourser ne suffit pas',
          stepTitle: 'Savoir ce qui éteint les poursuites',
          paragraphText:
            "Ces actes n’éteignent pas uniformément l’action publique :\n" +
            "• **Le remboursement**.\n" +
            "• **L’accord amiable**.\n" +
            "• **Le retrait de plainte**.\n" +
            "• **Il faut** rechercher les causes légales d’extinction et les règles spéciales de transaction.",
          exercise: vraiFaux(
            `${C12}_p1_q3`,
            "Vrai ou faux : dès que la victime retire sa plainte, les poursuites pénales pour un abus de biens sociaux s’arrêtent forcément.",
            false,
            "Le retrait de plainte n’éteint pas uniformément l’action publique ; seules les causes légales d’extinction y mettent fin.",
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'propriete',
          stepBadge: 'CCJA',
          stepTheme: 'Pas de cassation pénale',
          stepTitle: 'Situer la compétence de la CCJA',
          paragraphText:
            "La CCJA est la juridiction de cassation de l’OHADA.\n" +
            "• **Exclusion** : les décisions appliquant des sanctions pénales.\n" +
            "• **Conséquence** : une condamnation pour une infraction prévue par un Acte uniforme ne relève pas, de ce seul fait, de la CCJA.",
          exercise: qcm(
            `${C12}_p1_q4`,
            "Un dirigeant est condamné pénalement pour abus de biens sociaux, infraction définie par un Acte uniforme OHADA. Peut-il former un pourvoi devant la CCJA contre la sanction pénale ?",
            [
              "Non : la compétence de cassation de la CCJA exclut les décisions appliquant des sanctions pénales",
              "Oui, toujours, puisque l’infraction vient d’un Acte uniforme",
              "Oui, mais seulement pour l’amende",
              "Oui, si la société est d’accord",
            ],
            0,
            "L’article 14 du Traité exclut de la cassation devant la CCJA les décisions appliquant des sanctions pénales.",
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'definition',
          stepBadge: 'Fonctions',
          stepTheme: 'Ne pas confondre',
          stepTitle: 'Distinguer les fonctions des institutions',
          paragraphText:
            "Plusieurs fonctions à ne pas confondre :\n" +
            "• **Collecte d’information** financière (cellule de renseignement).\n" +
            "• **Prévention** (autorité anticorruption).\n" +
            "• **Enquête**, **poursuite** et **jugement**, qui relèvent des autorités judiciaires.",
          visualSchema: FIG.institutions,
          exercise: vraiFaux(
            `${C12}_p1_q5`,
            "Vrai ou faux : la cellule de renseignement financier peut prononcer elle-même une condamnation pour blanchiment.",
            false,
            "Elle traite le renseignement financier et transmet les faits ; seules les juridictions jugent et condamnent.",
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'exemple',
          stepBadge: 'Exemple',
          stepTheme: 'Une lettre d’apaisement',
          stepTitle: 'Apprécier un accord après les faits',
          paragraphText:
            "Après une fraude, un dirigeant rembourse et obtient une lettre « plus aucune suite ».\n" +
            "• **Le remboursement** concerne la réparation.\n" +
            "• **La lettre** ne dispose pas forcément de l’action publique.\n" +
            "• **Distinguer** les conséquences pénales, civiles, sociales et disciplinaires.",
          exercise: qcm(
            `${C12}_p1_q6`,
            "Quelle est la portée d’une quittance signée par la victime après remboursement ?",
            [
              "Elle prouve une réparation, sans donner en toutes matières le pouvoir d’arrêter les poursuites",
              "Elle efface l’infraction",
              "Elle vaut jugement d’acquittement",
              "Elle oblige le procureur à classer l’affaire",
            ],
            0,
            "Une quittance prouve éventuellement la réparation ; elle ne permet pas, en toutes matières, de disposer de l’action publique.",
          ),
        },
        relierStep(
          7,
          'les voies de responsabilité',
          "Chaque action a son objet.\nAvant de continuer, vérifie que tu sais relier chaque notion à sa règle, de tête.",
          relier(
            `${C12}_p1_relier`,
            "Responsabilités : relie chaque notion à sa règle.",
            [
              ['Action publique', 'Application de la loi pénale'],
              ['Action civile', 'Réparation du dommage'],
              ['Retrait de plainte', 'N’éteint pas toujours les poursuites'],
              ['CCJA', 'Pas de cassation des sanctions pénales'],
            ],
            "Punir et réparer sont deux logiques distinctes ; les accords privés ne disposent pas toujours de l’action publique.",
          ),
        ),
      ],
    }),

    // ------------------------------------------------------------------------
    makePoint({
      id: `${C12}_p2`,
      order: 2,
      title: 'Construire un dossier de preuve et résoudre un cas pratique',
      summary:
        "Bâtir un dossier de preuve par une chronologie documentée, rechercher les éléments à décharge, utiliser l’expertise à sa juste place et appliquer la méthode du cas pratique.",
      conceptExplanation:
        "Un dossier solide repose sur une chronologie documentée et sur la correspondance entre chaque élément légal et une pièce. Pour une remise, on recherche le virement, le reçu et les échanges qui en expliquent la cause ; pour une décision sociale, les pouvoirs, procès-verbaux et instructions ; pour une intention, on relie les indices à ce que l’intéressé savait au moment des actes.\n\n" +
        "Il faut aussi rechercher les éléments favorables : prestation effectivement exécutée, information communiquée, droit de disposer du bien, erreur expliquée, accès compromis. Une analyse objective ne sélectionne pas uniquement les pièces à charge ; elle présente les contradictions et indique ce qui reste à établir.\n\n" +
        "Le rapport d’expertise facilite la compréhension technique sans remplacer la qualification juridique : un expert analyse des comptes, une signature ou des traces numériques ; le juge détermine ce que ces constatations prouvent. Une anomalie comptable n’est pas une condamnation.\n\n" +
        "Méthode du cas pratique : retenir les faits utiles ; poser la question juridique ; présenter la règle ; l’appliquer à chaque fait ; conclure. Si une information manque, exposer les deux hypothèses plutôt que d’inventer un fait. Pour chaque personne, identifier l’acte, la qualité et la connaissance ; pour chaque infraction, la source, les conditions et les preuves ; pour chaque peine, le texte national ou spécial et sa version. La conclusion indique ce qui est établi et ce qui reste à prouver.",
      keyRule:
        "Une pièce pour chaque élément légal, une chronologie, des éléments à charge ET à décharge ; l’expert constate, le juge qualifie ; dans un cas pratique : faits, question, règle, application, conclusion, et deux hypothèses si un fait manque.",
      workedExample: {
        title: 'Appliquer la méthode à un cas court',
        statement:
          "Un gérant a fait payer par sa société une facture de 3 millions de francs CFA à une entreprise de conseil. On ne sait pas encore si une prestation a réellement été fournie. Comment rédiger l’analyse ?",
        methodSteps: [
          "Faits utiles : gérant, paiement par la société, entreprise de conseil, prestation incertaine.",
          "Question : ce paiement constitue-t-il un usage des biens sociaux contraire à l’intérêt social ?",
          "Règle : conditions de l’abus de biens sociaux (auteur, usage, intérêt social, finalité, mauvaise foi).",
          "Application en deux hypothèses : prestation réelle et utile → pas d’abus ; prestation fictive au profit du gérant → abus et faux à examiner.",
          "Conclusion : indiquer ce qui est établi et ce qui reste à prouver (réalité de la prestation, bénéficiaire).",
        ],
        conclusion:
          "Faute d’information sur la prestation, on raisonne par hypothèses au lieu d’inventer un fait : c’est la méthode attendue.",
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'methode',
          stepBadge: 'Dossier',
          stepTheme: 'Une pièce par élément',
          stepTitle: 'Construire un dossier de preuve',
          paragraphText:
            "Un dossier solide repose sur :\n" +
            "• **Une chronologie** documentée.\n" +
            "• **Une pièce** pour chaque élément légal.\n" +
            "• **Pour une remise** : virement, reçu, échanges qui en expliquent la cause.\n" +
            "• **Pour une décision sociale** : pouvoirs, procès-verbaux, instructions.",
          exercise: qcm(
            `${C12}_p2_q1`,
            "Pour prouver qu’une décision d’une société a été prise par l’organe compétent, quelles pièces rechercher en priorité ?",
            [
              "Les pouvoirs, les procès-verbaux et les instructions données",
              "Les publicités de la société",
              "Les avis des clients sur internet",
              "Le chiffre d’affaires de l’année précédente",
            ],
            0,
            "Pour une décision sociale, on recherche les pouvoirs, procès-verbaux et instructions qui montrent qui a décidé et comment.",
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'piege',
          stepBadge: 'Objectivité',
          stepTheme: 'À charge et à décharge',
          stepTitle: 'Rechercher aussi les éléments favorables',
          paragraphText:
            "Une analyse objective ne retient pas que les pièces à charge.\n" +
            "• **Éléments favorables** : prestation réellement exécutée, information communiquée, erreur expliquée, accès compromis.\n" +
            "• **Présenter** les contradictions et ce qui reste à établir.",
          exercise: vraiFaux(
            `${C12}_p2_q2`,
            "Vrai ou faux : dans une analyse pénale objective, il suffit de rassembler les pièces défavorables à la personne poursuivie.",
            false,
            "L’analyse objective recherche aussi les éléments favorables et expose les contradictions.",
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'propriete',
          stepBadge: 'Expertise',
          stepTheme: 'L’expert constate',
          stepTitle: 'Situer le rôle de l’expert',
          paragraphText:
            "L’expertise éclaire, elle ne qualifie pas.\n" +
            "• **L’expert** analyse des comptes, une signature, des traces numériques.\n" +
            "• **Le juge** détermine ce que ces constatations prouvent.\n" +
            "• **Une anomalie comptable** n’est pas une condamnation.",
          exercise: trou(
            `${C12}_p2_q3`,
            "L’expert analyse les comptes ou les traces ; c’est le ___ qui détermine ce que ces constatations prouvent juridiquement.",
            ['juge', 'client', 'comptable', 'témoin'],
            0,
            "L’expertise facilite la compréhension technique ; la qualification juridique appartient au juge.",
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'methode',
          stepBadge: 'Cas pratique',
          stepTheme: 'Cinq étapes',
          stepTitle: 'Suivre la méthode du cas pratique',
          paragraphText:
            "Méthode du cas pratique :\n" +
            "• **1** : retenir les faits utiles.\n" +
            "• **2** : poser la question juridique.\n" +
            "• **3** : présenter la règle.\n" +
            "• **4** : l’appliquer à chaque fait.\n" +
            "• **5** : conclure.",
          visualSchema: FIG.casPratique,
          exercise: qcm(
            `${C12}_p2_q4`,
            "Dans la méthode du cas pratique, que fait-on juste après avoir posé la question juridique ?",
            ["On présente la règle applicable", "On conclut directement", "On invente les faits manquants", "On cite une peine étrangère"],
            0,
            "L’ordre est : faits utiles, question juridique, règle, application aux faits, conclusion.",
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'piege',
          stepBadge: 'Fait manquant',
          stepTheme: 'Deux hypothèses',
          stepTitle: 'Traiter une information manquante',
          paragraphText:
            "Si un fait manque, on ne l’invente pas.\n" +
            "• **On expose** les deux hypothèses et leurs conséquences.\n" +
            "• **La conclusion** indique ce qui est établi et ce qui reste à prouver.",
          exercise: qcm(
            `${C12}_p2_q5`,
            "L’énoncé ne précise pas si le dirigeant savait que la facture était fictive. Comment rédiger ?",
            [
              "Envisager les deux hypothèses : s’il savait, puis s’il ne savait pas",
              "Supposer qu’il savait forcément",
              "Supposer qu’il ne savait forcément pas",
              "Ignorer la question de la connaissance",
            ],
            0,
            "Quand une information manque, on raisonne par hypothèses au lieu d’inventer un fait.",
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'methode',
          stepBadge: 'Grille',
          stepTheme: 'Personne, infraction, peine',
          stepTitle: 'Utiliser la grille d’analyse',
          paragraphText:
            "Une grille pour ne rien oublier :\n" +
            "• **Pour chaque personne** : l’acte, la qualité, la connaissance.\n" +
            "• **Pour chaque infraction** : la source, les conditions, les preuves.\n" +
            "• **Pour chaque peine** : le texte national ou spécial et sa version.",
          exercise: vraiFaux(
            `${C12}_p2_q6`,
            "Vrai ou faux : pour chaque personne mise en cause, il faut identifier son acte, sa qualité et ce qu’elle savait.",
            true,
            "C’est la grille de base : l’acte, la qualité (dirigeant, agent public…) et la connaissance déterminent la responsabilité de chacun.",
          ),
        },
        relierStep(
          7,
          'la méthode',
          "Chaque étape a son contenu.\nAvant de continuer, vérifie que tu sais relier chaque élément à sa règle, de tête.",
          relier(
            `${C12}_p2_relier`,
            "Méthode : relie chaque élément à sa règle.",
            [
              ['Pour chaque personne', 'Acte, qualité, connaissance'],
              ['Pour chaque infraction', 'Source, conditions, preuves'],
              ['Pour chaque peine', 'Texte applicable et sa version'],
              ['Fait manquant', 'Exposer deux hypothèses'],
            ],
            "La méthode rigoureuse relie chaque élément légal à une preuve et ne comble jamais un vide par une supposition.",
          ),
        ),
      ],
    }),

    // ------------------------------------------------------------------------
    makePoint({
      id: `${C12}_p3`,
      order: 3,
      title: 'Pluralité de qualifications, peines et prévention',
      summary:
        "Appliquer les règles sur la pluralité de qualifications et le non-cumul des peines, distinguer peines, confiscation et réparations, rechercher la prescription, et organiser la prévention dans l’entreprise.",
      conceptExplanation:
        "Une opération peut comporter une falsification, un paiement indu et une dissimulation du produit : on distingue d’abord les actes et les infractions. Le Code pénal interdit de punir deux fois le même fait (article 117). Un même fait peut être présenté sous plusieurs qualifications lorsque les infractions ont des éléments constitutifs distincts, mais il ne donne lieu qu’à une poursuite unique, et seules les peines prévues pour la qualification la plus sévère sont prononcées (article 118). Lorsqu’une personne a commis plusieurs crimes ou délits, sans être en récidive, et qu’ils font l’objet d’une même poursuite, les peines ne se cumulent pas (article 119) ; l’article 120 explique comment comparer leur sévérité, et des règles particulières (confusion des peines) s’appliquent en cas de poursuites multiples. Le cumul des qualifications n’est donc pas une addition automatique des emprisonnements et des amendes.\n\n" +
        "Il faut distinguer peine principale, peine complémentaire, confiscation, restitution, dommages-intérêts et sanction administrative. La confiscation, réformée en 2024, est obligatoire pour les condamnations pour crime ou délit, sauf délits de presse et infractions non intentionnelles ; elle peut porter sur les instruments, l’objet et les produits de l’infraction, sous réserve des restitutions à la victime et des droits des tiers de bonne foi, qui peuvent faire valoir leurs droits.\n\n" +
        "La prescription se recherche selon la qualification et les textes applicables : point de départ du délai, actes qui le font repartir, circonstances qui le suspendent. On ne transpose pas automatiquement une solution étrangère sur les infractions dissimulées.\n\n" +
        "Prévention dans l’entreprise : rendre les opérations justifiables et contrôlables (séparation de certaines tâches, validation proportionnée des paiements, identification des conflits d’intérêts, conservation des pièces). Ces mécanismes ne donnent pas d’immunité pénale, mais réduisent les occasions de fraude et facilitent l’établissement des faits. Un contrôle utile rapproche l’objet économique, l’autorisation, l’exécution et le paiement ; une facture ne suffit pas si la prestation est fictive, et un défaut formel ne prouve pas l’absence de prestation. Le traitement d’une alerte consiste à identifier les faits, préserver les pièces, déterminer les obligations de signalement, protéger la confidentialité et ne pas annoncer publiquement une culpabilité avant les vérifications.",
      keyRule:
        "Un même fait n’est puni qu’une fois, avec la peine de la qualification la plus sévère ; plusieurs délits jugés ensemble ne cumulent pas leurs peines ; la confiscation est obligatoire pour les crimes et délits intentionnels ; la prévention réduit les fraudes sans donner d’immunité.",
      workedExample: {
        title: 'Un même fait, deux qualifications',
        statement:
          "Un même fait peut être qualifié de deux infractions aux éléments distincts : l’une punie de cinq ans au plus, l’autre de sept ans au plus. Quelle peine maximale d’emprisonnement est encourue selon la règle générale ?",
        methodSteps: [
          "Le fait est unique : une seule poursuite.",
          "On peut retenir les deux qualifications si leurs éléments sont distincts.",
          "Seules les peines prévues pour la qualification la plus sévère sont prononcées : sept ans au plus.",
          "On n’additionne pas : 5 + 7 = 12 ans serait une erreur.",
        ],
        conclusion:
          "La peine maximale encourue est de sept ans : le cumul des qualifications n’entraîne pas l’addition des peines.",
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'propriete',
          stepBadge: 'Un seul fait',
          stepTheme: 'Pas deux fois',
          stepTitle: 'Appliquer la règle du fait unique',
          paragraphText:
            "Le Code interdit de punir deux fois le même fait.\n" +
            "• **Plusieurs qualifications** possibles si leurs éléments sont distincts.\n" +
            "• **Une seule poursuite**.\n" +
            "• **Seules les peines** de la qualification la plus sévère sont prononcées.",
          visualSchema: FIG.faitUnique,
          exercise: qcm(
            `${C12}_p3_q1`,
            "Un même fait reçoit deux qualifications : l’une punie de trois ans au plus, l’autre de six ans au plus. Quelle peine maximale d’emprisonnement peut être prononcée ?",
            ['Six ans', 'Neuf ans', 'Trois ans', 'Dix-huit ans'],
            0,
            "Pour un fait unique, seules les peines de la qualification la plus sévère sont prononcées : six ans au plus, sans addition.",
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'propriete',
          stepBadge: 'Non-cumul',
          stepTheme: 'Plusieurs infractions',
          stepTitle: 'Appliquer le non-cumul des peines',
          paragraphText:
            "Plusieurs crimes ou délits jugés dans une même poursuite, sans récidive :\n" +
            "• **Les peines ne se cumulent pas**.\n" +
            "• **Le Code explique** comment comparer leur sévérité.\n" +
            "• **Poursuites séparées** : règles particulières, comme la confusion des peines.",
          exercise: vraiFaux(
            `${C12}_p3_q2`,
            "Vrai ou faux : lorsqu’une personne est jugée en une seule poursuite pour trois délits distincts, les trois peines maximales s’additionnent automatiquement.",
            false,
            "Le principe est le non-cumul des peines pour des infractions jugées ensemble, sans récidive ; on ne les additionne pas mécaniquement.",
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'definition',
          stepBadge: 'Confiscation',
          stepTheme: 'Instruments et produits',
          stepTitle: 'Comprendre la confiscation',
          paragraphText:
            "La confiscation est obligatoire pour les condamnations pour crime ou délit :\n" +
            "• **Sauf** délits de presse et infractions non intentionnelles.\n" +
            "• **Elle porte** sur les instruments, l’objet et les produits de l’infraction.\n" +
            "• **Réserves** : restitutions à la victime et droits des tiers de bonne foi.",
          exercise: trou(
            `${C12}_p3_q3`,
            "La confiscation peut porter sur les instruments, l’objet et les ___ de l’infraction.",
            ['produits', 'témoins', 'victimes', 'juges'],
            0,
            "La confiscation vise ce qui a servi à commettre l’infraction, son objet et ce qu’elle a rapporté, sous réserve des droits des victimes et des tiers de bonne foi.",
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'piege',
          stepBadge: 'Distinguer',
          stepTheme: 'Peine ou réparation',
          stepTitle: 'Distinguer les conséquences d’une infraction',
          paragraphText:
            "Plusieurs conséquences à ne pas confondre :\n" +
            "• **Peine principale** et **peine complémentaire**.\n" +
            "• **Confiscation** et **restitution**.\n" +
            "• **Dommages-intérêts** (réparation civile).\n" +
            "• **Sanction administrative**.",
          exercise: qcm(
            `${C12}_p3_q4`,
            "Les dommages-intérêts versés à la victime d’une escroquerie sont :",
            [
              "Une réparation civile, distincte de la peine",
              "Une peine principale",
              "Une confiscation",
              "Une sanction administrative",
            ],
            0,
            "Les dommages-intérêts réparent le préjudice : ils relèvent de l’action civile et se distinguent des peines.",
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'methode',
          stepBadge: 'Prescription',
          stepTheme: 'Les délais',
          stepTitle: 'Rechercher la prescription',
          paragraphText:
            "La prescription se recherche selon la qualification et les textes applicables :\n" +
            "• **Quand** le délai commence à courir.\n" +
            "• **Quels actes** le font repartir.\n" +
            "• **Quelles circonstances** le suspendent.\n" +
            "• **Ne pas transposer** une solution étrangère sur les infractions dissimulées.",
          exercise: vraiFaux(
            `${C12}_p3_q5`,
            "Vrai ou faux : on peut appliquer automatiquement une solution étrangère sur le point de départ de la prescription des infractions dissimulées.",
            false,
            "La prescription se détermine d’après la qualification et les textes applicables ; une solution étrangère ne se transpose pas automatiquement.",
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'methode',
          stepBadge: 'Prévention',
          stepTheme: 'Rendre contrôlable',
          stepTitle: 'Organiser la prévention dans l’entreprise',
          paragraphText:
            "La prévention rend les opérations justifiables et contrôlables :\n" +
            "• **Séparer** certaines tâches, valider les paiements de façon proportionnée.\n" +
            "• **Identifier** les conflits d’intérêts, conserver les pièces.\n" +
            "• **Rapprocher** objet économique, autorisation, exécution et paiement.\n" +
            "• **Aucune immunité** pénale, mais moins d’occasions de fraude.",
          exercise: qcm(
            `${C12}_p3_q6`,
            "Une salariée signale un paiement suspect. Quelle réaction est la bonne ?",
            [
              "Identifier les faits, préserver les pièces, vérifier les obligations de signalement et protéger la confidentialité",
              "Annoncer immédiatement à tout le personnel le nom du coupable présumé",
              "Détruire les pièces pour éviter les fuites",
              "Ignorer l’alerte faute de preuve complète",
            ],
            0,
            "Une alerte se traite en préservant les preuves et les droits des personnes, sans annoncer publiquement une culpabilité avant vérification.",
          ),
        },
        relierStep(
          7,
          'les peines et la prévention',
          "Chaque règle évite une erreur.\nAvant de terminer le cours, vérifie que tu sais relier chaque notion à sa règle, de tête.",
          relier(
            `${C12}_p3_relier`,
            "Synthèse : relie chaque notion à sa règle.",
            [
              ['Même fait, deux qualifications', 'Peine de la plus sévère seulement'],
              ['Plusieurs délits jugés ensemble', 'Pas de cumul automatique'],
              ['Confiscation', 'Instruments, objet et produits'],
              ['Prévention interne', 'Réduit les fraudes, pas d’immunité'],
            ],
            "On n’additionne pas les peines mécaniquement ; on distingue peines et réparations ; la prévention rend les opérations vérifiables.",
          ),
        ),
      ],
    }),
  ],
};
