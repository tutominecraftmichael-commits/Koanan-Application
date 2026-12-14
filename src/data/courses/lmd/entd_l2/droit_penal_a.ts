import type { CurriculumChapter } from '../../../../lib/curriculum/types';
import { makePoint, qcm, relier, relierStep, trou, vraiFaux } from './_helpers';
import { barres, matrice, processus, pyramide } from './_figures';

const C1 = 'lmd_entd_l2_droit_penal_ch1';
const C2 = 'lmd_entd_l2_droit_penal_ch2';

// Schémas dessinés par le code : ils reprennent le contenu de la carte, sans résoudre la question.
const FIG = {
  deuxConditions: matrice(
    'Deux conditions cumulatives',
    'Un comportement relève du droit pénal des affaires seulement s’il réunit les deux conditions : un lien avec l’activité économique ET un texte qui le sanctionne pénalement.',
    {
      topLeft: { title: 'Droit pénal des affaires', items: ['lien économique : oui', 'texte pénal : oui'], color: 'green' },
      topRight: { title: 'Pas d’infraction', items: ['lien économique : oui', 'texte pénal : non → voies civiles'], color: 'slate' },
      bottomLeft: { title: 'Droit pénal général', items: ['lien économique : non', 'texte pénal : oui'], color: 'violet' },
      bottomRight: { title: 'Hors du droit pénal', items: ['lien économique : non', 'texte pénal : non'], color: 'slate' },
    },
  ),
  manquement: processus(
    'Manquement ou infraction ?',
    'Une règle du droit des affaires est violée : tout dépend de l’existence d’un texte qui sanctionne pénalement ce comportement.',
    {
      direction: 'vertical',
      steps: [
        { label: 'Une règle du droit des affaires est violée', kind: 'start', color: 'blue' },
        { label: 'Un texte sanctionne-t-il pénalement ce comportement ?', kind: 'decision', color: 'violet', branchLabel: 'Non', branchTarget: 'nullité, restitution ou responsabilité civile' },
        { label: 'Oui : infraction pénale', sublabel: 'élément légal présent, on examine les autres éléments', kind: 'end', color: 'green' },
      ],
    },
  ),
  ohada: processus(
    'Le partage du travail OHADA',
    'Pour une infraction du droit OHADA, on lit ensemble deux textes : l’Acte uniforme décrit le comportement, la loi nationale de l’État partie fixe la peine.',
    {
      direction: 'horizontal',
      steps: [
        { label: 'Acte uniforme', sublabel: 'définit le comportement incriminé (art. 5 du Traité)', kind: 'start', color: 'blue' },
        { label: 'Loi nationale de sanction', sublabel: 'fixe la peine dans chaque État partie', kind: 'process', color: 'violet' },
        { label: 'Qualification complète', sublabel: 'comportement + peine, version applicable aux faits', kind: 'end', color: 'green' },
      ],
    },
  ),
  vieDuneLoi: processus(
    'Du projet à la loi applicable',
    'Seule une loi adoptée, promulguée et entrée en vigueur peut fonder une condamnation. Un communiqué, un cours ou un projet ne crée pas la règle.',
    {
      direction: 'vertical',
      steps: [
        { label: 'Projet de réforme', sublabel: 'annoncé, discuté : aucune force obligatoire', kind: 'start', color: 'slate' },
        { label: 'Adoption', sublabel: 'le texte est voté', kind: 'process', color: 'blue' },
        { label: 'Promulgation', sublabel: 'le texte devient exécutoire', kind: 'process', color: 'violet' },
        { label: 'Entrée en vigueur', sublabel: 'à partir de cette date, il peut fonder une condamnation', kind: 'end', color: 'green' },
      ],
    },
  ),
  tempsLoi: matrice(
    'La loi pénale dans le temps',
    'Une loi nouvelle s’applique toujours aux faits commis après son entrée en vigueur. Pour les faits antérieurs, seule la loi plus douce s’applique, et seulement s’ils ne sont pas définitivement jugés.',
    {
      topLeft: { title: 'Loi plus douce, faits antérieurs', items: ['s’applique s’ils ne sont pas définitivement jugés'], color: 'green' },
      topRight: { title: 'Loi plus douce, faits postérieurs', items: ['s’applique : application normale'], color: 'green' },
      bottomLeft: { title: 'Loi plus sévère, faits antérieurs', items: ['ne s’applique pas : non-rétroactivité'], color: 'orange' },
      bottomRight: { title: 'Loi plus sévère, faits postérieurs', items: ['s’applique : application normale'], color: 'green' },
    },
  ),
  troisElements: pyramide(
    'Les trois éléments de toute infraction',
    'Pour qualifier une infraction, on vérifie les trois éléments, l’un après l’autre.',
    {
      style: 'stack',
      layers: [
        { badge: '1', title: 'Élément légal', subtitle: 'le texte qui définit et sanctionne', color: 'blue' },
        { badge: '2', title: 'Élément matériel', subtitle: 'le comportement interdit, et si le texte l’exige son résultat et le lien de causalité', color: 'violet' },
        { badge: '3', title: 'Élément moral', subtitle: 'volonté, connaissance, mauvaise foi, parfois imprudence', color: 'orange' },
      ],
    },
  ),
  iterCriminis: processus(
    'Du projet à l’infraction consommée',
    'Les actes préparatoires ne sont pas punis ; la tentative commence avec l’exécution. Pour un délit, la tentative n’est punissable que si un texte le prévoit.',
    {
      direction: 'vertical',
      steps: [
        { label: 'Actes préparatoires', sublabel: 'non punissables, sauf s’ils sont eux-mêmes une infraction', kind: 'start', color: 'slate' },
        { label: 'Commencement d’exécution', kind: 'process', color: 'blue' },
        { label: 'Interrompu ou manqué par une cause extérieure ?', kind: 'decision', color: 'violet', branchLabel: 'Oui', branchTarget: 'tentative' },
        { label: 'Non : infraction consommée', sublabel: 'tous les éléments sont réunis', kind: 'end', color: 'green' },
      ],
    },
  ),
  participants: matrice(
    'Ce que la personne a fait, ce qu’elle savait',
    'Le poste ne décide pas : on regarde pour chaque personne son acte et sa connaissance du montage.',
    {
      topLeft: { title: 'Auteur', items: ['réalise l’infraction, ou incite par des instructions', 'en sachant'], color: 'orange' },
      topRight: { title: 'Pas de responsabilité', items: ['exécute un ordre apparemment régulier', 'sans savoir'], color: 'green' },
      bottomLeft: { title: 'Complice', items: ['fournit un moyen ou aide l’auteur', 'en sachant : mêmes peines encourues'], color: 'violet' },
      bottomRight: { title: 'Pas complice', items: ['aide matériellement', 'sans connaître la fraude'], color: 'green' },
    },
  ),
  delegation: processus(
    'Contrôler une délégation de pouvoirs',
    'Un document intitulé « délégation » ne suffit pas : on vérifie chaque point dans l’ordre.',
    {
      direction: 'vertical',
      steps: [
        { label: 'Objet précis et délégation réelle', kind: 'start', color: 'blue' },
        { label: 'Délégataire compétent, doté de moyens', kind: 'process', color: 'violet' },
        { label: 'Implication personnelle du délégant', sublabel: 'a-t-il lui-même participé aux faits ?', kind: 'process', color: 'orange' },
        { label: 'Régime de l’infraction', sublabel: 'admet-il l’effet invoqué ?', kind: 'end', color: 'green' },
      ],
    },
  ),
  personneMorale: processus(
    'Engager la responsabilité d’une personne morale',
    'Les trois conditions sont cumulatives. L’État et ses démembrements sont exclus ; la responsabilité de la société s’ajoute à celle des personnes physiques.',
    {
      direction: 'horizontal',
      steps: [
        { label: 'Infraction constituée', kind: 'start', color: 'blue' },
        { label: 'Commise par un organe ou un représentant', kind: 'process', color: 'violet' },
        { label: 'Pour le compte de la personne morale', kind: 'process', color: 'orange' },
        { label: 'Personne morale responsable', sublabel: 'en plus du dirigeant auteur ou complice', kind: 'end', color: 'green' },
      ],
    },
  ),
  amende: barres(
    'Amende maximale : personne physique et personne morale',
    'Exemple : si une personne physique encourt au plus 1 000 000 F CFA, une personne morale peut encourir jusqu’à 5 fois plus, soit 5 000 000 F CFA (règle générale, sauf texte spécial).',
    {
      yLabel: 'Amende maximale',
      unit: 'million F CFA',
      bars: [
        { label: 'Personne physique', value: 1, color: 'blue', annotation: '1 million' },
        { label: 'Personne morale', value: 5, color: 'orange', annotation: '× 5 = 5 millions' },
      ],
    },
  ),
};

