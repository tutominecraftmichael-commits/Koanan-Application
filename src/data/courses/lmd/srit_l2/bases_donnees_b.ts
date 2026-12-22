import type { CurriculumChapter } from '../../../../lib/curriculum/types';
import { makePoint, qcm, relier, relierStep, trou, vraiFaux } from '../entd_l2/_helpers';
import { chaines, processus, pyramide, relation, tables } from './_figures';

const C3 = 'lmd_srit_l2_bases_donnees_ch3';
const C4 = 'lmd_srit_l2_bases_donnees_ch4';

// Fil rouge : ParcIT passe du modèle E/A (chapitre 2) aux tables, puis on vérifie que les tables sont bien construites.
// Schémas dessinés par le code : contenu de la carte, jamais les données de la question.
const FIG = {
  // ---- Chapitre 3 ----
  extension: relation(
    'La relation EQUIPEMENT en extension',
    'Quatre n-uplets, degré 6 ; NULL veut dire « inconnu ou sans objet ».',
    ['NumInv', 'TypeEq', 'Marque', 'AdresseIP', 'PrixAchat', 'IdSalle'],
    [
      ['PC001', 'PC', 'Dell', '10.1.1.11', '450000', '2'],
      ['SRV01', 'Serveur', 'Dell', '10.1.4.2', '4500000', '4'],
      ['IMP01', 'Imprimante', 'HP', 'NULL', '350000', '3'],
      ['PC004', 'PC', 'Lenovo', 'NULL', '380000', 'NULL'],
    ],
  ),
  vocab: chaines(
    'Le vocabulaire du modèle relationnel',
    'Le terme formel, et ce qu’on dit couramment.',
    ['Terme formel', 'Terme courant'],
    [
      ['Relation', 'table'],
      ['Attribut', 'colonne'],
      ['N-uplet', 'ligne, enregistrement'],
      ['Domaine', 'type + règles'],
      ['Degré', 'nombre de colonnes'],
      ['Cardinalité', 'nombre de lignes'],
    ],
    ['violet', 'slate'],
  ),
  domaine: chaines(
    'Le domaine d’un attribut',
    'Le domaine fixe les valeurs permises : un type et des règles.',
    ['Attribut', 'Domaine'],
    [
      ['PrixAchat', 'décimal, au moins 0'],
      ['Etage', 'entier de 0 à 5'],
      ['TypeEq', 'PC, Switch, Serveur\nou Imprimante'],
      ['DateAchat', 'une date passée'],
    ],
    ['blue', 'green'],
  ),
  intension: chaines(
    'Intension et extension',
    'Le schéma décrit la structure ; l’extension, ce sont les lignes du moment.',
    ['Intension (schéma)', 'Extension (lignes)'],
    [
      ['EQUIPEMENT(NumInv,\nTypeEq, Marque, …)', 'PC001, PC, Dell…\nSRV01, Serveur…'],
      ['stable : change\nrarement', 'change à chaque\najout ou suppression'],
    ],
    ['violet', 'green'],
  ),
  cles: chaines(
    'Les clés d’une relation',
    'Une seule clé primaire par table ; les autres clés candidates sont UNIQUE.',
    ['Clé', 'Définition', 'Dans ParcIT'],
    [
      ['Clé candidate', 'ensemble minimal qui\nidentifie chaque ligne', 'NumInv'],
      ['Clé primaire', 'la candidate choisie ;\nsoulignée, jamais NULL', 'NumInv'],
      ['Clé étrangère', 'référence la clé primaire\nd’une autre relation (#)', '#IdSalle dans\nEQUIPEMENT'],
    ],
    ['violet', 'slate', 'blue'],
  ),
  fk: tables('Une clé étrangère relie deux relations', 'IdSalle, dans EQUIPEMENT, référence la clé primaire de SALLE.', {
    hauteur: 130,
    relations: [
      { id: 'sa', nom: 'SALLE', attrs: ['IdSalle', 'NomSalle', 'Etage'], x: 90, y: 62, color: 'blue' },
      { id: 'eq', nom: 'EQUIPEMENT', attrs: ['NumInv', 'TypeEq', 'AdresseIP', '#IdSalle'], x: 340, y: 65 },
    ],
    liens: [{ de: 'eq', attr: '#IdSalle', vers: 'sa' }],
  }),
  integrite: chaines(
    'Les trois contraintes d’intégrité',
    'Le SGBD refuse toute ligne qui viole l’une d’elles.',
    ['Contrainte', 'Règle', 'Violation'],
    [
      ['De domaine', 'chaque valeur est\ndans le domaine', 'PrixAchat = −500'],
      ['D’entité', 'clé primaire unique\net jamais NULL', 'deux équipements\nPC001'],
      ['Référentielle', 'clé étrangère NULL ou\nexistante ailleurs', 'IdSalle = 9, salle 9\ninexistante'],
    ],
    ['orange', 'blue', 'red'],
  ),
  nul: chaines(
    'NULL n’est ni 0 ni vide',
    'PC004 a IdSalle à NULL : il est en stock, dans aucune salle.',
    ['Valeur', 'Ce qu’elle signifie'],
    [
      ['NULL', 'inconnu ou sans objet'],
      ['0', 'un nombre connu : zéro'],
      ['chaîne vide', 'un texte connu, vide'],
    ],
    ['slate', 'blue'],
  ),
  passage: chaines(
    'Les règles de passage du modèle E/A aux tables',
    'La clé étrangère va toujours du côté de cardinalité maximale 1.',
    ['Règle', 'Situation E/A', 'Résultat'],
    [
      ['R1', 'une entité', 'une relation ;\nidentifiant = clé primaire'],
      ['R2', 'association 1-n\nsans attribut', 'clé étrangère dans\nla relation côté max 1'],
      ['R3', 'association n-n\n(ou porteuse)', 'nouvelle relation ;\nclé = les deux clés'],
      ['R4', 'association 1-1', 'clé étrangère côté\n(1,1), déclarée UNIQUE'],
    ],
    ['violet', 'blue', 'green'],
  ),
  r2: tables('R2 : SITUER devient une clé étrangère', 'SALLE 1,1 — SITUER — 1,n BATIMENT : la clé CodeBat migre dans SALLE.', {
    hauteur: 130,
    relations: [
      { id: 'ba', nom: 'BATIMENT', attrs: ['CodeBat', 'NomBat'], x: 90, y: 55, color: 'blue' },
      { id: 'sa', nom: 'SALLE', attrs: ['IdSalle', 'NomSalle', 'Etage', '#CodeBat'], x: 340, y: 65 },
    ],
    liens: [{ de: 'sa', attr: '#CodeBat', vers: 'ba' }],
  }),
  r3: tables('R3 : INTERVENIR devient une relation', 'Clé = les deux clés étrangères ; les attributs portés suivent.', {
    hauteur: 130,
    relations: [
      { id: 'ti', nom: 'TICKET', attrs: ['IdTicket', 'DateOuv'], x: 60, y: 55, color: 'blue' },
      { id: 'iv', nom: 'INTERVENIR', attrs: ['#IdTicket', '#Matricule', 'DateInterv', 'DureeMin'], pk: 2, x: 220, y: 65, color: 'green' },
      { id: 'te', nom: 'TECHNICIEN', attrs: ['Matricule', 'Nom'], x: 378, y: 55, color: 'blue' },
    ],
    liens: [
      { de: 'iv', attr: '#IdTicket', vers: 'ti' },
      { de: 'iv', attr: '#Matricule', vers: 'te' },
    ],
  }),
  r4: tables('R4 : une association 1-1', 'Un technicien a au plus un badge ; un badge est à un seul technicien. Matricule, clé étrangère dans BADGE, est déclarée UNIQUE.', {
    hauteur: 120,
    relations: [
      { id: 'te', nom: 'TECHNICIEN', attrs: ['Matricule', 'Nom'], x: 90, y: 55, color: 'blue' },
      { id: 'bd', nom: 'BADGE', attrs: ['NumBadge', 'DateEmission', '#Matricule'], x: 340, y: 60 },
    ],
    liens: [{ de: 'bd', attr: '#Matricule', vers: 'te' }],
  }),
  parcit: tables('Le schéma relationnel de ParcIT', '5 entités → 5 relations (R1) ; 3 associations 1-n → 3 clés étrangères (R2) ; INTERVENIR → 1 relation (R3).', {
    hauteur: 320,
    relations: [
      { id: 'ba', nom: 'BATIMENT', attrs: ['CodeBat', 'NomBat'], x: 62, y: 45, color: 'blue' },
      { id: 'sa', nom: 'SALLE', attrs: ['IdSalle', 'NomSalle', 'Etage', '#CodeBat'], x: 62, y: 175, color: 'blue' },
      { id: 'eq', nom: 'EQUIPEMENT', attrs: ['NumInv', 'TypeEq', 'Marque', 'AdresseIP', 'PrixAchat', '#IdSalle'], x: 215, y: 255 },
      { id: 'iv', nom: 'INTERVENIR', attrs: ['#IdTicket', '#Matricule', 'DateInterv', 'DureeMin'], pk: 2, x: 215, y: 65, color: 'green' },
      { id: 'te', nom: 'TECHNICIEN', attrs: ['Matricule', 'Nom', 'Specialite'], x: 375, y: 50, color: 'blue' },
      { id: 'ti', nom: 'TICKET', attrs: ['IdTicket', 'DateOuv', 'Priorite', '#NumInv'], x: 375, y: 245, color: 'blue' },
    ],
    liens: [
      { de: 'sa', attr: '#CodeBat', vers: 'ba' },
      { de: 'eq', attr: '#IdSalle', vers: 'sa' },
      { de: 'ti', attr: '#NumInv', vers: 'eq' },
      { de: 'iv', attr: '#IdTicket', vers: 'ti' },
      { de: 'iv', attr: '#Matricule', vers: 'te' },
    ],
  }),
  reflexive: tables('Une réflexive : la clé étrangère pointe vers sa propre table', 'NumInvSwitch référence EQUIPEMENT.NumInv ; on la nomme selon le rôle.', {
    hauteur: 120,
    relations: [{ id: 'eq', nom: 'EQUIPEMENT', attrs: ['NumInv', 'TypeEq', '#NumInvSwitch', 'NumPort'], x: 250, y: 60 }],
    liens: [{ de: 'eq', attr: '#NumInvSwitch', vers: 'eq' }],
  }),
  ternaire: tables('Une ternaire : trois clés étrangères', 'ASTREINTE a pour clé les trois clés étrangères réunies.', {
    hauteur: 210,
    relations: [
      { id: 'te', nom: 'TECHNICIEN', attrs: ['Matricule', 'Nom'], x: 62, y: 50, color: 'blue' },
      { id: 'as', nom: 'ASTREINTE', attrs: ['#Matricule', '#CodeBat', '#NumSemaine'], pk: 3, x: 220, y: 60, color: 'green' },
      { id: 'ba', nom: 'BATIMENT', attrs: ['CodeBat', 'NomBat'], x: 378, y: 50, color: 'blue' },
      { id: 'se', nom: 'SEMAINE', attrs: ['NumSemaine', 'DateDebut'], x: 228, y: 168, color: 'blue' },
    ],
    liens: [
      { de: 'as', attr: '#Matricule', vers: 'te' },
      { de: 'as', attr: '#CodeBat', vers: 'ba' },
      { de: 'as', attr: '#NumSemaine', vers: 'se' },
    ],
  }),
  passages: relation(
    'Deux passages du même technicien sur le même ticket',
    'Même couple (IdTicket, Matricule) : si plusieurs passages sont permis, la date entre dans la clé.',
    ['IdTicket', 'Matricule', 'DateInterv', 'DureeMin'],
    [
      ['T12', 'M07', '10 sept.', '45'],
      ['T12', 'M07', '11 sept.', '30'],
    ],
  ),
  synthese: processus('Du modèle E/A au schéma relationnel', 'Nombre de relations = entités + associations n-n (et ternaires).', {
    direction: 'vertical',
    steps: [
      { label: 'R1 : chaque entité → une relation', kind: 'start', color: 'blue' },
      { label: 'R2 : chaque 1-n → une clé étrangère côté max 1', kind: 'process', color: 'violet' },
      { label: 'R3 : chaque n-n ou ternaire → une relation', kind: 'process', color: 'green' },
      { label: 'R4 : chaque 1-1 → une clé étrangère UNIQUE', kind: 'process', color: 'orange' },
      { label: 'Vérifier : clés, NULL, annotations', kind: 'end', color: 'green' },
    ],
  }),
  vigilance: chaines(
    'Les erreurs à éviter',
    'Chaque clé étrangère est annotée avec l’association dont elle provient.',
    ['Erreur', 'Correction'],
    [
      ['#NumInv dans SALLE', 'la clé va côté max 1 :\n#IdSalle dans EQUIPEMENT'],
      ['clé composite\nincomplète', 'toutes les clés étrangères\n(+ la date si besoin)'],
      ['NULL dans une\nclé primaire', 'interdit : prendre un\nattribut obligatoire'],
      ['attributs portés\noubliés', 'dans la relation issue\nde l’association'],
    ],
    ['orange', 'green'],
  ),

  // ---- Chapitre 4 ----
  df: chaines(
    'Lire une dépendance fonctionnelle',
    'A → B : à une valeur de A correspond au plus une valeur de B.',
    ['Écriture', 'Est-ce une DF ?'],
    [
      ['Matricule → Nom', 'oui : un matricule,\nun seul nom'],
      ['Nom → Matricule', 'non : deux homonymes\nsont possibles'],
      ['IdSalle → CodeBat', 'oui : une salle est\ndans un seul bâtiment'],
      ['CodeBat → IdSalle', 'non : un bâtiment a\nplusieurs salles'],
    ],
    ['slate', 'blue'],
  ),
  elementaire: chaines(
    'DF élémentaire ou non',
    'Élémentaire : aucune partie du membre gauche ne suffit.',
    ['DF', 'Élémentaire ?'],
    [
      ['IdTicket, Matricule,\nDateInterv → DureeMin', 'oui : aucune partie\nne détermine la durée'],
      ['NumInv, TypeEq → Marque', 'non : NumInv seul\nsuffit'],
      ['NumPilote, Jour\n→ NbHeuresVol', 'oui : un pilote vole\nplusieurs jours'],
    ],
    ['slate', 'green'],
  ),
  directe: processus('Une DF déduite par transitivité', 'NumInv → CodeBat se déduit des deux autres : elle n’est pas directe.', {
    direction: 'horizontal',
    steps: [
      { label: 'NumInv', kind: 'start', color: 'blue' },
      { label: 'IdSalle', kind: 'process', color: 'violet' },
      { label: 'CodeBat', kind: 'end', color: 'green' },
    ],
  }),
  armstrong: chaines(
    'Les axiomes d’Armstrong',
    'Trois axiomes, et trois règles qui s’en déduisent.',
    ['Propriété', 'Énoncé'],
    [
      ['Réflexivité', 'si Y ⊆ X, alors X → Y'],
      ['Augmentation', 'X → Y donne XZ → YZ'],
      ['Transitivité', 'X → Y et Y → Z\ndonnent X → Z'],
      ['Union', 'X → Y et X → Z\ndonnent X → YZ'],
      ['Décomposition', 'X → YZ donne\nX → Y et X → Z'],
      ['Pseudo-transitivité', 'X → Y et YW → Z\ndonnent XW → Z'],
    ],
    ['violet', 'slate'],
  ),
  couverture: processus('De F à la couverture minimale', 'On garde l’essentiel : un seul attribut à droite, un membre gauche irréductible, aucune DF en trop.', {
    direction: 'vertical',
    steps: [
      { label: 'F : les DF données par les règles', kind: 'start', color: 'blue' },
      { label: 'Fermeture F⁺ : toutes les DF déduites', kind: 'process', color: 'violet' },
      { label: 'Un seul attribut à droite', kind: 'process', color: 'orange' },
      { label: 'Membre gauche irréductible', kind: 'process', color: 'orange' },
      { label: 'Couverture minimale : aucune DF superflue', kind: 'end', color: 'green' },
    ],
  }),
  fermetureAttr: chaines(
    'Calculer la fermeture de NumInv',
    'DF : NumInv → TypeEq, NumInv → IdSalle, IdSalle → NomSalle, IdSalle → CodeBat. NumInv atteint tout : c’est une clé.',
    ['Étape', 'Attributs atteints'],
    [
      ['départ', 'NumInv'],
      ['NumInv → TypeEq, IdSalle', 'NumInv, TypeEq, IdSalle'],
      ['IdSalle → NomSalle, CodeBat', '+ NomSalle, CodeBat'],
    ],
    ['slate', 'green'],
  ),
  fiche: relation(
    'La relation FICHE, non normalisée',
    'Le nom de la salle et du bâtiment sont répétés à chaque équipement.',
    ['NumInv', 'TypeEq', 'IdSalle', 'NomSalle', 'NomBat'],
    [
      ['PC001', 'PC', '2', 'TP 1', 'Pédagogie'],
      ['PC002', 'PC', '2', 'TP 1', 'Pédagogie'],
      ['PC003', 'PC', '2', 'TP 1', 'Pédagogie'],
      ['SRV01', 'Serveur', '4', 'Salle serveurs', 'Direction'],
    ],
  ),
  anomalies: chaines(
    'Les trois anomalies de mise à jour',
    'Toutes viennent de la redondance.',
    ['Anomalie', 'Dans FICHE'],
    [
      ['Modification', 'renommer la salle 2 :\nchanger chaque ligne'],
      ['Insertion', 'une salle vide ne peut\npas être enregistrée'],
      ['Suppression', 'retirer SRV01 fait\nperdre la salle 4'],
    ],
    ['orange', 'slate'],
  ),
  fn1: chaines(
    'Mettre une relation en 1FN',
    'Une seule valeur à chaque intersection d’une ligne et d’une colonne.',
    ['Avant (pas en 1FN)', 'Après (1FN)'],
    [
      ['PC001 | Word, Excel, VLC', 'PC001 | Word\nPC001 | Excel\nPC001 | VLC'],
    ],
    ['red', 'green'],
  ),
  fn2: chaines(
    'Une dépendance partielle',
    'INSTALLATION(NumInv, CodeLog, DateInstall, NomLog), clé (NumInv, CodeLog).',
    ['DF', 'Verdict'],
    [
      ['NumInv, CodeLog\n→ DateInstall', 'dépend de toute\nla clé : correct'],
      ['CodeLog → NomLog', 'dépend d’une partie\nde la clé : pas en 2FN'],
    ],
    ['slate', 'orange'],
  ),
  fn2tables: tables('La décomposition en 2FN', 'NomLog part avec son déterminant CodeLog ; la jointure sur CodeLog retrouve tout.', {
    hauteur: 120,
    relations: [
      { id: 'lo', nom: 'LOGICIEL', attrs: ['CodeLog', 'NomLog'], x: 90, y: 55, color: 'blue' },
      { id: 'in', nom: 'INSTALLATION', attrs: ['#NumInv', '#CodeLog', 'DateInstall'], pk: 2, x: 330, y: 58, color: 'green' },
    ],
    liens: [{ de: 'in', attr: '#CodeLog', vers: 'lo' }],
  }),
  fn3: chaines(
    'Une dépendance transitive',
    'EQUIPEMENT(NumInv, TypeEq, IdSalle, NomSalle), clé NumInv.',
    ['DF', 'Verdict'],
    [
      ['NumInv → TypeEq', 'directe : correct'],
      ['NumInv → IdSalle', 'directe : correct'],
      ['IdSalle → NomSalle', 'entre deux attributs\nnon clés : pas en 3FN'],
    ],
    ['slate', 'orange'],
  ),
  fn3tables: tables('La décomposition en 3FN', 'NomSalle part dans SALLE ; IdSalle reste dans EQUIPEMENT comme clé étrangère.', {
    hauteur: 120,
    relations: [
      { id: 'sa', nom: 'SALLE', attrs: ['IdSalle', 'NomSalle'], x: 90, y: 55, color: 'blue' },
      { id: 'eq', nom: 'EQUIPEMENT', attrs: ['NumInv', 'TypeEq', '#IdSalle'], x: 330, y: 58 },
    ],
    liens: [{ de: 'eq', attr: '#IdSalle', vers: 'sa' }],
  }),
  formes: pyramide('Les formes normales s’emboîtent', 'Chaque forme exige la précédente ; en pratique on vise la 3FN.', {
    style: 'stack',
    layers: [
      { badge: 'FNBC', title: 'Boyce-Codd', subtitle: 'tout déterminant est une clé candidate', color: 'green' },
      { badge: '3FN', title: 'Troisième forme', subtitle: 'aucune DF entre attributs non clés', color: 'blue' },
      { badge: '2FN', title: 'Deuxième forme', subtitle: 'chaque attribut dépend de toute la clé', color: 'violet' },
      { badge: '1FN', title: 'Première forme', subtitle: 'une seule valeur par cellule', color: 'slate' },
    ],
  }),
  demarche: processus('Normaliser une relation pas à pas', 'Chaque décomposition doit pouvoir être annulée par une jointure.', {
    direction: 'vertical',
    steps: [
      { label: 'Lister les DF (règles de gestion)', kind: 'start', color: 'blue' },
      { label: 'Trouver la clé (fermeture)', kind: 'process', color: 'violet' },
      { label: '1FN : une valeur par cellule', kind: 'process', color: 'slate' },
      { label: '2FN : sortir les dépendances partielles', kind: 'process', color: 'orange' },
      { label: '3FN : sortir les dépendances transitives', kind: 'process', color: 'orange' },
      { label: 'Vérifier : jointure sans perte, DF conservées', kind: 'end', color: 'green' },
    ],
  }),
};

