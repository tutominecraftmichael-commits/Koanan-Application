import type { CurriculumChapter } from '../../../../lib/curriculum/types';
import { makePoint, qcm, relier, relierStep, trou, vraiFaux } from '../entd_l2/_helpers';
import { chaines, emboites, processus, relation } from './_figures';

const C3 = 'lmd_srit_l2_oge_ch3';
const C4 = 'lmd_srit_l2_oge_ch4';
const SOURCE = 'SRIT L2 — Organisation et gestion des entreprises';

const FIG = {
  taille: relation(
    'Classer les entreprises selon leur taille',
    'Seuils retenus par le cours (montants en F CFA). Les salariés comptés sont à temps plein, sous contrat de travail et déclarés à la caisse de prévoyance sociale.',
    ['Catégorie', 'Effectif', 'Chiffre d’affaires annuel'],
    [
      ['Micro-entreprise', '0 à 9 salariés', 'jusqu’à 30 millions'],
      ['Petite entreprise', '10 à 49 salariés', 'plus de 30 et jusqu’à 150 millions'],
      ['Moyenne entreprise', '50 à 200 salariés', 'plus de 150 millions et jusqu’à 1 milliard'],
      ['Grande entreprise', 'au-delà de 200 salariés', 'au-delà de 1 milliard'],
    ],
  ),
  objet: relation(
    'Classer les entreprises selon l’objet de leur activité',
    'Cinq types d’entreprises, selon ce qu’elles font.',
    ['Type', 'Activité', 'Exemples'],
    [
      ['Agropastorale', 'cultiver, élever', 'plantation, ferme avicole'],
      ['De fabrication', 'transformer en produits', 'usine, fabrique, atelier'],
      ['D’extraction', 'prélever des ressources naturelles', 'mine, carrière, pêche, exploitation forestière'],
      ['De négoce', 'acheter pour revendre', 'grossiste, supermarché, boutique'],
      ['De service', 'fournir une prestation', 'transport, banque, assurance, hôtel, publicité'],
    ],
  ),
  secteurs: chaines(
    'Les quatre secteurs d’activité',
    'Une entreprise est classée dans le secteur de son activité principale.',
    ['Secteur', 'Activité', 'Exemples'],
    [
      ['Primaire', 'extraire de la nature\n(agriculture, mines)', 'plantation d’hévéa,\nmine d’or'],
      ['Secondaire', 'transformer les\nmatières premières', 'chocolaterie,\ncimenterie'],
      ['Tertiaire', 'commerce et services', 'banque, assurance,\ntransport'],
      ['Quaternaire', 'information, communication,\nnouvelles technologies', 'opérateur télécom,\nstartup du numérique'],
    ],
    ['green', 'orange', 'blue'],
  ),
  public: relation(
    'Les entreprises du secteur public',
    'La propriété et la gestion relèvent, en tout ou en partie, de l’État ou d’une collectivité publique.',
    ['Catégorie', 'Ce qui la caractérise'],
    [
      ['Régie indirecte (concession)', 'une entreprise privée exploite un service public par contrat, avec un cahier des charges'],
      ['Société d’économie mixte', 'société anonyme dont l’État est actionnaire aux côtés d’actionnaires privés'],
      ['Société nationalisée', 'l’État est l’unique actionnaire, à la place des anciens propriétaires privés'],
      ['EPIC', 'établissement public industriel et commercial, créé et géré entièrement par l’État'],
      ['Établissement public national', 'mission de service public administrative (école nationale, Trésor public)'],
      ['EPAST', 'établissement public scientifique et technologique, autonome (instituts, centres de recherche)'],
    ],
  ),
  responsabilite: chaines(
    'Responsabilité illimitée ou limitée',
    'Toute la question est : jusqu’où l’associé paie-t-il les dettes de l’entreprise ?',
    ['Illimitée', 'Mixte', 'Limitée'],
    [
      ['EI : l’entrepreneur\nsur tous ses biens', 'SCS : commandités\nillimités', 'SARL : parts sociales'],
      ['SNC : associés\nindéfiniment et\nsolidairement', 'commanditaires\nlimités à l’apport', 'SA, SAS : actions'],
    ],
    ['orange', 'violet', 'green'],
  ),
  formes: relation(
    'Comparer les principales formes de sociétés privées',
    'Seuils du cours, en F CFA (droit OHADA des sociétés commerciales).',
    ['Forme', 'Associés', 'Responsabilité', 'Capital', 'Dirigeant'],
    [
      ['SNC', '2 au moins, tous commerçants', 'indéfinie et solidaire', 'libre, en parts', 'gérant'],
      ['SCS', 'commandités et commanditaires', 'mixte', 'libre, en parts', 'commandités seulement'],
      ['SARL', '1 ou plus, non commerçants', 'limitée aux apports', '1 million, parts de 5 000 au moins', 'gérant(s)'],
      ['SA', '1 ou plus, non commerçants', 'limitée aux apports', '10 millions, actions de 10 000 au moins', 'conseil d’administration ou administrateur général'],
      ['SAS', '1 ou plus', 'limitée aux apports', 'librement fixé', 'président (selon les statuts)'],
    ],
  ),
  pestel: relation(
    'La grille PESTEL',
    'Six familles de facteurs du macro-environnement, qui touchent toutes les entreprises.',
    ['Famille', 'Facteurs à examiner'],
    [
      ['Politique', 'stabilité du gouvernement, politique fiscale, commerce extérieur, protection sociale'],
      ['Économique', 'croissance du PIB, inflation, taux d’intérêt, taux de change, coûts salariaux, revenu disponible'],
      ['Socioculturel', 'démographie, revenus, rôle des hommes et des femmes, mobilité, éducation, modes de vie'],
      ['Technologique', 'dépenses de R&D, innovations, vitesse de diffusion, obsolescence'],
      ['Écologique', 'protection de l’environnement, traitement des déchets, consommation d’énergie'],
      ['Légal', 'droit du travail, législation sur la santé, normes de sécurité'],
    ],
  ),
  niveaux: emboites(
    'Les trois niveaux de l’environnement',
    'Du plus lointain au plus proche : forces globales, structures intermédiaires du secteur, acteurs du quotidien.',
    [
      { label: 'Macro-environnement', sub: 'PESTEL : forces globales', color: 'slate' },
      { label: 'Méso-environnement', sub: 'régulateurs, filières, territoire', color: 'violet' },
      { label: 'Micro-environnement', sub: 'clients, fournisseurs, concurrents', color: 'blue' },
      { label: 'Entreprise', color: 'green' },
    ],
  ),
  marches: chaines(
    'Marchés amont et marché aval',
    'En amont, l’entreprise achète (elle est demandeuse) ; en aval, elle vend (elle est offreuse).',
    ['Marchés amont', 'Entreprise', 'Marché aval'],
    [
      ['capitaux\n(financer)', 'demandeuse\n(elle achète)', 'clients :\nle marché décisif'],
      ['approvisionnements\n(matières, équipements)', 'transforme', 'concurrents\net substituts'],
      ['travail\n(main-d’œuvre)', 'offreuse\n(elle vend)', 'besoins des clients\nà analyser'],
    ],
    ['orange', 'blue', 'green'],
  ),
  impartition: relation(
    'Les stratégies d’impartition',
    'Des contrats de coopération : chaque entreprise garde son autonomie juridique.',
    ['Contrat', 'Qui donne quoi', 'En échange de'],
    [
      ['Sous-traitance', 'le donneur d’ordre confie une partie de sa production à un tiers', 'un prix ; le travail suit ses spécifications'],
      ['Concession', 'le concédant fournit les produits de sa marque et son assistance', 'quotas, politique commerciale, service après-vente'],
      ['Cession de licence', 'le cédant autorise l’usage de son brevet ou savoir-faire', 'une redevance'],
      ['Franchise', 'le franchiseur apporte sa marque, sa gamme et son assistance', 'une redevance proportionnelle aux ventes'],
      ['GIE', 'les membres mettent des moyens en commun dans une personne morale', 'des actions communes, sans but de profit'],
    ],
  ),
  concentration: relation(
    'Les trois formes de concentration',
    'Se regrouper pour grandir et peser davantage face à la concurrence.',
    ['Forme', 'On regroupe des entreprises…', 'Exemple'],
    [
      ['Verticale', 'aux activités complémentaires d’une même filière', 'un chocolatier rachète des plantations et des boutiques'],
      ['Horizontale', 'qui produisent le même type de biens ou de services', 'deux opérateurs télécoms fusionnent'],
      ['Conglomérale', 'aux activités sans lien entre elles', 'un groupe agroalimentaire rachète une compagnie d’assurance'],
    ],
  ),
  integration: processus(
    'Fusion et absorption',
    'Dans la fusion, toutes les sociétés disparaissent au profit d’une nouvelle ; dans l’absorption, seule l’absorbée disparaît.',
    {
      direction: 'vertical',
      steps: [
        { label: 'Deux sociétés A et B décident de s’unir', kind: 'start', color: 'blue' },
        { label: 'Créer une société nouvelle C ?', kind: 'decision', color: 'orange', branchLabel: 'non : A absorbe B, B disparaît, A demeure' },
        { label: 'Fusion : A et B perdent leur personnalité morale', kind: 'process', color: 'violet' },
        { label: 'La société C reprend leurs patrimoines', kind: 'end', color: 'green' },
      ],
    },
  ),
};

