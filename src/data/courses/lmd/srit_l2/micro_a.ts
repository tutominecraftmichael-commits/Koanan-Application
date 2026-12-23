import type { CurriculumChapter } from '../../../../lib/curriculum/types';
import { makePoint, qcm, relier, relierStep, trou, vraiFaux } from '../entd_l2/_helpers';
import { boitierDip, circuit, plan, processus, relation, type ElemCircuit } from './_figures';

const C1 = 'lmd_srit_l2_micro_ch1';
const SOURCE = 'SRIT L2 — Microcontrôleur';

type Seg = { a: [number, number]; b: [number, number]; color?: 'blue' | 'violet' | 'green' | 'orange' | 'slate' | 'red'; width?: number };

/** Signal carré dessiné par segments : n périodes de durée `per`, niveau bas y0, niveau haut y0 + h. */
export function carre(x0: number, y0: number, h: number, per: number, n: number, color: Seg['color'] = 'blue'): Seg[] {
  const s: Seg[] = [];
  for (let i = 0; i < n; i++) {
    const x = x0 + i * per;
    s.push({ a: [x, y0], b: [x, y0 + h], color, width: 2 });
    s.push({ a: [x, y0 + h], b: [x + per / 2, y0 + h], color, width: 2 });
    s.push({ a: [x + per / 2, y0 + h], b: [x + per / 2, y0], color, width: 2 });
    s.push({ a: [x + per / 2, y0], b: [x + per, y0], color, width: 2 });
  }
  return s;
}

const busV = (x: number, yHaut: number, yBas: number, noeuds: number[]): ElemCircuit[] => [
  { k: 'fil', pts: [[x, yHaut], [x, yBas]] },
  ...noeuds.map((y): ElemCircuit => ({ k: 'noeud', x, y })),
];

const PIC_COULEUR = (nom: string) =>
  nom.startsWith('RA') ? 'blue' as const
    : nom.startsWith('RB') ? 'green' as const
      : nom.startsWith('OSC') ? 'violet' as const
        : nom.includes('MCLR') ? 'red' as const
          : 'orange' as const;

export const FIG_DIP = boitierDip(
  'Brochage du PIC 16F84A (boîtier DIP 18 broches)',
  'Port A en bleu (RA0 à RA4), port B en vert (RB0 à RB7), horloge en violet, alimentation en orange, reset en rouge.',
  {
    nom: 'PIC16F84A',
    gauche: ['RA2', 'RA3', 'RA4/T0CKI', '!MCLR', 'VSS', 'RB0/INT', 'RB1', 'RB2', 'RB3'],
    droite: ['RA1', 'RA0', 'OSC1/CLKIN', 'OSC2/CLKOUT', 'VDD', 'RB7', 'RB6', 'RB5', 'RB4'],
    couleur: PIC_COULEUR,
  },
);

