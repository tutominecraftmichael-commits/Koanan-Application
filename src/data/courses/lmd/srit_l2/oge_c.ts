import type { CurriculumChapter } from '../../../../lib/curriculum/types';
import { makePoint, qcm, relier, relierStep, trou, vraiFaux } from '../entd_l2/_helpers';
import { chaines, matricielle, organigramme, processus, relation } from './_figures';

const C5 = 'lmd_srit_l2_oge_ch5';
const C6 = 'lmd_srit_l2_oge_ch6';
const SOURCE = 'SRIT L2 — Organisation et gestion des entreprises';

const FIG = {
  niveaux: organigramme(
    'Directions, départements et services',
    'Une direction regroupe des départements, un département regroupe des services ; chaque case a un responsable.',
    {
      label: 'Direction générale',
      enfants: [
        { label: 'Direction\nadministrative\net financière', enfants: [{ label: 'Comptabilité' }, { label: 'Trésorerie' }] },
        { label: 'Direction\ncommerciale', enfants: [{ label: 'Ventes' }, { label: 'Publicité' }] },
        { label: 'Direction\ntechnique', enfants: [{ label: 'Production' }, { label: 'Achats' }] },
      ],
    },
  ),
  fonctions: relation(
    'Les fonctions de l’entreprise',
    'Une fonction regroupe des tâches de même nature, qui concourent en permanence à un même objectif.',
    ['Fonction', 'Son rôle'],
    [
      ['Administrative (direction)', 'gestion globale, grandes orientations stratégiques'],
      ['Financière et comptable', 'enregistrer et évaluer les flux, fixer les prix d’après les coûts, financer les investissements'],
      ['Production (technique)', 'fabriquer les biens ou rendre les services, créer la valeur ajoutée'],
      ['Approvisionnement et logistique', 'gérer les flux de matières et d’informations'],
      ['Recherche et développement', 'innover, améliorer les produits et les services'],
      ['Ressources humaines', 'recruter, gérer et développer les salariés'],
      ['Commerciale (marketing, ventes)', 'connaître les clients, vendre, communiquer'],
    ],
  ),
  coordination: chaines(
    'Trois mécanismes de coordination',
    'Pour que des tâches divisées forment un tout, il faut les coordonner.',
    ['Mécanisme', 'Comment', 'Convient à'],
    [
      ['Ajustement mutuel', 'communication informelle\n(échanges, messages)', 'petites équipes,\nprojets innovants'],
      ['Supervision directe', 'un chef donne des ordres\net contrôle', 'unités simples,\nhiérarchie courte'],
      ['Standardisation', 'règles, procédures,\nnormes écrites', 'tâches répétitives,\ngrandes entreprises'],
    ],
    ['green', 'blue', 'violet'],
  ),
  centralisation: relation(
    'Centraliser ou décentraliser ?',
    'La centralisation garde les décisions au sommet ; la décentralisation les rapproche du terrain.',
    ['', 'Avantages', 'Inconvénients'],
    [
      ['Centralisation', 'coûts réduits, vision globale, coordination simple, sécurité pour les parties prenantes', 'lenteur, décisions parfois mal adaptées au terrain, bureaucratie'],
      ['Décentralisation', 'décisions de qualité près du terrain, engagement des acteurs, direction libérée de l’opérationnel', 'manque de cohérence, risque d’éclatement en baronnies (balkanisation)'],
    ],
  ),
  hierarchique: organigramme(
    'La structure hiérarchique',
    'Unicité de commandement : chaque salarié ne reçoit d’ordres que de son supérieur direct.',
    {
      label: 'Directeur général',
      enfants: [
        { label: 'Chef d’atelier A', enfants: [{ label: 'Équipe 1' }, { label: 'Équipe 2' }] },
        { label: 'Chef d’atelier B', enfants: [{ label: 'Équipe 3' }, { label: 'Équipe 4' }] },
      ],
    },
  ),
  fonctionnelle: organigramme(
    'La structure fonctionnelle',
    'L’entreprise est découpée par grandes fonctions ; chaque entité est spécialisée dans un domaine.',
    {
      label: 'Direction générale',
      enfants: [{ label: 'Production' }, { label: 'Marketing' }, { label: 'Finance' }, { label: 'Ressources\nhumaines' }],
    },
  ),
  divisionnelle: organigramme(
    'La structure divisionnelle',
    'Chaque division, par produit ou par zone, est autonome et possède ses propres fonctions ; la direction générale coordonne.',
    {
      label: 'Direction générale',
      enfants: [
        { label: 'Division\nproduit 1 (zone A)', color: 'orange', enfants: [{ label: 'Achats' }, { label: 'Production' }, { label: 'Ventes' }] },
        { label: 'Division\nproduit 2 (zone B)', color: 'orange', enfants: [{ label: 'Achats' }, { label: 'Production' }, { label: 'Ventes' }] },
      ],
    },
  ),
  matrice: matricielle(
    'La structure matricielle',
    'Chaque équipe dépend à la fois d’un responsable de fonction et d’un chef de projet : double commandement.',
    { direction: 'Direction générale', fonctions: ['Marketing', 'Production', 'Finance', 'Personnel'], projets: ['Chef de\nprojet 1', 'Chef de\nprojet 2', 'Chef de\nprojet 3'] },
  ),
  staff: organigramme(
    'La structure « staff and line »',
    'En pointillés, l’état-major (staff) conseille la direction sans donner d’ordres ; la ligne hiérarchique (line) commande.',
    {
      label: 'Direction générale',
      enfants: [{ label: 'Direction\nadministrative\net financière' }, { label: 'Direction\ncommerciale' }, { label: 'Direction de\nla production' }],
    },
    { staff: [{ label: 'Contrôle de gestion' }, { label: 'Conseil juridique' }] },
  ),
  projet: organigramme(
    'La structure par projet',
    'Des équipes temporaires se forment autour de chaque projet, sous l’autorité d’un chef de projet, et se dissolvent à la fin.',
    {
      label: 'Direction générale',
      enfants: [
        { label: 'Chef de\nprojet 1', color: 'orange' },
        { label: 'Chef de\nprojet 2', color: 'orange' },
        { label: 'Chef de\nprojet 3', color: 'orange' },
        { label: 'Chef de\nprojet 4', color: 'orange' },
      ],
    },
  ),
  types: relation(
    'Les six types de structures',
    'Chaque structure a ses forces et ses faiblesses : aucune n’est la meilleure dans l’absolu.',
    ['Structure', 'Principe', 'Point fort', 'Point faible'],
    [
      ['Hiérarchique', 'un seul chef par salarié', 'clarté, discipline', 'rigidité, lenteur'],
      ['Fonctionnelle', 'découpage par fonction', 'spécialisation', 'cloisonnement'],
      ['Divisionnelle', 'divisions autonomes par produit ou zone', 'responsabilisation', 'coût des doublons'],
      ['Matricielle', 'deux chefs : fonction et projet', 'innovation', 'conflits d’autorité'],
      ['Staff and line', 'commandement + conseil', 'expertise sans perdre l’unité', 'tensions terrain / experts'],
      ['Par projet', 'équipes temporaires', 'mobilisation des moyens', 'instabilité des postes'],
    ],
  ),
  contingence: relation(
    'L’environnement et la structure',
    'Plus l’environnement est stable, plus la structure peut être formalisée ; plus il est instable, plus elle doit être souple.',
    ['Environnement', 'Structure adaptée'],
    [
      ['Stable', 'formalisée (règles, procédures)'],
      ['Dynamique (changeant)', 'organique (souple, réactive)'],
      ['Complexe', 'décentralisée'],
      ['Hostile (crise)', 'centralisée'],
    ],
  ),
  facteurs: chaines(
    'Les facteurs de contingence',
    'Le choix d’une structure dépend de cinq facteurs principaux.',
    ['Facteur', 'Effet sur la structure'],
    [
      ['Stratégie', 'diversification → divisionnelle ;\nspécialisation → fonctionnelle'],
      ['Taille', 'plus de salariés → plus complexe\net plus formalisée'],
      ['Âge', 'plus ancienne → plus formalisée'],
      ['Technologie', 'production de masse → complexe ;\nà l’unité → hiérarchie courte'],
      ['Environnement', 'stable → formalisée ;\ninstable → souple'],
    ],
    ['blue', 'green'],
  ),
  numerique: chaines(
    'Le changement numérique',
    'Plus qu’un nouvel outil : une transformation des processus, des compétences et des comportements.',
    ['Adoption', 'Transformation', 'Évolution'],
    [
      ['de technologies\nnumériques', 'des processus\nde travail', 'des compétences\net des comportements'],
      ['ERP, CRM, IA,\nplateformes', 'automatisation,\nzéro papier', 'formation,\nnouvelles habitudes'],
    ],
    ['blue', 'violet', 'green'],
  ),
  enjeux: relation(
    'Les enjeux de la gestion du changement numérique',
    'Réussir, c’est tenir les cinq enjeux à la fois.',
    ['Enjeu', 'Question à se poser'],
    [
      ['Technologique', 'la solution répond-elle aux vrais besoins de l’entreprise ?'],
      ['Humain', 'les salariés comprennent-ils, acceptent-ils et savent-ils utiliser l’outil ?'],
      ['Organisationnel', 'quels processus, responsabilités, structures et modes de décision changent ?'],
      ['Stratégique', 'le projet est-il cohérent avec la stratégie globale ?'],
      ['Économique', 'l’investissement sera-t-il rentable ?'],
    ],
  ),
  resistances: relation(
    'Résistances au changement et réponses possibles',
    'À chaque cause de résistance, une réponse adaptée.',
    ['Cause de résistance', 'Réponse'],
    [
      ['peur de perdre son emploi', 'transparence, reconversion, nouvelles missions'],
      ['peur de ne pas maîtriser l’outil', 'formation, accompagnement'],
      ['perte des habitudes', 'transition progressive, montrer les gains'],
      ['manque d’informations', 'communication claire et régulière'],
      ['manque de participation', 'associer les utilisateurs dès le départ'],
      ['surcharge de travail', 'planifier la transition, renforts temporaires'],
      ['méfiance (surveillance)', 'expliquer l’usage des données'],
    ],
  ),
  acteurs: relation(
    'Les acteurs du changement numérique',
    'Chacun a un rôle précis ; le changement échoue si l’un d’eux manque.',
    ['Acteur', 'Rôle'],
    [
      ['Direction générale', 'vision, objectifs, ressources, communication, soutien visible'],
      ['Managers', 'expliquer, écouter, accompagner les équipes, repérer les difficultés'],
      ['Collaborateurs', 'participer, signaler les problèmes, améliorer les solutions'],
      ['DSI', 'choisir et déployer, intégrer, sécuriser, assister, maintenir'],
      ['Ressources humaines', 'former, gérer les compétences, communiquer, accompagner'],
    ],
  ),
  etapes: processus(
    'Les étapes de la gestion du changement numérique',
    'Une démarche structurée, du diagnostic à l’amélioration continue.',
    {
      direction: 'vertical',
      steps: [
        { label: '1. Diagnostiquer la situation initiale', kind: 'start', color: 'slate' },
        { label: '2. Définir la vision et les objectifs', kind: 'process', color: 'blue' },
        { label: '3. Communiquer', kind: 'process', color: 'violet' },
        { label: '4. Former les collaborateurs', kind: 'process', color: 'green' },
        { label: '5. Expérimenter (projet pilote)', kind: 'process', color: 'orange' },
        { label: 'Le pilote est-il concluant ?', kind: 'decision', color: 'orange', branchLabel: 'non : corriger et refaire un essai' },
        { label: '6. Déployer progressivement', kind: 'process', color: 'blue' },
        { label: '7. Évaluer et améliorer', kind: 'end', color: 'green' },
      ],
    },
  ),
  lewin: processus(
    'Le modèle de Kurt Lewin',
    'Trois temps : dégeler les anciennes pratiques, changer, puis figer les nouvelles.',
    {
      direction: 'vertical',
      steps: [
        { label: 'Décristallisation : remettre en question les anciennes pratiques, préparer', kind: 'start', color: 'blue' },
        { label: 'Changement : introduire les nouvelles méthodes et technologies', kind: 'process', color: 'violet' },
        { label: 'Recristallisation : les nouvelles pratiques deviennent la norme', kind: 'end', color: 'green' },
      ],
    },
  ),
  adkar: relation(
    'Le modèle ADKAR (exemple : un SIRH remplace les dossiers papier)',
    'Cinq étapes que chaque personne doit franchir, dans l’ordre.',
    ['Lettre', 'Dimension', 'Dans l’exemple'],
    [
      ['A', 'Awareness : conscience du besoin', 'les salariés comprennent pourquoi on abandonne le papier'],
      ['D', 'Desire : désir de participer', 'ils acceptent et veulent utiliser le système'],
      ['K', 'Knowledge : connaissances', 'ils sont formés au SIRH'],
      ['A', 'Ability : capacité à appliquer', 'ils réalisent vraiment leurs opérations dans le SIRH'],
      ['R', 'Reinforcement : renforcement', 'suivi, corrections, valorisation de l’usage'],
    ],
  ),
};

