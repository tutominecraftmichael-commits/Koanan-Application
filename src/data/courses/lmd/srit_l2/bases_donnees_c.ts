import type { CurriculumChapter } from '../../../../lib/curriculum/types';
import { makePoint, qcm, relier, relierStep, trou, vraiFaux } from '../entd_l2/_helpers';
import { chaines, processus, relation } from './_figures';

const C5 = 'lmd_srit_l2_bases_donnees_ch5';
const C6 = 'lmd_srit_l2_bases_donnees_ch6';

// Fil rouge : on interroge la base ParcIT, d'abord en algèbre relationnelle, puis en SQL (PostgreSQL).
// Le code SQL est toujours écrit entre accents graves, une instruction par ligne.
// Schémas dessinés par le code : contenu de la carte, jamais les données de la question.
const FIG = {
  // ---- Chapitre 5 ----
  familles: chaines(
    'Les trois familles d’opérateurs',
    'Chaque opérateur prend une ou plusieurs relations et rend une relation.',
    ['Famille', 'Opérateurs'],
    [
      ['Unaires\n(une relation)', 'sélection, projection'],
      ['Ensemblistes\n(même schéma)', 'union, intersection,\ndifférence'],
      ['Binaires ou n-aires', 'produit cartésien,\njointure, division'],
    ],
    ['violet', 'slate'],
  ),
  equipement: relation(
    'La relation EQUIPEMENT utilisée dans ce chapitre',
    'Cinq n-uplets ; les exemples de la carte partent de cette extension.',
    ['NumInv', 'TypeEq', 'Marque', 'PrixAchat', 'IdSalle'],
    [
      ['PC001', 'PC', 'Dell', '450000', '2'],
      ['PC002', 'PC', 'HP', '420000', '2'],
      ['SW001', 'Switch', 'Cisco', '900000', '1'],
      ['SRV01', 'Serveur', 'Dell', '4500000', '4'],
      ['IMP01', 'Imprimante', 'HP', '350000', '3'],
    ],
  ),
  selection: relation(
    'SELECTION(EQUIPEMENT, TypeEq = PC)',
    'On garde les lignes qui vérifient la condition, avec toutes leurs colonnes.',
    ['NumInv', 'TypeEq', 'Marque', 'PrixAchat', 'IdSalle'],
    [
      ['PC001', 'PC', 'Dell', '450000', '2'],
      ['PC002', 'PC', 'HP', '420000', '2'],
    ],
  ),
  projection: relation(
    'PROJECTION(EQUIPEMENT, TypeEq, IdSalle)',
    'On garde les colonnes demandées ; la ligne (PC, 2) en double n’apparaît qu’une fois.',
    ['TypeEq', 'IdSalle'],
    [
      ['PC', '2'],
      ['Switch', '1'],
      ['Serveur', '4'],
      ['Imprimante', '3'],
    ],
  ),
  composer: processus('Composer deux opérateurs', 'On sélectionne d’abord, tant que l’attribut de la condition est encore là.', {
    direction: 'vertical',
    steps: [
      { label: 'EQUIPEMENT (5 colonnes)', kind: 'start', color: 'slate' },
      { label: 'SELECTION : TypeEq = PC', kind: 'process', color: 'blue' },
      { label: 'PROJECTION : NumInv, Marque', kind: 'process', color: 'violet' },
      { label: 'Résultat : numéro et marque des PC', kind: 'end', color: 'green' },
    ],
  }),
  ensembles: chaines(
    'Union, intersection, différence',
    'CISCO contient M01, M02, M03 ; LINUX contient M02, M04 (techniciens certifiés).',
    ['Opération', 'Résultat'],
    [
      ['UNION(CISCO, LINUX)', 'M01, M02, M03, M04'],
      ['INTERSECTION(CISCO, LINUX)', 'M02'],
      ['DIFFERENCE(CISCO, LINUX)', 'M01, M03'],
      ['DIFFERENCE(LINUX, CISCO)', 'M04'],
    ],
    ['blue', 'green'],
  ),
  produit: relation(
    'PRODUIT(SALLE, BATIMENT) : toutes les combinaisons',
    'SALLE a 2 lignes, BATIMENT 2 lignes : 2 × 2 = 4 lignes ; les colonnes s’ajoutent.',
    ['IdSalle', 'NomSalle', 'CodeBat', 'NomBat'],
    [
      ['1', 'TP 1', 'PED', 'Pédagogie'],
      ['1', 'TP 1', 'DIR', 'Direction'],
      ['4', 'Salle serveurs', 'PED', 'Pédagogie'],
      ['4', 'Salle serveurs', 'DIR', 'Direction'],
    ],
  ),
  jointure: relation(
    'JOINTURE(EQUIPEMENT, SALLE, EQUIPEMENT.IdSalle = SALLE.IdSalle)',
    'Chaque équipement est complété par sa salle ; un équipement sans salle n’apparaît pas.',
    ['NumInv', 'TypeEq', 'IdSalle', 'NomSalle'],
    [
      ['PC001', 'PC', '2', 'TP 2'],
      ['PC002', 'PC', '2', 'TP 2'],
      ['SW001', 'Switch', '1', 'TP 1'],
      ['SRV01', 'Serveur', '4', 'Salle serveurs'],
    ],
  ),
  division: chaines(
    'La division : « pour tous »',
    'COMPETENCE(Matricule, Domaine) divisée par REQUIS(Domaine) : qui maîtrise TOUS les domaines requis ?',
    ['Technicien', 'Domaines maîtrisés', 'Tous les requis ?'],
    [
      ['M01', 'Routage, Fibre', 'oui'],
      ['M02', 'Routage', 'non : pas Fibre'],
      ['M03', 'Routage, Fibre, Wifi', 'oui'],
    ],
    ['slate', 'blue', 'green'],
  ),
  agregats: chaines(
    'Les fonctions d’agrégation',
    'Elles résument une colonne numérique ; les valeurs non renseignées sont ignorées.',
    ['Fonction', 'Ce qu’elle donne'],
    [
      ['Somme(attribut)', 'le total'],
      ['Moyenne(attribut)', 'la moyenne'],
      ['Minimum / Maximum', 'la plus petite /\nla plus grande valeur'],
      ['Comptage()', 'le nombre de n-uplets'],
    ],
    ['violet', 'slate'],
  ),
  regrouper: relation(
    'Regrouper par TypeEq et compter',
    'Une ligne par valeur de TypeEq, avec le nombre d’équipements du groupe.',
    ['TypeEq', 'Nb'],
    [
      ['PC', '2'],
      ['Switch', '1'],
      ['Serveur', '1'],
      ['Imprimante', '1'],
    ],
  ),
  enchainer: processus('Enchaîner les opérations', 'Nom des salles qui contiennent un serveur : trois étapes.', {
    direction: 'vertical',
    steps: [
      { label: 'R1 = SELECTION(EQUIPEMENT, TypeEq = Serveur)', kind: 'start', color: 'blue' },
      { label: 'R2 = JOINTURE(R1, SALLE, R1.IdSalle = SALLE.IdSalle)', kind: 'process', color: 'violet' },
      { label: 'R3 = PROJECTION(R2, NomSalle)', kind: 'end', color: 'green' },
    ],
  }),

  // ---- Chapitre 6 ----
  langages: chaines(
    'Les familles d’instructions SQL',
    'Un seul langage pour définir, manipuler et interroger les données.',
    ['Famille', 'Instructions'],
    [
      ['LDD : définir', 'CREATE, ALTER,\nDROP, RENAME'],
      ['LMD : manipuler', 'INSERT, UPDATE,\nDELETE'],
      ['Interroger', 'SELECT'],
      ['LCD : contrôler', 'GRANT, REVOKE'],
    ],
    ['violet', 'slate'],
  ),
  types: chaines(
    'Les types de données courants',
    'Le type fixe le domaine de la colonne.',
    ['Type', 'Contenu', 'Exemple ParcIT'],
    [
      ['INTEGER', 'entier', 'Etage'],
      ['NUMERIC(10,2)', 'décimal : 10 chiffres\ndont 2 après la virgule', 'PrixAchat'],
      ['VARCHAR(30)', 'texte de longueur\nvariable, 30 au plus', 'NomSalle'],
      ['CHAR(3)', 'texte de longueur fixe', 'CodeBat'],
      ['DATE', 'une date', 'DateAchat'],
    ],
    ['blue', 'slate', 'green'],
  ),
  contraintes: chaines(
    'Les contraintes d’une table',
    'Le SGBD les vérifie à chaque ajout ou modification.',
    ['Contrainte', 'Rôle'],
    [
      ['NOT NULL', 'valeur obligatoire'],
      ['PRIMARY KEY', 'clé primaire : unique\net jamais NULL'],
      ['UNIQUE', 'pas deux valeurs égales'],
      ['CHECK (condition)', 'condition imposée'],
      ['FOREIGN KEY …\nREFERENCES', 'clé étrangère vers une\nautre table'],
    ],
    ['orange', 'blue'],
  ),
  ordre: processus('Créer les tables dans le bon ordre', 'Une table référencée doit exister avant la table qui la référence.', {
    direction: 'vertical',
    steps: [
      { label: 'BATIMENT', kind: 'start', color: 'blue' },
      { label: 'SALLE (référence BATIMENT)', kind: 'process', color: 'blue' },
      { label: 'EQUIPEMENT (référence SALLE)', kind: 'process', color: 'violet' },
      { label: 'TICKET, puis TECHNICIEN', kind: 'process', color: 'violet' },
      { label: 'INTERVENIR (référence TICKET et TECHNICIEN)', kind: 'end', color: 'green' },
    ],
  }),
  lmd: chaines(
    'Ajouter, modifier, supprimer des lignes',
    'Sans WHERE, UPDATE et DELETE touchent TOUTES les lignes.',
    ['Instruction', 'Effet'],
    [
      ['INSERT INTO … VALUES', 'ajoute une ligne'],
      ['UPDATE … SET … WHERE', 'modifie les lignes\nqui vérifient la condition'],
      ['DELETE FROM … WHERE', 'supprime les lignes\nqui vérifient la condition'],
      ['DROP TABLE', 'supprime la table\net toutes ses lignes'],
    ],
    ['blue', 'slate'],
  ),
  operateurs: chaines(
    'Les opérateurs de la clause WHERE',
    'Ils se combinent avec AND, OR, NOT et des parenthèses.',
    ['Opérateur', 'Exemple', 'Sens'],
    [
      ['BETWEEN … AND', 'Etage BETWEEN 1 AND 3', 'de 1 à 3,\nbornes comprises'],
      ['IN (…)', 'TypeEq IN (PC, Switch)', 'une valeur\nde la liste'],
      ['LIKE', 'AdresseIP LIKE 10.1.%', 'ressemble\nau motif'],
      ['IS NULL', 'IdSalle IS NULL', 'non renseigné'],
    ],
    ['violet', 'slate', 'green'],
  ),
  motifs: chaines(
    'Les jokers de LIKE',
    'Le motif s’écrit entre apostrophes.',
    ['Joker', 'Remplace', 'Exemple'],
    [
      ['%', 'une suite de caractères\n(même vide)', 'Del% : Dell, Delta'],
      ['un tiret bas', 'exactement\nun caractère', 'TP + 1 caractère :\nTP1, TP2'],
    ],
    ['orange', 'slate', 'green'],
  ),
  jointures: chaines(
    'JOIN ou LEFT JOIN',
    'Équipements et salles : que deviennent les équipements en stock (IdSalle à NULL) ?',
    ['Écriture', 'Équipements gardés'],
    [
      ['JOIN … ON', 'seulement ceux\nqui ont une salle'],
      ['LEFT JOIN … ON', 'tous ; NomSalle à NULL\npour ceux en stock'],
      ['oubli de ON', 'produit cartésien :\ntoutes les combinaisons'],
    ],
    ['blue', 'green'],
  ),
  sousRequetes: chaines(
    'Sous-requêtes et opérateurs ensemblistes',
    'Plusieurs écritures donnent souvent le même résultat.',
    ['Écriture', 'Sens'],
    [
      ['IN (SELECT …)', 'la valeur est dans\nle résultat'],
      ['NOT EXISTS (SELECT …)', 'aucune ligne\ncorrespondante'],
      ['> ALL (SELECT …)', 'plus grand que\ntoutes les valeurs'],
      ['UNION, INTERSECT,\nEXCEPT', 'union, intersection,\ndifférence de deux SELECT'],
    ],
    ['violet', 'slate'],
  ),
  groupBy: relation(
    'Résultat de SELECT TypeEq, COUNT(*) … GROUP BY TypeEq',
    'Une ligne par groupe ; COUNT compte les lignes du groupe.',
    ['TypeEq', 'Nb'],
    [
      ['PC', '2'],
      ['Switch', '1'],
      ['Serveur', '1'],
      ['Imprimante', '1'],
    ],
  ),
  execution: processus('L’ordre d’exécution d’un SELECT', 'On écrit SELECT en premier, mais le SGBD le traite presque en dernier.', {
    direction: 'vertical',
    steps: [
      { label: 'FROM et JOIN : les tables', kind: 'start', color: 'slate' },
      { label: 'WHERE : filtre les lignes', kind: 'process', color: 'blue' },
      { label: 'GROUP BY : forme les groupes', kind: 'process', color: 'violet' },
      { label: 'HAVING : filtre les groupes', kind: 'process', color: 'orange' },
      { label: 'SELECT : calcule les colonnes', kind: 'process', color: 'blue' },
      { label: 'ORDER BY : trie le résultat', kind: 'end', color: 'green' },
    ],
  }),
};