export const OGE_CH3: CurriculumChapter = {
  id: C3,
  subjectId: 'lmd_oge',
  gradeLevel: 'lmd_srit_l2',
  order: 3,
  title: 'Chapitre 3 — La classification des entreprises',
  summary:
    'Classer les entreprises selon des critères économiques (taille, objet de l’activité, secteur et branche) et juridiques (secteur public, sociétés privées à responsabilité illimitée ou limitée, économie sociale), puis choisir une forme juridique adaptée à un projet.',
  contentVersion: 2,
  source: `${SOURCE}, chapitre 3`,
  points: [
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C3}_p1`,
      order: 1,
      title: 'Classer selon la taille et l’objet de l’activité',
      summary: 'Classer une entreprise selon sa taille (effectif et chiffre d’affaires : micro, petite, moyenne, grande) et selon l’objet de son activité (agropastorale, fabrication, extraction, négoce, service).',
      conceptExplanation:
        "Classer les entreprises permet de comparer leurs résultats, de comprendre la structure de l’économie d’un pays et d’orienter les décisions (aides publiques, investissements). On utilise d’abord trois **critères économiques** : la **taille**, l’**objet de l’activité** et le **secteur**.\n\n" +
        "**La taille** peut se mesurer par l’**effectif**, le **chiffre d’affaires**, la **valeur ajoutée** ou les **capitaux** engagés ; l’effectif est le plus utilisé. Le cours retient (en F CFA) :\n" +
        "• **micro-entreprise** : 0 à 9 salariés et un chiffre d’affaires d’au plus 30 millions ;\n" +
        "• **petite entreprise** : 10 à 49 salariés, chiffre d’affaires de plus de 30 et jusqu’à 150 millions ;\n" +
        "• **moyenne entreprise** : 50 à 200 salariés, chiffre d’affaires de plus de 150 millions et jusqu’à 1 milliard ;\n" +
        "• au-delà : **grande entreprise**.\n" +
        "Pour les **PME**, seuls comptent les salariés **à temps plein**, titulaires d’un **contrat de travail** et **déclarés** à la caisse de prévoyance sociale : un stagiaire ou un prestataire extérieur ne compte pas.\n\n" +
        "**L’objet de l’activité** donne cinq types :\n" +
        "• **agropastorales** : agriculture, élevage ;\n" +
        "• **de fabrication** : usines, fabriques, ateliers qui transforment ;\n" +
        "• **d’extraction** : mines, carrières, gisements, pêche, exploitation forestière ;\n" +
        "• **de négoce** : commerce de gros et de détail (acheter pour revendre sans transformer) ;\n" +
        "• **de service** : transport, banque, assurance, hôtellerie, publicité, spectacles, commission.",
      keyRule:
        'Taille (effectif surtout, et chiffre d’affaires) : micro 0–9 et CA ≤ 30 M ; petite 10–49 et CA ≤ 150 M ; moyenne 50–200 et CA ≤ 1 Md ; au-delà, grande. Salariés comptés : temps plein, contrat, déclarés. Objet : agropastorale, fabrication, extraction, négoce, service.',
      workedExample: {
        title: 'Classer trois entreprises',
        statement:
          'A : un cybercafé avec 4 salariés et 12 millions de chiffre d’affaires. B : un fabricant de mobilier avec 120 salariés et 600 millions. C : un grossiste en matériel informatique avec 25 salariés et 140 millions. Classer chacune selon sa taille et son objet.',
        methodSteps: [
          'A : 4 salariés (0 à 9) et 12 millions (au plus 30) → **micro-entreprise** ; elle vend une prestation → **service**.',
          'B : 120 salariés (50 à 200) et 600 millions (entre 150 millions et 1 milliard) → **moyenne entreprise** ; elle transforme le bois → **fabrication**.',
          'C : 25 salariés (10 à 49) et 140 millions (entre 30 et 150) → **petite entreprise** ; elle achète pour revendre → **négoce**.',
        ],
        conclusion: 'On vérifie les deux critères (effectif et chiffre d’affaires), puis on se demande ce que fait réellement l’entreprise.',
        visualSchema: FIG.taille,
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Critères',
          stepTitle: 'Pourquoi classer les entreprises ?',
          paragraphText:
            '• Comparer leurs résultats, et comparer les pays.\n' +
            '• Critères économiques : taille, objet, secteur.\n' +
            '• Critères juridiques : la forme ou le statut.',
          exercise: qcm(
            'lmd_srit_l2_oge_ch3_p1_q1',
            'Quel indicateur est le plus souvent retenu pour mesurer la taille d’une entreprise ?',
            ['L’effectif des salariés', 'Le nombre de clients', 'L’âge du dirigeant', 'La surface des locaux'],
            0,
            'On peut utiliser le chiffre d’affaires, la valeur ajoutée ou les capitaux, mais l’effectif est le critère le plus utilisé.',
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Taille',
          stepTitle: 'Les seuils du cours',
          paragraphText:
            '• Micro : 0 à 9 salariés.\n' +
            '• Petite : 10 à 49 salariés.\n' +
            '• Moyenne : 50 à 200 salariés.\n' +
            '• Le chiffre d’affaires doit rester dans la même catégorie.',
          visualSchema: FIG.taille,
          exercise: qcm(
            'lmd_srit_l2_oge_ch3_p1_q2',
            'Une société de développement web emploie 35 salariés et réalise 90 millions de F CFA de chiffre d’affaires. Dans quelle catégorie la classer ?',
            ['Petite entreprise', 'Micro-entreprise', 'Moyenne entreprise', 'Grande entreprise'],
            0,
            '35 salariés (entre 10 et 49) et 90 millions (plus de 30, au plus 150) : petite entreprise.',
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Effectif',
          stepTitle: 'Qui compte dans l’effectif ?',
          paragraphText:
            '• Temps plein, contrat de travail, déclaré à la caisse de prévoyance sociale.\n' +
            '• Un stagiaire ou un prestataire extérieur ne compte pas.',
          exercise: vraiFaux(
            'lmd_srit_l2_oge_ch3_p1_q3',
            'Pour classer une PME, on compte dans l’effectif les stagiaires et les prestataires extérieurs qui travaillent ponctuellement pour elle.',
            false,
            'Seuls comptent les salariés à temps plein, sous contrat de travail et déclarés à la caisse de prévoyance sociale.',
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Objet',
          stepTitle: 'Cinq types selon l’activité',
          paragraphText:
            '• Agropastorale, fabrication, extraction.\n' +
            '• Négoce : acheter pour revendre sans transformer.\n' +
            '• Service : une prestation immatérielle.',
          visualSchema: FIG.objet,
          exercise: trou(
            'lmd_srit_l2_oge_ch3_p1_q4',
            'Une entreprise qui exploite une carrière de granite est une entreprise ___.',
            ['d’extraction', 'de négoce', 'de service', 'agropastorale'],
            0,
            'Elle prélève une ressource du sous-sol : c’est une entreprise d’extraction.',
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Négoce ou fabrication',
          stepTitle: 'Transforme-t-elle le produit ?',
          paragraphText:
            '• Elle transforme → fabrication.\n' +
            '• Elle revend en l’état → négoce.\n' +
            '• Elle vend une prestation → service.',
          exercise: qcm(
            'lmd_srit_l2_oge_ch3_p1_q5',
            'Une boutique achète des téléphones à un importateur et les revend tels quels au public. De quel type d’entreprise s’agit-il ?',
            ['Une entreprise de négoce', 'Une entreprise de fabrication', 'Une entreprise d’extraction', 'Une entreprise agropastorale'],
            0,
            'Acheter pour revendre sans transformer, c’est le négoce (commerce de détail ici).',
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'exemple',
          stepBadge: 'Exemple',
          stepTheme: 'Classement complet',
          stepTitle: 'Deux critères à la fois',
          paragraphText:
            '• Vérifier l’effectif, puis le chiffre d’affaires.\n' +
            '• Puis regarder ce que fait l’entreprise.\n' +
            '• On obtient par exemple « moyenne entreprise de service ».',
          exercise: qcm(
            'lmd_srit_l2_oge_ch3_p1_q6',
            'Une compagnie de transport de marchandises emploie 140 salariés et réalise 700 millions de F CFA de chiffre d’affaires. Comment la classer ?',
            ['Moyenne entreprise de service', 'Petite entreprise de négoce', 'Grande entreprise de fabrication', 'Micro-entreprise de service'],
            0,
            '140 salariés (50 à 200) et 700 millions (entre 150 millions et 1 milliard) : moyenne ; le transport est un service.',
          ),
        },
        relierStep(
          7,
          'taille et objet',
          'Associe chaque entreprise à son type d’activité.',
          relier(
            'lmd_srit_l2_oge_ch3_p1_q7',
            'Relie chaque entreprise à son type d’activité.',
            [
              ['Ferme avicole', 'agropastorale'],
              ['Usine de ciment', 'fabrication'],
              ['Supermarché', 'négoce'],
              ['Compagnie d’assurance', 'service'],
            ],
            'L’objet de l’activité répond à la question : que fait concrètement l’entreprise ?',
          ),
        ),
      ],
    }),
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C3}_p2`,
      order: 2,
      title: 'Secteurs d’activité et branches',
      summary: 'Classer une entreprise dans les secteurs primaire, secondaire, tertiaire ou quaternaire et distinguer secteur et branche.',
      conceptExplanation:
        "On classe aussi les entreprises selon la **nature économique** de leur activité principale.\n\n" +
        "• **Secteur primaire** : les entreprises qui **extraient** leur production de la **nature** : agriculture, élevage, pêche, forêt, mines.\n" +
        "• **Secteur secondaire** (ou **industriel**) : celles qui **transforment** les matières premières en produits finis : agroalimentaire, cimenteries, sidérurgie, textile.\n" +
        "• **Secteur tertiaire** : celles qui mettent les produits à la portée des consommateurs (**commerce**) et celles qui rendent des **services** : transport, banque, assurance, agences de voyage, agences immobilières.\n" +
        "• **Secteur quaternaire** : celles dont l’activité est l’**information**, la **communication** et les **nouvelles technologies** : opérateurs de télécommunications, éditeurs de logiciels, startups du numérique.\n\n" +
        "**Secteur ou branche ?**\n" +
        "• Le **secteur** regroupe les **entreprises** qui ont la **même activité principale**. Une entreprise entière appartient à un seul secteur, celui de son activité principale.\n" +
        "• La **branche** regroupe les **unités de production** qui fabriquent la **même catégorie de produits**. Une entreprise qui fabrique plusieurs produits a des unités dans **plusieurs branches**.\n" +
        "Exemple : un groupe qui produit surtout du chocolat mais aussi des emballages appartient au secteur agroalimentaire ; son usine d’emballages compte dans la branche « emballage ».",
      keyRule:
        'Primaire : extraire de la nature. Secondaire : transformer. Tertiaire : commerce et services. Quaternaire : information, communication, nouvelles technologies. Secteur = entreprises de même activité principale ; branche = unités produisant la même catégorie de produits.',
      workedExample: {
        title: 'Situer une filière dans les secteurs',
        statement:
          'Suivre le cacao : un planteur récolte les fèves, une usine les transforme en chocolat, un supermarché vend les tablettes, une startup développe l’application de traçabilité des fèves. Classer chaque acteur.',
        methodSteps: [
          'Le planteur tire sa production de la terre → **primaire**.',
          'L’usine transforme la matière première en produit fini → **secondaire**.',
          'Le supermarché met le produit à la portée du consommateur → **tertiaire**.',
          'La startup produit de l’information par les nouvelles technologies → **quaternaire**.',
        ],
        conclusion: 'Une même filière traverse les quatre secteurs ; chaque entreprise est classée selon son activité principale.',
        visualSchema: FIG.secteurs,
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Primaire',
          stepTitle: 'Extraire de la nature',
          paragraphText:
            '• Agriculture, élevage, pêche, forêt.\n' +
            '• Mines et gisements.\n' +
            '• La production vient directement de la nature.',
          visualSchema: FIG.secteurs,
          exercise: qcm(
            'lmd_srit_l2_oge_ch3_p2_q1',
            'Une plantation qui produit et vend du latex d’hévéa appartient au secteur :',
            ['primaire', 'secondaire', 'tertiaire', 'quaternaire'],
            0,
            'Elle tire sa production de la terre : secteur primaire.',
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Secondaire',
          stepTitle: 'Transformer',
          paragraphText:
            '• Les matières premières deviennent des produits finis.\n' +
            '• On parle aussi de secteur industriel.\n' +
            '• Exemples : agroalimentaire, cimenterie, textile.',
          exercise: trou(
            'lmd_srit_l2_oge_ch3_p2_q2',
            'Une usine qui transforme le latex en pneus appartient au secteur ___.',
            ['secondaire', 'primaire', 'tertiaire', 'quaternaire'],
            0,
            'Elle transforme une matière première en produit fini : secteur secondaire (industriel).',
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Tertiaire et quaternaire',
          stepTitle: 'Services et numérique',
          paragraphText:
            '• **Tertiaire** : commerce, transport, banque, assurance, tourisme.\n' +
            '• **Quaternaire** : information, communication, nouvelles technologies.',
          exercise: qcm(
            'lmd_srit_l2_oge_ch3_p2_q3',
            'Un opérateur qui fournit des services de télécommunications et d’accès à internet appartient au secteur :',
            ['quaternaire', 'primaire', 'secondaire', 'agropastoral'],
            0,
            'Le cours range l’information, la communication et les nouvelles technologies dans le secteur quaternaire.',
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Activité principale',
          stepTitle: 'Un seul secteur par entreprise',
          paragraphText:
            '• Repérer l’activité **principale** (celle qui fait l’essentiel des ventes).\n' +
            '• Classer l’entreprise entière dans ce secteur.\n' +
            '• Les activités secondaires ne changent pas son secteur.',
          exercise: qcm(
            'lmd_srit_l2_oge_ch3_p2_q4',
            'Une banque réalise l’essentiel de son activité en prêts et en dépôts, et possède aussi un petit atelier d’impression de chéquiers. Dans quel secteur la classer ?',
            ['Le tertiaire', 'Le secondaire', 'Le primaire', 'Les deux à la fois'],
            0,
            'Une entreprise est classée dans le secteur de son activité principale : la banque, un service.',
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Branche',
          stepTitle: 'Secteur n’est pas branche',
          paragraphText:
            '• **Secteur** : des entreprises entières, même activité principale.\n' +
            '• **Branche** : des unités de production, même catégorie de produits.\n' +
            '• Une entreprise peut avoir des unités dans plusieurs branches.',
          exercise: vraiFaux(
            'lmd_srit_l2_oge_ch3_p2_q5',
            'Une entreprise qui fabrique à la fois du chocolat et des emballages a des unités de production dans deux branches différentes.',
            true,
            'La branche regroupe les unités qui fabriquent la même catégorie de produits : chocolat d’un côté, emballages de l’autre.',
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'exemple',
          stepBadge: 'Exemple',
          stepTheme: 'Filière',
          stepTitle: 'Une filière, quatre secteurs',
          paragraphText:
            '• Récolter → primaire.\n' +
            '• Transformer → secondaire.\n' +
            '• Vendre ou transporter → tertiaire.\n' +
            '• Informatiser, communiquer → quaternaire.',
          exercise: qcm(
            'lmd_srit_l2_oge_ch3_p2_q6',
            'Dans la filière du coton, quel acteur appartient au secteur tertiaire ?',
            [
              'La société qui transporte les balles de coton jusqu’au port',
              'Le producteur qui cultive le coton',
              'L’usine qui file et tisse le coton',
              'La mine qui extrait des engrais',
            ],
            0,
            'Le transport est un service : secteur tertiaire. Culture et mine sont primaires, filature secondaire.',
          ),
        },
        relierStep(
          7,
          'les secteurs',
          'Associe chaque entreprise à son secteur.',
          relier(
            'lmd_srit_l2_oge_ch3_p2_q7',
            'Relie chaque entreprise à son secteur.',
            [
              ['Mine d’or', 'primaire'],
              ['Cimenterie', 'secondaire'],
              ['Agence de voyage', 'tertiaire'],
              ['Éditeur de logiciels', 'quaternaire'],
            ],
            'La question à se poser : l’entreprise extrait-elle, transforme-t-elle, rend-elle un service, ou traite-t-elle de l’information ?',
          ),
        ),
      ],
    }),
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C3}_p3`,
      order: 3,
      title: 'Les entreprises du secteur public',
      summary: 'Définir l’entreprise publique et distinguer régie indirecte, société d’économie mixte, société nationalisée, EPIC, établissement public national et EPAST.',
      conceptExplanation:
        "Le classement **juridique** repose sur la forme ou le statut de l’entreprise. On distingue le secteur **public**, le secteur **privé** et le secteur **social**.\n\n" +
        "Une **entreprise publique** est une entreprise dont la **propriété** et la **gestion** relèvent, **en tout ou en partie**, de l’**État** ou d’une **collectivité publique**. On la trouve surtout dans l’énergie, les finances et les transports. Le cours distingue, du plus autonome au moins autonome :\n" +
        "• la **régie indirecte** (ou concession) : une **entreprise privée** exploite un **service public** pour le compte de l’État, par **contrat**, en respectant un **cahier des charges** (par exemple la distribution d’eau ou d’électricité) ;\n" +
        "• la **société d’économie mixte** : une **société anonyme** dont l’État est **actionnaire aux côtés d’actionnaires privés** ; elle est en partie publique, en partie privée ;\n" +
        "• la **société nationalisée** : l’État en est l’**unique actionnaire**, après avoir remplacé les anciens propriétaires privés ;\n" +
        "• l’**établissement public industriel et commercial** (**EPIC**) : créé et géré **entièrement par l’État**, il exerce une activité industrielle ou commerciale ;\n" +
        "• l’**établissement public national** : il remplit une mission de service public de nature **administrative** (une école nationale d’administration, le Trésor public) ;\n" +
        "• l’**EPAST** (établissement public administratif à caractère scientifique et technologique) : doté de la **personnalité juridique** et d’une **autonomie administrative et financière**, il remplit des missions **scientifiques et technologiques** (instituts polytechniques, centres de recherche).\n\n" +
        "Repère : plus la part de l’État dans le capital et dans la gestion est grande, moins l’entreprise est autonome.",
      keyRule:
        'Entreprise publique : propriété et gestion, en tout ou en partie, à l’État ou à une collectivité. Régie indirecte (privé + contrat + cahier des charges), économie mixte (État + privés), nationalisée (État seul actionnaire), EPIC (État, activité commerciale), établissement public national (mission administrative), EPAST (missions scientifiques, autonome).',
      workedExample: {
        title: 'Classer trois organisations publiques',
        statement:
          'A : une société anonyme de transport urbain dont l’État détient 60 % du capital, le reste étant détenu par des investisseurs privés. B : une entreprise privée qui distribue l’électricité en vertu d’un contrat de concession signé avec l’État. C : une banque dont l’État a racheté toutes les actions. Classer A, B et C.',
        methodSteps: [
          'A : société anonyme, État et privés au capital → **société d’économie mixte**.',
          'B : entreprise privée qui exploite un service public par contrat, avec cahier des charges → **régie indirecte** (concession).',
          'C : l’État devient l’unique actionnaire à la place des privés → **société nationalisée**.',
        ],
        conclusion: 'Pour classer, on regarde qui possède le capital et sur quel fondement (contrat, actionnariat, création par l’État) l’activité est exercée.',
        visualSchema: FIG.public,
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Public',
          stepTitle: 'Qu’est-ce qu’une entreprise publique ?',
          paragraphText:
            '• Propriété et gestion à l’État ou à une collectivité publique.\n' +
            '• **En tout ou en partie**.\n' +
            '• Surtout dans l’énergie, les finances, les transports.',
          visualSchema: FIG.public,
          exercise: qcm(
            'lmd_srit_l2_oge_ch3_p3_q1',
            'Qu’est-ce qui caractérise une entreprise publique ?',
            [
              'Sa propriété et sa gestion relèvent, en tout ou en partie, de l’État ou d’une collectivité publique',
              'Elle vend uniquement au public',
              'Elle est toujours gratuite',
              'Elle n’a jamais d’actionnaires privés',
            ],
            0,
            'Le critère est la propriété et la gestion publiques ; une société d’économie mixte a même des actionnaires privés.',
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Économie mixte',
          stepTitle: 'L’État et les privés ensemble',
          paragraphText:
            '• Une société anonyme.\n' +
            '• L’État est actionnaire aux côtés d’actionnaires privés.\n' +
            '• Elle est en partie publique, en partie privée.',
          exercise: trou(
            'lmd_srit_l2_oge_ch3_p3_q2',
            'Une société anonyme dont le capital est partagé entre l’État et des investisseurs privés est une société ___.',
            ['d’économie mixte', 'nationalisée', 'en nom collectif', 'coopérative'],
            0,
            'L’association de capitaux publics et privés caractérise la société d’économie mixte.',
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Concession',
          stepTitle: 'La régie indirecte',
          paragraphText:
            '• Une entreprise **privée** exploite un service public.\n' +
            '• Par **contrat** avec l’État.\n' +
            '• Elle respecte un **cahier des charges**.',
          exercise: qcm(
            'lmd_srit_l2_oge_ch3_p3_q3',
            'Une entreprise privée assure la distribution de l’eau potable d’un pays en vertu d’un contrat signé avec l’État et doit respecter un cahier des charges. Comment la classer ?',
            ['Régie indirecte (concession)', 'Société nationalisée', 'EPAST', 'Mutuelle'],
            0,
            'Un service public confié par contrat à une entreprise privée, avec cahier des charges : c’est une concession.',
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Qui possède ?',
          stepTitle: 'Lire la propriété du capital',
          paragraphText:
            '• Contrat avec un privé → régie indirecte.\n' +
            '• État + privés → économie mixte.\n' +
            '• État seul, à la place des privés → nationalisée.\n' +
            '• Créé par l’État → établissement public.',
          exercise: qcm(
            'lmd_srit_l2_oge_ch3_p3_q4',
            'L’État rachète la totalité des actions d’une banque privée et en devient l’unique actionnaire. La banque devient :',
            ['une société nationalisée', 'une société d’économie mixte', 'une régie indirecte', 'une SNC'],
            0,
            'Le capital privé est remplacé par l’État, seul actionnaire : c’est une nationalisation.',
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Établissements',
          stepTitle: 'EPIC, établissement national, EPAST',
          paragraphText:
            '• **EPIC** : activité industrielle ou commerciale.\n' +
            '• **Établissement public national** : mission administrative.\n' +
            '• **EPAST** : missions scientifiques et technologiques, autonomie administrative et financière.',
          exercise: qcm(
            'lmd_srit_l2_oge_ch3_p3_q5',
            'Un institut public de recherche et de formation d’ingénieurs, doté de la personnalité juridique et d’une autonomie administrative et financière, est :',
            ['un EPAST', 'une régie indirecte', 'une société d’économie mixte', 'une SARL'],
            0,
            'Des missions scientifiques et technologiques avec autonomie administrative et financière : établissement public à caractère scientifique et technologique.',
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'exemple',
          stepBadge: 'Exemple',
          stepTheme: 'Autonomie',
          stepTitle: 'Plus d’État, moins d’autonomie',
          paragraphText:
            '• La régie indirecte garde une large autonomie de gestion.\n' +
            '• Les établissements publics sont créés et contrôlés par l’État.\n' +
            '• L’autonomie diminue quand le poids de l’État augmente.',
          exercise: vraiFaux(
            'lmd_srit_l2_oge_ch3_p3_q6',
            'Une société d’économie mixte est entièrement possédée par l’État.',
            false,
            'Dans une société d’économie mixte, l’État partage le capital avec des actionnaires privés ; entièrement publique, ce serait une société nationalisée.',
          ),
        },
        relierStep(
          7,
          'le secteur public',
          'Associe chaque catégorie à sa caractéristique.',
          relier(
            'lmd_srit_l2_oge_ch3_p3_q7',
            'Relie chaque catégorie à sa caractéristique.',
            [
              ['Régie indirecte', 'contrat et cahier des charges'],
              ['Économie mixte', 'capital public et privé'],
              ['Société nationalisée', 'État seul actionnaire'],
              ['EPAST', 'missions scientifiques'],
            ],
            'La question clé : qui possède le capital et qui gère ?',
          ),
        ),
      ],
    }),
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C3}_p4`,
      order: 4,
      title: 'Les entreprises privées à responsabilité illimitée',
      summary: 'Comprendre la responsabilité indéfinie et solidaire, puis décrire l’entreprise individuelle, la société en nom collectif (SNC) et la société en commandite simple (SCS).',
      conceptExplanation:
        "Une **entreprise privée** appartient à une personne physique ou morale qui l’exploite pour son propre compte. Le droit distingue la responsabilité **illimitée** et la responsabilité **limitée**.\n\n" +
        "**Responsabilité illimitée** : l’entrepreneur ou les associés répondent des **dettes de l’entreprise sur leur patrimoine personnel**. Deux mots à bien comprendre :\n" +
        "• **indéfiniment** : au-delà de ce qu’ils ont apporté, jusque sur leurs biens personnels (maison, voiture, épargne) ;\n" +
        "• **solidairement** : un créancier peut réclamer **la totalité** de la dette à **n’importe lequel** des associés, qui se retourne ensuite contre les autres.\n\n" +
        "**L’entreprise individuelle (EI)** : propriété et gestion d’une **seule personne physique**. Pas de séparation entre patrimoine personnel et professionnel ; l’entrepreneur répond des dettes sur **tous ses biens** ; aucun capital social. Très fréquente dans le commerce, l’artisanat et les services.\n\n" +
        "**La société en nom collectif (SNC)** : au moins **deux associés**, tous **commerçants**, qui répondent **indéfiniment et solidairement** des dettes sociales. La dénomination peut contenir le nom des associés et doit être suivie du sigle **SNC**. Le **capital** est **librement fixé** (pas de minimum) et divisé en **parts sociales**, qui ne peuvent être cédées qu’avec le **consentement de tous les associés** : on choisit ses associés, la confiance est essentielle. La société prend fin au **décès d’un associé**, sauf clause contraire des statuts.\n\n" +
        "**La société en commandite simple (SCS)** réunit deux catégories d’associés :\n" +
        "• les **commandités** : commerçants, **indéfiniment et solidairement** responsables, comme dans une SNC ; **eux seuls peuvent gérer** ;\n" +
        "• les **commanditaires** : responsables **dans la limite de leurs apports** ; ils ne gèrent pas, et leur **nom ne doit jamais figurer** dans la dénomination, sinon ils deviennent indéfiniment et solidairement responsables.\n" +
        "La dénomination est suivie ou précédée du sigle **SCS** ; le capital est divisé en parts sociales.",
      keyRule:
        'Responsabilité illimitée : dettes payées sur le patrimoine personnel, indéfiniment (au-delà de l’apport) et solidairement (tout réclamer à un seul). EI : une personne, tous ses biens. SNC : 2 associés commerçants au moins, capital libre, parts cédées à l’unanimité. SCS : commandités (illimités, gèrent) + commanditaires (limités à l’apport, ne gèrent pas, nom absent).',
      workedExample: {
        title: 'Une dette impayée dans une SNC et dans une SCS',
        statement:
          'Une société de maintenance laisse une dette de 30 millions de F CFA qu’elle ne peut pas payer. Cas 1 : c’est une SNC de trois associés, Ali, Béa et Cyr. Cas 2 : c’est une SCS où Ali est commandité, Béa et Cyr commanditaires ayant apporté 2 millions chacun. Que peut faire le créancier ?',
        methodSteps: [
          'Cas 1 (SNC) : responsabilité indéfinie et solidaire. Le créancier peut réclamer les **30 millions à un seul associé**, par exemple Ali, sur ses biens personnels. Ali se retourne ensuite contre Béa et Cyr pour leur part.',
          'Cas 2 (SCS) : Béa et Cyr ne perdent que leurs apports (2 millions chacun, déjà dans la société).',
          'Ali, commandité, répond seul du reste, sur son patrimoine personnel.',
        ],
        conclusion: 'Dans une SNC, tous les associés risquent leurs biens personnels ; dans une SCS, seuls les commandités.',
        visualSchema: FIG.responsabilite,
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Illimitée',
          stepTitle: 'Payer sur ses biens personnels',
          paragraphText:
            '• **Indéfiniment** : au-delà de l’apport.\n' +
            '• **Solidairement** : tout réclamer à un seul associé.\n' +
            '• Il se retourne ensuite contre les autres.',
          visualSchema: FIG.responsabilite,
          exercise: qcm(
            'lmd_srit_l2_oge_ch3_p4_q1',
            'Que signifie « responsables solidairement » des dettes sociales ?',
            [
              'Un créancier peut réclamer la totalité de la dette à n’importe lequel des associés',
              'Chaque associé ne paie que sa part et rien de plus',
              'Les dettes sont payées par l’État',
              'Seul le gérant paie les dettes',
            ],
            0,
            'La solidarité permet au créancier de s’adresser à un seul associé pour le tout ; celui-ci se retourne ensuite contre les autres.',
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'EI',
          stepTitle: 'L’entreprise individuelle',
          paragraphText:
            '• Une seule personne physique, propriétaire et gérante.\n' +
            '• Pas de séparation des patrimoines.\n' +
            '• Pas de capital social.',
          exercise: vraiFaux(
            'lmd_srit_l2_oge_ch3_p4_q2',
            'Dans une entreprise individuelle, l’entrepreneur peut perdre ses biens personnels si l’entreprise ne paie pas ses dettes.',
            true,
            'Il n’y a pas de distinction entre patrimoine personnel et professionnel : l’entrepreneur répond sur tous ses biens.',
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'SNC',
          stepTitle: 'La société en nom collectif',
          paragraphText:
            '• Au moins deux associés, tous commerçants.\n' +
            '• Responsabilité indéfinie et solidaire.\n' +
            '• Capital libre ; parts cédées avec l’accord de tous.\n' +
            '• Fin au décès d’un associé, sauf clause contraire.',
          exercise: trou(
            'lmd_srit_l2_oge_ch3_p4_q3',
            'Dans une SNC, un associé ne peut céder ses parts à un tiers qu’avec ___.',
            ['l’accord de tous les associés', 'l’accord du seul gérant', 'l’accord de la banque', 'aucune autorisation'],
            0,
            'La SNC repose sur la confiance entre associés : la cession des parts exige le consentement de tous.',
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'SCS',
          stepTitle: 'Commandités et commanditaires',
          paragraphText:
            '• **Commandités** : responsabilité illimitée ; ils gèrent.\n' +
            '• **Commanditaires** : responsabilité limitée à l’apport ; ils ne gèrent pas.\n' +
            '• Le nom d’un commanditaire n’apparaît jamais dans la dénomination.',
          exercise: qcm(
            'lmd_srit_l2_oge_ch3_p4_q4',
            'Dans une société en commandite simple, qui peut gérer la société ?',
            ['Les associés commandités seulement', 'Les associés commanditaires seulement', 'Tous les associés indifféremment', 'Les créanciers'],
            0,
            'Seuls les commandités, indéfiniment responsables, peuvent gérer ; les commanditaires ne le peuvent pas.',
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Nom',
          stepTitle: 'Le nom du commanditaire',
          paragraphText:
            '• Il ne doit jamais figurer dans la dénomination.\n' +
            '• Sinon, les tiers le croiraient pleinement engagé.\n' +
            '• Sanction : il devient indéfiniment et solidairement responsable.',
          exercise: qcm(
            'lmd_srit_l2_oge_ch3_p4_q5',
            'Un commanditaire laisse son nom apparaître dans la dénomination de la SCS. Quelle en est la conséquence ?',
            [
              'Il devient indéfiniment et solidairement responsable des dettes sociales',
              'Il devient automatiquement gérant',
              'La société devient une SA',
              'Aucune conséquence',
            ],
            0,
            'Les tiers pourraient le croire commandité ; la loi le traite alors comme tel.',
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'exemple',
          stepBadge: 'Exemple',
          stepTheme: 'Calcul du risque',
          stepTitle: 'Combien risque chaque associé ?',
          paragraphText:
            '• SNC : chacun peut devoir toute la dette.\n' +
            '• SCS : le commanditaire perd au plus son apport.\n' +
            '• Le commandité répond du reste sur ses biens.',
          exercise: qcm(
            'lmd_srit_l2_oge_ch3_p4_q6',
            'Dans une SCS, un commanditaire a apporté 3 millions de F CFA. La société laisse 20 millions de dettes impayées. Combien ce commanditaire peut-il perdre au maximum ?',
            ['3 millions, son apport', '20 millions', '10 millions', '23 millions'],
            0,
            'Le commanditaire est responsable dans la limite de son apport ; le reste incombe aux commandités.',
          ),
        },
        relierStep(
          7,
          'la responsabilité illimitée',
          'Associe chaque forme à sa caractéristique.',
          relier(
            'lmd_srit_l2_oge_ch3_p4_q7',
            'Relie chaque élément à sa caractéristique.',
            [
              ['Entreprise individuelle', 'une seule personne physique'],
              ['SNC', 'associés tous commerçants'],
              ['Commandité', 'responsable sur tous ses biens'],
              ['Commanditaire', 'risque limité à son apport'],
            ],
            'Plus la responsabilité est lourde, plus la confiance entre associés compte.',
          ),
        ),
      ],
    }),
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C3}_p5`,
      order: 5,
      title: 'Sociétés à responsabilité limitée et économie sociale',
      summary: 'Décrire la SA, la SAS et la SARL (associés, capital, dirigeants, commissaire aux comptes), expliquer le caractère hybride de la SARL et présenter les coopératives et les mutuelles.',
      conceptExplanation:
        "Dans les sociétés à **responsabilité limitée**, les associés ne risquent que leurs **apports** : leurs biens personnels sont protégés.\n\n" +
        "**La société anonyme (SA)**\n" +
        "• Un ou plusieurs **actionnaires** (on parle de SA unipersonnelle s’il n’y en a qu’un), **non commerçants**, responsables dans la **limite de leurs apports** ; les associés ne se connaissent pas forcément.\n" +
        "• **Capital minimal de 10 millions de F CFA**, divisé en **actions** d’une valeur nominale d’au moins **10 000 F**. Les actions sont **librement cessibles**.\n" +
        "• Gestion : un **conseil d’administration** ; lorsque la SA compte **trois actionnaires au plus**, elle peut être dirigée par un **administrateur général**.\n" +
        "• La dénomination est suivie ou précédée du sigle **SA**.\n\n" +
        "**La société par actions simplifiée (SAS)** : société de capitaux qui laisse une **grande liberté** aux associés pour organiser son fonctionnement dans les **statuts**. **Capital librement fixé**, responsabilité **limitée aux apports**. Elle est de plus en plus choisie par les **investisseurs du numérique** (startups) pour sa souplesse.\n\n" +
        "**La société à responsabilité limitée (SARL)**\n" +
        "• Une personne (**SARL unipersonnelle**) ou plusieurs.\n" +
        "• **Capital** d’au moins **1 million de F CFA**, divisé en **parts sociales** d’au moins **5 000 F**.\n" +
        "• Dirigée par un ou plusieurs **gérants**, aux pouvoirs les plus étendus.\n" +
        "• **Commissaire aux comptes** obligatoire si elle dépasse **deux des trois seuils** : capital supérieur à 10 millions, chiffre d’affaires annuel supérieur à 250 millions, effectif permanent supérieur à 50 personnes.\n" +
        "• Associés **non commerçants**, responsables dans la limite de leurs apports ; parts cédées à des tiers avec l’**accord des associés**.\n" +
        "Elle est **hybride** : elle emprunte aux **sociétés de capitaux** (responsabilité limitée, associés non commerçants) et aux **sociétés de personnes** (parts non librement cessibles, associés choisis).\n\n" +
        "**Le secteur social (économie sociale)** : des entreprises dont la propriété et la gestion relèvent d’un **groupe de membres** qui œuvrent pour leur **bien-être**, **sans but lucratif** : les **coopératives** (de producteurs, de consommateurs, d’épargne et de crédit) et les **mutuelles** (santé, assurance). Chaque membre y dispose en principe d’**une voix**, quel que soit son apport.",
      keyRule:
        'SA : capital ≥ 10 M, actions ≥ 10 000 F, libres ; conseil d’administration ou administrateur général (≤ 3 actionnaires). SAS : capital libre, statuts souples. SARL : capital ≥ 1 M, parts ≥ 5 000 F, gérant ; commissaire aux comptes si 2 seuils sur 3 dépassés ; hybride. Économie sociale : coopératives et mutuelles, sans but lucratif.',
      workedExample: {
        title: 'Choisir une forme juridique',
        statement:
          'Trois amis veulent créer une société de développement d’applications. Ils disposent de 3 millions de F CFA, veulent protéger leurs biens personnels, choisir eux-mêmes leurs futurs associés et rester simples. Plus tard, ils espèrent faire entrer des investisseurs. Quelle forme leur conseiller ?',
        methodSteps: [
          'Protéger les biens personnels → responsabilité limitée : SNC exclue.',
          'SA exclue pour l’instant : 3 millions ne suffisent pas pour atteindre le capital minimal de 10 millions.',
          'SARL possible : capital d’au moins 1 million atteint, parts de 5 000 F, gérant, contrôle des entrées de nouveaux associés.',
          'SAS possible aussi : capital libre et statuts souples, pratique pour accueillir plus tard des investisseurs.',
        ],
        conclusion: 'La SARL convient à un démarrage prudent entre associés choisis ; la SAS si l’arrivée d’investisseurs est au cœur du projet.',
        visualSchema: FIG.formes,
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Limitée',
          stepTitle: 'Ne risquer que son apport',
          paragraphText:
            '• Les associés ne répondent des dettes qu’à hauteur de leurs apports.\n' +
            '• Leurs biens personnels sont protégés.\n' +
            '• Ils ne sont pas commerçants.',
          visualSchema: FIG.formes,
          exercise: qcm(
            'lmd_srit_l2_oge_ch3_p5_q1',
            'Dans une société à responsabilité limitée aux apports, jusqu’où un associé répond-il des dettes de la société ?',
            ['Jusqu’au montant de son apport', 'Sur tous ses biens personnels', 'Jusqu’au double de son apport', 'Il ne répond jamais de rien, même pas de son apport'],
            0,
            'L’associé peut perdre ce qu’il a apporté, mais pas davantage.',
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'SA',
          stepTitle: 'La société anonyme',
          paragraphText:
            '• Capital d’au moins 10 millions de F CFA.\n' +
            '• Actions d’au moins 10 000 F, librement cessibles.\n' +
            '• Conseil d’administration, ou administrateur général si trois actionnaires au plus.',
          exercise: qcm(
            'lmd_srit_l2_oge_ch3_p5_q2',
            'Un groupe d’investisseurs veut créer une SA avec un capital de 6 millions de F CFA. Est-ce possible ?',
            [
              'Non, ce capital est insuffisant pour une SA',
              'Oui, le capital d’une SA est libre',
              'Oui, s’ils sont au moins sept',
              'Non, une SA ne peut pas avoir de capital',
            ],
            0,
            'Le capital minimal d’une SA est de 10 millions de F CFA ; avec 6 millions, ils peuvent choisir une SARL ou une SAS.',
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'SARL',
          stepTitle: 'La SARL',
          paragraphText:
            '• Un associé ou plusieurs.\n' +
            '• Capital d’au moins 1 million, parts d’au moins 5 000 F.\n' +
            '• Un ou plusieurs gérants.\n' +
            '• Parts cédées à des tiers avec l’accord des associés.',
          exercise: trou(
            'lmd_srit_l2_oge_ch3_p5_q3',
            'Une SARL constituée par une seule personne s’appelle une SARL ___.',
            ['unipersonnelle', 'en commandite', 'nationalisée', 'mixte'],
            0,
            'Avec un seul associé, on parle de SARL unipersonnelle.',
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Commissaire aux comptes',
          stepTitle: 'Deux seuils sur trois',
          paragraphText:
            '• Capital supérieur à 10 millions ?\n' +
            '• Chiffre d’affaires supérieur à 250 millions ?\n' +
            '• Effectif permanent supérieur à 50 ?\n' +
            '• Deux « oui » → commissaire aux comptes obligatoire.',
          exercise: qcm(
            'lmd_srit_l2_oge_ch3_p5_q4',
            'Une SARL a un capital de 5 millions, un chiffre d’affaires de 400 millions et 70 salariés permanents. Doit-elle nommer un commissaire aux comptes ?',
            [
              'Oui, elle dépasse deux seuils sur trois (chiffre d’affaires et effectif)',
              'Non, son capital est inférieur à 10 millions',
              'Non, une SARL n’en a jamais besoin',
              'Oui, mais seulement si les associés le demandent',
            ],
            0,
            '400 millions > 250 millions et 70 > 50 : deux seuils sont dépassés, le commissaire aux comptes est obligatoire.',
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Hybride',
          stepTitle: 'Pourquoi la SARL est hybride',
          paragraphText:
            '• Côté **capitaux** : responsabilité limitée, associés non commerçants.\n' +
            '• Côté **personnes** : parts non librement cessibles, associés choisis.\n' +
            '• Ce mélange en fait une société mixte.',
          exercise: qcm(
            'lmd_srit_l2_oge_ch3_p5_q5',
            'Qu’est-ce qui rapproche la SARL d’une société de personnes ?',
            [
              'Les parts ne peuvent pas être cédées librement à des tiers',
              'La responsabilité limitée aux apports',
              'Le capital divisé en actions librement négociables',
              'La présence d’un conseil d’administration',
            ],
            0,
            'L’agrément des associés pour l’entrée d’un tiers montre l’importance de la personne des associés ; la responsabilité limitée, elle, la rapproche des sociétés de capitaux.',
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'exemple',
          stepBadge: 'Exemple',
          stepTheme: 'Économie sociale',
          stepTitle: 'Coopératives et mutuelles',
          paragraphText:
            '• Un groupe de membres possède et gère l’entreprise.\n' +
            '• But : le bien-être des membres, pas le profit.\n' +
            '• En principe, un membre = une voix.',
          exercise: vraiFaux(
            'lmd_srit_l2_oge_ch3_p5_q6',
            'Une coopérative de producteurs de cacao appartient au secteur social : elle œuvre pour le bien-être de ses membres sans but lucratif.',
            true,
            'Coopératives et mutuelles forment l’économie sociale : propriété des membres, but non lucratif.',
          ),
        },
        relierStep(
          7,
          'les sociétés de capitaux',
          'Associe chaque forme à sa caractéristique.',
          relier(
            'lmd_srit_l2_oge_ch3_p5_q7',
            'Relie chaque forme à sa caractéristique.',
            [
              ['SA', 'capital d’au moins 10 millions'],
              ['SAS', 'statuts très souples'],
              ['SARL', 'dirigée par un gérant'],
              ['Mutuelle', 'sans but lucratif'],
            ],
            'Choisir une forme, c’est choisir un niveau de risque, un capital et un mode de gouvernance.',
          ),
        ),
      ],
    }),
  ],
};

export const OGE_CH4: CurriculumChapter = {
  id: C4,
  subjectId: 'lmd_oge',
  gradeLevel: 'lmd_srit_l2',
  order: 4,
  title: 'Chapitre 4 — L’entreprise et son environnement',
  summary:
    'Analyser l’environnement de l’entreprise (macro avec la grille PESTEL, méso, micro), ses contraintes, risques et opportunités, ses marchés amont et aval, puis les stratégies d’adaptation : impartition, intégration, concentration, diversification, recentrage, veille et innovation.',
  contentVersion: 2,
  source: `${SOURCE}, chapitre 4`,
  points: [
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C4}_p1`,
      order: 1,
      title: 'L’environnement et la grille PESTEL',
      summary: 'Définir l’environnement de l’entreprise, distinguer ses trois niveaux et analyser le macro-environnement avec la grille PESTEL.',
      conceptExplanation:
        "L’entreprise ne vit pas isolée : son **environnement** est l’ensemble des **éléments extérieurs** qui peuvent affecter, directement ou indirectement, ses **décisions**, ses **performances** et sa **survie**. Il lui fournit des moyens, mais aussi des contraintes et des risques.\n\n" +
        "On distingue trois niveaux : le **macro-environnement** (forces globales), le **méso-environnement** (structures intermédiaires du secteur) et le **micro-environnement** (acteurs proches, du quotidien).\n\n" +
        "**Le macro-environnement** regroupe les forces globales qui touchent **toutes** les entreprises. On l’analyse avec la grille **PESTEL** :\n" +
        "• **Politique** : stabilité du gouvernement (décisive avant d’entrer sur un nouveau marché), mesures protectionnistes, **politique fiscale** (des impôts avantageux attirent les entreprises), protection sociale.\n" +
        "• **Économique** : croissance du **PIB** (niveau de production du pays), **inflation**, **taux d’intérêt**, **taux de change**, **coûts salariaux** (compétitivité), **revenu disponible** (pouvoir d’achat). Par exemple, pour freiner une inflation forte, la banque centrale **relève ses taux d’intérêt** : le crédit coûte plus cher, la demande ralentit, ce qui calme la hausse des prix mais freine aussi l’activité ; pour l’entreprise, emprunter devient plus coûteux.\n" +
        "• **Socioculturel** : démographie, répartition des revenus, rôle des hommes et des femmes, mobilité, éducation, loisirs, modes de vie, qualification de la main-d’œuvre.\n" +
        "• **Technologique** : nouvelles techniques de fabrication, nouveaux produits, dépenses de R&D publiques et privées, vitesse de diffusion des technologies, obsolescence.\n" +
        "• **Écologique** : lois de protection de l’environnement, traitement des déchets, consommation d’énergie.\n" +
        "• **Légal** : droit du travail, législation sur la santé, normes de sécurité.\n\n" +
        "Utilisée de façon **prospective**, la grille aide à construire des **scénarios** : profiter des opportunités, composer avec les contraintes.",
      keyRule:
        'Environnement = éléments extérieurs qui affectent les décisions, les performances et la survie. Trois niveaux : macro, méso, micro. PESTEL : Politique, Économique, Socioculturel, Technologique, Écologique, Légal. Hausse des taux d’intérêt : freine l’inflation et l’activité, rend le crédit plus cher.',
      workedExample: {
        title: 'Analyse PESTEL d’un fournisseur d’accès à internet',
        statement:
          'Classer ces faits dans la grille PESTEL pour un fournisseur d’accès à internet : (1) une nouvelle taxe sur les services numériques ; (2) la hausse des taux d’intérêt bancaires ; (3) une population jeune et très connectée ; (4) l’arrivée de la fibre optique et de la 5G ; (5) une loi sur le recyclage des équipements électroniques ; (6) une loi sur la protection des données personnelles.',
        methodSteps: [
          '(1) Politique fiscale → **P**. (2) Coût du crédit → **E**.',
          '(3) Démographie et modes de vie → **S** (opportunité : forte demande).',
          '(4) Nouvelles technologies → **T** (opportunité, mais investissements lourds).',
          '(5) Déchets électroniques → **E** écologique. (6) Texte juridique à respecter → **L**.',
        ],
        conclusion: 'La grille oblige à passer en revue toutes les familles de facteurs, pour ne rater ni une menace ni une opportunité.',
        visualSchema: FIG.pestel,
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Environnement',
          stepTitle: 'Ce qui entoure l’entreprise',
          paragraphText:
            '• Les éléments extérieurs qui affectent ses décisions, ses performances, sa survie.\n' +
            '• Il apporte des moyens, des contraintes et des risques.\n' +
            '• Trois niveaux : macro, méso, micro.',
          visualSchema: FIG.niveaux,
          exercise: qcm(
            'lmd_srit_l2_oge_ch4_p1_q1',
            'Qu’appelle-t-on l’environnement de l’entreprise ?',
            [
              'L’ensemble des éléments extérieurs qui peuvent affecter ses activités',
              'Uniquement la nature autour de ses locaux',
              'L’ensemble de ses salariés',
              'Ses bureaux et ses équipements',
            ],
            0,
            'L’environnement comprend tous les éléments externes (économiques, politiques, concurrents…) qui agissent sur l’entreprise.',
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'PESTEL',
          stepTitle: 'Six familles de facteurs',
          paragraphText:
            '• **P**olitique, **É**conomique, **S**ocioculturel.\n' +
            '• **T**echnologique, **É**cologique, **L**égal.\n' +
            '• Des forces globales qui touchent toutes les entreprises.',
          visualSchema: FIG.pestel,
          exercise: qcm(
            'lmd_srit_l2_oge_ch4_p1_q2',
            'Dans la grille PESTEL, dans quelle famille range-t-on le vieillissement ou le rajeunissement de la population ?',
            ['Socioculturel', 'Technologique', 'Légal', 'Politique'],
            0,
            'La démographie fait partie des facteurs socioculturels.',
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Économie',
          stepTitle: 'Taux d’intérêt et inflation',
          paragraphText:
            '• Inflation forte → la banque centrale relève ses taux.\n' +
            '• Le crédit coûte plus cher, la demande ralentit.\n' +
            '• Les prix se calment, mais l’activité aussi.',
          exercise: qcm(
            'lmd_srit_l2_oge_ch4_p1_q3',
            'La banque centrale relève fortement ses taux d’intérêt pour lutter contre l’inflation. Quelle conséquence directe pour une entreprise qui veut emprunter pour acheter des serveurs ?',
            [
              'Son emprunt lui coûtera plus cher',
              'Son emprunt lui coûtera moins cher',
              'Elle n’aura plus besoin d’emprunter',
              'Aucune conséquence sur le coût du crédit',
            ],
            0,
            'Des taux plus élevés rendent le crédit plus coûteux ; c’est ainsi que l’on freine la demande, donc l’inflation.',
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'P ou L',
          stepTitle: 'Politique ou légal ?',
          paragraphText:
            '• **Politique** : les choix et la stabilité du gouvernement (fiscalité, protectionnisme).\n' +
            '• **Légal** : les textes en vigueur que l’entreprise doit respecter (droit du travail, normes).',
          exercise: qcm(
            'lmd_srit_l2_oge_ch4_p1_q4',
            'Une nouvelle norme de sécurité impose des équipements de protection dans tous les ateliers. Dans quelle famille PESTEL la classer ?',
            ['Légal', 'Socioculturel', 'Économique', 'Technologique'],
            0,
            'Les normes de sécurité, le droit du travail et la législation sur la santé relèvent du facteur légal.',
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Technologie',
          stepTitle: 'Le facteur technologique',
          paragraphText:
            '• Nouvelles façons de fabriquer.\n' +
            '• Nouveaux produits pour les clients.\n' +
            '• R&D et vitesse de diffusion des technologies.',
          exercise: trou(
            'lmd_srit_l2_oge_ch4_p1_q5',
            'L’arrivée de l’intelligence artificielle dans les logiciels de gestion est un facteur ___ de la grille PESTEL.',
            ['technologique', 'écologique', 'politique', 'légal'],
            0,
            'Une innovation qui change les produits et les façons de travailler relève du facteur technologique.',
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'exemple',
          stepBadge: 'Exemple',
          stepTheme: 'Prospective',
          stepTitle: 'Construire des scénarios',
          paragraphText:
            '• Passer en revue les six familles.\n' +
            '• Repérer les opportunités et les contraintes.\n' +
            '• Ajuster la stratégie en conséquence.',
          exercise: vraiFaux(
            'lmd_srit_l2_oge_ch4_p1_q6',
            'La grille PESTEL peut servir à imaginer des scénarios futurs pour que l’entreprise profite des opportunités et compose avec les contraintes.',
            true,
            'Utilisée de façon prospective, elle aide à anticiper l’évolution de l’environnement.',
          ),
        },
        relierStep(
          7,
          'la grille PESTEL',
          'Associe chaque fait à sa famille PESTEL.',
          relier(
            'lmd_srit_l2_oge_ch4_p1_q7',
            'Relie chaque fait à sa famille.',
            [
              ['Hausse du taux de change', 'économique'],
              ['Loi sur le recyclage', 'écologique'],
              ['Nouvelle réforme du Code du travail', 'légal'],
              ['Élections contestées', 'politique'],
            ],
            'Un même fait peut être une menace pour une entreprise et une opportunité pour une autre.',
          ),
        ),
      ],
    }),
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C4}_p2`,
      order: 2,
      title: 'Micro-environnement et méso-environnement',
      summary: 'Identifier les acteurs du micro-environnement et les structures du méso-environnement : institutions d’appui, filières, territoire, institutions régionales et régulateurs, syndicats, pouvoirs publics et fiscalité.',
      conceptExplanation:
        "**Le micro-environnement** regroupe les acteurs **directement liés** à l’activité de l’entreprise, avec qui elle interagit **chaque jour** : **clients**, **fournisseurs**, **concurrents**, **distributeurs**, **partenaires financiers**.\n\n" +
        "**Le méso-environnement** est fait des **structures intermédiaires** qui influencent l’entreprise **sans être ses clients**, ni des forces globales lointaines. Il se situe à l’échelle du **secteur** :\n" +
        "• **institutions et organismes d’appui** : chambres de commerce et d’industrie, organisations professionnelles (patronat, syndicats), agences de promotion des investissements, ONG et associations sectorielles ;\n" +
        "• **secteurs et filières** : règles et pratiques propres au secteur (banque, BTP, TIC, agriculture), normes professionnelles, certifications, réseaux d’entreprises ;\n" +
        "• **environnement territorial** : collectivités locales (communes, régions) avec leur fiscalité locale et leurs infrastructures, **clusters** et pôles de compétitivité, main-d’œuvre qualifiée disponible ;\n" +
        "• **institutions intermédiaires** : les **institutions régionales** (unions économiques et monétaires, communautés économiques régionales) qui fixent des règles influençant directement le secteur, et les **autorités de régulation sectorielles** (par exemple l’autorité de régulation des télécommunications, qui attribue les licences et les fréquences) ;\n" +
        "• **le pouvoir syndical** : il protège les intérêts des salariés ;\n" +
        "• **les pouvoirs publics**, surtout par la **fiscalité** : l’État prélève sur les **résultats** (impôt sur les bénéfices), sur le **patrimoine** (droits d’enregistrement, taxes) et sur les **opérations** (taxes sur les ventes, comme la TVA).",
      keyRule:
        'Micro : acteurs du quotidien (clients, fournisseurs, concurrents, distributeurs, banques). Méso : structures intermédiaires du secteur (organismes d’appui, filières et normes, collectivités et clusters, institutions régionales et régulateurs, syndicats, pouvoirs publics). Fiscalité : sur les résultats, le patrimoine et les opérations.',
      workedExample: {
        title: 'Cartographier l’environnement d’une startup de paiement mobile',
        statement:
          'Une startup lance une application de paiement mobile. Elle a des utilisateurs, s’appuie sur un opérateur télécom, affronte d’autres applications, doit obtenir un agrément de la banque centrale, fait partie d’un cluster de startups et paie l’impôt sur les bénéfices. Classer ces éléments.',
        methodSteps: [
          'Micro : les utilisateurs (clients), l’opérateur télécom (fournisseur, partenaire), les autres applications (concurrents).',
          'Méso : la banque centrale qui délivre l’agrément (régulateur), le cluster de startups (environnement territorial et réseau).',
          'Méso, pouvoirs publics : l’impôt sur les bénéfices (fiscalité sur les résultats).',
        ],
        conclusion: 'Le micro-environnement se gère au quotidien ; le méso-environnement fixe les règles du jeu du secteur.',
        visualSchema: FIG.niveaux,
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Micro',
          stepTitle: 'Les acteurs du quotidien',
          paragraphText:
            '• Clients, fournisseurs, concurrents.\n' +
            '• Distributeurs, partenaires financiers.\n' +
            '• L’entreprise interagit avec eux chaque jour.',
          visualSchema: FIG.niveaux,
          exercise: qcm(
            'lmd_srit_l2_oge_ch4_p2_q1',
            'Lequel de ces acteurs appartient au micro-environnement d’une entreprise ?',
            ['Son principal concurrent', 'L’évolution démographique du pays', 'Une institution monétaire régionale', 'Le taux d’inflation'],
            0,
            'Le concurrent est un acteur proche, en interaction directe ; démographie et inflation relèvent du macro, l’institution régionale du méso.',
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Méso',
          stepTitle: 'Les structures intermédiaires',
          paragraphText:
            '• Elles influencent sans être clientes.\n' +
            '• Elles ne sont pas des forces globales lointaines.\n' +
            '• Elles se situent à l’échelle du secteur.',
          exercise: trou(
            'lmd_srit_l2_oge_ch4_p2_q2',
            'L’autorité qui attribue les licences et les fréquences aux opérateurs télécoms fait partie du ___ de ces opérateurs.',
            ['méso-environnement', 'micro-environnement', 'capital fixe', 'projet d’entreprise'],
            0,
            'Une autorité de régulation sectorielle est une structure intermédiaire : elle fixe les règles du secteur.',
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Territoire',
          stepTitle: 'L’environnement territorial',
          paragraphText:
            '• Collectivités locales : fiscalité locale, routes, électricité.\n' +
            '• Clusters et pôles de compétitivité.\n' +
            '• Main-d’œuvre qualifiée disponible sur place.',
          exercise: qcm(
            'lmd_srit_l2_oge_ch4_p2_q3',
            'Une entreprise de logiciels s’installe dans un parc technologique où se regroupent des startups, des écoles d’ingénieurs et des investisseurs. Quel élément du méso-environnement recherche-t-elle ?',
            ['Un cluster (pôle de compétitivité)', 'Un régulateur', 'Un fournisseur', 'Une mutuelle'],
            0,
            'Un regroupement d’entreprises, d’écoles et de financeurs sur un territoire est un cluster.',
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Fiscalité',
          stepTitle: 'Trois cibles de l’impôt',
          paragraphText:
            '• Sur les **résultats** : impôt sur les bénéfices.\n' +
            '• Sur le **patrimoine** : droits d’enregistrement, taxes.\n' +
            '• Sur les **opérations** : taxes sur les ventes (TVA).',
          exercise: qcm(
            'lmd_srit_l2_oge_ch4_p2_q4',
            'La taxe sur la valeur ajoutée prélevée à chaque vente touche l’entreprise :',
            ['dans ses opérations', 'dans son patrimoine', 'dans ses résultats', 'dans son capital social'],
            0,
            'La TVA est liée aux opérations de vente ; l’impôt sur les bénéfices touche les résultats.',
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Niveaux',
          stepTitle: 'Méso ou macro ?',
          paragraphText:
            '• **Macro** : touche toutes les entreprises (inflation, démographie).\n' +
            '• **Méso** : touche un secteur précis (régulateur, normes, filière).\n' +
            '• Un régulateur des télécoms ne concerne que ce secteur.',
          exercise: vraiFaux(
            'lmd_srit_l2_oge_ch4_p2_q5',
            'Une norme professionnelle propre au secteur bancaire fait partie du macro-environnement de toutes les entreprises.',
            false,
            'Elle ne concerne que le secteur bancaire : c’est un élément du méso-environnement.',
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'exemple',
          stepBadge: 'Exemple',
          stepTheme: 'Appui',
          stepTitle: 'Les organismes d’appui',
          paragraphText:
            '• Chambres de commerce et d’industrie.\n' +
            '• Agences de promotion des investissements.\n' +
            '• Organisations professionnelles, ONG sectorielles.',
          exercise: qcm(
            'lmd_srit_l2_oge_ch4_p2_q6',
            'Un investisseur étranger se fait accompagner par une agence publique qui simplifie ses démarches de création d’entreprise. Dans quelle catégorie du méso-environnement range-t-on cette agence ?',
            ['Les institutions et organismes d’appui', 'Le pouvoir syndical', 'Les concurrents', 'Les clients'],
            0,
            'Les agences de promotion des investissements sont des organismes d’appui.',
          ),
        },
        relierStep(
          7,
          'les niveaux de l’environnement',
          'Associe chaque élément à son niveau d’environnement.',
          relier(
            'lmd_srit_l2_oge_ch4_p2_q7',
            'Relie chaque élément à son niveau.',
            [
              ['Un client', 'micro-environnement'],
              ['Un régulateur sectoriel', 'méso-environnement'],
              ['La croissance du PIB', 'macro-environnement'],
              ['L’impôt sur les bénéfices', 'fiscalité sur les résultats'],
            ],
            'Du plus proche au plus lointain : micro, méso, macro.',
          ),
        ),
      ],
    }),
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C4}_p3`,
      order: 3,
      title: 'Contraintes, risques, opportunités et marchés',
      summary: 'Distinguer contraintes, risques et opportunités, relations de concurrence et de complémentarité, marchés amont (capitaux, approvisionnements, travail) et marché aval (clients).',
      conceptExplanation:
        "**Les effets de l’environnement sur l’entreprise**\n" +
        "• Une **contrainte** est une limite, une restriction ou une pression qui pèse sur le manager. Elle est soit **imposée** de l’extérieur (concurrence, groupes de pression, lois), soit **négociée** (avec les fournisseurs, les clients, sur les salaires). Exemples : un budget limité, un personnel peu qualifié.\n" +
        "• Un **risque** est la possibilité qu’un **événement incertain**, interne ou externe, survienne et **nuise** à l’atteinte des objectifs. Exemple : une grève des livreurs pour une entreprise de livraison.\n" +
        "• Une **opportunité** est une **situation favorable** que l’entreprise peut **exploiter** pour améliorer sa performance ou sa compétitivité. Exemple : l’essor des technologies de l’information et de la communication.\n\n" +
        "**Les relations entre entreprises**\n" +
        "• **Concurrence** : deux entreprises ou plus interviennent sur un **même marché**, comme offreurs ou comme demandeurs. Chaque entreprise est présente sur plusieurs marchés à la fois (biens et services, travail, capitaux, innovation).\n" +
        "• **Complémentarité** : elles coopèrent ou s’associent.\n\n" +
        "**Les marchés**\n" +
        "• Les **marchés amont** : l’entreprise y est **demandeuse** et exprime ses besoins à des fournisseurs. Le **marché des capitaux** (financer ses investissements et son exploitation), le **marché des approvisionnements** (consommations intermédiaires, biens d’équipement), le **marché du travail** (la main-d’œuvre, rémunérée par des salaires).\n" +
        "• Le **marché aval** : l’entreprise y est **offreuse** face à ses **clients**. C’est le plus important : de son évolution dépend la **survie** de l’entreprise. Elle y rencontre les entreprises qui vendent les mêmes produits ou des **substituts** proches. Analyser la clientèle, ses besoins et leur évolution est indispensable.",
      keyRule:
        'Contrainte : limite imposée ou négociée. Risque : événement incertain qui nuirait aux objectifs. Opportunité : situation favorable à exploiter. Concurrence (même marché) ou complémentarité (coopération). Amont : l’entreprise achète (capitaux, approvisionnements, travail). Aval : elle vend à ses clients, marché décisif.',
      workedExample: {
        title: 'Diagnostiquer une entreprise de livraison',
        statement:
          'Une entreprise de livraison à domicile constate : la vente en ligne explose ; ses livreurs menacent de faire grève ; elle doit respecter le Code de la route et une nouvelle loi sur les horaires de travail ; elle cherche un crédit pour acheter des motos ; une concurrente propose des prix plus bas. Classer ces faits.',
        methodSteps: [
          'Opportunité : l’essor de la vente en ligne (plus de colis à livrer).',
          'Risque : la grève possible (événement incertain qui nuirait aux objectifs).',
          'Contraintes imposées : le Code de la route et la loi sur les horaires.',
          'Marché amont : le crédit (marché des capitaux), les motos (approvisionnements). Marché aval : la concurrente qui casse les prix menace ses ventes.',
        ],
        conclusion: 'Ce diagnostic prépare le choix d’une stratégie : profiter de l’opportunité tout en réduisant les risques.',
        visualSchema: FIG.marches,
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Contrainte',
          stepTitle: 'Une limite qui pèse sur le manager',
          paragraphText:
            '• **Imposée** : concurrence, lois, groupes de pression.\n' +
            '• **Négociée** : fournisseurs, clients, salaires.\n' +
            '• Exemples : budget limité, personnel peu qualifié.',
          exercise: qcm(
            'lmd_srit_l2_oge_ch4_p3_q1',
            'Les conditions de paiement qu’une entreprise discute avec ses fournisseurs sont une contrainte :',
            ['négociée', 'imposée par la loi', 'technologique', 'inexistante'],
            0,
            'Les relations avec les fournisseurs, les clients ou sur les salaires donnent lieu à des contraintes négociées.',
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Risque ou opportunité',
          stepTitle: 'Ce qui nuit, ce qui aide',
          paragraphText:
            '• **Risque** : événement incertain qui nuirait aux objectifs.\n' +
            '• **Opportunité** : situation favorable à exploiter.\n' +
            '• Les deux peuvent venir de l’intérieur ou de l’extérieur.',
          exercise: qcm(
            'lmd_srit_l2_oge_ch4_p3_q2',
            'Pour une école de formation en informatique, la forte demande des entreprises en développeurs est :',
            ['une opportunité', 'un risque', 'une contrainte imposée', 'un marché amont'],
            0,
            'C’est une situation favorable que l’école peut exploiter en ouvrant de nouvelles formations.',
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Relations',
          stepTitle: 'Concurrence ou complémentarité',
          paragraphText:
            '• **Concurrence** : même marché, comme offreurs ou demandeurs.\n' +
            '• **Complémentarité** : coopération, association.\n' +
            '• Une entreprise agit sur plusieurs marchés à la fois.',
          exercise: vraiFaux(
            'lmd_srit_l2_oge_ch4_p3_q3',
            'Deux entreprises qui cherchent à recruter les mêmes ingénieurs sont en concurrence sur le marché du travail, même si elles vendent des produits différents.',
            true,
            'Elles sont toutes deux demandeuses sur le même marché du travail : c’est une relation de concurrence.',
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Amont ou aval',
          stepTitle: 'Acheter ou vendre ?',
          paragraphText:
            '• L’entreprise **achète** → marché **amont** (capitaux, approvisionnements, travail).\n' +
            '• L’entreprise **vend** → marché **aval** (clients).',
          visualSchema: FIG.marches,
          exercise: qcm(
            'lmd_srit_l2_oge_ch4_p3_q4',
            'Une entreprise émet des obligations pour financer la construction d’une usine. Sur quel marché intervient-elle ?',
            ['Le marché des capitaux (amont)', 'Le marché aval', 'Le marché du travail', 'Le marché des approvisionnements'],
            0,
            'Elle cherche des financements : elle est demandeuse sur le marché des capitaux, un marché amont.',
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Aval',
          stepTitle: 'Le marché décisif',
          paragraphText:
            '• Le marché aval est celui des **clients**.\n' +
            '• De lui dépend la survie de l’entreprise.\n' +
            '• On y affronte aussi les produits de **substitution**.',
          exercise: qcm(
            'lmd_srit_l2_oge_ch4_p3_q5',
            'Pourquoi le marché aval est-il considéré comme le plus important pour l’entreprise ?',
            [
              'Parce que c’est là qu’elle vend à ses clients, et sa survie en dépend',
              'Parce que c’est là qu’elle recrute ses salariés',
              'Parce que c’est là qu’elle emprunte',
              'Parce qu’il n’y a jamais de concurrence',
            ],
            0,
            'Sans ventes, l’entreprise ne peut ni payer ses charges ni survivre ; d’où l’importance d’analyser la clientèle.',
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'exemple',
          stepBadge: 'Exemple',
          stepTheme: 'Substituts',
          stepTitle: 'Les produits de substitution',
          paragraphText:
            '• Un substitut répond au même besoin autrement.\n' +
            '• Il est un concurrent sur le marché aval.\n' +
            '• Exemple : l’appel vidéo en ligne face à l’appel téléphonique classique.',
          exercise: trou(
            'lmd_srit_l2_oge_ch4_p3_q6',
            'Pour une compagnie d’autocars, le train qui relie les mêmes villes est un produit de ___.',
            ['substitution', 'capital fixe', 'consommation intermédiaire', 'franchise'],
            0,
            'Le train répond au même besoin (voyager entre deux villes) : c’est un substitut, donc un concurrent sur le marché aval.',
          ),
        },
        relierStep(
          7,
          'l’entreprise et son environnement',
          'Associe chaque situation à la notion correspondante.',
          relier(
            'lmd_srit_l2_oge_ch4_p3_q7',
            'Relie chaque situation à sa notion.',
            [
              ['Une grève possible', 'risque'],
              ['Un nouveau marché qui s’ouvre', 'opportunité'],
              ['Un budget limité', 'contrainte'],
              ['Recruter des salariés', 'marché du travail'],
            ],
            'Ce diagnostic est la première étape avant de choisir une stratégie.',
          ),
        ),
      ],
    }),
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C4}_p4`,
      order: 4,
      title: 'Les stratégies d’impartition',
      summary: 'Coopérer sans perdre son autonomie juridique : sous-traitance, concession, cession de licence, franchise et groupement d’intérêt économique (GIE).',
      conceptExplanation:
        "Pour s’adapter à un environnement concurrentiel, l’entreprise peut **coopérer** avec d’autres. Dans les **stratégies d’impartition**, les entreprises concluent des contrats de coopération **sans perdre leur autonomie juridique** : chacune reste une société distincte.\n\n" +
        "• **La sous-traitance** : une entreprise, le **donneur d’ordre**, confie une partie de sa production à une entreprise tierce, le **sous-traitant**, qui travaille selon ses **directives** ou ses **spécifications techniques**.\n" +
        "• **La concession** : le **concédant** s’engage à approvisionner le **concessionnaire** en produits de **sa marque** et à l’assister. En échange, le concessionnaire accepte la **politique commerciale** du concédant, respecte des **quotas de vente** et un **cahier des charges**, et assure le **service après-vente** (exemple : un concessionnaire automobile).\n" +
        "• **La cession de licence** : le **cédant** autorise le **cessionnaire** à utiliser son **brevet** d’invention ou son **savoir-faire**, contre une **rémunération** (redevance) ; il peut aussi lui apporter une aide technique.\n" +
        "• **La franchise** : le **franchiseur** met à la disposition des **franchisés** une **marque** et une gamme de produits originale, avec une **assistance technique et commerciale** (publicité, promotion), en échange d’une **redevance proportionnelle aux ventes** (souvent avec un droit d’entrée). Exemple : une chaîne de restauration rapide.\n" +
        "• **Le groupement d’intérêt économique (GIE)** : deux entreprises ou plus réunissent des moyens dans une **nouvelle personne morale** pour des **actions communes** (études et recherche, services commerciaux, logistique). Il peut être constitué **sans capital** ; son objet doit **prolonger** l’activité de ses membres ; il **n’a pas vocation à faire des bénéfices** pour lui-même.",
      keyRule:
        'Impartition = coopération sans perte d’autonomie juridique. Sous-traitance : donneur d’ordre → sous-traitant. Concession : produits de la marque + assistance contre quotas, politique commerciale, SAV. Licence : usage d’un brevet ou savoir-faire contre redevance. Franchise : marque, gamme, assistance contre redevance sur les ventes. GIE : moyens mis en commun, sans but de profit.',
      workedExample: {
        title: 'Choisir le bon contrat',
        statement:
          'Une entreprise de télécoms veut (1) faire installer ses antennes par une PME spécialisée, selon ses plans ; (2) ouvrir 50 boutiques à son enseigne tenues par des commerçants indépendants qui paient un pourcentage de leurs ventes ; (3) s’associer avec deux concurrents pour mutualiser un centre de recherche, sans but lucratif. Quel contrat pour chaque cas ?',
        methodSteps: [
          '(1) La PME installe selon les spécifications du donneur d’ordre → **sous-traitance**.',
          '(2) Marque, assistance et redevance proportionnelle aux ventes, commerçants indépendants → **franchise**.',
          '(3) Moyens communs dans une nouvelle personne morale, sans bénéfice recherché → **GIE**.',
        ],
        conclusion: 'Dans les trois cas, chaque entreprise garde sa personnalité juridique : c’est la marque de l’impartition.',
        visualSchema: FIG.impartition,
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Impartition',
          stepTitle: 'Coopérer en restant autonome',
          paragraphText:
            '• Des contrats de coopération entre entreprises.\n' +
            '• Chacune garde sa **personnalité juridique**.\n' +
            '• Cinq formes : sous-traitance, concession, licence, franchise, GIE.',
          visualSchema: FIG.impartition,
          exercise: qcm(
            'lmd_srit_l2_oge_ch4_p4_q1',
            'Qu’ont en commun toutes les stratégies d’impartition ?',
            [
              'Les entreprises coopèrent sans perdre leur autonomie juridique',
              'Les entreprises fusionnent en une seule',
              'Une entreprise disparaît au profit de l’autre',
              'L’État prend le contrôle des entreprises',
            ],
            0,
            'L’impartition repose sur des contrats ; aucune entreprise ne perd sa personnalité juridique, contrairement à la fusion.',
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Sous-traitance',
          stepTitle: 'Donneur d’ordre et sous-traitant',
          paragraphText:
            '• Le donneur d’ordre confie une partie de sa production.\n' +
            '• Le sous-traitant suit ses directives et spécifications.\n' +
            '• Exemple : fabriquer des pièces selon les plans du client.',
          exercise: trou(
            'lmd_srit_l2_oge_ch4_p4_q2',
            'L’entreprise qui confie une partie de sa production à une autre, selon ses spécifications, est le ___.',
            ['donneur d’ordre', 'franchisé', 'concessionnaire', 'commanditaire'],
            0,
            'Dans la sous-traitance, le donneur d’ordre fixe les spécifications et le sous-traitant exécute.',
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Concession',
          stepTitle: 'Les obligations du concessionnaire',
          paragraphText:
            '• Accepter la politique commerciale du concédant.\n' +
            '• Respecter les quotas de vente et le cahier des charges.\n' +
            '• Assurer le service après-vente.',
          exercise: qcm(
            'lmd_srit_l2_oge_ch4_p4_q3',
            'Un garage vend en exclusivité les véhicules d’une marque, doit atteindre un nombre minimal de ventes et assure l’entretien des voitures vendues. De quel contrat s’agit-il ?',
            ['Une concession', 'Une cession de licence', 'Un GIE', 'Une fusion'],
            0,
            'Produits de la marque, quotas de vente et service après-vente : ce sont les obligations du concessionnaire.',
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Licence ou franchise',
          stepTitle: 'Un brevet ou tout un concept ?',
          paragraphText:
            '• **Licence** : le droit d’utiliser un brevet ou un savoir-faire.\n' +
            '• **Franchise** : une marque, une gamme et une assistance complète.\n' +
            '• Dans les deux cas, une redevance.',
          exercise: qcm(
            'lmd_srit_l2_oge_ch4_p4_q4',
            'Une entreprise autorise un fabricant étranger à utiliser son procédé breveté de recyclage des batteries, contre une redevance. De quel contrat s’agit-il ?',
            ['Une cession de licence', 'Une franchise', 'Une sous-traitance', 'Une concession'],
            0,
            'L’autorisation d’exploiter un brevet contre rémunération est une cession de licence.',
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'GIE',
          stepTitle: 'Un GIE ne cherche pas le profit',
          paragraphText:
            '• Une nouvelle personne morale, parfois sans capital.\n' +
            '• Son objet prolonge l’activité de ses membres.\n' +
            '• Il n’a pas vocation à faire des bénéfices pour lui-même.',
          exercise: vraiFaux(
            'lmd_srit_l2_oge_ch4_p4_q5',
            'Un GIE est créé principalement pour réaliser ses propres bénéfices, distincts de l’activité de ses membres.',
            false,
            'Le GIE est l’auxiliaire de ses membres : il les aide dans leur activité, sans vocation à faire des bénéfices.',
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'exemple',
          stepBadge: 'Exemple',
          stepTheme: 'Franchise',
          stepTitle: 'La redevance proportionnelle',
          paragraphText:
            '• Le franchisé reste un commerçant indépendant.\n' +
            '• Il paie une redevance calculée sur ses ventes.\n' +
            '• En échange : marque, produits, assistance, publicité.',
          exercise: qcm(
            'lmd_srit_l2_oge_ch4_p4_q6',
            'Un franchisé réalise 40 millions de F CFA de ventes dans l’année. La redevance prévue est de 5 % des ventes. Combien verse-t-il au franchiseur ?',
            ['2 millions', '5 millions', '8 millions', '0,2 million'],
            0,
            '5 % de 40 millions = 0,05 × 40 = 2 millions de F CFA.',
          ),
        },
        relierStep(
          7,
          'l’impartition',
          'Associe chaque contrat à son idée clé.',
          relier(
            'lmd_srit_l2_oge_ch4_p4_q7',
            'Relie chaque contrat à son idée clé.',
            [
              ['Sous-traitance', 'produire selon les plans d’un autre'],
              ['Cession de licence', 'utiliser un brevet'],
              ['Franchise', 'redevance sur les ventes'],
              ['GIE', 'moyens communs sans profit'],
            ],
            'L’impartition permet de grandir ou de se spécialiser sans fusionner.',
          ),
        ),
      ],
    }),
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C4}_p5`,
      order: 5,
      title: 'Intégration, concentration, diversification et veille',
      summary: 'Distinguer fusion et absorption, définir le groupe, reconnaître la concentration verticale, horizontale ou conglomérale, opposer diversification et recentrage, et présenter les stratégies de veille et d’innovation.',
      conceptExplanation:
        "**Les stratégies d’intégration** : cette fois, des entreprises **s’unissent** et certaines **perdent leur personnalité juridique**.\n" +
        "• **La fusion** : plusieurs entreprises se mettent en commun pour former une **seule et nouvelle** entreprise ; celles qui fusionnent **disparaissent** (elles perdent leur personnalité morale).\n" +
        "• **L’absorption** : une entreprise **absorbante** (en général la plus grande) rachète une autre ; l’absorbante **conserve** sa personnalité juridique, l’**absorbée disparaît**.\n" +
        "• On y ajoute l’**apport partiel d’actif** (une société apporte une branche d’activité à une autre) et la **scission** (une société se partage en plusieurs).\n" +
        "Ces opérations conduisent souvent à un **groupe** : un ensemble de sociétés liées économiquement et financièrement, **contrôlées par un même centre de décision** (la société mère et ses filiales).\n\n" +
        "**La concentration** accroît la taille de l’entreprise et sa position face à la concurrence :\n" +
        "• **verticale** : regrouper des entreprises aux activités **complémentaires** d’une même filière (de la matière première au produit fini et à la distribution) ;\n" +
        "• **horizontale** : regrouper des entreprises qui produisent le **même type** de biens ou de services ;\n" +
        "• **conglomérale** : regrouper des entreprises aux activités **sans lien** entre elles.\n\n" +
        "**Diversification et recentrage**\n" +
        "• La **diversification** évite de dépendre d’un seul produit ou d’un seul marché ; elle doit rester **limitée**, car on ne peut être efficace partout.\n" +
        "• Le **recentrage** corrige une diversification excessive : renforcer les métiers où l’entreprise est **compétente** et **abandonner** les autres.\n\n" +
        "**Veille et innovation**\n" +
        "• La **veille** : installer un **observatoire** qui repère tous les changements de l’environnement (technologies, concurrents, lois) pour s’y adapter sans retard.\n" +
        "• L’**innovation** : réagir à une opportunité ou à un risque décelé par de nouveaux produits ou de nouveaux procédés.",
      keyRule:
        'Fusion : toutes disparaissent au profit d’une nouvelle. Absorption : l’absorbée disparaît, l’absorbante demeure. Groupe : sociétés contrôlées par un même centre de décision. Concentration verticale (filière), horizontale (même produit), conglomérale (sans lien). Diversification limitée ; recentrage sur les métiers maîtrisés. Veille et innovation.',
      workedExample: {
        title: 'Reconnaître les opérations d’un groupe',
        statement:
          'Un groupe de télécoms (1) rachète un concurrent qui disparaît ; (2) achète une usine de fibre optique qui lui fournissait ses câbles ; (3) se lance dans l’immobilier ; (4) dix ans plus tard, revend l’immobilier pour se consacrer aux télécoms et au numérique. Nommer chaque opération.',
        methodSteps: [
          '(1) Le concurrent disparaît, le groupe demeure → **absorption**, et c’est une **concentration horizontale** (même activité).',
          '(2) Le fournisseur de câbles est en amont de la même filière → **concentration verticale**.',
          '(3) Une activité sans lien avec les télécoms → **diversification**, de type **conglomérale**.',
          '(4) Abandonner l’activité où l’on n’est pas compétent → **recentrage**.',
        ],
        conclusion: 'Ces stratégies se succèdent souvent : on se diversifie pour réduire les risques, puis on se recentre quand la dispersion coûte trop cher.',
        visualSchema: FIG.concentration,
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Intégration',
          stepTitle: 'Fusion et absorption',
          paragraphText:
            '• **Fusion** : une société nouvelle naît, les anciennes disparaissent.\n' +
            '• **Absorption** : l’absorbée disparaît, l’absorbante demeure.\n' +
            '• Aussi : apport partiel d’actif, scission.',
          visualSchema: FIG.integration,
          exercise: qcm(
            'lmd_srit_l2_oge_ch4_p5_q1',
            'Une grande banque rachète une petite banque, qui disparaît ; la grande banque garde son nom et sa personnalité juridique. De quelle opération s’agit-il ?',
            ['Une absorption', 'Une fusion créant une société nouvelle', 'Une franchise', 'Une sous-traitance'],
            0,
            'L’absorbante conserve sa personnalité juridique, l’absorbée disparaît : c’est une absorption.',
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Groupe',
          stepTitle: 'Un même centre de décision',
          paragraphText:
            '• Plusieurs sociétés liées économiquement et financièrement.\n' +
            '• Une société mère contrôle des filiales.\n' +
            '• Résultat fréquent des opérations d’intégration.',
          exercise: trou(
            'lmd_srit_l2_oge_ch4_p5_q2',
            'Un ensemble de sociétés liées et contrôlées par un même centre de décision forme un ___.',
            ['groupe', 'GIE', 'ordre professionnel', 'syndicat'],
            0,
            'C’est la définition du groupe : société mère et filiales sous un contrôle commun.',
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Concentration',
          stepTitle: 'Verticale, horizontale, conglomérale',
          paragraphText:
            '• Même filière, étapes différentes → **verticale**.\n' +
            '• Même produit → **horizontale**.\n' +
            '• Aucun lien → **conglomérale**.',
          visualSchema: FIG.concentration,
          exercise: qcm(
            'lmd_srit_l2_oge_ch4_p5_q3',
            'Un fabricant d’huile de palme rachète des plantations de palmiers et un réseau de distribution. Quelle forme de concentration réalise-t-il ?',
            ['Verticale', 'Horizontale', 'Conglomérale', 'Aucune'],
            0,
            'Plantations (amont), fabrication et distribution (aval) : les étapes complémentaires d’une même filière, donc une concentration verticale.',
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Horizontale',
          stepTitle: 'Même produit, même étape',
          paragraphText:
            '• Deux concurrents qui s’unissent → horizontale.\n' +
            '• Un client et son fournisseur → verticale.\n' +
            '• Ne pas confondre les deux.',
          exercise: qcm(
            'lmd_srit_l2_oge_ch4_p5_q4',
            'Deux éditeurs de logiciels de comptabilité, concurrents, fusionnent. Quelle forme de concentration est-ce ?',
            ['Horizontale', 'Verticale', 'Conglomérale', 'Impartition'],
            0,
            'Ils produisent le même type de service : concentration horizontale.',
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Recentrage',
          stepTitle: 'Diversifier, puis se recentrer',
          paragraphText:
            '• **Diversification** : ne pas dépendre d’un seul produit ou marché.\n' +
            '• Elle doit rester limitée.\n' +
            '• **Recentrage** : garder les métiers maîtrisés, abandonner les autres.',
          exercise: qcm(
            'lmd_srit_l2_oge_ch4_p5_q5',
            'Un groupe présent dans l’informatique, l’hôtellerie et l’élevage vend ses hôtels et ses fermes pour se consacrer à l’informatique, son métier d’origine. Quelle stratégie suit-il ?',
            ['Le recentrage', 'La diversification', 'La concentration conglomérale', 'La sous-traitance'],
            0,
            'Abandonner les activités où il est moins compétent pour renforcer son métier principal : c’est le recentrage.',
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'exemple',
          stepBadge: 'Exemple',
          stepTheme: 'Veille',
          stepTitle: 'Observer pour s’adapter',
          paragraphText:
            '• **Veille** : un observatoire des changements (technologies, concurrents, lois).\n' +
            '• **Innovation** : répondre par de nouveaux produits ou procédés.\n' +
            '• Réagir sans retard.',
          exercise: vraiFaux(
            'lmd_srit_l2_oge_ch4_p5_q6',
            'Une entreprise qui charge une équipe de suivre en permanence les brevets déposés et les nouveaux produits de ses concurrents pratique une stratégie de veille.',
            true,
            'Installer un observatoire des changements de l’environnement pour s’y adapter sans retard, c’est la veille.',
          ),
        },
        relierStep(
          7,
          'les stratégies d’adaptation',
          'Associe chaque opération à sa définition.',
          relier(
            'lmd_srit_l2_oge_ch4_p5_q7',
            'Relie chaque opération à sa définition.',
            [
              ['Fusion', 'une société nouvelle remplace les anciennes'],
              ['Concentration verticale', 'activités complémentaires d’une filière'],
              ['Concentration conglomérale', 'activités sans lien'],
              ['Recentrage', 'retour aux métiers maîtrisés'],
            ],
            'Ces stratégies servent un même but : survivre et grandir dans un environnement concurrentiel.',
          ),
        ),
      ],
    }),
  ],
};