export const OGE_CH5: CurriculumChapter = {
  id: C5,
  subjectId: 'lmd_oge',
  gradeLevel: 'lmd_srit_l2',
  order: 5,
  title: 'Chapitre 5 — Les structures et l’organisation de l’entreprise',
  summary:
    'Identifier les fonctions, services, départements et directions, définir la structure et ses caractéristiques (spécialisation, hiérarchie, coordination, formalisation, centralisation), lire et construire les organigrammes des six structures types, puis choisir une structure selon les facteurs de contingence.',
  contentVersion: 2,
  source: `${SOURCE}, chapitre 5`,
  points: [
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C5}_p1`,
      order: 1,
      title: 'Fonctions, services, départements et directions',
      summary: 'Définir la fonction et reconnaître les grandes fonctions de l’entreprise, puis distinguer service, département, division et direction dans un organigramme.',
      conceptExplanation:
        "Pour produire efficacement et durer, l’entreprise s’**organise**. Premier niveau d’analyse : ses **fonctions**.\n\n" +
        "Une **fonction** est un ensemble de **tâches** regroupées selon leur **nature**, leur **finalité** ou leur **spécialisation**, confiées à un ou plusieurs travailleurs, qui concourent **de façon permanente** à un même objectif. Le cours retient :\n" +
        "• la fonction **administrative** (de direction) : gestion globale et grandes **orientations stratégiques** ;\n" +
        "• la fonction **financière et comptable** : enregistrer tous les flux (financiers, matériels) et les **évaluer** ; fixer les **prix** d’après le coût des produits ; choisir, évaluer et **financer les investissements** ;\n" +
        "• la fonction **production** (technique) : produire les biens ou les services, créer la **valeur ajoutée** ;\n" +
        "• la fonction **approvisionnement et logistique** : gérer les **flux de matières** et d’**informations** à l’intérieur et autour de l’entreprise ;\n" +
        "• la fonction **recherche et développement** (R&D) : **innover** et améliorer l’offre ;\n" +
        "• la fonction **ressources humaines** (RH) : **recruter** et **gérer** les salariés.\n" +
        "On y ajoute la fonction **commerciale** (marketing, ventes), présente dans presque tous les organigrammes.\n\n" +
        "**Les unités de l’organisation**, de la plus petite à la plus grande :\n" +
        "• le **service** : organe chargé d’**une branche d’activité** d’une fonction ; il réunit bureaux, ateliers ou magasins, des personnes et du matériel, sous l’autorité d’un **responsable** ;\n" +
        "• le **département** : un **regroupement de services** qui gère l’ensemble des activités d’un domaine précis, avec un responsable ;\n" +
        "• la **division** : sa dimension dépend de la **taille** de l’entreprise ; elle peut avoir celle d’un service, d’un département, voire d’une direction ;\n" +
        "• la **direction** : elle **regroupe des départements** ; ce sont les grandes entités de **pilotage** de l’entreprise.\n\n" +
        "L’**organigramme** est la représentation graphique de ces unités et de leurs liens d’autorité.",
      keyRule:
        'Fonction = tâches regroupées selon leur nature, concourant en permanence à un même objectif : administrative, financière et comptable, production, approvisionnement et logistique, R&D, RH (+ commerciale). Service ⊂ département ⊂ direction ; la division dépend de la taille. L’organigramme les représente.',
      workedExample: {
        title: 'Construire l’organigramme d’une PME',
        statement:
          'Une PME de fabrication de cartes électroniques a un directeur général, trois directeurs (administratif et financier, commercial, technique) et six services : comptabilité, trésorerie, ventes, publicité, production, achats. Construire son organigramme.',
        methodSteps: [
          'Au sommet : la direction générale.',
          'Deuxième niveau : les trois directions, chacune rattachée à la direction générale.',
          'Troisième niveau : rattacher chaque service à sa direction : comptabilité et trésorerie à la direction administrative et financière ; ventes et publicité à la direction commerciale ; production et achats à la direction technique.',
          'Relier par des traits verticaux : chaque trait est un lien d’autorité.',
        ],
        conclusion: 'L’organigramme montre d’un coup d’œil qui dépend de qui et comment le travail est réparti.',
        visualSchema: FIG.niveaux,
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Fonction',
          stepTitle: 'Qu’est-ce qu’une fonction ?',
          paragraphText:
            '• Des tâches regroupées selon leur nature ou leur finalité.\n' +
            '• Confiées à un ou plusieurs travailleurs.\n' +
            '• Elles concourent **en permanence** à un même objectif.',
          visualSchema: FIG.fonctions,
          exercise: qcm(
            'lmd_srit_l2_oge_ch5_p1_q1',
            'Le recrutement, la paie et la formation des salariés relèvent de quelle fonction ?',
            ['Ressources humaines', 'Production', 'Approvisionnement et logistique', 'Recherche et développement'],
            0,
            'Recruter et gérer les salariés sont les activités essentielles de la fonction RH.',
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Finance',
          stepTitle: 'La fonction financière et comptable',
          paragraphText:
            '• Enregistrer et évaluer tous les flux.\n' +
            '• Fixer les prix d’après les coûts.\n' +
            '• Choisir et financer les investissements.',
          exercise: qcm(
            'lmd_srit_l2_oge_ch5_p1_q2',
            'Le choix entre emprunter ou utiliser ses fonds propres pour acheter un nouveau serveur relève de la fonction :',
            ['financière et comptable', 'production', 'ressources humaines', 'commerciale'],
            0,
            'Le choix, l’évaluation et le plan de financement des investissements sont du ressort de la fonction financière.',
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Logistique',
          stepTitle: 'Approvisionnement et R&D',
          paragraphText:
            '• **Approvisionnement et logistique** : flux de matières et d’informations.\n' +
            '• **R&D** : innovation, amélioration de l’offre.\n' +
            '• **Production** : créer la valeur ajoutée.',
          exercise: trou(
            'lmd_srit_l2_oge_ch5_p1_q3',
            'Une équipe qui conçoit une nouvelle version plus économe en énergie d’un produit relève de la fonction ___.',
            ['recherche et développement', 'comptable', 'ressources humaines', 'administrative'],
            0,
            'Innover et améliorer l’offre de produits est la mission de la R&D.',
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Unités',
          stepTitle: 'Service, département, direction',
          paragraphText:
            '• **Service** : une branche d’activité, un responsable.\n' +
            '• **Département** : un regroupement de services.\n' +
            '• **Direction** : un regroupement de départements, rôle de pilotage.',
          visualSchema: FIG.niveaux,
          exercise: qcm(
            'lmd_srit_l2_oge_ch5_p1_q4',
            'Dans une entreprise, les services « paie », « recrutement » et « formation » sont regroupés sous un même responsable. Comment s’appelle ce regroupement ?',
            ['Un département', 'Une fonction', 'Une branche', 'Un groupe de sociétés'],
            0,
            'Un regroupement de services dans un domaine précis, avec un responsable à sa tête, est un département.',
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Division',
          stepTitle: 'La division change de taille',
          paragraphText:
            '• Sa dimension dépend de la taille de l’entreprise.\n' +
            '• Elle peut valoir un service, un département ou une direction.\n' +
            '• Ne pas lui donner un rang fixe.',
          exercise: vraiFaux(
            'lmd_srit_l2_oge_ch5_p1_q5',
            'Une division a toujours exactement la taille d’un service, quelle que soit l’entreprise.',
            false,
            'Selon la taille de l’entreprise, la division peut avoir la dimension d’un service, d’un département ou même d’une direction.',
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'exemple',
          stepBadge: 'Exemple',
          stepTheme: 'Organigramme',
          stepTitle: 'Lire un organigramme',
          paragraphText:
            '• Chaque case : une unité et son responsable.\n' +
            '• Chaque trait vertical : un lien d’autorité.\n' +
            '• En haut : la direction générale.',
          exercise: qcm(
            'lmd_srit_l2_oge_ch5_p1_q6',
            'Dans une entreprise, le service Trésorerie est rattaché à la direction administrative et financière, elle-même rattachée à la direction générale. Qui est le supérieur direct du responsable de la Trésorerie ?',
            ['Le directeur administratif et financier', 'Le directeur général', 'Le directeur commercial', 'Le responsable de la Comptabilité'],
            0,
            'Le supérieur direct est l’unité immédiatement au-dessus : la direction administrative et financière.',
          ),
        },
        relierStep(
          7,
          'les fonctions',
          'Associe chaque activité à sa fonction.',
          relier(
            'lmd_srit_l2_oge_ch5_p1_q7',
            'Relie chaque activité à sa fonction.',
            [
              ['Fixer les grandes orientations', 'fonction administrative'],
              ['Gérer les stocks et les livraisons', 'approvisionnement et logistique'],
              ['Fabriquer les produits', 'fonction production'],
              ['Recruter un technicien', 'ressources humaines'],
            ],
            'Chaque fonction se retrouve ensuite dans une direction ou un département de l’organigramme.',
          ),
        ),
      ],
    }),
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C5}_p2`,
      order: 2,
      title: 'La structure et ses caractéristiques',
      summary: 'Définir la structure (Mintzberg) et analyser ses caractéristiques : spécialisation, hiérarchie et autorité, mécanismes de coordination, formalisation, centralisation ou décentralisation.',
      conceptExplanation:
        "La **structure** correspond à la manière dont l’entreprise est **organisée** : c’est l’ensemble des dispositifs qui permettent la **division du travail** et la **coordination** entre les tâches. Pour **Henry Mintzberg**, c’est « la somme totale des moyens employés pour diviser le travail en tâches distinctes et pour ensuite assurer la coordination nécessaire entre ces tâches ». La structure sert la **stratégie**, et inversement elle l’influence : la relation est **réciproque**.\n\n" +
        "**Les caractéristiques d’une structure**\n" +
        "• La **spécialisation** : regrouper les activités par **domaines d’expertise** : par fonction, par produit, par marque, par circuit de distribution, par type de clients ou par zone.\n" +
        "• La **hiérarchie et l’autorité** : la hiérarchie est l’organisation **verticale** des responsabilités et du pouvoir ; l’autorité est le **droit** reconnu de donner des ordres, de décider et d’exiger leur application. Chacun connaît son **supérieur direct** et son **champ de décision**.\n" +
        "• La **coordination** : les mécanismes qui font travailler ensemble les unités : l’**ajustement mutuel** (les collaborateurs s’entendent entre eux par une communication **informelle** : discussions, messages) ; la **supervision directe** (un responsable donne des **instructions** et **contrôle** leur exécution) ; la **standardisation** (la coordination repose sur des **règles et des normes** : procédures, résultats attendus, qualifications).\n" +
        "• La **formalisation** : le **degré** auquel les règles, procédures et instructions sont **écrites** et codifiées.\n" +
        "• La **centralisation** : le degré auquel la **direction générale garde le pouvoir de décision**. Centraliser réduit les coûts, donne une vision globale et une coordination simple, mais ralentit les décisions, les éloigne du terrain et favorise la bureaucratie. Décentraliser améliore la qualité des décisions (prises près du terrain), engage les acteurs et libère la direction des problèmes opérationnels, mais risque le **manque de cohérence** et l’**éclatement** en baronnies (**balkanisation**).",
      keyRule:
        'Structure = moyens de diviser le travail et de le coordonner (Mintzberg). Caractéristiques : spécialisation, hiérarchie et autorité, coordination (ajustement mutuel, supervision directe, standardisation), formalisation (règles écrites), centralisation (pouvoir de décision au sommet) ou décentralisation.',
      workedExample: {
        title: 'Analyser l’organisation d’un centre d’assistance informatique',
        statement:
          'Dans un centre d’assistance, les techniciens sont répartis en trois équipes (matériel, logiciels, réseaux). Chaque appel suit une procédure écrite. Les techniciens s’entraident par messagerie interne. Le chef de centre valide seul tout achat au-delà de 50 000 F. Repérer les caractéristiques de la structure.',
        methodSteps: [
          'Trois équipes par domaine d’expertise → **spécialisation** par compétences.',
          'Procédure écrite pour chaque appel → forte **formalisation**, coordination par **standardisation**.',
          'Entraide par messagerie → **ajustement mutuel**.',
          'Achats validés par le seul chef → décision **centralisée** sur les dépenses.',
        ],
        conclusion: 'Une même structure combine plusieurs mécanismes ; l’analyse consiste à les nommer un par un.',
        visualSchema: FIG.coordination,
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Structure',
          stepTitle: 'Diviser puis coordonner',
          paragraphText:
            '• Diviser le travail en tâches distinctes.\n' +
            '• Coordonner ces tâches.\n' +
            '• Structure et stratégie s’influencent mutuellement.',
          exercise: qcm(
            'lmd_srit_l2_oge_ch5_p2_q1',
            'Selon Henry Mintzberg, la structure d’une organisation est :',
            [
              'la somme des moyens employés pour diviser le travail en tâches et assurer leur coordination',
              'la liste des produits de l’entreprise',
              'le montant du capital social',
              'le bâtiment où travaillent les salariés',
            ],
            0,
            'Diviser le travail et coordonner les tâches : ce sont les deux faces de la structure.',
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Spécialisation',
          stepTitle: 'Regrouper par expertise',
          paragraphText:
            '• Par fonction, par produit, par marque.\n' +
            '• Par circuit de distribution, par clients, par zone.\n' +
            '• Chaque unité devient experte de son domaine.',
          exercise: trou(
            'lmd_srit_l2_oge_ch5_p2_q2',
            'Un constructeur aéronautique qui organise ses unités en « avions », « hélicoptères » et « satellites » pratique une spécialisation par ___.',
            ['produit', 'fonction', 'zone', 'client'],
            0,
            'Les unités correspondent à des familles de produits : spécialisation par produit.',
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Coordination',
          stepTitle: 'Reconnaître le mécanisme',
          paragraphText:
            '• On s’entend entre collègues → **ajustement mutuel**.\n' +
            '• Un chef ordonne et contrôle → **supervision directe**.\n' +
            '• Une règle écrite dit quoi faire → **standardisation**.',
          visualSchema: FIG.coordination,
          exercise: qcm(
            'lmd_srit_l2_oge_ch5_p2_q3',
            'Dans une petite équipe de développeurs, chacun règle les problèmes en discutant directement avec ses collègues, sans passer par une procédure officielle. Quel mécanisme de coordination est utilisé ?',
            ['L’ajustement mutuel', 'La supervision directe', 'La standardisation', 'La centralisation'],
            0,
            'Une coordination par communication informelle entre collaborateurs est un ajustement mutuel.',
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Formalisation',
          stepTitle: 'Des règles écrites',
          paragraphText:
            '• La formalisation mesure ce qui est **écrit** et codifié.\n' +
            '• Règles, procédures, instructions.\n' +
            '• Elle permet de contrôler et de maîtriser le fonctionnement.',
          exercise: vraiFaux(
            'lmd_srit_l2_oge_ch5_p2_q4',
            'Une entreprise dont chaque tâche est décrite dans un manuel de procédures détaillé a un fort degré de formalisation.',
            true,
            'La formalisation est le degré auquel règles, procédures et instructions sont écrites et codifiées.',
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Centralisation',
          stepTitle: 'Centraliser a un prix',
          paragraphText:
            '• Centraliser : coûts réduits, vision globale, mais lenteur et décisions loin du terrain.\n' +
            '• Décentraliser : réactivité et engagement, mais risque d’incohérence.',
          visualSchema: FIG.centralisation,
          exercise: qcm(
            'lmd_srit_l2_oge_ch5_p2_q5',
            'Quel est le principal risque d’une décentralisation poussée à l’extrême ?',
            [
              'Un manque de cohérence, chaque unité agissant comme une baronnie',
              'Une direction surchargée de petites décisions',
              'Des décisions toujours plus lentes',
              'La disparition de toute initiative locale',
            ],
            0,
            'Trop de décentralisation fait éclater la structure : c’est la balkanisation. La surcharge et la lenteur sont, au contraire, des défauts de la centralisation.',
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'exemple',
          stepBadge: 'Exemple',
          stepTheme: 'Autorité',
          stepTitle: 'Hiérarchie et autorité',
          paragraphText:
            '• **Hiérarchie** : l’organisation verticale des responsabilités.\n' +
            '• **Autorité** : le droit de donner des ordres et d’exiger leur application.\n' +
            '• Chacun connaît son supérieur direct.',
          exercise: qcm(
            'lmd_srit_l2_oge_ch5_p2_q6',
            'Le chef d’équipe exige qu’un technicien termine une installation avant la fin de la journée. Sur quoi repose ce pouvoir ?',
            ['Sur l’autorité attachée à sa place dans la hiérarchie', 'Sur l’ajustement mutuel', 'Sur la culture de l’entreprise uniquement', 'Sur la spécialisation par produit'],
            0,
            'L’autorité est le droit reconnu de donner des ordres et d’exiger leur application, attaché à la position hiérarchique.',
          ),
        },
        relierStep(
          7,
          'les caractéristiques de la structure',
          'Associe chaque caractéristique à sa définition.',
          relier(
            'lmd_srit_l2_oge_ch5_p2_q7',
            'Relie chaque caractéristique à sa définition.',
            [
              ['Spécialisation', 'regrouper par domaines d’expertise'],
              ['Formalisation', 'règles et procédures écrites'],
              ['Centralisation', 'décisions gardées par la direction'],
              ['Supervision directe', 'un chef ordonne et contrôle'],
            ],
            'Ces critères permettent de dessiner l’architecture formelle de l’organisation.',
          ),
        ),
      ],
    }),
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C5}_p3`,
      order: 3,
      title: 'Structures hiérarchique, fonctionnelle et divisionnelle',
      summary: 'Reconnaître et représenter les structures hiérarchique (unicité de commandement), fonctionnelle (découpage par fonction) et divisionnelle (divisions autonomes par produit ou zone), avec leurs avantages et leurs inconvénients.',
      conceptExplanation:
        "**La structure hiérarchique** repose sur l’**autorité**, la **hiérarchie** et l’**unicité de commandement** : chaque salarié dépend d’**un seul supérieur direct**, de qui il reçoit **uniquement** ses ordres.\n" +
        "• Avantages : discipline et contrôle faciles, lignes d’autorité **claires**, commandement simple ; adaptée aux **environnements stables**.\n" +
        "• Inconvénients : **cloisonnement** entre services, initiatives peu stimulées, **rigidité** et **lenteur** des décisions (tout remonte), surcharge des niveaux supérieurs.\n\n" +
        "**La structure fonctionnelle** organise l’entreprise **par fonction** (production, marketing, finance, ressources humaines) : chaque entité est **spécialisée** dans un domaine.\n" +
        "• Avantages : **spécialisation** et efficacité technique, développement des compétences.\n" +
        "• Inconvénients : **cloisonnement** et difficulté de coordination **entre fonctions** ; chacun regarde sa fonction plutôt que le **client**.\n\n" +
        "**La structure divisionnelle** est organisée selon les **marchés** : des **divisions** par **produit** ou par **zone géographique**. Chaque division est **autonome** sur son portefeuille de produits ou de marchés et possède ses propres fonctions (achats, production, ventes) ; la direction générale, aidée d’experts, **coordonne** l’ensemble.\n" +
        "• Avantages : structure **décentralisée** qui permet de **mesurer la performance** de chaque division ; **motivation** et **responsabilisation** des responsables ; **adaptable** (on crée ou on cède une division facilement).\n" +
        "• Inconvénients : **coûteuse** (les mêmes services existent dans chaque division) ; **concurrence** entre divisions, avec des conflits de priorités ; exige des dirigeants **polyvalents**.\n\n" +
        "Repère : la hiérarchique répond à « qui commande ? », la fonctionnelle à « quel métier ? », la divisionnelle à « quel produit ou quel marché ? ».",
      keyRule:
        'Hiérarchique : un seul chef par salarié ; clair et discipliné, mais rigide et lent. Fonctionnelle : découpage par fonction ; spécialisée, mais cloisonnée. Divisionnelle : divisions autonomes par produit ou zone, chacune avec ses fonctions ; responsabilisante et adaptable, mais coûteuse.',
      workedExample: {
        title: 'Faire évoluer la structure d’une entreprise qui grandit',
        statement:
          'Une entreprise vendait un seul logiciel de comptabilité avec une structure fonctionnelle (développement, ventes, finance). Elle lance un logiciel de paie, puis s’installe dans deux nouveaux pays. Les fonctions se renvoient les problèmes et les clients étrangers se plaignent. Que proposer ?',
        methodSteps: [
          'Diagnostic : la structure fonctionnelle est cloisonnée et regarde la fonction plutôt que le client ; elle s’adapte mal à plusieurs produits et marchés.',
          'Proposition : une structure **divisionnelle**, par produit (comptabilité, paie) ou par zone (pays d’origine, nouveaux pays).',
          'Chaque division aura ses propres développeurs et vendeurs ; ses résultats seront mesurés séparément.',
          'Limite à surveiller : le coût des doublons et la concurrence entre divisions.',
        ],
        conclusion: 'La diversification des produits et des marchés pousse vers la structure divisionnelle.',
        visualSchema: FIG.divisionnelle,
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Hiérarchique',
          stepTitle: 'Un seul chef par salarié',
          paragraphText:
            '• Principe d’**unicité de commandement**.\n' +
            '• Les ordres descendent ligne par ligne.\n' +
            '• Adaptée aux environnements stables.',
          visualSchema: FIG.hierarchique,
          exercise: qcm(
            'lmd_srit_l2_oge_ch5_p3_q1',
            'Quel principe caractérise la structure hiérarchique ?',
            [
              'L’unicité de commandement : chaque salarié n’a qu’un supérieur direct',
              'La dualité de commandement',
              'Des équipes temporaires autour de projets',
              'Des divisions autonomes par produit',
            ],
            0,
            'Dans la structure hiérarchique, chaque salarié reçoit ses ordres d’un seul supérieur.',
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Limites',
          stepTitle: 'Rigidité et lenteur',
          paragraphText:
            '• Tout remonte au sommet : décisions lentes.\n' +
            '• Les niveaux supérieurs sont surchargés.\n' +
            '• Les initiatives sont peu stimulées.',
          exercise: vraiFaux(
            'lmd_srit_l2_oge_ch5_p3_q2',
            'La structure hiérarchique est particulièrement adaptée à un environnement très changeant qui exige des décisions rapides.',
            false,
            'Sa rigidité et la lenteur de ses décisions la réservent plutôt aux environnements stables.',
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Fonctionnelle',
          stepTitle: 'Un découpage par métier',
          paragraphText:
            '• Production, marketing, finance, RH.\n' +
            '• Spécialisation et compétences.\n' +
            '• Mais cloisonnement entre fonctions.',
          visualSchema: FIG.fonctionnelle,
          exercise: qcm(
            'lmd_srit_l2_oge_ch5_p3_q3',
            'Quel est le principal inconvénient de la structure fonctionnelle ?',
            [
              'Le cloisonnement et la difficulté de coordonner les fonctions entre elles',
              'L’absence de toute spécialisation',
              'Le coût des services dupliqués dans chaque division',
              'L’instabilité des postes en fin de projet',
            ],
            0,
            'Chaque fonction travaille dans son domaine et regarde peu le client : la coordination interfonctionnelle est difficile.',
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Divisionnelle',
          stepTitle: 'Reconnaître une structure divisionnelle',
          paragraphText:
            '• Sous la direction : des unités par **produit** ou par **zone**.\n' +
            '• Chaque unité a **ses propres** achats, production, ventes.\n' +
            '• Les mêmes fonctions se répètent d’une division à l’autre.',
          visualSchema: FIG.divisionnelle,
          exercise: qcm(
            'lmd_srit_l2_oge_ch5_p3_q4',
            'Une entreprise est organisée en trois unités, « Afrique de l’Ouest », « Afrique centrale » et « Europe », chacune avec ses propres équipes commerciales, techniques et financières. Quelle structure reconnaît-on ?',
            ['Divisionnelle (par zone)', 'Fonctionnelle', 'Hiérarchique simple', 'Par projet'],
            0,
            'Des unités autonomes par zone géographique, chacune avec ses fonctions : structure divisionnelle.',
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Coût',
          stepTitle: 'La divisionnelle coûte cher',
          paragraphText:
            '• Chaque division a ses propres services : des **doublons**.\n' +
            '• Les divisions peuvent se faire concurrence.\n' +
            '• Les dirigeants doivent être polyvalents.',
          exercise: trou(
            'lmd_srit_l2_oge_ch5_p3_q5',
            'La structure divisionnelle est coûteuse parce que les mêmes services sont ___ dans chaque division.',
            ['multipliés', 'supprimés', 'centralisés', 'sous-traités'],
            0,
            'Achats, production, ventes existent dans chaque division : les services sont multipliés.',
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'exemple',
          stepBadge: 'Exemple',
          stepTheme: 'Avantages',
          stepTitle: 'Mesurer chaque division',
          paragraphText:
            '• Chaque division a ses résultats propres.\n' +
            '• Ses responsables sont responsabilisés et motivés.\n' +
            '• On crée ou on cède une division facilement.',
          exercise: qcm(
            'lmd_srit_l2_oge_ch5_p3_q6',
            'La direction d’un groupe veut savoir précisément quel produit gagne de l’argent et lequel en perd, et pouvoir vendre facilement une activité. Quelle structure l’aide le plus ?',
            ['La structure divisionnelle', 'La structure hiérarchique simple', 'La structure fonctionnelle', 'L’ajustement mutuel'],
            0,
            'Chaque division étant autonome, on mesure ses performances et l’on peut la céder sans désorganiser le reste.',
          ),
        },
        relierStep(
          7,
          'les trois premières structures',
          'Associe chaque structure à son principe.',
          relier(
            'lmd_srit_l2_oge_ch5_p3_q7',
            'Relie chaque élément à son idée clé.',
            [
              ['Hiérarchique', 'un seul supérieur direct'],
              ['Fonctionnelle', 'découpage par métier'],
              ['Divisionnelle', 'unités par produit ou zone'],
              ['Cloisonnement', 'défaut de la fonctionnelle'],
            ],
            'Le choix dépend de la taille, de la diversité des produits et de la stabilité de l’environnement.',
          ),
        ),
      ],
    }),
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C5}_p4`,
      order: 4,
      title: 'Structures matricielle, staff and line et par projet',
      summary: 'Reconnaître et représenter la structure matricielle (double commandement), la structure staff and line (commandement et conseil) et la structure par projet (équipes temporaires), avec leurs avantages et leurs inconvénients.',
      conceptExplanation:
        "**La structure matricielle** (ou multidimensionnelle) combine les logiques **fonctionnelle** et **divisionnelle** : chaque personne relève de **deux lignes hiérarchiques**, un responsable de **fonction** et un chef de **projet** (ou de produit). C’est la **dualité de commandement**. La coordination passe surtout par l’**ajustement mutuel** ; des groupes de travail ad hoc se forment ; les décisions sont **décentralisées**.\n" +
        "• Avantages : chacun bénéficie des compétences de deux responsables ; plus d’**initiative** pour les équipes ; favorise l’**innovation** ; adaptée à un environnement **turbulent et complexe**.\n" +
        "• Inconvénients : **conflits d’autorité**, absence d’unité de commandement, lenteurs de décision, **ambiguïté des rôles**, coût en personnel.\n\n" +
        "**La structure « staff and line »** repose sur une **double ligne** : la **ligne hiérarchique** (**line**) détient l’autorité générale, le **pouvoir de commandement** ; l’**état-major** (**staff**), composé de **spécialistes** (contrôle de gestion, juridique, conseil en marketing), détient une autorité de **spécialité** : il **conseille**, aide à décider et contrôle, **sans donner d’ordres** aux opérationnels. Elle garde ainsi l’**unicité de commandement** de la hiérarchique tout en profitant des experts de la fonctionnelle.\n" +
        "• Avantages : réponse aux problèmes complexes ; associe la gestion à **court terme** (opérationnels) et à **long terme** (fonctionnels) ; adaptée aux environnements turbulents.\n" +
        "• Inconvénient : **conflits** entre « hommes de terrain » et « hommes de dossiers ».\n\n" +
        "**La structure par projet** est une organisation **temporaire** centrée sur des **projets** : des équipes ad hoc se forment pour la **durée** du projet sous l’autorité d’un **chef de projet**. Elle convient aux activités **non répétitives** (grands travaux, ingénierie complexe, développement d’un logiciel sur mesure).\n" +
        "• Avantages : le chef de projet **mobilise** les moyens nécessaires, **contrôle** le déroulement et résout les conflits ; adaptée aux environnements turbulents.\n" +
        "• Inconvénients : **instabilité des postes** et problèmes de **reconversion** du personnel à la fin du projet.",
      keyRule:
        'Matricielle : fonction + projet, deux chefs (dualité de commandement) ; innovante mais conflictuelle. Staff and line : la ligne commande, l’état-major conseille sans donner d’ordres ; expertise et unité de commandement, mais tensions terrain / experts. Par projet : équipes temporaires, chef de projet ; mobilisatrice, mais postes instables.',
      workedExample: {
        title: 'Organiser une entreprise d’ingénierie informatique',
        statement:
          'Une société d’ingénierie réalise des projets sur mesure (un système de billetterie, une application bancaire…). Ses ingénieurs appartiennent à des pôles de compétence (développement, réseaux, sécurité) et travaillent en même temps sur un projet. Un service de contrôle de gestion conseille la direction. Identifier les logiques présentes.',
        methodSteps: [
          'Pôles de compétence + projets, chaque ingénieur rattaché aux deux → **matricielle** (double commandement).',
          'Projets sur mesure, non répétitifs, avec un chef de projet → logique **par projet**.',
          'Contrôle de gestion qui conseille sans commander → un **staff**.',
          'Risque principal : conflits entre chef de pôle et chef de projet, à prévenir par des règles claires de priorité.',
        ],
        conclusion: 'Les entreprises réelles mélangent souvent plusieurs structures types ; on nomme chaque logique et on anticipe ses défauts.',
        visualSchema: FIG.matrice,
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Matricielle',
          stepTitle: 'Deux chefs à la fois',
          paragraphText:
            '• Un responsable de **fonction**.\n' +
            '• Un **chef de projet** (ou de produit).\n' +
            '• C’est la **dualité de commandement**.',
          visualSchema: FIG.matrice,
          exercise: qcm(
            'lmd_srit_l2_oge_ch5_p4_q1',
            'Une ingénieure réseau rend compte au responsable du pôle Réseaux et, pour son travail quotidien, au chef du projet « billetterie ». Dans quelle structure travaille-t-elle ?',
            ['Matricielle', 'Hiérarchique', 'Fonctionnelle pure', 'Divisionnelle'],
            0,
            'Deux lignes hiérarchiques, fonction et projet : c’est la structure matricielle.',
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Conflits',
          stepTitle: 'Le prix du double commandement',
          paragraphText:
            '• Conflits d’autorité entre les deux chefs.\n' +
            '• Ambiguïté des rôles.\n' +
            '• Décisions parfois lentes.',
          exercise: qcm(
            'lmd_srit_l2_oge_ch5_p4_q2',
            'Le chef de projet et le responsable de fonction donnent des consignes contradictoires au même technicien. Quel inconvénient de la structure matricielle cela illustre-t-il ?',
            ['Le conflit d’autorité', 'Le coût des doublons de services', 'L’instabilité des postes', 'La bureaucratie centralisée'],
            0,
            'Sans unité de commandement, deux chefs peuvent se contredire : c’est le conflit d’autorité.',
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Staff and line',
          stepTitle: 'Commander et conseiller',
          paragraphText:
            '• **Line** : la ligne hiérarchique, qui commande.\n' +
            '• **Staff** : l’état-major de spécialistes, qui conseille.\n' +
            '• Le staff ne donne pas d’ordres aux opérationnels.',
          visualSchema: FIG.staff,
          exercise: trou(
            'lmd_srit_l2_oge_ch5_p4_q3',
            'Dans une structure staff and line, le service juridique qui conseille la direction sans donner d’ordres fait partie du ___.',
            ['staff', 'line', 'marché aval', 'GIE'],
            0,
            'Le staff (état-major) regroupe les spécialistes qui conseillent ; la line détient le commandement.',
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Par projet',
          stepTitle: 'Activité répétitive ou non ?',
          paragraphText:
            '• Activité **non répétitive**, objectif daté → structure **par projet**.\n' +
            '• Équipe formée pour la durée du projet.\n' +
            '• Elle se dissout à la fin.',
          visualSchema: FIG.projet,
          exercise: qcm(
            'lmd_srit_l2_oge_ch5_p4_q4',
            'Une entreprise de travaux publics construit à la fois un pont, un échangeur et un barrage ; chaque chantier a son équipe et son chef, qui se séparent à la fin. Quelle structure utilise-t-elle ?',
            ['La structure par projet', 'La structure hiérarchique', 'La structure fonctionnelle', 'La structure staff and line'],
            0,
            'Des activités non répétitives, des équipes temporaires sous un chef de projet : structure par projet.',
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Inconvénients',
          stepTitle: 'Après le projet ?',
          paragraphText:
            '• Les postes sont instables.\n' +
            '• Il faut reclasser le personnel en fin de projet.\n' +
            '• Avantage : le chef de projet mobilise et contrôle les moyens.',
          exercise: vraiFaux(
            'lmd_srit_l2_oge_ch5_p4_q5',
            'Dans la structure par projet, la reconversion du personnel à la fin d’un projet peut poser problème.',
            true,
            'Les équipes étant temporaires, l’instabilité des postes et la reconversion sont les principaux inconvénients.',
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'exemple',
          stepBadge: 'Exemple',
          stepTheme: 'Comparer',
          stepTitle: 'Six structures, six logiques',
          paragraphText:
            '• Matricielle : innovation, mais conflits.\n' +
            '• Staff and line : expertise sans perdre l’unité de commandement.\n' +
            '• Par projet : mobilisation, mais instabilité.',
          visualSchema: FIG.types,
          exercise: qcm(
            'lmd_srit_l2_oge_ch5_p4_q6',
            'Une entreprise veut profiter de conseils d’experts tout en gardant un seul chef par salarié. Quelle structure lui convient ?',
            ['Staff and line', 'Matricielle', 'Fonctionnelle', 'Par projet'],
            0,
            'Le staff conseille, la line commande : l’unité de commandement est préservée et l’expertise est disponible.',
          ),
        },
        relierStep(
          7,
          'les structures complexes',
          'Associe chaque structure à son idée clé.',
          relier(
            'lmd_srit_l2_oge_ch5_p4_q7',
            'Relie chaque élément à son idée clé.',
            [
              ['Matricielle', 'dualité de commandement'],
              ['Staff', 'conseil sans ordres'],
              ['Line', 'pouvoir de commandement'],
              ['Par projet', 'équipes temporaires'],
            ],
            'Ces structures répondent aux environnements turbulents et complexes, au prix d’une coordination plus délicate.',
          ),
        ),
      ],
    }),
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C5}_p5`,
      order: 5,
      title: 'Les facteurs de contingence de la structure',
      summary: 'Expliquer comment la stratégie, la taille, l’âge, la technologie et l’environnement influencent le choix d’une structure, et choisir une structure adaptée à une situation.',
      conceptExplanation:
        "Il n’existe pas de structure idéale : le bon choix **dépend** de la situation. Les facteurs qui l’influencent sont appelés **facteurs de contingence**.\n\n" +
        "• **La stratégie** : pour **Alfred Chandler** (1962), « la structure suit la stratégie » : chaque changement de stratégie s’accompagne d’un changement de structure. Une entreprise qui se **diversifie** tend vers une structure **divisionnelle par produit** ; une stratégie de **spécialisation** va avec une structure **fonctionnelle**. À l’inverse, une structure peut **favoriser** ou **freiner** un changement de stratégie.\n" +
        "• **La taille** : une petite entreprise est très **souple**. Plus l’effectif augmente, plus la structure devient **complexe** et **formalisée**, avec une composante administrative développée, jusqu’à la **bureaucratie** qui freine la réactivité.\n" +
        "• **L’âge** : plus une entreprise **vieillit**, plus elle s’organise et se **formalise**, fruit de son expérience ; dans un secteur ancien, elle se plie aux habitudes en vigueur.\n" +
        "• **La technologie** (le processus de transformation) : plus le processus est **lourd et complexe** (production de masse), plus la structure est complexe. Dans la **production à l’unité**, la hiérarchie est **courte**, le travail peu standardisé, la structure **organique** : coordination par ajustement mutuel ou supervision directe. L’arrivée des **TIC** oblige à revoir l’organigramme (effectifs, lignes hiérarchiques).\n" +
        "• **L’environnement** : **stable** → structure **formalisée** ; **dynamique** → structure **organique** (souple, réactive) ; **complexe** → structure **décentralisée** ; **hostile** (crise) → structure **centralisée**, pour décider vite et d’une seule voix.",
      keyRule:
        'Facteurs de contingence : stratégie (Chandler : la structure suit la stratégie ; diversification → divisionnelle), taille (grande → formalisée), âge (ancienne → formalisée), technologie (masse → complexe ; unité → hiérarchie courte), environnement (stable → formalisée, dynamique → organique, complexe → décentralisée, hostile → centralisée).',
      workedExample: {
        title: 'Choisir une structure pour deux entreprises',
        statement:
          'A : une jeune startup de 12 personnes qui développe une application dans un marché qui change chaque mois. B : une cimenterie de 600 salariés, ancienne, sur un marché stable, qui produit en masse. Quelle structure pour chacune ?',
        methodSteps: [
          'A : petite, jeune, environnement dynamique → structure **organique**, peu formalisée, coordination par **ajustement mutuel** (éventuellement par projets).',
          'B : grande, ancienne, production de masse, environnement stable → structure **formalisée**, hiérarchique ou fonctionnelle, coordination par **standardisation**.',
          'Si B se diversifiait dans le béton prêt à l’emploi et les carrières, elle évoluerait vers une structure **divisionnelle**.',
        ],
        conclusion: 'On passe chaque facteur en revue ; quand ils convergent, le choix de structure s’impose.',
        visualSchema: FIG.facteurs,
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Contingence',
          stepTitle: 'Pas de structure idéale',
          paragraphText:
            '• Le bon choix dépend de la situation.\n' +
            '• Cinq facteurs : stratégie, taille, âge, technologie, environnement.\n' +
            '• On les appelle facteurs de contingence.',
          visualSchema: FIG.facteurs,
          exercise: qcm(
            'lmd_srit_l2_oge_ch5_p5_q1',
            'Que signifie l’expression « facteurs de contingence » ?',
            [
              'Les éléments de la situation de l’entreprise dont dépend le choix de sa structure',
              'Les impôts que paie l’entreprise',
              'Les risques de faillite',
              'Les membres du conseil d’administration',
            ],
            0,
            'La structure efficace dépend de facteurs propres à chaque entreprise : stratégie, taille, âge, technologie, environnement.',
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Stratégie',
          stepTitle: 'La structure suit la stratégie',
          paragraphText:
            '• Chandler : un changement de stratégie entraîne un changement de structure.\n' +
            '• Diversification → divisionnelle par produit.\n' +
            '• Spécialisation → fonctionnelle.',
          exercise: qcm(
            'lmd_srit_l2_oge_ch5_p5_q2',
            'Une entreprise spécialisée dans un seul produit décide de se diversifier dans quatre activités très différentes. Vers quelle structure devrait-elle évoluer ?',
            ['Une structure divisionnelle par produit', 'Une structure hiérarchique simple', 'Une structure fonctionnelle centralisée', 'Aucune : la structure ne dépend pas de la stratégie'],
            0,
            'Selon Chandler, la diversification conduit à une structure divisionnelle, chaque activité ayant sa division.',
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Taille et âge',
          stepTitle: 'Grandir, c’est se formaliser',
          paragraphText:
            '• Petite entreprise : souple.\n' +
            '• Grande entreprise : complexe, formalisée, risque de bureaucratie.\n' +
            '• Entreprise ancienne : plus formalisée.',
          exercise: trou(
            'lmd_srit_l2_oge_ch5_p5_q3',
            'Plus l’effectif d’une entreprise augmente, plus sa structure devient complexe et ___.',
            ['formalisée', 'informelle', 'temporaire', 'gratuite'],
            0,
            'La croissance de l’effectif s’accompagne de règles, de procédures et d’une composante administrative plus lourde.',
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Environnement',
          stepTitle: 'Quatre environnements, quatre réponses',
          paragraphText:
            '• Stable → formalisée.\n' +
            '• Dynamique → organique.\n' +
            '• Complexe → décentralisée.\n' +
            '• Hostile → centralisée.',
          visualSchema: FIG.contingence,
          exercise: qcm(
            'lmd_srit_l2_oge_ch5_p5_q4',
            'Une entreprise fait face à une crise grave : un concurrent agressif et une chute brutale des ventes menacent sa survie. Quelle structure le cours recommande-t-il pour un tel environnement hostile ?',
            ['Centralisée', 'Décentralisée', 'Très formalisée et lente', 'Par projet uniquement'],
            0,
            'En environnement hostile, on centralise pour décider vite et d’une seule voix.',
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Technologie',
          stepTitle: 'Production à l’unité',
          paragraphText:
            '• Production de masse → structure complexe, standardisée.\n' +
            '• Production à l’unité → hiérarchie **courte**, structure organique.\n' +
            '• Ne pas croire que plus de technique veut toujours dire plus de niveaux.',
          exercise: qcm(
            'lmd_srit_l2_oge_ch5_p5_q5',
            'Un atelier fabrique des machines spéciales, chacune unique et réalisée sur commande. Quelle structure lui correspond le mieux ?',
            [
              'Une hiérarchie courte, organique, coordonnée par ajustement mutuel',
              'Une hiérarchie longue et très standardisée',
              'Une structure bureaucratique',
              'Une structure conglomérale',
            ],
            0,
            'Dans la production à l’unité, le travail ne peut être standardisé : la structure est organique et la hiérarchie courte.',
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'exemple',
          stepBadge: 'Exemple',
          stepTheme: 'TIC',
          stepTitle: 'Le numérique redessine l’organigramme',
          paragraphText:
            '• Les TIC modifient certains processus.\n' +
            '• Elles changent les effectifs et les lignes hiérarchiques.\n' +
            '• L’organigramme doit être revu.',
          exercise: vraiFaux(
            'lmd_srit_l2_oge_ch5_p5_q6',
            'L’introduction des technologies de l’information peut obliger une entreprise à revoir son organigramme.',
            true,
            'Les TIC transforment certains processus et influencent les effectifs et les lignes hiérarchiques ; c’est l’objet du chapitre suivant.',
          ),
        },
        relierStep(
          7,
          'les facteurs de contingence',
          'Associe chaque situation à la structure adaptée.',
          relier(
            'lmd_srit_l2_oge_ch5_p5_q7',
            'Relie chaque situation à la structure adaptée.',
            [
              ['Environnement stable', 'structure formalisée'],
              ['Environnement dynamique', 'structure organique'],
              ['Environnement complexe', 'structure décentralisée'],
              ['Stratégie de diversification', 'structure divisionnelle'],
            ],
            'Une structure n’est bonne que si elle est adaptée à la situation de l’entreprise.',
          ),
        ),
      ],
    }),
  ],
};

export const OGE_CH6: CurriculumChapter = {
  id: C6,
  subjectId: 'lmd_oge',
  gradeLevel: 'lmd_srit_l2',
  order: 6,
  title: 'Chapitre 6 — Introduction à la gestion du changement numérique',
  summary:
    'Définir le changement organisationnel et le changement numérique, leurs caractéristiques et leurs enjeux, analyser les résistances et le rôle des acteurs, conduire les étapes d’un projet de transformation et utiliser les modèles de Lewin et ADKAR.',
  contentVersion: 2,
  source: `${SOURCE}, chapitre 6`,
  points: [
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C6}_p1`,
      order: 1,
      title: 'Le changement numérique : définition, caractéristiques et enjeux',
      summary: 'Définir le changement organisationnel et le changement numérique (ERP, CRM, IA, automatisation), décrire ses caractéristiques et ses cinq enjeux.',
      conceptExplanation:
        "Face à la révolution numérique, l’entreprise intègre de nouvelles technologies dans sa gestion stratégique et opérationnelle. Mais la **transformation numérique** n’est pas seulement l’achat d’outils : elle change les **méthodes de travail**, les **compétences**, les **comportements**, la **prise de décision** et la **culture** de l’entreprise.\n\n" +
        "Le **changement organisationnel** est une **modification significative** de l’organisation : ses processus, ses structures, ses technologies ou ses pratiques de travail. Il peut être **progressif** ou **brutal**, **anticipé** ou **réactif** (exemple : le passage de la location de films par courrier à la diffusion en ligne).\n\n" +
        "Le **changement numérique** est un changement organisationnel **provoqué ou accéléré** par les **technologies numériques** : l’organisation transforme ses méthodes, ses processus, ses outils, ses compétences et parfois son **modèle économique**. Il combine trois volets : l’**adoption** de technologies, la **transformation des processus**, l’**évolution des compétences et des comportements**. Exemples : passer du papier au numérique ; installer un **ERP** (progiciel de gestion intégré, qui relie comptabilité, stocks, ventes et paie dans une seule base) ; un **CRM** (logiciel de gestion de la relation client) ; un **SIRH** (système d’information des ressources humaines) ; **automatiser** des processus ; utiliser l’**IA** ou des plateformes collaboratives.\n\n" +
        "**Caractéristiques** : la **rapidité** (les technologies évoluent vite, il faut s’adapter sans cesse) ; la **transversalité** (toutes les fonctions sont touchées : RH, finance, marketing, production, logistique) ; la **remise en question des habitudes** ; l’**évolution des compétences** (techniques, analytiques, comportementales) ; l’**importance de l’humain** : un outil performant **échoue** si les utilisateurs ne l’acceptent pas ou ne savent pas s’en servir.\n\n" +
        "**Cinq enjeux** : **technologique** (la solution répond-elle aux vrais besoins ?), **humain** (comprendre, accepter, savoir utiliser), **organisationnel** (processus, responsabilités, structures, coordination, décision), **stratégique** (cohérence avec la stratégie globale), **économique** (des investissements lourds, rentables seulement s’ils sont cohérents avec la stratégie).",
      keyRule:
        'Changement numérique = changement organisationnel provoqué ou accéléré par le numérique : adoption d’outils + transformation des processus + évolution des compétences et comportements. Caractéristiques : rapidité, transversalité, remise en question des habitudes, nouvelles compétences, importance de l’humain. Enjeux : technologique, humain, organisationnel, stratégique, économique.',
      workedExample: {
        title: 'Analyser l’installation d’un ERP',
        statement:
          'Une entreprise de distribution remplace ses tableurs (un par service) par un ERP unique. Montrer que c’est un changement numérique et non un simple achat de logiciel, et repérer les enjeux.',
        methodSteps: [
          'Adoption d’une technologie : l’ERP.',
          'Transformation des processus : une commande saisie une seule fois met à jour stocks, factures et comptabilité ; les doubles saisies disparaissent.',
          'Évolution des compétences et des comportements : les salariés doivent être formés et partager les données au lieu de garder « leur » tableur.',
          'Enjeux : humain (acceptation), organisationnel (nouvelles responsabilités sur les données), économique (coût de licence et de formation à rentabiliser).',
        ],
        conclusion: 'Le logiciel n’est qu’un des trois volets : sans changement des processus et des comportements, l’ERP échoue.',
        visualSchema: FIG.numerique,
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Changement',
          stepTitle: 'Changement organisationnel et numérique',
          paragraphText:
            '• **Organisationnel** : une modification significative des processus, structures, technologies ou pratiques.\n' +
            '• **Numérique** : un changement provoqué ou accéléré par les technologies numériques.',
          visualSchema: FIG.numerique,
          exercise: qcm(
            'lmd_srit_l2_oge_ch6_p1_q1',
            'Qu’est-ce que le changement numérique ?',
            [
              'Un changement organisationnel provoqué ou accéléré par les technologies numériques',
              'L’achat de nouveaux ordinateurs, sans autre conséquence',
              'Le remplacement de tous les salariés par des machines',
              'La création d’un site web vitrine',
            ],
            0,
            'Le changement numérique transforme méthodes, processus, compétences et parfois le modèle économique, pas seulement les outils.',
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Outils',
          stepTitle: 'ERP, CRM, SIRH',
          paragraphText:
            '• **ERP** : progiciel de gestion intégré, une base unique pour toutes les fonctions.\n' +
            '• **CRM** : gestion de la relation client.\n' +
            '• **SIRH** : système d’information des ressources humaines.',
          exercise: trou(
            'lmd_srit_l2_oge_ch6_p1_q2',
            'Un logiciel qui centralise l’historique des contacts, des achats et des réclamations de chaque client est un ___.',
            ['CRM', 'SIRH', 'GIE', 'EPIC'],
            0,
            'Le CRM (Customer Relationship Management) gère la relation client.',
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Caractéristiques',
          stepTitle: 'Rapide, transversal, humain',
          paragraphText:
            '• Rapidité : s’adapter sans cesse.\n' +
            '• Transversalité : toutes les fonctions sont touchées.\n' +
            '• Habitudes remises en question, nouvelles compétences.\n' +
            '• L’humain décide du succès.',
          exercise: qcm(
            'lmd_srit_l2_oge_ch6_p1_q3',
            'Pourquoi dit-on que le changement numérique est transversal ?',
            [
              'Parce qu’il touche toutes les fonctions : RH, finance, marketing, production, logistique',
              'Parce qu’il ne concerne que le service informatique',
              'Parce qu’il se fait en une seule journée',
              'Parce qu’il ne change rien aux habitudes',
            ],
            0,
            'Le numérique traverse toute l’entreprise ; c’est pourquoi il ne peut pas être laissé au seul service informatique.',
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Humain',
          stepTitle: 'Un bon outil peut échouer',
          paragraphText:
            '• La technologie seule ne suffit pas.\n' +
            '• Si les utilisateurs refusent l’outil ou ne savent pas s’en servir, il échoue.\n' +
            '• D’où l’importance de l’accompagnement.',
          exercise: vraiFaux(
            'lmd_srit_l2_oge_ch6_p1_q4',
            'Si le logiciel choisi est techniquement excellent, le changement numérique réussira forcément.',
            false,
            'Une technologie performante échoue si les utilisateurs ne l’acceptent pas ou ne savent pas l’utiliser.',
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Enjeux',
          stepTitle: 'Cinq questions à se poser',
          paragraphText:
            '• Technologique : répond-il aux besoins ?\n' +
            '• Humain : est-il accepté et maîtrisé ?\n' +
            '• Organisationnel, stratégique, économique : qu’est-ce qui change, est-ce cohérent, est-ce rentable ?',
          visualSchema: FIG.enjeux,
          exercise: qcm(
            'lmd_srit_l2_oge_ch6_p1_q5',
            'Avant d’acheter une plateforme d’IA, la direction vérifie qu’elle sert bien son objectif de mieux servir les clients, inscrit dans son plan à cinq ans. Quel enjeu examine-t-elle ?',
            ['L’enjeu stratégique', 'L’enjeu humain', 'L’enjeu technologique seul', 'Aucun enjeu'],
            0,
            'Vérifier la cohérence du projet avec la stratégie globale, c’est l’enjeu stratégique.',
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'exemple',
          stepBadge: 'Exemple',
          stepTheme: 'Organisation',
          stepTitle: 'L’enjeu organisationnel',
          paragraphText:
            '• Les processus changent.\n' +
            '• Les responsabilités et les structures aussi.\n' +
            '• Les modes de coordination et de décision évoluent.',
          exercise: qcm(
            'lmd_srit_l2_oge_ch6_p1_q6',
            'Avec le nouvel ERP, ce n’est plus le comptable qui saisit les factures : elles sont créées automatiquement à la livraison, et le magasinier devient responsable de l’exactitude des données. Quel enjeu est en jeu ?',
            ['Organisationnel', 'Économique', 'Technologique', 'Stratégique'],
            0,
            'Les processus et les responsabilités sont redistribués : c’est l’enjeu organisationnel.',
          ),
        },
        relierStep(
          7,
          'le changement numérique',
          'Associe chaque notion à sa définition.',
          relier(
            'lmd_srit_l2_oge_ch6_p1_q7',
            'Relie chaque notion à sa définition.',
            [
              ['ERP', 'progiciel de gestion intégré'],
              ['CRM', 'gestion de la relation client'],
              ['Transversalité', 'toutes les fonctions sont touchées'],
              ['Enjeu économique', 'rentabiliser l’investissement'],
            ],
            'La transformation numérique est autant humaine et organisationnelle que technologique.',
          ),
        ),
      ],
    }),
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C6}_p2`,
      order: 2,
      title: 'Les résistances au changement et les acteurs',
      summary: 'Identifier les causes de résistance au changement numérique, y répondre, et décrire le rôle de la direction, des managers, des collaborateurs, de la DSI et des RH.',
      conceptExplanation:
        "La **résistance au changement** est l’un des principaux obstacles aux projets numériques. Ses causes :\n" +
        "• la **peur de perdre son emploi** : l’automatisation et l’IA font craindre la disparition de certains postes ;\n" +
        "• la **peur de ne pas maîtriser** les nouvelles technologies, faute de compétences ;\n" +
        "• la **perte des habitudes** : on préfère les méthodes que l’on maîtrise ;\n" +
        "• le **manque d’informations** : un changement mal expliqué paraît **imposé** ;\n" +
        "• le **manque de participation** : ceux qui n’ont pas été associés acceptent plus difficilement ;\n" +
        "• la **surcharge de travail** pendant la transition, où il faut gérer en même temps l’ancien et le nouveau système ;\n" +
        "• la **méfiance** envers la technologie, vue comme un instrument de **surveillance**.\n\n" +
        "Chaque cause appelle une réponse : transparence et reconversion, formation, transition progressive, communication, participation, planification avec renforts, explication de l’usage des données.\n\n" +
        "**Les acteurs du changement**\n" +
        "• La **direction générale** : définit la **vision**, fixe les **objectifs**, mobilise les **ressources**, communique et **soutient** visiblement le projet.\n" +
        "• Les **managers** : **expliquent** le changement, **écoutent** les préoccupations, **accompagnent** les équipes, repèrent les difficultés, encouragent l’adoption.\n" +
        "• Les **collaborateurs** : leur **participation** permet de repérer les problèmes et d’améliorer les solutions.\n" +
        "• La **direction des systèmes d’information** (**DSI**) : choix et **déploiement** des solutions, **intégration** des systèmes, **sécurité** informatique, **support** technique, **maintenance**.\n" +
        "• Les **ressources humaines** : **formation**, gestion des **compétences**, communication interne, accompagnement des salariés, gestion des résistances.",
      keyRule:
        'Résistances : peur de perdre son emploi, peur de ne pas maîtriser, perte des habitudes, manque d’informations, manque de participation, surcharge, méfiance. Acteurs : direction (vision, ressources, soutien), managers (expliquer, écouter, accompagner), collaborateurs (participer), DSI (déployer, intégrer, sécuriser, assister), RH (former, accompagner).',
      workedExample: {
        title: 'Lever les résistances à un SIRH',
        statement:
          'Une entreprise installe un SIRH pour gérer congés, paie et formations. Les gestionnaires RH craignent que leurs postes disparaissent ; les salariés pensent que l’outil servira à surveiller leurs horaires ; personne n’a été consulté. Proposer une réponse à chaque résistance et dire qui agit.',
        methodSteps: [
          'Peur pour l’emploi → la direction annonce clairement l’avenir des postes : les gestionnaires passent de la saisie au conseil ; les RH organisent leur formation.',
          'Méfiance (surveillance) → expliquer précisément quelles données sont collectées et pourquoi ; la DSI garantit leur sécurité.',
          'Manque de participation → associer des gestionnaires et des salariés à un groupe pilote ; les managers recueillent leurs remarques.',
        ],
        conclusion: 'Une résistance n’est pas un caprice : c’est un signal, auquel on répond par l’information, la formation et la participation.',
        visualSchema: FIG.resistances,
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Résistance',
          stepTitle: 'Le premier obstacle',
          paragraphText:
            '• Refus ou freinage du changement par les personnes concernées.\n' +
            '• L’un des principaux obstacles aux projets numériques.\n' +
            '• Elle a des causes identifiables.',
          visualSchema: FIG.resistances,
          exercise: qcm(
            'lmd_srit_l2_oge_ch6_p2_q1',
            'Une comptable refuse le nouveau logiciel parce qu’elle craint de ne pas savoir l’utiliser. Quelle cause de résistance est en jeu ?',
            [
              'La peur de ne pas maîtriser les nouvelles technologies',
              'La peur de perdre son emploi',
              'La méfiance envers la surveillance',
              'La surcharge de travail',
            ],
            0,
            'Elle doute de ses compétences : la réponse adaptée est la formation et l’accompagnement.',
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Causes',
          stepTitle: 'Information et participation',
          paragraphText:
            '• Mal expliqué, le changement paraît **imposé**.\n' +
            '• Non associés, les salariés l’acceptent mal.\n' +
            '• Deux causes que l’on peut éviter dès le départ.',
          exercise: vraiFaux(
            'lmd_srit_l2_oge_ch6_p2_q2',
            'Un changement annoncé du jour au lendemain, sans explication ni consultation, a de grandes chances de provoquer des résistances.',
            true,
            'Le manque d’informations et le manque de participation font partie des causes principales de résistance.',
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Réponses',
          stepTitle: 'Une réponse par cause',
          paragraphText:
            '• Peur de ne pas maîtriser → formation.\n' +
            '• Manque d’informations → communication.\n' +
            '• Surcharge → planifier la transition, renforts temporaires.\n' +
            '• Méfiance → expliquer l’usage des données.',
          exercise: qcm(
            'lmd_srit_l2_oge_ch6_p2_q3',
            'Pendant trois mois, les commerciaux doivent saisir chaque commande dans l’ancien et dans le nouveau système. Ils protestent. Quelle réponse est la plus adaptée ?',
            [
              'Planifier une transition courte et prévoir des renforts temporaires',
              'Leur demander de travailler le week-end sans contrepartie',
              'Abandonner définitivement le projet',
              'Supprimer la formation pour gagner du temps',
            ],
            0,
            'Leur résistance vient de la surcharge de travail pendant la transition : on la réduit par la planification et des renforts.',
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Acteurs',
          stepTitle: 'Direction et managers',
          paragraphText:
            '• **Direction** : vision, objectifs, ressources, soutien visible.\n' +
            '• **Managers** : expliquer, écouter, accompagner, repérer les difficultés.',
          visualSchema: FIG.acteurs,
          exercise: qcm(
            'lmd_srit_l2_oge_ch6_p2_q4',
            'Quel acteur définit la vision du changement, fixe les objectifs et mobilise les ressources ?',
            ['La direction générale', 'La DSI', 'Les collaborateurs', 'Le fournisseur du logiciel'],
            0,
            'C’est le rôle de la direction générale, qui doit aussi soutenir le projet de façon visible.',
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'DSI ou RH',
          stepTitle: 'Qui forme, qui déploie ?',
          paragraphText:
            '• **DSI** : choisir, déployer, intégrer, sécuriser, assister, maintenir.\n' +
            '• **RH** : former, gérer les compétences, accompagner les salariés.\n' +
            '• Les deux travaillent ensemble.',
          exercise: trou(
            'lmd_srit_l2_oge_ch6_p2_q5',
            'La sécurité informatique et l’intégration du nouvel outil avec les systèmes existants relèvent de ___.',
            ['la DSI', 'la fonction RH', 'la direction commerciale', 'les clients'],
            0,
            'Intégration des systèmes, sécurité, support et maintenance sont les missions de la direction des systèmes d’information.',
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'exemple',
          stepBadge: 'Exemple',
          stepTheme: 'Collaborateurs',
          stepTitle: 'Les utilisateurs, partenaires du projet',
          paragraphText:
            '• Ils connaissent le terrain.\n' +
            '• Leur participation révèle les problèmes réels.\n' +
            '• Elle améliore les solutions et l’adhésion.',
          exercise: qcm(
            'lmd_srit_l2_oge_ch6_p2_q6',
            'Pourquoi associer des collaborateurs de terrain aux tests du nouvel outil ?',
            [
              'Pour repérer les problèmes réels et améliorer la solution avant son déploiement',
              'Pour retarder le projet le plus longtemps possible',
              'Pour remplacer la DSI',
              'Pour éviter de former les autres salariés',
            ],
            0,
            'La participation des collaborateurs permet d’identifier les problèmes et d’améliorer les solutions ; elle réduit aussi les résistances.',
          ),
        },
        relierStep(
          7,
          'les acteurs du changement',
          'Associe chaque acteur à son rôle.',
          relier(
            'lmd_srit_l2_oge_ch6_p2_q7',
            'Relie chaque acteur à son rôle principal.',
            [
              ['Direction générale', 'définir la vision'],
              ['Managers', 'accompagner les équipes'],
              ['DSI', 'déployer et sécuriser l’outil'],
              ['Ressources humaines', 'former les salariés'],
            ],
            'Le changement réussit quand chacun joue son rôle, en coordination avec les autres.',
          ),
        ),
      ],
    }),
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C6}_p3`,
      order: 3,
      title: 'Les étapes de la gestion du changement numérique',
      summary: 'Conduire un projet de transformation en sept étapes (diagnostic, vision, communication, formation, pilote, déploiement, évaluation) et calculer des indicateurs de suivi.',
      conceptExplanation:
        "Le changement numérique réussit grâce à une **démarche structurée** en sept étapes.\n\n" +
        "1. **Diagnostiquer la situation initiale** : les problèmes actuels, les besoins de l’entreprise, les opportunités numériques, les compétences disponibles, les résistances possibles.\n" +
        "2. **Définir la vision et les objectifs** : pourquoi changer ? que veut-on améliorer ? quels résultats attend-on ? quels processus seront concernés ?\n" +
        "3. **Communiquer** : les **raisons** du changement, ses **avantages**, ses **conséquences**, le **calendrier**, le **rôle** de chacun.\n" +
        "4. **Former les collaborateurs** aux nouveaux outils.\n" +
        "5. **Expérimenter** : commencer par un **projet pilote** (un service, un site) avant de généraliser.\n" +
        "6. **Déployer** : après validation du pilote, étendre **progressivement** la solution à toute l’entreprise.\n" +
        "7. **Évaluer et améliorer** grâce à des **indicateurs** : **taux d’utilisation**, satisfaction des utilisateurs, productivité, réduction des coûts, qualité des processus, nombre d’incidents, **retour sur investissement**.\n\n" +
        "**Deux indicateurs à savoir calculer**\n" +
        "• Taux d’utilisation = (utilisateurs actifs ÷ utilisateurs prévus) × 100.\n" +
        "• Retour sur investissement (ROI) = (gains − coût) ÷ coût × 100. Un ROI positif signifie que le projet rapporte plus qu’il n’a coûté.",
      keyRule:
        'Sept étapes : diagnostiquer, définir vision et objectifs, communiquer, former, expérimenter (pilote), déployer progressivement, évaluer et améliorer. Taux d’utilisation = actifs ÷ prévus × 100. ROI = (gains − coût) ÷ coût × 100.',
      workedExample: {
        title: 'Suivre le déploiement d’un CRM',
        statement:
          'Un CRM est déployé pour 80 commerciaux. Six mois plus tard, 60 l’utilisent chaque semaine. Le projet a coûté 20 millions de F CFA et a permis, sur deux ans, 26 millions de gains (ventes supplémentaires et temps gagné). Calculer le taux d’utilisation et le ROI sur deux ans.',
        methodSteps: [
          'Taux d’utilisation = 60 ÷ 80 × 100 = **75 %**.',
          'ROI = (26 − 20) ÷ 20 × 100 = 6 ÷ 20 × 100 = **30 %**.',
          'Lecture : le projet est rentable, mais un quart des commerciaux n’utilise pas l’outil.',
          'Amélioration : comprendre pourquoi (formation, ergonomie, intérêt perçu) et agir.',
        ],
        conclusion: 'L’étape 7 boucle sur l’amélioration : on mesure, on comprend les écarts, on corrige.',
        visualSchema: FIG.etapes,
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Diagnostic',
          stepTitle: 'Partir de la situation réelle',
          paragraphText:
            '• Problèmes actuels et besoins.\n' +
            '• Opportunités numériques.\n' +
            '• Compétences disponibles et résistances possibles.',
          visualSchema: FIG.etapes,
          exercise: qcm(
            'lmd_srit_l2_oge_ch6_p3_q1',
            'Quelle est la première étape de la gestion du changement numérique ?',
            ['Diagnostiquer la situation initiale', 'Déployer la solution partout', 'Évaluer le retour sur investissement', 'Former tous les salariés'],
            0,
            'On commence par comprendre les problèmes, les besoins, les compétences et les résistances possibles.',
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Communication',
          stepTitle: 'Ce qu’il faut expliquer',
          paragraphText:
            '• Les raisons et les avantages.\n' +
            '• Les conséquences.\n' +
            '• Le calendrier et le rôle de chacun.',
          exercise: trou(
            'lmd_srit_l2_oge_ch6_p3_q2',
            'Avant de lancer le nouvel outil, la communication doit notamment présenter les raisons du changement, ses conséquences, le rôle de chacun et le ___.',
            ['calendrier', 'capital social', 'logo des concurrents', 'taux de change'],
            0,
            'La communication explique les raisons, les avantages, les conséquences, le calendrier et le rôle de chaque acteur.',
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Pilote',
          stepTitle: 'Essayer avant de généraliser',
          paragraphText:
            '• Un projet pilote dans un service ou un site.\n' +
            '• On corrige les défauts à petite échelle.\n' +
            '• Puis on déploie progressivement.',
          exercise: qcm(
            'lmd_srit_l2_oge_ch6_p3_q3',
            'Une banque teste sa nouvelle application de gestion des agences dans deux agences seulement pendant deux mois avant de l’étendre aux quarante autres. Quelle étape applique-t-elle ?',
            ['L’expérimentation par un projet pilote', 'Le diagnostic initial', 'La définition de la vision', 'La recristallisation'],
            0,
            'Tester à petite échelle avant de généraliser, c’est l’expérimentation (projet pilote).',
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Taux d’utilisation',
          stepTitle: 'Mesurer l’adoption',
          paragraphText:
            '• Compter les utilisateurs actifs.\n' +
            '• Diviser par le nombre d’utilisateurs prévus.\n' +
            '• Multiplier par 100.',
          formula: { name: 'Taux d’utilisation (en %)', formula: '\\dfrac{\\text{utilisateurs actifs}}{\\text{utilisateurs prévus}} \\times 100' },
          exercise: qcm(
            'lmd_srit_l2_oge_ch6_p3_q4',
            'Un SIRH est destiné à 250 salariés ; 200 l’utilisent réellement. Quel est le taux d’utilisation ?',
            ['80 %', '50 %', '125 %', '20 %'],
            0,
            '200 ÷ 250 × 100 = 80 %.',
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'exemple',
          stepBadge: 'Exemple',
          stepTheme: 'ROI',
          stepTitle: 'Le projet est-il rentable ?',
          paragraphText:
            '• Gains moins coût.\n' +
            '• Divisé par le coût, multiplié par 100.\n' +
            '• Positif : le projet rapporte plus qu’il ne coûte.',
          formula: { name: 'Retour sur investissement (en %)', formula: '\\text{ROI} = \\dfrac{\\text{gains} - \\text{coût}}{\\text{coût}} \\times 100' },
          exercise: qcm(
            'lmd_srit_l2_oge_ch6_p3_q5',
            'Un logiciel de gestion des stocks a coûté 8 millions de F CFA et a fait gagner 10 millions. Quel est son retour sur investissement ?',
            ['25 %', '20 %', '80 %', '125 %'],
            0,
            '(10 − 8) ÷ 8 × 100 = 2 ÷ 8 × 100 = 25 %.',
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Ordre',
          stepTitle: 'Ne pas déployer avant de former',
          paragraphText:
            '• Déployer sans formation multiplie les erreurs et les rejets.\n' +
            '• L’ordre compte : communiquer, former, tester, puis déployer.\n' +
            '• L’évaluation relance l’amélioration.',
          exercise: vraiFaux(
            'lmd_srit_l2_oge_ch6_p3_q6',
            'Il vaut mieux déployer l’outil dans toute l’entreprise d’un seul coup, puis former les salariés s’il y a des problèmes.',
            false,
            'La démarche prévoit de former, puis d’expérimenter sur un pilote, avant un déploiement progressif.',
          ),
        },
        relierStep(
          7,
          'les étapes du changement',
          'Associe chaque étape à son contenu.',
          relier(
            'lmd_srit_l2_oge_ch6_p3_q7',
            'Relie chaque étape à son contenu.',
            [
              ['Diagnostiquer', 'problèmes, besoins, compétences'],
              ['Expérimenter', 'projet pilote'],
              ['Déployer', 'extension progressive'],
              ['Évaluer', 'indicateurs de résultats'],
            ],
            'Ces étapes s’enchaînent et l’évaluation relance un cycle d’amélioration.',
          ),
        ),
      ],
    }),
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C6}_p4`,
      order: 4,
      title: 'Les modèles de Lewin et ADKAR, communication et conditions de réussite',
      summary: 'Appliquer le modèle de Kurt Lewin (décristallisation, changement, recristallisation) et le modèle ADKAR, choisir une communication adaptée et énoncer les conditions de réussite du changement numérique.',
      conceptExplanation:
        "**Le modèle de Kurt Lewin** décrit le changement en **trois temps** :\n" +
        "• la **décristallisation** : l’organisation **remet en question** les anciennes pratiques et **prépare** les collaborateurs ;\n" +
        "• le **changement** : les nouvelles méthodes et technologies sont **introduites** ;\n" +
        "• la **recristallisation** : les nouvelles pratiques deviennent progressivement les **nouvelles normes**.\n" +
        "Exemple : pour un ERP, on prépare d’abord les salariés, puis on les forme et on déploie, enfin on **stabilise** l’usage.\n\n" +
        "**Le modèle ADKAR**, développé par l’entreprise **Prosci** (fondée en 1998 par Jeff Hiatt), est adapté à l’accompagnement des **individus**. Chaque personne franchit cinq étapes, dans l’ordre :\n" +
        "• **A**wareness (**conscience**) : comprendre la nécessité du changement ;\n" +
        "• **D**esire (**désir**) : vouloir y participer ;\n" +
        "• **K**nowledge (**connaissance**) : acquérir les connaissances nécessaires ;\n" +
        "• **A**bility (**capacité**) : savoir réellement appliquer les nouvelles pratiques ;\n" +
        "• **R**einforcement (**renforcement**) : maintenir et consolider le changement.\n" +
        "Si une personne bloque, on cherche la **première** étape non franchie : former quelqu’un qui ne voit pas pourquoi changer (A) ne sert à rien.\n\n" +
        "**La communication** doit être **claire**, **régulière**, **transparente**, **adaptée** aux différents publics et **interactive**. Moyens : réunions, formations, intranet, courriels, vidéos pédagogiques, plateformes collaboratives, ateliers participatifs.\n\n" +
        "**Conditions de réussite** : un **engagement visible** de la direction ; des objectifs clairs ; une communication efficace ; la **participation** des utilisateurs ; une formation adaptée ; un **accompagnement continu** ; des ressources suffisantes ; une **culture** favorable à l’innovation ; une **évaluation régulière**.\n\n" +
        "En résumé, la transformation numérique est **autant humaine et organisationnelle que technologique**.",
      keyRule:
        'Lewin : décristallisation (préparer), changement (introduire), recristallisation (stabiliser). ADKAR : Awareness, Desire, Knowledge, Ability, Reinforcement, dans l’ordre ; agir sur la première étape bloquée. Communication claire, régulière, transparente, adaptée, interactive. Réussite : direction engagée, participation, formation, accompagnement, culture d’innovation, évaluation.',
      workedExample: {
        title: 'Diagnostiquer un blocage avec ADKAR',
        statement:
          'Six mois après l’installation d’un SIRH, un chef de service continue de remplir des formulaires papier. Il a suivi la formation et sait se servir de l’outil, mais il répète : « je ne vois pas pourquoi on a changé, le papier marchait très bien ». Où se situe le blocage et que faire ?',
        methodSteps: [
          'Knowledge et Ability semblent acquis : il a été formé et sait utiliser l’outil.',
          'Mais il ne comprend pas la nécessité du changement : l’étape **A (Awareness)** n’est pas franchie, donc **D (Desire)** non plus.',
          'Action : lui expliquer concrètement les raisons (dossiers perdus, délais de paie, données fiables) et les bénéfices pour son service.',
          'Ensuite, renforcement (R) : suivi, valorisation de son usage du SIRH.',
        ],
        conclusion: 'ADKAR évite de répondre à côté : ici, plus de formation n’aurait servi à rien, il fallait d’abord convaincre.',
        visualSchema: FIG.adkar,
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Lewin',
          stepTitle: 'Trois temps pour changer',
          paragraphText:
            '• **Décristallisation** : remettre en question, préparer.\n' +
            '• **Changement** : introduire le nouveau.\n' +
            '• **Recristallisation** : en faire la nouvelle norme.',
          visualSchema: FIG.lewin,
          exercise: qcm(
            'lmd_srit_l2_oge_ch6_p4_q1',
            'Dans le modèle de Kurt Lewin, à quoi correspond la recristallisation ?',
            [
              'Les nouvelles pratiques deviennent les normes de fonctionnement',
              'On remet en question les anciennes pratiques',
              'On achète le nouveau logiciel',
              'On revient aux anciennes méthodes',
            ],
            0,
            'La recristallisation stabilise le changement : le nouveau devient l’habitude.',
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'ADKAR',
          stepTitle: 'Cinq étapes individuelles',
          paragraphText:
            '• **A**wareness : conscience. **D**esire : désir.\n' +
            '• **K**nowledge : connaissance. **A**bility : capacité.\n' +
            '• **R**einforcement : renforcement.',
          visualSchema: FIG.adkar,
          exercise: trou(
            'lmd_srit_l2_oge_ch6_p4_q2',
            'Dans le modèle ADKAR, la lettre K (Knowledge) correspond à l’acquisition des ___ nécessaires.',
            ['connaissances', 'capitaux', 'dividendes', 'locaux'],
            0,
            'Knowledge = connaissance : les salariés sont formés au nouvel outil.',
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Blocage',
          stepTitle: 'Trouver la première étape bloquée',
          paragraphText:
            '• Vérifier A, puis D, puis K, puis A, puis R.\n' +
            '• Agir sur la **première** étape non franchie.\n' +
            '• Inutile de former quelqu’un qui ne veut pas changer.',
          exercise: qcm(
            'lmd_srit_l2_oge_ch6_p4_q3',
            'Une employée comprend pourquoi l’entreprise change d’outil et veut l’utiliser, mais elle n’a reçu aucune formation et ne sait pas par où commencer. Sur quelle étape d’ADKAR faut-il agir ?',
            ['Knowledge (connaissance)', 'Awareness (conscience)', 'Desire (désir)', 'Reinforcement (renforcement)'],
            0,
            'A et D sont acquis ; ce qui manque, ce sont les connaissances : il faut la former.',
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Communication',
          stepTitle: 'Bien communiquer',
          paragraphText:
            '• Claire, régulière, transparente.\n' +
            '• Adaptée à chaque public, interactive.\n' +
            '• Réunions, intranet, vidéos, ateliers participatifs…',
          exercise: qcm(
            'lmd_srit_l2_oge_ch6_p4_q4',
            'Quel moyen de communication est le plus interactif pour faire adhérer des équipes à un nouvel outil ?',
            ['Des ateliers participatifs où les équipes testent et donnent leur avis', 'Une note de service affichée une seule fois', 'Un courriel sans possibilité de réponse', 'Aucune communication, pour éviter les questions'],
            0,
            'La communication doit être interactive : les ateliers participatifs permettent d’échanger et d’associer les utilisateurs.',
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Réussite',
          stepTitle: 'La technologie ne suffit pas',
          paragraphText:
            '• Engagement visible de la direction.\n' +
            '• Participation, formation, accompagnement continu.\n' +
            '• Ressources suffisantes, culture d’innovation, évaluation.',
          exercise: vraiFaux(
            'lmd_srit_l2_oge_ch6_p4_q5',
            'Le choix de la meilleure technologie est la seule condition de réussite d’un changement numérique.',
            false,
            'La réussite dépend surtout de la capacité à faire évoluer les processus, les compétences, la culture et les comportements.',
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'exemple',
          stepBadge: 'Exemple',
          stepTheme: 'Lewin appliqué',
          stepTitle: 'Un ERP en trois temps',
          paragraphText:
            '• Préparer les salariés : pourquoi l’ancien système ne suffit plus.\n' +
            '• Former et déployer l’ERP.\n' +
            '• Stabiliser l’usage : supprimer l’ancien système.',
          exercise: qcm(
            'lmd_srit_l2_oge_ch6_p4_q6',
            'Une entreprise organise des réunions pour montrer les erreurs et les pertes de temps causées par les anciens tableurs, avant même de présenter le nouvel ERP. À quelle phase de Lewin cela correspond-il ?',
            ['La décristallisation', 'Le changement', 'La recristallisation', 'Le renforcement'],
            0,
            'Remettre en question les anciennes pratiques et préparer les esprits, c’est la décristallisation.',
          ),
        },
        relierStep(
          7,
          'les modèles du changement',
          'Associe chaque élément à sa signification.',
          relier(
            'lmd_srit_l2_oge_ch6_p4_q7',
            'Relie chaque élément à sa signification.',
            [
              ['Décristallisation', 'préparer en remettant en question'],
              ['Awareness', 'prendre conscience du besoin'],
              ['Ability', 'savoir appliquer'],
              ['Reinforcement', 'consolider le changement'],
            ],
            'Lewin décrit le changement de l’organisation ; ADKAR suit celui de chaque personne.',
          ),
        ),
      ],
    }),
  ],
};