// ==========================================================================
// CHAPITRE 1 : LA MATIÈRE, LES SOURCES ET LE PRINCIPE DE LÉGALITÉ
// ==========================================================================
export const DROIT_PENAL_CH1: CurriculumChapter = {
  id: C1,
  subjectId: 'lmd_droit_penal_affaires',
  gradeLevel: 'lmd_entd_l2',
  order: 1,
  title: 'Chapitre 1 — La matière, les sources et le principe de légalité',
  summary:
    "Définir le droit pénal des affaires, distinguer risque économique et fraude, identifier les sources nationales et communautaires (Code pénal, lois spéciales, Actes uniformes OHADA), appliquer le principe de légalité, l’interprétation stricte et les règles d’application de la loi dans le temps.",
  contentVersion: 2,
  source: 'ENTD L2 — Droit pénal des affaires, introduction et chapitre 1',
  points: [
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C1}_p1`,
      order: 1,
      title: 'La notion de droit pénal des affaires',
      summary:
        "Définir la matière, la situer par rapport au droit des affaires et aux disciplines voisines, et distinguer un simple risque économique d’une fraude pénale.",
      conceptExplanation:
        "Le droit pénal des affaires est l’ensemble des règles qui déterminent et sanctionnent les comportements pénalement répréhensibles commis à l’occasion de l’activité économique. C’est un domaine d’étude transversal, pas un code unique. Deux conditions rattachent un comportement à cette matière : son lien avec une activité économique et l’existence d’un texte qui le sanctionne pénalement. Il ne vise pas que les commerçants : un salarié qui détourne des fonds, un dirigeant qui utilise les ressources sociales dans son intérêt personnel ou un intermédiaire qui organise une opération frauduleuse peuvent en relever. L’entreprise peut être le lieu de l’infraction, son instrument, sa bénéficiaire ou sa victime.\n\n" +
        "La matière protège notamment les patrimoines, la confiance dans les échanges, la sincérité de l’information sociale et l’intégrité des circuits financiers. Elle étudie les atteintes aux biens (escroquerie, abus de confiance), les infractions propres aux sociétés (abus de biens sociaux) et des infractions spécialisées (blanchiment, cybercriminalité). Les expressions voisines se recoupent : le droit pénal économique protège l’organisation de l’économie et des marchés ; le droit pénal financier, les ressources et opérations financières ; le droit pénal des sociétés, la constitution et la vie des sociétés commerciales.\n\n" +
        "Le droit des affaires organise les opérations licites : constituer une société, conclure un contrat, tenir les comptes. Le droit pénal n’intervient que lorsqu’un comportement correspond à une interdiction pénalement sanctionnée. Tout manquement au droit des affaires n’est donc pas pénal : une nullité, une restitution ou une responsabilité civile peuvent être encourues sans infraction.\n\n" +
        "Risque ou fraude ? L’activité économique comporte une incertitude légitime : une prévision peut être démentie, un client devenir insolvable. Un résultat déficitaire ne prouve pas, à lui seul, une intention frauduleuse ; il faut rechercher comment la décision a été prise, quelles informations étaient connues et quels actes ont été accomplis. À l’inverse, une opération rentable peut constituer une infraction (marché obtenu par un avantage indu, financement obtenu par des comptes trompeurs) : le bénéfice réalisé ne fait pas disparaître l’infraction.",
      keyRule:
        "Un comportement relève du droit pénal des affaires s’il est lié à une activité économique ET sanctionné pénalement par un texte ; une perte ne prouve pas une fraude, et un bénéfice n’efface pas une infraction.",
      workedExample: {
        title: 'Retard de livraison ou fraude ?',
        statement:
          "Une entreprise A annonce une livraison dans deux mois, mais une panne imprévisible retarde la production. Une entreprise B obtient des avances en produisant de faux bons de commande et un certificat de stock fabriqué. Les deux situations sont-elles identiques ?",
        methodSteps: [
          "Entreprise A : examiner le contrat, l’obligation à exécuter, la cause du retard et la réparation possible ; c’est d’abord une question civile.",
          "Entreprise B : les documents fabriqués et la chronologie peuvent révéler une tromperie destinée à obtenir un versement.",
          "Pour B, identifier le texte pénal applicable et établir chacun de ses éléments.",
        ],
        conclusion:
          "La différence ne tient pas au seul défaut de livraison, mais aux actes accomplis et à l’intention : A relève du contrat, B peut relever du droit pénal.",
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Deux conditions',
          stepTitle: 'Définir le droit pénal des affaires',
          paragraphText:
            "Le droit pénal des affaires sanctionne les comportements répréhensibles commis à l’occasion de l’activité économique.\n" +
            "• **Condition 1** : un lien avec une activité économique.\n" +
            "• **Condition 2** : un texte qui sanctionne pénalement le comportement.\n" +
            "• **Domaine transversal**, pas un code unique.",
          visualSchema: FIG.deuxConditions,
          exercise: qcm(
            `${C1}_p1_q1`,
            "Quelles sont les deux conditions qui rattachent un comportement au droit pénal des affaires ?",
            [
              "Un lien avec une activité économique et un texte qui le sanctionne pénalement",
              "Une perte financière et une plainte de la victime",
              "La qualité de commerçant de l’auteur et un contrat écrit",
              "Un préjudice important et la mauvaise réputation de l’auteur",
            ],
            0,
            "Il faut à la fois un lien avec l’activité économique et un texte d’incrimination ; la qualité de commerçant ou l’importance de la perte ne suffisent pas.",
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'propriete',
          stepBadge: 'Auteurs',
          stepTheme: 'Pas seulement les commerçants',
          stepTitle: 'Identifier les personnes concernées',
          paragraphText:
            "La matière ne se limite pas aux commerçants.\n" +
            "• **Salarié** qui détourne des fonds, **dirigeant** qui utilise les biens sociaux pour lui-même, **intermédiaire** qui monte une fraude.\n" +
            "• **L’entreprise** peut être le lieu, l’instrument, la bénéficiaire ou la victime de l’infraction.",
          exercise: vraiFaux(
            `${C1}_p1_q2`,
            "Vrai ou faux : le droit pénal des affaires ne concerne que les infractions commises par des commerçants.",
            false,
            "Un salarié, un dirigeant ou un intermédiaire peuvent relever de la matière ; ce qui compte est le lien avec l’activité économique.",
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'definition',
          stepBadge: 'Voisins',
          stepTheme: 'Disciplines proches',
          stepTitle: 'Situer les disciplines voisines',
          paragraphText:
            "Trois expressions voisines se recoupent :\n" +
            "• **Droit pénal économique** : protège l’organisation de l’économie et des marchés.\n" +
            "• **Droit pénal financier** : protège les ressources et les opérations financières.\n" +
            "• **Droit pénal des sociétés** : protège la constitution et la vie des sociétés commerciales.",
          exercise: trou(
            `${C1}_p1_q3`,
            "La branche qui protège la constitution et la vie des sociétés commerciales est le droit pénal des ___.",
            ['sociétés', 'marchés', 'contrats', 'personnes'],
            0,
            "Le droit pénal des sociétés protège la constitution et le fonctionnement des personnes morales commerciales.",
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Civil ou pénal',
          stepTitle: 'Distinguer manquement et infraction',
          paragraphText:
            "Le droit des affaires organise les opérations licites ; le droit pénal ne vise que les interdictions pénalement sanctionnées.\n" +
            "• **Un manquement** peut entraîner une nullité, une restitution ou une responsabilité civile.\n" +
            "• **Sans texte pénal**, il n’y a pas d’infraction.",
          visualSchema: FIG.manquement,
          exercise: vraiFaux(
            `${C1}_p1_q4`,
            "Vrai ou faux : toute violation d’une règle du droit des sociétés constitue une infraction pénale.",
            false,
            "Beaucoup de manquements n’entraînent qu’une nullité, une restitution ou une responsabilité civile ; il faut un texte pénal pour qu’il y ait infraction.",
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'piege',
          stepBadge: 'Risque',
          stepTheme: 'Perte ≠ fraude',
          stepTitle: 'Ne pas confondre risque économique et fraude',
          paragraphText:
            "L’activité économique comporte une incertitude légitime.\n" +
            "• **Une perte** ou un retard ne prouvent pas, à eux seuls, une intention frauduleuse.\n" +
            "• **Il faut rechercher** comment la décision a été prise, ce qui était connu et quels actes ont été accomplis.",
          exercise: qcm(
            `${C1}_p1_q5`,
            "Un investissement annoncé comme rentable perd finalement sa valeur. Que faut-il examiner avant de parler de fraude ?",
            [
              "Comment la décision a été prise, les informations connues et les actes accomplis",
              "Uniquement le montant de la perte",
              "Uniquement le regret exprimé par l’investisseur",
              "Rien : toute perte importante est une fraude",
            ],
            0,
            "Le résultat déficitaire ne prouve pas l’intention frauduleuse ; seuls les actes et les connaissances au moment de la décision permettent de conclure.",
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'piege',
          stepBadge: 'Bénéfice',
          stepTheme: 'Gagner n’efface rien',
          stepTitle: 'Une opération rentable peut être une infraction',
          paragraphText:
            "À l’inverse, le succès ne blanchit pas une fraude.\n" +
            "• **Exemples** : un marché gagné grâce à un avantage indu, un financement obtenu avec des comptes trompeurs.\n" +
            "• **Règle** : le bénéfice réalisé ne fait pas disparaître l’infraction.",
          exercise: vraiFaux(
            `${C1}_p1_q6`,
            "Vrai ou faux : si une entreprise a obtenu un marché très rentable grâce à un avantage indu, le bénéfice réalisé fait disparaître l’infraction.",
            false,
            "Une opération rentable peut constituer une infraction ; le bénéfice ne l’efface pas.",
          ),
        },
        relierStep(
          7,
          'la notion de droit pénal des affaires',
          "Chaque branche protège quelque chose.\nAvant de continuer, vérifie que tu sais relier chaque notion à son objet, de tête.",
          relier(
            `${C1}_p1_relier`,
            "Notions : relie chaque expression à ce qu’elle protège ou signifie.",
            [
              ['Droit pénal économique', 'L’organisation de l’économie et des marchés'],
              ['Droit pénal financier', 'Les ressources et opérations financières'],
              ['Droit pénal des sociétés', 'La constitution et la vie des sociétés'],
              ['Résultat déficitaire', 'Ne prouve pas à lui seul une fraude'],
            ],
            "Les branches se recoupent ; dans tous les cas, la qualification dépend du texte et des faits, pas du seul résultat.",
          ),
        ),
      ],
    }),

    // ------------------------------------------------------------------------
    makePoint({
      id: `${C1}_p2`,
      order: 2,
      title: 'Les sources nationales et communautaires',
      summary:
        "Identifier le Code pénal, les lois spéciales et les Actes uniformes OHADA, comprendre le partage entre incrimination communautaire et sanction nationale, et distinguer sources normatives et sources d’information.",
      conceptExplanation:
        "Le Code pénal issu de la loi n° 2019-574 du 26 juin 2019 est le socle du raisonnement : il contient les règles générales de responsabilité et des incriminations de droit commun, notamment patrimoniales (escroquerie, abus de confiance, faux). Il a été modifié, notamment en 2021 et en 2024 : une édition datée de 2019 n’intègre donc pas forcément toutes les modifications ultérieures. Il faut toujours vérifier la version applicable à la date des faits.\n\n" +
        "Les législations spéciales complètent ce socle : prévention et répression de la corruption, lutte contre le blanchiment, cybercriminalité, règles sectorielles. Un même dossier peut relever de plusieurs textes ; il faut déterminer si les comportements sont distincts, si les qualifications se recouvrent ou si un texte spécial régit précisément le fait.\n\n" +
        "L’OHADA (Organisation pour l’harmonisation en Afrique du droit des affaires) présente une particularité : selon l’article 5 du Traité, les Actes uniformes peuvent définir des incriminations pénales, mais ce sont les États parties qui déterminent les sanctions. L’article 10 consacre l’applicabilité directe et obligatoire des Actes uniformes, qui écartent les dispositions internes contraires. Le raisonnement comporte donc souvent deux recherches : le texte communautaire qui décrit le comportement (par exemple l’AUSCGIE pour les sociétés commerciales) et la loi nationale qui fixe la peine (ici la loi n° 2017-727 du 9 novembre 2017).\n\n" +
        "Il faut distinguer les sources normatives des sources d’information : un projet de réforme ne s’applique pas comme une loi (adoption, promulgation et entrée en vigueur doivent être distinguées) ; un communiqué renseigne sur un projet sans remplacer la loi ; un cours explique sans créer la règle ; une décision étrangère peut nourrir une comparaison, mais ne prouve pas l’état de la jurisprudence nationale. On ne peut pas importer une peine d’un manuel étranger parce que deux incriminations se ressemblent.",
      keyRule:
        "Code pénal + lois spéciales + Actes uniformes OHADA : l’Acte uniforme décrit le comportement, la loi nationale fixe la peine ; seule une loi en vigueur à la date des faits fonde une condamnation.",
      workedExample: {
        title: 'Contrôler une note juridique',
        statement:
          "Une note destinée à un dirigeant applique à un abus de biens sociaux une peine tirée d’un manuel étranger, en affirmant que cette peine est « OHADA ». Appréciez la méthode.",
        methodSteps: [
          "Les éléments de l’infraction se lisent dans l’Acte uniforme sur les sociétés commerciales (AUSCGIE).",
          "La peine se lit dans la loi nationale de sanction, pas dans l’Acte uniforme ni dans un manuel étranger.",
          "La ressemblance entre deux incriminations n’autorise pas l’importation d’une peine.",
          "La note doit aussi dater les faits et identifier la version applicable des textes.",
        ],
        conclusion:
          "La référence doit être reconstruite : sans ces vérifications, la conclusion pénale de la note est insuffisamment fondée.",
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Code pénal',
          stepTheme: 'Le socle',
          stepTitle: 'Connaître le socle : le Code pénal',
          paragraphText:
            "Le Code pénal est le socle du raisonnement.\n" +
            "• **Contenu** : règles générales de responsabilité et incriminations de droit commun.\n" +
            "• **Modifié** à plusieurs reprises après son adoption.\n" +
            "• **Réflexe** : vérifier la version en vigueur à la date des faits.",
          exercise: vraiFaux(
            `${C1}_p2_q1`,
            "Vrai ou faux : une édition du Code pénal publiée l’année de son adoption contient forcément toutes les modifications votées les années suivantes.",
            false,
            "Le Code a été modifié après son adoption : une édition ancienne n’intègre pas les réformes ultérieures, il faut vérifier la version applicable.",
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'definition',
          stepBadge: 'Lois spéciales',
          stepTheme: 'Compléter le socle',
          stepTitle: 'Articuler Code pénal et lois spéciales',
          paragraphText:
            "Des législations spéciales complètent le Code pénal.\n" +
            "• **Exemples** : corruption, blanchiment, cybercriminalité, règles sectorielles.\n" +
            "• **Un même dossier** peut relever de plusieurs textes.\n" +
            "• **Question** : comportements distincts, qualifications qui se recouvrent, ou texte spécial plus précis ?",
          exercise: qcm(
            `${C1}_p2_q2`,
            "Un dossier de fraude comporte à la fois un faux document et des paiements suspects. Quelle démarche est correcte ?",
            [
              "Vérifier si plusieurs textes s’appliquent et si les comportements sont distincts",
              "Appliquer uniquement le texte qui prévoit la peine la plus lourde",
              "Choisir le texte au hasard",
              "Renoncer à toute qualification",
            ],
            0,
            "Un même dossier peut relever de plusieurs textes : il faut examiner les comportements, les recouvrements et l’existence d’un texte spécial.",
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'propriete',
          stepBadge: 'OHADA',
          stepTheme: 'Deux recherches',
          stepTitle: 'Comprendre le partage OHADA',
          paragraphText:
            "Avec l’OHADA, le travail est partagé.\n" +
            "• **Acte uniforme** : définit le comportement incriminé (article 5 du Traité).\n" +
            "• **État partie** : fixe la sanction par une loi nationale.\n" +
            "• **Article 10** : les Actes uniformes sont directement applicables et écartent les règles internes contraires.",
          visualSchema: FIG.ohada,
          exercise: qcm(
            `${C1}_p2_q3`,
            "Pour une infraction prévue par un Acte uniforme OHADA, où trouve-t-on la peine applicable ?",
            [
              "Dans la loi nationale de l’État partie qui fixe les sanctions",
              "Dans l’Acte uniforme lui-même",
              "Dans un manuel de droit étranger",
              "Dans le contrat signé par les parties",
            ],
            0,
            "Les Actes uniformes peuvent définir les incriminations, mais ce sont les États parties qui déterminent les sanctions.",
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'definition',
          stepBadge: 'Effet direct',
          stepTheme: 'Article 10',
          stepTitle: 'Retenir l’applicabilité directe',
          paragraphText:
            "Les Actes uniformes s’appliquent directement.\n" +
            "• **Applicabilité directe et obligatoire** dans les États parties.\n" +
            "• **Effet abrogatoire** : ils écartent les dispositions internes contraires.\n" +
            "• **Conséquence** : on lit ensemble l’Acte uniforme et la loi nationale de sanction.",
          exercise: trou(
            `${C1}_p2_q4`,
            "Les Actes uniformes OHADA sont directement applicables et obligatoires, et ils écartent les dispositions internes ___.",
            ['contraires', 'identiques', 'antérieures', 'favorables'],
            0,
            "L’article 10 du Traité consacre l’applicabilité directe et écarte les règles internes contraires.",
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Projet ≠ loi',
          stepTitle: 'Distinguer source normative et source d’information',
          paragraphText:
            "Toutes les sources n’ont pas la même force.\n" +
            "• **Un projet de réforme** ne s’applique pas comme une loi : adoption, promulgation et entrée en vigueur se distinguent.\n" +
            "• **Un communiqué** renseigne, **un cours** explique : ni l’un ni l’autre ne crée la règle.\n" +
            "• **Une décision étrangère** ne prouve pas la jurisprudence nationale.",
          visualSchema: FIG.vieDuneLoi,
          exercise: vraiFaux(
            `${C1}_p2_q5`,
            "Vrai ou faux : un projet de loi annoncé par un communiqué officiel peut servir de base à une condamnation pénale.",
            false,
            "Un projet n’est pas une loi : seule une loi adoptée, promulguée et entrée en vigueur peut fonder une condamnation.",
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Peine importée',
          stepTitle: 'Ne pas importer une peine étrangère',
          paragraphText:
            "La ressemblance entre deux incriminations n’autorise pas à emprunter une peine étrangère.\n" +
            "• **Éléments** de l’infraction : dans l’Acte uniforme ou le texte national.\n" +
            "• **Peine** : dans la loi nationale de sanction.\n" +
            "• **Toujours** dater les faits et identifier la version applicable.",
          exercise: qcm(
            `${C1}_p2_q6`,
            "Une note applique à une infraction sociétaire une peine copiée dans un manuel étranger, parce que les deux textes se ressemblent. Que faut-il en penser ?",
            [
              "La méthode est erronée : la peine doit venir de la loi nationale applicable",
              "La méthode est correcte si les deux textes se ressemblent",
              "La méthode est correcte si le manuel est récent",
              "La peine n’a aucune importance",
            ],
            0,
            "La ressemblance entre incriminations ne permet pas d’importer une peine : il faut lire la loi nationale de sanction, dans sa version applicable.",
          ),
        },
        relierStep(
          7,
          'les sources',
          "Chaque source a son rôle.\nAvant de continuer, vérifie que tu sais relier chaque source à son rôle, de tête.",
          relier(
            `${C1}_p2_relier`,
            "Sources : relie chaque source à son rôle.",
            [
              ['Code pénal', 'Socle : règles générales et droit commun'],
              ['Acte uniforme OHADA', 'Définit le comportement incriminé'],
              ['Loi nationale de sanction', 'Fixe la peine encourue'],
              ['Projet de réforme', 'Ne s’applique pas comme une loi'],
            ],
            "On lit ensemble l’Acte uniforme et la loi nationale ; seules les lois en vigueur fondent une condamnation.",
          ),
        ),
      ],
    }),

    // ------------------------------------------------------------------------
    makePoint({
      id: `${C1}_p3`,
      order: 3,
      title: 'Le principe de légalité et l’application de la loi pénale',
      summary:
        "Appliquer le principe de légalité, l’interprétation stricte et l’interdiction de l’analogie, les règles d’application de la loi pénale dans le temps, et contrôler une référence juridique.",
      conceptExplanation:
        "Principe de légalité (article 14 du Code pénal) : un fait ne peut être puni que s’il est défini et sanctionné par un texte. Le juge ne peut pas créer une infraction parce qu’un comportement lui paraît immoral, déloyal ou dangereux, ni prononcer une peine que la loi ne prévoit pas pour l’infraction retenue.\n\n" +
        "Interprétation stricte (articles 15 et 16) : le juge doit respecter les conditions du texte (qualité de l’auteur, objet de l’acte, procédé employé, intention requise) et ne peut pas recourir à l’analogie défavorable. Il peut appliquer un texte à une situation nouvelle qui entre dans ses termes, mais pas étendre une interdiction à un fait que le texte ne prévoit pas. Exemple : lorsque la qualité de « dirigeant » est exigée, un prestataire extérieur ne devient pas auteur du seul fait qu’il a assisté à une réunion ; sa responsabilité éventuelle s’examine au regard de ses actes, de la complicité ou d’une autre infraction.\n\n" +
        "Application dans le temps (articles 23 à 25) : si une loi nouvelle supprime une infraction, le fait ne peut plus être poursuivi ni jugé. Une loi moins sévère s’applique aux infractions qui n’ont pas encore donné lieu à une condamnation définitive (rétroactivité in mitius) ; une loi plus sévère ne s’applique pas aux faits antérieurs à son entrée en vigueur (non-rétroactivité). L’article 25 définit la condamnation définitive. Ces règles de fond se distinguent des règles de procédure.\n\n" +
        "Contrôler une référence : une référence utile indique la nature du texte, son numéro, sa date, l’article pertinent et, si nécessaire, la version. On vérifie ensuite si l’article définit le comportement, fixe une sanction ou procède à un simple renvoi. La lecture d’un intitulé ou d’un résumé ne suffit pas à établir une peine.",
      keyRule:
        "Pas d’infraction ni de peine sans texte ; interprétation stricte, sans analogie défavorable ; la loi plus douce rétroagit tant qu’il n’y a pas de condamnation définitive, la loi plus sévère ne rétroagit pas.",
      workedExample: {
        title: 'Une loi nouvelle plus douce',
        statement:
          "Des faits sont commis sous une loi qui prévoit une peine lourde. Avant le jugement, une loi nouvelle réduit cette peine. Puis, dans une autre affaire déjà définitivement jugée, l’intéressé invoque la même loi nouvelle. Quelle loi s’applique dans chaque cas ?",
        methodSteps: [
          "Identifier la loi la plus douce : la loi nouvelle.",
          "Première affaire : pas encore de condamnation définitive, donc la loi moins sévère s’applique.",
          "Seconde affaire : la condamnation est définitive, la loi nouvelle moins sévère ne remet pas en cause cette condamnation.",
        ],
        conclusion:
          "La loi plus douce s’applique aux faits non définitivement jugés ; une loi plus sévère, elle, ne s’appliquerait jamais aux faits antérieurs.",
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Légalité',
          stepTheme: 'Pas de peine sans texte',
          stepTitle: 'Énoncer le principe de légalité',
          paragraphText:
            "Un fait ne peut être puni que s’il est défini et sanctionné par un texte.\n" +
            "• **Le juge ne crée pas** d’infraction pour un comportement immoral, déloyal ou dangereux.\n" +
            "• **Le juge ne prononce pas** une peine que la loi ne prévoit pas pour l’infraction retenue.",
          exercise: qcm(
            `${C1}_p3_q1`,
            "Un juge estime qu’une pratique commerciale est très déloyale, mais aucun texte ne la sanctionne pénalement. Que peut-il faire au pénal ?",
            [
              "Rien : sans texte, il ne peut pas condamner pénalement",
              "Condamner en créant une infraction nouvelle",
              "Appliquer la peine d’une infraction qui lui ressemble",
              "Prononcer une amende de son choix",
            ],
            0,
            "Le principe de légalité interdit au juge de créer une infraction ou une peine ; d’autres voies (civiles notamment) peuvent rester ouvertes.",
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'propriete',
          stepBadge: 'Interprétation',
          stepTheme: 'Stricte, sans analogie',
          stepTitle: 'Interpréter strictement la loi pénale',
          paragraphText:
            "La loi pénale s’interprète strictement.\n" +
            "• **Respecter** chaque condition : qualité de l’auteur, objet, procédé, intention.\n" +
            "• **Autorisé** : appliquer le texte à une situation nouvelle qui entre dans ses termes.\n" +
            "• **Interdit** : l’analogie défavorable, qui étend l’interdiction à un fait non prévu.",
          exercise: trou(
            `${C1}_p3_q2`,
            "En matière pénale, le juge ne peut pas étendre une interdiction à un fait non prévu par le texte : l’___ défavorable est interdite.",
            ['analogie', 'interprétation', 'application', 'enquête'],
            0,
            "L’interprétation stricte interdit l’analogie défavorable ; elle n’empêche pas d’appliquer le texte à une situation nouvelle qui entre dans ses termes.",
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'exemple',
          stepBadge: 'Exemple',
          stepTheme: 'Qualité exigée',
          stepTitle: 'Respecter la qualité exigée de l’auteur',
          paragraphText:
            "Quand un texte exige une qualité (dirigeant, agent public), elle doit être établie.\n" +
            "• **Un prestataire extérieur** ne devient pas « dirigeant » parce qu’il a assisté à une réunion.\n" +
            "• **Sa responsabilité** s’examine autrement : ses actes, la complicité ou une autre infraction.",
          exercise: vraiFaux(
            `${C1}_p3_q3`,
            "Vrai ou faux : un consultant extérieur qui assiste à une réunion de direction devient automatiquement « dirigeant » au sens d’une infraction réservée aux dirigeants.",
            false,
            "La qualité exigée par le texte doit être réellement établie ; le consultant peut éventuellement être poursuivi comme complice ou pour une autre infraction.",
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'propriete',
          stepBadge: 'Temps',
          stepTheme: 'Loi plus douce, loi plus sévère',
          stepTitle: 'Appliquer la loi pénale dans le temps',
          paragraphText:
            "Trois règles de fond :\n" +
            "• **Infraction supprimée** par une loi nouvelle : plus de poursuite ni de jugement.\n" +
            "• **Loi moins sévère** : s’applique aux faits non encore définitivement jugés.\n" +
            "• **Loi plus sévère** : ne s’applique pas aux faits antérieurs à son entrée en vigueur.",
          visualSchema: FIG.tempsLoi,
          exercise: qcm(
            `${C1}_p3_q4`,
            "Une loi nouvelle augmente la peine d’une infraction. S’applique-t-elle à des faits commis avant son entrée en vigueur ?",
            [
              "Non : une loi plus sévère ne rétroagit pas",
              "Oui, toujours",
              "Oui, si le juge l’estime utile",
              "Oui, si les faits ne sont pas encore jugés",
            ],
            0,
            "La loi plus sévère ne s’applique qu’aux faits postérieurs à son entrée en vigueur ; seule la loi plus douce peut rétroagir.",
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Condamnation définitive',
          stepTitle: 'Tenir compte de la condamnation définitive',
          paragraphText:
            "La loi plus douce a une limite.\n" +
            "• **Elle s’applique** aux infractions qui n’ont pas encore donné lieu à une condamnation définitive.\n" +
            "• **La notion** de condamnation définitive est précisée par le Code.\n" +
            "• **Règles de fond** et règles de procédure obéissent à des logiques différentes.",
          exercise: vraiFaux(
            `${C1}_p3_q5`,
            "Vrai ou faux : une loi moins sévère s’applique aux faits commis avant son entrée en vigueur, tant qu’ils n’ont pas donné lieu à une condamnation définitive.",
            true,
            "C’est la rétroactivité de la loi plus douce, limitée aux affaires qui ne sont pas définitivement jugées.",
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'methode',
          stepBadge: 'Référence',
          stepTheme: 'Vérifier un texte',
          stepTitle: 'Contrôler une référence juridique',
          paragraphText:
            "Une référence utile indique :\n" +
            "• **La nature** du texte, son numéro, sa date, l’article pertinent et, si besoin, la version.\n" +
            "• **Puis vérifier** si l’article définit le comportement, fixe une sanction ou renvoie à un autre texte.\n" +
            "• **Un intitulé** ou un résumé ne suffit pas à établir une peine.",
          exercise: qcm(
            `${C1}_p3_q6`,
            "Un étudiant cite une peine en se fondant seulement sur l’intitulé d’une loi. Que lui manque-t-il ?",
            [
              "Lire l’article lui-même et vérifier qu’il fixe bien cette sanction",
              "Rien : l’intitulé suffit",
              "Seulement la date de publication",
              "Seulement le nom de l’auteur de la loi",
            ],
            0,
            "Il faut lire l’article pertinent, dans la bonne version, et vérifier s’il définit le comportement, fixe la sanction ou renvoie à un autre texte.",
          ),
        },
        relierStep(
          7,
          'la légalité',
          "Chaque règle protège la sécurité juridique.\nAvant de terminer, vérifie que tu sais relier chaque règle à son contenu, de tête.",
          relier(
            `${C1}_p3_relier`,
            "Légalité : relie chaque règle à son contenu.",
            [
              ['Principe de légalité', 'Pas d’infraction ni de peine sans texte'],
              ['Interprétation stricte', 'Pas d’analogie défavorable'],
              ['Loi plus douce', 'S’applique si pas de condamnation définitive'],
              ['Loi plus sévère', 'Ne rétroagit pas'],
            ],
            "Le texte seul fonde l’incrimination et la peine ; son application dans le temps protège la personne poursuivie.",
          ),
        ),
      ],
    }),
  ],
};

// ==========================================================================
// CHAPITRE 2 : LA CONSTITUTION DE L'INFRACTION ET L'ATTRIBUTION DE LA RESPONSABILITÉ
// ==========================================================================
export const DROIT_PENAL_CH2: CurriculumChapter = {
  id: C2,
  subjectId: 'lmd_droit_penal_affaires',
  gradeLevel: 'lmd_entd_l2',
  order: 2,
  title: 'Chapitre 2 — La constitution de l’infraction et l’attribution de la responsabilité',
  summary:
    "Établir les éléments légal, matériel et moral d’une infraction, distinguer intention et mobile, apprécier la consommation et la tentative, et attribuer la responsabilité aux auteurs, complices, délégataires et personnes morales.",
  contentVersion: 2,
  source: 'ENTD L2 — Droit pénal des affaires, chapitre 2',
  points: [
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C2}_p1`,
      order: 1,
      title: 'Les éléments constitutifs, la consommation et la tentative',
      summary:
        "Établir les éléments légal, matériel et moral, distinguer l’intention du mobile, prouver l’intention par des indices, et savoir quand une tentative est punissable.",
      conceptExplanation:
        "Une infraction suppose trois éléments. L’élément légal est le texte qui permet de qualifier les faits. L’élément matériel est le comportement interdit et, si le texte l’exige, son résultat et le lien entre les deux. L’élément moral est l’état d’esprit requis : volonté, connaissance, mauvaise foi ou, pour les infractions qui le prévoient, imprudence ou négligence. Depuis la réforme de 2021, il n’y a pas de crime ou de délit sans intention de le commettre, sauf disposition légale contraire. Certaines infractions exigent en plus une condition préalable : la qualité de dirigeant ou d’agent public, une remise, une cessation des paiements, l’origine illicite d’un bien. Chaque condition doit être prouvée ; accumuler des faits qui donnent une mauvaise image de la personne ne suffit pas.\n\n" +
        "L’intention ne se confond pas avec le mobile. Le mobile est la raison personnelle de l’acte (s’enrichir, sauver l’activité, aider un proche, préserver sa réputation) ; l’intention est la volonté et la connaissance exigées par le texte. Avoir voulu aider quelqu’un ne justifie pas un détournement. L’intention se prouve souvent par des indices concordants : instructions écrites, alertes antérieures, dissimulation, opérations répétées sans justification, fabrication de pièces. Une erreur isolée, corrigée spontanément, ne s’analyse pas comme une manipulation organisée sans autres éléments.\n\n" +
        "Consommation et tentative : une infraction n’est commise que si tous ses éléments sont réunis. Les actes simplement préparatoires ne sont pas punissables, sauf s’ils constituent eux-mêmes une infraction. La tentative de crime est punissable dans les conditions prévues par le Code ; la tentative de délit ne l’est que si un texte le prévoit. Elle suppose un commencement d’exécution interrompu ou manqué pour une cause indépendante de la volonté de l’auteur (ou un but impossible à atteindre en raison d’une circonstance de fait). Dans un dossier de fraude, demander un devis ou créer une société ne révèle pas forcément une tentative ; en revanche, envoyer un faux dossier destiné à obtenir des fonds peut marquer le début de l’exécution.",
      keyRule:
        "Élément légal + élément matériel + élément moral, chacun prouvé ; l’intention (vouloir et savoir) n’est pas le mobile (la raison) ; les actes préparatoires ne sont pas punis, la tentative de délit seulement si un texte le prévoit.",
      workedExample: {
        title: 'Préparation ou tentative ?',
        statement:
          "Une personne crée une société, puis demande un devis à un fournisseur. Plus tard, elle envoie à une banque un dossier de crédit contenant de faux bilans ; la banque découvre la fraude et refuse le prêt. Que retenir ?",
        methodSteps: [
          "Créer une société et demander un devis : actes préparatoires, non punissables en eux-mêmes.",
          "Envoyer un faux dossier destiné à obtenir des fonds : commencement d’exécution de la fraude.",
          "Le prêt est refusé pour une cause indépendante de sa volonté (la banque a découvert la fraude).",
          "Vérifier que le texte de l’infraction visée punit la tentative (c’est un délit).",
        ],
        conclusion:
          "La tentative peut être retenue à partir de l’envoi du faux dossier, si le texte la prévoit ; les faux documents peuvent aussi constituer une infraction distincte.",
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Éléments',
          stepTheme: 'Légal, matériel, moral',
          stepTitle: 'Identifier les éléments constitutifs',
          paragraphText:
            "Toute infraction repose sur trois éléments :\n" +
            "• **Légal** : le texte qui permet de qualifier.\n" +
            "• **Matériel** : le comportement interdit (et, si exigé, son résultat et le lien de causalité).\n" +
            "• **Moral** : l’état d’esprit requis (volonté, connaissance, mauvaise foi, parfois imprudence).",
          visualSchema: FIG.troisElements,
          exercise: qcm(
            `${C2}_p1_q1`,
            "Dans une escroquerie, la remise de fonds obtenue par de fausses attestations relève de quel élément de l’infraction ?",
            ["De l’élément matériel", "De l’élément légal", "De l’élément moral", "D’aucun élément"],
            0,
            "Les actes accomplis et leur résultat (la remise) forment l’élément matériel ; le texte est l’élément légal, l’état d’esprit l’élément moral.",
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'propriete',
          stepBadge: 'Intention',
          stepTheme: 'Principe',
          stepTitle: 'Retenir le principe de l’intention',
          paragraphText:
            "Depuis 2021, le Code pose un principe clair.\n" +
            "• **Pas de crime ni de délit** sans intention de le commettre.\n" +
            "• **Sauf** disposition légale contraire : certaines lois spéciales peuvent s’en écarter.\n" +
            "• **Chaque condition** doit être prouvée, pas seulement suggérée.",
          exercise: trou(
            `${C2}_p1_q2`,
            "En principe, il n’y a pas de crime ou de délit sans ___ de le commettre, sauf disposition légale contraire.",
            ['intention', 'mobile', 'préjudice', 'plainte'],
            0,
            "Le principe est l’exigence d’une intention ; seule une disposition légale peut prévoir une infraction sans intention.",
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Intention ≠ mobile',
          stepTitle: 'Ne pas confondre intention et mobile',
          paragraphText:
            "Deux notions à séparer :\n" +
            "• **Mobile** : la raison personnelle (s’enrichir, sauver l’entreprise, aider un proche).\n" +
            "• **Intention** : la volonté et la connaissance exigées par le texte.\n" +
            "• **Un bon mobile** ne justifie pas l’infraction.",
          exercise: vraiFaux(
            `${C2}_p1_q3`,
            "Vrai ou faux : un dirigeant qui détourne sciemment des fonds pour aider un proche malade n’a pas d’intention coupable, puisque son mobile est généreux.",
            false,
            "Le mobile généreux n’efface pas l’intention : il savait et voulait détourner les fonds. Le mobile peut seulement influer sur la peine prononcée.",
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'methode',
          stepBadge: 'Preuve',
          stepTheme: 'Indices concordants',
          stepTitle: 'Prouver l’intention',
          paragraphText:
            "L’intention se prouve souvent par un faisceau d’indices :\n" +
            "• **Instructions écrites**, alertes ignorées, dissimulation.\n" +
            "• **Opérations répétées** sans justification, fabrication de pièces.\n" +
            "• **Mais** une erreur isolée, corrigée spontanément, ne suffit pas.",
          exercise: qcm(
            `${C2}_p1_q4`,
            "Lequel de ces éléments est l’indice le plus fort d’une intention frauduleuse ?",
            [
              "La fabrication de pièces justificatives après des alertes ignorées",
              "Une erreur de saisie corrigée spontanément le lendemain",
              "Un résultat annuel déficitaire",
              "Un retard de paiement isolé",
            ],
            0,
            "Fabriquer des pièces malgré des alertes révèle la connaissance et la volonté ; une erreur corrigée ou une perte ne le montrent pas.",
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'propriete',
          stepBadge: 'Tentative',
          stepTheme: 'Préparer ou commencer',
          stepTitle: 'Distinguer préparation et tentative',
          paragraphText:
            "Une infraction est consommée quand tous ses éléments sont réunis.\n" +
            "• **Actes préparatoires** : non punissables, sauf s’ils sont eux-mêmes une infraction.\n" +
            "• **Tentative** : commencement d’exécution interrompu ou manqué pour une cause indépendante de la volonté de l’auteur.\n" +
            "• **Tentative de délit** : punissable seulement si un texte le prévoit.",
          visualSchema: FIG.iterCriminis,
          exercise: vraiFaux(
            `${C2}_p1_q5`,
            "Vrai ou faux : la tentative de n’importe quel délit est toujours punissable.",
            false,
            "La tentative de délit n’est punissable que si un texte le prévoit expressément ; la tentative de crime obéit à des conditions générales.",
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'exemple',
          stepBadge: 'Exemple',
          stepTheme: 'Dossier de fraude',
          stepTitle: 'Situer le début de l’exécution',
          paragraphText:
            "Dans un dossier de fraude :\n" +
            "• **Demander un devis**, créer une société : souvent préparatoire.\n" +
            "• **Envoyer un faux dossier** pour obtenir des fonds : peut marquer le début de l’exécution.\n" +
            "• **Tout dépend** du lien des actes avec l’infraction et de la raison de l’échec.",
          exercise: qcm(
            `${C2}_p1_q6`,
            "Une personne envoie à un financeur un dossier truqué pour obtenir une subvention, mais le financeur détecte la fraude et refuse. Comment analyser ce fait ?",
            [
              "Comme un commencement d’exécution manqué, à rapprocher de la tentative si le texte la punit",
              "Comme un simple acte préparatoire non punissable",
              "Comme une infraction consommée, puisque le dossier a été envoyé",
              "Comme un fait sans aucune conséquence pénale",
            ],
            0,
            "L’envoi du dossier vise directement la remise des fonds ; l’échec vient d’une cause extérieure. Si le texte punit la tentative, elle peut être retenue.",
          ),
        },
        relierStep(
          7,
          'l’infraction',
          "Chaque notion a sa place dans le raisonnement.\nAvant de continuer, vérifie que tu sais relier chaque notion à sa définition, de tête.",
          relier(
            `${C2}_p1_relier`,
            "Infraction : relie chaque notion à sa définition.",
            [
              ['Intention', 'Volonté et connaissance exigées par le texte'],
              ['Mobile', 'Raison personnelle de l’acte'],
              ['Acte préparatoire', 'En principe non punissable'],
              ['Tentative de délit', 'Punissable si un texte le prévoit'],
            ],
            "L’intention se prouve, le mobile s’explique ; la frontière entre préparation et tentative est le commencement d’exécution.",
          ),
        ),
      ],
    }),

    // ------------------------------------------------------------------------
    makePoint({
      id: `${C2}_p2`,
      order: 2,
      title: 'Auteurs, complices et délégation de pouvoirs',
      summary:
        "Distinguer l’auteur, l’instigateur et le complice, connaître la peine encourue par le complice, et apprécier la portée d’une délégation de pouvoirs.",
      conceptExplanation:
        "L’article 29 du Code pénal donne une définition large de l’auteur : celui qui réalise matériellement l’infraction, mais aussi certaines personnes qui participent à sa commission sans accomplir elles-mêmes le fait matériel. Notamment, est traité comme auteur celui qui, sciemment et sans équivoque, incite un tiers à commettre l’infraction par des instructions ou par les moyens prévus, même si l’infraction n’a été ni tentée ni commise. Celui qui ordonne sciemment une infraction n’est donc pas forcément un simple complice.\n\n" +
        "Le complice (article 30) ne prend pas une part directe à la réalisation, mais fournit sciemment un moyen ou aide l’auteur, directement ou indirectement, dans les actes qui préparent ou consomment le crime ou le délit. La complicité s’étend aux infractions qui en étaient une conséquence prévisible (article 31). Le complice encourt les mêmes peines que l’auteur (article 32), ce qui ne veut pas dire que le juge prononce exactement la même peine contre chacun.\n\n" +
        "Le rang occupé dans l’entreprise ne suffit pas à rendre quelqu’un responsable. Un directeur peut être personnellement impliqué ; un comptable peut avoir enregistré une opération sans connaître la fraude ; un tiers peut avoir sciemment fourni le moyen de la commettre. Pour chaque personne, il faut préciser ce qu’elle a fait et ce qu’elle savait.\n\n" +
        "La délégation de pouvoirs n’est pas une formule d’exonération universelle. On vérifie son objet, sa réalité, la compétence et les moyens du délégataire, l’implication personnelle du délégant, et si le régime de l’infraction permet de lui reconnaître l’effet invoqué. Produire un document intitulé « délégation » ne tranche pas ces questions.",
      keyRule:
        "Auteur = celui qui commet, mais aussi celui qui ordonne sciemment ; complice = celui qui aide ou fournit sciemment un moyen, et encourt les mêmes peines ; ni le rang ni un papier de délégation ne suffisent à établir ou écarter la responsabilité.",
      workedExample: {
        title: 'Répartir les responsabilités dans un montage',
        statement:
          "Le directeur général d’une société ordonne de verser un avantage indu à un agent public pour obtenir un marché. Le responsable financier, informé, fabrique une fausse facture de conseil pour justifier le paiement. Une assistante saisit le virement à partir d’un ordre apparemment régulier, sans connaître le montage.",
        methodSteps: [
          "Directeur général : il donne sciemment l’instruction ; il peut être auteur (instigation), et la corruption active est à examiner.",
          "Responsable financier : il fabrique volontairement une fausse facture ; faux en écriture de commerce et participation consciente à la corruption à examiner.",
          "Assistante : elle ignore le montage ; saisir un virement ne fait pas d’elle une complice.",
          "Société : sa responsabilité est à examiner si l’infraction a été commise pour son compte par un organe ou représentant.",
        ],
        conclusion:
          "Chaque personne est jugée sur ses actes et ce qu’elle savait : deux responsables, une personne non poursuivable, et une société dont la responsabilité est à vérifier.",
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Auteur',
          stepTheme: 'Définition large',
          stepTitle: 'Identifier l’auteur',
          paragraphText:
            "Le Code donne une définition large de l’auteur.\n" +
            "• **Celui qui réalise** matériellement l’infraction.\n" +
            "• **Celui qui incite** sciemment et sans équivoque un tiers à la commettre par des instructions, même si elle n’a été ni tentée ni commise.\n" +
            "• **Conséquence** : celui qui ordonne n’est pas forcément un simple complice.",
          exercise: vraiFaux(
            `${C2}_p2_q1`,
            "Vrai ou faux : un dirigeant qui ordonne sciemment à un employé de commettre une infraction peut être traité comme auteur, et non comme simple complice.",
            true,
            "L’incitation sciemment donnée par des instructions est traitée comme une forme de commission de l’infraction.",
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'definition',
          stepBadge: 'Complice',
          stepTheme: 'Aider sciemment',
          stepTitle: 'Définir la complicité',
          paragraphText:
            "Le complice ne réalise pas lui-même l’infraction.\n" +
            "• **Il fournit sciemment un moyen** ou aide l’auteur dans la préparation ou la consommation.\n" +
            "• **La complicité s’étend** aux infractions qui étaient une conséquence prévisible.\n" +
            "• **Le mot clé** : sciemment.",
          exercise: trou(
            `${C2}_p2_q2`,
            "Le complice est celui qui, sans réaliser lui-même l’infraction, fournit ___ un moyen ou aide l’auteur.",
            ['sciemment', 'par erreur', 'gratuitement', 'publiquement'],
            0,
            "La complicité suppose la connaissance : aider sans savoir ne suffit pas.",
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'propriete',
          stepBadge: 'Peine',
          stepTheme: 'Même peine encourue',
          stepTitle: 'Connaître la peine du complice',
          paragraphText:
            "Le complice encourt les mêmes peines que l’auteur.\n" +
            "• **Encourir** = être exposé au même maximum.\n" +
            "• **Prononcer** : le juge individualise ; il ne donne pas forcément la même peine à chacun.",
          exercise: qcm(
            `${C2}_p2_q3`,
            "Un complice et un auteur sont jugés pour la même escroquerie. Que prévoit la loi pour la peine ?",
            [
              "Ils encourent les mêmes peines, mais le juge peut prononcer des peines différentes",
              "Le complice encourt toujours la moitié de la peine de l’auteur",
              "Le juge doit prononcer exactement la même peine pour les deux",
              "Le complice n’encourt aucune peine",
            ],
            0,
            "Le complice encourt les mêmes peines que l’auteur ; la peine prononcée reste individualisée.",
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Le rang ne suffit pas',
          stepTitle: 'Ne pas déduire la responsabilité du poste',
          paragraphText:
            "Le poste occupé ne suffit pas.\n" +
            "• **Pour chaque personne** : qu’a-t-elle fait ? que savait-elle ?\n" +
            "• **Un comptable** peut enregistrer une opération sans connaître la fraude.\n" +
            "• **Un employé** qui exécute un ordre apparemment régulier sans savoir n’est pas complice.",
          visualSchema: FIG.participants,
          exercise: vraiFaux(
            `${C2}_p2_q4`,
            "Vrai ou faux : une assistante qui saisit un virement à partir d’un ordre apparemment régulier, sans connaître la fraude, est complice du seul fait de cette saisie.",
            false,
            "La complicité suppose une aide fournie sciemment ; sans connaissance du montage, la simple exécution matérielle ne suffit pas.",
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'methode',
          stepBadge: 'Délégation',
          stepTheme: 'Vérifier, pas présumer',
          stepTitle: 'Apprécier une délégation de pouvoirs',
          paragraphText:
            "Une délégation n’exonère pas automatiquement.\n" +
            "• **Vérifier** son objet, sa réalité, la compétence et les moyens du délégataire.\n" +
            "• **Examiner** l’implication personnelle du délégant.\n" +
            "• **Contrôler** que le régime de l’infraction admet l’effet invoqué.",
          visualSchema: FIG.delegation,
          exercise: qcm(
            `${C2}_p2_q5`,
            "Un dirigeant poursuivi produit un document intitulé « délégation de pouvoirs ». Que faut-il vérifier ?",
            [
              "L’objet et la réalité de la délégation, les moyens du délégataire et l’implication du dirigeant",
              "Seulement que le document porte une signature",
              "Rien : le document suffit à l’exonérer",
              "Seulement la date d’embauche du délégataire",
            ],
            0,
            "La délégation doit être réelle, précise, confiée à une personne compétente et dotée de moyens ; l’implication personnelle du délégant reste examinée.",
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'exemple',
          stepBadge: 'Exemple',
          stepTheme: 'Un montage',
          stepTitle: 'Analyser chaque participant',
          paragraphText:
            "Dans un montage frauduleux, on analyse chaque personne :\n" +
            "• **Celui qui ordonne** sciemment : auteur possible.\n" +
            "• **Celui qui fabrique** une fausse pièce en connaissance de cause : auteur d’un faux et participant conscient.\n" +
            "• **Celui qui exécute** sans savoir : pas de responsabilité pénale.",
          exercise: qcm(
            `${C2}_p2_q6`,
            "Un fournisseur extérieur établit, à la demande d’un dirigeant et en sachant qu’elle servira à masquer un paiement illicite, une facture pour une prestation jamais réalisée. Comment qualifier sa participation ?",
            [
              "Il fournit sciemment un moyen : sa complicité et le faux sont à examiner",
              "Il n’a aucune responsabilité, car il est extérieur à la société",
              "Il est automatiquement le seul auteur principal",
              "Sa responsabilité dépend uniquement du montant de la facture",
            ],
            0,
            "Le tiers qui fournit sciemment le moyen de l’infraction peut être complice ; la facture fictive peut aussi constituer un faux.",
          ),
        },
        relierStep(
          7,
          'les participants',
          "Chaque participant a un statut.\nAvant de continuer, vérifie que tu sais relier chaque personne à son statut, de tête.",
          relier(
            `${C2}_p2_relier`,
            "Participants : relie chaque situation à son statut.",
            [
              ['Réalise matériellement l’infraction', 'Auteur'],
              ['Ordonne sciemment l’infraction', 'Peut être traité comme auteur'],
              ['Fournit sciemment un moyen', 'Complice'],
              ['Exécute sans savoir', 'Pas de responsabilité pénale'],
            ],
            "La responsabilité dépend des actes et de la connaissance de chacun, pas de son rang.",
          ),
        ),
      ],
    }),

    // ------------------------------------------------------------------------
    makePoint({
      id: `${C2}_p3`,
      order: 3,
      title: 'La responsabilité pénale des personnes morales',
      summary:
        "Connaître les trois conditions de la responsabilité pénale d’une personne morale, son cumul avec celle des personnes physiques et la peine d’amende encourue.",
      conceptExplanation:
        "L’article 96 du Code pénal prévoit la responsabilité pénale des personnes morales, à l’exclusion de l’État et de ses démembrements, pour les infractions commises pour leur compte par leurs organes ou représentants. Trois conditions sont donc nécessaires : une infraction constituée ; l’intervention d’un organe (assemblée, conseil, dirigeant légal) ou d’un représentant ; un acte accompli pour le compte de la personne morale.\n\n" +
        "Cette responsabilité peut s’ajouter à celle des personnes physiques auteurs ou complices : poursuivre la société n’efface pas la responsabilité du dirigeant, et poursuivre le dirigeant ne dispense pas d’examiner celle de la société lorsque les conditions sont réunies.\n\n" +
        "Peine : l’amende est la seule peine principale prévue par cet article ; son montant maximal peut atteindre cinq fois celui encouru par une personne physique pour la même infraction. Les dispositions spéciales restent applicables.\n\n" +
        "Il faut identifier l’organe ou le représentant à l’origine des faits et établir que les actes ont été accomplis pour le compte de la personne morale. Le fait qu’un salarié ait utilisé un ordinateur professionnel ou que des fonds aient transité par le compte de la société ne suffit pas, à lui seul.",
      keyRule:
        "Une personne morale (hors État) répond des infractions commises pour son compte par ses organes ou représentants ; sa responsabilité se cumule avec celle des personnes physiques ; l’amende peut atteindre cinq fois celle d’une personne physique.",
      workedExample: {
        title: 'Calculer l’amende maximale d’une société',
        statement:
          "Pour une infraction, une personne physique encourt une amende maximale de 3 000 000 de francs CFA. L’infraction a été commise pour le compte d’une société par son gérant. Quelle amende maximale la société encourt-elle ?",
        methodSteps: [
          "Vérifier les trois conditions : infraction constituée, commise par un organe (le gérant), pour le compte de la société.",
          "Appliquer le plafond : jusqu’à cinq fois le maximum prévu pour une personne physique.",
          "5 × 3 000 000 = 15 000 000 de francs CFA.",
        ],
        conclusion:
          "La société encourt une amende pouvant aller jusqu’à 15 000 000 de francs CFA, sans que cela exclue la poursuite du gérant.",
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Personne morale',
          stepTheme: 'Trois conditions',
          stepTitle: 'Connaître les conditions de la responsabilité',
          paragraphText:
            "Une personne morale (sauf l’État et ses démembrements) est responsable si :\n" +
            "• **Une infraction** est constituée.\n" +
            "• **Elle est commise** par un organe ou un représentant.\n" +
            "• **Pour le compte** de la personne morale.",
          visualSchema: FIG.personneMorale,
          exercise: qcm(
            `${C2}_p3_q1`,
            "Laquelle de ces conditions n’est PAS exigée pour engager la responsabilité pénale d’une société ?",
            [
              "Que la société ait réalisé un bénéfice",
              "Qu’une infraction soit constituée",
              "Qu’elle soit commise par un organe ou un représentant",
              "Qu’elle soit commise pour le compte de la société",
            ],
            0,
            "Les trois conditions sont l’infraction, l’intervention d’un organe ou représentant et l’action pour le compte de la société ; le bénéfice n’en fait pas partie.",
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'propriete',
          stepBadge: 'Exclusion',
          stepTheme: 'Qui est exclu',
          stepTitle: 'Connaître l’exclusion de l’État',
          paragraphText:
            "La responsabilité pénale des personnes morales a une limite.\n" +
            "• **Exclus** : l’État et ses démembrements.\n" +
            "• **Concernées** : les sociétés commerciales, associations et autres personnes morales.",
          exercise: trou(
            `${C2}_p3_q2`,
            "La responsabilité pénale des personnes morales s’applique à toutes, à l’exclusion de l’___ et de ses démembrements.",
            ['État', 'entreprise', 'association', 'actionnaire'],
            0,
            "Le Code exclut l’État et ses démembrements ; les sociétés et associations peuvent être pénalement responsables.",
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'propriete',
          stepBadge: 'Cumul',
          stepTheme: 'Société et dirigeant',
          stepTitle: 'Cumuler les responsabilités',
          paragraphText:
            "Les responsabilités peuvent s’additionner.\n" +
            "• **La société** peut être poursuivie en même temps que le dirigeant auteur ou complice.\n" +
            "• **Poursuivre le dirigeant** ne dispense pas d’examiner la responsabilité de la société.",
          exercise: vraiFaux(
            `${C2}_p3_q3`,
            "Vrai ou faux : si la société est poursuivie pour une infraction commise pour son compte, son dirigeant auteur des faits ne peut plus être poursuivi.",
            false,
            "La responsabilité de la personne morale s’ajoute à celle des personnes physiques ; elle ne la remplace pas.",
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'methode',
          stepBadge: 'Amende',
          stepTheme: 'Jusqu’au quintuple',
          stepTitle: 'Calculer l’amende maximale',
          paragraphText:
            "L’amende est la seule peine principale prévue par l’article général.\n" +
            "• **Plafond** : jusqu’à cinq fois le maximum prévu pour une personne physique.\n" +
            "• **Les textes spéciaux** peuvent prévoir d’autres règles.",
          visualSchema: FIG.amende,
          exercise: qcm(
            `${C2}_p3_q4`,
            "Pour une infraction, une personne physique encourt une amende maximale de 2 000 000 de francs CFA. Quelle amende maximale encourt une société responsable de cette infraction, selon la règle générale ?",
            ['10 000 000 de francs CFA', '2 000 000 de francs CFA', '4 000 000 de francs CFA', '20 000 000 de francs CFA'],
            0,
            "Le maximum peut atteindre cinq fois celui d’une personne physique : 5 × 2 000 000 = 10 000 000 de francs CFA.",
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Indices insuffisants',
          stepTitle: 'Ne pas déduire automatiquement la responsabilité',
          paragraphText:
            "Certains faits ne suffisent pas à eux seuls.\n" +
            "• **Un salarié** a utilisé un ordinateur de l’entreprise.\n" +
            "• **Des fonds** ont transité par le compte de la société.\n" +
            "• **Il faut** identifier l’organe ou le représentant et prouver l’action pour le compte de la société.",
          exercise: vraiFaux(
            `${C2}_p3_q5`,
            "Vrai ou faux : dès qu’une somme détournée a transité par le compte bancaire d’une société, la responsabilité pénale de cette société est établie.",
            false,
            "Il faut prouver qu’un organe ou un représentant a agi pour le compte de la société ; le passage des fonds n’est qu’un indice.",
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'exemple',
          stepBadge: 'Exemple',
          stepTheme: 'Pour le compte de qui ?',
          stepTitle: 'Apprécier l’action pour le compte de la société',
          paragraphText:
            "L’action doit servir la personne morale.\n" +
            "• **Exemple** : un dirigeant verse un avantage indu pour que la société obtienne un marché : action pour son compte.\n" +
            "• **Contre-exemple** : un salarié détourne des fonds de la société pour lui-même : la société est victime, pas responsable.",
          exercise: qcm(
            `${C2}_p3_q6`,
            "Un salarié détourne à son profit personnel des fonds appartenant à son entreprise. Quel est le statut de l’entreprise ?",
            [
              "Elle est victime : l’infraction n’a pas été commise pour son compte",
              "Elle est automatiquement responsable pénalement",
              "Elle est complice du salarié",
              "Elle est coauteur de l’infraction",
            ],
            0,
            "L’acte a été accompli contre l’entreprise et au profit du salarié : la condition « pour le compte de la personne morale » fait défaut.",
          ),
        },
        relierStep(
          7,
          'les personnes morales',
          "Chaque condition compte.\nAvant de terminer, vérifie que tu sais relier chaque notion à sa règle, de tête.",
          relier(
            `${C2}_p3_relier`,
            "Personnes morales : relie chaque notion à sa règle.",
            [
              ['Organe ou représentant', 'Doit être à l’origine des faits'],
              ['Pour le compte de la société', 'L’acte doit la servir'],
              ['Amende maximale', 'Jusqu’à cinq fois celle d’une personne physique'],
              ['État et démembrements', 'Exclus de cette responsabilité'],
            ],
            "La personne morale répond des actes de ses organes accomplis pour son compte, en plus des personnes physiques.",
          ),
        ),
      ],
    }),
  ],
};