// ============================================================================
// CHAPITRE 5 — L'ALGÈBRE RELATIONNELLE
// ============================================================================
export const BASES_DONNEES_CH5: CurriculumChapter = {
  id: C5,
  subjectId: 'lmd_bases_donnees',
  gradeLevel: 'lmd_srit_l2',
  order: 5,
  title: 'Chapitre 5 — L’algèbre relationnelle',
  summary:
    'Appliquer la sélection et la projection, combiner des relations par union, intersection, différence, produit cartésien et jointure, utiliser la division pour les questions « pour tous », résumer les données par agrégation et regroupement, et enchaîner les opérations pour répondre à une question.',
  contentVersion: 2,
  source: 'SRIT L2 — Modélisation des bases de données (2INF3300), algèbre relationnelle',
  points: [
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C5}_p1`,
      order: 1,
      title: 'Sélection et projection',
      summary:
        'Situer les trois familles d’opérateurs, extraire des lignes par sélection et des colonnes par projection, et composer les deux dans le bon ordre.',
      conceptExplanation:
        "L’algèbre relationnelle décrit les opérations qu’on peut appliquer à des relations ; le résultat est toujours une nouvelle relation, sur laquelle on peut appliquer une autre opération. Elle sert à concevoir une requête avant de l’écrire en SQL. On distingue trois familles : les opérateurs unaires (sélection, projection), les opérateurs ensemblistes (union, intersection, différence) et les opérateurs binaires ou n-aires (produit cartésien, jointure, division).\n\n" +
        "La sélection (ou restriction), notée SELECTION(R, C) ou σ, garde les n-uplets de R qui vérifient la condition C. La condition compare un attribut à une constante ou à un autre attribut (=, <>, <, >, <=, >=) et peut combiner plusieurs comparaisons avec ET, OU, NON et des parenthèses. Tous les attributs sont conservés : le degré ne change pas, la cardinalité diminue ou reste la même.\n\n" +
        "La projection, notée PROJECTION(R, A1, …, An) ou π, garde seulement les attributs A1, …, An et supprime les n-uplets en double. Le degré devient n, et la cardinalité peut diminuer à cause des doublons supprimés.\n\n" +
        "On compose les opérateurs : PROJECTION(SELECTION(EQUIPEMENT, TypeEq = 'PC'), NumInv, Marque) donne le numéro et la marque des PC. L’ordre compte : si l’on projette d’abord sur NumInv et Marque, l’attribut TypeEq a disparu et la condition ne peut plus être évaluée.",
      keyRule:
        'Le résultat d’une opération est une relation ; la sélection garde des lignes (toutes les colonnes), la projection garde des colonnes (sans doublon) ; on sélectionne avant de projeter les attributs de la condition.',
      workedExample: {
        title: 'Les équipements chers de la salle 2',
        statement:
          "EQUIPEMENT(NumInv, TypeEq, Marque, PrixAchat, IdSalle). Écrire en algèbre relationnelle : le numéro d’inventaire et le prix des équipements de la salle 2 qui ont coûté plus de 400 000 F CFA.",
        methodSteps: [
          'Les lignes voulues vérifient deux conditions à la fois : R1 = SELECTION(EQUIPEMENT, IdSalle = 2 ET PrixAchat > 400000).',
          'On ne garde que les colonnes demandées : R2 = PROJECTION(R1, NumInv, PrixAchat).',
          'La sélection est faite avant la projection, car IdSalle disparaît après la projection.',
        ],
        conclusion: 'PROJECTION(SELECTION(EQUIPEMENT, IdSalle = 2 ET PrixAchat > 400000), NumInv, PrixAchat).',
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Algèbre',
          stepTitle: 'Des opérations qui rendent des relations',
          paragraphText:
            "L’algèbre relationnelle opère sur des **relations** et rend une **relation**.\n" +
            "• On peut donc **enchaîner** les opérations.\n" +
            "• Trois familles : unaires, ensemblistes, binaires ou n-aires.",
          visualSchema: FIG.familles,
          exercise: qcm(
            `${C5}_p1_q1`,
            "En algèbre relationnelle, que produit une opération appliquée à une ou deux relations ?",
            ['Une nouvelle relation', 'Un seul nombre', 'Un fichier texte', 'Un modèle E/A'],
            0,
            'Les opérandes et le résultat sont des relations : c’est ce qui permet d’enchaîner les opérations.',
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Sélection',
          stepTitle: 'La sélection garde des lignes',
          paragraphText:
            "**SELECTION(R, C)** garde les n-uplets qui vérifient la condition **C**.\n" +
            "• **Toutes** les colonnes sont conservées.\n" +
            "• Le degré ne change pas ; la cardinalité diminue ou reste la même.",
          visualSchema: FIG.selection,
          exercise: qcm(
            `${C5}_p1_q2`,
            "La relation EQUIPEMENT(NumInv, TypeEq, Marque, PrixAchat, IdSalle) a 5 lignes, dont 2 de marque Dell. Que donne SELECTION(EQUIPEMENT, Marque = 'Dell') ?",
            [
              'Les 2 lignes Dell, avec leurs 5 attributs',
              'La seule colonne Marque',
              'Les 3 lignes qui ne sont pas Dell',
              'Une seule ligne Dell',
            ],
            0,
            'La sélection garde les lignes qui vérifient la condition, ici les 2 lignes Dell, et conserve toutes les colonnes.',
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Conditions',
          stepTitle: 'Combiner les conditions',
          paragraphText:
            "Une condition compare un attribut à une valeur : =, <>, <, >, <=, >=.\n" +
            "• **ET** : les deux conditions à la fois.\n" +
            "• **OU** : au moins une des deux.\n" +
            "• **NON** : le contraire. Les parenthèses fixent les priorités.",
          exercise: trou(
            `${C5}_p1_q3`,
            "Pour garder les PC qui coûtent plus de 400 000 F CFA, on écrit SELECTION(EQUIPEMENT, TypeEq = 'PC' ___ PrixAchat > 400000).",
            ['ET', 'OU', 'NON', 'SAUF'],
            0,
            'Les deux conditions doivent être vraies en même temps : on les relie par ET.',
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Projection',
          stepTitle: 'La projection garde des colonnes',
          paragraphText:
            "**PROJECTION(R, A1, …, An)** garde seulement les attributs A1, …, An.\n" +
            "• Les n-uplets en **double** sont supprimés.\n" +
            "• Le degré devient n.",
          visualSchema: FIG.projection,
          exercise: qcm(
            `${C5}_p1_q4`,
            "La colonne Marque de EQUIPEMENT contient, ligne par ligne : Dell, HP, Cisco, Dell, HP. Combien de lignes contient PROJECTION(EQUIPEMENT, Marque) ?",
            ['3', '5', '2', '1'],
            0,
            'La projection supprime les doublons : il reste Dell, HP et Cisco, soit 3 lignes.',
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Lignes ou colonnes',
          stepTitle: 'Ne pas confondre sélection et projection',
          paragraphText:
            "• **Sélection** : on coupe des **lignes**, horizontalement.\n" +
            "• **Projection** : on coupe des **colonnes**, verticalement.",
          exercise: vraiFaux(
            `${C5}_p1_q5`,
            "Vrai ou faux : la sélection garde certaines colonnes d’une relation, et la projection garde certaines lignes.",
            false,
            'Faux : c’est l’inverse. La sélection garde des lignes selon une condition ; la projection garde des colonnes.',
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Composer',
          stepTitle: 'Composer dans le bon ordre',
          paragraphText:
            "Pour « le numéro et la marque des PC » :\n" +
            "• d’abord la **sélection** TypeEq = 'PC' ;\n" +
            "• puis la **projection** sur NumInv, Marque.\n" +
            "Projeter d’abord ferait disparaître TypeEq.",
          visualSchema: FIG.composer,
          exercise: qcm(
            `${C5}_p1_q6`,
            "Relation EQUIPEMENT(NumInv, TypeEq, Marque, PrixAchat, IdSalle). On veut le numéro et la marque des PC. Quelle expression est correcte ?",
            [
              "PROJECTION(SELECTION(EQUIPEMENT, TypeEq = 'PC'), NumInv, Marque)",
              "SELECTION(PROJECTION(EQUIPEMENT, NumInv, Marque), TypeEq = 'PC')",
              "PROJECTION(EQUIPEMENT, TypeEq = 'PC')",
              'SELECTION(EQUIPEMENT, NumInv, Marque)',
            ],
            0,
            'On sélectionne les PC tant que TypeEq existe, puis on projette. Dans la deuxième écriture, TypeEq a déjà disparu.',
          ),
        },
        relierStep(
          7,
          'la sélection et la projection',
          'Associe chaque notion à ce qu’elle fait.',
          relier(
            `${C5}_p1_q7`,
            'Relie chaque notion à son effet.',
            [
              ['Sélection', 'garde des lignes'],
              ['Projection', 'garde des colonnes'],
              ['Condition composée', 'ET, OU, NON'],
              ['Résultat d’un opérateur', 'toujours une relation'],
            ],
            'La sélection filtre les lignes, la projection choisit les colonnes, et chaque résultat est une relation.',
          ),
        ),
      ],
    }),
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C5}_p2`,
      order: 2,
      title: 'Opérateurs ensemblistes, produit et jointure',
      summary:
        'Calculer l’union, l’intersection et la différence de deux relations de même schéma, le produit cartésien de deux relations, et la jointure sur une clé étrangère.',
      conceptExplanation:
        "Les opérateurs ensemblistes portent sur deux relations de même schéma (même degré, mêmes domaines). L’union UNION(R1, R2) contient les n-uplets de R1 ou de R2, sans doublon. L’intersection INTERSECTION(R1, R2) contient les n-uplets communs aux deux. La différence DIFFERENCE(R1, R2) contient les n-uplets de R1 qui ne sont pas dans R2 ; elle n’est pas commutative (DIFFERENCE(R2, R1) donne autre chose) et c’est l’opérateur qui exprime la négation (« jamais », « pas encore »).\n\n" +
        "Exemple : CISCO(Matricule, Nom) contient les techniciens certifiés Cisco M01, M02, M03 ; LINUX(Matricule, Nom) contient M02 et M04. L’union contient M01, M02, M03, M04 ; l’intersection, M02 ; DIFFERENCE(CISCO, LINUX), M01 et M03 ; DIFFERENCE(LINUX, CISCO), M04.\n\n" +
        "Le produit cartésien PRODUIT(R1, R2) associe chaque n-uplet de R1 à chaque n-uplet de R2 : les attributs s’ajoutent (degré d1 + d2) et les lignes se multiplient (cardinalité n1 × n2). Il sert rarement seul.\n\n" +
        "La jointure JOINTURE(R1, R2, C) garde seulement les combinaisons du produit qui vérifient la condition C : c’est SELECTION(PRODUIT(R1, R2), C). La condition est le plus souvent l’égalité entre une clé étrangère et la clé primaire qu’elle référence : JOINTURE(EQUIPEMENT, SALLE, EQUIPEMENT.IdSalle = SALLE.IdSalle) complète chaque équipement par sa salle. Un n-uplet sans correspondant disparaît : un équipement en stock (IdSalle à NULL) n’apparaît pas.",
      keyRule:
        'Union = l’une ou l’autre, intersection = les deux, différence = la première sans la seconde (non commutative) ; produit : degrés additionnés, cardinalités multipliées ; jointure = sélection sur un produit, en général clé étrangère = clé primaire.',
      workedExample: {
        title: 'Les techniciens certifiés seulement Cisco, avec leur nom',
        statement:
          "CISCO(Matricule, Nom) contient M01 Yao, M02 Awa, M03 Koffi ; LINUX(Matricule, Nom) contient M02 Awa, M04 Moussa. Quels techniciens sont certifiés Cisco mais pas Linux ? Et lesquels ont au moins une des deux certifications ?",
        methodSteps: [
          'Les deux relations ont le même schéma : les opérateurs ensemblistes s’appliquent.',
          '« Cisco mais pas Linux » est une négation : DIFFERENCE(CISCO, LINUX) donne M01 Yao et M03 Koffi.',
          '« Au moins une des deux » : UNION(CISCO, LINUX) donne M01, M02, M03 et M04, M02 n’apparaissant qu’une fois.',
        ],
        conclusion: 'Cisco sans Linux : Yao et Koffi ; au moins une certification : Yao, Awa, Koffi et Moussa.',
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Union',
          stepTitle: 'L’union de deux relations',
          paragraphText:
            "Les opérateurs ensemblistes exigent le **même schéma** (même degré, mêmes domaines).\n" +
            "• **UNION(R1, R2)** : les n-uplets de R1 **ou** de R2, **sans doublon**.",
          visualSchema: FIG.ensembles,
          exercise: qcm(
            `${C5}_p2_q1`,
            "CISCO(Matricule, Nom) contient M01 Yao, M02 Awa, M03 Koffi ; LINUX(Matricule, Nom) contient M02 Awa, M04 Moussa. Combien de lignes contient UNION(CISCO, LINUX) ?",
            ['4', '5', '1', '2'],
            0,
            'L’union réunit les deux relations sans doublon : M01, M02, M03, M04, soit 4 lignes (M02 n’est compté qu’une fois).',
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Intersection',
          stepTitle: 'L’intersection',
          paragraphText:
            "**INTERSECTION(R1, R2)** : les n-uplets présents dans **les deux** relations à la fois.",
          exercise: trou(
            `${C5}_p2_q2`,
            "CISCO contient les techniciens M01, M02, M03 et LINUX contient M02, M04. INTERSECTION(CISCO, LINUX) contient seulement ___.",
            ['M02', 'M01 et M03', 'M04', 'M01, M02, M03 et M04'],
            0,
            'Seul M02 figure dans les deux relations.',
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Différence',
          stepTitle: 'La différence n’est pas commutative',
          paragraphText:
            "**DIFFERENCE(R1, R2)** : les n-uplets de R1 qui ne sont **pas** dans R2.\n" +
            "• DIFFERENCE(R2, R1) donne **autre chose**.\n" +
            "• C’est l’opérateur des questions avec « pas » ou « jamais ».",
          exercise: qcm(
            `${C5}_p2_q3`,
            "CISCO contient les techniciens M01, M02, M03 et LINUX contient M02, M04 (même schéma). Que donne DIFFERENCE(LINUX, CISCO) ?",
            ['M04', 'M01 et M03', 'M02', 'Aucune ligne'],
            0,
            'On garde les lignes de LINUX absentes de CISCO : seulement M04. DIFFERENCE(CISCO, LINUX) donnerait M01 et M03.',
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Produit',
          stepTitle: 'Le produit cartésien',
          paragraphText:
            "**PRODUIT(R1, R2)** associe **chaque** n-uplet de R1 à **chaque** n-uplet de R2.\n" +
            "• Les attributs s’**ajoutent** : degré d1 + d2.\n" +
            "• Les lignes se **multiplient** : cardinalité n1 × n2.",
          visualSchema: FIG.produit,
          exercise: qcm(
            `${C5}_p2_q4`,
            "SALLE a 4 attributs et 3 lignes ; BATIMENT a 2 attributs et 2 lignes. Combien de lignes et d’attributs a PRODUIT(SALLE, BATIMENT) ?",
            ['6 lignes et 6 attributs', '5 lignes et 6 attributs', '6 lignes et 8 attributs', '3 lignes et 2 attributs'],
            0,
            'Les lignes se multiplient (3 × 2 = 6) et les attributs s’ajoutent (4 + 2 = 6).',
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Jointure',
          stepTitle: 'La jointure',
          paragraphText:
            "**JOINTURE(R1, R2, C)** = SELECTION(PRODUIT(R1, R2), C).\n" +
            "• On ne garde que les combinaisons qui vérifient **C**.\n" +
            "• En général : clé étrangère = clé primaire, par exemple EQUIPEMENT.IdSalle = SALLE.IdSalle.",
          visualSchema: FIG.jointure,
          exercise: trou(
            `${C5}_p2_q5`,
            "Une jointure est une sélection appliquée à un produit ___ : on ne garde que les combinaisons qui vérifient la condition.",
            ['cartésien', 'scalaire', 'vectoriel', 'matriciel'],
            0,
            'JOINTURE(R1, R2, C) revient à SELECTION(PRODUIT(R1, R2), C).',
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Sans correspondant',
          stepTitle: 'Les lignes sans correspondant disparaissent',
          paragraphText:
            "Dans une jointure, un n-uplet **sans correspondant** dans l’autre relation **disparaît**.\n" +
            "• Un équipement en stock (IdSalle à NULL) n’a aucune salle égale : il n’apparaît pas.",
          exercise: vraiFaux(
            `${C5}_p2_q6`,
            "Vrai ou faux : dans JOINTURE(EQUIPEMENT, SALLE, EQUIPEMENT.IdSalle = SALLE.IdSalle), un équipement en stock dont IdSalle vaut NULL apparaît quand même dans le résultat.",
            false,
            'Faux : NULL n’est égal à aucune valeur de SALLE.IdSalle, la condition n’est jamais vraie et l’équipement disparaît du résultat.',
          ),
        },
        relierStep(
          7,
          'les opérateurs à deux relations',
          'Associe chaque opérateur à son résultat.',
          relier(
            `${C5}_p2_q7`,
            'Relie chaque opérateur à ce qu’il garde.',
            [
              ['Union', 'les lignes de l’une ou l’autre'],
              ['Intersection', 'les lignes communes'],
              ['Différence', 'dans la 1re, pas dans la 2e'],
              ['Jointure', 'combinaisons qui vérifient C'],
            ],
            'Union, intersection et différence exigent le même schéma ; la jointure filtre un produit cartésien.',
          ),
        ),
      ],
    }),
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C5}_p3`,
      order: 3,
      title: 'Division, agrégats et requêtes enchaînées',
      summary:
        'Utiliser la division pour les questions « pour tous », résumer une relation avec CALCULER et `REGROUPER_ET_CALCULER`, trier, créer des attributs calculés, et décomposer une question en étapes.',
      conceptExplanation:
        "La division DIVISION(R1, R2) s’applique quand le schéma de R2 est strictement inclus dans celui de R1. Le résultat, le quotient, a les attributs de R1 qui ne sont pas dans R2 ; il contient les valeurs associées dans R1 à TOUS les n-uplets de R2. Exemple : COMPETENCE(Matricule, Domaine) divisée par REQUIS(Domaine) donne les techniciens qui maîtrisent tous les domaines requis. La division répond aux questions « pour tous » ou « toutes les… ».\n\n" +
        "Les fonctions d’agrégation résument une colonne : Somme, Moyenne, Minimum, Maximum, et Comptage() qui compte les n-uplets. Les valeurs non renseignées (NULL) sont ignorées. CALCULER(R, f1, f2, …) applique les fonctions à toute la relation et rend une seule ligne. `REGROUPER_ET_CALCULER(R, A, f)` forme un groupe par valeur de A et rend une ligne par groupe : `REGROUPER_ET_CALCULER(EQUIPEMENT, TypeEq, Nb : Comptage())` donne le nombre d’équipements de chaque type.\n\n" +
        "Compléments. TRI(R, A↑, B↓) ordonne les lignes (↑ croissant, ↓ décroissant). Un attribut calculé est obtenu par un calcul sur d’autres attributs, dans une projection ; on peut le renommer avec « nom : » : `PROJECTION(LIGNE, NumBon, Montant : Quantite * PrixUnitaire)`.\n\n" +
        "La plupart des questions demandent plusieurs opérations. On les écrit pas à pas (R1, R2, R3…) : par exemple, pour le nom des salles qui contiennent un serveur, on sélectionne les serveurs, on joint avec SALLE, puis on projette sur NomSalle.",
      keyRule:
        'Division = « pour tous » ; CALCULER rend une ligne, `REGROUPER_ET_CALCULER` une ligne par groupe ; les NULL sont ignorés par les agrégats ; une question se résout en enchaînant sélection, jointure et projection pas à pas.',
      workedExample: {
        title: 'Le montant total de chaque bon de commande',
        statement:
          "LIGNE(NumBon, CodeProduit, Quantite, PrixUnitaire) contient : (B1, A10, 10, 800), (B1, B20, 5, 300), (B2, A10, 20, 800). Écrire l’opération qui donne le montant total de chaque bon, puis calculer le résultat.",
        methodSteps: [
          'Il faut un résultat par bon : c’est un regroupement sur NumBon.',
          'Le montant d’une ligne est `Quantite * PrixUnitaire` : `REGROUPER_ET_CALCULER(LIGNE, NumBon, Montant : Somme(Quantite * PrixUnitaire))`.',
          'Bon B1 : 10 × 800 + 5 × 300, soit 8 000 + 1 500 = 9 500. Bon B2 : 20 × 800 = 16 000.',
        ],
        conclusion: 'Deux lignes : (B1, 9 500) et (B2, 16 000).',
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Division',
          stepTitle: 'La division',
          paragraphText:
            "**DIVISION(R1, R2)** : les valeurs de R1 associées à **tous** les n-uplets de R2.\n" +
            "• Le schéma de R2 est strictement inclus dans celui de R1.\n" +
            "• Le quotient a les attributs de R1 absents de R2.",
          visualSchema: FIG.division,
          exercise: qcm(
            `${C5}_p3_q1`,
            "COMPETENCE(Matricule, Domaine) contient : (M01, Routage), (M01, Fibre), (M02, Routage), (M03, Routage), (M03, Fibre), (M03, Wifi). REQUIS(Domaine) contient Routage et Fibre. Que donne DIVISION(COMPETENCE, REQUIS) ?",
            ['M01 et M03', 'M01, M02 et M03', 'M03 seulement', 'M02 seulement'],
            0,
            'M01 et M03 ont à la fois Routage et Fibre ; M02 n’a pas Fibre. Le Wifi de M03 en plus ne gêne pas.',
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Pour tous',
          stepTitle: 'Reconnaître une question de division',
          paragraphText:
            "La division répond aux questions « **pour tous** » :\n" +
            "• les techniciens qui maîtrisent **toutes** les compétences requises ;\n" +
            "• les clients qui ont commandé **tous** les produits d’une liste.",
          exercise: trou(
            `${C5}_p3_q2`,
            "La division répond aux questions qui contiennent « ___ », comme : les techniciens qui maîtrisent toutes les compétences requises.",
            ['pour tous', 'au moins un', 'aucun', 'parfois'],
            0,
            '« Toutes les compétences » est une question « pour tous » : c’est la division. « Au moins un » se traite par une jointure.',
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Agrégats',
          stepTitle: 'Les fonctions d’agrégation',
          paragraphText:
            "**Somme**, **Moyenne**, **Minimum**, **Maximum** résument une colonne numérique ; **Comptage()** compte les n-uplets.\n" +
            "• **CALCULER(R, f1, f2, …)** les applique à toute la relation : **une seule ligne**.",
          visualSchema: FIG.agregats,
          exercise: qcm(
            `${C5}_p3_q3`,
            "Les PrixAchat des 5 équipements sont 450 000, 420 000, 900 000, 4 500 000 et 350 000 F CFA. Que donne CALCULER(EQUIPEMENT, Somme(PrixAchat)) ?",
            ['6 620 000', '4 500 000', '1 324 000', '5'],
            0,
            'La somme vaut 450 000 + 420 000 + 900 000 + 4 500 000 + 350 000 = 6 620 000. 1 324 000 serait la moyenne, 4 500 000 le maximum et 5 le comptage.',
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Regrouper',
          stepTitle: 'Regrouper puis calculer',
          paragraphText:
            "`REGROUPER_ET_CALCULER(R, A, f)` :\n" +
            "• forme un **groupe** par valeur de A ;\n" +
            "• applique f à chaque groupe ;\n" +
            "• rend **une ligne par groupe**.",
          visualSchema: FIG.regrouper,
          exercise: qcm(
            `${C5}_p3_q4`,
            "Une relation TICKET contient 3 tickets de priorité Haute, 5 de priorité Moyenne et 2 de priorité Basse. Combien de lignes donne `REGROUPER_ET_CALCULER(TICKET, Priorite, Nb : Comptage())` ?",
            ['3', '10', '1', '5'],
            0,
            'Il y a un groupe par valeur de Priorite (Haute, Moyenne, Basse) : 3 lignes, avec Nb = 3, 5 et 2.',
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'NULL ignoré',
          stepTitle: 'Les agrégats ignorent les NULL',
          paragraphText:
            "Les valeurs **non renseignées** ne comptent pas :\n" +
            "• Moyenne divise par le nombre de valeurs **renseignées** ;\n" +
            "• Comptage() compte les n-uplets, même incomplets.",
          exercise: vraiFaux(
            `${C5}_p3_q5`,
            "Vrai ou faux : trois équipements ont pour PrixAchat 300 000, 500 000 et NULL. La fonction Moyenne(PrixAchat) donne 400 000.",
            true,
            'Vrai : la valeur NULL est ignorée ; la moyenne porte sur 300 000 et 500 000, soit 800 000 divisé par 2.',
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Enchaîner',
          stepTitle: 'Résoudre une question pas à pas',
          paragraphText:
            "Pour une question, on écrit les étapes **R1, R2, R3…** :\n" +
            "• **sélectionner** les lignes utiles ;\n" +
            "• **joindre** pour aller chercher l’information dans une autre table ;\n" +
            "• **projeter** sur les colonnes demandées.",
          visualSchema: FIG.enchainer,
          exercise: qcm(
            `${C5}_p3_q6`,
            "Relations EQUIPEMENT(NumInv, TypeEq, IdSalle) et SALLE(IdSalle, NomSalle). Quel enchaînement donne le nom des salles qui contiennent au moins un serveur ?",
            [
              'Sélection TypeEq = Serveur, jointure avec SALLE sur IdSalle, projection sur NomSalle',
              'Projection sur NomSalle, puis sélection TypeEq = Serveur',
              'Union de EQUIPEMENT et SALLE',
              'Division de SALLE par EQUIPEMENT',
            ],
            0,
            'On garde les serveurs, on va chercher leur salle par jointure, puis on ne garde que NomSalle. Les autres écritures sont impossibles ou hors sujet.',
          ),
        },
        relierStep(
          7,
          'la division et les agrégats',
          'Associe chaque opération à son usage.',
          relier(
            `${C5}_p3_q7`,
            'Relie chaque opération à son usage.',
            [
              ['Division', 'les questions « pour tous »'],
              ['CALCULER', 'un résultat pour toute la table'],
              ['Regrouper et calculer', 'un résultat par groupe'],
              ['TRI', 'ordonner les lignes'],
            ],
            'La division traite le « pour tous » ; CALCULER résume tout, `REGROUPER_ET_CALCULER` résume par groupe ; TRI ordonne.',
          ),
        ),
      ],
    }),
  ],
};

// ============================================================================
// CHAPITRE 6 — LE LANGAGE SQL
// ============================================================================
export const BASES_DONNEES_CH6: CurriculumChapter = {
  id: C6,
  subjectId: 'lmd_bases_donnees',
  gradeLevel: 'lmd_srit_l2',
  order: 6,
  title: 'Chapitre 6 — Le langage SQL',
  summary:
    'Créer et modifier les tables de ParcIT avec leurs contraintes, ajouter, modifier et supprimer des lignes, interroger une table avec SELECT et WHERE, combiner des tables par jointure, sous-requête et opérateurs ensemblistes, et résumer les données avec les agrégats, GROUP BY et HAVING.',
  contentVersion: 2,
  source: 'SRIT L2 — Modélisation des bases de données (2INF3300), langage SQL',
  points: [
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C6}_p1`,
      order: 1,
      title: 'Créer et modifier les tables (LDD)',
      summary:
        'Situer les familles d’instructions SQL, créer une table avec ses types et ses contraintes, respecter l’ordre de création, et modifier ou supprimer une table.',
      conceptExplanation:
        "SQL regroupe plusieurs familles d’instructions. Le LDD (langage de définition des données) crée et modifie la structure : CREATE, ALTER, DROP, RENAME. Le LMD (langage de manipulation des données) ajoute, modifie et supprime des lignes : INSERT, UPDATE, DELETE. SELECT interroge la base, et le LCD (GRANT, REVOKE) gère les droits.\n\n" +
        "On crée d’abord la base (`CREATE DATABASE parcit;`), puis chaque table avec ses colonnes, leurs types et leurs contraintes. Types courants : INTEGER (entier), NUMERIC(10,2) (décimal de 10 chiffres dont 2 après la virgule ; NUMBER sous Oracle), VARCHAR(30) (texte de longueur variable, 30 caractères au plus), CHAR(3) (texte de longueur fixe), DATE.\n\n" +
        "Contraintes : NOT NULL (valeur obligatoire), PRIMARY KEY (clé primaire), UNIQUE, CHECK (condition à respecter), FOREIGN KEY … REFERENCES (clé étrangère). On peut les nommer avec CONSTRAINT pour les retrouver plus tard. Exemple sur une ligne :\n" +
        "`CREATE TABLE SALLE (IdSalle INTEGER PRIMARY KEY, NomSalle VARCHAR(30) NOT NULL, Etage INTEGER CHECK (Etage BETWEEN 0 AND 5), CodeBat CHAR(3) NOT NULL, CONSTRAINT FkSalleBat FOREIGN KEY (CodeBat) REFERENCES BATIMENT (CodeBat));`\n\n" +
        "Une table référencée doit exister avant la table qui la référence : BATIMENT, puis SALLE, puis EQUIPEMENT. Pour ne pas échouer si la table existe déjà, PostgreSQL accepte `CREATE TABLE IF NOT EXISTS`.\n\n" +
        "Modifier une table existante : `ALTER TABLE EQUIPEMENT ADD Garantie DATE;` ajoute une colonne ; `ALTER TABLE EQUIPEMENT ADD CONSTRAINT CkPrix CHECK (PrixAchat >= 0);` ajoute une contrainte ; `ALTER TABLE EQUIPEMENT DROP CONSTRAINT CkPrix;` la retire ; le changement de type s’écrit ALTER COLUMN (PostgreSQL) ou MODIFY (Oracle). `DROP TABLE TICKET;` supprime la structure ET toutes les lignes : il n’y a pas de retour arrière. RENAME (Oracle) ou ALTER TABLE … RENAME TO (PostgreSQL) renomme une table.",
      keyRule:
        'LDD : CREATE, ALTER, DROP, RENAME ; chaque colonne a un type ; contraintes NOT NULL, PRIMARY KEY, UNIQUE, CHECK, FOREIGN KEY … REFERENCES ; créer les tables référencées d’abord ; DROP TABLE efface aussi les données.',
      workedExample: {
        title: 'Créer la table EQUIPEMENT',
        statement:
          "Créer EQUIPEMENT(NumInv, TypeEq, Marque, PrixAchat, IdSalle) : NumInv est un code de 5 caractères, clé primaire ; TypeEq est obligatoire ; le prix ne peut pas être négatif ; IdSalle référence SALLE et peut rester vide (équipement en stock).",
        methodSteps: [
          'Types : NumInv CHAR(5), TypeEq VARCHAR(20), Marque VARCHAR(30), PrixAchat NUMERIC(12,2), IdSalle INTEGER.',
          'Contraintes : PRIMARY KEY sur NumInv, NOT NULL sur TypeEq, CHECK (PrixAchat >= 0), FOREIGN KEY (IdSalle) REFERENCES SALLE (IdSalle), sans NOT NULL sur IdSalle.',
          'SALLE doit déjà exister. On écrit : `CREATE TABLE EQUIPEMENT (NumInv CHAR(5) PRIMARY KEY, TypeEq VARCHAR(20) NOT NULL, Marque VARCHAR(30), PrixAchat NUMERIC(12,2) CHECK (PrixAchat >= 0), IdSalle INTEGER REFERENCES SALLE (IdSalle));`',
        ],
        conclusion: 'La table refuse un NumInv en double, un TypeEq manquant, un prix négatif et une salle inexistante ; elle accepte IdSalle à NULL.',
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Familles',
          stepTitle: 'Les familles d’instructions SQL',
          paragraphText:
            "• **LDD** : définir la structure (CREATE, ALTER, DROP, RENAME).\n" +
            "• **LMD** : manipuler les lignes (INSERT, UPDATE, DELETE).\n" +
            "• **SELECT** : interroger.\n" +
            "• **LCD** : gérer les droits (GRANT, REVOKE).",
          visualSchema: FIG.langages,
          exercise: qcm(
            `${C6}_p1_q1`,
            "À quelle famille d’instructions SQL appartient CREATE TABLE ?",
            [
              'Le LDD : définition des données',
              'Le LMD : manipulation des données',
              'Le LCD : contrôle des droits',
              'Les requêtes d’agrégation',
            ],
            0,
            'CREATE TABLE définit une structure : c’est une instruction du LDD, comme ALTER et DROP.',
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Types',
          stepTitle: 'Choisir le type de chaque colonne',
          paragraphText:
            "Le **type** fixe le domaine de la colonne :\n" +
            "• INTEGER, NUMERIC(N,M) pour les nombres ;\n" +
            "• VARCHAR(N) (longueur variable), CHAR(N) (longueur fixe) pour le texte ;\n" +
            "• DATE pour les dates.",
          visualSchema: FIG.types,
          exercise: trou(
            `${C6}_p1_q2`,
            "Pour un nom de salle de longueur variable, de 30 caractères au plus, on choisit le type ___.",
            ['VARCHAR(30)', 'CHAR(1)', 'INTEGER', 'DATE'],
            0,
            'VARCHAR(30) stocke un texte de longueur variable limité à 30 caractères.',
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Contraintes',
          stepTitle: 'Déclarer les contraintes',
          paragraphText:
            "Les contraintes traduisent les règles de gestion :\n" +
            "• NOT NULL, PRIMARY KEY, UNIQUE ;\n" +
            "• **CHECK (condition)** pour une règle sur les valeurs ;\n" +
            "• FOREIGN KEY … REFERENCES pour l’intégrité référentielle.",
          visualSchema: FIG.contraintes,
          exercise: qcm(
            `${C6}_p1_q3`,
            "Quelle contrainte SQL empêche d’enregistrer un PrixAchat négatif dans la table EQUIPEMENT ?",
            ['`CHECK (PrixAchat >= 0)`', '`UNIQUE (PrixAchat)`', '`PRIMARY KEY (PrixAchat)`', '`NOT NULL`'],
            0,
            'CHECK impose une condition sur les valeurs ; UNIQUE empêche les doublons, PRIMARY KEY définit la clé, NOT NULL interdit seulement l’absence de valeur.',
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Ordre',
          stepTitle: 'Créer les tables dans le bon ordre',
          paragraphText:
            "Une clé étrangère référence une table **qui existe déjà** :\n" +
            "`CONSTRAINT FkSalleBat FOREIGN KEY (CodeBat) REFERENCES BATIMENT (CodeBat)`\n" +
            "• On crée BATIMENT, puis SALLE, puis EQUIPEMENT.",
          visualSchema: FIG.ordre,
          exercise: vraiFaux(
            `${C6}_p1_q4`,
            "Vrai ou faux : on peut créer la table SALLE, avec sa clé étrangère CodeBat qui référence BATIMENT, avant d’avoir créé la table BATIMENT.",
            false,
            'Faux : la table référencée doit exister ; sinon le SGBD refuse la clé étrangère. On crée BATIMENT d’abord.',
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'ALTER',
          stepTitle: 'Modifier une table existante',
          paragraphText:
            "**ALTER TABLE** modifie la structure sans perdre les lignes :\n" +
            "`ALTER TABLE EQUIPEMENT ADD Garantie DATE;`\n" +
            "`ALTER TABLE EQUIPEMENT ADD CONSTRAINT CkPrix CHECK (PrixAchat >= 0);`\n" +
            "`ALTER TABLE EQUIPEMENT DROP CONSTRAINT CkPrix;`",
          exercise: qcm(
            `${C6}_p1_q5`,
            "On veut ajouter la colonne Fournisseur (texte de 40 caractères au plus) à la table EQUIPEMENT, qui contient déjà des lignes. Quelle instruction utiliser ?",
            [
              '`ALTER TABLE EQUIPEMENT ADD Fournisseur VARCHAR(40);`',
              '`CREATE TABLE EQUIPEMENT (Fournisseur VARCHAR(40));`',
              '`UPDATE EQUIPEMENT ADD Fournisseur VARCHAR(40);`',
              '`INSERT INTO EQUIPEMENT (Fournisseur) VALUES (40);`',
            ],
            0,
            'ALTER TABLE … ADD ajoute une colonne à une table existante. CREATE TABLE échouerait (la table existe), UPDATE et INSERT touchent les lignes, pas la structure.',
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'DROP',
          stepTitle: 'DROP TABLE efface tout',
          paragraphText:
            "`DROP TABLE TICKET;` supprime la **structure** et **toutes les lignes**.\n" +
            "• Il n’y a pas de retour arrière.\n" +
            "• Pour vider la table sans la supprimer, on utilise DELETE.",
          exercise: trou(
            `${C6}_p1_q6`,
            "L’instruction DROP TABLE TICKET supprime la structure de la table et ___ ses lignes.",
            ['toutes', 'aucune de', 'la première de', 'la moitié de'],
            0,
            'DROP TABLE efface la table entière, données comprises.',
          ),
        },
        relierStep(
          7,
          'les instructions du LDD',
          'Associe chaque instruction à son effet.',
          relier(
            `${C6}_p1_q7`,
            'Relie chaque instruction à son effet.',
            [
              ['CREATE TABLE', 'créer une table'],
              ['ALTER TABLE', 'modifier sa structure'],
              ['DROP TABLE', 'supprimer table et données'],
              ['CHECK', 'imposer une condition'],
            ],
            'CREATE crée, ALTER modifie, DROP supprime ; CHECK est une contrainte sur les valeurs.',
          ),
        ),
      ],
    }),
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C6}_p2`,
      order: 2,
      title: 'Ajouter, modifier et supprimer des lignes (LMD)',
      summary:
        'Écrire INSERT, UPDATE et DELETE correctement, éviter l’oubli de WHERE, comprendre les refus dus aux contraintes et valider ou annuler une transaction.',
      conceptExplanation:
        "INSERT ajoute une ligne. On cite les colonnes, puis les valeurs dans le même ordre ; les textes et les dates s’écrivent entre apostrophes (guillemets simples) :\n" +
        "`INSERT INTO SALLE (IdSalle, NomSalle, Etage, CodeBat) VALUES (9, 'TP Fibre', 1, 'PED');`\n" +
        "En SQL standard (et dans PostgreSQL), les guillemets doubles désignent un nom de colonne ou de table, pas un texte : \"TP Fibre\" provoque une erreur.\n\n" +
        "UPDATE modifie des valeurs dans les lignes qui vérifient la condition WHERE :\n" +
        "`UPDATE EQUIPEMENT SET IdSalle = 5 WHERE NumInv = 'PC001';`\n" +
        "DELETE supprime les lignes qui vérifient la condition :\n" +
        "`DELETE FROM TICKET WHERE IdTicket = 'T12';`\n" +
        "Sans WHERE, UPDATE modifie toutes les lignes et DELETE vide toute la table (la table reste, contrairement à DROP).\n\n" +
        "Le SGBD vérifie les contraintes à chaque instruction : un INSERT avec une salle inexistante est refusé ; supprimer une salle encore référencée par des équipements est refusé (sauf si la clé étrangère a été déclarée ON DELETE CASCADE, qui supprime aussi les lignes liées).\n\n" +
        "Plusieurs instructions peuvent former une transaction (propriétés ACID) : COMMIT la valide définitivement, ROLLBACK annule tout ce qui n’a pas encore été validé.",
      keyRule:
        'INSERT INTO t (colonnes) VALUES (valeurs) ; UPDATE t SET … WHERE … ; DELETE FROM t WHERE … ; textes entre apostrophes ; sans WHERE, toutes les lignes sont touchées ; COMMIT valide, ROLLBACK annule.',
      workedExample: {
        title: 'Déménager une salle',
        statement:
          "Tous les équipements de la salle 3 partent dans la nouvelle salle 9 (« TP Fibre », 1er étage, bâtiment PED), puis la salle 3 est supprimée. Écrire les instructions dans le bon ordre.",
        methodSteps: [
          "Créer d’abord la salle d’arrivée, sinon la clé étrangère refusera le transfert : `INSERT INTO SALLE (IdSalle, NomSalle, Etage, CodeBat) VALUES (9, 'TP Fibre', 1, 'PED');`",
          'Déplacer les équipements : `UPDATE EQUIPEMENT SET IdSalle = 9 WHERE IdSalle = 3;`',
          'La salle 3 n’est plus référencée, on peut la supprimer : `DELETE FROM SALLE WHERE IdSalle = 3;` puis valider avec `COMMIT;`',
        ],
        conclusion: 'L’ordre INSERT, UPDATE, DELETE respecte l’intégrité référentielle à chaque étape.',
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'INSERT',
          stepTitle: 'Ajouter une ligne',
          paragraphText:
            "**INSERT INTO** table (colonnes) **VALUES** (valeurs), dans le même ordre :\n" +
            "`INSERT INTO SALLE (IdSalle, NomSalle, Etage, CodeBat) VALUES (9, 'TP Fibre', 1, 'PED');`",
          visualSchema: FIG.lmd,
          exercise: qcm(
            `${C6}_p2_q1`,
            "Table SALLE(IdSalle, NomSalle, Etage, CodeBat). Quelle instruction ajoute la salle 7, nommée TP Wifi, au 2e étage du bâtiment PED ?",
            [
              "`INSERT INTO SALLE (IdSalle, NomSalle, Etage, CodeBat) VALUES (7, 'TP Wifi', 2, 'PED');`",
              "`UPDATE SALLE SET IdSalle = 7, NomSalle = 'TP Wifi';`",
              "`CREATE SALLE VALUES (7, 'TP Wifi', 2, 'PED');`",
              "`INSERT SALLE (7, 'TP Wifi', 2, 'PED') INTO VALUES;`",
            ],
            0,
            'INSERT INTO, la liste des colonnes, puis VALUES avec les valeurs dans le même ordre, textes entre apostrophes.',
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Apostrophes',
          stepTitle: 'Les textes entre apostrophes',
          paragraphText:
            "• Un **texte** ou une **date** s’écrit entre **apostrophes** : 'TP Fibre', '2026-09-15'.\n" +
            "• Les **guillemets doubles** désignent un **nom** de colonne ou de table : \"TP Fibre\" donne une erreur.",
          exercise: trou(
            `${C6}_p2_q2`,
            "En SQL standard, une chaîne de caractères comme TP Fibre s’écrit entre ___ dans une requête.",
            ['apostrophes', 'guillemets doubles', 'parenthèses', 'crochets'],
            0,
            'Les apostrophes délimitent les textes ; les guillemets doubles servent aux noms d’objets.',
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'UPDATE',
          stepTitle: 'Modifier des valeurs',
          paragraphText:
            "**UPDATE** table **SET** colonne = valeur **WHERE** condition :\n" +
            "`UPDATE EQUIPEMENT SET IdSalle = 5 WHERE NumInv = 'PC001';`\n" +
            "• Seules les lignes qui vérifient la condition changent.",
          exercise: qcm(
            `${C6}_p2_q3`,
            "Le switch SW001 est déplacé dans la salle 4. Quelle instruction est correcte ?",
            [
              "`UPDATE EQUIPEMENT SET IdSalle = 4 WHERE NumInv = 'SW001';`",
              '`UPDATE EQUIPEMENT SET IdSalle = 4;`',
              "`ALTER TABLE EQUIPEMENT SET IdSalle = 4 WHERE NumInv = 'SW001';`",
              '`INSERT INTO EQUIPEMENT (IdSalle) VALUES (4);`',
            ],
            0,
            'UPDATE … SET … WHERE modifie la seule ligne SW001. Sans WHERE, tous les équipements passeraient en salle 4.',
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Sans WHERE',
          stepTitle: 'L’oubli du WHERE',
          paragraphText:
            "Sans **WHERE** :\n" +
            "• UPDATE modifie **toutes** les lignes ;\n" +
            "• DELETE supprime **toutes** les lignes (la table vide reste, à la différence de DROP).",
          exercise: vraiFaux(
            `${C6}_p2_q4`,
            "Vrai ou faux : l’instruction DELETE FROM TICKET; écrite sans clause WHERE supprime toutes les lignes de la table TICKET.",
            true,
            'Vrai : sans condition, toutes les lignes sont supprimées ; la table existe encore, vide.',
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Intégrité',
          stepTitle: 'Le SGBD vérifie les contraintes',
          paragraphText:
            "Chaque INSERT, UPDATE ou DELETE est **contrôlé** :\n" +
            "• une salle inexistante dans IdSalle est refusée ;\n" +
            "• supprimer une salle encore **référencée** est refusé, sauf clé étrangère ON DELETE CASCADE.",
          exercise: qcm(
            `${C6}_p2_q5`,
            "La salle 2 contient encore des équipements (IdSalle = 2) et la clé étrangère n’a pas d’option ON DELETE CASCADE. Que se passe-t-il avec l’instruction DELETE FROM SALLE WHERE IdSalle = 2; ?",
            [
              'Le SGBD refuse la suppression',
              'La salle et ses équipements sont supprimés',
              'Les équipements passent en salle 0',
              'La table SALLE entière est supprimée',
            ],
            0,
            'Supprimer la salle laisserait des clés étrangères vers une salle inexistante : l’intégrité référentielle fait refuser l’instruction.',
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Transaction',
          stepTitle: 'Valider ou annuler',
          paragraphText:
            "Une **transaction** regroupe plusieurs instructions (propriétés ACID) :\n" +
            "• **COMMIT** valide définitivement ;\n" +
            "• **ROLLBACK** annule tout ce qui n’a pas été validé.",
          exercise: trou(
            `${C6}_p2_q6`,
            "Après une série de mises à jour encore non validées, l’instruction ___ annule tout et remet la base dans l’état d’avant.",
            ['ROLLBACK', 'COMMIT', 'DROP', 'SELECT'],
            0,
            'ROLLBACK annule la transaction en cours ; COMMIT l’aurait validée.',
          ),
        },
        relierStep(
          7,
          'les instructions du LMD',
          'Associe chaque instruction à son effet.',
          relier(
            `${C6}_p2_q7`,
            'Relie chaque instruction à son effet.',
            [
              ['INSERT INTO', 'ajouter des lignes'],
              ['UPDATE', 'modifier des valeurs'],
              ['DELETE FROM', 'supprimer des lignes'],
              ['COMMIT', 'valider la transaction'],
            ],
            'INSERT ajoute, UPDATE modifie, DELETE supprime ; COMMIT rend les changements définitifs.',
          ),
        ),
      ],
    }),
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C6}_p3`,
      order: 3,
      title: 'Interroger une table : SELECT et WHERE',
      summary:
        'Écrire une projection et une sélection en SQL, éliminer les doublons avec DISTINCT, et filtrer avec AND, OR, BETWEEN, IN, LIKE et IS NULL.',
      conceptExplanation:
        "SELECT réalise à la fois la projection (les colonnes après SELECT) et la sélection (la condition après WHERE) :\n" +
        "`SELECT NumInv, Marque FROM EQUIPEMENT WHERE TypeEq = 'PC';`\n" +
        "`SELECT *` affiche toutes les colonnes. Contrairement à la projection de l’algèbre, SELECT garde les doublons ; il faut écrire `SELECT DISTINCT Marque FROM EQUIPEMENT;` pour les supprimer.\n\n" +
        "La condition utilise =, <>, <, >, <=, >= et se combine avec AND, OR, NOT ; les parenthèses fixent les priorités. Opérateurs utiles :\n" +
        "• BETWEEN : `WHERE Etage BETWEEN 1 AND 3` garde les étages de 1 à 3, bornes comprises ;\n" +
        "• IN : `WHERE TypeEq IN ('PC', 'Switch')` remplace une suite de OR ;\n" +
        "• LIKE : `WHERE AdresseIP LIKE '10.1.%'` ; le joker % remplace une suite de caractères (même vide), le tiret bas remplace exactement un caractère : `LIKE 'A_%'` trouve les textes qui commencent par A et ont au moins deux caractères ; le motif s’écrit toujours entre apostrophes ;\n" +
        "• IS NULL : `WHERE IdSalle IS NULL` trouve les valeurs non renseignées ; `= NULL` ne marche jamais, car NULL n’est égal à rien, pas même à NULL. IS NOT NULL fait l’inverse.\n\n" +
        "On peut calculer et renommer une colonne : `SELECT NumInv, PrixAchat * 1.18 AS PrixTTC FROM EQUIPEMENT;`",
      keyRule:
        'SELECT colonnes FROM table WHERE condition ; DISTINCT supprime les doublons ; BETWEEN (bornes comprises), IN (liste), LIKE (motif entre apostrophes, % et tiret bas), IS NULL (jamais = NULL).',
      workedExample: {
        title: 'Retrouver les PC sans adresse',
        statement:
          "Table EQUIPEMENT(NumInv, TypeEq, Marque, AdresseIP, PrixAchat, IdSalle). Écrire la requête qui donne le numéro et la marque des PC de marque Dell ou HP qui n’ont pas encore d’adresse IP.",
        methodSteps: [
          'Colonnes demandées : NumInv, Marque. Table : EQUIPEMENT.',
          "Conditions : `TypeEq = 'PC'`, `Marque IN ('Dell', 'HP')` et `AdresseIP IS NULL`, reliées par AND.",
          "Requête : `SELECT NumInv, Marque FROM EQUIPEMENT WHERE TypeEq = 'PC' AND Marque IN ('Dell', 'HP') AND AdresseIP IS NULL;`",
        ],
        conclusion: 'IN évite les parenthèses d’un OR mal placé, et IS NULL est la seule façon correcte de tester une valeur absente.',
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'SELECT',
          stepTitle: 'La forme d’un SELECT',
          paragraphText:
            "**SELECT** colonnes **FROM** table **WHERE** condition :\n" +
            "• après SELECT : la **projection** ;\n" +
            "• après WHERE : la **sélection**.\n" +
            "`SELECT NumInv, Marque FROM EQUIPEMENT WHERE TypeEq = 'PC';`",
          exercise: qcm(
            `${C6}_p3_q1`,
            "Table EQUIPEMENT(NumInv, TypeEq, Marque, PrixAchat, IdSalle). Quelle requête donne le numéro et la marque de tous les équipements ?",
            [
              '`SELECT NumInv, Marque FROM EQUIPEMENT;`',
              '`SELECT EQUIPEMENT FROM NumInv, Marque;`',
              '`SELECT NumInv, Marque WHERE EQUIPEMENT;`',
              '`FROM EQUIPEMENT SELECT NumInv, Marque;`',
            ],
            0,
            'Les colonnes viennent après SELECT, la table après FROM ; sans WHERE, toutes les lignes sont gardées.',
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'DISTINCT',
          stepTitle: 'SELECT garde les doublons',
          paragraphText:
            "Contrairement à la projection, **SELECT garde les doublons**.\n" +
            "`SELECT DISTINCT Marque FROM EQUIPEMENT;`\n" +
            "• DISTINCT donne chaque marque une seule fois.",
          exercise: vraiFaux(
            `${C6}_p3_q2`,
            "Vrai ou faux : la requête SELECT Marque FROM EQUIPEMENT; supprime automatiquement les marques en double, comme la projection de l’algèbre relationnelle.",
            false,
            'Faux : SELECT garde une ligne par équipement, doublons compris ; il faut SELECT DISTINCT pour les supprimer.',
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'WHERE',
          stepTitle: 'Combiner les conditions',
          paragraphText:
            "• **AND** : toutes les conditions ; **OR** : au moins une ; **NOT** : le contraire.\n" +
            "• Les **parenthèses** fixent les priorités : AND passe avant OR.\n" +
            "`WHERE TypeEq = 'PC' AND (Marque = 'Dell' OR Marque = 'HP')`",
          visualSchema: FIG.operateurs,
          exercise: qcm(
            `${C6}_p3_q3`,
            "Table EQUIPEMENT(NumInv, TypeEq, Marque, PrixAchat, IdSalle). Quelle requête liste les PC de marque Dell ?",
            [
              "`SELECT NumInv FROM EQUIPEMENT WHERE TypeEq = 'PC' AND Marque = 'Dell';`",
              "`SELECT NumInv FROM EQUIPEMENT WHERE TypeEq = 'PC' OR Marque = 'Dell';`",
              "`SELECT NumInv FROM EQUIPEMENT WHERE TypeEq = 'PC', Marque = 'Dell';`",
              "`SELECT NumInv FROM EQUIPEMENT WHERE TypeEq = 'PC Dell';`",
            ],
            0,
            'Les deux conditions doivent être vraies à la fois : AND. OR donnerait aussi les serveurs Dell et tous les PC.',
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'BETWEEN, IN',
          stepTitle: 'Intervalles et listes',
          paragraphText:
            "• `WHERE Etage BETWEEN 1 AND 3` : de 1 à 3, **bornes comprises**.\n" +
            "• `WHERE TypeEq IN ('PC', 'Switch')` : une valeur de la **liste**, au lieu de plusieurs OR.",
          exercise: trou(
            `${C6}_p3_q4`,
            "La condition WHERE Etage BETWEEN 1 AND 3 garde les étages 1, 2 et 3 : les bornes sont ___.",
            ['comprises', 'exclues', 'ignorées', 'inversées'],
            0,
            'BETWEEN a AND b équivaut à >= a AND <= b : les bornes sont comprises.',
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'LIKE',
          stepTitle: 'Chercher par ressemblance',
          paragraphText:
            "**LIKE** compare à un **motif** écrit entre apostrophes :\n" +
            "• % remplace une suite de caractères, même vide ;\n" +
            "• le tiret bas remplace exactement un caractère.\n" +
            "`WHERE AdresseIP LIKE '10.1.%'`",
          visualSchema: FIG.motifs,
          exercise: qcm(
            `${C6}_p3_q5`,
            "Quelle condition trouve les équipements dont l’adresse IP commence par 192.168. (par exemple 192.168.0.12 ou 192.168.5.3) ?",
            [
              "`WHERE AdresseIP LIKE '192.168.%'`",
              "`WHERE AdresseIP LIKE '%192.168.'`",
              "`WHERE AdresseIP = '192.168.%'`",
              "`WHERE AdresseIP LIKE 192.168.%`",
            ],
            0,
            'Le motif commence par 192.168. et % accepte n’importe quelle suite ensuite. Avec =, % n’est pas un joker ; sans apostrophes, la requête est invalide.',
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'IS NULL',
          stepTitle: 'Tester une valeur absente',
          paragraphText:
            "• `WHERE IdSalle IS NULL` : les équipements en stock.\n" +
            "• `WHERE IdSalle = NULL` ne renvoie **jamais** rien : NULL n’est égal à rien.\n" +
            "• IS NOT NULL : les valeurs renseignées.",
          exercise: qcm(
            `${C6}_p3_q6`,
            "Quelle condition trouve les équipements en stock, c’est-à-dire ceux dont IdSalle n’est pas renseigné ?",
            ['`WHERE IdSalle IS NULL`', '`WHERE IdSalle = NULL`', '`WHERE IdSalle = 0`', "`WHERE IdSalle = ''`"],
            0,
            'Seul IS NULL teste l’absence de valeur ; = NULL n’est jamais vrai, et 0 ou un texte vide sont des valeurs connues.',
          ),
        },
        relierStep(
          7,
          'les opérateurs de WHERE',
          'Associe chaque mot-clé à son rôle.',
          relier(
            `${C6}_p3_q7`,
            'Relie chaque mot-clé à son rôle.',
            [
              ['DISTINCT', 'supprimer les doublons'],
              ['BETWEEN', 'intervalle, bornes comprises'],
              ['LIKE', 'ressemblance à un motif'],
              ['IS NULL', 'valeur non renseignée'],
            ],
            'DISTINCT agit sur les lignes du résultat ; BETWEEN, LIKE et IS NULL s’utilisent dans WHERE.',
          ),
        ),
      ],
    }),
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C6}_p4`,
      order: 4,
      title: 'Jointures, sous-requêtes et opérateurs ensemblistes',
      summary:
        'Joindre deux tables avec JOIN … ON et des alias, garder les lignes sans correspondant avec LEFT JOIN, écrire des sous-requêtes avec IN, EXISTS, ALL et ANY, et combiner deux résultats avec UNION, INTERSECT et EXCEPT.',
      conceptExplanation:
        "Une jointure associe les lignes de deux tables sur une condition, en général clé étrangère = clé primaire. On donne un alias court à chaque table et on préfixe les colonnes de même nom pour lever l’ambiguïté :\n" +
        "`SELECT E.NumInv, S.NomSalle FROM EQUIPEMENT E JOIN SALLE S ON E.IdSalle = S.IdSalle;`\n" +
        "L’ancienne écriture place la condition dans WHERE : `FROM EQUIPEMENT E, SALLE S WHERE E.IdSalle = S.IdSalle`. Si l’on oublie la condition, on obtient le produit cartésien : toutes les combinaisons. JOIN (ou INNER JOIN) ne garde que les lignes qui ont un correspondant ; LEFT JOIN garde toutes les lignes de la table de gauche, avec des NULL quand il n’y a pas de correspondant (les équipements en stock).\n\n" +
        "Une sous-requête est un SELECT placé dans un autre :\n" +
        "`SELECT NomSalle FROM SALLE WHERE IdSalle IN (SELECT IdSalle FROM EQUIPEMENT WHERE TypeEq = 'Serveur');`\n" +
        "NOT IN donne l’inverse. EXISTS est vrai si la sous-requête renvoie au moins une ligne ; on l’utilise souvent avec une sous-requête liée à la ligne en cours :\n" +
        "`SELECT Nom FROM TECHNICIEN T WHERE NOT EXISTS (SELECT 1 FROM INTERVENIR I WHERE I.Matricule = T.Matricule);`\n" +
        "donne les techniciens qui ne sont jamais intervenus. ALL et ANY comparent à toutes les valeurs ou à au moins une valeur d’une sous-requête : `WHERE PrixAchat > ALL (SELECT PrixAchat FROM EQUIPEMENT WHERE TypeEq = 'Switch')` garde les équipements plus chers que tous les switchs.\n\n" +
        "UNION, INTERSECT et EXCEPT (MINUS sous Oracle) combinent deux SELECT qui ont le même nombre de colonnes, de types compatibles : ce sont l’union, l’intersection et la différence de l’algèbre. UNION supprime les doublons ; UNION ALL les garde.",
      keyRule:
        'JOIN … ON clé étrangère = clé primaire, avec alias ; sans condition, produit cartésien ; LEFT JOIN garde les lignes sans correspondant ; IN, EXISTS, ALL, ANY pour les sous-requêtes ; UNION, INTERSECT, EXCEPT entre deux SELECT de même forme.',
      workedExample: {
        title: 'Les salles sans équipement',
        statement:
          "Tables SALLE(IdSalle, NomSalle) et EQUIPEMENT(NumInv, TypeEq, IdSalle). Donner deux requêtes qui listent le nom des salles qui ne contiennent aucun équipement.",
        methodSteps: [
          '« Aucun » est une négation : on cherche les salles pour lesquelles il n’existe pas d’équipement.',
          'Avec NOT EXISTS : `SELECT NomSalle FROM SALLE S WHERE NOT EXISTS (SELECT 1 FROM EQUIPEMENT E WHERE E.IdSalle = S.IdSalle);`',
          'Avec LEFT JOIN : `SELECT S.NomSalle FROM SALLE S LEFT JOIN EQUIPEMENT E ON E.IdSalle = S.IdSalle WHERE E.NumInv IS NULL;`',
        ],
        conclusion: 'Les deux requêtes donnent le même résultat. Avec NOT IN, il faudrait exclure les IdSalle à NULL de la sous-requête, sinon le résultat serait vide.',
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Jointure',
          stepTitle: 'Joindre deux tables',
          paragraphText:
            "**JOIN … ON** relie deux tables, en général clé étrangère = clé primaire.\n" +
            "• Un **alias** (E, S) raccourcit l’écriture.\n" +
            "• On **préfixe** les colonnes de même nom : E.IdSalle, S.IdSalle.",
          visualSchema: FIG.jointures,
          exercise: qcm(
            `${C6}_p4_q1`,
            "Tables EQUIPEMENT(NumInv, TypeEq, IdSalle) et SALLE(IdSalle, NomSalle). Quelle requête affiche chaque équipement avec le nom de sa salle ?",
            [
              '`SELECT E.NumInv, S.NomSalle FROM EQUIPEMENT E JOIN SALLE S ON E.IdSalle = S.IdSalle;`',
              '`SELECT NumInv, NomSalle FROM EQUIPEMENT, SALLE;`',
              '`SELECT NumInv, NomSalle FROM EQUIPEMENT WHERE SALLE;`',
              '`SELECT NumInv FROM EQUIPEMENT UNION SELECT NomSalle FROM SALLE;`',
            ],
            0,
            'La jointure associe chaque équipement à la salle de même IdSalle. La deuxième requête, sans condition, ferait le produit cartésien.',
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Oubli du ON',
          stepTitle: 'Oublier la condition de jointure',
          paragraphText:
            "Sans condition de jointure, on obtient le **produit cartésien** :\n" +
            "• chaque équipement est associé à **chaque** salle ;\n" +
            "• 50 équipements et 10 salles donnent 500 lignes fausses.",
          exercise: vraiFaux(
            `${C6}_p4_q2`,
            "Vrai ou faux : une requête qui cite les tables EQUIPEMENT et SALLE après FROM, sans aucune condition de jointure, renvoie toutes les combinaisons d’un équipement et d’une salle.",
            true,
            'Vrai : sans condition, le SGBD calcule le produit cartésien des deux tables.',
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'LEFT JOIN',
          stepTitle: 'Garder les lignes sans correspondant',
          paragraphText:
            "• **JOIN** : seulement les lignes qui ont un correspondant.\n" +
            "• **LEFT JOIN** : toutes les lignes de la table de **gauche** ; NULL quand il n’y a pas de correspondant.\n" +
            "`SELECT E.NumInv, S.NomSalle FROM EQUIPEMENT E LEFT JOIN SALLE S ON E.IdSalle = S.IdSalle;`",
          exercise: trou(
            `${C6}_p4_q3`,
            "Pour afficher aussi les équipements en stock, qui n’ont pas de salle, on remplace JOIN par ___ JOIN.",
            ['LEFT', 'UNION', 'NULL', 'GROUP'],
            0,
            'LEFT JOIN garde toutes les lignes d’EQUIPEMENT, avec NomSalle à NULL pour les équipements en stock.',
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Sous-requête',
          stepTitle: 'Une sous-requête avec IN',
          paragraphText:
            "Une **sous-requête** est un SELECT dans un autre :\n" +
            "`SELECT NomSalle FROM SALLE WHERE IdSalle IN (SELECT IdSalle FROM EQUIPEMENT WHERE TypeEq = 'Serveur');`\n" +
            "• NOT IN donne l’inverse.",
          visualSchema: FIG.sousRequetes,
          exercise: qcm(
            `${C6}_p4_q4`,
            "Tables SALLE(IdSalle, NomSalle) et EQUIPEMENT(NumInv, TypeEq, IdSalle). Que renvoie : SELECT NomSalle FROM SALLE WHERE IdSalle IN (SELECT IdSalle FROM EQUIPEMENT WHERE TypeEq = 'Switch'); ?",
            [
              'Le nom des salles qui contiennent au moins un switch',
              'Le nom de toutes les salles',
              'Les switchs de chaque salle',
              'Le nombre de switchs',
            ],
            0,
            'La sous-requête donne les salles où se trouve un switch ; la requête principale garde le nom de ces salles.',
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'NOT EXISTS',
          stepTitle: 'Exprimer « jamais » avec NOT EXISTS',
          paragraphText:
            "**EXISTS** est vrai si la sous-requête renvoie au moins une ligne.\n" +
            "`SELECT Nom FROM TECHNICIEN T WHERE NOT EXISTS (SELECT 1 FROM INTERVENIR I WHERE I.Matricule = T.Matricule);`\n" +
            "• La sous-requête est liée à la ligne en cours par T.Matricule.",
          exercise: qcm(
            `${C6}_p4_q5`,
            "Tables TECHNICIEN(Matricule, Nom) et INTERVENIR(IdTicket, Matricule, DateInterv). Quelle requête donne les techniciens qui ne sont jamais intervenus ?",
            [
              '`SELECT Nom FROM TECHNICIEN T WHERE NOT EXISTS (SELECT 1 FROM INTERVENIR I WHERE I.Matricule = T.Matricule);`',
              '`SELECT Nom FROM TECHNICIEN T WHERE EXISTS (SELECT 1 FROM INTERVENIR I WHERE I.Matricule = T.Matricule);`',
              '`SELECT Nom FROM TECHNICIEN T JOIN INTERVENIR I ON I.Matricule = T.Matricule;`',
              '`SELECT Matricule FROM INTERVENIR;`',
            ],
            0,
            'NOT EXISTS garde les techniciens pour lesquels aucune intervention n’existe. EXISTS ou la jointure donneraient ceux qui sont intervenus.',
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Ensemblistes',
          stepTitle: 'UNION, INTERSECT, EXCEPT',
          paragraphText:
            "Entre deux SELECT de **même forme** (même nombre de colonnes, types compatibles) :\n" +
            "• **UNION** : l’un ou l’autre ; **INTERSECT** : les deux ; **EXCEPT** : le premier sans le second (MINUS sous Oracle).\n" +
            "• ALL et ANY comparent à toutes les valeurs ou à au moins une.",
          exercise: trou(
            `${C6}_p4_q6`,
            "Pour obtenir les techniciens certifiés Cisco mais pas Linux, on combine les deux requêtes SELECT avec ___.",
            ['EXCEPT', 'UNION', 'INTERSECT', 'JOIN'],
            0,
            '« Mais pas » est une différence : EXCEPT garde les lignes du premier résultat absentes du second.',
          ),
        },
        relierStep(
          7,
          'les jointures et sous-requêtes',
          'Associe chaque écriture à son sens.',
          relier(
            `${C6}_p4_q7`,
            'Relie chaque écriture à son sens.',
            [
              ['JOIN … ON', 'associer deux tables'],
              ['LEFT JOIN', 'garder les lignes sans lien'],
              ['NOT EXISTS', 'aucune ligne correspondante'],
              ['EXCEPT', 'différence de deux résultats'],
            ],
            'JOIN associe, LEFT JOIN conserve les lignes sans correspondant, NOT EXISTS exprime « jamais », EXCEPT la différence.',
          ),
        ),
      ],
    }),
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C6}_p5`,
      order: 5,
      title: 'Agrégats, tri et regroupements',
      summary:
        'Utiliser COUNT, SUM, AVG, MIN et MAX, trier avec ORDER BY, regrouper avec GROUP BY, filtrer les groupes avec HAVING, et connaître l’ordre d’exécution d’un SELECT.',
      conceptExplanation:
        "Les fonctions d’agrégation résument une colonne : COUNT, SUM, AVG, MIN, MAX. `COUNT(*)` compte les lignes ; `COUNT(Priorite)` compte seulement les valeurs renseignées ; SUM, AVG, MIN et MAX ignorent aussi les NULL. On nomme le résultat avec AS :\n" +
        "`SELECT COUNT(*) AS NbEquip, SUM(PrixAchat) AS Total FROM EQUIPEMENT;`\n\n" +
        "ORDER BY trie le résultat : ASC (croissant, par défaut) ou DESC (décroissant) ; on peut trier sur plusieurs colonnes :\n" +
        "`SELECT NumInv, PrixAchat FROM EQUIPEMENT ORDER BY PrixAchat DESC;`\n\n" +
        "GROUP BY forme un groupe par valeur des colonnes citées et rend une ligne par groupe :\n" +
        "`SELECT TypeEq, COUNT(*) AS Nb FROM EQUIPEMENT GROUP BY TypeEq;`\n" +
        "Règle : toute colonne du SELECT qui n’est pas dans une fonction d’agrégation doit figurer dans GROUP BY. Écrire SELECT TypeEq, Marque, COUNT(*) … GROUP BY TypeEq est une erreur, car un groupe contient plusieurs marques.\n\n" +
        "WHERE filtre les lignes avant le regroupement ; HAVING filtre les groupes après, avec une condition sur un agrégat :\n" +
        "`SELECT IdSalle, COUNT(*) AS Nb FROM EQUIPEMENT WHERE TypeEq = 'PC' GROUP BY IdSalle HAVING COUNT(*) > 10;`\n" +
        "donne les salles qui contiennent plus de 10 PC. Une condition sur COUNT ne peut pas aller dans WHERE.\n\n" +
        "Le SGBD traite un SELECT dans cet ordre : FROM (et JOIN), WHERE, GROUP BY, HAVING, SELECT, ORDER BY.",
      keyRule:
        'COUNT(*) compte les lignes, COUNT(colonne) les valeurs renseignées ; ORDER BY … ASC ou DESC ; GROUP BY = une ligne par groupe, toute colonne non agrégée y figure ; WHERE filtre les lignes avant, HAVING filtre les groupes après.',
      workedExample: {
        title: 'Le coût du parc par bâtiment',
        statement:
          "Tables EQUIPEMENT(NumInv, PrixAchat, IdSalle) et SALLE(IdSalle, NomSalle, CodeBat). Donner, pour chaque bâtiment dont le parc dépasse 10 000 000 F CFA, le nombre d’équipements et le total des prix, du plus cher au moins cher.",
        methodSteps: [
          'Le bâtiment est dans SALLE : jointure `FROM EQUIPEMENT E JOIN SALLE S ON E.IdSalle = S.IdSalle`.',
          'Un résultat par bâtiment : `GROUP BY S.CodeBat`, avec `COUNT(*) AS Nb` et `SUM(E.PrixAchat) AS Total`.',
          'Filtre sur le total (un agrégat) : `HAVING SUM(E.PrixAchat) > 10000000`, puis `ORDER BY Total DESC`.',
        ],
        conclusion: '`SELECT S.CodeBat, COUNT(*) AS Nb, SUM(E.PrixAchat) AS Total FROM EQUIPEMENT E JOIN SALLE S ON E.IdSalle = S.IdSalle GROUP BY S.CodeBat HAVING SUM(E.PrixAchat) > 10000000 ORDER BY Total DESC;`',
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Agrégats',
          stepTitle: 'COUNT, SUM, AVG, MIN, MAX',
          paragraphText:
            "• `COUNT(*)` compte les **lignes**.\n" +
            "• `COUNT(colonne)` compte les valeurs **renseignées**.\n" +
            "• SUM, AVG, MIN, MAX ignorent les NULL.\n" +
            "`SELECT COUNT(*) AS NbEquip FROM EQUIPEMENT;`",
          exercise: qcm(
            `${C6}_p5_q1`,
            "La table TICKET compte 40 lignes, dont 6 où la colonne Priorite vaut NULL. Que renvoie SELECT COUNT(Priorite) FROM TICKET; ?",
            ['34', '40', '6', '46'],
            0,
            'COUNT(colonne) ignore les NULL : 40 − 6 = 34. COUNT(*) aurait donné 40.',
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'ORDER BY',
          stepTitle: 'Trier le résultat',
          paragraphText:
            "**ORDER BY** colonne **ASC** (croissant, par défaut) ou **DESC** (décroissant).\n" +
            "`SELECT NumInv, PrixAchat FROM EQUIPEMENT ORDER BY PrixAchat DESC;`\n" +
            "• Plusieurs colonnes : on trie sur la première, puis sur la suivante en cas d’égalité.",
          exercise: trou(
            `${C6}_p5_q2`,
            "Pour classer les équipements du plus cher au moins cher, on termine la requête par ORDER BY PrixAchat ___.",
            ['DESC', 'ASC', 'UP', 'GROUP'],
            0,
            'DESC trie par ordre décroissant ; ASC, la valeur par défaut, trie du moins cher au plus cher.',
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'GROUP BY',
          stepTitle: 'Regrouper les lignes',
          paragraphText:
            "**GROUP BY** forme un groupe par valeur et rend **une ligne par groupe** :\n" +
            "`SELECT TypeEq, COUNT(*) AS Nb FROM EQUIPEMENT GROUP BY TypeEq;`",
          visualSchema: FIG.groupBy,
          exercise: qcm(
            `${C6}_p5_q3`,
            "La table EQUIPEMENT contient 12 PC, 3 switchs et 2 serveurs (colonne TypeEq). Combien de lignes renvoie une requête qui affiche TypeEq et le nombre d’équipements avec GROUP BY TypeEq ?",
            ['3', '17', '1', '12'],
            0,
            'Un groupe par valeur de TypeEq (PC, Switch, Serveur) : 3 lignes, avec 12, 3 et 2.',
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Colonne non groupée',
          stepTitle: 'Toute colonne non agrégée est dans GROUP BY',
          paragraphText:
            "Dans un SELECT avec GROUP BY, chaque colonne est :\n" +
            "• soit dans une **fonction d’agrégation** ;\n" +
            "• soit **citée dans GROUP BY**.\n" +
            "Sinon le SGBD ne sait pas quelle valeur afficher pour le groupe.",
          exercise: vraiFaux(
            `${C6}_p5_q4`,
            "Vrai ou faux : une requête qui affiche TypeEq, Marque et le nombre d’équipements, avec seulement GROUP BY TypeEq, est correcte en SQL standard.",
            false,
            'Faux : un groupe TypeEq contient plusieurs marques ; Marque doit être ajoutée à GROUP BY ou placée dans une fonction d’agrégation.',
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'HAVING',
          stepTitle: 'Filtrer les groupes avec HAVING',
          paragraphText:
            "• **WHERE** filtre les **lignes** avant le regroupement.\n" +
            "• **HAVING** filtre les **groupes** après, avec une condition sur un agrégat.\n" +
            "`SELECT IdSalle, COUNT(*) AS Nb FROM EQUIPEMENT GROUP BY IdSalle HAVING COUNT(*) > 10;`",
          visualSchema: FIG.execution,
          exercise: qcm(
            `${C6}_p5_q5`,
            "Table EQUIPEMENT(NumInv, TypeEq, IdSalle). Quelle requête donne les salles qui contiennent plus de 10 équipements ?",
            [
              '`SELECT IdSalle, COUNT(NumInv) FROM EQUIPEMENT GROUP BY IdSalle HAVING COUNT(NumInv) > 10;`',
              '`SELECT IdSalle, COUNT(NumInv) FROM EQUIPEMENT WHERE COUNT(NumInv) > 10 GROUP BY IdSalle;`',
              '`SELECT IdSalle FROM EQUIPEMENT HAVING IdSalle > 10;`',
              '`SELECT IdSalle, COUNT(NumInv) FROM EQUIPEMENT ORDER BY IdSalle > 10;`',
            ],
            0,
            'La condition porte sur le nombre d’équipements d’un groupe : elle va dans HAVING, après GROUP BY. WHERE ne peut pas contenir d’agrégat.',
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Ordre',
          stepTitle: 'L’ordre d’exécution',
          paragraphText:
            "Le SGBD traite un SELECT dans cet ordre :\n" +
            "**FROM** → **WHERE** → **GROUP BY** → **HAVING** → **SELECT** → **ORDER BY**.\n" +
            "• C’est pourquoi WHERE ne voit pas encore les groupes.",
          exercise: trou(
            `${C6}_p5_q6`,
            "Dans l’ordre de traitement d’un SELECT, la clause WHERE est appliquée ___ la clause GROUP BY.",
            ['avant', 'après', 'en même temps que', 'à la place de'],
            0,
            'WHERE filtre les lignes avant que les groupes soient formés ; HAVING agit après GROUP BY.',
          ),
        },
        relierStep(
          7,
          'les agrégats et regroupements',
          'Associe chaque clause à son rôle.',
          relier(
            `${C6}_p5_q7`,
            'Relie chaque clause à son rôle.',
            [
              ['ORDER BY', 'trier le résultat'],
              ['GROUP BY', 'une ligne par groupe'],
              ['HAVING', 'filtrer les groupes'],
              ['WHERE', 'filtrer les lignes'],
            ],
            'WHERE avant le regroupement, GROUP BY forme les groupes, HAVING les filtre, ORDER BY trie à la fin.',
          ),
        ),
      ],
    }),
  ],
};