const FIG = {
  archi: circuit(
    'Architecture d’un système à microprocesseur',
    'Le processeur dialogue avec les mémoires et les interfaces par trois bus : adresses (il désigne la case), données (la valeur circule dans les deux sens) et commande (lecture ou écriture).',
    {
      hauteur: 236,
      elems: [
        { k: 'boite', x: 62, y: 110, w: 96, h: 100, label: 'CPU', sub: 'UAL, registres', color: 'violet' },
        { k: 'fleche', a: [110, 72], b: [432, 72], epais: 3, color: 'blue' },
        { k: 'fleche', a: [112, 110], b: [432, 110], epais: 3, color: 'green', double: true },
        { k: 'fleche', a: [110, 148], b: [432, 148], epais: 3, color: 'orange' },
        { k: 'texte', x: 158, y: 66, s: 'adresses', color: 'blue', bold: true, size: 10.5 },
        { k: 'texte', x: 158, y: 104, s: 'données', color: 'green', bold: true, size: 10.5 },
        { k: 'texte', x: 158, y: 142, s: 'commande', color: 'orange', bold: true, size: 10.5 },
        ...busV(228, 72, 186, [72, 110, 148]),
        ...busV(318, 72, 186, [72, 110, 148]),
        ...busV(400, 72, 186, [72, 110, 148]),
        { k: 'boite', x: 228, y: 206, w: 80, h: 40, label: 'ROM', sub: 'programme', color: 'blue' },
        { k: 'boite', x: 318, y: 206, w: 80, h: 40, label: 'RAM', sub: 'données', color: 'green' },
        { k: 'boite', x: 400, y: 206, w: 64, h: 40, label: 'E/S', sub: 'ports', color: 'orange' },
        { k: 'texte', x: 62, y: 196, s: 'horloge (quartz)', color: 'slate', size: 10 },
        { k: 'fil', pts: [[62, 160], [62, 184]] },
      ],
    },
  ),
  upuc: relation(
    'Microprocesseur ou microcontrôleur ?',
    'Le microcontrôleur réunit dans une seule puce tout ce qu’il faut pour piloter un appareil.',
    ['Critère', 'Microprocesseur', 'Microcontrôleur'],
    [
      ['Contenu de la puce', 'unité centrale seule', 'unité centrale + mémoires + périphériques'],
      ['Mémoires, ports', 'boîtiers externes', 'intégrés'],
      ['Puissance de calcul', 'très grande', 'modeste'],
      ['Coût, consommation', 'élevés', 'faibles'],
      ['Exemples', 'Intel Core, AMD Ryzen', 'PIC, AVR (Arduino), STM32'],
      ['Usage', 'ordinateurs, serveurs', 'systèmes embarqués'],
    ],
  ),
  cycle: processus(
    'Les étapes d’exécution d’une instruction',
    'Le compteur de programme (PC) donne l’adresse de l’instruction ; il avance d’une case pour préparer la suivante.',
    {
      direction: 'horizontal',
      steps: [
        { label: 'Recherche', sublabel: 'lire l’instruction à l’adresse PC', kind: 'start', color: 'blue' },
        { label: 'Décodage', sublabel: 'quelle opération ? quels opérandes ?', kind: 'process', color: 'violet' },
        { label: 'Exécution', sublabel: 'calcul dans l’UAL', kind: 'process', color: 'green' },
        { label: 'Résultat', sublabel: 'rangé ; PC + 1', kind: 'end', color: 'orange' },
      ],
    },
  ),
  memoires: relation(
    'Les familles de mémoires',
    'Volatile : le contenu disparaît à la coupure de l’alimentation.',
    ['Mémoire', 'Volatile ?', 'Écriture', 'Rôle typique'],
    [
      ['ROM (masque)', 'non', 'à la fabrication', 'programme figé'],
      ['PROM', 'non', 'une seule fois', 'petites séries'],
      ['EPROM', 'non', 'effacement aux UV', 'prototypes anciens'],
      ['EEPROM', 'non', 'électrique, octet par octet', 'réglages, compteurs'],
      ['Flash', 'non', 'électrique, par blocs', 'programme du PIC'],
      ['RAM (SRAM, DRAM)', 'oui', 'libre et rapide', 'variables'],
    ],
  ),
  plage: relation(
    'Plage d’adresses d’un boîtier de 8 Ko',
    'A12 à A0 choisissent la case dans le boîtier ; A15, A14, A13 = 0 0 1 sélectionnent ce boîtier.',
    ['Case', 'A15 A14 A13', 'A12 … A0', 'Adresse'],
    [
      ['Première', '0 0 1', '0 0000 0000 0000', '2000h'],
      ['Dernière', '0 0 1', '1 1111 1111 1111', '3FFFh'],
    ],
  ),
  notations: relation(
    'Écrire un nombre dans un programme PIC',
    'La même valeur seize peut s’écrire de plusieurs façons ; la base par défaut de l’assembleur est l’hexadécimal.',
    ['Base', 'Écritures acceptées', 'Valeur seize'],
    [
      ['Hexadécimale', '0x10, H’10’, 10h', '10'],
      ['Binaire', 'B’…’', 'B’00010000’'],
      ['Décimale', 'D’…’ ou .valeur', 'D’16’ ou .16'],
    ],
  ),
  cisc: relation(
    'CISC ou RISC ?',
    'Le PIC est un RISC : 35 instructions seulement, toutes codées sur 14 bits.',
    ['Critère', 'CISC', 'RISC'],
    [
      ['Nombre d’instructions', 'nombreuses (centaines)', 'réduit (le PIC : 35)'],
      ['Taille d’une instruction', 'variable', 'fixe (14 bits sur le PIC)'],
      ['Durée', 'plusieurs cycles', '1 cycle (2 pour un saut)'],
      ['Modes d’adressage', 'complexes', 'simples'],
      ['Exemples', 'x86 (Intel, AMD)', 'PIC, AVR, ARM'],
    ],
  ),
  harvard: circuit(
    'Von Neumann ou Harvard',
    'En haut : une seule mémoire et un seul bus. En bas (PIC) : deux mémoires et deux bus de largeurs différentes, utilisés en même temps.',
    {
      hauteur: 230,
      elems: [
        { k: 'texte', x: 220, y: 18, s: 'Von Neumann', color: 'slate', bold: true, size: 12 },
        { k: 'boite', x: 120, y: 62, w: 90, h: 46, label: 'CPU', color: 'violet' },
        { k: 'fleche', a: [167, 62], b: [263, 62], double: true, epais: 3, label: 'un seul bus' },
        { k: 'boite', x: 330, y: 62, w: 130, h: 46, label: 'Mémoire', sub: 'programme + données', color: 'slate' },
        { k: 'texte', x: 220, y: 128, s: 'Harvard (PIC)', color: 'slate', bold: true, size: 12 },
        { k: 'boite', x: 72, y: 178, w: 120, h: 46, label: 'Mémoire', sub: 'programme (Flash)', color: 'blue' },
        { k: 'fleche', a: [134, 178], b: [180, 178], epais: 3, color: 'blue', label: '14 bits' },
        { k: 'boite', x: 220, y: 178, w: 76, h: 46, label: 'CPU', color: 'violet' },
        { k: 'fleche', a: [260, 178], b: [306, 178], epais: 3, color: 'green', double: true, label: '8 bits' },
        { k: 'boite', x: 368, y: 178, w: 116, h: 46, label: 'Mémoire', sub: 'données (RAM)', color: 'green' },
      ],
    },
  ),
  pipeline: relation(
    'Le pipeline à deux étages du PIC',
    'Pendant qu’une instruction s’exécute, la suivante est déjà lue. Un saut rend inutile l’instruction lue d’avance : il coûte 2 cycles.',
    ['Cycle', '1', '2', '3', '4', '5'],
    [
      ['Recherche', 'I1', 'GOTO X', 'I3', 'X', 'X + 1'],
      ['Exécution', '—', 'I1', 'GOTO X', 'rien (I3 jetée)', 'X'],
    ],
  ),
  langages: processus(
    'Du programme écrit au composant programmé',
    'L’assembleur traduit chaque mnémonique en un mot machine ; le compilateur traduit le C ; le programmateur écrit le fichier .hex dans la Flash.',
    {
      direction: 'horizontal',
      steps: [
        { label: 'Source', sublabel: '.c ou .asm', kind: 'start', color: 'blue' },
        { label: 'Compilateur / assembleur', sublabel: 'MikroC, XC8 ; MPASM', kind: 'process', color: 'violet' },
        { label: 'Fichier .hex', sublabel: 'adresses + mots machine', kind: 'process', color: 'green' },
        { label: 'Programmateur', sublabel: 'écrit la Flash du PIC', kind: 'end', color: 'orange' },
      ],
    },
  ),
  ressources: relation(
    'Les ressources du PIC 16F84A',
    'Un microcontrôleur modeste mais complet, idéal pour apprendre.',
    ['Ressource', 'Valeur'],
    [
      ['Jeu d’instructions', '35 instructions de 14 bits (RISC)'],
      ['Mémoire programme (Flash)', '1 024 mots de 14 bits, soit 1 792 octets'],
      ['Mémoire de données (RAM)', '68 octets libres'],
      ['EEPROM de données', '64 octets'],
      ['Pile', '8 niveaux'],
      ['Entrées / sorties', '13 : RA0 à RA4, RB0 à RB7 (25 mA par broche)'],
      ['Périphériques', 'Timer0 8 bits, chien de garde, 4 sources d’interruption'],
      ['Horloge', 'jusqu’à 20 MHz (version -20)'],
    ],
  ),
  chrono: plan(
    'Quatre périodes d’horloge font un cycle machine',
    'Chaque cycle est découpé en Q1, Q2, Q3, Q4 : une instruction simple dure un cycle, soit Tcy = 4 Tosc.',
    {
      xMin: 0, xMax: 17, yMin: 0, yMax: 7, pas: 0, axes: false, hauteur: 200,
      segments: [
        ...carre(0.5, 4.2, 1.2, 2, 8, 'blue'),
        { a: [0.5, 1.6], b: [0.5, 2.8], color: 'violet', width: 2 },
        { a: [0.5, 2.8], b: [8.5, 2.8], color: 'violet', width: 2 },
        { a: [8.5, 2.8], b: [8.5, 1.6], color: 'violet', width: 2 },
        { a: [8.5, 1.6], b: [16.5, 1.6], color: 'violet', width: 2 },
        { a: [16.5, 1.6], b: [16.5, 2.8], color: 'violet', width: 2 },
        { a: [0.5, 0.7], b: [8.5, 0.7], color: 'slate', width: 1.5, arrow: true },
      ],
      textes: [
        { at: [1.5, 6.2], text: 'Q1', color: 'blue', bold: true },
        { at: [3.5, 6.2], text: 'Q2', color: 'blue', bold: true },
        { at: [5.5, 6.2], text: 'Q3', color: 'blue', bold: true },
        { at: [7.5, 6.2], text: 'Q4', color: 'blue', bold: true },
        { at: [12.5, 6.2], text: 'oscillateur (Tosc)', color: 'blue' },
        { at: [4.5, 3.4], text: 'cycle 1', color: 'violet', bold: true },
        { at: [12.5, 2.2], text: 'cycle 2', color: 'violet', bold: true },
        { at: [12.5, 0.6], text: 'Tcy = 4 Tosc', color: 'slate', bold: true },
      ],
    },
  ),
  oscillateurs: relation(
    'Les modes d’oscillateur du PIC 16F84A',
    'Le mode est choisi dans le mot de configuration au moment de la programmation.',
    ['Mode', 'Composants', 'Fréquence', 'Précision'],
    [
      ['RC', 'résistance + condensateur', 'quelques MHz au plus', 'faible (dépend de la température)'],
      ['LP', 'quartz basse fréquence', 'jusqu’à 200 kHz', 'très bonne'],
      ['XT', 'quartz ou résonateur', 'jusqu’à 4 MHz', 'très bonne (le plus courant)'],
      ['HS', 'quartz rapide', 'jusqu’à 20 MHz', 'très bonne'],
    ],
  ),
  reset: circuit(
    'Le circuit de reset manuel',
    'Au repos, la résistance tire MCLR à 5 V : le PIC tourne. Un appui sur le bouton met MCLR à 0 V : le PIC redémarre à l’adresse 0000h.',
    {
      hauteur: 210,
      elems: [
        { k: 'texte', x: 120, y: 22, s: '+5 V (VDD)', color: 'orange', bold: true, size: 11 },
        { k: 'fil', pts: [[120, 30], [120, 40]] },
        { k: 'R', a: [120, 40], b: [120, 100], label: '10 kΩ', cote: -1 },
        { k: 'noeud', x: 120, y: 100 },
        { k: 'fil', pts: [[120, 100], [300, 100]] },
        { k: 'boite', x: 345, y: 100, w: 90, h: 50, label: 'PIC', sub: 'broche 4', color: 'violet' },
        { k: 'texte', x: 280, y: 92, s: 'MCLR', color: 'red', bold: true, size: 11 },
        { k: 'fil', pts: [[267, 81], [293, 81]] },
        { k: 'fil', pts: [[120, 100], [120, 130]] },
        { k: 'fil', pts: [[120, 130], [104, 150]] },
        { k: 'fil', pts: [[120, 158], [120, 180]] },
        { k: 'noeud', x: 120, y: 130 },
        { k: 'noeud', x: 120, y: 158 },
        { k: 'texte', x: 135, y: 150, s: 'bouton reset', color: 'slate', size: 10.5, anchor: 'start' },
        { k: 'masse', x: 120, y: 180 },
      ],
    },
  ),
};

