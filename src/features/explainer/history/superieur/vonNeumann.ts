import { lesson, pick, q, say, type FlowPatch } from '../types';

/** Le processeur et la mémoire, toujours à la même place. */
const MACHINE: NonNullable<FlowPatch['nodes']> = [
  { id: 'co', x: 52, y: 0, txt: 'CO', label: 'Compteur ordinal', tone: 'orange' },
  { id: 'ri', x: 52, y: 100, txt: 'RI', label: 'Instruction en cours', tone: 'violet' },
  { id: 'uc', x: 0, y: 0, txt: 'UC', label: 'Commande', tone: 'bleu' },
  { id: 'ual', x: 0, y: 100, txt: 'UAL', label: 'Calculs', tone: 'vert' },
];
const ZONE: NonNullable<FlowPatch['zones']> = [['Processeur', 0, 0, 52, 100, 'bleu']];
const MEM = { id: 'mem', x: 100, y: 50, icon: 'livre' as const, label: 'Mémoire', tone: 'turquoise' as const, k: 1.25 };

export default lesson({
  title: 'L’architecture de von Neumann',
  question: 'Comment un ordinateur exécute-t-il un programme ?',
  beats: [
    say('Un processeur ne sait faire que des choses **très simples** : lire, additionner, ranger. Mais il en fait des **milliards** par seconde. Suivons-en une.', {
      top: 'À l’intérieur de la machine',
      flow: { clear: true, nodes: [{ id: 'p', x: 0, y: 50, icon: 'puce', label: 'Le processeur', tone: 'vert', k: 1.4 }, { id: 'm', x: 100, y: 50, icon: 'livre', label: 'La mémoire', tone: 'turquoise', k: 1.4 }], links: [{ from: 'm', to: 'p', tone: 'turquoise', by: 'papier', n: 3 }, { from: 'p', to: 'm', tone: 'vert', by: 'coche', n: 2 }] },
    }),
    say('Première idée de **von Neumann** : le programme est rangé dans la **même mémoire** que les données. Tout y est écrit en **binaire**.', {
      top: 'Une seule mémoire',
      table: { tables: [[{ id: 'm', title: 'MÉMOIRE', head: ['Adresse', 'Contenu', 'C’est…'], rows: [['100', 'lire 200', 'du programme'], ['101', 'ajouter 201', 'du programme'], ['102', 'ranger en 202', 'du programme'], ['200', '7', 'une donnée'], ['201', '5', 'une donnée']], tone: 'turquoise', mark: { 0: 'violet', 1: 'violet', 2: 'violet', 3: 'vert', 4: 'vert' } }]] },
    }),
    q(0),
    say('Ouvrons le processeur. L’**unité de commande** dirige. L’unité arithmétique et logique, l’**UAL**, fait les **calculs**.', {
      top: 'Dans le processeur',
      flow: { clear: true, nodes: [MACHINE[2], MACHINE[3], MEM], zones: ZONE, links: [{ from: 'uc', to: 'ual', label: 'ordre' }] },
    }),
    say('Deux registres l’aident. Le **compteur ordinal** garde l’**adresse** de la prochaine instruction. Le registre d’instruction garde l’instruction **en cours**.', {
      top: 'Deux petites mémoires',
      flow: { clear: true, nodes: [...MACHINE, MEM], zones: ZONE },
    }),
    q(1),
    say('Le processeur parle à la mémoire par des **bus**. Le bus d’**adresses** dit quelle case. Le bus de **données** transporte le contenu.', {
      top: 'Les bus',
      flow: { clear: true, nodes: [{ id: 'p', x: 0, y: 50, icon: 'puce', label: 'Processeur', tone: 'vert', k: 1.4 }, { id: 'm', x: 100, y: 50, icon: 'livre', label: 'Mémoire', tone: 'turquoise', k: 1.4 }], links: [{ from: 'p', to: 'm', tone: 'orange', w: 5, pay: 'case 100', label: 'bus d’adresses' }, { from: 'm', to: 'p', tone: 'turquoise', w: 5, pay: 'lire 200', label: 'bus de données' }] },
    }),
    say('Avec **un fil** d’adresse, on désigne 2 cases. Avec **deux fils**, 4 cases. Avec trois, 8 cases : chaque fil **double** le nombre de cases.', {
      top: 'Chaque fil double',
      table: { tables: [[{ id: 'f', head: ['Fils d’adresse', 'Cases possibles'], rows: [['1', '2'], ['2', '4'], ['3', '8'], ['10', '1 024']], tone: 'orange' }]], note: 'n fils : 2ⁿ cases' },
    }),
    q(2),
    say('Lançons le programme. **Recherche** : le compteur contient **100**. Le processeur lit la case 100 et met l’instruction dans son registre.', {
      top: '1. Recherche',
      flow: { clear: true, nodes: [...MACHINE.map((n) => ({ ...n, ...(n.id === 'co' ? { val: '100', hot: true } : {}) })), MEM], zones: ZONE, links: [{ from: 'co', to: 'mem', tone: 'orange', pay: '100' }, { from: 'mem', to: 'ri', tone: 'violet', pay: 'lire 200' }] },
    }),
    say('Aussitôt, le compteur passe à **101**. Il est déjà prêt pour l’instruction **suivante**.', {
      top: 'Le compteur avance',
      flow: { nodes: [{ id: 'co', val: '101', k: 1.25 }], unlink: ['*'] },
    }),
    say('**Décodage** : l’unité de commande lit l’instruction et comprend ce qu’il faut faire.', {
      top: '2. Décodage',
      flow: { nodes: [{ id: 'co', k: 1, hot: false }, { id: 'uc', hot: true, k: 1.2 }], links: [{ from: 'ri', to: 'uc', tone: 'violet', by: 'papier', n: 1 }] },
    }),
    say('**Exécution** : l’UAL ou la mémoire fait le travail. Puis le cycle **recommence** avec l’instruction suivante, encore et encore.', {
      top: '3. Exécution',
      flow: { nodes: [{ id: 'uc', k: 1, hot: false }, { id: 'ual', k: 1.25, hot: true }], unlink: ['*'], links: [{ from: 'uc', to: 'ual', tone: 'vert', by: 'eclair', n: 1 }, { from: 'mem', to: 'ual', tone: 'turquoise', pay: '7' }] },
    }),
    q(3),
    say('Coupure de courant ! La **RAM**, très rapide, **oublie tout**. La **ROM** et le disque, eux, gardent leur contenu.', {
      top: 'Qui se souvient ?',
      flow: { clear: true, nodes: [{ id: 'e', x: 50, y: 0, icon: 'eclair', label: 'Courant coupé', tone: 'rouge', k: 1.1 }, { id: 'r', x: 0, y: 100, txt: 'RAM', label: 'RAM', sub: 'tout est perdu', tone: 'rouge', dim: true, k: 1.15 }, { id: 'o', x: 50, y: 100, txt: 'ROM', label: 'ROM', sub: 'programme de démarrage', tone: 'vert', k: 1.15 }, { id: 'd', x: 100, y: 100, icon: 'serveur', label: 'Disque', sub: 'tes fichiers', tone: 'vert', k: 1.15 }], links: [{ from: 'e', to: 'r', cut: true }, { from: 'e', to: 'o', cut: true }, { from: 'e', to: 'd', cut: true }] },
    }),
    pick('Tu écris un devoir et tu n’as **pas encore enregistré**. Où est ton texte ? Touche la bonne mémoire.', 'r', ['o', 'd'], {
      top: 'Où est ton texte ?',
      flow: { out: ['e'], nodes: [{ id: 'r', x: 0, y: 50, sub: '', dim: false, tone: 'bleu' }, { id: 'o', x: 50, y: 50, sub: '', tone: 'bleu' }, { id: 'd', x: 100, y: 50, sub: '', tone: 'bleu' }] },
    }),
    q(4),
    say('Dernier piège : un kilo-octet vaut **1 024** octets, et non 1 000. Et un **mot** mémoire peut occuper **plusieurs** octets.', {
      top: 'Compter en puissances de 2',
      boxes: { rows: [[['1 octet', '8 bits', 'gris'], ['1 Ko', '1 024 octets', 'bleu']], [['1 Mo', '1 024 Ko', 'violet'], ['1 mot de 16 bits', '2 octets', 'orange']]] },
    }),
    say('Exemple : **8 Ko**, c’est 8 fois 1 024, soit **8 192 octets**. Avec des mots de **2 octets**, on divise par 2 : cela fait **4 096 mots**.', {
      top: 'Combien de mots ?',
      flow: { clear: true, nodes: [{ id: 'a', x: 0, y: 50, txt: '8 Ko', label: 'Capacité', k: 1.25 }, { id: 'b', x: 50, y: 50, icon: 'livre', label: '8 192 octets', tone: 'violet', k: 1.25 }, { id: 'c', x: 100, y: 50, icon: 'coche', label: '4 096 mots', tone: 'vert', k: 1.25 }], links: [{ from: 'a', to: 'b', tone: 'violet', label: '× 1 024' }, { from: 'b', to: 'c', tone: 'vert', label: '÷ 2' }], calc: ['8 × 1 024 = 8 192 octets', '8 192 ÷ 2 = 4 096 mots'] },
    }),
    q(5),
  ],
  keep: [
    ['Une mémoire', 'programme et données ensemble', 'turquoise'],
    ['Compteur ordinal', 'adresse de la prochaine instruction', 'orange'],
    ['Le cycle', 'recherche, décodage, exécution', 'violet'],
    ['n fils', '2ⁿ cases mémoire', 'bleu'],
    ['RAM', 'rapide, mais oublie tout sans courant', 'rouge'],
    ['1 Ko', '1 024 octets', 'gris'],
  ],
});
