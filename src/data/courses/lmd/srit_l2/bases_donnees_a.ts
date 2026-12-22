import type { CurriculumChapter } from '../../../../lib/curriculum/types';
import { makePoint, qcm, relier, relierStep, trou, vraiFaux } from '../entd_l2/_helpers';
import { chaines, ea, etoile, matrice, processus, pyramide, relation } from './_figures';

const C1 = 'lmd_srit_l2_bases_donnees_ch1';
const C2 = 'lmd_srit_l2_bases_donnees_ch2';

// Fil rouge du cours : ParcIT, la base de données du parc informatique d'un campus.
// Schémas dessinés par le code : contenu de la carte, jamais les données de la question.
const FIG = {
  // ---- Chapitre 1 ----
  donnee: chaines(
    'De la donnée à la décision',
    'Une donnée brute ne prend du sens que dans un contexte.',
    ['Donnée', 'Information', 'Décision'],
    [['10.1.1.11\n450 000', 'le PC001 a l’adresse\n10.1.1.11 et a coûté\n450 000 F CFA', 'remplacer les PC\nachetés avant 2022']],
    ['slate', 'blue', 'green'],
  ),
  fichier: relation(
    'Un extrait du fichier Excel du parc',
    'Trois copies du fichier circulent dans trois services.',
    ['N° inv', 'Type', 'Salle', 'Bâtiment', 'IP'],
    [
      ['SW001', 'Switch', 'TP 1', 'Pédagogie', '10.1.1.1'],
      ['PC001', 'PC', 'TP 1', 'Pedagogie', '10.1.1.11'],
      ['PC001', 'PC', 'TP 1', 'Pédagogie', '10.1.1.99'],
    ],
  ),
  limites: chaines(
    'Les limites d’une gestion par fichiers',
    'Chaque limite correspond à une fonction d’un SGBD.',
    ['Limite', 'Dans le fichier du parc'],
    [
      ['Redondance', 'le bâtiment est répété\nà chaque équipement'],
      ['Incohérence', 'deux adresses IP\npour PC001'],
      ['Dépendance\nprogrammes / données', 'ajouter une colonne\ncasse les macros'],
      ['Accès concurrents', 'une modification perdue\nà l’enregistrement'],
      ['Intégrité, sécurité', 'un prix négatif\nest accepté'],
    ],
    ['orange', 'slate'],
  ),
  si: etoile(
    'Le système d’information',
    'Cinq ressources qui collectent, stockent, traitent et diffusent l’information ; la base de données en est le cœur.',
    'Système\nd’information',
    [
      { label: 'Personnes', color: 'blue' },
      { label: 'Procédures', color: 'violet' },
      { label: 'Données\n(la BD)', color: 'green' },
      { label: 'Logiciels', color: 'orange' },
      { label: 'Matériels', color: 'slate' },
    ],
    'blue',
  ),
  chaine: processus('Qui parle à la base ?', 'Les utilisateurs ne touchent jamais les fichiers directement : tout passe par le SGBD.', {
    direction: 'vertical',
    steps: [
      { label: 'Utilisateurs : scolarité, techniciens, direction', kind: 'start', color: 'blue' },
      { label: 'Applications : web, mobile, supervision', kind: 'process', color: 'violet' },
      { label: 'SGBD (ex. PostgreSQL)', kind: 'process', color: 'orange' },
      { label: 'Base de données : fichiers sur disque', kind: 'end', color: 'green' },
    ],
  }),
  fonctions: etoile(
    'Les six fonctions d’un SGBD',
    'Définir, manipuler, contrôler, partager, protéger, reprendre.',
    'SGBD',
    [
      { label: 'Définir\n(LDD)', color: 'violet' },
      { label: 'Manipuler\n(LMD, SQL)', color: 'blue' },
      { label: 'Garantir\nl’intégrité', color: 'green' },
      { label: 'Gérer la\nconcurrence', color: 'orange' },
      { label: 'Sécuriser\n(droits)', color: 'slate' },
      { label: 'Reprendre\naprès panne', color: 'blue' },
    ],
    'orange',
  ),
  acid: chaines(
    'Les propriétés ACID d’une transaction',
    'Exemple : déplacer un switch = changer sa salle ET l’écrire dans l’historique.',
    ['Propriété', 'Signification', 'Dans l’exemple'],
    [
      ['Atomicité', 'tout ou rien', 'historique en échec :\nsalle inchangée'],
      ['Cohérence', 'la base reste valide', 'toujours une\nsalle existante'],
      ['Isolation', 'pas de gêne entre\ntransactions', 'aucun état\nintermédiaire visible'],
      ['Durabilité', 'validée = conservée', 'une coupure de\ncourant ne l’efface pas'],
    ],
    ['violet', 'blue', 'green'],
  ),
  niveaux: pyramide('L’architecture ANSI/SPARC à trois niveaux', 'Image du restaurant : le menu, les recettes, la cuisine.', {
    style: 'stack',
    layers: [
      { badge: '1', title: 'Externe (vues)', subtitle: 'ce que voit chaque groupe : le menu', color: 'blue' },
      { badge: '2', title: 'Conceptuel', subtitle: 'toutes les données et leurs liens : les recettes', color: 'violet' },
      { badge: '3', title: 'Interne (physique)', subtitle: 'fichiers sur disque, index : la cuisine', color: 'slate' },
    ],
  }),
  independance: chaines(
    'Les deux indépendances',
    'La réponse directe à la dépendance programmes / données.',
    ['Indépendance', 'On change…', 'Sans toucher…'],
    [
      ['Physique', 'le stockage : index,\nautre disque', 'le schéma conceptuel\nni les applications'],
      ['Logique', 'le schéma : un\nnouvel attribut', 'les vues et applications\nqui ne l’utilisent pas'],
    ],
    ['violet', 'orange', 'green'],
  ),
  acteurs: matrice('Les acteurs autour d’une base', 'En filière SRIT, on est souvent à la fois administrateur système et administrateur de bases.', {
    topLeft: { title: 'Concepteur (analyste)', items: ['Recueille les règles de gestion', 'Construit le modèle'], color: 'violet' },
    topRight: { title: 'Administrateur (DBA)', items: ['Installe le SGBD', 'Droits, sauvegardes, performances'], color: 'orange' },
    bottomLeft: { title: 'Développeur', items: ['Écrit les applications', 'Écrit les requêtes SQL'], color: 'blue' },
    bottomRight: { title: 'Utilisateur final', items: ['Utilise l’application', 'Technicien, scolarité, direction'], color: 'green' },
  }),
  familles: chaines(
    'Le panorama des SGBD',
    'Le modèle relationnel reste le socle de la plupart des systèmes d’information.',
    ['Famille', 'Principe', 'Exemples'],
    [
      ['Relationnels\n(SQL)', 'tables liées, SQL,\ntransactions ACID', 'PostgreSQL, MySQL,\nOracle, SQLite'],
      ['NoSQL', 'documents, clé-valeur,\ngraphes ; schéma souple', 'MongoDB, Redis,\nCassandra, Neo4j'],
      ['Cloud', 'SGBD fourni comme un\nservice par un hébergeur', 'PostgreSQL ou\nMySQL managés'],
    ],
    ['blue', 'violet', 'green'],
  ),

  // ---- Chapitre 2 ----
  regle: ea('Une règle de gestion devient un schéma', 'RG3 : un équipement est installé dans au plus une salle ; une salle peut contenir plusieurs équipements.', {
    hauteur: 150,
    entites: [
      { id: 'eq', nom: 'EQUIPEMENT', attrs: ['NumInv', 'TypeEq'], x: 80, y: 75 },
      { id: 'sa', nom: 'SALLE', attrs: ['IdSalle', 'NomSalle'], x: 360, y: 75 },
    ],
    assocs: [{ id: 'in', nom: 'INSTALLER', x: 220, y: 75, liens: [{ vers: 'eq', card: '0,1' }, { vers: 'sa', card: '0,n' }] }],
  }),
  dico: relation(
    'Un extrait de dictionnaire de données',
    'Toutes les données élémentaires, sans redondance ; les données calculées sont écartées.',
    ['Donnée', 'Signification', 'Type', 'Remarque'],
    [
      ['NumInv', 'numéro d’inventaire', 'texte (8)', 'identifiant'],
      ['AdresseIP', 'adresse IPv4', 'texte (15)', 'facultative'],
      ['PrixAchat', 'prix d’achat en F CFA', 'décimal', ''],
      ['DateAchat', 'date d’achat', 'date', ''],
      ['AgeEquipement', 'ancienneté en années', 'entier', 'calculée : à exclure'],
    ],
  ),
  demarche: processus('La démarche en six étapes', 'Chaque élément du schéma doit citer sa règle de gestion.', {
    direction: 'vertical',
    steps: [
      { label: '1. Recueillir les règles de gestion', kind: 'start', color: 'blue' },
      { label: '2. Dictionnaire des données élémentaires', kind: 'process', color: 'violet' },
      { label: '3. Entités et identifiants', kind: 'process', color: 'blue' },
      { label: '4. Associations et leurs attributs', kind: 'process', color: 'green' },
      { label: '5. Cardinalités justifiées par une RG', kind: 'process', color: 'orange' },
      { label: '6. Valider avec la liste de contrôle', kind: 'end', color: 'green' },
    ],
  }),
  entite: ea('Une entité et ses attributs', 'L’identifiant est souligné et placé en tête ; chaque attribut est atomique.', {
    hauteur: 140,
    entites: [{ id: 'eq', nom: 'EQUIPEMENT', attrs: ['NumInv', 'TypeEq', 'Marque', 'DateAchat', 'PrixAchat'], x: 220, y: 70 }],
    assocs: [],
  }),
  identifiant: chaines(
    'Le test de l’identifiant',
    'Deux occurrences différentes peuvent-elles avoir la même valeur ? Si oui, ce n’est pas un identifiant.',
    ['Candidat', 'Verdict'],
    [
      ['Nom du technicien', 'non : deux homonymes\nsont possibles'],
      ['Adresse IP', 'non : peut changer\nou manquer'],
      ['Matricule', 'oui : unique et stable'],
      ['NumInv', 'oui : donné à un seul\néquipement'],
    ],
    ['slate', 'green'],
  ),
  card: ea('Lire une cardinalité', 'Une salle est située dans 1 et 1 seul bâtiment ; un bâtiment contient 1 à n salles.', {
    hauteur: 150,
    entites: [
      { id: 'sa', nom: 'SALLE', attrs: ['IdSalle', 'NomSalle'], x: 75, y: 75 },
      { id: 'ba', nom: 'BATIMENT', attrs: ['CodeBat', 'NomBat'], x: 365, y: 75 },
    ],
    assocs: [{ id: 'si', nom: 'SITUER', x: 220, y: 75, liens: [{ vers: 'sa', card: '1,1' }, { vers: 'ba', card: '1,n' }] }],
  }),
  minmax: matrice('Le minimum et le maximum', 'Toujours faire la phrase complète depuis l’entité.', {
    topLeft: { title: 'Minimum 0', items: ['Participation facultative', 'ex. un PC en stock'], color: 'slate' },
    topRight: { title: 'Minimum 1', items: ['Participation obligatoire', 'ex. une salle a un bâtiment'], color: 'blue' },
    bottomLeft: { title: 'Maximum 1', items: ['Au plus une fois'], color: 'orange' },
    bottomRight: { title: 'Maximum n', items: ['Plusieurs fois'], color: 'green' },
  }),
  parcit: ea('Le modèle E/A de ParcIT', 'Pourquoi 0,1 côté EQUIPEMENT dans INSTALLER ? Certains équipements sont en stock.', {
    hauteur: 300,
    entites: [
      { id: 'ba', nom: 'BATIMENT', attrs: ['CodeBat', 'NomBat'], x: 62, y: 46 },
      { id: 'sa', nom: 'SALLE', attrs: ['IdSalle', 'NomSalle', 'Etage'], x: 62, y: 248 },
      { id: 'eq', nom: 'EQUIPEMENT', attrs: ['NumInv', 'TypeEq', 'Marque'], x: 372, y: 248 },
      { id: 'ti', nom: 'TICKET', attrs: ['IdTicket', 'DateOuv'], x: 372, y: 46 },
      { id: 'te', nom: 'TECHNICIEN', attrs: ['Matricule', 'Nom'], x: 205, y: 150 },
    ],
    assocs: [
      { id: 'si', nom: 'SITUER', x: 62, y: 148, liens: [{ vers: 'sa', card: '1,1' }, { vers: 'ba', card: '1,n' }] },
      { id: 'in', nom: 'INSTALLER', x: 215, y: 260, liens: [{ vers: 'eq', card: '0,1' }, { vers: 'sa', card: '0,n' }] },
      { id: 'co', nom: 'CONCERNER', x: 372, y: 148, liens: [{ vers: 'ti', card: '1,1' }, { vers: 'eq', card: '0,n' }] },
      { id: 'iv', nom: 'INTERVENIR', attrs: ['DateInterv', 'DureeMin'], x: 212, y: 46, liens: [{ vers: 'ti', card: '0,n' }, { vers: 'te', card: '0,n' }] },
    ],
  }),
  porteuse: ea('Une association porteuse d’attributs', 'La date et la durée décrivent le fait qu’un technicien intervienne sur un ticket.', {
    hauteur: 150,
    entites: [
      { id: 'te', nom: 'TECHNICIEN', attrs: ['Matricule', 'Nom'], x: 75, y: 75 },
      { id: 'ti', nom: 'TICKET', attrs: ['IdTicket', 'DateOuv'], x: 365, y: 75 },
    ],
    assocs: [{ id: 'iv', nom: 'INTERVENIR', attrs: ['DateInterv', 'DureeMin'], x: 220, y: 75, liens: [{ vers: 'te', card: '0,n' }, { vers: 'ti', card: '0,n' }] }],
  }),
  reflexive: ea('Une association réflexive', 'Un équipement est raccordé à au plus un switch ; un switch raccorde plusieurs équipements. On nomme les rôles.', {
    hauteur: 170,
    entites: [{ id: 'eq', nom: 'EQUIPEMENT', attrs: ['NumInv', 'TypeEq'], x: 120, y: 85 }],
    assocs: [
      {
        id: 'ra',
        nom: 'RACCORDER',
        attrs: ['NumPort'],
        x: 330,
        y: 85,
        liens: [
          { vers: 'eq', card: '0,1', role: 'raccordé', dx: 47, dy: -22 },
          { vers: 'eq', card: '0,n', role: 'switch', dx: 47, dy: 18 },
        ],
      },
    ],
  }),
  ternaire: ea('Une association ternaire', 'Un technicien est d’astreinte dans un bâtiment une semaine donnée : trois entités à la fois.', {
    hauteur: 230,
    entites: [
      { id: 'te', nom: 'TECHNICIEN', attrs: ['Matricule'], x: 80, y: 50 },
      { id: 'ba', nom: 'BATIMENT', attrs: ['CodeBat'], x: 360, y: 50 },
      { id: 'se', nom: 'SEMAINE', attrs: ['NumSemaine'], x: 220, y: 195 },
    ],
    assocs: [
      { id: 'as', nom: 'ASTREINTE', x: 220, y: 80, liens: [{ vers: 'te', card: '0,n' }, { vers: 'ba', card: '0,n' }, { vers: 'se', card: '1,n' }] },
    ],
  }),
  notations: chaines(
    'Merise ou UML : la même règle',
    'Merise écrit la cardinalité près de l’entité qu’elle décrit ; UML écrit la multiplicité de l’autre côté.',
    ['Règle', 'Merise', 'UML'],
    [
      ['salle dans 1 bâtiment ;\nbâtiment : 1 à n salles', 'SALLE 1,1\nBATIMENT 1,n', 'Salle 1..*\nBatiment 1'],
      ['équipement : 0 ou 1 salle\nsalle : 0 à n équipements', 'EQUIPEMENT 0,1\nSALLE 0,n', 'Equipement 0..*\nSalle 0..1'],
    ],
    ['slate', 'blue', 'violet'],
  ),
  controle: chaines(
    'La liste de contrôle',
    'Valider le schéma avant de passer aux tables.',
    ['Vérification', 'Si non…'],
    [
      ['chaque entité a\nun identifiant', 'en ajouter un\n(matricule, code)'],
      ['chaque attribut apparaît\nune seule fois', 'supprimer\nla redondance'],
      ['aucun attribut calculé\nni multivalué', 'le retirer ou\ncréer une entité'],
      ['chaque cardinalité\njustifiée par une RG', 'demander à\nl’utilisateur'],
    ],
    ['blue', 'orange'],
  ),
};