// ============================================================================
// CHAPITRE 3 — LE MODÈLE RELATIONNEL
// ============================================================================
export const BASES_DONNEES_CH3: CurriculumChapter = {
  id: C3,
  subjectId: 'lmd_bases_donnees',
  gradeLevel: 'lmd_srit_l2',
  order: 3,
  title: 'Chapitre 3 — Le modèle relationnel',
  summary:
    'Définir relation, attribut, domaine, n-uplet, degré et cardinalité, distinguer clé candidate, clé primaire et clé étrangère, énoncer les contraintes d’intégrité, appliquer les règles de passage R1 à R4 du modèle E/A aux tables, y compris les associations réflexives et ternaires, et justifier chaque clé.',
  contentVersion: 2,
  source: 'SRIT L2 — Modélisation des bases de données (2INF3300), chapitre 3',
  points: [
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C3}_p1`,
      order: 1,
      title: 'Relations, attributs et domaines',
      summary:
        'Utiliser le vocabulaire de Codd (relation, attribut, domaine, n-uplet, degré, cardinalité), distinguer intension et extension, et connaître les propriétés d’une relation.',
      conceptExplanation:
        "En 1970, Edgar F. Codd (IBM) propose de représenter toutes les données sous forme de relations, c’est-à-dire de tables, manipulées par des opérations mathématiques. C’est le fondement de PostgreSQL, MySQL, Oracle et SQL Server.\n\n" +
        "Vocabulaire. Une relation est un ensemble de n-uplets de même structure (une table). Un attribut est le nom d’une propriété (une colonne). Un n-uplet est un élément de la relation (une ligne, un enregistrement). Le domaine d’un attribut est l’ensemble de ses valeurs permises : un type et des règles (PrixAchat : décimal au moins égal à 0 ; Etage : entier de 0 à 5). Le degré est le nombre d’attributs ; la cardinalité est le nombre de n-uplets à un instant donné. Le schéma de relation est le nom suivi de la liste des attributs : EQUIPEMENT(NumInv, TypeEq, Marque, AdresseIP, PrixAchat, IdSalle).\n\n" +
        "Le schéma décrit l’intension de la relation : sa structure, qui change rarement. Les lignes présentes à un moment forment son extension, qui change à chaque ajout ou suppression.\n\n" +
        "Une relation est un ensemble : elle n’a pas de doublon, et l’ordre des lignes (comme celui des colonnes) n’a aucune signification. Chaque cellule contient une seule valeur : on ne range jamais une liste de salles dans une cellule. Attention : la cardinalité d’une relation (son nombre de lignes) n’a rien à voir avec les cardinalités 0,1 ou 1,n du modèle E/A.",
      keyRule:
        'Relation = table, attribut = colonne, n-uplet = ligne, domaine = valeurs permises ; degré = nombre d’attributs, cardinalité = nombre de n-uplets ; une relation n’a ni doublon ni ordre, et une seule valeur par cellule.',
      workedExample: {
        title: 'Décrire la relation SALLE',
        statement:
          "La relation SALLE(IdSalle, NomSalle, Etage, CodeBat) contient aujourd’hui 12 salles. Donner son degré et sa cardinalité, puis dire si l’on peut y enregistrer deux fois la même ligne (3, « TP 2 », 1, PED).",
        methodSteps: [
          'Le degré est le nombre d’attributs : IdSalle, NomSalle, Etage, CodeBat, soit 4.',
          'La cardinalité est le nombre de n-uplets à cet instant : 12.',
          'Une relation est un ensemble : deux lignes identiques sont interdites, la seconde sera refusée.',
        ],
        conclusion: 'SALLE est de degré 4 et de cardinalité 12 ; la cardinalité changera à chaque ajout de salle, pas le degré.',
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Relation',
          stepTitle: 'Lire une relation en extension',
          paragraphText:
            "Une **relation** est un ensemble de **n-uplets** de même structure : c’est une table.\n" +
            "• Le **degré** est le nombre d’attributs (de colonnes).\n" +
            "• La **cardinalité** est le nombre de n-uplets (de lignes) à un instant donné.",
          visualSchema: FIG.extension,
          exercise: qcm(
            `${C3}_p1_q1`,
            "La relation EQUIPEMENT(NumInv, TypeEq, Marque, AdresseIP, PrixAchat, IdSalle) contient 4 n-uplets. Quel est son degré ?",
            ['6', '4', '24', '10'],
            0,
            'Le degré est le nombre d’attributs : NumInv, TypeEq, Marque, AdresseIP, PrixAchat, IdSalle, soit 6. Le nombre de n-uplets (4) est la cardinalité.',
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Vocabulaire',
          stepTitle: 'Le vocabulaire de Codd',
          paragraphText:
            "Chaque terme formel a son équivalent courant :\n" +
            "• **relation** = table ; **attribut** = colonne ;\n" +
            "• **n-uplet** = ligne ; **domaine** = type + règles ;\n" +
            "• **schéma de relation** = nom + liste des attributs.",
          visualSchema: FIG.vocab,
          exercise: trou(
            `${C3}_p1_q2`,
            "Dans le modèle relationnel, une ligne d’une table s’appelle un ___.",
            ['n-uplet', 'attribut', 'domaine', 'degré'],
            0,
            'Une ligne est un n-uplet (tuple) ; une colonne est un attribut.',
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Domaine',
          stepTitle: 'Le domaine d’un attribut',
          paragraphText:
            "Le **domaine** est l’ensemble des valeurs **permises** pour un attribut : un type et des règles.\n" +
            "• PrixAchat : décimal, au moins 0.\n" +
            "• TypeEq : PC, Switch, Serveur ou Imprimante.",
          visualSchema: FIG.domaine,
          exercise: qcm(
            `${C3}_p1_q3`,
            "Le domaine de l’attribut TypeEq est : PC, Switch, Serveur, Imprimante. Quelle valeur sera refusée ?",
            ['Scanner', 'PC', 'Switch', 'Imprimante'],
            0,
            'Scanner n’appartient pas au domaine de TypeEq : la valeur viole le domaine et doit être refusée.',
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Ensemble',
          stepTitle: 'Une relation est un ensemble',
          paragraphText:
            "Comme tout ensemble, une relation :\n" +
            "• n’a **pas de doublon** : deux lignes identiques sont interdites ;\n" +
            "• n’a **pas d’ordre** : la place d’une ligne ne veut rien dire ;\n" +
            "• a **une seule valeur** par cellule : jamais de liste.",
          exercise: vraiFaux(
            `${C3}_p1_q4`,
            "Vrai ou faux : dans une relation, l’ordre des lignes a une signification, par exemple la première ligne est l’équipement le plus ancien.",
            false,
            'Faux : une relation est un ensemble, l’ordre des lignes n’a aucune signification. Pour l’ancienneté, il faut un attribut (DateAchat) et un tri.',
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Cardinalité',
          stepTitle: 'Deux sens du mot « cardinalité »',
          paragraphText:
            "• **Cardinalité d’une relation** : son nombre de lignes, qui change dans le temps.\n" +
            "• **Cardinalité E/A** : 0,1, 1,1, 0,n ou 1,n sur une patte d’association.\n" +
            "Ce sont deux notions différentes.",
          exercise: qcm(
            `${C3}_p1_q5`,
            "La relation TICKET contient 250 lignes aujourd’hui et en contiendra 260 demain. Que vaut sa cardinalité aujourd’hui ?",
            ['250', '260', '1,n', 'Son nombre de colonnes'],
            0,
            'La cardinalité d’une relation est son nombre de n-uplets à l’instant considéré : 250 aujourd’hui. Ce n’est ni une cardinalité E/A ni le degré.',
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Intension',
          stepTitle: 'Intension et extension',
          paragraphText:
            "• L’**intension** est le schéma : EQUIPEMENT(NumInv, TypeEq, Marque, …). Elle change rarement.\n" +
            "• L’**extension** est l’ensemble des lignes présentes : elle change à chaque ajout ou suppression.",
          visualSchema: FIG.intension,
          exercise: trou(
            `${C3}_p1_q6`,
            "Le schéma EQUIPEMENT(NumInv, TypeEq, Marque) décrit l’___ de la relation : sa structure, qui change rarement.",
            ['intension', 'extension', 'cardinalité', 'instance'],
            0,
            'Le schéma est l’intension ; les lignes du moment forment l’extension.',
          ),
        },
        relierStep(
          7,
          'le vocabulaire relationnel',
          'Associe chaque terme formel à son sens courant.',
          relier(
            `${C3}_p1_q7`,
            'Relie chaque terme à sa signification.',
            [
              ['Relation', 'une table'],
              ['Attribut', 'une colonne'],
              ['N-uplet', 'une ligne'],
              ['Degré', 'le nombre de colonnes'],
            ],
            'Relation = table, attribut = colonne, n-uplet = ligne, degré = nombre d’attributs.',
          ),
        ),
      ],
    }),
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C3}_p2`,
      order: 2,
      title: 'Clés et contraintes d’intégrité',
      summary:
        'Distinguer clé candidate, clé primaire, clé étrangère et contrainte UNIQUE, énoncer les intégrités de domaine, d’entité et référentielle, et utiliser correctement NULL.',
      conceptExplanation:
        "Une clé candidate est un ensemble minimal d’attributs dont la valeur identifie chaque n-uplet. Minimal veut dire qu’on ne peut retirer aucun attribut sans perdre l’identification. Une relation peut en avoir plusieurs : dans TECHNICIEN, le matricule et l’e-mail professionnel identifient chacun un technicien.\n\n" +
        "La clé primaire est la clé candidate choisie : on la souligne, elle n’est jamais NULL et doit être stable. Une table n’a qu’une seule clé primaire ; les autres clés candidates sont déclarées UNIQUE. Une clé étrangère est un attribut (ou un groupe d’attributs) qui référence la clé primaire d’une autre relation ; on la note `#` devant son nom : `#IdSalle` dans EQUIPEMENT.\n\n" +
        "Cas de l’adresse IP : elle est unique quand elle existe, mais une imprimante ou un PC en stock n’en a pas (NULL), et elle peut changer. Elle ne peut donc pas être clé primaire : on la déclare seulement UNIQUE.\n\n" +
        "Trois contraintes d’intégrité protègent la base. Intégrité de domaine : chaque valeur appartient au domaine de son attribut (PrixAchat = −500 est refusé). Intégrité d’entité : la clé primaire est unique et jamais NULL (deux équipements PC001 sont refusés). Intégrité référentielle : une clé étrangère vaut NULL ou une valeur qui existe dans la relation référencée (IdSalle = 9 est refusé si la salle 9 n’existe pas).\n\n" +
        "NULL signifie « inconnu ou sans objet » : ce n’est ni 0 ni une chaîne vide. PC004 a IdSalle à NULL parce qu’il est en stock.",
      keyRule:
        'Clé primaire : soulignée, unique, jamais NULL ; autres clés candidates : UNIQUE ; clé étrangère (notée `#`) : NULL ou valeur existante dans la table référencée ; NULL = inconnu ou sans objet, ni 0 ni vide.',
      workedExample: {
        title: 'Choisir les clés de TECHNICIEN',
        statement:
          "TECHNICIEN(Matricule, Nom, Email, Telephone). Le matricule est attribué à l’embauche et ne change jamais ; l’e-mail professionnel est unique mais change si le domaine de l’entreprise change ; deux techniciens peuvent avoir le même nom ; le téléphone peut manquer. Choisir la clé primaire et les contraintes.",
        methodSteps: [
          'Clés candidates : Matricule et Email identifient chacun un technicien ; Nom ne convient pas (homonymes), Telephone non plus (peut manquer).',
          'Clé primaire : Matricule, unique, obligatoire et stable.',
          'Email reste une clé candidate : on la déclare UNIQUE.',
        ],
        conclusion: 'TECHNICIEN(Matricule, Nom, Email UNIQUE, Telephone) : Matricule souligné, Email unique, Telephone facultatif.',
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Clé candidate',
          stepTitle: 'Trouver les clés candidates',
          paragraphText:
            "Une **clé candidate** est un ensemble **minimal** d’attributs qui identifie chaque ligne.\n" +
            "• Une relation peut en avoir **plusieurs**.\n" +
            "• Minimal : on ne peut retirer aucun attribut sans perdre l’identification.",
          visualSchema: FIG.cles,
          exercise: qcm(
            `${C3}_p2_q1`,
            "Dans TECHNICIEN(Matricule, Nom, Email, Specialite), le matricule et l’e-mail professionnel sont chacun uniques ; deux techniciens peuvent avoir le même nom. Combien y a-t-il de clés candidates à un seul attribut ?",
            ['Deux : Matricule et Email', 'Une seule : Matricule', 'Quatre : tous les attributs', 'Aucune'],
            0,
            'Matricule et Email identifient chacun un technicien : ce sont deux clés candidates. Nom n’en est pas une (homonymes).',
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Clé primaire',
          stepTitle: 'Choisir la clé primaire',
          paragraphText:
            "La **clé primaire** est la clé candidate **choisie** :\n" +
            "• soulignée, **unique** et **jamais NULL** ;\n" +
            "• de préférence **stable** et courte.\n" +
            "Une table n’a qu’**une** clé primaire.",
          exercise: trou(
            `${C3}_p2_q2`,
            "Une table n’a qu’une clé primaire ; ses autres clés candidates sont déclarées ___.",
            ['UNIQUE', 'NULL', 'étrangères', 'primaires aussi'],
            0,
            'Les autres clés candidates gardent leur unicité grâce à la contrainte UNIQUE.',
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Clé étrangère',
          stepTitle: 'Relier deux tables par une clé étrangère',
          paragraphText:
            "Une **clé étrangère** référence la **clé primaire** d’une autre relation ; on la note `#` devant son nom.\n" +
            "• Dans EQUIPEMENT, `#IdSalle` indique la salle de l’équipement.\n" +
            "• C’est ainsi que le modèle relationnel représente un lien.",
          visualSchema: FIG.fk,
          exercise: qcm(
            `${C3}_p2_q3`,
            "Dans la relation EQUIPEMENT(NumInv, TypeEq, AdresseIP, `#IdSalle`), à quoi sert `#IdSalle` ?",
            [
              'À référencer la clé primaire de SALLE',
              'À identifier chaque équipement',
              'À compter les salles du campus',
              'À stocker la liste des salles',
            ],
            0,
            '`#IdSalle` est une clé étrangère : sa valeur est une clé primaire de SALLE. L’équipement est identifié par NumInv.',
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Intégrité',
          stepTitle: 'Les trois contraintes d’intégrité',
          paragraphText:
            "• **Domaine** : chaque valeur appartient au domaine de l’attribut.\n" +
            "• **Entité** : la clé primaire est unique et jamais NULL.\n" +
            "• **Référentielle** : une clé étrangère vaut NULL ou une valeur existante dans la table référencée.",
          visualSchema: FIG.integrite,
          exercise: qcm(
            `${C3}_p2_q4`,
            "La table SALLE contient les salles numérotées de 1 à 8. On essaie d’enregistrer un équipement avec IdSalle = 9. Quelle contrainte est violée ?",
            ['L’intégrité référentielle', 'L’intégrité d’entité', 'L’intégrité de domaine', 'Aucune contrainte'],
            0,
            'La clé étrangère IdSalle doit valoir NULL ou une salle existante : la salle 9 n’existe pas, l’intégrité référentielle est violée.',
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'NULL',
          stepTitle: 'NULL n’est ni 0 ni vide',
          paragraphText:
            "**NULL** veut dire « **inconnu** ou **sans objet** ».\n" +
            "• PC004 a IdSalle à NULL : il est en stock.\n" +
            "• 0 est un nombre connu ; une chaîne vide est un texte connu.\n" +
            "• Une clé primaire n’est **jamais** NULL.",
          visualSchema: FIG.nul,
          exercise: vraiFaux(
            `${C3}_p2_q5`,
            "Vrai ou faux : si l’attribut PrixAchat d’un équipement vaut NULL, cela signifie que l’équipement a coûté 0 F CFA.",
            false,
            'Faux : NULL signifie que le prix est inconnu (ou sans objet). Un équipement gratuit aurait PrixAchat = 0.',
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Adresse IP',
          stepTitle: 'Unique ne veut pas dire clé primaire',
          paragraphText:
            "L’adresse IP est **unique** quand elle existe, mais :\n" +
            "• une imprimante ou un PC en stock n’en a pas (NULL) ;\n" +
            "• elle peut **changer**.\n" +
            "Elle ne peut pas être clé primaire : on la déclare **UNIQUE**.",
          exercise: qcm(
            `${C3}_p2_q6`,
            "L’adresse IP d’un équipement est unique quand elle existe, mais une imprimante en stock n’en a pas et l’adresse peut changer. Que faire de l’attribut AdresseIP dans EQUIPEMENT ?",
            [
              'Le déclarer UNIQUE, sans en faire la clé primaire',
              'En faire la clé primaire',
              'En faire une clé étrangère',
              'Le supprimer de la table',
            ],
            0,
            'Une clé primaire ne peut être ni NULL ni instable : AdresseIP reste un attribut facultatif déclaré UNIQUE.',
          ),
        },
        relierStep(
          7,
          'les clés et les intégrités',
          'Associe chaque notion à sa règle.',
          relier(
            `${C3}_p2_q7`,
            'Relie chaque notion à ce qu’elle impose.',
            [
              ['Clé primaire', 'soulignée, jamais NULL'],
              ['Clé étrangère', 'notée # vers une autre table'],
              ['Intégrité d’entité', 'clé unique et non NULL'],
              ['Intégrité référentielle', 'référence existante ou NULL'],
            ],
            'La clé primaire identifie, la clé étrangère relie ; l’intégrité d’entité protège la clé primaire, l’intégrité référentielle protège les liens.',
          ),
        ),
      ],
    }),
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C3}_p3`,
      order: 3,
      title: 'Les règles de passage R1 à R4',
      summary:
        'Transformer un modèle E/A en schéma relationnel : une relation par entité, une clé étrangère par association 1-n, une relation par association n-n, une clé étrangère UNIQUE pour une 1-1.',
      conceptExplanation:
        "Quatre règles transforment le modèle E/A en tables, sans ambiguïté.\n\n" +
        "R1 — Chaque entité devient une relation ; son identifiant devient la clé primaire et ses attributs deviennent des colonnes.\n\n" +
        "R2 — Association 1-n sans attribut (cardinalité maximale 1 d’un côté, n de l’autre) : la clé primaire de l’entité du côté n migre comme clé étrangère dans la relation de l’entité du côté max 1. Exemple : SALLE 1,1 — SITUER — 1,n BATIMENT donne SALLE(IdSalle, NomSalle, Etage, `#CodeBat`). Le côté qui reçoit la clé étrangère est toujours celui de cardinalité maximale 1 : chaque ligne ne référence qu’une seule ligne de l’autre table. Si le minimum vaut 0 (0,1), la clé étrangère peut être NULL.\n\n" +
        "R3 — Association n-n (maximum n des deux côtés), ou association porteuse d’attributs avec max n des deux côtés : on crée une nouvelle relation ; sa clé est la concaténation des clés des entités reliées, et les attributs portés y sont ajoutés. INTERVENIR devient INTERVENIR(`#IdTicket`, `#Matricule`, DateInterv, DureeMin).\n\n" +
        "R4 — Association 1-1 : la clé étrangère est placée du côté (1,1) — ou (0,1) s’il n’y en a pas — et déclarée UNIQUE pour garantir qu’un seul n-uplet y fait référence.\n\n" +
        "Pour ParcIT : 5 entités donnent 5 relations (R1) ; SITUER, INSTALLER et CONCERNER donnent 3 clés étrangères (R2) ; INTERVENIR donne une sixième relation (R3).",
      keyRule:
        'R1 entité → relation ; R2 1-n → clé étrangère dans la relation côté max 1 ; R3 n-n → nouvelle relation dont la clé réunit les clés reliées ; R4 1-1 → clé étrangère côté (1,1), UNIQUE.',
      workedExample: {
        title: 'Passer ParcIT aux tables',
        statement:
          "Modèle E/A de ParcIT : entités BATIMENT, SALLE, EQUIPEMENT, TICKET, TECHNICIEN ; SALLE 1,1 — SITUER — 1,n BATIMENT ; EQUIPEMENT 0,1 — INSTALLER — 0,n SALLE ; TICKET 1,1 — CONCERNER — 0,n EQUIPEMENT ; TICKET 0,n — INTERVENIR (DateInterv, DureeMin) — 0,n TECHNICIEN. Donner le schéma relationnel.",
        methodSteps: [
          'R1 : cinq relations, chacune avec son identifiant comme clé primaire.',
          'R2 : SITUER → `#CodeBat` dans SALLE ; INSTALLER → `#IdSalle` dans EQUIPEMENT (NULL possible, minimum 0) ; CONCERNER → `#NumInv` dans TICKET.',
          'R3 : INTERVENIR(`#IdTicket`, `#Matricule`, DateInterv, DureeMin), clé (IdTicket, Matricule).',
        ],
        conclusion: 'Six relations : BATIMENT, SALLE, EQUIPEMENT, TICKET, TECHNICIEN et INTERVENIR, avec trois clés étrangères issues de R2 et deux dans INTERVENIR.',
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'R1',
          stepTitle: 'R1 : chaque entité devient une relation',
          paragraphText:
            "**R1** : chaque **entité** devient une **relation**.\n" +
            "• Son **identifiant** devient la **clé primaire**.\n" +
            "• Ses attributs deviennent des colonnes.",
          visualSchema: FIG.passage,
          exercise: qcm(
            `${C3}_p3_q1`,
            "Avec la règle R1, que devient l’identifiant Matricule de l’entité TECHNICIEN ?",
            [
              'La clé primaire de la relation TECHNICIEN',
              'Une clé étrangère dans TECHNICIEN',
              'Un attribut UNIQUE facultatif',
              'Une nouvelle relation',
            ],
            0,
            'R1 : l’entité devient une relation et son identifiant devient la clé primaire.',
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'R2',
          stepTitle: 'R2 : une association 1-n devient une clé étrangère',
          paragraphText:
            "**R2** : pour une association **1-n** sans attribut, la clé de l’entité du côté **n** migre en **clé étrangère** dans la relation du côté **max 1**.\n" +
            "• SALLE 1,1 — SITUER — 1,n BATIMENT : `#CodeBat` dans SALLE.",
          visualSchema: FIG.r2,
          exercise: qcm(
            `${C3}_p3_q2`,
            "Règle : un ticket concerne exactement un équipement (1,1 côté TICKET) ; un équipement a 0 à n tickets (0,n côté EQUIPEMENT). Où placer la clé étrangère ?",
            ['`#NumInv` dans TICKET', '`#IdTicket` dans EQUIPEMENT', 'Dans une nouvelle relation', 'Dans les deux tables'],
            0,
            'Le côté de maximum 1 est TICKET : chaque ticket référence un seul équipement, donc `#NumInv` va dans TICKET.',
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'R3',
          stepTitle: 'R3 : une association n-n devient une relation',
          paragraphText:
            "**R3** : pour une association **n-n** (ou porteuse avec max n des deux côtés) :\n" +
            "• on crée une **nouvelle relation** ;\n" +
            "• sa clé est la **concaténation** des clés reliées ;\n" +
            "• les attributs portés y sont ajoutés.",
          visualSchema: FIG.r3,
          exercise: trou(
            `${C3}_p3_q3`,
            "Pour l’association n-n INTERVENIR entre TICKET et TECHNICIEN, on crée une nouvelle relation dont la clé est la ___ des deux clés.",
            ['concaténation', 'somme', 'plus petite', 'moyenne'],
            0,
            'La clé de INTERVENIR réunit IdTicket et Matricule : c’est la concaténation des deux clés.',
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'R4',
          stepTitle: 'R4 : une association 1-1',
          paragraphText:
            "**R4** : pour une association **1-1**, la clé étrangère va du côté **(1,1)** — ou (0,1) à défaut — et elle est déclarée **UNIQUE**.\n" +
            "• Un technicien a au plus un badge ; un badge est à un seul technicien : `#Matricule` dans BADGE, UNIQUE.",
          visualSchema: FIG.r4,
          exercise: qcm(
            `${C3}_p3_q4`,
            "Un technicien a au plus un badge (0,1 côté TECHNICIEN) ; un badge est attribué à exactement un technicien (1,1 côté BADGE). Comment traduire cette association ?",
            [
              '`#Matricule` dans BADGE, déclarée UNIQUE',
              '`#NumBadge` dans TECHNICIEN, sans contrainte',
              'Une nouvelle relation ATTRIBUER',
              'Aucune clé étrangère',
            ],
            0,
            'R4 : la clé étrangère va du côté (1,1), ici BADGE, et UNIQUE empêche deux badges pour un même technicien.',
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'exemple',
          stepBadge: 'Exemple',
          stepTheme: 'ParcIT',
          stepTitle: 'Le schéma relationnel de ParcIT',
          paragraphText:
            "Les quatre règles donnent **six relations** :\n" +
            "• BATIMENT, SALLE, EQUIPEMENT, TICKET, TECHNICIEN (R1) ;\n" +
            "• `#CodeBat`, `#IdSalle`, `#NumInv` (R2) ;\n" +
            "• INTERVENIR (R3).\n" +
            "`#IdSalle` peut être NULL : un équipement en stock n’est dans aucune salle.",
          visualSchema: FIG.parcit,
          exercise: qcm(
            `${C3}_p3_q5`,
            "Dans ParcIT, l’association est EQUIPEMENT 0,1 — INSTALLER — 0,n SALLE, et EQUIPEMENT contient `#IdSalle`. Pourquoi `#IdSalle` peut-il valoir NULL ?",
            [
              'Un équipement en stock n’est installé dans aucune salle',
              'Une salle peut être vide',
              'IdSalle est la clé primaire de EQUIPEMENT',
              'NULL désigne la salle numéro 0',
            ],
            0,
            'Le minimum 0 côté EQUIPEMENT veut dire qu’un équipement peut n’être dans aucune salle : sa clé étrangère vaut alors NULL.',
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Mauvais côté',
          stepTitle: 'Ne pas mettre la clé étrangère du mauvais côté',
          paragraphText:
            "Mettre `#NumInv` dans SALLE est une erreur :\n" +
            "• une salle a **plusieurs** équipements, il faudrait une liste dans une cellule ;\n" +
            "• la clé étrangère va **toujours** du côté de **max 1**.",
          exercise: vraiFaux(
            `${C3}_p3_q6`,
            "Vrai ou faux : pour la règle « une salle contient plusieurs équipements ; un équipement est dans au plus une salle », on place la clé étrangère `#NumInv` dans la relation SALLE.",
            false,
            'Faux : c’est l’équipement qui est dans au plus une salle (max 1) ; on place `#IdSalle` dans EQUIPEMENT.',
          ),
        },
        relierStep(
          7,
          'les règles de passage',
          'Associe chaque règle à ce qu’elle produit.',
          relier(
            `${C3}_p3_q7`,
            'Relie chaque règle à son résultat.',
            [
              ['R1', 'une entité donne une relation'],
              ['R2', '1-n : clé étrangère côté max 1'],
              ['R3', 'n-n : nouvelle relation'],
              ['R4', '1-1 : clé étrangère UNIQUE'],
            ],
            'R1 pour les entités, R2 pour les 1-n, R3 pour les n-n, R4 pour les 1-1.',
          ),
        ),
      ],
    }),
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C3}_p4`,
      order: 4,
      title: 'Réflexives, ternaires et choix des clés',
      summary:
        'Traduire une association réflexive et une association ternaire, choisir la clé d’une relation issue d’une association selon les règles de gestion, et contrôler le schéma obtenu.',
      conceptExplanation:
        "Association réflexive 1-n : on applique R2 avec la même table des deux côtés, et on renomme la clé étrangère selon le rôle. Pour RACCORDER (un équipement est raccordé à au plus un switch, sur un port ; un switch raccorde plusieurs équipements), on obtient EQUIPEMENT(NumInv, …, `#NumInvSwitch`, NumPort), où NumInvSwitch référence EQUIPEMENT.NumInv. Une réflexive n-n donnerait une nouvelle relation avec deux clés étrangères vers la même table.\n\n" +
        "Association ternaire : on applique R3 avec trois clés étrangères. ASTREINTE devient ASTREINTE(`#Matricule`, `#CodeBat`, `#NumSemaine`), et SEMAINE(NumSemaine, DateDebut) devient une relation.\n\n" +
        "La clé dépend des règles de gestion, pas seulement du dessin. Si un technicien peut intervenir plusieurs fois sur le même ticket (le 10 puis le 11 septembre), la clé (IdTicket, Matricule) ne suffit plus : deux lignes auraient la même clé. La date entre dans la clé : (IdTicket, Matricule, DateInterv).\n\n" +
        "Contrôle final : nombre de relations = nombre d’entités + nombre d’associations n-n et ternaires ; chaque clé étrangère est annotée avec l’association dont elle provient. Erreurs fréquentes : clé étrangère du mauvais côté, clé composite incomplète, NULL dans une clé primaire, attributs portés oubliés (DateInterv et DureeMin vont dans INTERVENIR, pas dans TICKET ni TECHNICIEN), confusion entre clé primaire et UNIQUE.",
      keyRule:
        'Réflexive 1-n : clé étrangère vers sa propre table, renommée selon le rôle ; ternaire : une relation à trois clés étrangères ; la clé d’une relation d’association suit les règles de gestion ; relations = entités + associations n-n et ternaires.',
      workedExample: {
        title: 'Traduire « remplacer une box »',
        statement:
          "Association réflexive REMPLACER sur BOX(NumBox, Modele) : une box remplace au plus une box (0,1, rôle « remplaçante ») ; une box est remplacée au plus une fois (0,1, rôle « remplacée »). Traduire en relation.",
        methodSteps: [
          'Les deux maximums valent 1 : c’est une 1-1 réflexive, on applique R4 avec la même table des deux côtés.',
          'On ajoute dans BOX une clé étrangère nommée selon le rôle : `#NumBoxRemplacee`, qui référence BOX.NumBox.',
          'Elle peut être NULL (minimum 0) et on la déclare UNIQUE : une box n’est remplacée qu’une fois.',
        ],
        conclusion: 'BOX(NumBox, Modele, `#NumBoxRemplacee`) avec NumBoxRemplacee UNIQUE, NULL permis.',
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Réflexive',
          stepTitle: 'Traduire une association réflexive',
          paragraphText:
            "Réflexive **1-n** : R2 avec la **même table** des deux côtés.\n" +
            "• On **renomme** la clé étrangère selon le rôle : `#NumInvSwitch`.\n" +
            "• Elle référence EQUIPEMENT.NumInv ; l’attribut porté NumPort suit.",
          visualSchema: FIG.reflexive,
          exercise: qcm(
            `${C3}_p4_q1`,
            "Association réflexive RACCORDER sur EQUIPEMENT : un équipement est raccordé à au plus un switch (0,1) ; un switch raccorde 0 à n équipements. Que faut-il ajouter à la relation EQUIPEMENT ?",
            [
              'Une clé étrangère `#NumInvSwitch` qui référence EQUIPEMENT',
              'Une nouvelle relation SWITCH',
              'Une deuxième clé primaire',
              'Rien de plus',
            ],
            0,
            'R2 sur la même table : chaque équipement référence au plus un switch, qui est lui-même un équipement.',
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Ternaire',
          stepTitle: 'Traduire une association ternaire',
          paragraphText:
            "Ternaire : R3 avec **trois** clés étrangères.\n" +
            "• ASTREINTE(`#Matricule`, `#CodeBat`, `#NumSemaine`).\n" +
            "• SEMAINE devient aussi une relation : SEMAINE(NumSemaine, DateDebut).",
          visualSchema: FIG.ternaire,
          exercise: trou(
            `${C3}_p4_q2`,
            "L’association ternaire ASTREINTE entre TECHNICIEN, BATIMENT et SEMAINE devient une relation dont la clé contient ___ clés étrangères.",
            ['trois', 'deux', 'une', 'quatre'],
            0,
            'Une ternaire relie trois entités : sa relation a pour clé les trois clés étrangères.',
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Choix de la clé',
          stepTitle: 'La clé dépend des règles de gestion',
          paragraphText:
            "Avec la clé (IdTicket, Matricule), un technicien ne peut intervenir **qu’une fois** sur un ticket.\n" +
            "• Si plusieurs passages sont permis, la **date** entre dans la clé : (IdTicket, Matricule, DateInterv).",
          visualSchema: FIG.passages,
          exercise: qcm(
            `${C3}_p4_q3`,
            "Yao intervient le 10 septembre puis le 11 septembre sur le même ticket T12. La règle de gestion autorise plusieurs passages. Quelle clé faut-il pour INTERVENIR(IdTicket, Matricule, DateInterv, DureeMin) ?",
            ['(IdTicket, Matricule, DateInterv)', '(IdTicket, Matricule)', 'IdTicket seul', 'DateInterv seule'],
            0,
            'Avec (IdTicket, Matricule), les deux passages auraient la même clé. Ajouter DateInterv distingue les passages.',
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Compter',
          stepTitle: 'Compter les relations attendues',
          paragraphText:
            "Contrôle final :\n" +
            "• nombre de relations = **entités** + **associations n-n et ternaires** ;\n" +
            "• les associations 1-n et 1-1 ne créent **pas** de relation : elles ajoutent une clé étrangère.",
          visualSchema: FIG.synthese,
          exercise: qcm(
            `${C3}_p4_q4`,
            "Un modèle E/A compte 6 entités, 4 associations 1-n et 1 association n-n porteuse d’attributs. Combien de relations le schéma relationnel doit-il contenir ?",
            ['7', '11', '6', '10'],
            0,
            '6 entités donnent 6 relations (R1), l’association n-n en ajoute une (R3) ; les 4 associations 1-n donnent des clés étrangères : 7 relations.',
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Attributs portés',
          stepTitle: 'Ne pas oublier les attributs portés',
          paragraphText:
            "Les attributs d’une association n-n vont dans la **relation issue de l’association** :\n" +
            "• DateInterv et DureeMin vont dans INTERVENIR ;\n" +
            "• ni dans TICKET, ni dans TECHNICIEN.",
          exercise: vraiFaux(
            `${C3}_p4_q5`,
            "Vrai ou faux : lors du passage aux tables, les attributs DateInterv et DureeMin de l’association n-n INTERVENIR (entre TICKET et TECHNICIEN) vont dans la relation TICKET.",
            false,
            'Faux : ils dépendent du ticket et du technicien à la fois ; ils vont dans la relation INTERVENIR.',
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Justifier',
          stepTitle: 'Justifier chaque clé étrangère',
          paragraphText:
            "Avant de créer les tables :\n" +
            "• annoter chaque clé étrangère avec son **association** d’origine ;\n" +
            "• vérifier les clés composites (toutes les clés étrangères, la date si besoin) ;\n" +
            "• vérifier qu’aucune clé primaire ne peut être NULL.",
          visualSchema: FIG.vigilance,
          exercise: trou(
            `${C3}_p4_q6`,
            "Pour justifier le schéma, chaque clé étrangère est annotée avec l’___ dont elle provient.",
            ['association', 'extension', 'adresse IP', 'domaine'],
            0,
            'Chaque clé étrangère vient d’une association du modèle E/A : l’annoter permet de vérifier qu’aucune n’a été oubliée ni mal placée.',
          ),
        },
        relierStep(
          7,
          'les cas particuliers',
          'Associe chaque situation à sa traduction.',
          relier(
            `${C3}_p4_q7`,
            'Relie chaque situation à sa traduction en tables.',
            [
              ['Réflexive 1-n', 'clé étrangère vers sa table'],
              ['Ternaire', 'relation à trois clés'],
              ['Plusieurs passages', 'la date entre dans la clé'],
              ['Attributs d’une n-n', 'dans la relation d’association'],
            ],
            'Réflexive : même table ; ternaire : trois clés étrangères ; la clé suit les règles de gestion ; les attributs portés suivent l’association.',
          ),
        ),
      ],
    }),
  ],
};

// ============================================================================
// CHAPITRE 4 — DÉPENDANCES FONCTIONNELLES ET NORMALISATION
// ============================================================================
export const BASES_DONNEES_CH4: CurriculumChapter = {
  id: C4,
  subjectId: 'lmd_bases_donnees',
  gradeLevel: 'lmd_srit_l2',
  order: 4,
  title: 'Chapitre 4 — Dépendances fonctionnelles et normalisation',
  summary:
    'Reconnaître une dépendance fonctionnelle élémentaire et directe, utiliser les axiomes d’Armstrong et la fermeture pour trouver une clé, repérer les anomalies de mise à jour et mettre une relation en 1FN, 2FN puis 3FN par décomposition sans perte.',
  contentVersion: 2,
  source: 'SRIT L2 — Modélisation des bases de données (2INF3300), dépendances fonctionnelles et normalisation',
  points: [
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C4}_p1`,
      order: 1,
      title: 'Les dépendances fonctionnelles',
      summary:
        'Définir une dépendance fonctionnelle, nommer déterminant et dépendant, et reconnaître une DF élémentaire et une DF directe.',
      conceptExplanation:
        "La normalisation construit des relations sans redondance ; elle repose sur les dépendances fonctionnelles (DF), étudiées les premières par E. F. Codd.\n\n" +
        "Un attribut B dépend fonctionnellement d’un attribut A si, à une valeur de A, correspond au plus une valeur de B. On écrit A → B ; A est le déterminant (membre gauche), B le dépendant (membre droit). Matricule → Nom est une DF : un matricule désigne un seul technicien. Nom → Matricule n’en est pas une si deux techniciens peuvent porter le même nom.\n\n" +
        "Plusieurs attributs peuvent figurer à gauche : (NumPilote, Jour) → NbHeuresVol, car à un couple pilote-jour correspond un seul nombre d’heures. À droite, on sépare : Matricule → Nom, Specialite équivaut à Matricule → Nom et Matricule → Specialite.\n\n" +
        "Une DF est une règle sur toutes les valeurs possibles, pas une observation des lignes actuelles : elle vient des règles de gestion. Des données peuvent prouver qu’une DF est fausse (un contre-exemple), jamais qu’elle est vraie.\n\n" +
        "Une DF (A, B) → C est élémentaire si aucune partie du membre gauche ne suffit : ni A → C, ni B → C. (NumInv, TypeEq) → Marque n’est pas élémentaire, car NumInv → Marque. Une DF A → C est directe si elle n’est pas déduite par transitivité, c’est-à-dire s’il n’existe pas d’attribut B avec A → B et B → C. Avec NumInv → IdSalle et IdSalle → CodeBat, la DF NumInv → CodeBat n’est pas directe.",
      keyRule:
        'A → B : à une valeur de A, au plus une valeur de B ; une DF vient des règles de gestion ; élémentaire = aucune partie du membre gauche ne suffit ; directe = non déduite par transitivité.',
      workedExample: {
        title: 'Analyser les DF d’une salle',
        statement:
          "Règles : chaque équipement est dans au plus une salle ; chaque salle est dans un seul bâtiment ; un bâtiment a plusieurs salles. Attributs : NumInv, IdSalle, CodeBat. Lister les DF et dire lesquelles sont directes.",
        methodSteps: [
          'NumInv → IdSalle : un équipement a au plus une salle. IdSalle → CodeBat : une salle a un seul bâtiment.',
          'CodeBat → IdSalle est fausse : un bâtiment a plusieurs salles.',
          'NumInv → CodeBat existe, mais elle se déduit de NumInv → IdSalle et IdSalle → CodeBat : elle n’est pas directe.',
        ],
        conclusion: 'DF directes : NumInv → IdSalle et IdSalle → CodeBat ; NumInv → CodeBat est une DF transitive.',
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'DF',
          stepTitle: 'Reconnaître une dépendance fonctionnelle',
          paragraphText:
            "**A → B** : à une valeur de A correspond **au plus une** valeur de B.\n" +
            "• Matricule → Nom : oui, un matricule désigne un seul technicien.\n" +
            "• Nom → Matricule : non, deux homonymes sont possibles.",
          visualSchema: FIG.df,
          exercise: qcm(
            `${C4}_p1_q1`,
            "Dans ParcIT, une salle est dans un seul bâtiment, et un bâtiment contient plusieurs salles. Quelle écriture est une dépendance fonctionnelle ?",
            ['IdSalle → CodeBat', 'CodeBat → IdSalle', 'CodeBat → NomSalle', 'Aucune des trois'],
            0,
            'À une salle correspond un seul bâtiment : IdSalle → CodeBat. L’inverse est faux, un bâtiment ayant plusieurs salles.',
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Vocabulaire',
          stepTitle: 'Déterminant et dépendant',
          paragraphText:
            "Dans **A → B** :\n" +
            "• A, à gauche, est le **déterminant** ;\n" +
            "• B, à droite, est le **dépendant**.",
          exercise: trou(
            `${C4}_p1_q2`,
            "Dans la dépendance fonctionnelle Matricule → Nom, l’attribut Matricule est le ___.",
            ['déterminant', 'dépendant', 'domaine', 'n-uplet'],
            0,
            'Le membre gauche est le déterminant : connaître le matricule détermine le nom.',
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Plusieurs attributs',
          stepTitle: 'Plusieurs attributs à gauche ou à droite',
          paragraphText:
            "• À **gauche**, on considère le couple : (NumPilote, Jour) → NbHeuresVol.\n" +
            "• À **droite**, on sépare : Matricule → Nom, Specialite équivaut à deux DF.",
          exercise: qcm(
            `${C4}_p1_q3`,
            "À quoi la dépendance fonctionnelle Matricule → Nom, Specialite est-elle équivalente ?",
            [
              'Matricule → Nom et Matricule → Specialite',
              'Nom → Matricule et Specialite → Matricule',
              'Nom, Specialite → Matricule seulement',
              'Matricule → Matricule',
            ],
            0,
            'Un membre droit à plusieurs attributs se découpe en autant de DF ayant le même membre gauche.',
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Règle, pas données',
          stepTitle: 'Une DF vient des règles, pas des lignes',
          paragraphText:
            "Une DF porte sur **toutes** les valeurs possibles.\n" +
            "• Les lignes actuelles peuvent **réfuter** une DF (un contre-exemple).\n" +
            "• Elles ne peuvent **pas la prouver** : il faut une règle de gestion.",
          exercise: vraiFaux(
            `${C4}_p1_q4`,
            "Vrai ou faux : aujourd’hui, aucun technicien de la base n’a d’homonyme ; on peut donc affirmer la dépendance fonctionnelle Nom → Matricule.",
            false,
            'Faux : rien n’empêche d’embaucher demain un homonyme. Une DF se justifie par une règle de gestion, pas par l’état actuel des données.',
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Élémentaire',
          stepTitle: 'Une DF élémentaire',
          paragraphText:
            "(A, B) → C est **élémentaire** si **aucune partie** du membre gauche ne suffit : ni A → C, ni B → C.\n" +
            "• (NumInv, TypeEq) → Marque n’est pas élémentaire : NumInv → Marque.",
          visualSchema: FIG.elementaire,
          exercise: qcm(
            `${C4}_p1_q5`,
            "On a (IdTicket, Matricule, DateInterv) → DureeMin, et aucune partie de ce triplet ne détermine DureeMin à elle seule. Comment qualifier cette DF ?",
            ['Élémentaire', 'Non élémentaire', 'Transitive', 'Réflexive'],
            0,
            'Aucune partie du membre gauche ne suffit : la DF est élémentaire.',
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Directe',
          stepTitle: 'Une DF directe',
          paragraphText:
            "A → C est **directe** si elle n’est **pas déduite par transitivité** : il n’existe pas de B avec A → B et B → C.\n" +
            "• NumInv → IdSalle et IdSalle → CodeBat : NumInv → CodeBat n’est pas directe.",
          visualSchema: FIG.directe,
          exercise: qcm(
            `${C4}_p1_q6`,
            "On a les DF Immat → TypeAvion et TypeAvion → NomConst. Que dire de la DF Immat → NomConst ?",
            [
              'Elle n’est pas directe : elle se déduit par transitivité',
              'Elle est directe',
              'Ce n’est pas une dépendance fonctionnelle',
              'Elle est à la fois élémentaire et directe',
            ],
            0,
            'Immat → NomConst passe par TypeAvion : c’est une DF transitive, donc non directe.',
          ),
        },
        relierStep(
          7,
          'les dépendances fonctionnelles',
          'Associe chaque mot à sa définition.',
          relier(
            `${C4}_p1_q7`,
            'Relie chaque notion à sa définition.',
            [
              ['Déterminant', 'membre gauche de la DF'],
              ['Dépendant', 'membre droit de la DF'],
              ['DF élémentaire', 'aucune partie à gauche ne suffit'],
              ['DF directe', 'non déduite par transitivité'],
            ],
            'Le déterminant est à gauche, le dépendant à droite ; élémentaire et directe qualifient la qualité de la DF.',
          ),
        ),
      ],
    }),
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C4}_p2`,
      order: 2,
      title: 'Axiomes d’Armstrong, fermeture et clé',
      summary:
        'Appliquer les axiomes d’Armstrong et leurs règles dérivées, définir la fermeture et la couverture minimale, et calculer la fermeture d’un ensemble d’attributs pour trouver une clé.',
      conceptExplanation:
        "Les DF obéissent à trois axiomes, dits d’Armstrong (X, Y, Z sont des ensembles d’attributs ; XZ désigne leur réunion). Réflexivité : si Y est inclus dans X, alors X → Y (en particulier X → X). Augmentation : si X → Y, alors XZ → YZ. Transitivité : si X → Y et Y → Z, alors X → Z.\n\n" +
        "Trois règles s’en déduisent. Union : X → Y et X → Z donnent X → YZ. Décomposition : X → YZ donne X → Y et X → Z. Pseudo-transitivité : X → Y et YW → Z donnent XW → Z.\n\n" +
        "La fermeture F⁺ d’un ensemble F de DF est l’ensemble de toutes les DF qu’on obtient en appliquant ces axiomes ; elle est très grande et peu utile en l’état. Le concepteur cherche la couverture minimale : un ensemble de DF élémentaires équivalent à F, où chaque membre droit n’a qu’un attribut, chaque membre gauche est irréductible, et aucune DF ne peut être supprimée.\n\n" +
        "Pour trouver une clé, on calcule la fermeture d’un ensemble d’attributs X (notée X⁺) : on part de X et on ajoute, tant que possible, le membre droit de toute DF dont le membre gauche est déjà atteint. Si X⁺ contient tous les attributs de la relation, X est une superclé ; si de plus aucune partie de X ne suffit, X est une clé candidate. Astuce : un attribut qui n’apparaît dans aucun membre droit fait forcément partie de toute clé.",
      keyRule:
        'Réflexivité, augmentation, transitivité (+ union, décomposition, pseudo-transitivité) ; couverture minimale = DF élémentaires, un attribut à droite, aucune superflue ; X est une clé si X⁺ contient tous les attributs et qu’aucune partie de X ne suffit.',
      workedExample: {
        title: 'Trouver la clé de INSTALLATION',
        statement:
          "Relation INSTALLATION(NumInv, CodeLog, DateInstall, NomLog, Editeur) avec les DF : (NumInv, CodeLog) → DateInstall ; CodeLog → NomLog ; CodeLog → Editeur. Trouver la clé.",
        methodSteps: [
          'NumInv et CodeLog n’apparaissent dans aucun membre droit : ils font partie de toute clé.',
          'Fermeture de (NumInv, CodeLog) : on part de NumInv, CodeLog ; on ajoute DateInstall, puis NomLog et Editeur. Tous les attributs sont atteints.',
          'Ni NumInv seul ni CodeLog seul n’atteignent DateInstall : la clé (NumInv, CodeLog) est minimale.',
        ],
        conclusion: 'La clé de INSTALLATION est (NumInv, CodeLog).',
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Armstrong',
          stepTitle: 'Les trois axiomes d’Armstrong',
          paragraphText:
            "• **Réflexivité** : si Y ⊆ X, alors X → Y.\n" +
            "• **Augmentation** : X → Y donne XZ → YZ.\n" +
            "• **Transitivité** : X → Y et Y → Z donnent X → Z.",
          visualSchema: FIG.armstrong,
          exercise: qcm(
            `${C4}_p2_q1`,
            "On sait que NumInv → IdSalle et IdSalle → CodeBat. Quel axiome permet d’écrire NumInv → CodeBat ?",
            ['La transitivité', 'La réflexivité', 'L’augmentation', 'La décomposition'],
            0,
            'X → Y et Y → Z donnent X → Z : c’est la transitivité.',
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Union',
          stepTitle: 'Les règles dérivées',
          paragraphText:
            "• **Union** : X → Y et X → Z donnent X → YZ.\n" +
            "• **Décomposition** : X → YZ donne X → Y et X → Z.\n" +
            "• **Pseudo-transitivité** : X → Y et YW → Z donnent XW → Z.",
          exercise: trou(
            `${C4}_p2_q2`,
            "De Matricule → Nom et Matricule → Specialite, la règle d’___ donne Matricule → Nom, Specialite.",
            ['union', 'augmentation', 'réflexivité', 'intégrité'],
            0,
            'Deux DF de même membre gauche se réunissent : c’est la règle d’union.',
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Augmentation',
          stepTitle: 'Appliquer l’augmentation',
          paragraphText:
            "**Augmentation** : on ajoute le **même** attribut des deux côtés.\n" +
            "• De IdSalle → CodeBat, on tire (IdSalle, Etage) → (CodeBat, Etage).",
          exercise: qcm(
            `${C4}_p2_q3`,
            "De la DF IdSalle → CodeBat, que donne l’augmentation par l’attribut Etage ?",
            ['IdSalle, Etage → CodeBat, Etage', 'CodeBat → IdSalle', 'Etage → CodeBat', 'IdSalle → Etage'],
            0,
            'L’augmentation ajoute Etage à gauche et à droite : IdSalle, Etage → CodeBat, Etage.',
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Couverture',
          stepTitle: 'Fermeture et couverture minimale',
          paragraphText:
            "• **F⁺** : toutes les DF déduites de F par les axiomes.\n" +
            "• **Couverture minimale** : un seul attribut à droite, un membre gauche irréductible, aucune DF superflue.",
          visualSchema: FIG.couverture,
          exercise: vraiFaux(
            `${C4}_p2_q4`,
            "Vrai ou faux : dans une couverture minimale, une dépendance fonctionnelle peut avoir deux attributs dans son membre droit.",
            false,
            'Faux : dans une couverture minimale, chaque membre droit ne contient qu’un seul attribut.',
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Fermeture',
          stepTitle: 'Calculer la fermeture d’attributs',
          paragraphText:
            "Pour calculer **X⁺** :\n" +
            "• partir de X ;\n" +
            "• ajouter le membre droit de chaque DF dont le membre gauche est **déjà atteint** ;\n" +
            "• recommencer jusqu’à ce que plus rien ne s’ajoute.",
          visualSchema: FIG.fermetureAttr,
          exercise: qcm(
            `${C4}_p2_q5`,
            "Relation R(A, B, C, D) avec les DF : A → B, B → C, C → D. Quels attributs contient la fermeture A⁺ ?",
            ['A, B, C et D', 'A et B seulement', 'A seulement', 'B, C et D, sans A'],
            0,
            'On part de A ; A → B ajoute B, B → C ajoute C, C → D ajoute D. A⁺ contient A, B, C et D : A est une clé de R.',
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Clé',
          stepTitle: 'Trouver la clé avec les DF',
          paragraphText:
            "• Un attribut absent de **tous** les membres droits est dans **toute** clé.\n" +
            "• X est une clé si X⁺ contient tous les attributs et qu’aucune partie de X ne suffit.",
          exercise: qcm(
            `${C4}_p2_q6`,
            "Relation INSTALLATION(NumInv, CodeLog, DateInstall, NomLog) avec les DF : (NumInv, CodeLog) → DateInstall et CodeLog → NomLog. Quelle est la clé ?",
            ['(NumInv, CodeLog)', 'NumInv seul', 'CodeLog seul', '(CodeLog, NomLog)'],
            0,
            'NumInv et CodeLog ne sont déterminés par rien : ils sont dans la clé, et leur fermeture atteint DateInstall et NomLog.',
          ),
        },
        relierStep(
          7,
          'les axiomes et la fermeture',
          'Associe chaque propriété à son énoncé.',
          relier(
            `${C4}_p2_q7`,
            'Relie chaque propriété à son énoncé.',
            [
              ['Réflexivité', 'X → partie de X'],
              ['Augmentation', 'X → Y donne XZ → YZ'],
              ['Transitivité', 'X → Y, Y → Z donc X → Z'],
              ['Fermeture F⁺', 'toutes les DF déduites'],
            ],
            'Les trois axiomes d’Armstrong engendrent la fermeture F⁺.',
          ),
        ),
      ],
    }),
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C4}_p3`,
      order: 3,
      title: 'Anomalies, 1FN et 2FN',
      summary:
        'Repérer les anomalies de modification, d’insertion et de suppression, vérifier la première forme normale, et mettre une relation en deuxième forme normale en sortant les dépendances partielles.',
      conceptExplanation:
        "Une relation mal construite répète l’information. Dans FICHE(NumInv, TypeEq, IdSalle, NomSalle, NomBat), le nom de la salle 2 et de son bâtiment sont recopiés à chaque équipement. Trois anomalies en découlent. Anomalie de modification : pour renommer la salle 2, il faut changer toutes ses lignes ; en oublier une crée une incohérence. Anomalie d’insertion : une salle sans équipement ne peut pas être enregistrée, faute de NumInv. Anomalie de suppression : retirer le dernier équipement d’une salle fait perdre le nom de la salle. La normalisation supprime ces anomalies et la redondance.\n\n" +
        "Première forme normale (1FN) : tout attribut est atomique ; à l’intersection d’une ligne et d’une colonne, une seule valeur. POSTE(NumInv, Logiciels) avec « Word, Excel, VLC » dans une cellule n’est pas en 1FN : on écrit une ligne par logiciel. Les tables d’un SGBD relationnel sont nativement en 1FN.\n\n" +
        "Deuxième forme normale (2FN) : la relation est en 1FN et tout attribut qui n’appartient pas à la clé primaire dépend de toute la clé (DF élémentaire), pas d’une partie seulement. Le problème ne peut donc venir que d’une clé composée : une relation en 1FN dont la clé a un seul attribut est forcément en 2FN.\n\n" +
        "Exemple : INSTALLATION(NumInv, CodeLog, DateInstall, NomLog), clé (NumInv, CodeLog), avec CodeLog → NomLog. NomLog dépend d’une partie de la clé : la relation n’est pas en 2FN (le nom du logiciel est répété à chaque installation). On décompose : LOGICIEL(CodeLog, NomLog) et INSTALLATION(NumInv, `#CodeLog`, DateInstall), clé (NumInv, CodeLog). Une jointure sur CodeLog retrouve la relation de départ.",
      keyRule:
        'Anomalies de modification, d’insertion et de suppression viennent de la redondance ; 1FN = une valeur par cellule ; 2FN = 1FN + chaque attribut non clé dépend de toute la clé ; on sort l’attribut avec son déterminant dans une nouvelle relation.',
      workedExample: {
        title: 'Normaliser une relation de prêts',
        statement:
          "PRET(NumInv, Matricule, DatePret, NomTech, TypeEq), clé (NumInv, Matricule, DatePret), avec Matricule → NomTech et NumInv → TypeEq. Mettre en 2FN.",
        methodSteps: [
          'La relation est en 1FN : chaque cellule contient une valeur.',
          'NomTech dépend de Matricule seul et TypeEq de NumInv seul : deux dépendances partielles, la relation n’est pas en 2FN.',
          'On sort chaque attribut avec son déterminant : TECHNICIEN(Matricule, NomTech), EQUIPEMENT(NumInv, TypeEq), et il reste PRET(`#NumInv`, `#Matricule`, DatePret).',
        ],
        conclusion: 'Trois relations en 2FN : TECHNICIEN, EQUIPEMENT et PRET, reliées par les clés étrangères NumInv et Matricule.',
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'exemple',
          stepBadge: 'Exemple',
          stepTheme: 'Redondance',
          stepTitle: 'Une relation qui se répète',
          paragraphText:
            "Dans **FICHE**, le nom de la salle et du bâtiment sont recopiés à **chaque** équipement.\n" +
            "• Renommer la salle 2 oblige à changer **toutes** ses lignes.\n" +
            "• En oublier une crée une **incohérence**.",
          visualSchema: FIG.fiche,
          exercise: qcm(
            `${C4}_p3_q1`,
            "Relation FICHE(NumInv, TypeEq, IdSalle, NomSalle) : la salle 2, nommée « TP 1 », apparaît sur 30 lignes. On la renomme « TP Réseaux » sur une seule ligne. Quelle anomalie se produit ?",
            ['Une anomalie de modification', 'Une anomalie d’insertion', 'Une anomalie de suppression', 'Aucune anomalie'],
            0,
            'La même information est stockée 30 fois ; la modifier partiellement rend la base incohérente : c’est une anomalie de modification.',
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Anomalies',
          stepTitle: 'Les trois anomalies de mise à jour',
          paragraphText:
            "• **Modification** : changer une information sur plusieurs lignes.\n" +
            "• **Insertion** : impossible d’enregistrer sans une autre donnée.\n" +
            "• **Suppression** : effacer une ligne fait perdre une autre information.",
          visualSchema: FIG.anomalies,
          exercise: trou(
            `${C4}_p3_q2`,
            "Dans FICHE(NumInv, TypeEq, IdSalle, NomSalle), supprimer le dernier équipement de la salle 7 fait perdre le nom de la salle 7 : c’est une anomalie de ___.",
            ['suppression', 'modification', 'insertion', 'domaine'],
            0,
            'Effacer une ligne fait disparaître une autre information (le nom de la salle) : anomalie de suppression.',
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: '1FN',
          stepTitle: 'La première forme normale',
          paragraphText:
            "**1FN** : tout attribut est **atomique**.\n" +
            "• Une seule valeur à l’intersection d’une ligne et d’une colonne.\n" +
            "• Une liste de logiciels dans une cellule : une ligne par logiciel.",
          visualSchema: FIG.fn1,
          exercise: qcm(
            `${C4}_p3_q3`,
            "Une table POSTE(NumInv, Logiciels) contient la ligne : PC001 et, dans la colonne Logiciels, « Word, Excel, VLC ». Est-elle en 1FN ?",
            [
              'Non : une cellule contient plusieurs valeurs',
              'Oui : elle a une clé primaire',
              'Oui : toutes les valeurs sont du texte',
              'Non : il lui manque une clé étrangère',
            ],
            0,
            'La cellule Logiciels contient trois valeurs : l’attribut n’est pas atomique, la table n’est pas en 1FN.',
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: '2FN',
          stepTitle: 'La deuxième forme normale',
          paragraphText:
            "**2FN** : 1FN, et chaque attribut **non clé** dépend de **toute** la clé primaire.\n" +
            "• Le problème ne peut venir que d’une clé **composée**.\n" +
            "• Clé à un seul attribut et 1FN : la 2FN est acquise.",
          exercise: vraiFaux(
            `${C4}_p3_q4`,
            "Vrai ou faux : une relation en 1FN dont la clé primaire ne contient qu’un seul attribut est forcément en 2FN.",
            true,
            'Vrai : avec une clé d’un seul attribut, aucun attribut ne peut dépendre d’une partie stricte de la clé.',
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'exemple',
          stepBadge: 'Exemple',
          stepTheme: 'Dépendance partielle',
          stepTitle: 'Repérer une dépendance partielle',
          paragraphText:
            "INSTALLATION(NumInv, CodeLog, DateInstall, NomLog), clé (NumInv, CodeLog) :\n" +
            "• DateInstall dépend de **toute** la clé : correct ;\n" +
            "• NomLog dépend de **CodeLog seul** : pas en 2FN.",
          visualSchema: FIG.fn2,
          exercise: qcm(
            `${C4}_p3_q5`,
            "INSTALLATION(NumInv, CodeLog, DateInstall, NomLog) a pour clé (NumInv, CodeLog), avec la DF CodeLog → NomLog. Pourquoi n’est-elle pas en 2FN ?",
            [
              'NomLog dépend d’une partie de la clé seulement',
              'DateInstall dépend de toute la clé',
              'Elle n’a pas de clé primaire',
              'Une cellule contient une liste',
            ],
            0,
            'NomLog est déterminé par CodeLog, une partie de la clé : c’est une dépendance partielle, interdite en 2FN.',
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Décomposer',
          stepTitle: 'Décomposer pour obtenir la 2FN',
          paragraphText:
            "On **sort** l’attribut avec son **déterminant** dans une nouvelle relation :\n" +
            "• LOGICIEL(CodeLog, NomLog) ;\n" +
            "• INSTALLATION(NumInv, `#CodeLog`, DateInstall), clé (NumInv, CodeLog).\n" +
            "La jointure sur CodeLog retrouve tout.",
          visualSchema: FIG.fn2tables,
          exercise: qcm(
            `${C4}_p3_q6`,
            "Comment décomposer INSTALLATION(NumInv, CodeLog, DateInstall, NomLog), de clé (NumInv, CodeLog), avec CodeLog → NomLog, pour obtenir la 2FN ?",
            [
              'LOGICIEL(CodeLog, NomLog) et INSTALLATION(NumInv, CodeLog, DateInstall)',
              'Supprimer l’attribut NomLog',
              'INSTALLATION(NumInv, NomLog) et LOGICIEL(CodeLog, DateInstall)',
              'Ajouter NomLog à la clé',
            ],
            0,
            'NomLog part avec son déterminant CodeLog ; CodeLog reste dans INSTALLATION comme clé étrangère, aucune information n’est perdue.',
          ),
        },
        relierStep(
          7,
          'les anomalies et la 1FN',
          'Associe chaque notion à sa description.',
          relier(
            `${C4}_p3_q7`,
            'Relie chaque notion à sa description.',
            [
              ['Modification', 'changer N lignes pour 1 fait'],
              ['Insertion', 'impossible sans autre donnée'],
              ['Suppression', 'perte d’une autre information'],
              ['1FN', 'une seule valeur par cellule'],
            ],
            'Les trois anomalies viennent de la redondance ; la 1FN impose des valeurs atomiques.',
          ),
        ),
      ],
    }),
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C4}_p4`,
      order: 4,
      title: 'La 3FN et la démarche de normalisation',
      summary:
        'Mettre une relation en troisième forme normale en sortant les dépendances transitives, vérifier qu’une décomposition est sans perte, situer la forme de Boyce-Codd et suivre la démarche complète.',
      conceptExplanation:
        "Troisième forme normale (3FN) : la relation est en 2FN et il n’existe aucune DF entre deux attributs qui ne font pas partie de la clé ; autrement dit, chaque attribut non clé dépend directement de la clé, sans transitivité.\n\n" +
        "Exemple : EQUIPEMENT(NumInv, TypeEq, IdSalle, NomSalle), clé NumInv, avec IdSalle → NomSalle. La clé n’a qu’un attribut, la relation est donc en 2FN ; mais NomSalle dépend de IdSalle, un attribut non clé : NumInv → NomSalle est transitive et la relation n’est pas en 3FN. On décompose : SALLE(IdSalle, NomSalle) et EQUIPEMENT(NumInv, TypeEq, `#IdSalle`).\n\n" +
        "Même raisonnement pour AVION(Immat, TypeAvion, NomConst), clé Immat, avec TypeAvion → NomConst : la relation est en 2FN (clé simple) mais pas en 3FN ; on la décompose en AVION(Immat, `#TypeAvion`) et TYPE(TypeAvion, NomConst). Attention : une DF transitive viole la 3FN, pas la 2FN.\n\n" +
        "Une bonne décomposition est sans perte : la jointure des relations obtenues sur l’attribut commun redonne exactement la relation de départ. Elle conserve aussi les DF : chacune se retrouve dans une des relations.\n\n" +
        "Les formes normales s’emboîtent : 3FN implique 2FN qui implique 1FN. Au-dessus, la forme normale de Boyce-Codd (FNBC) exige que tout déterminant soit une clé candidate. En entreprise, on vise la 3FN ; on dénormalise parfois volontairement pour accélérer certaines lectures, en connaissant le prix (redondance à surveiller).\n\n" +
        "Démarche : lister les DF à partir des règles de gestion ; trouver la clé par la fermeture ; vérifier la 1FN ; sortir les dépendances partielles (2FN) ; sortir les dépendances transitives (3FN) ; vérifier la jointure sans perte.",
      keyRule:
        '3FN = 2FN + aucune DF entre attributs non clés ; on sort le dépendant transitif avec son déterminant, qui reste comme clé étrangère ; décomposition sans perte = la jointure redonne la relation ; FNBC = tout déterminant est une clé candidate.',
      workedExample: {
        title: 'Normaliser TICKET jusqu’en 3FN',
        statement:
          "TICKET(IdTicket, DateOuv, NumInv, TypeEq, IdSalle), clé IdTicket, avec IdTicket → DateOuv, IdTicket → NumInv, NumInv → TypeEq, NumInv → IdSalle. Mettre en 3FN.",
        methodSteps: [
          'Clé simple IdTicket et valeurs atomiques : la relation est en 1FN et en 2FN.',
          'NumInv → TypeEq et NumInv → IdSalle sont des DF entre attributs non clés : TypeEq et IdSalle dépendent transitivement de IdTicket. Pas en 3FN.',
          'On sort NumInv avec ses dépendants : EQUIPEMENT(NumInv, TypeEq, IdSalle) ; il reste TICKET(IdTicket, DateOuv, `#NumInv`).',
        ],
        conclusion: 'TICKET(IdTicket, DateOuv, `#NumInv`) et EQUIPEMENT(NumInv, TypeEq, IdSalle) sont en 3FN ; la jointure sur NumInv redonne la relation de départ.',
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: '3FN',
          stepTitle: 'La troisième forme normale',
          paragraphText:
            "**3FN** : 2FN, et **aucune DF** entre deux attributs **non clés**.\n" +
            "• Chaque attribut non clé dépend **directement** de la clé.\n" +
            "• IdSalle → NomSalle dans EQUIPEMENT : pas en 3FN.",
          visualSchema: FIG.fn3,
          exercise: qcm(
            `${C4}_p4_q1`,
            "EQUIPEMENT(NumInv, TypeEq, IdSalle, NomSalle) a pour clé NumInv, avec la DF IdSalle → NomSalle. Quelle forme normale n’est pas respectée ?",
            ['La 3FN', 'La 1FN', 'La 2FN', 'Aucune : elle est en 3FN'],
            0,
            'La clé est simple, donc la 2FN est acquise ; mais IdSalle → NomSalle relie deux attributs non clés : la 3FN est violée.',
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Décomposer',
          stepTitle: 'Décomposer pour obtenir la 3FN',
          paragraphText:
            "On sort le dépendant transitif **avec son déterminant** :\n" +
            "• SALLE(IdSalle, NomSalle) ;\n" +
            "• EQUIPEMENT(NumInv, TypeEq, `#IdSalle`).\n" +
            "Le déterminant reste dans la relation de départ comme **clé étrangère**.",
          visualSchema: FIG.fn3tables,
          exercise: trou(
            `${C4}_p4_q2`,
            "Pour mettre EQUIPEMENT(NumInv, TypeEq, IdSalle, NomSalle) en 3FN, on crée SALLE(IdSalle, NomSalle), et IdSalle reste dans EQUIPEMENT comme clé ___.",
            ['étrangère', 'primaire', 'candidate', 'calculée'],
            0,
            'IdSalle devient la clé primaire de SALLE et reste dans EQUIPEMENT comme clé étrangère : la jointure retrouve NomSalle.',
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: '2FN ou 3FN',
          stepTitle: 'Transitive ne veut pas dire partielle',
          paragraphText:
            "• **Partielle** (un attribut dépend d’une partie de la clé) : viole la **2FN**.\n" +
            "• **Transitive** (un attribut dépend d’un attribut non clé) : viole la **3FN**.\n" +
            "Avec une clé simple, seule la 3FN peut être violée.",
          exercise: qcm(
            `${C4}_p4_q3`,
            "AVION(Immat, TypeAvion, NomConst) a pour clé Immat, avec la DF TypeAvion → NomConst. Quelle affirmation est exacte ?",
            [
              'Elle est en 2FN mais pas en 3FN',
              'Elle n’est pas en 2FN',
              'Elle est en 3FN',
              'Elle n’est pas en 1FN',
            ],
            0,
            'La clé est simple : pas de dépendance partielle, la 2FN est acquise. TypeAvion → NomConst est une DF entre attributs non clés : la 3FN est violée.',
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Sans perte',
          stepTitle: 'Une décomposition sans perte',
          paragraphText:
            "Une bonne décomposition :\n" +
            "• est **sans perte** : la jointure sur l’attribut commun redonne exactement la relation de départ ;\n" +
            "• **conserve les DF** : chacune se retrouve dans une relation.",
          exercise: vraiFaux(
            `${C4}_p4_q4`,
            "Vrai ou faux : une bonne décomposition permet de retrouver la relation de départ par une jointure sur l’attribut commun.",
            true,
            'Vrai : c’est la décomposition sans perte. Par exemple, SALLE et EQUIPEMENT joints sur IdSalle redonnent la relation initiale.',
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Niveaux',
          stepTitle: 'Les formes normales s’emboîtent',
          paragraphText:
            "• 3FN ⇒ 2FN ⇒ 1FN.\n" +
            "• **FNBC** (Boyce-Codd) : tout déterminant est une clé candidate ; elle est plus exigeante que la 3FN.\n" +
            "• En pratique, on vise la **3FN**.",
          visualSchema: FIG.formes,
          exercise: qcm(
            `${C4}_p4_q5`,
            "Une relation est en 3FN. Que peut-on affirmer à coup sûr ?",
            [
              'Elle est aussi en 1FN et en 2FN',
              'Elle est forcément en forme de Boyce-Codd',
              'Elle n’a qu’un seul attribut',
              'Elle n’a aucune clé étrangère',
            ],
            0,
            'Chaque forme normale exige la précédente : 3FN implique 2FN et 1FN. La FNBC est plus exigeante et n’est pas garantie.',
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Démarche',
          stepTitle: 'La démarche complète',
          paragraphText:
            "1. Lister les **DF** (règles de gestion).\n" +
            "2. Trouver la **clé** (fermeture).\n" +
            "3. Vérifier la 1FN, puis sortir les dépendances **partielles** (2FN) et **transitives** (3FN).\n" +
            "4. Vérifier la jointure **sans perte**.",
          visualSchema: FIG.demarche,
          exercise: trou(
            `${C4}_p4_q6`,
            "Avant de vérifier les formes normales d’une relation, il faut lister ses dépendances fonctionnelles puis déterminer sa ___.",
            ['clé', 'cardinalité', 'extension', 'taille'],
            0,
            'Les formes normales se définissent par rapport à la clé : sans clé, on ne peut pas parler de dépendance partielle ou transitive.',
          ),
        },
        relierStep(
          7,
          'les formes normales',
          'Associe chaque forme normale à sa condition.',
          relier(
            `${C4}_p4_q7`,
            'Relie chaque forme normale à ce qu’elle exige.',
            [
              ['1FN', 'des valeurs atomiques'],
              ['2FN', 'tout dépend de toute la clé'],
              ['3FN', 'pas de DF entre non-clés'],
              ['FNBC', 'tout déterminant est clé'],
            ],
            '1FN : atomicité ; 2FN : pas de dépendance partielle ; 3FN : pas de dépendance transitive ; FNBC : tout déterminant est une clé candidate.',
          ),
        ),
      ],
    }),
  ],
};
