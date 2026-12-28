import type { CurriculumChapter, PointVisualSchema } from '../../../../lib/curriculum/types';
import { makePoint, qcm, relier, relierStep, trou, vraiFaux } from '../entd_l2/_helpers';
import { chaines, etoile, matrice, processus } from '../entd_l2/_figures';

/**
 * Droit, Licence 1 (République démocratique du Congo) : Sociologie du droit, chapitre 1.
 * Texte entièrement réécrit pour KONAN (aucun nom d'enseignant ni d'université). Les articles cités ont été
 * comparés à la Constitution du 18 février 2006, révisée en 2011.
 */
const C1 = 'lmd_droit_l1_sociologie_ch1';

// Schémas dessinés par le code : ils reprennent la carte, sans résoudre la question.
// Badge neutre au lieu de celui des figures de maths.
const schema = (s: PointVisualSchema): PointVisualSchema => ({ ...s, type: 'custom_svg' });

const FIG = {
  ecritVecu: schema(chaines(
    'La règle écrite et la vie réelle',
    'À gauche, ce que dit le texte. À droite, ce que l’on observe. Le sociologue du droit étudie la distance entre les deux.',
    ['Droit positif (écrit)', 'Droit vivant (vécu)'],
    [
      ['La Constitution garantit\nl’école primaire gratuite', 'Des parents disent payer\nencore des frais'],
      ['Le Code de la route\nimpose le casque', 'Des motards roulent\nsans casque'],
      ['La loi prévoit un\ntribunal pour les litiges', 'Des familles règlent\nle conflit chez le chef'],
    ],
    ['blue', 'orange'],
  )),
  revolutions: schema(etoile(
    'Trois révolutions, une science nouvelle',
    'La sociologie naît quand la société change très vite. Trois bouleversements se croisent en Europe.',
    'Naissance de\nla sociologie',
    [
      { label: 'Politique\nla Révolution française', color: 'orange' },
      { label: 'Économique\nla révolution industrielle', color: 'green' },
      { label: 'Intellectuelle\nla confiance dans la science', color: 'violet' },
    ],
  )),
  fonctions: matrice(
    'À quoi sert le droit ?',
    'Quatre grandes fonctions du droit dans la société. Une même règle peut en remplir plusieurs à la fois.',
    {
      topLeft: { title: 'Régler les conduites', items: ['dire ce qui est permis', 'dire ce qui est interdit'], color: 'blue' },
      topRight: { title: 'Protéger', items: ['droits et libertés', 'recours en cas d’atteinte'], color: 'green' },
      bottomLeft: { title: 'Apaiser les conflits', items: ['procès, médiation', 'pas de vengeance privée'], color: 'violet' },
      bottomRight: { title: 'Chercher la justice', items: ['égalité devant la loi', 'lutte contre les discriminations'], color: 'orange' },
    },
  ),
  troisQuestions: schema(chaines(
    'Trois regards sur le même droit',
    'Le juriste, le philosophe et le sociologue regardent le même objet, mais ne posent pas la même question.',
    ['Qui ?', 'Sa question'],
    [
      ['Le juriste', 'Quid juris ?\nQue dit la règle ?'],
      ['Le philosophe', 'Quid jus ?\nQu’est-ce que le droit ?'],
      ['Le sociologue', 'Quid facti ?\nQue se passe-t-il en fait ?'],
    ],
    ['blue', 'violet'],
  )),
  dimensions: processus(
    'La vie d’une règle de droit',
    'La sociologie du droit suit la règle à chaque étape de sa vie. À chaque étape correspond une question.',
    {
      direction: 'vertical',
      steps: [
        { label: 'Genèse', sublabel: 'comment et sous quelles pressions la règle est-elle née ?', kind: 'start', color: 'blue' },
        { label: 'Légitimité', sublabel: 'la population l’accepte-t-elle comme juste ?', kind: 'process', color: 'violet' },
        { label: 'Application', sublabel: 'est-elle vraiment mise en œuvre sur le terrain ?', kind: 'process', color: 'orange' },
        { label: 'Effets', sublabel: 'qu’a-t-elle changé dans la société ?', kind: 'end', color: 'green' },
      ],
    },
  ),
};

