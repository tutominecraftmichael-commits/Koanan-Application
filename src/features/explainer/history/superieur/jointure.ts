import { lesson, q, say, type TableSpec, type Tone } from '../types';

const FOOT: TableSpec = { id: 'foot', title: 'FOOT', head: ['Nom'], rows: [['Fatou'], ['Jean'], ['Paul'], ['Rokia']] };
const DANSE: TableSpec = { id: 'danse', title: 'DANSE', head: ['Nom'], rows: [['Jean'], ['Inès'], ['Rokia']], tone: 'orange' };
const mark = (t: TableSpec, m: Record<string, Tone>): TableSpec => ({ ...t, mark: m });

const EQUIPEMENT: TableSpec = { id: 'eq', title: 'ÉQUIPEMENT', head: ['Nom', 'Salle'], rows: [['Routeur', 'S1'], ['Écran', 'S2']] };
const SALLE: TableSpec = { id: 'sa', title: 'SALLE', head: ['IdSalle', 'Étage', 'Places'], rows: [['S1', '1', '40'], ['S2', '3', '25']], tone: 'orange' };
const PRODUIT: TableSpec = { id: 'pr', title: 'PRODUIT', head: ['Nom', 'Salle', 'IdSalle', 'Étage', 'Places'], rows: [['Routeur', 'S1', 'S1', '1', '40'], ['Routeur', 'S1', 'S2', '3', '25'], ['Écran', 'S2', 'S1', '1', '40'], ['Écran', 'S2', 'S2', '3', '25']], tone: 'violet' };
const JOINTURE: TableSpec = { id: 'jo', title: 'JOINTURE', head: ['Nom', 'Salle', 'IdSalle', 'Étage', 'Places'], rows: [['Routeur', 'S1', 'S1', '1', '40'], ['Écran', 'S2', 'S2', '3', '25']], tone: 'vert' };

export default lesson({
  title: 'Croiser deux tables',
  question: 'Comment réunir des informations rangées dans deux tables ?',
  beats: [
    say('Deux clubs tiennent chacun leur liste. Certains élèves sont dans **les deux**. Comment croiser ces deux listes ?', {
      top: 'Deux listes',
      table: { tables: [[FOOT, DANSE]] },
    }),
    say('L’**union** réunit tout le monde, **sans doublon**. Jean et Rokia sont dans les deux listes, mais ils n’apparaissent qu’**une fois**.', {
      top: 'L’union',
      table: { tables: [[mark(FOOT, { 1: 'jaune', 3: 'jaune' }), mark(DANSE, { 0: 'jaune', 2: 'jaune' })], [{ id: 'un', title: 'UNION', head: ['Nom'], rows: [['Fatou'], ['Jean'], ['Paul'], ['Rokia'], ['Inès']], tone: 'vert', mark: { 1: 'jaune', 3: 'jaune' } }]], op: '∪' },
    }),
    q(0),
    say('L’**intersection** ne garde que ceux qui sont dans les **deux** listes à la fois : Jean et Rokia.', {
      top: 'L’intersection',
      table: { tables: [[mark(FOOT, { 1: 'vert', 3: 'vert' }), mark(DANSE, { 0: 'vert', 2: 'vert' })], [{ id: 'in', title: 'INTERSECTION', head: ['Nom'], rows: [['Jean'], ['Rokia']], tone: 'vert' }]], op: '∩' },
    }),
    q(1),
    say('La **différence** garde ceux de la première liste qui ne sont **pas** dans la seconde. Foot moins danse : il reste Fatou et Paul.', {
      top: 'Foot moins danse',
      table: { tables: [[mark(FOOT, { 1: 'gris', 3: 'gris' }), DANSE], [{ id: 'd1', title: 'DIFFÉRENCE', head: ['Nom'], rows: [['Fatou'], ['Paul']], tone: 'vert' }]], op: '−' },
    }),
    say('Attention au **sens** ! Danse moins foot, c’est une autre question. Cette fois, il ne reste qu’**Inès**.', {
      top: 'Danse moins foot',
      table: { tables: [[mark(DANSE, { 0: 'gris', 2: 'gris' }), FOOT], [{ id: 'd2', title: 'DIFFÉRENCE', head: ['Nom'], rows: [['Inès']], tone: 'vert' }]], op: '−' },
    }),
    q(2),
    say('Autre problème. À quel **étage** se trouve le routeur ? La salle est dans une table, l’étage dans une autre. Il faut les **croiser**.', {
      top: 'Où est le routeur ?',
      table: { tables: [[mark(EQUIPEMENT, { '0,1': 'violet' }), mark(SALLE, { '0,0': 'violet', '0,1': 'vert' })]] },
    }),
    say('D’abord le **produit cartésien** : chaque ligne de la première table rencontre **toutes** les lignes de la seconde.', {
      top: 'Tout le monde rencontre tout le monde',
      table: { tables: [[EQUIPEMENT, SALLE], [PRODUIT]], op: '×' },
    }),
    say('Les lignes se **multiplient** : 2 fois 2, soit 4. Les colonnes s’**ajoutent** : 2 plus 3, soit 5.', {
      top: 'Lignes × lignes, colonnes + colonnes',
      table: { tables: [[EQUIPEMENT, SALLE], [PRODUIT]], op: '×', note: 'Lignes : 2 × 2 = 4 · Colonnes : 2 + 3 = 5' },
    }),
    q(3),
    say('Mais regarde : le routeur est en S1, et une ligne le met face à la salle S2. C’est **absurde**. On garde seulement les lignes où les salles sont **égales**.', {
      top: 'Salle = IdSalle',
      table: { tables: [[mark(PRODUIT, { 0: 'vert', 1: 'gris', 2: 'gris', 3: 'vert' })]] },
    }),
    say('Voilà la **jointure** : un produit cartésien, puis un tri par la condition. On lit enfin la réponse : le routeur est au **premier étage**.', {
      top: 'La jointure',
      table: { tables: [[mark(PRODUIT, { 0: 'vert', 1: 'gris', 2: 'gris', 3: 'vert' })], [mark(JOINTURE, { '0,3': 'vert' })]] },
    }),
    q(4),
    say('Et un équipement en **stock** ? Il n’a pas de salle : sa case est vide, elle vaut **NULL**. Elle n’est égale à rien, donc sa ligne **disparaît**.', {
      top: 'La ligne sans salle',
      table: { tables: [[{ ...EQUIPEMENT, rows: [...EQUIPEMENT.rows, ['Clavier', 'NULL']], mark: { 2: 'rouge' } }, SALLE], [JOINTURE]] },
    }),
    q(5),
  ],
  keep: [
    ['Union', 'tout le monde, sans doublon', 'bleu'],
    ['Intersection', 'ceux des deux tables à la fois', 'vert'],
    ['Différence', 'dans la 1re, pas dans la 2e : le sens compte', 'orange'],
    ['Produit', 'lignes × lignes, colonnes + colonnes', 'violet'],
    ['Jointure', 'produit, puis condition ; NULL disparaît', 'rouge'],
  ],
});