// ============================================================================
// CHAPITRE 1 — INTRODUCTION AUX BASES DE DONNÉES
// ============================================================================
export const BASES_DONNEES_CH1: CurriculumChapter = {
  id: C1,
  subjectId: 'lmd_bases_donnees',
  gradeLevel: 'lmd_srit_l2',
  order: 1,
  title: 'Chapitre 1 — Introduction aux bases de données',
  summary:
    'Distinguer donnée, information et système d’information, repérer les limites d’une gestion par fichiers, définir une base de données et un SGBD, expliquer les propriétés ACID, décrire l’architecture à trois niveaux et situer les grandes familles de SGBD.',
  contentVersion: 2,
  source: 'SRIT L2 — Modélisation des bases de données (2INF3300), chapitre 1',
  points: [
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C1}_p1`,
      order: 1,
      title: 'Donnée, information et limites des fichiers',
      summary:
        'Distinguer donnée, information et décision, définir le système d’information et repérer les cinq limites d’une gestion par fichiers.',
      conceptExplanation:
        "Une donnée est une valeur brute (« 10.1.1.11 », « 450000 ») ; elle devient une information quand on connaît son contexte (« le PC001 a l’adresse 10.1.1.11 et a coûté 450 000 F CFA »), et l’information sert à prendre une décision (« remplacer les PC achetés avant 2022 »).\n\n" +
        "Le système d’information (SI) est l’ensemble des ressources (personnes, procédures, données, logiciels, matériels) qui collectent, stockent, traitent et diffusent l’information d’une organisation. La base de données en est le cœur : elle conserve les données.\n\n" +
        "Fil rouge du cours : le service informatique d’un campus suit ses équipements dans un fichier Excel dont la scolarité et la comptabilité ont chacune une copie. Ce fichier montre les cinq limites d’une gestion par fichiers. La redondance : la même information est stockée plusieurs fois (le nom du bâtiment répété à chaque équipement). L’incohérence : deux copies se contredisent (« Pédagogie » et « Pedagogie », deux adresses IP pour le même PC). La dépendance programmes / données : changer la structure du fichier casse les programmes (ajouter une colonne casse les macros). Les accès concurrents : deux personnes enregistrent en même temps et une modification est perdue. L’absence de contrôle d’intégrité et de sécurité : un prix négatif est accepté, pas de droits fins.\n\n" +
        "Chaque limite correspond à une fonction d’un SGBD : stocker une information une seule fois, contrôler les valeurs, gérer les accès simultanés, partager les données sans copies. Avoir plusieurs copies n’est pas une sécurité : cela crée des incohérences ; la sécurité vient des sauvegardes et des contrôles du SGBD.",
      keyRule:
        'Les fichiers séparés entraînent redondance, incohérence, dépendance programmes / données, problèmes d’accès concurrents et absence de contrôle ; multiplier les copies n’est pas une sécurité.',
      workedExample: {
        title: 'Diagnostiquer un fichier de prêts de matériel',
        statement:
          "Une association étudiante note ses prêts d’ordinateurs portables dans un tableur partagé : chaque ligne contient le numéro du portable, le nom de l’étudiant, son téléphone et la date du prêt. Le téléphone d’un même étudiant est recopié à chacun de ses prêts ; deux lignes donnent deux téléphones différents pour lui ; deux bénévoles ont saisi un prêt en même temps et l’un des deux a disparu. Nommer les limites rencontrées.",
        methodSteps: [
          'Le téléphone recopié à chaque prêt : la même information est stockée plusieurs fois, c’est de la redondance.',
          'Deux téléphones différents pour le même étudiant : les copies se contredisent, c’est une incohérence (conséquence directe de la redondance).',
          'Le prêt disparu après deux saisies simultanées : c’est un problème d’accès concurrents.',
        ],
        conclusion:
          'Un SGBD stockerait le téléphone une seule fois (dans une table des étudiants) et gérerait les saisies simultanées sans perte.',
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Donnée et information',
          stepTitle: 'Distinguer donnée, information et décision',
          paragraphText:
            "• **Donnée** : une valeur brute, sans contexte (« 10.1.1.11 »).\n" +
            "• **Information** : une donnée interprétée dans son contexte (« le PC001 a l’adresse 10.1.1.11 »).\n" +
            "• **Décision** : ce que l’on fait grâce à l’information (« remplacer les PC achetés avant 2022 »).\n" +
            "Une donnée n’a de sens que rattachée à quelque chose : 10.1.1.11 est une adresse IP parce qu’on sait qu’elle appartient à un équipement.",
          visualSchema: FIG.donnee,
          exercise: qcm(
            `${C1}_p1_q1`,
            "Parmi ces propositions, laquelle est une information (et pas une simple donnée) ?",
            ['« 2019 »', '« Dell »', '« Le serveur SRV02 a été acheté en 2019 »', '« 192.168.0.4 »'],
            2,
            'Une information rattache les valeurs à leur contexte : on sait de quel serveur il s’agit et ce que signifie 2019. Les autres valeurs sont des données brutes.',
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Système d’information',
          stepTitle: 'Définir le système d’information',
          paragraphText:
            "Le **système d’information (SI)** est l’ensemble des ressources qui collectent, stockent, traitent et diffusent l’information d’une organisation :\n" +
            "• personnes, procédures, données, logiciels, matériels.\n" +
            "La **base de données** est le cœur du SI : c’est elle qui conserve les données.",
          visualSchema: FIG.si,
          exercise: trou(
            `${C1}_p1_q2`,
            "Dans un système d’information, la ressource qui conserve les données est la ___.",
            ['base de données', 'procédure', 'messagerie', 'imprimante'],
            0,
            'La base de données est le cœur du système d’information : elle conserve les données que les autres ressources utilisent.',
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'propriete',
          stepBadge: 'Limites',
          stepTheme: 'Redondance et incohérence',
          stepTitle: 'Repérer la redondance et l’incohérence',
          paragraphText:
            "Dans le fichier du parc, partagé en trois copies :\n" +
            "• **Redondance** : la même information est stockée plusieurs fois (le nom du bâtiment répété à chaque équipement).\n" +
            "• **Incohérence** : deux copies d’une information se contredisent (« Pédagogie » et « Pedagogie », deux adresses IP pour PC001 : laquelle est vraie ?).\n" +
            "La redondance mène presque toujours à l’incohérence : il suffit d’oublier de corriger une copie.",
          visualSchema: FIG.fichier,
          exercise: qcm(
            `${C1}_p1_q3`,
            "Dans le fichier d’inventaire d’un laboratoire, l’imprimante IMP07 apparaît sur deux lignes : l’une la place en salle B12, l’autre en salle B14. Quelle limite des fichiers cela illustre-t-il ?",
            ['L’incohérence', 'La dépendance programmes / données', 'L’indépendance physique', 'La durabilité'],
            0,
            'Deux enregistrements de la même imprimante se contredisent : c’est une incohérence, née d’une information stockée deux fois.',
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'propriete',
          stepBadge: 'Limites',
          stepTheme: 'Dépendance et concurrence',
          stepTitle: 'Comprendre la dépendance et les accès concurrents',
          paragraphText:
            "• **Dépendance programmes / données** : les programmes connaissent la structure exacte du fichier ; changer cette structure les casse (ajouter une colonne casse les macros).\n" +
            "• **Accès concurrents** : rien ne gère les modifications simultanées ; si deux personnes enregistrent en même temps, une modification est perdue.\n" +
            "• **Intégrité et sécurité** : aucun contrôle des valeurs (un prix négatif passe) ni de droits fins par utilisateur.",
          visualSchema: FIG.limites,
          exercise: vraiFaux(
            `${C1}_p1_q4`,
            "Vrai ou faux : quand l’ajout d’une colonne dans un fichier oblige à réécrire les programmes qui le lisent, on parle de dépendance programmes / données.",
            true,
            'Vrai : les programmes dépendent de la structure exacte du fichier ; la modifier les casse.',
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Redondance et sécurité',
          stepTitle: 'Ne pas croire que la redondance protège',
          paragraphText:
            "Avoir trois copies d’un fichier ne protège pas les données : cela crée des **incohérences**.\n" +
            "• La vraie sécurité vient des **sauvegardes** et des **contrôles** du SGBD (droits, intégrité).\n" +
            "• Un tableur stocke des données mais ne garantit ni l’intégrité, ni la concurrence, ni les droits fins : ce n’est pas une base de données.",
          exercise: qcm(
            `${C1}_p1_q5`,
            "Un service garde quatre copies du même fichier clients « pour plus de sécurité ». Quel est le principal risque de ce choix ?",
            [
              'Des copies qui se contredisent après des mises à jour partielles',
              'Une impossibilité totale de lire le fichier',
              'Une perte automatique de toutes les données',
              'Une interdiction d’ouvrir le fichier à plusieurs',
            ],
            0,
            'Multiplier les copies crée de la redondance, donc des incohérences dès qu’une copie n’est pas mise à jour. La sécurité vient des sauvegardes et des contrôles.',
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'exemple',
          stepBadge: 'Exemple',
          stepTheme: 'Diagnostic',
          stepTitle: 'Associer chaque problème à sa limite',
          paragraphText:
            "Méthode : pour chaque problème constaté, se demander ce qui est en cause.\n" +
            "• une valeur répétée → **redondance** ;\n" +
            "• deux valeurs qui se contredisent → **incohérence** ;\n" +
            "• une modification perdue → **accès concurrents** ;\n" +
            "• une valeur absurde acceptée → absence de **contrôle d’intégrité**.",
          exercise: qcm(
            `${C1}_p1_q6`,
            "Dans le fichier des abonnés d’un fournisseur d’accès, on a pu saisir un débit de −20 Mb/s sans aucun message d’erreur. Quelle limite est en cause ?",
            ['L’absence de contrôle d’intégrité', 'La redondance', 'Les accès concurrents', 'L’indépendance logique'],
            0,
            'Une valeur absurde acceptée montre qu’aucune règle ne contrôle le domaine des valeurs : c’est l’absence de contrôle d’intégrité.',
          ),
        },
        relierStep(
          7,
          'les limites des fichiers',
          'Associe chaque limite des fichiers à sa définition.',
          relier(
            `${C1}_p1_q7`,
            'Relie chaque limite à ce qu’elle désigne.',
            [
              ['Redondance', 'la même information stockée plusieurs fois'],
              ['Incohérence', 'deux copies qui se contredisent'],
              ['Accès concurrents', 'une modification simultanée perdue'],
              ['Dépendance programmes / données', 'changer la structure casse les programmes'],
            ],
            'Chacune de ces limites correspond à une fonction d’un SGBD : stockage unique, contrôle, gestion de la concurrence, indépendance des données.',
          ),
        ),
      ],
    }),
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C1}_p2`,
      order: 2,
      title: 'Base de données, SGBD et transactions ACID',
      summary: 'Définir une base de données et un SGBD, citer les six fonctions d’un SGBD et expliquer les propriétés ACID d’une transaction.',
      conceptExplanation:
        "Une base de données (BD) est un ensemble structuré de données persistantes, cohérentes et partagées, qui décrit une partie du monde réel et sert à plusieurs applications.\n\n" +
        "Un système de gestion de bases de données (SGBD) est le logiciel qui permet de définir, manipuler, contrôler et partager une base de données : PostgreSQL, MySQL, Oracle, SQL Server, SQLite. Les utilisateurs passent par des applications, qui passent par le SGBD, qui accède aux fichiers de la base. Attention : la base, ce sont les données ; le SGBD, c’est le logiciel. « MySQL » n’est pas une base, c’est un SGBD.\n\n" +
        "Le SGBD a six fonctions. Définir la structure (tables, types, contraintes) avec le langage de définition des données (LDD). Manipuler les données (insérer, modifier, supprimer, rechercher) avec le langage de manipulation des données (LMD), en SQL. Garantir l’intégrité (refuser un prix négatif, une salle inexistante, une adresse IP en double). Gérer la concurrence (plusieurs utilisateurs en même temps, sans modification perdue). Sécuriser (comptes, mots de passe, droits par utilisateur ou par rôle). Reprendre après panne (journal des transactions, sauvegardes, restauration).\n\n" +
        "Une transaction est une suite d’opérations qui forme un tout : déplacer un switch, c’est modifier sa salle ET enregistrer le mouvement dans l’historique. Elle respecte les propriétés ACID. Atomicité : tout ou rien (si l’historique échoue, la salle n’est pas changée). Cohérence : la base reste valide (le switch est toujours dans une salle qui existe). Isolation : les transactions simultanées ne se gênent pas (un autre technicien ne voit pas un état intermédiaire). Durabilité : une transaction validée survit à une panne.",
      keyRule:
        'Une BD est un ensemble structuré, cohérent et partagé de données ; un SGBD la définit, la manipule, la contrôle et la protège ; une transaction respecte ACID : atomicité, cohérence, isolation, durabilité.',
      workedExample: {
        title: 'Reconnaître les propriétés ACID dans un virement d’heures',
        statement:
          "Dans la base d’un centre de formation, transférer 3 heures de cours d’un module A vers un module B demande deux opérations : retirer 3 h au module A et ajouter 3 h au module B. Le serveur tombe en panne juste après la première opération. Que doit garantir le SGBD, et quelle propriété est en jeu ?",
        methodSteps: [
          'Les deux opérations forment une seule transaction : elles doivent réussir ensemble ou échouer ensemble.',
          'La panne survient au milieu : la transaction n’est pas validée, le SGBD annule le retrait des 3 h au module A.',
          'C’est l’atomicité (tout ou rien) ; elle préserve aussi la cohérence (le total des heures ne change pas).',
        ],
        conclusion: 'Grâce au journal des transactions, le SGBD remet la base dans l’état d’avant la transaction inachevée.',
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Base de données',
          stepTitle: 'Définir une base de données',
          paragraphText:
            "Une **base de données (BD)** est un ensemble **structuré** de données **persistantes**, **cohérentes** et **partagées**, qui décrit une partie du monde réel et sert à **plusieurs applications**.\n" +
            "• persistantes : elles restent après l’arrêt des programmes ;\n" +
            "• partagées : plusieurs services les utilisent sans copie.",
          visualSchema: FIG.chaine,
          exercise: qcm(
            `${C1}_p2_q1`,
            "Quelle caractéristique fait partie de la définition d’une base de données ?",
            [
              'Des données partagées par plusieurs applications',
              'Une copie différente des données pour chaque service',
              'Des données effacées à chaque arrêt du programme',
              'Un fichier modifiable par une seule personne à la fois',
            ],
            0,
            'Une BD est structurée, persistante, cohérente et partagée : plusieurs applications utilisent les mêmes données, sans copies.',
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'BD ou SGBD',
          stepTitle: 'Ne pas confondre la base et le SGBD',
          paragraphText:
            "• Le **SGBD** est le **logiciel** qui définit, manipule, contrôle et partage la base : PostgreSQL, MySQL, Oracle, SQL Server, SQLite.\n" +
            "• La **base de données**, ce sont les **données** elles-mêmes.\n" +
            "Dire « la base MySQL » est un abus de langage : MySQL est un SGBD.",
          exercise: vraiFaux(
            `${C1}_p2_q2`,
            "Vrai ou faux : PostgreSQL est une base de données.",
            false,
            'Faux : PostgreSQL est un SGBD, le logiciel qui gère des bases de données. La base, ce sont les données stockées.',
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'propriete',
          stepBadge: 'Fonctions',
          stepTheme: 'Définir et manipuler',
          stepTitle: 'Connaître les deux langages du SGBD',
          paragraphText:
            "• **Définir** : décrire la structure (tables, types, contraintes) avec le **langage de définition des données (LDD)**.\n" +
            "• **Manipuler** : insérer, modifier, supprimer, rechercher avec le **langage de manipulation des données (LMD)**, en SQL.",
          visualSchema: FIG.fonctions,
          exercise: trou(
            `${C1}_p2_q3`,
            "Créer une table et déclarer ses contraintes relève du langage de ___ des données.",
            ['définition', 'manipulation', 'sauvegarde', 'navigation'],
            0,
            'La structure (tables, types, contraintes) se décrit avec le LDD, le langage de définition des données.',
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'propriete',
          stepBadge: 'Fonctions',
          stepTheme: 'Contrôler et protéger',
          stepTitle: 'Reconnaître les autres fonctions du SGBD',
          paragraphText:
            "• **Intégrité** : refuser un prix négatif, une salle inexistante, une adresse IP en double.\n" +
            "• **Concurrence** : plusieurs utilisateurs en même temps, sans modification perdue.\n" +
            "• **Sécurité** : comptes, mots de passe, droits par utilisateur ou par rôle.\n" +
            "• **Reprise après panne** : journal des transactions, sauvegardes, restauration.",
          exercise: qcm(
            `${C1}_p2_q4`,
            "Un stagiaire peut consulter la liste des équipements mais n’a pas le droit de la modifier. Quelle fonction du SGBD est mise en œuvre ?",
            ['La sécurité', 'La reprise après panne', 'La définition des données', 'La gestion de la concurrence'],
            0,
            'Accorder des droits différents selon l’utilisateur ou son rôle, c’est la fonction de sécurité du SGBD.',
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'definition',
          stepBadge: 'ACID',
          stepTheme: 'Transaction',
          stepTitle: 'Définir une transaction et l’atomicité',
          paragraphText:
            "Une **transaction** est une suite d’opérations qui forme un tout. Déplacer un switch = modifier sa salle **et** écrire le mouvement dans l’historique.\n" +
            "• **Atomicité** : tout ou rien. Si l’écriture dans l’historique échoue, la salle n’est pas changée.\n" +
            "• **Cohérence** : la base reste valide (le switch est toujours dans une salle qui existe).",
          visualSchema: FIG.acid,
          exercise: qcm(
            `${C1}_p2_q5`,
            "Un abonnement est créé en deux opérations : enregistrer l’abonnement puis réserver une box pour lui. La réservation échoue et le SGBD annule aussi l’enregistrement de l’abonnement. Quelle propriété s’applique ?",
            ['L’atomicité', 'L’isolation', 'La durabilité', 'L’indépendance physique'],
            0,
            'Les deux opérations réussissent ensemble ou sont annulées ensemble : c’est l’atomicité (tout ou rien).',
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'propriete',
          stepBadge: 'ACID',
          stepTheme: 'Isolation et durabilité',
          stepTitle: 'Comprendre l’isolation et la durabilité',
          paragraphText:
            "• **Isolation** : des transactions simultanées ne se gênent pas ; un autre utilisateur ne voit jamais un état intermédiaire.\n" +
            "• **Durabilité** : une fois validée, une transaction survit à une panne ; une coupure de courant ne l’efface pas.",
          exercise: qcm(
            `${C1}_p2_q6`,
            "Juste après la validation d’une intervention, une coupure de courant éteint le serveur. Au redémarrage, l’intervention est bien enregistrée. Quelle propriété est garantie ?",
            ['La durabilité', 'L’atomicité', 'L’isolation', 'La redondance'],
            0,
            'Une transaction validée est conservée même après une panne : c’est la durabilité.',
          ),
        },
        relierStep(
          7,
          'les propriétés ACID',
          'Associe chaque propriété ACID à sa signification.',
          relier(
            `${C1}_p2_q7`,
            'Relie chaque propriété à ce qu’elle garantit.',
            [
              ['Atomicité', 'tout ou rien'],
              ['Cohérence', 'la base reste valide'],
              ['Isolation', 'pas d’état intermédiaire visible'],
              ['Durabilité', 'une transaction validée survit à une panne'],
            ],
            'ACID : atomicité, cohérence, isolation, durabilité.',
          ),
        ),
      ],
    }),
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C1}_p3`,
      order: 3,
      title: 'Architecture à trois niveaux, acteurs et familles de SGBD',
      summary:
        'Décrire l’architecture ANSI/SPARC (externe, conceptuel, interne), l’indépendance physique et logique, les acteurs autour d’une base et les grandes familles de SGBD.',
      conceptExplanation:
        "L’architecture ANSI/SPARC sépare trois niveaux. Le niveau externe (les vues) décrit ce que voit chaque groupe d’utilisateurs : la scolarité ne voit que les PC de ses salles. Le niveau conceptuel (ou logique) décrit toutes les données et leurs liens pour toute l’organisation : équipements, salles, techniciens, tickets. Le niveau interne (physique) décrit le stockage sur disque et les index. Image mentale : au restaurant, le client lit le menu (externe), le chef connaît les recettes (conceptuel), la cuisine range frigos et étagères (interne) ; changer d’étagère ne change ni la recette ni le menu.\n\n" +
        "Cette séparation donne deux indépendances. L’indépendance physique : on peut changer le stockage (ajouter un index, déplacer les fichiers sur un autre disque) sans modifier le schéma conceptuel ni les applications. L’indépendance logique : on peut ajouter une information au schéma (le numéro de série des équipements) sans modifier les vues et applications qui ne l’utilisent pas. C’est la réponse directe à la dépendance programmes / données des fichiers.\n\n" +
        "Quatre acteurs entourent une base : le concepteur (analyste), qui recueille les règles de gestion et construit le modèle ; l’administrateur (DBA), qui installe le SGBD et gère droits, sauvegardes et performances ; le développeur, qui écrit les applications et les requêtes SQL ; l’utilisateur final, qui utilise l’application.\n\n" +
        "Les SGBD actuels se rangent en trois familles. Les relationnels (SQL) : données en tables liées, langage SQL, transactions ACID (PostgreSQL, MySQL, MariaDB, Oracle, SQL Server, SQLite). Les NoSQL : documents, clé-valeur, colonnes ou graphes, avec un schéma souple (MongoDB, Redis, Cassandra, Neo4j). Les bases dans le cloud : un SGBD fourni comme un service, géré par l’hébergeur. Le modèle relationnel reste le socle de la plupart des systèmes d’information : c’est lui que ce cours étudie, de la conception à SQL.",
      keyRule:
        'Trois niveaux (externe, conceptuel, interne) → indépendance physique (changer le stockage) et logique (changer le schéma) ; le relationnel reste le socle des systèmes d’information.',
      workedExample: {
        title: 'Situer des changements dans l’architecture',
        statement:
          "Dans la base d’une bibliothèque universitaire, on fait trois changements : (1) on ajoute un index sur le titre des livres pour accélérer la recherche ; (2) on ajoute un attribut « langue » aux livres, que l’application de prêt n’utilise pas ; (3) on crée pour les étudiants une vue qui ne montre que les livres disponibles. Situer chaque changement.",
        methodSteps: [
          '(1) Un index est un choix de stockage : niveau interne ; les applications ne changent pas grâce à l’indépendance physique.',
          '(2) Un nouvel attribut modifie le schéma : niveau conceptuel ; l’application de prêt ne change pas grâce à l’indépendance logique.',
          '(3) Une vue pour un groupe d’utilisateurs : niveau externe.',
        ],
        conclusion: 'Chaque niveau peut évoluer sans obliger à réécrire les autres : c’est tout l’intérêt de l’architecture à trois niveaux.',
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Architecture',
          stepTheme: 'Trois niveaux',
          stepTitle: 'Connaître les trois niveaux ANSI/SPARC',
          paragraphText:
            "• **Externe (vues)** : ce que voit chaque groupe d’utilisateurs.\n" +
            "• **Conceptuel (logique)** : toutes les données et leurs liens, pour toute l’organisation.\n" +
            "• **Interne (physique)** : le stockage sur disque, les index.\n" +
            "Image du restaurant : le menu (externe), les recettes (conceptuel), la cuisine (interne).",
          visualSchema: FIG.niveaux,
          exercise: qcm(
            `${C1}_p3_q1`,
            "Le service comptable ne voit, dans la base du parc, que le prix et la date d’achat des équipements. À quel niveau de l’architecture cela correspond-il ?",
            ['Au niveau externe', 'Au niveau interne', 'Au niveau physique', 'Au niveau matériel'],
            0,
            'Ce que voit un groupe d’utilisateurs particulier est une vue : c’est le niveau externe.',
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'exemple',
          stepBadge: 'Exemple',
          stepTheme: 'Niveaux',
          stepTitle: 'Placer un élément au bon niveau',
          paragraphText:
            "Dans ParcIT :\n" +
            "• la scolarité ne voit que les PC de ses salles → **externe** ;\n" +
            "• équipements, salles, techniciens, tickets et leurs liens → **conceptuel** ;\n" +
            "• fichiers PostgreSQL, index sur l’adresse IP → **interne**.",
          exercise: trou(
            `${C1}_p3_q2`,
            "La répartition des fichiers de la base sur deux disques est décrite au niveau ___.",
            ['interne', 'externe', 'conceptuel', 'des vues'],
            0,
            'Le stockage sur disque et les index relèvent du niveau interne (physique).',
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'propriete',
          stepBadge: 'Indépendance',
          stepTheme: 'Physique',
          stepTitle: 'Comprendre l’indépendance physique',
          paragraphText:
            "**Indépendance physique** : on peut changer le stockage (ajouter un index, déplacer les fichiers sur un autre disque) **sans modifier** le schéma conceptuel ni les applications.",
          visualSchema: FIG.independance,
          exercise: qcm(
            `${C1}_p3_q3`,
            "L’administrateur déplace les fichiers de la base vers un disque SSD plus rapide ; aucune application n’a besoin d’être modifiée. Qu’est-ce que cela illustre ?",
            ['L’indépendance physique', 'L’indépendance logique', 'La redondance', 'L’atomicité'],
            0,
            'Changer le stockage sans toucher au schéma ni aux applications, c’est l’indépendance physique.',
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'propriete',
          stepBadge: 'Indépendance',
          stepTheme: 'Logique',
          stepTitle: 'Comprendre l’indépendance logique',
          paragraphText:
            "**Indépendance logique** : on peut ajouter une information au schéma conceptuel (le numéro de série des équipements) sans modifier les vues et les applications qui ne l’utilisent pas.\n" +
            "Ces deux indépendances répondent à la **dépendance programmes / données** des fichiers.",
          exercise: vraiFaux(
            `${C1}_p3_q4`,
            "Vrai ou faux : grâce à l’indépendance logique, ajouter un attribut « garantie » aux équipements n’oblige pas à modifier une application qui ne l’utilise pas.",
            true,
            'Vrai : l’indépendance logique permet de faire évoluer le schéma sans toucher aux vues et applications qui n’utilisent pas la nouvelle information.',
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'propriete',
          stepBadge: 'Acteurs',
          stepTheme: 'Rôles',
          stepTitle: 'Identifier les acteurs autour d’une base',
          paragraphText:
            "• **Concepteur (analyste)** : recueille les règles de gestion, construit le modèle.\n" +
            "• **Administrateur (DBA)** : installe le SGBD, gère droits, sauvegardes et performances.\n" +
            "• **Développeur** : écrit les applications et les requêtes SQL.\n" +
            "• **Utilisateur final** : utilise l’application.",
          visualSchema: FIG.acteurs,
          exercise: qcm(
            `${C1}_p3_q5`,
            "Qui programme les sauvegardes nocturnes de la base et accorde les droits d’accès aux comptes ?",
            ['L’administrateur de bases de données', 'Le concepteur', 'L’utilisateur final', 'Le développeur web'],
            0,
            'Les droits, les sauvegardes et les performances sont le travail de l’administrateur (DBA).',
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'propriete',
          stepBadge: 'Panorama',
          stepTheme: 'Familles de SGBD',
          stepTitle: 'Situer les familles de SGBD',
          paragraphText:
            "• **Relationnels (SQL)** : tables liées, SQL, transactions ACID (PostgreSQL, MySQL, Oracle, SQLite).\n" +
            "• **NoSQL** : documents, clé-valeur, colonnes ou graphes, schéma souple (MongoDB, Redis, Cassandra, Neo4j).\n" +
            "• **Cloud** : SGBD fourni comme un service, géré par l’hébergeur.",
          visualSchema: FIG.familles,
          exercise: qcm(
            `${C1}_p3_q6`,
            "Une équipe veut stocker des fiches dont la structure varie beaucoup d’une fiche à l’autre, sous forme de documents. Quelle famille de SGBD correspond à ce besoin ?",
            ['NoSQL', 'Relationnel', 'Tableur partagé', 'Système à fichiers'],
            0,
            'Les SGBD NoSQL orientés documents acceptent un schéma souple ; le relationnel impose des tables de structure fixe.',
          ),
        },
        relierStep(
          7,
          'l’architecture et les acteurs',
          'Associe chaque notion à ce qu’elle désigne.',
          relier(
            `${C1}_p3_q7`,
            'Relie chaque notion à sa description.',
            [
              ['Niveau externe', 'les vues de chaque groupe d’utilisateurs'],
              ['Niveau interne', 'le stockage sur disque et les index'],
              ['Indépendance physique', 'changer le stockage sans toucher au schéma'],
              ['Administrateur (DBA)', 'droits, sauvegardes, performances'],
            ],
            'Externe, conceptuel, interne : trois niveaux qui évoluent séparément grâce aux indépendances physique et logique.',
          ),
        ),
      ],
    }),
  ],
};

// ============================================================================
// CHAPITRE 2 — LE MODÈLE ENTITÉS / ASSOCIATIONS
// ============================================================================
export const BASES_DONNEES_CH2: CurriculumChapter = {
  id: C2,
  subjectId: 'lmd_bases_donnees',
  gradeLevel: 'lmd_srit_l2',
  order: 2,
  title: 'Chapitre 2 — Le modèle entités / associations',
  summary:
    'Établir un dictionnaire de données à partir de règles de gestion, identifier entités, attributs et identifiants, construire les associations et leurs cardinalités, reconnaître les associations porteuses, réflexives et ternaires, lire Merise et UML et valider un schéma.',
  contentVersion: 2,
  source: 'SRIT L2 — Modélisation des bases de données (2INF3300), chapitre 2',
  points: [
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C2}_p1`,
      order: 1,
      title: 'Règles de gestion et dictionnaire de données',
      summary:
        'Définir une règle de gestion, établir le dictionnaire des données élémentaires en écartant les données calculées, et suivre la démarche en six étapes.',
      conceptExplanation:
        "Le modèle entités / associations (E/A) est un langage pour se mettre d’accord avec les utilisateurs avant de construire la base. On part d’une description en français : les « objets » dont on veut garder la trace deviendront des entités, les verbes qui les relient des associations, et les quantités (« au plus une salle », « plusieurs techniciens ») des cardinalités.\n\n" +
        "Une règle de gestion est une phrase validée par l’utilisateur qui décrit une contrainte du métier. Exemple : « RG3 — Un équipement est installé dans au plus une salle ; une salle peut contenir plusieurs équipements. »\n\n" +
        "Le dictionnaire de données liste toutes les données élémentaires, sans redondance, avec pour chacune son nom, sa signification, son type et une remarque (identifiant, facultative…). On n’y garde ni les données calculables (l’âge d’un équipement se calcule à partir de sa date d’achat, un nombre d’abonnés ou un chiffre d’affaires se calcule par comptage ou somme) ni les synonymes.\n\n" +
        "La démarche suit six étapes : (1) recueillir les règles de gestion et les documents ; (2) établir le dictionnaire des données ; (3) regrouper les données en entités et choisir les identifiants ; (4) construire les associations et leurs attributs ; (5) placer les cardinalités, chacune justifiée par une règle de gestion ; (6) valider le schéma avec une liste de contrôle.",
      keyRule:
        'Le dictionnaire liste les données élémentaires une seule fois ; on écarte les données calculables et les synonymes ; chaque élément du schéma cite sa règle de gestion.',
      workedExample: {
        title: 'Trier les données d’un cahier des charges',
        statement:
          "Un club informatique veut gérer ses membres et ses ateliers. On relève : numéro de membre, nom du membre, date de naissance, âge du membre, code de l’atelier, intitulé de l’atelier, nombre de membres inscrits à l’atelier. Quelles données ne doivent pas figurer dans le dictionnaire ?",
        methodSteps: [
          'L’âge se calcule à partir de la date de naissance et de la date du jour : donnée calculée, à écarter.',
          'Le nombre de membres inscrits se calcule en comptant les inscriptions : donnée calculée, à écarter.',
          'Restent cinq données élémentaires : numéro de membre, nom, date de naissance, code de l’atelier, intitulé.',
        ],
        conclusion: 'Une donnée calculable n’est jamais stockée dans le modèle : elle serait redondante et risquerait de devenir fausse.',
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Règle de gestion',
          stepTitle: 'Définir une règle de gestion',
          paragraphText:
            "Une **règle de gestion** est une phrase **validée par l’utilisateur** qui décrit une contrainte du métier.\n" +
            "Exemple : « RG3 — Un équipement est installé dans au plus une salle ; une salle peut contenir plusieurs équipements. »\n" +
            "Dans la description du besoin : les objets → **entités** ; les verbes → **associations** ; les quantités → **cardinalités**.",
          visualSchema: FIG.regle,
          exercise: qcm(
            `${C2}_p1_q1`,
            "Dans la phrase « Chaque ticket concerne un seul équipement ; un équipement peut faire l’objet de plusieurs tickets », que deviendra le verbe « concerne » dans le modèle E/A ?",
            ['Une association', 'Une entité', 'Un identifiant', 'Une donnée calculée'],
            0,
            'Les objets (ticket, équipement) deviennent des entités et le verbe qui les relie devient une association.',
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'definition',
          stepBadge: 'Dictionnaire',
          stepTheme: 'Données élémentaires',
          stepTitle: 'Établir le dictionnaire de données',
          paragraphText:
            "Le **dictionnaire de données** liste toutes les données **élémentaires**, sans redondance.\n" +
            "Pour chacune : **nom**, **signification**, **type**, **remarque** (identifiant, facultative…).\n" +
            "Exemple : NumInv, numéro d’inventaire de l’équipement, texte (8), identifiant.",
          visualSchema: FIG.dico,
          exercise: trou(
            `${C2}_p1_q2`,
            "Le dictionnaire de données liste les données élémentaires avec leur nom, leur signification et leur ___.",
            ['type', 'propriétaire', 'couleur', 'emplacement'],
            0,
            'Chaque ligne du dictionnaire donne le nom, la signification, le type et une remarque éventuelle.',
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Données calculées',
          stepTitle: 'Écarter les données calculables',
          paragraphText:
            "On n’inscrit **jamais** une donnée **calculable** dans le dictionnaire :\n" +
            "• l’âge d’un équipement se calcule à partir de sa date d’achat ;\n" +
            "• un total, un nombre d’interventions, un chiffre d’affaires se calculent par somme ou comptage.\n" +
            "Stockée, une telle donnée serait redondante et finirait par être fausse.",
          exercise: qcm(
            `${C2}_p1_q3`,
            "Pour une base de gestion d’abonnés, quelle donnée ne doit pas figurer dans le dictionnaire de données ?",
            ['Le nombre d’abonnés de chaque offre', 'Le prix mensuel de l’offre', 'La date de début de l’abonnement', 'Le numéro de l’abonné'],
            0,
            'Le nombre d’abonnés d’une offre se calcule en comptant les abonnements : c’est une donnée calculée, à écarter.',
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'propriete',
          stepBadge: 'Dictionnaire',
          stepTheme: 'Sans redondance',
          stepTitle: 'Garder chaque donnée une seule fois',
          paragraphText:
            "Le dictionnaire ne contient ni **doublon** ni **synonyme** :\n" +
            "• « téléphone client » et « numéro de portable du client » désignent la même donnée → une seule ligne ;\n" +
            "• une donnée a un nom précis et une seule signification.",
          exercise: vraiFaux(
            `${C2}_p1_q4`,
            "Vrai ou faux : si « Tel » et « NumeroTelephone » désignent la même donnée, on les garde toutes les deux dans le dictionnaire pour plus de clarté.",
            false,
            'Faux : ce sont des synonymes ; le dictionnaire garde chaque donnée une seule fois, sous un seul nom.',
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Six étapes',
          stepTitle: 'Suivre la démarche en six étapes',
          paragraphText:
            "1. Recueillir les règles de gestion et les documents.\n" +
            "2. Établir le dictionnaire des données.\n" +
            "3. Regrouper en **entités** et choisir les **identifiants**.\n" +
            "4. Construire les **associations** et leurs attributs.\n" +
            "5. Placer les **cardinalités**, chacune justifiée par une règle.\n" +
            "6. **Valider** avec la liste de contrôle.",
          visualSchema: FIG.demarche,
          exercise: qcm(
            `${C2}_p1_q5`,
            "Dans la démarche de construction d’un modèle E/A, quelle étape vient juste après l’établissement du dictionnaire de données ?",
            [
              'Regrouper les données en entités et choisir les identifiants',
              'Placer les cardinalités',
              'Valider avec la liste de contrôle',
              'Écrire les requêtes SQL',
            ],
            0,
            'Après le dictionnaire (étape 2) viennent les entités et leurs identifiants (étape 3), puis les associations, les cardinalités et la validation.',
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'exemple',
          stepBadge: 'Exemple',
          stepTheme: 'Cas d’un fournisseur d’accès',
          stepTitle: 'Construire un dictionnaire à partir de règles',
          paragraphText:
            "Règles d’un petit fournisseur d’accès :\n" +
            "• un client (numéro, nom, téléphone) habite une zone de couverture (code, nom) ;\n" +
            "• un abonnement (numéro, date de début) concerne un client et une offre (code, libellé, débit, prix mensuel) ;\n" +
            "• on veut connaître le chiffre d’affaires mensuel.\n" +
            "Méthode : relever chaque donnée élémentaire, puis rayer ce qui se calcule.",
          exercise: qcm(
            `${C2}_p1_q6`,
            "Un fournisseur d’accès veut connaître le chiffre d’affaires mensuel, égal à la somme des prix mensuels des abonnements en cours. Que faire de cette donnée dans le dictionnaire ?",
            [
              'L’écarter, car elle se calcule à partir des prix des offres et des abonnements',
              'L’ajouter comme identifiant de l’offre',
              'L’ajouter comme attribut du client',
              'L’ajouter deux fois, dans l’offre et dans l’abonnement',
            ],
            0,
            'Le chiffre d’affaires se calcule par une somme : il ne figure pas dans le dictionnaire ; on le calculera par une requête.',
          ),
        },
        relierStep(
          7,
          'le vocabulaire de départ',
          'Associe chaque élément de la description au concept du modèle.',
          relier(
            `${C2}_p1_q7`,
            'Relie chaque élément à ce qu’il devient.',
            [
              ['Un objet dont on garde la trace', 'une entité'],
              ['Un verbe qui relie deux objets', 'une association'],
              ['« au plus une », « plusieurs »', 'une cardinalité'],
              ['Une donnée qui se calcule', 'écartée du dictionnaire'],
            ],
            'Objets → entités, verbes → associations, quantités → cardinalités ; les données calculables sont écartées.',
          ),
        ),
      ],
    }),
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C2}_p2`,
      order: 2,
      title: 'Entité, attribut et identifiant',
      summary: 'Définir entité, occurrence, attribut et identifiant, appliquer le test de l’identifiant et regrouper les données en entités.',
      conceptExplanation:
        "Une entité est un objet du monde réel, concret ou abstrait, dont on veut garder la trace : un équipement, une salle, un ticket. Une occurrence est un exemplaire précis de l’entité : le PC001.\n\n" +
        "Un attribut (ou propriété) est une donnée élémentaire qui décrit l’entité : TypeEq, Marque, DateAchat. Un attribut est atomique : il contient une seule valeur, jamais une liste (« IP1, IP2 »).\n\n" +
        "L’identifiant est l’attribut (ou le groupe d’attributs) dont la valeur distingue chaque occurrence. Il est souligné et placé en tête de l’entité. Test de l’identifiant : deux occurrences différentes peuvent-elles avoir la même valeur ? Si oui, ce n’est pas un identifiant. Le nom d’un technicien n’en est pas un (homonymes possibles) ; son matricule, si. L’adresse IP non plus : elle peut changer ou manquer (un équipement en stock n’en a pas).\n\n" +
        "Pour construire les entités, on regroupe les données du dictionnaire qui décrivent le même objet, et on choisit pour chacune un identifiant ; s’il n’en existe pas de naturel, on en crée un (code, matricule, numéro).",
      keyRule:
        'Entité = objet dont on garde la trace ; attribut = donnée élémentaire atomique ; identifiant = attribut souligné qui distingue chaque occurrence (ni nom, ni valeur qui peut changer ou manquer).',
      workedExample: {
        title: 'Choisir les identifiants d’une base de formations',
        statement:
          "Un centre de formation réseau enregistre : pour chaque formateur, son matricule, son nom et sa spécialité ; pour chaque session, son code, son intitulé et sa date de début. Proposer les entités et leurs identifiants.",
        methodSteps: [
          'Matricule, nom et spécialité décrivent le formateur : entité FORMATEUR.',
          'Code, intitulé et date de début décrivent la session : entité SESSION.',
          'Identifiants : le matricule (unique par formateur, contrairement au nom) et le code de session (deux sessions peuvent avoir le même intitulé).',
        ],
        conclusion: 'FORMATEUR (Matricule souligné, Nom, Specialite) et SESSION (CodeSession souligné, Intitule, DateDebut).',
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Entité et occurrence',
          stepTitle: 'Distinguer entité et occurrence',
          paragraphText:
            "• **Entité** : objet du monde réel, concret ou abstrait, dont on veut garder la trace (un équipement, une salle, un ticket).\n" +
            "• **Occurrence** : un exemplaire précis de l’entité (le PC001).",
          visualSchema: FIG.entite,
          exercise: qcm(
            `${C2}_p2_q1`,
            "Dans une base de gestion de cours, l’entité est COURS. Que représente « le cours de réseaux du mardi, code RX201 » ?",
            ['Une occurrence de l’entité COURS', 'Une association', 'Un identifiant', 'Une cardinalité'],
            0,
            'Un exemplaire précis d’une entité est une occurrence ; COURS est l’entité, RX201 en est une occurrence.',
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'propriete',
          stepBadge: 'Attribut',
          stepTheme: 'Atomicité',
          stepTitle: 'Écrire des attributs atomiques',
          paragraphText:
            "Un **attribut** est une donnée élémentaire qui décrit l’entité (TypeEq, Marque, DateAchat).\n" +
            "Il est **atomique** : une seule valeur, jamais une liste.\n" +
            "• « AdressesIP = 10.0.0.2, 10.0.0.3 » est interdit ;\n" +
            "• si un objet peut avoir plusieurs valeurs, on crée une entité à part.",
          exercise: vraiFaux(
            `${C2}_p2_q2`,
            "Vrai ou faux : un attribut « Telephones » contenant « 0700000001, 0500000002 » pour un même technicien est correct dans un modèle E/A.",
            false,
            'Faux : un attribut doit être atomique (une seule valeur). Plusieurs téléphones demandent une entité à part reliée au technicien.',
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'definition',
          stepBadge: 'Identifiant',
          stepTheme: 'Test',
          stepTitle: 'Appliquer le test de l’identifiant',
          paragraphText:
            "L’**identifiant** distingue chaque occurrence ; il est **souligné** et placé en tête.\n" +
            "**Test** : deux occurrences différentes peuvent-elles avoir la même valeur ? Si oui, ce n’est pas un identifiant.",
          visualSchema: FIG.identifiant,
          exercise: qcm(
            `${C2}_p2_q3`,
            "Pour l’entité ETUDIANT, quel attribut peut servir d’identifiant ?",
            ['Le numéro matricule', 'Le nom', 'La date de naissance', 'La ville d’origine'],
            0,
            'Deux étudiants peuvent avoir le même nom, la même date de naissance ou la même ville ; le matricule est unique par étudiant.',
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Faux identifiants',
          stepTitle: 'Écarter les faux identifiants',
          paragraphText:
            "Ne sont **pas** de bons identifiants :\n" +
            "• un **nom** (homonymes possibles) ;\n" +
            "• une valeur qui peut **changer** ou **manquer**, comme l’adresse IP (un équipement en stock n’en a pas).\n" +
            "Sans identifiant naturel, on en crée un : code, matricule, numéro.",
          exercise: qcm(
            `${C2}_p2_q4`,
            "Pourquoi l’adresse MAC d’une box ne serait-elle pas retenue comme identifiant si certaines box en stock n’ont pas encore été enregistrées avec leur adresse ?",
            [
              'Parce qu’un identifiant ne peut jamais être vide',
              'Parce qu’une adresse MAC est trop longue',
              'Parce qu’un identifiant doit être un nombre',
              'Parce qu’une adresse MAC change chaque jour',
            ],
            0,
            'Un identifiant doit exister pour chaque occurrence ; une valeur qui peut manquer ne peut pas identifier toutes les box.',
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Regrouper',
          stepTitle: 'Regrouper les données en entités',
          paragraphText:
            "Méthode :\n" +
            "• rassembler les données du dictionnaire qui décrivent **le même objet** ;\n" +
            "• donner un nom à l’entité (au singulier, en majuscules) ;\n" +
            "• choisir son identifiant, ou en créer un.",
          exercise: qcm(
            `${C2}_p2_q5`,
            "Les données « code de l’offre, libellé de l’offre, débit, prix mensuel » décrivent le même objet. Quelle entité forment-elles, et quel est son identifiant ?",
            [
              'OFFRE, identifiée par le code de l’offre',
              'OFFRE, identifiée par le prix mensuel',
              'CLIENT, identifié par le débit',
              'ABONNEMENT, identifié par le libellé',
            ],
            0,
            'Ces quatre données décrivent l’offre ; le code est unique, alors que deux offres peuvent avoir le même prix.',
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'exemple',
          stepBadge: 'Exemple',
          stepTheme: 'Identifiant créé',
          stepTitle: 'Créer un identifiant quand il n’y en a pas',
          paragraphText:
            "Une **zone de couverture** a un nom et une commune, mais deux zones peuvent porter le même nom.\n" +
            "On crée donc un **code de zone**, unique, qui devient l’identifiant :\n" +
            "ZONE (CodeZone souligné, NomZone, Commune).",
          exercise: trou(
            `${C2}_p2_q6`,
            "Quand aucun attribut naturel ne distingue les occurrences, on crée un ___ qui sert d’identifiant.",
            ['code unique', 'attribut calculé', 'synonyme', 'second nom'],
            0,
            'On ajoute un code, un numéro ou un matricule unique : il devient l’identifiant de l’entité.',
          ),
        },
        relierStep(
          7,
          'entité, attribut, identifiant',
          'Associe chaque concept à sa définition.',
          relier(
            `${C2}_p2_q7`,
            'Relie chaque concept à ce qu’il désigne.',
            [
              ['Entité', 'objet dont on veut garder la trace'],
              ['Occurrence', 'un exemplaire précis, comme le PC001'],
              ['Attribut', 'donnée élémentaire atomique'],
              ['Identifiant', 'valeur unique, soulignée, en tête'],
            ],
            'Une entité a des attributs atomiques, dont un identifiant souligné qui distingue chaque occurrence.',
          ),
        ),
      ],
    }),
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C2}_p3`,
      order: 3,
      title: 'Associations et cardinalités',
      summary: 'Construire une association, déterminer les cardinalités minimales et maximales, les lire par une phrase complète et éviter de les inverser.',
      conceptExplanation:
        "Une association est un lien entre entités, nommé par un verbe : une salle est SITUÉE dans un bâtiment, un équipement est INSTALLÉ dans une salle, un ticket CONCERNE un équipement.\n\n" +
        "Chaque patte d’une association porte une cardinalité min,max. Le minimum vaut 0 (participation facultative) ou 1 (obligatoire). Le maximum vaut 1 (au plus une fois) ou n (plusieurs fois). En Merise, on lit depuis l’entité vers l’association, et la cardinalité est écrite du côté de l’entité qu’elle décrit : SALLE 1,1 — SITUER — 1,n BATIMENT se lit « une salle est située dans au minimum 1 et au maximum 1 bâtiment » et « un bâtiment contient au minimum 1 et au maximum plusieurs salles ».\n\n" +
        "Chaque cardinalité doit être justifiée par une règle de gestion. Le minimum 0 traduit une participation facultative : il faut toujours se demander « peut-il exister sans… ? ». Un équipement peut être en stock, donc dans aucune salle : 0,1 côté EQUIPEMENT dans INSTALLER.\n\n" +
        "Piège classique : inverser les cardinalités. On fait toujours la phrase complète depuis l’entité (« une salle → combien de bâtiments ? ») et on écrit la réponse du côté de cette entité.",
      keyRule:
        'Cardinalité min,max : minimum 0 ou 1, maximum 1 ou n ; en Merise elle s’écrit côté entité décrite et se lit par une phrase complète depuis cette entité ; chacune est justifiée par une règle de gestion.',
      workedExample: {
        title: 'Placer les cardinalités d’une association',
        statement:
          "Règle : « Un abonnement concerne un seul client ; un client peut souscrire plusieurs abonnements, et un client est enregistré dès qu’il souscrit son premier abonnement. » Donner les cardinalités de l’association SOUSCRIRE entre CLIENT et ABONNEMENT.",
        methodSteps: [
          'Depuis ABONNEMENT : un abonnement concerne au minimum 1 et au maximum 1 client → 1,1 côté ABONNEMENT.',
          'Depuis CLIENT : un client a souscrit au minimum 1 abonnement (il est enregistré à sa première souscription) et au maximum plusieurs → 1,n côté CLIENT.',
          'Vérification par la phrase complète dans les deux sens, chacune appuyée sur la règle.',
        ],
        conclusion: 'CLIENT 1,n — SOUSCRIRE — 1,1 ABONNEMENT.',
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Association',
          stepTitle: 'Définir une association',
          paragraphText:
            "Une **association** est un lien entre entités, nommé par un **verbe** :\n" +
            "• une salle est SITUÉE dans un bâtiment ;\n" +
            "• un équipement est INSTALLÉ dans une salle ;\n" +
            "• un ticket CONCERNE un équipement.",
          visualSchema: FIG.parcit,
          exercise: qcm(
            `${C2}_p3_q1`,
            "Dans un modèle E/A, comment représente-t-on le fait qu’un technicien intervient sur un ticket ?",
            [
              'Par une association INTERVENIR reliant TECHNICIEN et TICKET',
              'Par un attribut Matricule dans l’entité TICKET',
              'Par une entité INTERVENIR sans lien',
              'Par un identifiant commun aux deux entités',
            ],
            0,
            'Un lien entre entités est une association, nommée par un verbe ; dans un modèle E/A, on ne met pas de clé étrangère dans une entité.',
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'propriete',
          stepBadge: 'Cardinalité',
          stepTheme: 'Minimum',
          stepTitle: 'Déterminer le minimum',
          paragraphText:
            "**Minimum** :\n" +
            "• **0** = participation **facultative** (un PC en stock n’est dans aucune salle) ;\n" +
            "• **1** = participation **obligatoire** (une salle est toujours dans un bâtiment).\n" +
            "Question à se poser : « peut-il exister sans… ? »",
          visualSchema: FIG.minmax,
          exercise: trou(
            `${C2}_p3_q2`,
            "Une offre peut exister au catalogue sans aucun abonné : côté OFFRE, la cardinalité minimale vaut ___.",
            ['0', '1', 'n', '2'],
            0,
            'L’offre peut exister sans abonnement : sa participation est facultative, le minimum vaut 0.',
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'propriete',
          stepBadge: 'Cardinalité',
          stepTheme: 'Maximum',
          stepTitle: 'Déterminer le maximum',
          paragraphText:
            "**Maximum** :\n" +
            "• **1** = au plus une fois ;\n" +
            "• **n** = plusieurs fois.\n" +
            "En Merise, on lit **depuis l’entité** vers l’association, et on écrit la cardinalité **du côté de cette entité**.",
          visualSchema: FIG.card,
          exercise: qcm(
            `${C2}_p3_q3`,
            "Règle : « une box est utilisée par au plus un abonnement ; une box en stock n’est liée à aucun abonnement ». Quelle cardinalité écrire côté BOX dans l’association EQUIPER ?",
            ['0,1', '1,1', '0,n', '1,n'],
            0,
            'Une box en stock n’a aucun abonnement (minimum 0) et une box sert au plus à un abonnement (maximum 1) : 0,1.',
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Lecture',
          stepTitle: 'Lire une cardinalité par une phrase complète',
          paragraphText:
            "SALLE **1,1** — SITUER — **1,n** BATIMENT se lit :\n" +
            "• « une salle est située dans au minimum 1 et au maximum 1 bâtiment » ;\n" +
            "• « un bâtiment contient au minimum 1 et au maximum plusieurs salles ».\n" +
            "On part toujours de l’entité dont on lit la cardinalité.",
          exercise: qcm(
            `${C2}_p3_q4`,
            "On lit TICKET 1,1 — CONCERNER — 0,n EQUIPEMENT. Que signifie le 0,n écrit côté EQUIPEMENT ?",
            [
              'Un équipement fait l’objet de zéro, un ou plusieurs tickets',
              'Un ticket concerne zéro ou plusieurs équipements',
              'Un équipement concerne exactement un ticket',
              'Un ticket peut exister sans équipement',
            ],
            0,
            'En Merise, la cardinalité décrit l’entité près de laquelle elle est écrite : un équipement a de 0 à n tickets.',
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Inversion',
          stepTitle: 'Ne pas inverser les cardinalités',
          paragraphText:
            "Erreur fréquente : écrire la réponse du mauvais côté.\n" +
            "• Se demander « une salle → combien de bâtiments ? » (réponse 1,1) ;\n" +
            "• écrire cette réponse **côté SALLE**, pas côté BATIMENT.\n" +
            "Toujours faire la phrase complète dans les deux sens.",
          exercise: vraiFaux(
            `${C2}_p3_q5`,
            "Vrai ou faux : en Merise, pour « un abonnement correspond à une seule offre », on écrit 1,1 du côté de l’entité ABONNEMENT.",
            true,
            'Vrai : la phrase part de l’abonnement (un abonnement → une seule offre), donc 1,1 s’écrit côté ABONNEMENT.',
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'exemple',
          stepBadge: 'Exemple',
          stepTheme: 'Justifier',
          stepTitle: 'Justifier chaque cardinalité par une règle',
          paragraphText:
            "Chaque cardinalité cite sa règle de gestion.\n" +
            "• RG : « un client habite une seule zone » → CLIENT **1,1** dans HABITER.\n" +
            "• RG : « une zone peut ne compter encore aucun client » → ZONE **0,n**.\n" +
            "Sans règle pour trancher, on interroge l’utilisateur.",
          exercise: qcm(
            `${C2}_p3_q6`,
            "Règle : « un cours est assuré par un seul enseignant ; un enseignant assure au moins un cours et peut en assurer plusieurs ». Quelles cardinalités pour l’association ASSURER ?",
            [
              'COURS 1,1 et ENSEIGNANT 1,n',
              'COURS 1,n et ENSEIGNANT 1,1',
              'COURS 0,1 et ENSEIGNANT 0,1',
              'COURS 1,n et ENSEIGNANT 1,n',
            ],
            0,
            'Un cours → un seul enseignant : 1,1 côté COURS ; un enseignant → au moins un, plusieurs possibles : 1,n côté ENSEIGNANT.',
          ),
        },
        relierStep(
          7,
          'les cardinalités',
          'Associe chaque cardinalité à sa lecture.',
          relier(
            `${C2}_p3_q7`,
            'Relie chaque cardinalité à ce qu’elle signifie.',
            [
              ['0,1', 'facultatif, au plus une fois'],
              ['1,1', 'obligatoire, exactement une fois'],
              ['0,n', 'facultatif, plusieurs fois possible'],
              ['1,n', 'au moins une fois, plusieurs possible'],
            ],
            'Le minimum (0 ou 1) dit si la participation est obligatoire ; le maximum (1 ou n) dit combien de fois au plus.',
          ),
        ),
      ],
    }),
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C2}_p4`,
      order: 4,
      title: 'Associations particulières, notations et validation',
      summary:
        'Reconnaître une association porteuse d’attributs, réflexive ou ternaire, lire la même règle en Merise et en UML, et valider un schéma avec la liste de contrôle.',
      conceptExplanation:
        "Une association peut porter des attributs. La date et la durée d’une intervention ne décrivent ni le technicien seul, ni le ticket seul, mais le fait qu’un technicien intervienne sur un ticket : elles sont portées par l’association INTERVENIR. Règle : un attribut est porté par une association quand il dépend de toutes les entités qu’elle relie. Erreur fréquente : mettre DateInterv dans TICKET, alors qu’un ticket peut avoir plusieurs interventions à des dates différentes.\n\n" +
        "Une association réflexive relie une entité à elle-même : un équipement est raccordé à au plus un switch, sur un port ; un switch raccorde plusieurs équipements. On précise les rôles sur chaque patte (raccordé, switch).\n\n" +
        "Une association ternaire relie trois entités à la fois : un technicien est d’astreinte dans un bâtiment une semaine donnée. Une association binaire TECHNICIEN–BATIMENT ne suffit pas, car elle ne dit pas quelle semaine.\n\n" +
        "Deux notations coexistent. En Merise, la cardinalité est écrite près de l’entité qu’elle décrit ; en UML, la multiplicité est écrite de l’autre côté. « Une salle est dans 1 bâtiment ; un bâtiment a 1 à n salles » s’écrit SALLE 1,1 — BATIMENT 1,n en Merise et Salle 1..* — 1 Batiment en UML : les positions sont inversées, il faut vérifier la convention de l’outil.\n\n" +
        "Enfin, on valide le schéma : chaque entité a un identifiant ; chaque attribut apparaît une seule fois ; aucun attribut calculé ni multivalué ; chaque cardinalité est justifiée par une règle de gestion. Et on ne pense pas « tables » trop tôt : pas de clé étrangère dans un modèle E/A, le lien passe par l’association.",
      keyRule:
        'Un attribut qui dépend de plusieurs entités est porté par l’association ; réflexive = une entité avec elle-même (rôles) ; ternaire = trois entités ; Merise écrit la cardinalité côté entité décrite, UML de l’autre côté.',
      workedExample: {
        title: 'Modéliser un remplacement de box',
        statement:
          "Règle : « une box défectueuse peut être remplacée par une autre box ; une box remplace au plus une box ». Quel type d’association utiliser, et quelles cardinalités ?",
        methodSteps: [
          'Les deux objets reliés sont des box : association réflexive REMPLACER sur l’entité BOX, avec deux rôles (remplaçante, remplacée).',
          'Rôle « remplaçante » : une box remplace au plus une box, et peut n’en remplacer aucune → 0,1.',
          'Rôle « remplacée » : une box défectueuse peut être remplacée, et une box en bon état ne l’est pas → 0,1 (une box n’est remplacée qu’une fois).',
        ],
        conclusion: 'BOX 0,1 (remplaçante) — REMPLACER — 0,1 (remplacée) BOX : une association réflexive dont chaque patte porte son rôle.',
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'propriete',
          stepBadge: 'Association',
          stepTheme: 'Porteuse',
          stepTitle: 'Reconnaître une association porteuse d’attributs',
          paragraphText:
            "Un attribut est porté par une **association** quand il dépend de **toutes** les entités qu’elle relie.\n" +
            "• La date et la durée d’une intervention décrivent le fait qu’**un technicien** intervienne sur **un ticket** → attributs de INTERVENIR.\n" +
            "• Les deux maximums valent n : association « plusieurs à plusieurs ».",
          visualSchema: FIG.porteuse,
          exercise: qcm(
            `${C2}_p4_q1`,
            "Un étudiant obtient une note dans chaque matière qu’il passe. Où placer l’attribut « note » dans le modèle E/A ?",
            [
              'Dans l’association entre ETUDIANT et MATIERE',
              'Dans l’entité ETUDIANT',
              'Dans l’entité MATIERE',
              'Dans les deux entités à la fois',
            ],
            0,
            'La note dépend à la fois de l’étudiant et de la matière : elle est portée par l’association qui les relie.',
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'propriete',
          stepBadge: 'Association',
          stepTheme: 'Réflexive',
          stepTitle: 'Reconnaître une association réflexive',
          paragraphText:
            "Une **association réflexive** relie une entité **à elle-même**.\n" +
            "• Un équipement est raccordé à au plus un switch, sur un port ; un switch raccorde plusieurs équipements.\n" +
            "• On précise le **rôle** sur chaque patte : « raccordé » et « switch ».",
          visualSchema: FIG.reflexive,
          exercise: qcm(
            `${C2}_p4_q2`,
            "Règle : « chaque employé a au plus un chef, qui est lui-même un employé ». Quel type d’association modélise cette règle ?",
            ['Une association réflexive sur EMPLOYE', 'Une association ternaire', 'Un attribut calculé', 'Une entité CHEF sans lien'],
            0,
            'Le chef est lui aussi un employé : l’association relie EMPLOYE à lui-même, avec les rôles « chef » et « subordonné ».',
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'propriete',
          stepBadge: 'Association',
          stepTheme: 'Ternaire',
          stepTitle: 'Reconnaître une association ternaire',
          paragraphText:
            "Une **association ternaire** relie **trois** entités à la fois.\n" +
            "• Un technicien est d’astreinte dans un bâtiment **une semaine donnée** : TECHNICIEN, BATIMENT, SEMAINE.\n" +
            "• Une association binaire TECHNICIEN–BATIMENT ne suffit pas : elle ne dit pas **quelle semaine**.",
          visualSchema: FIG.ternaire,
          exercise: qcm(
            `${C2}_p4_q3`,
            "On veut savoir quel enseignant fait cours dans quelle salle à quel créneau horaire. Combien d’entités l’association doit-elle relier ?",
            ['Trois', 'Deux', 'Une seule', 'Quatre'],
            0,
            'Le fait concerne à la fois l’enseignant, la salle et le créneau : il faut une association ternaire.',
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Merise et UML',
          stepTitle: 'Lire la même règle en Merise et en UML',
          paragraphText:
            "• **Merise** : la cardinalité est écrite **près de l’entité qu’elle décrit**.\n" +
            "• **UML** : la multiplicité est écrite **de l’autre côté**.\n" +
            "« Une salle est dans 1 bâtiment ; un bâtiment a 1 à n salles » : SALLE 1,1 — BATIMENT 1,n en Merise ; Salle 1..* — 1 Batiment en UML.",
          visualSchema: FIG.notations,
          exercise: qcm(
            `${C2}_p4_q4`,
            "En UML, on lit Abonnement 0..* — 1 Offre. Que signifie le « 1 » écrit côté Offre ?",
            [
              'Un abonnement correspond à exactement une offre',
              'Une offre a exactement un abonnement',
              'Une offre peut ne pas exister',
              'Un abonnement correspond à plusieurs offres',
            ],
            0,
            'En UML, la multiplicité écrite côté Offre dit combien d’offres pour un abonnement : exactement une.',
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Penser tables',
          stepTitle: 'Ne pas penser tables trop tôt',
          paragraphText:
            "Dans un modèle E/A :\n" +
            "• **pas de clé étrangère** : le lien passe par l’association, pas par un attribut NumSalle dans EQUIPEMENT ;\n" +
            "• **pas d’attribut calculé** : âge, total, nombre d’interventions ;\n" +
            "• **pas d’attribut au mauvais endroit** : DateInterv appartient à INTERVENIR, pas à TICKET.",
          exercise: vraiFaux(
            `${C2}_p4_q5`,
            "Vrai ou faux : dans un schéma entités / associations, on ajoute l’attribut IdSalle dans l’entité EQUIPEMENT pour indiquer sa salle.",
            false,
            'Faux : dans un modèle E/A, le lien passe par l’association INSTALLER ; la clé étrangère n’apparaît qu’au passage aux tables.',
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Validation',
          stepTitle: 'Valider le schéma avec la liste de contrôle',
          paragraphText:
            "Avant de passer aux tables, vérifier :\n" +
            "• chaque entité a un **identifiant** ;\n" +
            "• chaque attribut apparaît **une seule fois** ;\n" +
            "• **aucun** attribut calculé ni multivalué ;\n" +
            "• chaque cardinalité est **justifiée** par une règle de gestion.",
          visualSchema: FIG.controle,
          exercise: trou(
            `${C2}_p4_q6`,
            "Si une entité n’a pas d’identifiant, la liste de contrôle demande d’en ___ un, comme un code ou un matricule.",
            ['ajouter', 'calculer', 'supprimer', 'dupliquer'],
            0,
            'Chaque entité doit avoir un identifiant ; s’il manque, on en ajoute un (code, matricule, numéro).',
          ),
        },
        relierStep(
          7,
          'les associations particulières',
          'Associe chaque situation au bon type d’association.',
          relier(
            `${C2}_p4_q7`,
            'Relie chaque situation à sa modélisation.',
            [
              ['Un employé a pour chef un employé', 'association réflexive'],
              ['Qui, où, quelle semaine', 'association ternaire'],
              ['Date et durée d’une intervention', 'attributs de l’association'],
              ['Cardinalité écrite de l’autre côté', 'notation UML'],
            ],
            'Réflexive (une entité avec elle-même), ternaire (trois entités), porteuse (attributs de l’association) ; UML inverse les positions de Merise.',
          ),
        ),
      ],
    }),
  ],
};