// ==========================================================================
// CHAPITRE 1 : LE DROIT ET LA SOCIÉTÉ
// ==========================================================================
export const SOCIOLOGIE_DROIT_CH1: CurriculumChapter = {
  id: C1,
  subjectId: 'lmd_sociologie_droit',
  gradeLevel: 'lmd_droit_l1',
  order: 1,
  title: 'Chapitre 1 — Le droit et la société',
  summary:
    "Comprendre pourquoi toute société a du droit, distinguer le droit écrit du droit vécu, savoir ce qu’étudie la sociologie, définir le droit et ses fonctions, puis situer la sociologie du droit et ses fondateurs.",
  contentVersion: 2,
  source: 'Droit L1 — Sociologie du droit, introduction',
  points: [
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C1}_p1`,
      order: 1,
      title: 'Droit écrit et droit vécu',
      summary:
        "Expliquer l’adage « Ubi societas, ibi jus », distinguer le droit positif du droit vivant et repérer l’écart entre un texte et la pratique.",
      conceptExplanation:
        "Dès que des personnes vivent ensemble, elles se donnent des règles. L’adage latin « Ubi societas, ibi jus » le résume : là où il y a une société, il y a du droit. Une personne seule sur une île n’a personne à respecter ni à qui réclamer quelque chose ; à deux, il faut déjà savoir à qui appartient la pirogue. Comme dans un match de football, il faut des règles du jeu et un arbitre.\n\n" +
        "L’inverse n’est pas vrai. Jean Carbonnier rappelle que tout ce qui est juridique est social, mais que tout ce qui est social n’est pas juridique. Saluer les anciens ou partager un repas sont des usages : aucun tribunal ne les impose.\n\n" +
        "Le droit positif est l’ensemble des règles en vigueur dans un pays à un moment donné : Constitution, lois, codes, décisions des juges. Il s’impose à tous. Le droit vivant, ou droit vécu, est le droit tel que les gens le comprennent, l’appliquent, le contournent ou le remplacent dans la vie de tous les jours. Cette idée vient du juriste Eugen Ehrlich, qui écrit en 1913 que le centre de gravité du développement du droit ne se trouve ni dans la loi, ni dans la science juridique, ni dans les décisions des juges, mais dans la société elle-même.\n\n" +
        "Entre les deux, il existe souvent un écart. L’article 43 de la Constitution de la République démocratique du Congo prévoit que l’enseignement primaire est obligatoire et gratuit dans les établissements publics. Le juriste cite le texte. Le sociologue du droit va plus loin : il se rend dans les écoles, interroge les parents et mesure ce qui est vraiment appliqué. Constater un écart ne supprime pas la règle : elle reste en vigueur.",
      keyRule:
        "Le droit positif est ce que disent les textes en vigueur ; le droit vivant est ce que les gens font vraiment. La sociologie du droit étudie l’écart entre les deux.",
      workedExample: {
        title: 'Un devoir sur l’école gratuite',
        statement:
          "L’article 43 de la Constitution de la RDC prévoit que l’enseignement primaire est obligatoire et gratuit dans les établissements publics. Dans une école publique, une enquête montre que 6 parents sur 10 disent avoir payé des frais cette année. Analyse la situation du point de vue de la sociologie du droit.",
        methodSteps: [
          "Droit positif : citer la règle en vigueur, l’article 43, qui garantit la gratuité.",
          "Droit vivant : décrire la pratique observée, 6 parents sur 10 disent avoir payé.",
          "Écart : la règle existe, mais elle n’est pas entièrement appliquée dans cette école.",
          "Causes à chercher : manque de moyens, retard des salaires, parents mal informés de leurs droits, absence de contrôle.",
        ],
        conclusion:
          "La règle reste valable, mais son application est incomplète. Le sociologue du droit ne s’arrête pas au texte : il cherche pourquoi la pratique s’en éloigne.",
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Idée de départ',
          stepTheme: 'Pas de société sans droit',
          stepTitle: 'Comprendre « Ubi societas, ibi jus »',
          paragraphText:
            "**Ubi societas, ibi jus** : là où il y a une société, il y a du droit.\n" +
            "• **Seul sur une île**, tu n’as besoin d’aucune règle envers les autres.\n" +
            "• **À plusieurs**, il faut savoir qui possède quoi et qui décide en cas de dispute.\n" +
            "• **Comme au football** : des règles du jeu et un arbitre.",
          exercise: qcm(
            `${C1}_p1_q1`,
            "Que signifie l’adage latin « Ubi societas, ibi jus » ?",
            [
              "Là où il y a une société, il y a du droit",
              "Nul n’est censé ignorer la loi",
              "La loi la plus récente remplace l’ancienne",
              "Le juge doit toujours suivre la coutume",
            ],
            0,
            "« Societas » désigne la société et « jus » le droit : tout groupe humain organisé produit des règles.",
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Social ≠ juridique',
          stepTitle: 'Tout ce qui est social n’est pas du droit',
          paragraphText:
            "Jean Carbonnier donne une règle simple, à sens unique.\n" +
            "• **Tout ce qui est juridique est social** : le droit n’existe que dans une société.\n" +
            "• **Tout ce qui est social n’est pas juridique** : offrir à boire à un visiteur est un usage, pas une obligation légale.",
          exercise: qcm(
            `${C1}_p1_q2`,
            "Laquelle de ces situations est un fait social, mais PAS un fait juridique ?",
            [
              "Saluer ses voisins le matin",
              "Signer un contrat de location",
              "Se marier devant l’officier de l’état civil",
              "Payer une amende au tribunal",
            ],
            0,
            "Le salut est une règle de politesse : l’oublier peut vexer, mais aucun tribunal ne le sanctionne. Le contrat, le mariage civil et l’amende produisent des effets de droit.",
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Le droit en vigueur',
          stepTitle: 'Définir le droit positif',
          paragraphText:
            "Le **droit positif** est le droit « posé », c’est-à-dire en vigueur dans un pays, à un moment donné.\n" +
            "• **Où le trouver** : Constitution, lois, codes, traités, décisions des juges.\n" +
            "• **Pour qui** : citoyens, entreprises et autorités publiques doivent le respecter.\n" +
            "• **Attention** : ici, « positif » ne veut pas dire « bon ».",
          exercise: trou(
            `${C1}_p1_q3`,
            "L’ensemble des règles en vigueur dans un pays à un moment donné s’appelle le droit ___.",
            ['positif', 'naturel', 'moral', 'vécu'],
            0,
            "« Positif » vient de « posé » : c’est le droit établi et applicable aujourd’hui, qu’on le trouve juste ou non.",
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Le droit dans la vie',
          stepTitle: 'Définir le droit vivant',
          paragraphText:
            "Le **droit vivant**, ou droit vécu, est le droit tel que les gens le pratiquent.\n" +
            "• **Il se voit** dans les habitudes, les arrangements, les traditions.\n" +
            "• **Il peut suivre** le texte, le compléter ou s’en éloigner.",
          visualSchema: FIG.ecritVecu,
          exercise: qcm(
            `${C1}_p1_q4`,
            "Dans un village, deux familles se disputent une parcelle. Au lieu d’aller au tribunal, elles suivent la décision du chef coutumier. Que montre surtout cette pratique ?",
            [
              "Le droit vivant, tel que les habitants le pratiquent",
              "La disparition de la loi foncière",
              "Une décision de la Cour constitutionnelle",
              "L’absence totale de règles dans le village",
            ],
            0,
            "Les habitants suivent bien une règle, mais ils la prennent dans leurs usages : c’est du droit vécu. La loi, elle, existe toujours.",
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'exemple',
          stepBadge: 'Exemple',
          stepTheme: 'L’écart entre les deux',
          stepTitle: 'Repérer l’écart entre le texte et la pratique',
          paragraphText:
            "En RDC, l’**article 43** de la Constitution prévoit l’école primaire publique obligatoire et gratuite.\n" +
            "• **Le juriste** cite l’article.\n" +
            "• **Le sociologue du droit** va dans les écoles et demande aux parents ce qu’ils ont payé.\n" +
            "• **Un écart** ne supprime pas la règle : elle reste en vigueur.",
          exercise: vraiFaux(
            `${C1}_p1_q5`,
            "Vrai ou faux : une règle de la Constitution mal appliquée dans certaines écoles reste quand même une règle en vigueur.",
            true,
            "Une mauvaise application ne fait pas disparaître le texte. Le parent peut toujours l’invoquer ; le sociologue, lui, cherche pourquoi il est mal appliqué.",
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'propriete',
          stepBadge: 'Auteur',
          stepTheme: 'Eugen Ehrlich, 1913',
          stepTitle: 'Retenir l’idée d’Ehrlich',
          paragraphText:
            "**Eugen Ehrlich** est un juriste. Son livre de **1913** porte le nom de « sociologie du droit ».\n" +
            "• **Sa thèse** : le droit se développe d’abord dans la société elle-même.\n" +
            "• **Ensuite seulement** viennent les lois, les livres de droit et les jugements.",
          exercise: qcm(
            `${C1}_p1_q6`,
            "Pour Eugen Ehrlich, où se trouve le centre de gravité du développement du droit ?",
            [
              "Dans la société elle-même",
              "Dans les lois votées par le parlement",
              "Dans les décisions des juges",
              "Dans les livres des professeurs de droit",
            ],
            0,
            "Ehrlich écarte la législation, la science juridique et la jurisprudence : pour lui, le droit évolue d’abord dans la vie sociale.",
          ),
        },
        relierStep(
          7,
          'le droit écrit et le droit vécu',
          "Quatre expressions reviennent sans cesse dans ce cours.\nVérifie que tu peux donner leur sens de tête.",
          relier(
            `${C1}_p1_relier`,
            "Sociologie du droit : relie chaque expression à son sens.",
            [
              ['Droit positif', 'Les règles en vigueur dans un pays'],
              ['Droit vivant', 'Le droit tel que les gens le pratiquent'],
              ['Ubi societas, ibi jus', 'Pas de société sans droit'],
              ['Usage social', 'Une habitude que le tribunal n’impose pas'],
            ],
            "Le droit positif se lit dans les textes ; le droit vivant s’observe sur le terrain.",
          ),
        ),
      ],
    }),

    // ------------------------------------------------------------------------
    makePoint({
      id: `${C1}_p2`,
      order: 2,
      title: 'La sociologie : étudier la société',
      summary:
        "Expliquer la naissance de la sociologie, définir le fait social selon Durkheim et l’activité sociale selon Weber.",
      conceptExplanation:
        "La sociologie est la science qui étudie la société : les groupes, les institutions, les comportements et les relations entre les personnes. Elle naît au XIXe siècle, quand trois bouleversements se croisent en Europe : une révolution politique (la Révolution française de 1789), une révolution économique (la révolution industrielle) et une révolution intellectuelle (la confiance dans la raison et dans la science). Les anciennes explications ne suffisent plus : on veut comprendre comment la société fonctionne et pourquoi elle change.\n\n" +
        "Auguste Comte popularise le mot « sociologie » en 1839. Il veut étudier les faits sociaux comme on étudie la nature, par l’observation : c’est l’esprit « positif ».\n\n" +
        "Émile Durkheim donne à cette science son objet : le fait social. Dans Les Règles de la méthode sociologique (1895), il décrit des manières d’agir, de penser et de sentir extérieures à l’individu et capables de s’imposer à lui. La langue, la monnaie, le mariage ou la règle de droit existaient avant toi et te contraignent : si tu ne les respectes pas, tu rencontres une résistance ou une sanction. Pour Durkheim, la société est plus que l’addition des individus.\n\n" +
        "Max Weber part de l’autre côté : de la personne qui agit. La sociologie doit comprendre par interprétation l’activité sociale, c’est-à-dire une action à laquelle la personne donne un sens et qui tient compte du comportement des autres, puis en expliquer les effets. Les deux approches se complètent : Durkheim regarde ce qui s’impose à nous, Weber regarde le sens que nous donnons à nos actes.",
      keyRule:
        "Un fait social est collectif, extérieur à l’individu et contraignant. Durkheim explique par ce qui s’impose à nous, Weber par le sens que nous donnons à nos actes.",
      workedExample: {
        title: 'La dot est-elle un fait social ?',
        statement:
          "Dans de nombreuses familles congolaises, la famille du fiancé remet une dot à celle de la fiancée avant le mariage. Montre, avec les critères de Durkheim, que la dot est un fait social.",
        methodSteps: [
          "Collectif : la pratique est partagée par un grand nombre de familles, pas par une seule personne.",
          "Extérieur : elle existait avant la naissance des fiancés ; ils ne l’ont pas inventée.",
          "Contraignant : celui qui refuse s’expose à des reproches, au refus de la famille, parfois à un conflit.",
          "Regard de Weber en complément : demander aux familles quel sens elles donnent à la dot (respect, alliance, honneur).",
        ],
        conclusion:
          "La dot réunit les trois critères : c’est un fait social. L’approche de Weber complète l’analyse en cherchant ce qu’elle signifie pour ceux qui la pratiquent.",
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Naissance',
          stepTheme: 'Trois révolutions',
          stepTitle: 'Savoir pourquoi la sociologie est née',
          paragraphText:
            "La **sociologie** étudie les groupes, les institutions et les relations entre les personnes. Elle naît au XIXe siècle, après trois révolutions.\n" +
            "• **Politique** : la Révolution française.\n" +
            "• **Économique** : la révolution industrielle.\n" +
            "• **Intellectuelle** : la confiance dans la raison et la science.",
          visualSchema: FIG.revolutions,
          exercise: qcm(
            `${C1}_p2_q1`,
            "Au XIXe siècle, des paysans quittent en masse les campagnes européennes pour travailler dans les usines des villes. À quelle révolution ce changement appartient-il ?",
            [
              "La révolution économique et industrielle",
              "La révolution politique",
              "La révolution intellectuelle",
              "La révolution numérique",
            ],
            0,
            "Le passage du travail des champs à l’usine est le cœur de la révolution industrielle, l’un des trois bouleversements qui ont fait naître la sociologie.",
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'propriete',
          stepBadge: 'Auteur',
          stepTheme: 'Auguste Comte',
          stepTitle: 'Situer Auguste Comte',
          paragraphText:
            "**Auguste Comte** popularise le mot « sociologie » en 1839.\n" +
            "• **Son idée** : étudier la société comme on étudie la nature.\n" +
            "• **Son outil** : l’observation des faits, pas la croyance. Il appelle cela l’esprit **positif**.",
          exercise: vraiFaux(
            `${C1}_p2_q2`,
            "Vrai ou faux : pour Auguste Comte, on peut étudier la société de façon scientifique, en observant des faits.",
            true,
            "C’est tout son projet : appliquer à la société la méthode des sciences, fondée sur l’observation.",
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Durkheim et le fait social',
          stepTitle: 'Définir le fait social',
          paragraphText:
            "Pour **Émile Durkheim**, un **fait social** a trois caractères.\n" +
            "• **Collectif** : il est partagé par un groupe.\n" +
            "• **Extérieur** : il existait avant toi, comme la langue ou la monnaie.\n" +
            "• **Contraignant** : si tu t’en écartes, tu rencontres une résistance ou une sanction.",
          exercise: trou(
            `${C1}_p2_q3`,
            "Un fait social s’impose à l’individu et entraîne une réaction si on ne le respecte pas : on dit qu’il est ___.",
            ['contraignant', 'individuel', 'naturel', 'facultatif'],
            0,
            "La contrainte peut être une sanction du tribunal, mais aussi une moquerie, un reproche ou une exclusion du groupe.",
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Tester les trois caractères',
          stepTitle: 'Reconnaître un fait social',
          paragraphText:
            "Devant un exemple, pose trois questions.\n" +
            "• **Est-ce partagé** par un groupe ?\n" +
            "• **Est-ce que cela existait** avant la personne ?\n" +
            "• **Que se passe-t-il** si elle refuse ?\n" +
            "Trois réponses positives : c’est un fait social.",
          exercise: qcm(
            `${C1}_p2_q4`,
            "Lequel de ces exemples est un fait social au sens de Durkheim ?",
            [
              "Porter une tenue de deuil aux funérailles d’un proche",
              "Rêver d’un ami pendant la nuit",
              "Avoir faim avant le repas de midi",
              "Préférer en secret la couleur verte",
            ],
            0,
            "La tenue de deuil est partagée, elle existait avant nous et celui qui l’ignore s’attire des reproches. Un rêve, la faim ou un goût secret ne viennent pas d’une règle du groupe.",
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'definition',
          stepBadge: 'Auteur',
          stepTheme: 'Max Weber',
          stepTitle: 'Comprendre l’approche de Max Weber',
          paragraphText:
            "**Max Weber** part de la personne qui agit.\n" +
            "• **Activité sociale** : une action qui a un sens pour son auteur et qui tient compte des autres.\n" +
            "• **Le travail du sociologue** : comprendre ce sens, puis expliquer les effets de l’action.",
          exercise: qcm(
            `${C1}_p2_q5`,
            "Un sociologue veut savoir pourquoi des commerçantes refusent d’aller au tribunal. Il leur demande ce que ce tribunal représente pour elles. De quel auteur suit-il l’approche ?",
            ["Max Weber", "Auguste Comte", "Eugen Ehrlich", "Jean Carbonnier"],
            0,
            "Chercher le sens que les personnes donnent à leur conduite, c’est la démarche compréhensive de Max Weber.",
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Plus qu’une addition',
          stepTitle: 'La société n’est pas une simple addition',
          paragraphText:
            "Pour Durkheim, la société est une réalité à part.\n" +
            "• **Les personnes passent**, les institutions restent : l’école, le mariage, le tribunal.\n" +
            "• **Un groupe** a des règles qu’aucun membre n’a inventées seul.",
          exercise: vraiFaux(
            `${C1}_p2_q6`,
            "Vrai ou faux : pour Durkheim, il suffit d’étudier chaque individu séparément pour comprendre toute la société.",
            false,
            "La société est plus que la somme de ses membres : elle a ses propres règles et institutions, qui durent plus longtemps que les personnes.",
          ),
        },
        relierStep(
          7,
          'les fondateurs de la sociologie',
          "Ces noms reviennent à chaque examen de sociologie du droit.\nAssocie chacun à son idée principale.",
          relier(
            `${C1}_p2_relier`,
            "Sociologie : relie chaque auteur ou notion à son idée.",
            [
              ['Auguste Comte', 'Étudier la société par l’observation'],
              ['Émile Durkheim', 'Le fait social s’impose à l’individu'],
              ['Max Weber', 'Comprendre le sens donné aux actes'],
              ['Révolution industrielle', 'Un des changements qui l’ont fait naître'],
            ],
            "Comte lance la science, Durkheim lui donne son objet, Weber lui donne une méthode de compréhension.",
          ),
        ),
      ],
    }),

    // ------------------------------------------------------------------------
    makePoint({
      id: `${C1}_p3`,
      order: 3,
      title: 'Le droit : définition et fonctions',
      summary:
        "Définir la règle de droit et ses caractères, distinguer le droit objectif des droits subjectifs et expliquer les grandes fonctions du droit.",
      conceptExplanation:
        "Le droit est l’ensemble des règles qui organisent la vie en société et dont le respect est assuré, au besoin, par l’autorité publique. C’est cette sanction organisée par l’État qui le distingue de la politesse ou de la morale.\n\n" +
        "La règle de droit a quatre caractères. Elle est générale et impersonnelle : elle vise toutes les personnes placées dans la même situation, sans nommer quelqu’un. Elle est abstraite : elle décrit une situation type (« toute personne qui… »). Elle est obligatoire : ce n’est pas un conseil. Elle est sanctionnée par l’autorité publique : amende, prison, nullité, réparation.\n\n" +
        "Le mot « droit » a deux sens. Au singulier, le droit objectif est l’ensemble des règles. Au pluriel, les droits subjectifs sont les prérogatives que ces règles donnent à une personne : le droit de propriété, le droit de vote, le droit à un salaire.\n\n" +
        "Le droit remplit plusieurs fonctions : il règle les conduites, protège les droits et les libertés, apaise les conflits en remplaçant la vengeance par le procès ou la médiation, et cherche plus de justice, notamment par l’égalité devant la loi. Il exprime aussi les valeurs d’une société.\n\n" +
        "Une règle de droit n’est ni vraie ni fausse, car elle ne décrit pas le monde : elle dit ce qui doit être fait. On peut en revanche la juger efficace ou non, juste ou injuste. Une vieille formule romaine conservée au Digeste le rappelle : « Jus est ars boni et aequi », le droit est l’art du bon et de l’équitable. L’équité invite à tenir compte des situations concrètes, car une règle identique pour tous peut parfois produire un résultat injuste.",
      keyRule:
        "Une règle de droit est générale, abstraite, obligatoire et sanctionnée par l’autorité publique. Elle dit ce qui doit être, pas ce qui est.",
      workedExample: {
        title: 'Règle de droit ou simple règle sociale ?',
        statement:
          "Compare deux règles : (1) « Tout employeur doit payer le salaire convenu à son travailleur » ; (2) « Il faut céder sa place à une personne âgée dans le bus ». Laquelle est une règle de droit ?",
        methodSteps: [
          "Générale et abstraite ? La règle 1 vise tout employeur ; la règle 2 vise tout passager. Les deux passent ce test.",
          "Obligatoire ? La règle 1 est imposée par la loi ; la règle 2 est une attente de politesse.",
          "Sanction publique ? Pour la règle 1, le travailleur peut saisir la justice ; pour la règle 2, on risque seulement des regards et des reproches.",
        ],
        conclusion:
          "La règle 1 est une règle de droit, la règle 2 est une règle de politesse. C’est la sanction organisée par l’autorité publique qui fait la différence.",
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Ce qu’est le droit',
          stepTitle: 'Définir le droit',
          paragraphText:
            "Le **droit** est l’ensemble des règles qui organisent la vie en société et que l’autorité publique fait respecter.\n" +
            "• **La politesse** : on risque un reproche.\n" +
            "• **La morale** : on risque le remords.\n" +
            "• **Le droit** : on risque une sanction organisée par l’État.",
          exercise: qcm(
            `${C1}_p3_q1`,
            "Qu’est-ce qui distingue surtout une règle de droit d’une règle de politesse ?",
            [
              "La sanction organisée par l’autorité publique",
              "Le fait qu’elle soit connue de tous",
              "Le fait qu’elle soit très ancienne",
              "Le fait qu’elle concerne plusieurs personnes",
            ],
            0,
            "Une règle de politesse peut aussi être ancienne, connue et partagée ; mais aucun tribunal ne la fait respecter.",
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'propriete',
          stepBadge: 'Caractères',
          stepTheme: 'Quatre caractères',
          stepTitle: 'Retenir les caractères de la règle de droit',
          paragraphText:
            "• **Générale** : elle vise tous ceux qui sont dans la même situation, sans nommer personne.\n" +
            "• **Abstraite** : elle décrit une situation type, « toute personne qui… ».\n" +
            "• **Obligatoire** : ce n’est pas un conseil.\n" +
            "• **Sanctionnée** : amende, prison, réparation, nullité.",
          exercise: qcm(
            `${C1}_p3_q2`,
            "Un texte dit : « Monsieur K., habitant de la rue du Marché, devra payer 50 000 francs. » Quel caractère de la règle de droit manque-t-il à ce texte ?",
            ["La généralité", "La forme écrite", "La précision du montant", "L’ancienneté"],
            0,
            "Le texte vise une seule personne désignée : c’est une décision individuelle, pas une règle générale et impersonnelle.",
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Un mot, deux sens',
          stepTitle: 'Distinguer le droit et les droits',
          paragraphText:
            "• **Le droit objectif** (au singulier) : l’ensemble des règles.\n" +
            "• **Les droits subjectifs** (au pluriel) : ce que ces règles permettent à une personne de faire ou d’exiger. Exemples : voter, être propriétaire, recevoir son salaire.",
          exercise: trou(
            `${C1}_p3_q3`,
            "Une citoyenne utilise son droit de vote : c’est un droit ___.",
            ['subjectif', 'objectif', 'romain', 'coutumier'],
            0,
            "Le droit de vote appartient à une personne, le « sujet » de droit : c’est donc un droit subjectif, reconnu par le droit objectif.",
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'propriete',
          stepBadge: 'Fonctions',
          stepTheme: 'À quoi sert le droit',
          stepTitle: 'Expliquer les fonctions du droit',
          paragraphText:
            "Le droit sert surtout à quatre choses : **régler les conduites**, **protéger** les personnes, **apaiser les conflits** et **chercher la justice**.\n" +
            "Une même règle peut remplir plusieurs fonctions.",
          visualSchema: FIG.fonctions,
          exercise: qcm(
            `${C1}_p3_q4`,
            "Deux voisins en colère acceptent de porter leur dispute devant le juge au lieu de se battre. Quelle fonction du droit voit-on d’abord ici ?",
            [
              "Apaiser les conflits",
              "Augmenter les impôts",
              "Punir les deux voisins",
              "Remplacer la coutume",
            ],
            0,
            "Le procès remplace la bagarre et la vengeance : le droit pacifie la relation entre les deux voisins.",
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Ni vraie ni fausse',
          stepTitle: 'Juger une règle avec les bons mots',
          paragraphText:
            "« L’eau bout » décrit un fait : on peut dire si c’est vrai. Une règle de droit, elle, dit ce qui **doit être fait**.\n" +
            "• **On ne dit pas** : cette loi est fausse.\n" +
            "• **On peut dire** : cette loi est injuste, inefficace ou mal appliquée.",
          exercise: vraiFaux(
            `${C1}_p3_q5`,
            "Vrai ou faux : une règle de droit peut être jugée juste ou injuste, mais elle n’est ni vraie ni fausse.",
            true,
            "Une règle ne décrit pas la réalité, elle commande une conduite. On discute donc de sa justice et de son efficacité, pas de sa vérité.",
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'exemple',
          stepBadge: 'Équité',
          stepTheme: 'Le bon et l’équitable',
          stepTitle: 'Comprendre le rôle de l’équité',
          paragraphText:
            "Le Digeste, un grand recueil romain, dit : **« Jus est ars boni et aequi »**, le droit est l’art du bon et de l’équitable.\n" +
            "• **Égalité** : la même règle pour tous.\n" +
            "• **Équité** : tenir compte de la situation de chacun, pour éviter un résultat injuste.",
          exercise: qcm(
            `${C1}_p3_q6`,
            "Un examen dure 2 heures pour tous. L’université accorde 30 minutes de plus à une étudiante malvoyante. Quelle idée justifie cette décision ?",
            [
              "L’équité, qui tient compte de sa situation",
              "Le hasard, qui choisit les candidats",
              "La désuétude, qui fait oublier la règle",
              "La sanction, qui punit une faute",
            ],
            0,
            "Un temps identique la désavantagerait. L’équité adapte la règle à sa situation pour que ses chances soient vraiment égales.",
          ),
        },
        relierStep(
          7,
          'la définition du droit',
          "Avant de passer à la sociologie du droit, assure-toi que ces quatre mots sont clairs pour toi.",
          relier(
            `${C1}_p3_relier`,
            "Définition du droit : relie chaque terme à son sens.",
            [
              ['Droit objectif', 'L’ensemble des règles'],
              ['Droit subjectif', 'Ce qu’une personne peut exiger'],
              ['Règle générale', 'Elle vise tous, sans nommer personne'],
              ['Équité', 'Tenir compte de la situation de chacun'],
            ],
            "Le droit objectif donne des droits subjectifs ; l’équité aide à appliquer la règle de façon juste.",
          ),
        ),
      ],
    }),

    // ------------------------------------------------------------------------
    makePoint({
      id: `${C1}_p4`,
      order: 4,
      title: 'La sociologie du droit : ce qu’elle étudie',
      summary:
        "Distinguer les questions du juriste, du philosophe et du sociologue, situer les fondateurs et connaître les quatre dimensions étudiées.",
      conceptExplanation:
        "Trois disciplines regardent le droit et chacune pose sa question. Le juriste demande « Quid juris ? » : que dit la règle en vigueur ? Le philosophe demande « Quid jus ? » : qu’est-ce que le droit, qu’est-ce que la justice ? Le sociologue du droit demande « Quid facti ? » : que se passe-t-il en fait ?\n\n" +
        "La sociologie du droit étudie les relations entre le droit et la société, dans les deux sens. La société agit sur le droit : des besoins, des conflits et des valeurs font naître ou changer les règles. Le droit agit sur la société : il modifie les conduites et les rapports de pouvoir.\n\n" +
        "Elle a une double origine. Des juristes, comme Eugen Ehrlich ou Jean Carbonnier, ont utilisé les sciences sociales pour mieux comprendre leur propre matière. Des sociologues, comme Émile Durkheim ou Max Weber, ont vu dans le droit une clé pour comprendre la société.\n\n" +
        "Pour Durkheim, le droit reflète les valeurs du groupe et entretient la solidarité entre ses membres. Weber s’intéresse au lien entre droit, pouvoir et légitimité : dans les États modernes, on obéit parce que l’autorité s’exerce selon des lois établies ; c’est la légitimité rationnelle-légale. Plus tard, Niklas Luhmann décrit le droit comme un système social qui fonctionne selon ses propres règles et distingue le légal de l’illégal, tout en restant en contact avec la politique ou l’économie.\n\n" +
        "On peut étudier une règle sous quatre dimensions : sa genèse (comment elle naît), sa légitimité (est-elle acceptée comme juste ?), son application (est-elle mise en œuvre ?) et ses effets (que change-t-elle ?).",
      keyRule:
        "Le juriste demande ce que dit la règle, le philosophe ce qu’est le droit, le sociologue du droit ce qui se passe en fait.",
      workedExample: {
        title: 'Étudier une loi sous quatre dimensions',
        statement:
          "Un pays adopte une loi qui interdit les sacs en plastique. Deux ans après, on en trouve encore sur les marchés. Quelles questions pose la sociologie du droit ?",
        methodSteps: [
          "Genèse : qui a demandé cette loi ? Des habitants touchés par les inondations, des associations, des entreprises ?",
          "Légitimité : les vendeuses et les clients la trouvent-ils juste et utile ?",
          "Application : y a-t-il des contrôles ? Les sacs de remplacement sont-ils disponibles et abordables ?",
          "Effets : y a-t-il moins de déchets dans les caniveaux ? Un commerce clandestin est-il apparu ?",
        ],
        conclusion:
          "Le juriste s’arrêterait à l’interdiction. Le sociologue du droit suit la loi de sa naissance à ses effets et explique pourquoi elle est, ou non, respectée.",
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Trois regards',
          stepTheme: 'Juris, jus, facti',
          stepTitle: 'Distinguer trois questions sur le droit',
          paragraphText:
            "• **Quid juris ?** Que dit la règle ? C’est la question du juriste.\n" +
            "• **Quid jus ?** Qu’est-ce que le droit ? C’est la question du philosophe.\n" +
            "• **Quid facti ?** Que se passe-t-il en fait ? C’est la question du sociologue du droit.",
          visualSchema: FIG.troisQuestions,
          exercise: qcm(
            `${C1}_p4_q1`,
            "Une chercheuse passe un mois dans un tribunal pour voir combien de temps durent vraiment les procès. Quelle question pose-t-elle ?",
            ["Quid facti ?", "Quid juris ?", "Quid jus ?", "Aucune question sur le droit"],
            0,
            "Elle observe la réalité du tribunal, pas le contenu des textes ni l’idée de justice : c’est la question du fait.",
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Une relation à double sens',
          stepTitle: 'Définir la sociologie du droit',
          paragraphText:
            "La **sociologie du droit** étudie les relations entre le droit et la société, dans les deux sens.\n" +
            "• **La société agit sur le droit** : un problème ou un combat fait naître une loi.\n" +
            "• **Le droit agit sur la société** : une loi change les conduites.",
          exercise: vraiFaux(
            `${C1}_p4_q2`,
            "Vrai ou faux : la sociologie du droit étudie seulement l’effet des lois sur les gens, jamais l’influence de la société sur les lois.",
            false,
            "La relation va dans les deux sens : la société fait aussi naître, changer ou oublier les lois.",
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'propriete',
          stepBadge: 'Origine',
          stepTheme: 'Une double paternité',
          stepTitle: 'Connaître la double origine de la discipline',
          paragraphText:
            "La sociologie du droit a deux familles de fondateurs.\n" +
            "• **Des juristes** tournés vers la société : Eugen Ehrlich, Jean Carbonnier.\n" +
            "• **Des sociologues** tournés vers le droit : Émile Durkheim, Max Weber.",
          exercise: qcm(
            `${C1}_p4_q3`,
            "Quel couple réunit deux JURISTES qui ont fait avancer la sociologie du droit ?",
            [
              "Eugen Ehrlich et Jean Carbonnier",
              "Émile Durkheim et Max Weber",
              "Auguste Comte et Émile Durkheim",
              "Max Weber et Auguste Comte",
            ],
            0,
            "Ehrlich et Carbonnier étaient des juristes. Durkheim, Weber et Comte sont rangés parmi les fondateurs de la sociologie.",
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'propriete',
          stepBadge: 'Auteurs',
          stepTheme: 'Durkheim et Weber',
          stepTitle: 'Comparer Durkheim et Weber sur le droit',
          paragraphText:
            "• **Durkheim** : le droit reflète les valeurs du groupe et entretient la **solidarité**.\n" +
            "• **Weber** : le droit rend le pouvoir **légitime**. On obéit à une autorité parce qu’elle agit selon des lois établies ; c’est la légitimité rationnelle-légale.",
          exercise: trou(
            `${C1}_p4_q4`,
            "Des citoyens obéissent au maire parce qu’il a été désigné selon la loi. Pour Max Weber, son pouvoir repose sur une ___ rationnelle-légale.",
            ['légitimité', 'solidarité', 'coutume', 'violence'],
            0,
            "Le pouvoir est accepté parce qu’il respecte des règles établies : c’est la légitimité rationnelle-légale. La solidarité est l’idée de Durkheim.",
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'propriete',
          stepBadge: 'Auteur',
          stepTheme: 'Niklas Luhmann',
          stepTitle: 'Situer Niklas Luhmann',
          paragraphText:
            "**Niklas Luhmann** voit le droit comme un **système** qui a sa propre logique.\n" +
            "• **Sa question à lui** : légal ou illégal ?\n" +
            "• **L’économie**, elle, compte ce qui se paie ; **la politique**, elle, vise le pouvoir.",
          exercise: vraiFaux(
            `${C1}_p4_q5`,
            "Vrai ou faux : pour Niklas Luhmann, le droit est un système social qui fonctionne selon ses propres règles.",
            true,
            "Le droit raisonne en termes de légal et d’illégal, ce qui le distingue des autres systèmes comme l’économie ou la politique.",
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Quatre dimensions',
          stepTitle: 'Analyser une règle sous quatre dimensions',
          paragraphText:
            "Pour étudier une règle, suis sa vie : **genèse**, **légitimité**, **application**, **effets**.\n" +
            "Ce plan en quatre temps marche pour presque tous les devoirs de sociologie du droit.",
          visualSchema: FIG.dimensions,
          exercise: qcm(
            `${C1}_p4_q6`,
            "Une loi impose le casque aux motards. Un sociologue compte, à un carrefour, combien de motards le portent vraiment. Quelle dimension de la règle étudie-t-il ?",
            ["Son application", "Sa genèse", "Sa rédaction", "Son vote au parlement"],
            0,
            "Il mesure si la règle est suivie sur le terrain : c’est la dimension de l’application.",
          ),
        },
        relierStep(
          7,
          'les quatre dimensions du droit',
          "Ce plan te servira toute l’année.\nRedis les quatre dimensions de tête avant de répondre.",
          relier(
            `${C1}_p4_relier`,
            "Loi sur le port du casque : relie chaque dimension à la question du sociologue.",
            [
              ['Genèse', 'Qui a demandé cette loi, et pourquoi ?'],
              ['Légitimité', 'Les motards la trouvent-ils juste ?'],
              ['Application', 'Les motards la respectent-ils ?'],
              ['Effets', 'Y a-t-il moins de blessés graves ?'],
            ],
            "Genèse, légitimité, application, effets : la règle est suivie de sa naissance à ses conséquences.",
          ),
        ),
      ],
    }),
  ],
};