export const MICRO_CH1: CurriculumChapter = {
  id: C1,
  subjectId: 'lmd_microcontroleur',
  gradeLevel: 'lmd_srit_l2',
  order: 1,
  title: 'Chapitre 1 — Microprocesseurs et microcontrôleurs',
  summary:
    'Comprendre le rôle et l’architecture d’un système à microprocesseur (bus, mémoires, cycle d’instruction), distinguer microprocesseur et microcontrôleur, calculer une capacité et une plage d’adresses, comparer CISC et RISC, Von Neumann et Harvard, puis découvrir le PIC 16F84A : ressources, horloge, reset et brochage.',
  contentVersion: 2,
  source: `${SOURCE}, chapitre 1`,
  points: [
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C1}_p1`,
      order: 1,
      title: 'Microprocesseur et microcontrôleur',
      summary: 'Décrire le rôle d’un microprocesseur, l’architecture à trois bus, les étapes d’exécution d’une instruction et ce qui distingue un microcontrôleur.',
      conceptExplanation:
        "Un **microprocesseur** est le centre de calcul et de commande d’un système numérique. Il contient des millions (aujourd’hui des milliards) de transistors qui jouent le rôle d’interrupteurs ; combinés en portes logiques, ils réalisent des calculs complexes. L’intégration à très grande échelle (VLSI, Very-Large-Scale Integration) a permis d’en loger toujours plus sur une même puce.\n\n" +
        "Le microprocesseur (ou **CPU**) comprend une **unité arithmétique et logique** (UAL) qui calcule, des **registres** (petites mémoires internes très rapides) et une **unité de commande** qui enchaîne les instructions. Seul, il ne sait rien faire : il lui faut une **mémoire programme** (les instructions), une **mémoire de données** (les variables) et des **interfaces d’entrée / sortie** (capteurs, boutons, afficheurs, réseau).\n\n" +
        "Ces éléments sont reliés par trois **bus** (groupes de fils parallèles) :\n" +
        "• le **bus d’adresses** : le processeur y désigne la case mémoire ou le périphérique visé ; il part du processeur ;\n" +
        "• le **bus de données** : la valeur lue ou écrite y circule, dans **les deux sens** ;\n" +
        "• le **bus de commande** : il précise l’opération (lecture ou écriture) et synchronise les échanges.\n\n" +
        "Le programme est une suite de mots binaires rangés en mémoire. Pour chaque instruction, le processeur la **recherche** à l’adresse donnée par le **compteur de programme** (PC), la **décode**, l’**exécute** puis range le **résultat** ; le PC avance alors vers l’instruction suivante. Une **horloge** (souvent un quartz) cadence ces étapes.\n\n" +
        "Un **microcontrôleur** réunit dans **une seule puce** l’unité centrale, la mémoire programme, la mémoire de données, des ports d’entrée / sortie et des périphériques (timers, convertisseurs, liaisons série). Moins puissant qu’un microprocesseur d’ordinateur, il est peu coûteux, consomme peu et occupe peu de place : c’est le cœur des **systèmes embarqués** (électroménager, voiture, stimulateur cardiaque, imprimante 3D, objets connectés, équipements réseau).",
      keyRule:
        'Système à microprocesseur = CPU (UAL + registres + commande) + mémoires + entrées / sorties, reliés par les bus d’adresses (désigne), de données (transporte, deux sens) et de commande (lecture / écriture). Instruction : recherche, décodage, exécution, résultat. Microcontrôleur = tout cela dans une seule puce.',
      workedExample: {
        title: 'Choisir le bon composant',
        statement:
          'Une entreprise veut (a) un module qui surveille la température d’une salle de serveurs et déclenche un ventilateur, (b) une machine qui héberge sa base de données clients. Faut-il un microprocesseur ou un microcontrôleur dans chaque cas ?',
        methodSteps: [
          '(a) Tâche simple et répétitive (lire un capteur, comparer à un seuil, commander une sortie), fonctionnement permanent, petit budget : un **microcontrôleur** suffit et consomme très peu.',
          '(b) Gros volume de données, système d’exploitation, nombreux utilisateurs : il faut la puissance d’un **microprocesseur** avec beaucoup de mémoire externe.',
          'Le critère n’est pas « le plus puissant » mais l’adéquation au besoin : coût, consommation, encombrement, puissance.',
        ],
        conclusion: '(a) microcontrôleur (système embarqué) ; (b) microprocesseur (serveur).',
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Le CPU',
          stepTitle: 'Ce que contient un microprocesseur',
          paragraphText:
            '• **UAL** : l’unité arithmétique et logique fait les calculs (+, −, ET, OU…).\n' +
            '• **Registres** : petites mémoires internes, très rapides.\n' +
            '• **Unité de commande** : lit, décode et enchaîne les instructions.\n' +
            'Seul, le CPU a besoin de mémoires et d’interfaces externes.',
          exercise: trou(
            'lmd_srit_l2_micro_ch1_p1_q1',
            'Dans un microprocesseur, la partie qui effectue les additions et les opérations logiques est ___.',
            ['l’UAL', 'le bus d’adresses', 'la mémoire Flash', 'le quartz'],
            0,
            'L’unité arithmétique et logique (UAL) réalise les calculs ; l’unité de commande organise le travail et les registres gardent les opérandes.',
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Les bus',
          stepTitle: 'Trois bus pour communiquer',
          paragraphText:
            '• **Bus d’adresses** : désigne la case visée ; il part du processeur.\n' +
            '• **Bus de données** : transporte la valeur, dans les deux sens.\n' +
            '• **Bus de commande** : indique lecture ou écriture, synchronise.',
          visualSchema: FIG.archi,
          exercise: qcm(
            'lmd_srit_l2_micro_ch1_p1_q2',
            'Le processeur veut ranger la valeur 25 dans la case mémoire numéro 300. Par quels bus passent le nombre 300, la valeur 25 et l’ordre « écrire » ?',
            [
              '300 par le bus d’adresses, 25 par le bus de données, « écrire » par le bus de commande',
              '300 par le bus de données, 25 par le bus d’adresses, « écrire » par le bus de commande',
              'Tout passe par le bus de données',
              '300 et 25 par le bus de commande, « écrire » par le bus d’adresses',
            ],
            0,
            'Le numéro de case est une adresse, la valeur rangée est une donnée, et l’opération (lecture ou écriture) passe par le bus de commande.',
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Exécuter',
          stepTitle: 'Le cycle d’une instruction',
          paragraphText:
            '1. **Recherche** : lire l’instruction à l’adresse contenue dans le PC.\n' +
            '2. **Décodage** : reconnaître l’opération et ses opérandes.\n' +
            '3. **Exécution** : faire le calcul dans l’UAL.\n' +
            '4. **Résultat** : le ranger ; le PC passe à l’instruction suivante.',
          visualSchema: FIG.cycle,
          exercise: qcm(
            'lmd_srit_l2_micro_ch1_p1_q3',
            'Pour l’instruction « ajouter 3 au registre de travail », dans quel ordre le processeur agit-il ?',
            [
              'Il lit l’instruction, la décode, fait l’addition, puis range le résultat',
              'Il fait l’addition, lit l’instruction, puis la décode',
              'Il décode l’instruction avant de l’avoir lue',
              'Il range le résultat, puis lit l’instruction',
            ],
            0,
            'L’ordre est toujours recherche, décodage, exécution, rangement du résultat ; le compteur de programme avance ensuite.',
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Tout-en-un',
          stepTitle: 'Le microcontrôleur, un système sur une puce',
          paragraphText:
            '• **Microprocesseur** : unité centrale seule, mémoires et ports à l’extérieur.\n' +
            '• **Microcontrôleur** : unité centrale + mémoires + ports + timers dans un seul boîtier.\n' +
            '• Avantages du microcontrôleur : faible coût, faible consommation, petite taille.',
          visualSchema: FIG.upuc,
          exercise: qcm(
            'lmd_srit_l2_micro_ch1_p1_q4',
            'Quelle phrase décrit un microcontrôleur ?',
            [
              'Une seule puce qui contient l’unité centrale, des mémoires et des ports d’entrée / sortie',
              'Un processeur très puissant qui a besoin de barrettes de mémoire externes',
              'Une mémoire qui garde le programme après une coupure',
              'Un bus qui relie le processeur aux périphériques',
            ],
            0,
            'Le microcontrôleur intègre tout le nécessaire pour piloter un appareil : c’est un petit système complet sur une puce.',
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'exemple',
          stepBadge: 'Exemple',
          stepTheme: 'Embarqué',
          stepTitle: 'Où trouve-t-on des microcontrôleurs ?',
          paragraphText:
            '• Maison : machine à laver, micro-ondes, télécommande, climatiseur.\n' +
            '• Santé, industrie : stimulateur cardiaque, automates, imprimantes 3D.\n' +
            '• Réseaux : objets connectés, capteurs, modems.\n' +
            'Une voiture récente en contient plusieurs dizaines.',
          exercise: vraiFaux(
            'lmd_srit_l2_micro_ch1_p1_q5',
            'Vrai ou faux : la télécommande d’un téléviseur contient en général un microcontrôleur plutôt qu’un microprocesseur d’ordinateur.',
            true,
            'Vrai : lire quelques touches et envoyer un code infrarouge demande peu de calcul ; un microcontrôleur bon marché qui fonctionne sur piles convient parfaitement.',
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Sens des bus',
          stepTitle: 'Adresses dans un seul sens, données dans les deux',
          paragraphText:
            '• Le bus d’adresses est **unidirectionnel** : seul le processeur fixe l’adresse.\n' +
            '• Le bus de données est **bidirectionnel** : lecture (vers le CPU) ou écriture (depuis le CPU).\n' +
            'Ne pas confondre l’adresse d’une case et la valeur qu’elle contient.',
          exercise: qcm(
            'lmd_srit_l2_micro_ch1_p1_q6',
            'Lors d’une lecture en mémoire, dans quel sens circulent l’adresse et la donnée ?',
            [
              'L’adresse va du processeur vers la mémoire ; la donnée va de la mémoire vers le processeur',
              'L’adresse et la donnée vont toutes deux de la mémoire vers le processeur',
              'L’adresse va de la mémoire vers le processeur ; la donnée va vers la mémoire',
              'Rien ne circule : la mémoire est lue sans bus',
            ],
            0,
            'Le processeur désigne toujours la case (adresse sortante) ; en lecture, la donnée remonte vers lui par le bus de données.',
          ),
        },
        relierStep(
          7,
          'l’architecture',
          'Associe chaque élément à son rôle.',
          relier(
            'lmd_srit_l2_micro_ch1_p1_q7',
            'Relie chaque élément à son rôle.',
            [
              ['Bus d’adresses', 'désigne la case visée'],
              ['Bus de données', 'transporte la valeur'],
              ['UAL', 'effectue les calculs'],
              ['Compteur de programme', 'pointe l’instruction suivante'],
            ],
            'Le processeur désigne, transporte, calcule et enchaîne : ces quatre rôles suffisent à exécuter un programme.',
          ),
        ),
      ],
    }),
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C1}_p2`,
      order: 2,
      title: 'Mémoires et décodage d’adresses',
      summary: 'Calculer la capacité d’une mémoire, connaître les familles de mémoires et leur rôle dans un microcontrôleur, trouver la plage d’adresses d’un boîtier et lire les notations hexadécimale, binaire et décimale.',
      conceptExplanation:
        "Une mémoire est un ensemble de **cases** (des mots de $m$ bits) repérées par leur **adresse**. Avec $n$ fils d’adresse, on peut désigner $2^n$ cases : 10 fils donnent 1 024 cases (1 K), 16 fils donnent 65 536 cases (64 K). La **capacité** vaut $2^n × m$ bits ; avec des mots de 8 bits (octets), elle s’exprime en octets.\n\n" +
        "Deux grandes familles :\n" +
        "• les mémoires **mortes** (ROM) gardent leur contenu sans alimentation (**non volatiles**) : ROM à masque, PROM (programmable une fois), EPROM (effaçable aux ultraviolets), **EEPROM** (effaçable électriquement, octet par octet) et **Flash** (effaçable électriquement, par blocs) ;\n" +
        "• les mémoires **vives** (RAM : SRAM, DRAM) sont rapides en lecture et en écriture mais **volatiles** : tout est perdu à la coupure.\n\n" +
        "Dans un microcontrôleur : la **Flash** garde le programme, la **RAM** les variables de travail, l’**EEPROM** les données à conserver malgré une coupure (seuil réglé par l’utilisateur, compteur de passages).\n\n" +
        "Chaque boîtier mémoire possède une entrée de sélection **CS** (Chip Select). Notée avec une barre, elle est **active à 0** : le boîtier répond quand on lui applique un 0 logique. Quand plusieurs boîtiers partagent un bus d’adresses, on fait du **décodage d’adresses** : les bits de poids faible choisissent la case **dans** le boîtier, les bits de poids fort choisissent **le** boîtier. Exemple : un boîtier de 8 Ko utilise A0 à A12 ($2^{13} = 8\\,192$) ; s’il est sélectionné quand A15 = 0, A14 = 0, A13 = 1, il occupe les adresses 2000h à 3FFFh.\n\n" +
        "En programmation PIC, un nombre s’écrit en **hexadécimal** (0x10, H’10’ ou 10h), en **binaire** (B’00010000’) ou en **décimal** (D’16’ ou .16). Les trois écritures précédentes valent toutes seize.",
      keyRule:
        '$n$ fils d’adresse → $2^n$ cases ; capacité = $2^n × m$ bits. ROM, PROM, EPROM, EEPROM, Flash : non volatiles ; RAM : volatile. PIC : Flash = programme, RAM = variables, EEPROM = données conservées. Poids faibles = case dans le boîtier, poids forts = choix du boîtier ; CS barre actif à 0.',
      workedExample: {
        title: 'Trouver la plage d’un boîtier',
        statement:
          'Sur un bus d’adresses de 16 bits, un boîtier de 8 Ko est sélectionné quand A15 = 0, A14 = 0 et A13 = 1. Quelle plage d’adresses occupe-t-il ?',
        methodSteps: [
          '8 Ko = 8 192 = $2^{13}$ cases : le boîtier utilise les 13 fils A0 à A12.',
          'Première case : 001 suivi de treize 0, soit 0010 0000 0000 0000 = 2000h.',
          'Dernière case : 001 suivi de treize 1, soit 0011 1111 1111 1111 = 3FFFh.',
        ],
        conclusion: 'Le boîtier occupe les adresses 2000h à 3FFFh (8 192 cases).',
        visualSchema: FIG.plage,
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Capacité',
          stepTitle: 'Adresses et capacité',
          paragraphText:
            '• $n$ fils d’adresse permettent $2^n$ adresses différentes.\n' +
            '• Mots de $m$ bits : capacité = $2^n × m$ bits.\n' +
            'Exemple : 10 fils et des octets → 1 024 octets = 1 Ko.',
          formula: { name: 'Capacité d’une mémoire', formula: 'C = 2^{n} \\times m \\ \\text{bits}' },
          exercise: qcm(
            'lmd_srit_l2_micro_ch1_p2_q1',
            'Une mémoire possède 12 fils d’adresse et 8 fils de données. Quelle est sa capacité ?',
            ['4 096 octets (4 Ko)', '96 octets', '2 048 octets (2 Ko)', '4 096 bits'],
            0,
            '$2^{12} = 4\\,096$ cases d’un octet chacune (8 fils de données) : 4 096 octets, soit 4 Ko.',
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Familles',
          stepTitle: 'Mémoires mortes et mémoires vives',
          paragraphText:
            '• **Non volatiles** (le contenu reste) : ROM, PROM, EPROM, EEPROM, Flash.\n' +
            '• **Volatile** (tout s’efface à la coupure) : RAM.\n' +
            'L’EEPROM s’efface octet par octet, la Flash par blocs.',
          visualSchema: FIG.memoires,
          exercise: trou(
            'lmd_srit_l2_micro_ch1_p2_q2',
            'Une mémoire dont le contenu disparaît quand on coupe l’alimentation est ___.',
            ['la RAM', 'la Flash', 'l’EEPROM', 'l’EPROM'],
            0,
            'La RAM est volatile ; les mémoires mortes (Flash, EEPROM, EPROM…) gardent leur contenu sans alimentation.',
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Dans le PIC',
          stepTitle: 'Une mémoire pour chaque usage',
          paragraphText:
            '• **Flash** : le programme, écrit par le programmateur.\n' +
            '• **RAM** : les variables pendant le fonctionnement.\n' +
            '• **EEPROM** : les données qui doivent survivre à une coupure.',
          exercise: qcm(
            'lmd_srit_l2_micro_ch1_p2_q3',
            'Un thermostat permet à l’utilisateur de régler un seuil de 27 °C. Ce réglage doit être retrouvé après une coupure de courant. Où le programme doit-il le ranger ?',
            ['Dans l’EEPROM de données', 'Dans la RAM', 'Dans le registre de travail W', 'Dans le bus de données'],
            0,
            'La RAM et les registres s’effacent à la coupure ; l’EEPROM, non volatile et réinscriptible par le programme, est faite pour ce type de réglage.',
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Décodage',
          stepTitle: 'Plage d’adresses d’un boîtier',
          paragraphText:
            '1. Taille du boîtier = $2^k$ cases : il utilise A0 à A(k−1).\n' +
            '2. Les bits de poids fort imposés donnent le début de l’adresse.\n' +
            '3. Première case : poids faibles à 0 ; dernière : poids faibles à 1.',
          visualSchema: FIG.plage,
          exercise: qcm(
            'lmd_srit_l2_micro_ch1_p2_q4',
            'Sur un bus de 16 bits, un boîtier de 8 Ko (fils A0 à A12) est sélectionné quand A15 = 1, A14 = 0 et A13 = 1. Quelle plage occupe-t-il ?',
            ['A000h à BFFFh', '8000h à 9FFFh', 'A000h à AFFFh', 'C000h à DFFFh'],
            0,
            'Première case : 101 puis treize 0 = 1010 0000 0000 0000 = A000h ; dernière : 101 puis treize 1 = 1011 1111 1111 1111 = BFFFh.',
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Notations',
          stepTitle: 'Hexadécimal, binaire, décimal',
          paragraphText:
            '• Hexadécimal : 0x10, H’10’ ou 10h.\n' +
            '• Binaire : B’00010000’.\n' +
            '• Décimal : D’16’ ou .16 (avec le point).\n' +
            'Un chiffre hexadécimal = 4 bits.',
          visualSchema: FIG.notations,
          exercise: qcm(
            'lmd_srit_l2_micro_ch1_p2_q5',
            'Dans un programme PIC, quelle écriture représente la même valeur que H’2F’ ?',
            ['D’47’', 'B’00101110’', 'D’32’', '.27'],
            0,
            '2Fh = 2 × 16 + 15 = 47, et en binaire 0010 1111 ; B’00101110’ vaut 2Eh = 46.',
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Actif à 0',
          stepTitle: 'La barre sur un nom de signal',
          paragraphText:
            '• Une barre au-dessus du nom (CS, MCLR) signifie **actif à l’état bas**.\n' +
            '• Le boîtier est sélectionné quand on lui applique **0**.\n' +
            'Un signal sans barre est actif à 1.',
          exercise: vraiFaux(
            'lmd_srit_l2_micro_ch1_p2_q6',
            'Vrai ou faux : un boîtier mémoire dont l’entrée de sélection est notée CS avec une barre est sélectionné quand on lui applique un 1 logique.',
            false,
            'Faux : la barre indique une entrée active à 0 ; le boîtier est sélectionné par un niveau bas.',
          ),
        },
        relierStep(
          7,
          'les mémoires',
          'Associe chaque mémoire à ce qu’elle garde dans un microcontrôleur.',
          relier(
            'lmd_srit_l2_micro_ch1_p2_q7',
            'Relie chaque mémoire à son usage.',
            [
              ['Flash', 'le programme'],
              ['RAM', 'les variables de travail'],
              ['EEPROM', 'les réglages conservés'],
              ['EPROM', 'effacement aux ultraviolets'],
            ],
            'Choisir la bonne mémoire, c’est savoir si la donnée doit survivre à une coupure et à quelle fréquence on la réécrit.',
          ),
        ),
      ],
    }),
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C1}_p3`,
      order: 3,
      title: 'Jeux d’instructions, architectures et langages',
      summary: 'Comparer CISC et RISC, Von Neumann et Harvard, comprendre le pipeline du PIC et la chaîne qui mène du programme source au composant programmé.',
      conceptExplanation:
        "Le **jeu d’instructions** est l’ensemble des instructions machine qu’un processeur sait exécuter ; il est fixé par le constructeur. Pour éviter de programmer directement en binaire, chaque instruction reçoit un nom court, le **mnémonique** (movlw, addwf, goto…).\n\n" +
        "Deux philosophies :\n" +
        "• **CISC** (Complex Instruction Set Computer) : beaucoup d’instructions, parfois très élaborées, de longueurs variables, avec des modes d’adressage complexes ; une instruction peut durer plusieurs cycles d’horloge (famille x86 des ordinateurs) ;\n" +
        "• **RISC** (Reduced Instruction Set Computer) : peu d’instructions simples, toutes de même taille, exécutées en général en un cycle. Le PIC 16F84A n’a que **35 instructions**, toutes codées sur **14 bits** ; en contrepartie, une tâche complexe demande plus d’instructions.\n\n" +
        "Deux organisations de la mémoire :\n" +
        "• **Von Neumann** : programme et données dans la même mémoire, avec un seul bus ; instruction et donnée ne peuvent pas être lues en même temps (goulot d’étranglement) ;\n" +
        "• **Harvard** (le PIC) : mémoire programme et mémoire de données séparées, chacune avec son bus. Les deux accès se font en même temps et les largeurs peuvent différer : instructions de 14 bits, données de 8 bits.\n\n" +
        "Le PIC utilise un **pipeline** à deux étages : pendant qu’il exécute une instruction, il lit déjà la suivante. Chaque instruction semble donc durer un seul cycle. Un saut (goto, call, return) rend inutile l’instruction lue d’avance : le pipeline est vidé et le saut dure **2 cycles**.\n\n" +
        "Les **langages** : le **langage machine** (binaire) est le seul que le processeur comprend ; l’**assembleur** remplace chaque mot binaire par un mnémonique (traduction une pour une, par MPASM chez Microchip) ; un **langage évolué** comme le C est traduit par un **compilateur** (MikroC, XC8) et reste lisible et portable. Le résultat est un fichier **.hex** (adresses et mots machine), que le **programmateur** écrit dans la Flash du composant.",
      keyRule:
        'CISC : nombreuses instructions, tailles variables, plusieurs cycles. RISC (PIC) : 35 instructions de 14 bits, 1 cycle (2 pour un saut). Harvard (PIC) : mémoires et bus séparés pour programme et données. Source (.c, .asm) → compilateur / assembleur → .hex → programmateur.',
      workedExample: {
        title: 'Une même action dans trois langages',
        statement: 'On veut mettre toutes les sorties du port B à 1 sur un PIC 16F84A. Comment s’écrit cette action en C, en assembleur et en langage machine ?',
        methodSteps: [
          'En C (MikroC) : `PORTB = 0xFF;` une seule ligne lisible.',
          'En assembleur : `movlw 0xFF` (charger FFh dans W), puis `movwf PORTB` (copier W dans le port B).',
          'En machine : `movlw 0xFF` est codé sur 14 bits 11 0000 1111 1111 (soit 30FFh) ; l’assembleur fait cette traduction.',
        ],
        conclusion: 'Plus le langage est évolué, plus il est lisible ; mais tout finit en mots binaires de 14 bits dans la Flash.',
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'CISC, RISC',
          stepTitle: 'Deux familles de jeux d’instructions',
          paragraphText:
            '• **CISC** : beaucoup d’instructions, tailles variables, plusieurs cycles.\n' +
            '• **RISC** : peu d’instructions simples, même taille, un cycle.\n' +
            'Le PIC 16F84A est un RISC : 35 instructions de 14 bits.',
          visualSchema: FIG.cisc,
          exercise: qcm(
            'lmd_srit_l2_micro_ch1_p3_q1',
            'Un processeur possède 300 instructions de 1 à 15 octets, dont certaines durent une dizaine de cycles. De quelle famille relève-t-il ?',
            ['CISC', 'RISC', 'Harvard', 'Pipeline'],
            0,
            'Instructions nombreuses, de longueurs variables et de durées inégales : c’est la marque d’un CISC (comme les processeurs x86).',
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Harvard',
          stepTitle: 'Von Neumann ou Harvard',
          paragraphText:
            '• **Von Neumann** : une mémoire et un bus communs au programme et aux données.\n' +
            '• **Harvard** : deux mémoires, deux bus, accès simultanés.\n' +
            'PIC : instructions sur 14 bits, données sur 8 bits.',
          visualSchema: FIG.harvard,
          exercise: trou(
            'lmd_srit_l2_micro_ch1_p3_q2',
            'Le PIC lit une instruction de 14 bits pendant qu’il accède à une donnée de 8 bits, grâce à son architecture ___.',
            ['Harvard', 'Von Neumann', 'CISC', 'à bus unique'],
            0,
            'Des mémoires et des bus séparés pour le programme et les données : c’est l’architecture Harvard.',
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Pipeline',
          stepTitle: 'Pourquoi un saut dure deux cycles',
          paragraphText:
            '• Pendant l’exécution d’une instruction, la suivante est déjà lue.\n' +
            '• Instruction ordinaire : **1 cycle**.\n' +
            '• Saut (goto, call, return) : l’instruction lue d’avance est jetée → **2 cycles**.',
          visualSchema: FIG.pipeline,
          exercise: qcm(
            'lmd_srit_l2_micro_ch1_p3_q3',
            'Un programme PIC exécute 10 instructions ordinaires et 3 instructions call. Combien de cycles machine dure-t-il ?',
            ['16 cycles', '13 cycles', '23 cycles', '26 cycles'],
            0,
            'Chaque instruction ordinaire dure 1 cycle, chaque call 2 cycles : 10 × 1 + 3 × 2 = 16 cycles.',
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Langages',
          stepTitle: 'Machine, assembleur, C',
          paragraphText:
            '• **Langage machine** : binaire, seul compris par le processeur.\n' +
            '• **Assembleur** : mnémoniques, une ligne = une instruction machine.\n' +
            '• **C** : langage évolué, traduit par un compilateur.\n' +
            'Le résultat final est un fichier .hex.',
          visualSchema: FIG.langages,
          exercise: qcm(
            'lmd_srit_l2_micro_ch1_p3_q4',
            'Quel outil écrit le fichier .hex dans la mémoire Flash du PIC ?',
            ['Le programmateur', 'Le compilateur', 'Le simulateur', 'L’éditeur de texte'],
            0,
            'Le compilateur ou l’assembleur produit le .hex sur l’ordinateur ; le programmateur (par exemple un PICkit) le transfère dans le composant.',
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'exemple',
          stepBadge: 'Exemple',
          stepTheme: 'Trois écritures',
          stepTitle: 'Allumer tout le port B',
          paragraphText:
            '• C : `PORTB = 0xFF;`\n' +
            '• Assembleur : `movlw 0xFF` puis `movwf PORTB`.\n' +
            '• Machine : `movlw 0xFF` devient 11 0000 1111 1111.',
          exercise: vraiFaux(
            'lmd_srit_l2_micro_ch1_p3_q5',
            'Vrai ou faux : un programme écrit en assembleur PIC peut être exécuté tel quel par le processeur x86 d’un ordinateur portable.',
            false,
            'Faux : l’assembleur est propre à un jeu d’instructions ; le x86 ne comprend pas les mots machine de 14 bits du PIC. Un programme en C, lui, peut être recompilé pour une autre cible.',
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Sigles',
          stepTitle: 'Le C de CISC et de RISC',
          paragraphText:
            '• CISC = Complex Instruction Set **Computer**.\n' +
            '• RISC = Reduced Instruction Set **Computer**.\n' +
            '« Réduit » porte sur le jeu d’instructions, pas sur la puissance.',
          exercise: trou(
            'lmd_srit_l2_micro_ch1_p3_q6',
            'Le sigle RISC signifie Reduced Instruction Set ___.',
            ['Computer', 'Construction', 'Controller', 'Circuit'],
            0,
            'RISC = Reduced Instruction Set Computer : ordinateur à jeu d’instructions réduit.',
          ),
        },
        relierStep(
          7,
          'architectures et langages',
          'Associe chaque notion à sa définition.',
          relier(
            'lmd_srit_l2_micro_ch1_p3_q7',
            'Relie chaque notion à sa définition.',
            [
              ['RISC', 'peu d’instructions simples'],
              ['Harvard', 'mémoires programme et données séparées'],
              ['Assembleur', 'mnémoniques traduits un pour un'],
              ['Pipeline', 'lire la suivante pendant l’exécution'],
            ],
            'Le PIC cumule les trois idées : RISC, Harvard et pipeline, d’où une instruction par cycle.',
          ),
        ),
      ],
    }),
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C1}_p4`,
      order: 4,
      title: 'Le PIC 16F84A : ressources, horloge, reset, brochage',
      summary: 'Lire la référence d’un PIC, connaître les ressources du 16F84A, calculer la durée d’un cycle machine, choisir un oscillateur, câbler le reset et repérer les broches.',
      conceptExplanation:
        "Les **PIC** sont les microcontrôleurs de la société Microchip. Trois familles se distinguent par la taille de leurs instructions : **base-line** (12 bits), **mid-range** (14 bits, dont le 16F84A, le 16F628A, le 16F876A) et **high-end** (16 bits, famille 18F).\n\n" +
        "Une référence se lit ainsi : **PIC16F84A-20** → 16 = famille mid-range ; **F** = mémoire programme Flash (C = EPROM ou EEPROM, CR = ROM) ; 84 = référence ; A = révision ; **-20** = fréquence maximale du quartz, 20 MHz (une version -04 est limitée à 4 MHz). Un L après le numéro de famille indique une plage de tension étendue.\n\n" +
        "Ressources du 16F84A : 35 instructions ; mémoire programme Flash de **1 024 mots de 14 bits** (soit 1 792 octets) ; **68 octets** de RAM ; **64 octets** d’EEPROM ; pile de **8 niveaux** ; **13 entrées / sorties** (port A : RA0 à RA4, port B : RB0 à RB7), chacune pouvant fournir ou absorber 25 mA ; un timer 8 bits (Timer0), un chien de garde et 4 sources d’interruption.\n\n" +
        "**Horloge** : il faut **4 périodes** de l’oscillateur (Q1 à Q4) pour un **cycle machine** : $T_{cy} = 4 / F_{osc}$. Avec un quartz de 4 MHz, $T_{cy}$ = 1 µs ; avec 20 MHz, $T_{cy}$ = 200 ns, soit 5 millions d’instructions par seconde (5 MIPS). Quatre modes d’oscillateur : **RC** (résistance et condensateur, très bon marché mais imprécis), **LP** (quartz basse fréquence, jusqu’à 200 kHz), **XT** (quartz jusqu’à 4 MHz, le plus courant) et **HS** (quartz rapide, jusqu’à 20 MHz).\n\n" +
        "**Reset** : la broche 4, **MCLR** (avec une barre), est active à 0. En fonctionnement, une résistance d’environ 10 kΩ la relie à VDD ; un bouton vers la masse permet un reset manuel. À la mise sous tension, un reset automatique a lieu (avec, si on l’active, une temporisation d’environ 72 ms qui laisse l’alimentation se stabiliser). Après un reset, le programme repart de l’adresse **0000h**. La même broche reçoit 12 à 14 V pendant la programmation.\n\n" +
        "**Brochage** (boîtier de 18 broches) : alimentation VDD (broche 14) et VSS (broche 5), oscillateur OSC1 et OSC2 (16 et 15), port A, port B ; RA4 sert aussi d’entrée de comptage T0CKI et RB0 d’entrée d’interruption INT.",
      keyRule:
        'PIC16F84A-20 : mid-range, Flash, 20 MHz max. 1 024 mots de 14 bits, 68 octets de RAM, 64 octets d’EEPROM, pile de 8, 13 E/S (RA0–RA4, RB0–RB7). $T_{cy} = 4/F_{osc}$ (4 MHz → 1 µs). Oscillateurs RC, LP, XT, HS. MCLR (broche 4) actif à 0 ; reset → 0000h.',
      workedExample: {
        title: 'Vitesse d’un PIC à 20 MHz',
        statement: 'Un PIC 16F84A-20 fonctionne avec un quartz de 20 MHz. Calculer la durée d’un cycle machine et le nombre maximal d’instructions par seconde.',
        methodSteps: [
          'Période de l’oscillateur : $T_{osc} = 1 / (20 × 10^6)$ s = 50 ns.',
          'Un cycle machine = 4 périodes : $T_{cy}$ = 4 × 50 = 200 ns.',
          'Une instruction ordinaire par cycle : $1 / (200 × 10^{-9}) = 5 × 10^6$ instructions par seconde.',
        ],
        conclusion: '$T_{cy} = 200$ ns, soit 5 MIPS (un peu moins en pratique, car les sauts durent 2 cycles).',
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Référence',
          stepTitle: 'Lire une référence de PIC',
          paragraphText:
            'PIC**16F84A-20** :\n' +
            '• 16 : famille mid-range (instructions de 14 bits) ;\n' +
            '• F : mémoire programme Flash ;\n' +
            '• 84A : référence et révision ;\n' +
            '• -20 : quartz de 20 MHz au maximum.',
          exercise: qcm(
            'lmd_srit_l2_micro_ch1_p4_q1',
            'Que signifie la référence PIC16F628A-04 ?',
            [
              'Famille mid-range, mémoire programme Flash, fréquence maximale 4 MHz',
              'Famille base-line, mémoire EPROM, 4 entrées',
              'Famille high-end, mémoire Flash, 4 Ko de RAM',
              'Famille mid-range, mémoire ROM, 4 ports',
            ],
            0,
            '16 = mid-range, F = Flash, 628A = référence, -04 = quartz de 4 MHz au maximum.',
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Ressources',
          stepTitle: 'Ce que contient le 16F84A',
          paragraphText:
            '• Flash : 1 024 mots de 14 bits (1 792 octets).\n' +
            '• RAM : 68 octets ; EEPROM : 64 octets ; pile : 8 niveaux.\n' +
            '• 13 entrées / sorties, Timer0, chien de garde, 4 interruptions.',
          visualSchema: FIG.ressources,
          exercise: qcm(
            'lmd_srit_l2_micro_ch1_p4_q2',
            'Le PIC 16F628A a une mémoire programme de 2 048 mots de 14 bits. Combien d’octets cela représente-t-il ?',
            ['3 584 octets', '2 048 octets', '28 672 octets', '4 096 octets'],
            0,
            '2 048 × 14 = 28 672 bits ; divisé par 8 : 3 584 octets.',
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Cycle machine',
          stepTitle: 'Calculer la durée d’un cycle',
          paragraphText:
            '1. $T_{osc} = 1 / F_{osc}$.\n' +
            '2. $T_{cy} = 4 × T_{osc} = 4 / F_{osc}$.\n' +
            '3. Instructions par seconde : $1 / T_{cy}$ (sauts : 2 cycles).\n' +
            'Exemple : 4 MHz → $T_{cy}$ = 1 µs.',
          formula: { name: 'Cycle machine', formula: 'T_{cy} = 4\\,T_{osc} = \\frac{4}{F_{osc}}' },
          visualSchema: FIG.chrono,
          exercise: qcm(
            'lmd_srit_l2_micro_ch1_p4_q3',
            'Un PIC fonctionne avec un quartz de 8 MHz. Quelle est la durée d’un cycle machine ?',
            ['0,5 µs', '0,125 µs', '2 µs', '32 µs'],
            0,
            '$T_{cy} = 4 / (8 × 10^6) = 0{,}5 × 10^{-6}$ s = 0,5 µs, soit 2 millions d’instructions par seconde.',
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Oscillateur',
          stepTitle: 'Quatre modes d’horloge',
          paragraphText:
            '• **RC** : bon marché, imprécis.\n' +
            '• **LP** : quartz basse fréquence (jusqu’à 200 kHz).\n' +
            '• **XT** : quartz jusqu’à 4 MHz (le plus courant).\n' +
            '• **HS** : quartz rapide, jusqu’à 20 MHz.',
          visualSchema: FIG.oscillateurs,
          exercise: trou(
            'lmd_srit_l2_micro_ch1_p4_q4',
            'Pour faire tourner un PIC 16F84A-20 avec un quartz de 16 MHz, on choisit le mode d’oscillateur ___.',
            ['HS', 'XT', 'LP', 'RC'],
            0,
            'Au-delà de 4 MHz, le mode XT ne suffit plus : il faut le mode HS (high speed), prévu jusqu’à 20 MHz.',
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Reset',
          stepTitle: 'La broche MCLR',
          paragraphText:
            '• MCLR (broche 4) est active à **0** : 0 V provoque un reset.\n' +
            '• Au repos : résistance de 10 kΩ vers VDD ; bouton vers la masse.\n' +
            '• Après un reset, le programme repart de **0000h**.',
          visualSchema: FIG.reset,
          exercise: vraiFaux(
            'lmd_srit_l2_micro_ch1_p4_q5',
            'Vrai ou faux : pour redémarrer un PIC 16F84A en cours de fonctionnement, on applique 5 V sur sa broche MCLR.',
            false,
            'Faux : MCLR est active à l’état bas ; c’est en la mettant à 0 V (bouton vers la masse) qu’on provoque le reset. À 5 V, le PIC fonctionne normalement.',
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'exemple',
          stepBadge: 'Exemple',
          stepTheme: 'Brochage',
          stepTitle: 'Repérer les broches',
          paragraphText:
            '• Alimentation : VDD broche 14, VSS broche 5.\n' +
            '• Quartz : OSC1 et OSC2 (broches 16 et 15).\n' +
            '• RA4/T0CKI : entrée de comptage ; RB0/INT : interruption externe.',
          visualSchema: FIG_DIP,
          exercise: qcm(
            'lmd_srit_l2_micro_ch1_p4_q6',
            'Sur le PIC 16F84A, quelle broche reçoit les impulsions extérieures que le Timer0 doit compter ?',
            ['RA4/T0CKI (broche 3)', 'RB0/INT (broche 6)', 'OSC1 (broche 16)', 'MCLR (broche 4)'],
            0,
            'T0CKI (Timer0 Clock Input) partage la broche RA4 : c’est l’entrée du Timer0 en mode compteur.',
          ),
        },
        relierStep(
          7,
          'le PIC 16F84A',
          'Associe chaque élément du PIC à sa caractéristique.',
          relier(
            'lmd_srit_l2_micro_ch1_p4_q7',
            'Relie chaque élément à sa caractéristique.',
            [
              ['Mémoire Flash', '1 024 mots de 14 bits'],
              ['EEPROM', '64 octets'],
              ['MCLR', 'reset actif à 0'],
              ['Mode XT', 'quartz jusqu’à 4 MHz'],
            ],
            'Ces quatre repères suffisent pour câbler et alimenter un premier montage à PIC.',
          ),
        ),
      ],
    }),
  ],
};
