import type { CurriculumChapter } from '../../../../lib/curriculum/types';
import { makePoint, qcm, relier, relierStep, trou, vraiFaux } from '../entd_l2/_helpers';
import { chaines, circuit, courbe, processus, registre, relation } from './_figures';

const C2 = 'lmd_srit_l2_micro_ch2';
const SOURCE = 'SRIT L2 — Microcontrôleur';

const FIG = {
  progMem: relation(
    'La mémoire programme du PIC 16F84A',
    'Deux adresses sont imposées : 0000h (départ après un reset) et 0004h (départ d’une interruption).',
    ['Adresse', 'Contenu'],
    [
      ['0000h', 'vecteur de reset : première instruction exécutée'],
      ['0001h à 0003h', 'en général un saut vers le début du programme'],
      ['0004h', 'vecteur d’interruption : début de la routine d’interruption'],
      ['0005h à 03FFh', 'suite du programme (1 024 mots en tout)'],
      ['Pile (hors mémoire)', '8 adresses de retour de 13 bits'],
    ],
  ),
  pc: relation(
    'Le compteur de programme (PC) sur 13 bits',
    'Le 16F84A n’utilise que 10 bits (1 024 mots) : les bits 2, 3 et 4 de PCLATH sont sans effet.',
    ['Bits du PC', 'Viennent de', 'Accès'],
    [
      ['PC 7 à 0', 'PCL (adresse 02h)', 'lecture et écriture'],
      ['PC 12 à 8', 'PCLATH bits 4 à 0 (adresse 0Ah)', 'chargés quand on écrit PCL'],
    ],
  ),
  dataMem: relation(
    'La mémoire de données : deux banques',
    'Le bit RP0 de STATUS choisit la banque. Les 68 octets libres (0Ch à 4Fh) sont visibles depuis les deux banques.',
    ['Adresse', 'Banque 0', 'Adresse', 'Banque 1'],
    [
      ['00h', 'INDF', '80h', 'INDF'],
      ['01h', 'TMR0', '81h', 'OPTION'],
      ['02h', 'PCL', '82h', 'PCL'],
      ['03h', 'STATUS', '83h', 'STATUS'],
      ['04h', 'FSR', '84h', 'FSR'],
      ['05h', 'PORTA', '85h', 'TRISA'],
      ['06h', 'PORTB', '86h', 'TRISB'],
      ['08h', 'EEDATA', '88h', 'EECON1'],
      ['09h', 'EEADR', '89h', 'EECON2'],
      ['0Ah', 'PCLATH', '8Ah', 'PCLATH'],
      ['0Bh', 'INTCON', '8Bh', 'INTCON'],
      ['0Ch à 4Fh', '68 octets libres', '8Ch à CFh', 'mêmes 68 octets'],
    ],
  ),
  adressage: chaines(
    'Les trois modes d’adressage',
    'Immédiat : la valeur est dans l’instruction. Direct : l’adresse est dans l’instruction. Indirect : l’adresse est dans FSR.',
    ['Mode', 'Exemple', 'Effet'],
    [
      ['Immédiat', 'movlw 0x25', 'W reçoit\nla valeur 25h'],
      ['Direct', 'movf 0x20,W', 'W reçoit le contenu\nde la case 20h'],
      ['Indirect', 'FSR = 20h\nmovf INDF,W', 'W reçoit le contenu\nde la case pointée'],
    ],
    ['blue', 'violet', 'green'],
  ),
  status: registre(
    'Le registre STATUS',
    'Les bits C, DC et Z décrivent le résultat de la dernière opération ; RP0 choisit la banque.',
    {
      nom: 'STATUS (03h et 83h)',
      bits: ['IRP', 'RP1', 'RP0', '!TO', '!PD', 'Z', 'DC', 'C'],
      couleurs: ['slate', 'slate', 'violet', 'orange', 'orange', 'green', 'green', 'green'],
      notes: 'C : retenue (9e bit) ; DC : retenue du bit 3 vers le bit 4 ; Z : résultat nul\nPD et TO (actifs à 0) : cause du dernier arrêt ; RP0 : 0 = banque 0, 1 = banque 1',
    },
  ),
  addition: relation(
    'Une addition sur 8 bits et ses indicateurs',
    '9Ch + 7Ah = 116h : le 1 qui dépasse 8 bits va dans C ; le registre garde 16h.',
    ['', 'Hexadécimal', 'Binaire', 'Décimal'],
    [
      ['Premier nombre', '9Ch', '1001 1100', '156'],
      ['Second nombre', '7Ah', '0111 1010', '122'],
      ['Résultat sur 8 bits', '16h', '0001 0110', '22'],
      ['Indicateurs', 'C = 1', 'DC = 1', 'Z = 0'],
    ],
  ),
  trisb: registre(
    'Configurer le port B avec TRISB',
    'Chaque bit de TRISB règle la broche de même numéro : 0 = sortie (Output), 1 = entrée (Input).',
    {
      nom: 'TRISB = B’00001111’ (adresse 86h, banque 1)',
      bits: ['RB7', 'RB6', 'RB5', 'RB4', 'RB3', 'RB2', 'RB1', 'RB0'],
      couleurs: ['orange', 'orange', 'orange', 'orange', 'blue', 'blue', 'blue', 'blue'],
      valeurs: ['0', '0', '0', '0', '1', '1', '1', '1'],
      notes: 'RB7 à RB4 en sorties (orange), RB3 à RB0 en entrées (bleu)',
    },
  ),
  pullup: circuit(
    'Bouton sur une entrée avec résistance de pull-up',
    'Bouton relâché : la résistance tire l’entrée à 5 V (niveau 1). Bouton appuyé : l’entrée est reliée à la masse (niveau 0).',
    {
      hauteur: 210,
      elems: [
        { k: 'texte', x: 140, y: 22, s: '+5 V', color: 'orange', bold: true, size: 11 },
        { k: 'fil', pts: [[140, 30], [140, 40]] },
        { k: 'R', a: [140, 40], b: [140, 100], label: 'R = 10 kΩ (pull-up)', cote: -1 },
        { k: 'noeud', x: 140, y: 100 },
        { k: 'fil', pts: [[140, 100], [300, 100]] },
        { k: 'boite', x: 350, y: 100, w: 96, h: 46, label: 'PIC', sub: 'entrée RB0', color: 'violet' },
        { k: 'fil', pts: [[140, 100], [140, 130]] },
        { k: 'noeud', x: 140, y: 130 },
        { k: 'fil', pts: [[140, 130], [124, 150]] },
        { k: 'noeud', x: 140, y: 158 },
        { k: 'fil', pts: [[140, 158], [140, 180]] },
        { k: 'texte', x: 155, y: 150, s: 'bouton poussoir', color: 'slate', size: 10.5, anchor: 'start' },
        { k: 'masse', x: 140, y: 180 },
      ],
    },
  ),
  led: circuit(
    'Commander une LED depuis une sortie',
    'Sortie à 1 (5 V) : le courant traverse la résistance et la LED, qui s’allume. La résistance limite le courant.',
    {
      hauteur: 170,
      elems: [
        { k: 'boite', x: 70, y: 70, w: 96, h: 46, label: 'PIC', sub: 'sortie RB7', color: 'violet' },
        { k: 'fil', pts: [[118, 70], [160, 70]] },
        { k: 'R', a: [160, 70], b: [240, 70], label: 'R' },
        { k: 'fil', pts: [[240, 70], [280, 70]] },
        { k: 'boite', x: 305, y: 70, w: 50, h: 30, label: 'LED', color: 'red' },
        { k: 'fil', pts: [[330, 70], [380, 70], [380, 130]] },
        { k: 'masse', x: 380, y: 130 },
        { k: 'courant', x: 140, y: 70, dir: 'd', label: 'I' },
        { k: 'texte', x: 220, y: 150, s: 'R = (VDD − VLED) / I', color: 'slate', bold: true, size: 12 },
      ],
    },
  ),
  intcon: registre(
    'Le registre INTCON',
    'Un bit « IE » autorise une source ; le bit « IF » correspondant passe à 1 quand l’événement se produit.',
    {
      nom: 'INTCON (0Bh et 8Bh)',
      bits: ['GIE', 'EEIE', 'T0IE', 'INTE', 'RBIE', 'T0IF', 'INTF', 'RBIF'],
      couleurs: ['red', 'blue', 'blue', 'blue', 'blue', 'orange', 'orange', 'orange'],
      notes: 'GIE : interrupteur général ; EEIE, T0IE, INTE, RBIE : autorisations par source\nT0IF, INTF, RBIF : drapeaux, à remettre à 0 par le programme',
    },
  ),
  sources: relation(
    'Les quatre sources d’interruption du 16F84A',
    'Le drapeau de fin d’écriture EEPROM (EEIF) se trouve dans EECON1, pas dans INTCON.',
    ['Source', 'Autorisation', 'Drapeau'],
    [
      ['Front sur RB0/INT', 'INTE', 'INTF'],
      ['Changement sur RB4 à RB7', 'RBIE', 'RBIF'],
      ['Débordement de TMR0 (FFh → 00h)', 'T0IE', 'T0IF'],
      ['Fin d’écriture en EEPROM', 'EEIE', 'EEIF (dans EECON1)'],
    ],
  ),
  routine: processus(
    'Ce qui se passe lors d’une interruption',
    'Le matériel ne sauve que l’adresse de retour : W et STATUS sont à sauvegarder par le programme.',
    {
      direction: 'vertical',
      steps: [
        { label: 'L’instruction en cours se termine', kind: 'start', color: 'slate' },
        { label: 'GIE ← 0, adresse de retour sur la pile, PC ← 0004h', kind: 'process', color: 'orange' },
        { label: 'Sauvegarder W puis STATUS', kind: 'process', color: 'blue' },
        { label: 'Tester les drapeaux, traiter, remettre le drapeau à 0', kind: 'process', color: 'violet' },
        { label: 'Restaurer STATUS puis W', kind: 'process', color: 'blue' },
        { label: 'retfie : retour et GIE ← 1', kind: 'end', color: 'green' },
      ],
    },
  ),
  contexte: relation(
    'Sauvegarder et restaurer le contexte',
    'swapf ne modifie aucun indicateur : deux swapf de suite remettent les quartets dans l’ordre.',
    ['Instruction', 'Rôle'],
    [
      ['movwf WTEMP', 'sauver W (movwf ne touche pas STATUS)'],
      ['swapf STATUS,W', 'STATUS (quartets inversés) dans W, sans modifier Z'],
      ['movwf STATUSTEMP', 'ranger cette copie'],
      ['… traitement …', ''],
      ['swapf STATUSTEMP,W', 'remettre les quartets dans l’ordre'],
      ['movwf STATUS', 'STATUS restauré'],
      ['swapf WTEMP,F', 'inverser WTEMP sur place'],
      ['swapf WTEMP,W', 'W restauré, STATUS intact'],
      ['retfie', 'retour, GIE ← 1'],
    ],
  ),
  option: registre(
    'Le registre OPTION_REG',
    'Au reset, OPTION_REG vaut FFh : pull-up désactivées, mode compteur, prédiviseur affecté au chien de garde.',
    {
      nom: 'OPTION_REG (81h, banque 1)',
      bits: ['!RBPU', 'INTEDG', 'T0CS', 'T0SE', 'PSA', 'PS2', 'PS1', 'PS0'],
      couleurs: ['green', 'orange', 'blue', 'blue', 'violet', 'violet', 'violet', 'violet'],
      notes: 'RBPU = 0 : pull-up du port B actives ; INTEDG = 1 : RB0/INT sur front montant\nT0CS = 0 : timer (cycles internes), 1 : compteur (RA4/T0CKI) ; T0SE : front compté\nPSA = 0 : prédiviseur sur TMR0 ; PS2 PS1 PS0 : rapport de division',
    },
  ),
  prediv: relation(
    'Rapport du prédiviseur (PSA = 0)',
    'Avec PSA = 1, TMR0 avance à chaque cycle (1:1) et le prédiviseur sert au chien de garde.',
    ['PS2 PS1 PS0', 'TMR0', 'PS2 PS1 PS0', 'TMR0'],
    [
      ['000', '1:2', '100', '1:32'],
      ['001', '1:4', '101', '1:64'],
      ['010', '1:8', '110', '1:128'],
      ['011', '1:16', '111', '1:256'],
    ],
  ),
  dents: courbe(
    'Le contenu de TMR0 au cours du temps',
    'Quartz de 4 MHz, prédiviseur 1:64 : TMR0 avance toutes les 64 µs et repasse de 255 à 0 toutes les 16,384 ms (T0IF passe à 1).',
    {
      xMin: 0, xMax: 50, yMin: 0, yMax: 280, xStep: 10, yStep: 50, xLabel: 't (ms)', yLabel: 'TMR0',
      curves: [{
        label: 'TMR0', color: 'blue',
        pieces: [
          { expr: 'x/0.064', from: 0, to: 16.32 },
          { expr: '(x-16.384)/0.064', from: 16.384, to: 32.7 },
          { expr: '(x-32.768)/0.064', from: 32.768, to: 49 },
        ],
      }],
      horizontalLines: [{ y: 255, label: '255 (FFh)', color: 'orange' }],
      verticalLines: [{ x: 16.384, label: 'débordement', color: 'violet' }, { x: 32.768, color: 'violet' }],
    },
  ),
  eecon1: registre(
    'Le registre EECON1',
    'Les bits 7, 6 et 5 ne sont pas utilisés. RD et WR repassent seuls à 0 quand l’opération est finie.',
    {
      nom: 'EECON1 (88h, banque 1)',
      bits: ['—', '—', '—', 'EEIF', 'WRERR', 'WREN', 'WR', 'RD'],
      couleurs: ['slate', 'slate', 'slate', 'orange', 'red', 'violet', 'blue', 'green'],
      notes: 'EEIF : écriture terminée ; WRERR : écriture interrompue (par un reset)\nWREN : autorise l’écriture ; WR : lance l’écriture ; RD : lance la lecture',
    },
  ),
  ecriture: processus(
    'Écrire un octet en EEPROM',
    'La séquence 55h puis AAh dans EECON2 est un verrou de sécurité : sans elle, WR n’a aucun effet.',
    {
      direction: 'vertical',
      steps: [
        { label: 'EEADR ← adresse, EEDATA ← donnée (banque 0)', kind: 'start', color: 'blue' },
        { label: 'Banque 1, WREN ← 1, interruptions coupées (GIE ← 0)', kind: 'process', color: 'violet' },
        { label: 'EECON2 ← 55h, puis EECON2 ← AAh', kind: 'process', color: 'orange' },
        { label: 'WR ← 1 : l’écriture démarre (environ 4 ms)', kind: 'process', color: 'orange' },
        { label: 'GIE ← 1 ; attendre EEIF = 1 (ou WR = 0), puis WREN ← 0', kind: 'end', color: 'green' },
      ],
    },
  ),
};

export const MICRO_CH2: CurriculumChapter = {
  id: C2,
  subjectId: 'lmd_microcontroleur',
  gradeLevel: 'lmd_srit_l2',
  order: 2,
  title: 'Chapitre 2 — Le PIC 16F84A et ses registres',
  summary:
    'Connaître la mémoire programme, le compteur de programme et la pile, la mémoire de données en deux banques et les modes d’adressage, les registres W et STATUS, la configuration des ports (TRIS, pull-up, pull-down), les interruptions et la sauvegarde du contexte, le Timer0 et son prédiviseur, l’EEPROM de données et le chien de garde.',
  contentVersion: 2,
  source: `${SOURCE}, chapitre 2`,
  points: [
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C2}_p1`,
      order: 1,
      title: 'Mémoire programme, compteur de programme et pile',
      summary: 'Situer les vecteurs de reset et d’interruption, comprendre le PC sur 13 bits (PCL et PCLATH) et le fonctionnement de la pile à 8 niveaux.',
      conceptExplanation:
        "Un processeur exécute une à une les instructions de son programme. Le **compteur de programme** (Program Counter, **PC**) contient l’adresse de la prochaine instruction ; il avance d’une case après chaque instruction, sauf en cas de saut.\n\n" +
        "La **mémoire programme** du 16F84A est une Flash de 1 024 mots de 14 bits, d’adresses 0000h à 03FFh. Deux adresses ont un rôle fixé :\n" +
        "• **0000h**, le **vecteur de reset** : après une mise sous tension ou un reset, le PIC commence là ;\n" +
        "• **0004h**, le **vecteur d’interruption** : lors d’une interruption, le PIC saute à cette adresse.\n" +
        "On place donc en 0000h un saut vers le début du programme principal, pour laisser libre l’adresse 0004h.\n\n" +
        "Le PC fait **13 bits**, mais les registres du PIC ne font que 8 bits : il est accessible par deux registres. **PCL** (adresse 02h) contient les 8 bits de poids faible ; **PCLATH** (adresse 0Ah) fournit les 5 bits de poids fort (seuls ses bits 4 à 0 sont utiles), recopiés dans le PC quand on écrit dans PCL. Avec 1 024 mots, le 16F84A n’utilise que 10 bits du PC.\n\n" +
        "La **pile** (stack) garde les **adresses de retour**. Un `call` y empile l’adresse de l’instruction qui suit, puis saute au sous-programme ; `return` (ou `retlw`, `retfie`) dépile cette adresse et y revient. Une interruption empile aussi l’adresse de retour. La pile du 16F84A a **8 niveaux** et n’est pas accessible par le programme : on ne peut pas imbriquer plus de 8 appels (interruptions comprises). Au 9e, la plus ancienne adresse est écrasée sans aucun message d’erreur, et le programme se perd au retour.",
      keyRule:
        'Mémoire programme : 0000h à 03FFh ; 0000h = vecteur de reset, 0004h = vecteur d’interruption. PC = 13 bits = PCLATH (bits 4 à 0) + PCL (8 bits). Pile : 8 adresses de retour ; call empile, return dépile ; au-delà de 8 niveaux, la plus ancienne est écrasée sans alerte.',
      workedExample: {
        title: 'Suivre la pile pendant deux appels',
        statement:
          'Le programme exécute un `call` en 0020h vers un sous-programme A situé en 0100h. A exécute un `call` en 0103h vers un sous-programme B. Que contient la pile, et où reprend-on après chaque `return` ?',
        methodSteps: [
          'Au `call` de 0020h, l’adresse suivante 0021h est empilée ; le PC prend 0100h.',
          'Au `call` de 0103h, 0104h est empilée par-dessus ; la pile contient 0104h (sommet) et 0021h.',
          'Le `return` de B dépile 0104h : on reprend dans A. Le `return` de A dépile 0021h : on revient dans le programme principal.',
        ],
        conclusion: 'La pile fonctionne comme une pile d’assiettes : la dernière adresse empilée est la première reprise. Deux niveaux sur huit sont utilisés ici.',
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Vecteurs',
          stepTitle: 'Deux adresses imposées',
          paragraphText:
            '• **0000h** : vecteur de reset, départ du programme.\n' +
            '• **0004h** : vecteur d’interruption.\n' +
            '• En 0000h, on écrit un saut (`goto debut`) pour laisser 0004h libre.',
          visualSchema: FIG.progMem,
          exercise: qcm(
            'lmd_srit_l2_micro_ch2_p1_q1',
            'Une interruption survient pendant que le PIC 16F84A exécute le programme principal. À quelle adresse de la mémoire programme saute-t-il ?',
            ['0004h', '0000h', '03FFh', '000Ch'],
            0,
            '0004h est le vecteur d’interruption : la routine d’interruption doit commencer à cette adresse (0000h sert après un reset).',
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Le PC',
          stepTitle: 'Un compteur de 13 bits en deux registres',
          paragraphText:
            '• **PCL** (02h) : les 8 bits de poids faible, lisibles et modifiables.\n' +
            '• **PCLATH** (0Ah) : fournit les bits 12 à 8 quand on écrit PCL.\n' +
            '• Le 16F84A (1 024 mots) n’utilise que 10 bits du PC.',
          visualSchema: FIG.pc,
          exercise: trou(
            'lmd_srit_l2_micro_ch2_p1_q2',
            'Le registre qui contient les 8 bits de poids faible du compteur de programme s’appelle ___.',
            ['PCL', 'PCLATH', 'STATUS', 'FSR'],
            0,
            'PCL (Program Counter Low) contient les bits 7 à 0 du PC ; PCLATH fournit les bits de poids fort.',
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Taille',
          stepTitle: 'Combien de bits pour adresser la Flash ?',
          paragraphText:
            '• $2^{10}$ = 1 024 : 10 bits suffisent pour le 16F84A.\n' +
            '• $2^{13}$ = 8 192 : le PC de 13 bits peut adresser 8 K mots.\n' +
            'Les PIC plus gros utilisent tous les bits.',
          exercise: qcm(
            'lmd_srit_l2_micro_ch2_p1_q3',
            'Le PIC 16F628A possède 2 048 mots de mémoire programme. Combien de bits du compteur de programme utilise-t-il ?',
            ['11 bits', '13 bits', '10 bits', '14 bits'],
            0,
            '2 048 = $2^{11}$ : il faut 11 bits, soit les 8 bits de PCL et les bits 2 à 0 venus de PCLATH.',
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Pile',
          stepTitle: 'Empiler et dépiler',
          paragraphText:
            '1. `call` : empile l’adresse suivante, puis saute.\n' +
            '2. `return` : dépile et revient à cette adresse.\n' +
            '3. La dernière adresse empilée est la première reprise.',
          exercise: qcm(
            'lmd_srit_l2_micro_ch2_p1_q4',
            'Un `call` situé à l’adresse 0035h appelle un sous-programme placé en 0200h. Quelle adresse est empilée ?',
            ['0036h', '0035h', '0200h', '0201h'],
            0,
            'La pile garde l’adresse de l’instruction qui suit le call (0035h + 1), pour y revenir au return.',
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Débordement',
          stepTitle: 'Huit niveaux, pas un de plus',
          paragraphText:
            '• La pile a **8 niveaux**, interruptions comprises.\n' +
            '• Au 9e appel imbriqué, la plus ancienne adresse est **écrasée**.\n' +
            '• Aucun indicateur ne le signale : le programme se perd au retour.',
          exercise: vraiFaux(
            'lmd_srit_l2_micro_ch2_p1_q5',
            'Vrai ou faux : sur le 16F84A, si un programme imbrique 9 appels de sous-programmes, un bit de STATUS signale le débordement de la pile.',
            false,
            'Faux : aucun indicateur n’existe ; la plus ancienne adresse de retour est écrasée silencieusement. Il faut compter soi-même les niveaux utilisés.',
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'exemple',
          stepBadge: 'Exemple',
          stepTheme: 'Interruption',
          stepTitle: 'La pile pendant une interruption',
          paragraphText:
            '• L’interruption empile aussi une adresse de retour.\n' +
            '• Un programme qui imbrique déjà 7 appels ne laisse qu’un niveau libre.\n' +
            '• La routine d’interruption doit donc éviter les call profonds.',
          exercise: qcm(
            'lmd_srit_l2_micro_ch2_p1_q6',
            'Le programme principal est dans un sous-programme appelé par un autre sous-programme (2 niveaux occupés). Une interruption survient et sa routine fait un call. Combien de niveaux de pile sont alors occupés ?',
            ['4', '3', '2', '8'],
            0,
            '2 niveaux des appels, + 1 pour l’interruption, + 1 pour le call de la routine : 4 niveaux sur 8.',
          ),
        },
        relierStep(
          7,
          'la mémoire programme',
          'Associe chaque élément à son rôle.',
          relier(
            'lmd_srit_l2_micro_ch2_p1_q7',
            'Relie chaque élément à son rôle.',
            [
              ['0000h', 'départ après un reset'],
              ['0004h', 'départ d’une interruption'],
              ['Pile', 'adresses de retour'],
              ['PCLATH', 'bits de poids fort du PC'],
            ],
            'Ces repères expliquent pourquoi tout programme PIC commence par un goto en 0000h.',
          ),
        ),
      ],
    }),
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C2}_p2`,
      order: 2,
      title: 'Mémoire de données, banques et modes d’adressage',
      summary: 'Situer les registres spéciaux et les octets libres de la mémoire de données, changer de banque avec RP0 et utiliser les adressages immédiat, direct et indirect (FSR et INDF).',
      conceptExplanation:
        "La **mémoire de données** (RAM) contient deux sortes de registres :\n" +
        "• les **registres spéciaux** (SFR) qui pilotent le PIC : TMR0, STATUS, PORTA, PORTB, INTCON, TRISA, TRISB, OPTION_REG… ;\n" +
        "• les **registres d’usage général** (GPR) : 68 octets libres, de 0Ch à 4Fh, pour les variables du programme.\n\n" +
        "Elle est découpée en deux **banques** : banque 0 (adresses 00h à 7Fh) et banque 1 (80h à FFh). Une instruction ne contient que 7 bits d’adresse ; le 8e bit vient du bit **RP0** du registre STATUS : RP0 = 0 → banque 0, RP0 = 1 → banque 1. Certains registres existent dans les deux banques (STATUS, PCL, FSR, PCLATH, INTCON), et les 68 octets libres sont visibles depuis les deux. D’autres n’existent que dans une banque : PORTB (06h) en banque 0, TRISB (86h) en banque 1.\n\n" +
        "Changer de banque : `bsf STATUS,RP0` (vers la banque 1), `bcf STATUS,RP0` (retour en banque 0).\n\n" +
        "Trois **modes d’adressage** :\n" +
        "• **immédiat** : la valeur fait partie de l’instruction : `movlw 0x25` met 25h dans W ;\n" +
        "• **direct** : l’instruction contient l’adresse de la case : `movf 0x20,W` copie dans W le contenu de la case 20h ;\n" +
        "• **indirect** : l’adresse est rangée dans le registre **FSR** ; lire ou écrire **INDF** agit sur la case pointée par FSR. C’est l’outil des tableaux : on parcourt une zone en incrémentant FSR. INDF n’est pas une vraie case : c’est une fenêtre sur la case désignée par FSR.",
      keyRule:
        'RAM : registres spéciaux (00h à 0Bh) + 68 octets libres (0Ch à 4Fh). Banque choisie par RP0 (STATUS bit 5) : `bsf STATUS,RP0` → banque 1, `bcf STATUS,RP0` → banque 0. Immédiat : valeur dans l’instruction ; direct : adresse dans l’instruction ; indirect : adresse dans FSR, accès par INDF.',
      workedExample: {
        title: 'Effacer une zone de mémoire par adressage indirect',
        statement: 'Écrire la boucle qui met à 0 les cases 20h à 2Fh (16 octets).',
        methodSteps: [
          'Pointer la première case : `movlw 0x20` puis `movwf FSR`.',
          'Boucle : `clrf INDF` efface la case pointée, puis `incf FSR,F` passe à la suivante.',
          'Arrêt : comparer FSR à 30h (`movlw 0x30`, `subwf FSR,W`, `btfss STATUS,Z`, `goto boucle`).',
        ],
        conclusion: 'En six instructions, on traite 16 cases : l’adressage indirect évite d’écrire seize fois `clrf`.',
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Carte',
          stepTitle: 'Registres spéciaux et cases libres',
          paragraphText:
            '• **SFR** : registres de pilotage (STATUS, PORTB, TRISB, INTCON…).\n' +
            '• **GPR** : 68 octets libres, de 0Ch à 4Fh, pour les variables.\n' +
            'Chaque SFR a une adresse fixe.',
          visualSchema: FIG.dataMem,
          exercise: qcm(
            'lmd_srit_l2_micro_ch2_p2_q1',
            'Un programmeur veut créer trois variables compteur, seuil et mesure dans la RAM du 16F84A. Quelles adresses peut-il choisir ?',
            ['0Ch, 0Dh et 0Eh', '05h, 06h et 07h', '01h, 02h et 03h', '81h, 82h et 83h'],
            0,
            'Les variables vont dans les octets libres (0Ch à 4Fh) ; les adresses basses et 81h à 83h sont des registres spéciaux (TMR0, PCL, STATUS, OPTION_REG…).',
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Banques',
          stepTitle: 'Le bit RP0 choisit la banque',
          paragraphText:
            '• RP0 = 0 → banque 0 (PORTA, PORTB, TMR0…).\n' +
            '• RP0 = 1 → banque 1 (TRISA, TRISB, OPTION_REG…).\n' +
            '• `bsf STATUS,RP0` / `bcf STATUS,RP0`.',
          exercise: qcm(
            'lmd_srit_l2_micro_ch2_p2_q2',
            'Le programme veut écrire dans OPTION_REG (adresse 81h). Que doit-il faire juste avant ?',
            ['Mettre RP0 à 1 avec `bsf STATUS,RP0`', 'Mettre RP0 à 0 avec `bcf STATUS,RP0`', 'Mettre 81h dans PCL', 'Rien : OPTION_REG est dans les deux banques'],
            0,
            'OPTION_REG n’existe qu’en banque 1 : il faut RP0 = 1 avant l’écriture, puis revenir en banque 0.',
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Adressage',
          stepTitle: 'Immédiat, direct, indirect',
          paragraphText:
            '• **Immédiat** : la valeur est dans l’instruction (`movlw 0x25`).\n' +
            '• **Direct** : l’adresse est dans l’instruction (`movf 0x20,W`).\n' +
            '• **Indirect** : l’adresse est dans FSR, on accède par INDF.',
          visualSchema: FIG.adressage,
          exercise: qcm(
            'lmd_srit_l2_micro_ch2_p2_q3',
            'La case 3Ah contient 07h. Que contient W après `movlw 0x3A` ?',
            ['3Ah', '07h', '00h', 'le contenu de la case pointée par FSR'],
            0,
            'movlw est un adressage immédiat : la valeur 3Ah elle-même est chargée dans W, sans lire la case 3Ah (il faudrait `movf 0x3A,W` pour obtenir 07h).',
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'FSR et INDF',
          stepTitle: 'Parcourir un tableau',
          paragraphText:
            '1. Mettre l’adresse de départ dans **FSR**.\n' +
            '2. Lire ou écrire **INDF** : on agit sur la case pointée.\n' +
            '3. `incf FSR,F` passe à la case suivante ; on boucle.',
          exercise: qcm(
            'lmd_srit_l2_micro_ch2_p2_q4',
            'FSR contient 25h et la case 25h contient 9Ah. Que fait `movf INDF,W` ?',
            ['W reçoit 9Ah', 'W reçoit 25h', 'W reçoit 00h, car INDF est vide', 'FSR reçoit 9Ah'],
            0,
            'INDF est une fenêtre sur la case dont l’adresse est dans FSR : lire INDF revient à lire la case 25h, qui contient 9Ah.',
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Mauvaise banque',
          stepTitle: 'TRISB ou PORTB ?',
          paragraphText:
            '• TRISB (86h) et PORTB (06h) ont les **mêmes 7 bits** d’adresse.\n' +
            '• En banque 0, `movwf TRISB` écrit en réalité dans **PORTB**.\n' +
            '• L’assembleur avertit seulement (« not in bank 0 ») : vérifier RP0.',
          exercise: vraiFaux(
            'lmd_srit_l2_micro_ch2_p2_q5',
            'Vrai ou faux : si RP0 vaut 0, l’instruction `movwf TRISB` configure quand même la direction des broches du port B.',
            false,
            'Faux : l’instruction ne garde que 7 bits d’adresse (06h) ; avec RP0 = 0, elle écrit dans PORTB. Il faut d’abord `bsf STATUS,RP0`.',
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'exemple',
          stepBadge: 'Exemple',
          stepTheme: 'Boucle',
          stepTitle: 'Effacer des cases à la suite',
          paragraphText:
            '`movlw 0x20` puis `movwf FSR` : départ en 20h.\n' +
            'Boucle : `clrf INDF`, puis `incf FSR,F`.\n' +
            'On s’arrête quand FSR atteint la fin de la zone.',
          exercise: qcm(
            'lmd_srit_l2_micro_ch2_p2_q6',
            'Une boucle met à 0 la case pointée, incrémente FSR et s’arrête quand FSR vaut 4Ah. FSR valait 40h au départ. Combien de cases sont effacées ?',
            ['10', '9', '11', '74'],
            0,
            'Les cases 40h à 49h sont effacées : de 40h à 49h il y a 4Ah − 40h = 0Ah = 10 cases.',
          ),
        },
        relierStep(
          7,
          'l’adressage',
          'Associe chaque instruction ou registre à son mode d’accès.',
          relier(
            'lmd_srit_l2_micro_ch2_p2_q7',
            'Relie chaque élément à ce qu’il fait.',
            [
              ['movlw 0x10', 'charge la valeur 10h'],
              ['movf 0x10,W', 'lit la case 10h'],
              ['INDF', 'case pointée par FSR'],
              ['RP0 = 1', 'sélectionne la banque 1'],
            ],
            'Valeur, adresse ou pointeur : savoir lequel est dans l’instruction évite la plupart des erreurs en assembleur.',
          ),
        ),
      ],
    }),
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C2}_p3`,
      order: 3,
      title: 'Le registre de travail W et le registre STATUS',
      summary: 'Utiliser W comme accumulateur et interpréter les bits de STATUS : C, DC, Z après une opération, PD et TO après un arrêt, RP0 pour la banque.',
      conceptExplanation:
        "**W** (Working register) est le **registre de travail** du PIC, de 8 bits. Presque toutes les opérations passent par lui : on y charge une valeur, on la combine avec une case mémoire, et le résultat va soit dans W, soit dans la case. W n’a pas d’adresse dans la mémoire de données.\n\n" +
        "**STATUS** (adresse 03h, visible dans les deux banques) décrit l’état du processeur. Chaque bit est un **indicateur** (flag) :\n" +
        "• **b0, C** (Carry, retenue) : le 9e bit d’un résultat. Après une addition, C = 1 si le résultat dépasse 255 (FFh). Après une **soustraction**, C = 1 s’il n’y a **pas d’emprunt** (résultat positif ou nul) et C = 0 si le résultat est négatif ;\n" +
        "• **b1, DC** (Digit Carry) : retenue du bit 3 vers le bit 4, utile pour les nombres codés en BCD ;\n" +
        "• **b2, Z** (Zero) : Z = 1 si le résultat de l’opération est **nul** ;\n" +
        "• **b3, PD** (Power Down, actif à 0) : passe à 1 à la mise sous tension et après `clrwdt`, à 0 après `sleep` ;\n" +
        "• **b4, TO** (Time Out, actif à 0) : passe à 1 à la mise sous tension, après `clrwdt` et `sleep`, à 0 quand le chien de garde a débordé. PD et TO permettent de savoir pourquoi le PIC a redémarré ;\n" +
        "• **b5, RP0** : choix de la banque (0 ou 1) ;\n" +
        "• **b6, RP1** et **b7, IRP** : prévus pour les PIC à 4 banques ; à laisser à 0 sur le 16F84A.\n\n" +
        "Toutes les instructions ne modifient pas les indicateurs : `addwf` modifie C, DC et Z ; `movf` modifie Z ; `movwf`, `movlw`, `swapf`, `decfsz` n’en modifient aucun. Le tableau du jeu d’instructions indique, pour chacune, les bits touchés.",
      keyRule:
        'W : registre de travail de 8 bits. STATUS : C (b0) = retenue, ou absence d’emprunt après une soustraction ; DC (b1) = retenue du bit 3 ; Z (b2) = résultat nul ; PD (b3) et TO (b4), actifs à 0 : cause du redémarrage ; RP0 (b5) = banque.',
      workedExample: {
        title: 'Une addition qui déborde',
        statement: 'W contient 9Ch et la case NB contient 7Ah. On exécute `addwf NB,W`. Que contiennent W et les bits C, DC, Z ?',
        methodSteps: [
          'Somme : 9Ch + 7Ah = 156 + 122 = 278, qui dépasse 255.',
          'Sur 8 bits : 278 − 256 = 22 = 16h, rangé dans W (d = W) ; le 9e bit donne **C = 1**.',
          'Quartets bas : Ch + Ah = 12 + 10 = 22 > 15 : **DC = 1**. Le résultat n’est pas nul : **Z = 0**.',
        ],
        conclusion: 'W = 16h, C = 1, DC = 1, Z = 0 ; NB garde 7Ah.',
        visualSchema: FIG.addition,
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Registre W',
          stepTitle: 'L’accumulateur du PIC',
          paragraphText:
            '• **W** : registre de travail de 8 bits, sans adresse en RAM.\n' +
            '• Les calculs combinent W et une case ou une valeur.\n' +
            '• Le résultat va dans W (d = W) ou dans la case (d = F).',
          exercise: trou(
            'lmd_srit_l2_micro_ch2_p3_q1',
            'Pour copier une valeur d’une case mémoire vers une autre, le PIC la fait passer par le registre ___.',
            ['W', 'PCL', 'STATUS', 'INTCON'],
            0,
            'Le PIC n’a pas d’instruction case vers case : on fait `movf A,W` puis `movwf B`, en passant par W.',
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'STATUS',
          stepTitle: 'Les huit bits de STATUS',
          paragraphText:
            '• **C** (b0) : retenue ; **DC** (b1) : retenue du bit 3 ; **Z** (b2) : résultat nul.\n' +
            '• **PD** (b3), **TO** (b4) : cause du dernier arrêt.\n' +
            '• **RP0** (b5) : banque ; RP1 et IRP à 0 sur le 16F84A.',
          visualSchema: FIG.status,
          exercise: qcm(
            'lmd_srit_l2_micro_ch2_p3_q2',
            'W contient F0h. On exécute `addlw 0x10`. Que valent W, C et Z ?',
            ['W = 00h, C = 1, Z = 1', 'W = 100h, C = 0, Z = 0', 'W = 00h, C = 0, Z = 1', 'W = F0h, C = 1, Z = 0'],
            0,
            'F0h + 10h = 100h : sur 8 bits il reste 00h (donc Z = 1) et le 9e bit passe dans C (C = 1).',
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Indicateurs',
          stepTitle: 'Trouver C, DC et Z après une addition',
          paragraphText:
            '1. Additionner : si le total dépasse 255, **C = 1** et on retire 256.\n' +
            '2. Additionner les quartets de droite : s’ils dépassent 15, **DC = 1**.\n' +
            '3. Si le résultat sur 8 bits vaut 0, **Z = 1**.',
          visualSchema: FIG.addition,
          exercise: qcm(
            'lmd_srit_l2_micro_ch2_p3_q3',
            'W contient 3Ah et on ajoute 48h avec `addlw 0x48`. Que valent W, C et DC ?',
            ['W = 82h, C = 0, DC = 1', 'W = 82h, C = 1, DC = 0', 'W = 72h, C = 0, DC = 0', 'W = 82h, C = 0, DC = 0'],
            0,
            '3Ah + 48h = 58 + 72 = 130 = 82h, inférieur à 255 : C = 0. Quartets bas : Ah + 8h = 18 > 15 : DC = 1.',
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Soustraction',
          stepTitle: 'C = 1 veut dire « pas d’emprunt »',
          paragraphText:
            '• `subwf f,d` calcule **f − W** ; `sublw k` calcule **k − W**.\n' +
            '• Résultat positif ou nul : **C = 1** (pas d’emprunt).\n' +
            '• Résultat négatif : **C = 0** (emprunt).',
          exercise: qcm(
            'lmd_srit_l2_micro_ch2_p3_q4',
            'La case TEMP contient 05h et W contient 08h. Après `subwf TEMP,W`, que valent W et C ?',
            ['W = FDh, C = 0', 'W = 03h, C = 1', 'W = FDh, C = 1', 'W = 03h, C = 0'],
            0,
            'subwf calcule TEMP − W = 5 − 8 = −3, codé FDh sur 8 bits. Le résultat est négatif : il y a eu emprunt, donc C = 0.',
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'PD et TO',
          stepTitle: 'Pourquoi le PIC a-t-il redémarré ?',
          paragraphText:
            '• Mise sous tension : TO = 1, PD = 1.\n' +
            '• Après `sleep` : PD = 0.\n' +
            '• Débordement du chien de garde : **TO = 0**.\n' +
            'En testant ces bits au démarrage, on adapte la suite.',
          exercise: qcm(
            'lmd_srit_l2_micro_ch2_p3_q5',
            'Au démarrage, le programme lit TO = 0 dans STATUS, alors que le PIC n’était pas en sommeil. Que s’est-il passé ?',
            ['Le chien de garde a débordé : le programme s’était sans doute bloqué', 'Une simple mise sous tension', 'Une instruction clrwdt vient d’être exécutée', 'Le Timer0 a débordé'],
            0,
            'TO passe à 0 uniquement au débordement du chien de garde ; hors sommeil, cela signifie que le programme n’a pas exécuté clrwdt à temps.',
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'exemple',
          stepBadge: 'Exemple',
          stepTheme: 'Bits touchés',
          stepTitle: 'Toutes les instructions ne touchent pas STATUS',
          paragraphText:
            '• `addwf`, `subwf` : C, DC et Z.\n' +
            '• `movf`, `incf`, `clrf`, `andwf` : Z seulement.\n' +
            '• `movwf`, `movlw`, `swapf`, `decfsz`, `bsf` : aucun.',
          exercise: vraiFaux(
            'lmd_srit_l2_micro_ch2_p3_q6',
            'Vrai ou faux : l’instruction `movf COMPTEUR,F` (qui recopie COMPTEUR sur lui-même) permet de tester si COMPTEUR vaut zéro.',
            true,
            'Vrai : movf modifie le bit Z ; recopier la case sur elle-même ne change pas sa valeur, mais Z passe à 1 si elle vaut 0.',
          ),
        },
        relierStep(
          7,
          'les indicateurs de STATUS',
          'Associe chaque bit de STATUS à sa signification.',
          relier(
            'lmd_srit_l2_micro_ch2_p3_q7',
            'Relie chaque bit à sa signification.',
            [
              ['C', 'retenue ou absence d’emprunt'],
              ['Z', 'résultat nul'],
              ['TO = 0', 'débordement du chien de garde'],
              ['RP0', 'choix de la banque'],
            ],
            'Les tests du programme (btfss STATUS,Z ou btfsc STATUS,C) reposent tous sur ces indicateurs.',
          ),
        ),
      ],
    }),
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C2}_p4`,
      order: 4,
      title: 'Les ports d’entrée / sortie, pull-up et pull-down',
      summary: 'Configurer les broches en entrée ou en sortie avec TRISA et TRISB, lire et écrire PORTA et PORTB, câbler un bouton avec une résistance de tirage et une LED avec sa résistance.',
      conceptExplanation:
        "Le 16F84A a **13 broches d’entrée / sortie** : le **port A** (RA0 à RA4, 5 bits) et le **port B** (RB0 à RB7, 8 bits). Chaque port est piloté par deux registres :\n" +
        "• **TRISA** / **TRISB** (banque 1, 85h et 86h) fixent la **direction** de chaque broche : bit à **1** → **entrée** (Input), bit à **0** → **sortie** (Output). Moyen mnémotechnique : 1 ressemble à I, 0 ressemble à O. Au reset, tous les bits TRIS valent 1 : toutes les broches sont des entrées, ce qui évite de commander un appareil par erreur ;\n" +
        "• **PORTA** / **PORTB** (banque 0, 05h et 06h) : écrire met les sorties à 0 ou à 1 ; lire donne l’état des broches.\n\n" +
        "Configuration type : `bsf STATUS,RP0`, `movlw B'00001111'`, `movwf TRISB`, `bcf STATUS,RP0` → RB7 à RB4 en sorties, RB3 à RB0 en entrées. Puis `bsf PORTB,7` met RB7 à 1.\n\n" +
        "Particularités : chaque broche fournit ou absorbe au plus **25 mA** ; **RA4** est à **drain ouvert** en sortie (elle sait tirer vers 0 mais pas fournir le niveau haut : il faut une résistance de rappel vers VDD) et sert aussi d’entrée T0CKI ; le port B dispose de **résistances de pull-up internes**, activées quand le bit **RBPU** d’OPTION_REG vaut **0**, pour les broches configurées en entrée.\n\n" +
        "Une entrée ne doit jamais rester **en l’air** (non reliée) : elle capterait les parasites comme une antenne et donnerait un état imprévisible. On la tire vers un niveau connu :\n" +
        "• **pull-up** : résistance (souvent 10 kΩ) entre l’entrée et VDD, bouton vers la masse → bouton relâché : 1 ; appuyé : 0 (logique inversée) ;\n" +
        "• **pull-down** : résistance vers la masse, bouton vers VDD → relâché : 0 ; appuyé : 1.\n" +
        "Bouton appuyé, la résistance de pull-up consomme $I = V_{DD} / R$ (0,5 mA pour 10 kΩ sous 5 V).\n\n" +
        "Une **LED** sur une sortie se protège par une résistance série : $R = (V_{DD} - V_{LED}) / I$. Pour une LED rouge (2 V) à 10 mA sous 5 V : R = 3 / 0,010 = 300 Ω, valeur normalisée 330 Ω.",
      keyRule:
        'TRIS : 1 = entrée (I), 0 = sortie (O) ; tout en entrée au reset. TRIS en banque 1, PORT en banque 0. 25 mA max par broche ; RA4 à drain ouvert ; pull-up internes du port B si RBPU = 0. Entrée jamais en l’air : pull-up (appuyé = 0) ou pull-down (appuyé = 1). LED : $R = (V_{DD} - V_{LED}) / I$.',
      workedExample: {
        title: 'Un bouton et une LED',
        statement: 'Un bouton est câblé sur RB0 avec une résistance de pull-up, une LED rouge (2 V, 10 mA) sur RB7. Configurer le port B et choisir la résistance de la LED (alimentation 5 V).',
        methodSteps: [
          'RB0 en entrée (bit 0 de TRISB à 1), RB7 en sortie (bit 7 à 0) ; les autres broches en entrée par prudence : TRISB = B’01111111’ = 7Fh.',
          'Code : `bsf STATUS,RP0`, `movlw 0x7F`, `movwf TRISB`, `bcf STATUS,RP0`.',
          'Résistance de la LED : R = (5 − 2) / 0,010 = 300 Ω ; on prend la valeur normalisée supérieure, 330 Ω.',
        ],
        conclusion: 'TRISB = 7Fh, R = 330 Ω ; bouton appuyé, le programme lit RB0 = 0.',
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'TRIS',
          stepTitle: 'Entrée ou sortie ?',
          paragraphText:
            '• Bit de TRIS à **1** : broche en **entrée** (I comme Input).\n' +
            '• Bit de TRIS à **0** : broche en **sortie** (O comme Output).\n' +
            '• Au reset, TRIS = tout à 1 : tout en entrée.',
          visualSchema: FIG.trisb,
          exercise: qcm(
            'lmd_srit_l2_micro_ch2_p4_q1',
            'On veut RB0, RB1 et RB2 en entrées et toutes les autres broches du port B en sorties. Quelle valeur faut-il écrire dans TRISB ?',
            ['B’00000111’ (07h)', 'B’11111000’ (F8h)', 'B’11100000’ (E0h)', 'B’00001111’ (0Fh)'],
            0,
            'Les bits 0, 1 et 2 à 1 (entrées), les bits 3 à 7 à 0 (sorties) : 0000 0111 = 07h.',
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Configurer',
          stepTitle: 'Les quatre lignes de configuration',
          paragraphText:
            '1. `bsf STATUS,RP0` : banque 1.\n' +
            '2. `movlw` la valeur voulue.\n' +
            '3. `movwf TRISB` (ou TRISA).\n' +
            '4. `bcf STATUS,RP0` : retour en banque 0 pour utiliser PORTB.',
          exercise: qcm(
            'lmd_srit_l2_micro_ch2_p4_q2',
            'Après la configuration du port B, le programme veut mettre la sortie RB5 à 1. Quelle instruction convient, en banque 0 ?',
            ['`bsf PORTB,5`', '`bsf TRISB,5`', '`bcf PORTB,5`', '`movlw 5`'],
            0,
            'C’est PORTB qui commande le niveau des sorties ; bsf met le bit 5 à 1. Modifier TRISB changerait la direction de la broche.',
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Particularités',
          stepTitle: 'Ce qu’il faut savoir sur les ports',
          paragraphText:
            '• 25 mA au plus par broche.\n' +
            '• **RA4** : drain ouvert en sortie (il faut une résistance vers VDD pour le niveau haut).\n' +
            '• Port B : pull-up internes activées par **RBPU = 0**.',
          exercise: qcm(
            'lmd_srit_l2_micro_ch2_p4_q3',
            'Un montage commande un relais qui demande 60 mA directement depuis une broche du PIC. Quel est le problème ?',
            [
              'Une broche ne fournit que 25 mA au plus : il faut un transistor de commande',
              'Aucun : une broche fournit jusqu’à 100 mA',
              'Le relais doit être branché sur RA4 uniquement',
              'Il suffit de mettre RBPU à 0',
            ],
            0,
            'Le courant maximal d’une broche est 25 mA ; au-delà, on intercale un transistor (ou un circuit de puissance) qui commute le courant du relais.',
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Tirage',
          stepTitle: 'Pull-up et pull-down',
          paragraphText:
            '• Une entrée **en l’air** donne un état imprévisible.\n' +
            '• **Pull-up** : R vers VDD, bouton vers la masse → appuyé = **0**.\n' +
            '• **Pull-down** : R vers la masse, bouton vers VDD → appuyé = **1**.',
          visualSchema: FIG.pullup,
          exercise: qcm(
            'lmd_srit_l2_micro_ch2_p4_q4',
            'Un bouton est relié entre RB3 et le +5 V, avec une résistance de 10 kΩ entre RB3 et la masse. Que lit le programme sur RB3 quand le bouton est relâché, puis appuyé ?',
            ['0 puis 1', '1 puis 0', '1 puis 1', 'Un état imprévisible'],
            0,
            'C’est un montage pull-down : relâché, la résistance tire RB3 à la masse (0) ; appuyé, RB3 est reliée au +5 V (1).',
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'LED',
          stepTitle: 'Calculer la résistance d’une LED',
          paragraphText:
            '1. Tension aux bornes de R : $V_{DD} - V_{LED}$.\n' +
            '2. $R = (V_{DD} - V_{LED}) / I$.\n' +
            '3. Prendre la valeur normalisée juste au-dessus.\n' +
            'Exemple : (5 − 2) / 0,010 = 300 Ω → 330 Ω.',
          visualSchema: FIG.led,
          exercise: qcm(
            'lmd_srit_l2_micro_ch2_p4_q5',
            'Une LED verte a une tension de 2,2 V et doit être traversée par 14 mA. L’alimentation est de 5 V. Quelle résistance faut-il calculer ?',
            ['200 Ω', '357 Ω', '157 Ω', '2 000 Ω'],
            0,
            'R = (5 − 2,2) / 0,014 = 2,8 / 0,014 = 200 Ω (valeur normalisée : 220 Ω, pour rester sous 14 mA).',
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Logique inversée',
          stepTitle: 'Avec une pull-up, appuyé = 0',
          paragraphText:
            '• Montage pull-up : bouton appuyé → l’entrée lit **0**.\n' +
            '• Le programme doit tester le niveau **bas** (`btfss PORTB,0` saute si le bit vaut 1).\n' +
            'Bouton appuyé, R consomme $V_{DD}/R$.',
          exercise: vraiFaux(
            'lmd_srit_l2_micro_ch2_p4_q6',
            'Vrai ou faux : avec une résistance de pull-up de 4,7 kΩ sous 5 V, le courant qui la traverse quand le bouton est appuyé vaut environ 1,1 mA.',
            true,
            'Vrai : bouton appuyé, la résistance a 5 V à ses bornes : I = 5 / 4 700 ≈ 1,06 mA. Relâché, aucun courant ne circule.',
          ),
        },
        relierStep(
          7,
          'les ports',
          'Associe chaque élément à son effet.',
          relier(
            'lmd_srit_l2_micro_ch2_p4_q7',
            'Relie chaque élément à son effet.',
            [
              ['Bit TRIS à 1', 'broche en entrée'],
              ['Bit TRIS à 0', 'broche en sortie'],
              ['RBPU = 0', 'pull-up internes actives'],
              ['Pull-down', 'bouton appuyé lu à 1'],
            ],
            'Direction, niveau de repos et protection des broches : trois réglages à faire avant d’utiliser un port.',
          ),
        ),
      ],
    }),
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C2}_p5`,
      order: 5,
      title: 'Les interruptions et la sauvegarde du contexte',
      summary: 'Comprendre une rupture de séquence asynchrone, autoriser une interruption dans INTCON, suivre ce que fait le PIC, sauvegarder W et STATUS avec swapf et sortir par retfie.',
      conceptExplanation:
        "Une **interruption** est une rupture du déroulement normal du programme, provoquée par un **événement** (front sur une broche, débordement d’un timer…) qui peut arriver à **n’importe quel moment** : c’est une rupture de séquence **asynchrone**. Les sauts écrits dans le programme (goto, call, btfss) sont, eux, des ruptures **synchrones**. L’intérêt : réagir tout de suite à un événement sans surveiller sans cesse la broche (scrutation).\n\n" +
        "Le 16F84A a **4 sources** : front sur **RB0/INT** (montant ou descendant selon INTEDG), **changement d’état** d’une des broches RB4 à RB7, **débordement de TMR0** (passage de FFh à 00h) et **fin d’écriture en EEPROM**.\n\n" +
        "Le registre **INTCON** (0Bh, dans les deux banques) les règle : **GIE** (bit 7) est l’interrupteur général ; **EEIE**, **T0IE**, **INTE**, **RBIE** autorisent chaque source ; **T0IF**, **INTF**, **RBIF** sont les **drapeaux** qui passent à 1 quand l’événement se produit (le drapeau EEIF est dans EECON1). Une interruption a lieu si son drapeau passe à 1, que son autorisation vaut 1 **et** que GIE vaut 1. Exemple : interruption du Timer0 seule → GIE = 1 et T0IE = 1 : INTCON = 1010 0000 = A0h.\n\n" +
        "Déroulement : l’**instruction en cours se termine** (elle n’est jamais coupée) ; le PIC met **GIE à 0** (une interruption ne peut donc pas en interrompre une autre), **empile** l’adresse de retour et saute en **0004h**. La routine teste les drapeaux pour savoir quelle source a agi, traite l’événement et **remet le drapeau à 0** (sinon la routine recommencerait aussitôt ; pour RBIF, il faut d’abord lire PORTB). Elle se termine par **`retfie`**, qui dépile l’adresse de retour et remet GIE à 1 en une seule opération.\n\n" +
        "Le matériel ne sauve que l’adresse de retour. Si la routine modifie **W** et **STATUS**, le programme principal retrouverait des valeurs fausses : on sauvegarde le **contexte**. On sauve W en premier (`movwf` ne touche pas STATUS), puis STATUS par `swapf STATUS,W`. Pour restaurer, on ne peut pas utiliser `movf WTEMP,W`, qui modifierait Z après la restauration de STATUS : on utilise **`swapf`**, qui ne modifie aucun indicateur. Comme swapf échange les deux quartets de l’octet, on l’emploie deux fois de suite pour retrouver l’ordre normal.",
      keyRule:
        'Interruption = rupture asynchrone. 4 sources : RB0/INT, RB4 à RB7, débordement TMR0, fin d’écriture EEPROM. Condition : drapeau = 1, autorisation = 1 et GIE = 1. Le PIC finit l’instruction, met GIE à 0, empile, saute en 0004h. Routine : sauver W puis STATUS (swapf), traiter, effacer le drapeau, restaurer avec swapf, `retfie`.',
      workedExample: {
        title: 'Autoriser l’interruption de RB0 sur front descendant',
        statement: 'Un bouton (pull-up) sur RB0 doit déclencher une interruption à l’appui. Quels bits faut-il régler ?',
        methodSteps: [
          'Appui = passage de 1 à 0 : front descendant, donc INTEDG = 0 dans OPTION_REG (banque 1).',
          'Autoriser la source : INTE = 1 ; effacer un éventuel drapeau ancien : INTF = 0.',
          'Interrupteur général : GIE = 1. INTCON = 1001 0000 = 90h.',
        ],
        conclusion: 'INTEDG = 0, puis INTCON = 90h ; dans la routine, on remettra INTF à 0 avant retfie.',
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Interruption',
          stepTitle: 'Une rupture asynchrone',
          paragraphText:
            '• **Asynchrone** : provoquée par un événement, à un moment imprévisible.\n' +
            '• **Synchrone** : saut écrit dans le programme (goto, call, btfss).\n' +
            '• Avantage : réagir aussitôt, sans scruter la broche en boucle.',
          exercise: qcm(
            'lmd_srit_l2_micro_ch2_p5_q1',
            'Parmi ces ruptures de séquence, laquelle est asynchrone ?',
            ['Le débordement du Timer0 qui déclenche la routine en 0004h', 'Un goto vers une étiquette', 'Un call vers un sous-programme', 'Un btfss qui saute l’instruction suivante'],
            0,
            'Le débordement du timer survient à un instant qui ne dépend pas de l’endroit du programme : c’est une interruption, rupture asynchrone. Les trois autres sont écrites dans le programme.',
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'INTCON',
          stepTitle: 'Autorisations et drapeaux',
          paragraphText:
            '• **GIE** (bit 7) : interrupteur général.\n' +
            '• **EEIE, T0IE, INTE, RBIE** : autorisation de chaque source.\n' +
            '• **T0IF, INTF, RBIF** : drapeaux levés par l’événement.\n' +
            'Exemple : Timer0 seul → INTCON = A0h.',
          visualSchema: FIG.intcon,
          exercise: qcm(
            'lmd_srit_l2_micro_ch2_p5_q2',
            'On veut une interruption à la fin de chaque écriture en EEPROM, et aucune autre. Quelle valeur écrire dans INTCON ?',
            ['C0h (GIE = 1, EEIE = 1)', 'A0h (GIE = 1, T0IE = 1)', '40h (EEIE = 1 seul)', '90h (GIE = 1, INTE = 1)'],
            0,
            'Il faut l’autorisation de la source (EEIE, bit 6) et l’interrupteur général (GIE, bit 7) : 1100 0000 = C0h. EEIE seul ne suffit pas.',
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Sources',
          stepTitle: 'Les quatre sources',
          paragraphText:
            '• Front sur **RB0/INT** ; changement sur **RB4 à RB7**.\n' +
            '• Débordement de **TMR0** (FFh → 00h).\n' +
            '• Fin d’écriture en **EEPROM** (drapeau EEIF dans EECON1).',
          visualSchema: FIG.sources,
          exercise: trou(
            'lmd_srit_l2_micro_ch2_p5_q3',
            'Un clavier dont les touches sont reliées à RB4, RB5, RB6 et RB7 peut réveiller le programme grâce à l’interruption autorisée par le bit ___.',
            ['RBIE', 'INTE', 'T0IE', 'EEIE'],
            0,
            'RBIE autorise l’interruption sur changement d’état des broches RB4 à RB7 ; son drapeau est RBIF.',
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Déroulement',
          stepTitle: 'Ce que fait le PIC, puis la routine',
          paragraphText:
            '1. Le PIC finit l’instruction, met **GIE à 0**, empile, saute en **0004h**.\n' +
            '2. La routine sauve W et STATUS, teste les drapeaux, traite.\n' +
            '3. Elle **efface le drapeau**, restaure, puis **`retfie`** (retour + GIE à 1).',
          visualSchema: FIG.routine,
          exercise: qcm(
            'lmd_srit_l2_micro_ch2_p5_q4',
            'Une routine d’interruption du Timer0 se termine par retfie sans avoir remis T0IF à 0. Que se passe-t-il ?',
            [
              'La routine est relancée aussitôt, en boucle, car le drapeau est toujours à 1',
              'Rien : le PIC efface T0IF tout seul',
              'Le PIC fait un reset',
              'Le Timer0 s’arrête définitivement',
            ],
            0,
            'Dès que retfie remet GIE à 1, la condition (T0IF = 1 et T0IE = 1) est encore vraie : le PIC repart en 0004h. Le drapeau doit être effacé par le programme.',
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Contexte',
          stepTitle: 'Sauver W et STATUS avec swapf',
          paragraphText:
            '• Sauver **W d’abord** (`movwf WTEMP`), puis STATUS (`swapf STATUS,W`).\n' +
            '• Restaurer STATUS, puis W par **deux swapf** (`swapf WTEMP,F` puis `swapf WTEMP,W`).\n' +
            '• swapf ne modifie **aucun** indicateur.',
          visualSchema: FIG.contexte,
          exercise: qcm(
            'lmd_srit_l2_micro_ch2_p5_q5',
            'Pourquoi ne restaure-t-on pas W par `movf WTEMP,W` à la fin de la routine ?',
            [
              'movf modifie le bit Z et détruirait STATUS qu’on vient de restaurer',
              'movf ne peut pas lire une variable de la RAM',
              'movf dure 2 cycles',
              'movf vide la pile',
            ],
            0,
            'movf met à jour Z ; exécutée après la restauration de STATUS, elle le fausserait. swapf, qui ne touche aucun indicateur, évite ce problème.',
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'swapf',
          stepTitle: 'Un seul swapf inverse les quartets',
          paragraphText:
            '• `swapf` échange les 4 bits de poids fort et les 4 de poids faible.\n' +
            '• Exemple : 3Ch devient C3h.\n' +
            '• Deux swapf de suite rendent la valeur d’origine.',
          exercise: qcm(
            'lmd_srit_l2_micro_ch2_p5_q6',
            'WTEMP contient 5Ah. On exécute `swapf WTEMP,F` puis `swapf WTEMP,W`. Que contient W ?',
            ['5Ah', 'A5h', '00h', 'FFh'],
            0,
            'Le premier swapf range A5h dans WTEMP ; le second échange encore les quartets et met 5Ah dans W : la valeur d’origine.',
          ),
        },
        relierStep(
          7,
          'les interruptions',
          'Associe chaque élément à son rôle.',
          relier(
            'lmd_srit_l2_micro_ch2_p5_q7',
            'Relie chaque élément à son rôle.',
            [
              ['GIE', 'interrupteur général'],
              ['T0IF', 'drapeau du débordement de TMR0'],
              ['retfie', 'retour et réautorisation'],
              ['swapf', 'copie sans toucher aux indicateurs'],
            ],
            'Une routine d’interruption correcte sauve, traite, efface le drapeau, restaure et sort par retfie.',
          ),
        ),
      ],
    }),
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C2}_p6`,
      order: 6,
      title: 'Le Timer0 et son prédiviseur',
      summary: 'Choisir le mode timer ou compteur, régler le prédiviseur dans OPTION_REG, calculer le temps de débordement et obtenir une durée précise avec un compteur logiciel.',
      conceptExplanation:
        "Le **Timer0** est un compteur de 8 bits, le registre **TMR0** (adresse 01h, banque 0). Il compte de 00h à FFh puis **déborde** : il repasse à 00h et met le drapeau **T0IF** à 1 (avec une interruption si T0IE et GIE valent 1). Il fonctionne de deux façons, choisies par le bit **T0CS** d’**OPTION_REG** :\n" +
        "• **mode timer** (T0CS = 0) : il compte les **cycles machine** du PIC, donc mesure le temps ;\n" +
        "• **mode compteur** (T0CS = 1) : il compte les **impulsions** reçues sur la broche **RA4/T0CKI** ; le bit **T0SE** choisit le front compté (0 = montant, 1 = descendant).\n\n" +
        "Un **prédiviseur** peut ralentir le comptage : avec PSA = 0, il est affecté au Timer0 et divise par 2, 4, 8… 256 selon les bits **PS2 PS1 PS0** (rapport $2^{PS+1}$ : 000 → 1:2, 101 → 1:64, 111 → 1:256). Avec PSA = 1, il sert au chien de garde et TMR0 avance à chaque cycle. Au reset, OPTION_REG vaut FFh.\n\n" +
        "Temps de débordement, si TMR0 part de la valeur $N_0$ : $T = (256 - N_0) × P × T_{cy}$, avec $P$ le rapport du prédiviseur. Avec un quartz de 4 MHz ($T_{cy}$ = 1 µs), P = 64 et $N_0$ = 0 : T = 256 × 64 × 1 µs = 16 384 µs.\n\n" +
        "Pour une durée longue (1 s), on compte les débordements avec une variable : 1 s / 16 384 µs ≈ 61,03, on décrémente donc une variable initialisée à 61 à chaque débordement (durée obtenue 0,999 s). Pour une durée **exacte**, on recharge TMR0 : avec P = 32 et $N_0$ = 131, un débordement dure (256 − 131) × 32 = 4 000 µs, et 250 débordements font exactement 1 s. Écrire dans TMR0 remet le prédiviseur à zéro et suspend le comptage pendant 2 cycles : on en tient compte pour une très grande précision.",
      keyRule:
        'TMR0 : 8 bits, déborde de FFh à 00h et met T0IF à 1. OPTION_REG : T0CS = 0 timer (cycles), 1 compteur (RA4/T0CKI) ; T0SE = front ; PSA = 0 → prédiviseur sur TMR0 ; PS2 à PS0 → 1:2 à 1:256. $T = (256 - N_0) × P × T_{cy}$. Durée longue : compter les débordements dans une variable.',
      workedExample: {
        title: 'Une seconde exacte à 4 MHz',
        statement: 'Avec un quartz de 4 MHz, régler le Timer0 pour obtenir exactement 1 s par comptage des débordements.',
        methodSteps: [
          '$T_{cy}$ = 4 / 4 MHz = 1 µs. Choisir P = 32 (PS = 100, PSA = 0, T0CS = 0) : OPTION_REG = B’10000100’ = 84h (pull-up désactivées).',
          'Recharger TMR0 à 131 à chaque débordement : (256 − 131) × 32 × 1 µs = 4 000 µs = 4 ms.',
          'Compter 250 débordements : 250 × 4 ms = 1 000 ms = 1 s.',
        ],
        conclusion: 'OPTION_REG = 84h, TMR0 rechargé à 131, compteur logiciel de 250 : 1 s exactement.',
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'TMR0',
          stepTitle: 'Un compteur de 8 bits',
          paragraphText:
            '• **TMR0** (01h) compte de 00h à FFh, puis repasse à 00h.\n' +
            '• Au débordement, **T0IF** passe à 1.\n' +
            '• Interruption si T0IE = 1 et GIE = 1.',
          visualSchema: FIG.dents,
          exercise: qcm(
            'lmd_srit_l2_micro_ch2_p6_q1',
            'TMR0 contient FEh. Après deux incréments, que contiennent TMR0 et T0IF ?',
            ['TMR0 = 00h et T0IF = 1', 'TMR0 = 100h et T0IF = 0', 'TMR0 = FFh et T0IF = 1', 'TMR0 = 00h et T0IF = 0'],
            0,
            'FEh → FFh → 00h : le passage de FFh à 00h est un débordement, qui met T0IF à 1. TMR0 ne fait que 8 bits.',
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Deux modes',
          stepTitle: 'Timer ou compteur',
          paragraphText:
            '• **T0CS = 0** : mode timer, il compte les cycles machine.\n' +
            '• **T0CS = 1** : mode compteur, il compte les impulsions sur **RA4/T0CKI**.\n' +
            '• **T0SE** : 0 = front montant, 1 = front descendant.',
          visualSchema: FIG.option,
          exercise: trou(
            'lmd_srit_l2_micro_ch2_p6_q2',
            'Pour compter les bouteilles qui coupent un faisceau relié à la broche RA4/T0CKI, on place le Timer0 en mode ___.',
            ['compteur (T0CS = 1)', 'timer (T0CS = 0)', 'sommeil', 'chien de garde (PSA = 1)'],
            0,
            'Compter des événements extérieurs arrivant sur T0CKI, c’est le mode compteur, obtenu avec T0CS = 1.',
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Prédiviseur',
          stepTitle: 'Diviser pour compter plus longtemps',
          paragraphText:
            '• **PSA = 0** : prédiviseur sur TMR0 ; **PSA = 1** : sur le chien de garde.\n' +
            '• **PS2 PS1 PS0** : rapport $2^{PS+1}$, de 1:2 (000) à 1:256 (111).\n' +
            'Exemple : 101 → 1:64.',
          visualSchema: FIG.prediv,
          exercise: qcm(
            'lmd_srit_l2_micro_ch2_p6_q3',
            'On veut : pull-up du port B désactivées, INTEDG = 0, mode timer, T0SE = 0, prédiviseur 1:16 sur TMR0. Quelle valeur écrire dans OPTION_REG ?',
            ['83h (1000 0011)', '03h (0000 0011)', '84h (1000 0100)', 'A3h (1010 0011)'],
            0,
            'RBPU = 1 (pull-up désactivées), INTEDG = 0, T0CS = 0, T0SE = 0, PSA = 0, PS = 011 (1:16) : 1000 0011 = 83h. A3h mettrait T0CS à 1 (mode compteur).',
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Débordement',
          stepTitle: 'Calculer le temps de débordement',
          paragraphText:
            '1. $T_{cy} = 4 / F_{osc}$.\n' +
            '2. $T = (256 - N_0) × P × T_{cy}$.\n' +
            'Exemple : 4 MHz, P = 64, $N_0$ = 0 → 16 384 µs.',
          formula: { name: 'Temps de débordement du Timer0', formula: 'T = (256 - N_0) \\times P \\times T_{cy}' },
          exercise: qcm(
            'lmd_srit_l2_micro_ch2_p6_q4',
            'Le quartz vaut 20 MHz, avec PSA = 0 et PS2 PS1 PS0 = 010. TMR0 part de 0. Au bout de combien de temps déborde-t-il ?',
            ['409,6 µs', '51,2 µs', '102,4 µs', '2 048 µs'],
            0,
            '$T_{cy}$ = 4 / 20 MHz = 0,2 µs ; PS = 010 → 1:8 ; T = 256 × 8 × 0,2 µs = 409,6 µs.',
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'exemple',
          stepBadge: 'Exemple',
          stepTheme: 'Durée longue',
          stepTitle: 'Compter les débordements',
          paragraphText:
            '• Une durée longue = **n débordements** comptés dans une variable.\n' +
            '• 4 MHz, P = 64 : 1 s / 16 384 µs ≈ 61 débordements (0,999 s).\n' +
            '• Pour une durée exacte, on **recharge TMR0** (4 MHz, P = 32, $N_0$ = 131 : 4 ms).',
          exercise: qcm(
            'lmd_srit_l2_micro_ch2_p6_q5',
            'Un débordement du Timer0 dure 4 ms. Combien de débordements faut-il compter pour faire clignoter une LED toutes les 0,5 s ?',
            ['125', '250', '500', '61'],
            0,
            '0,5 s = 500 ms ; 500 / 4 = 125 débordements.',
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'PSA',
          stepTitle: 'Le prédiviseur n’est pas pour deux',
          paragraphText:
            '• Un seul prédiviseur, partagé entre **TMR0** et le **chien de garde**.\n' +
            '• Avec **PSA = 1**, TMR0 avance à **chaque cycle** (1:1), quels que soient PS2 à PS0.\n' +
            'Au reset, PSA = 1.',
          exercise: vraiFaux(
            'lmd_srit_l2_micro_ch2_p6_q6',
            'Vrai ou faux : avec OPTION_REG = 87h (PSA = 0, PS = 111), TMR0 compte en mode timer avec un prédiviseur 1:256.',
            true,
            'Vrai : 87h = 1000 0111 : T0CS = 0 (timer), PSA = 0 (prédiviseur sur TMR0), PS = 111 → 1:256. Avec 8Fh (PSA = 1), le rapport serait 1:1 pour TMR0.',
          ),
        },
        relierStep(
          7,
          'le Timer0',
          'Associe chaque bit d’OPTION_REG à son rôle.',
          relier(
            'lmd_srit_l2_micro_ch2_p6_q7',
            'Relie chaque bit à son rôle.',
            [
              ['T0CS', 'timer ou compteur'],
              ['T0SE', 'front compté sur T0CKI'],
              ['PSA', 'affectation du prédiviseur'],
              ['PS2 PS1 PS0', 'rapport de division'],
            ],
            'Quatre réglages et une formule, T = (256 − N0) × P × Tcy, suffisent pour toutes les temporisations par timer.',
          ),
        ),
      ],
    }),
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C2}_p7`,
      order: 7,
      title: 'L’EEPROM de données et le chien de garde',
      summary: 'Lire et écrire un octet dans l’EEPROM avec EEADR, EEDATA, EECON1 et EECON2, et utiliser le chien de garde et le mode sommeil.',
      conceptExplanation:
        "L’**EEPROM de données** du 16F84A garde **64 octets** (adresses 00h à 3Fh) même sans alimentation : réglages, compteurs, dernier état. Elle n’est pas dans la carte de la RAM : on y accède **indirectement** par quatre registres :\n" +
        "• **EEADR** (09h, banque 0) : l’adresse de l’octet à lire ou écrire ;\n" +
        "• **EEDATA** (08h, banque 0) : registre de transit, la donnée à écrire ou la donnée lue ;\n" +
        "• **EECON1** (88h, banque 1) : commande ; bit 0 **RD** lance une lecture, bit 1 **WR** lance une écriture, bit 2 **WREN** autorise l’écriture (verrou de sécurité), bit 3 **WRERR** signale une écriture interrompue (par un reset), bit 4 **EEIF** passe à 1 quand l’écriture est terminée ; RD et WR repassent seuls à 0 ;\n" +
        "• **EECON2** (89h, banque 1) : registre « fantôme », sans contenu réel, qui reçoit la séquence de déverrouillage.\n\n" +
        "**Lecture** (immédiate) : EEADR ← adresse ; banque 1 ; RD ← 1 ; banque 0 ; lire EEDATA.\n" +
        "**Écriture** : EEADR ← adresse et EEDATA ← donnée ; banque 1 ; WREN ← 1 ; couper les interruptions (GIE ← 0) ; écrire **55h** puis **AAh** dans EECON2 ; WR ← 1 ; rétablir GIE. L’écriture est **lente** : environ 4 ms (jusqu’à 10 ms), soit 20 000 cycles à 20 MHz. On attend EEIF = 1 (ou une interruption si EEIE = 1), puis on remet WREN à 0. La séquence 55h/AAh empêche une écriture accidentelle par un programme qui s’égare. Le nombre d’écritures d’une case est limité : on n’écrit pas l’EEPROM dans une boucle rapide.\n\n" +
        "Le **chien de garde** (Watchdog Timer, WDT) est un compteur doté de son propre oscillateur interne. S’il n’est pas remis à zéro régulièrement par l’instruction **`clrwdt`**, il déborde (environ 18 ms, jusqu’à 2,3 s avec le prédiviseur 1:128) et provoque un **reset** (TO = 0). Un programme bloqué dans une boucle n’exécute plus clrwdt : le chien de garde le relance. On l’active dans le mot de configuration.\n\n" +
        "L’instruction **`sleep`** met le PIC en **sommeil** (consommation très faible, PD = 0). Il se réveille au débordement du chien de garde, sur RB0/INT, sur un changement de RB4 à RB7 ou à la fin d’une écriture EEPROM.",
      keyRule:
        'EEPROM : 64 octets (00h à 3Fh) via EEADR, EEDATA (banque 0), EECON1, EECON2 (banque 1). Lecture : RD ← 1 puis lire EEDATA. Écriture : WREN ← 1, GIE ← 0, 55h puis AAh dans EECON2, WR ← 1 ; attendre EEIF (environ 4 ms). Chien de garde : reset si clrwdt n’est pas exécuté à temps (TO = 0). sleep : sommeil, PD = 0.',
      workedExample: {
        title: 'Lire l’octet d’adresse 05h',
        statement: 'Écrire les instructions qui copient dans W l’octet rangé à l’adresse 05h de l’EEPROM.',
        methodSteps: [
          'Banque 0 : `movlw 0x05` puis `movwf EEADR`.',
          '`bsf STATUS,RP0` (banque 1), `bsf EECON1,RD` : la lecture est faite au cycle suivant.',
          '`bcf STATUS,RP0` (banque 0), puis `movf EEDATA,W`.',
        ],
        conclusion: 'Six instructions ; la lecture est immédiate, contrairement à l’écriture.',
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Registres',
          stepTitle: 'Quatre registres pour l’EEPROM',
          paragraphText:
            '• **EEADR** : l’adresse (00h à 3Fh).\n' +
            '• **EEDATA** : la donnée à écrire ou lue.\n' +
            '• **EECON1** : RD, WR, WREN, WRERR, EEIF.\n' +
            '• **EECON2** : registre fantôme du déverrouillage.',
          visualSchema: FIG.eecon1,
          exercise: trou(
            'lmd_srit_l2_micro_ch2_p7_q1',
            'Avant de lire ou d’écrire dans l’EEPROM, on range l’adresse de l’octet dans le registre ___.',
            ['EEADR', 'EEDATA', 'EECON2', 'FSR'],
            0,
            'EEADR contient l’adresse de l’octet ; EEDATA contient la donnée. FSR sert à l’adressage indirect de la RAM, pas de l’EEPROM.',
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Lecture',
          stepTitle: 'Lire un octet',
          paragraphText:
            '1. Banque 0 : EEADR ← adresse.\n' +
            '2. Banque 1 : `bsf EECON1,RD`.\n' +
            '3. Banque 0 : lire EEDATA (`movf EEDATA,W`).',
          exercise: qcm(
            'lmd_srit_l2_micro_ch2_p7_q2',
            'Dans une lecture EEPROM, quelle instruction lance la lecture ?',
            ['`bsf EECON1,RD`', '`bsf EECON1,WR`', '`movwf EECON2`', '`bsf INTCON,GIE`'],
            0,
            'Le bit RD (bit 0 d’EECON1) lance la lecture ; il repasse seul à 0 et la donnée est alors disponible dans EEDATA.',
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Écriture',
          stepTitle: 'La séquence d’écriture',
          paragraphText:
            '1. EEADR et EEDATA en banque 0 ; banque 1 ; **WREN ← 1**.\n' +
            '2. GIE ← 0 ; **55h** puis **AAh** dans EECON2 ; **WR ← 1**.\n' +
            '3. GIE ← 1 ; attendre **EEIF = 1** ; WREN ← 0.',
          visualSchema: FIG.ecriture,
          exercise: qcm(
            'lmd_srit_l2_micro_ch2_p7_q3',
            'Pourquoi coupe-t-on les interruptions pendant l’envoi de 55h et AAh dans EECON2 ?',
            [
              'Une interruption au milieu de la séquence la casserait et l’écriture ne démarrerait pas',
              'Parce que l’EEPROM ne fonctionne qu’en sommeil',
              'Pour que le Timer0 compte plus vite',
              'Parce que EECON2 est dans INTCON',
            ],
            0,
            'La séquence doit être exécutée d’un bloc, juste avant WR ← 1 ; une routine d’interruption intercalée la rendrait invalide.',
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Lenteur',
          stepTitle: 'Une écriture prend des millisecondes',
          paragraphText:
            '• Lecture : immédiate.\n' +
            '• Écriture : environ **4 ms** (jusqu’à 10 ms).\n' +
            '• À 20 MHz, 1 ms = 5 000 cycles machine.\n' +
            'On attend EEIF ou on utilise l’interruption EEIE.',
          exercise: qcm(
            'lmd_srit_l2_micro_ch2_p7_q4',
            'Avec un quartz de 4 MHz, combien de cycles machine dure une écriture EEPROM de 4 ms ?',
            ['4 000', '16 000', '1 000', '20 000'],
            0,
            '$T_{cy}$ = 4 / 4 MHz = 1 µs ; 4 ms / 1 µs = 4 000 cycles, pendant lesquels le programme peut faire autre chose.',
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Chien de garde',
          stepTitle: 'Le chien de garde et le sommeil',
          paragraphText:
            '• **WDT** : compteur indépendant ; s’il déborde, reset (TO = 0).\n' +
            '• **`clrwdt`** le remet à zéro : à exécuter régulièrement.\n' +
            '• **`sleep`** : sommeil (PD = 0), réveil par WDT, RB0/INT, RB4 à RB7 ou EEPROM.',
          exercise: qcm(
            'lmd_srit_l2_micro_ch2_p7_q5',
            'À quoi sert le chien de garde dans un système qui doit fonctionner sans surveillance pendant des mois ?',
            [
              'À relancer le PIC par un reset si le programme se bloque',
              'À mesurer la température du PIC',
              'À compter les impulsions sur RA4',
              'À écrire dans l’EEPROM plus vite',
            ],
            0,
            'Un programme bloqué n’exécute plus clrwdt ; le chien de garde déborde et provoque un reset qui remet le système en marche.',
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'WREN',
          stepTitle: 'WR sans la séquence ne fait rien',
          paragraphText:
            '• Sans **WREN = 1**, ou sans la séquence **55h puis AAh**, mettre WR à 1 n’écrit rien.\n' +
            '• C’est voulu : un programme égaré ne peut pas effacer les réglages.\n' +
            'Penser à remettre WREN à 0 après l’écriture.',
          exercise: vraiFaux(
            'lmd_srit_l2_micro_ch2_p7_q6',
            'Vrai ou faux : il suffit de mettre EEADR, EEDATA puis le bit WR à 1 pour écrire un octet dans l’EEPROM.',
            false,
            'Faux : il faut aussi WREN = 1 et la séquence 55h puis AAh dans EECON2 juste avant WR ← 1 ; sinon l’écriture n’a pas lieu.',
          ),
        },
        relierStep(
          7,
          'l’EEPROM et le chien de garde',
          'Associe chaque élément à son rôle.',
          relier(
            'lmd_srit_l2_micro_ch2_p7_q7',
            'Relie chaque élément à son rôle.',
            [
              ['EEDATA', 'donnée lue ou à écrire'],
              ['WREN', 'autorise l’écriture'],
              ['EECON2', 'reçoit 55h puis AAh'],
              ['clrwdt', 'remet le chien de garde à zéro'],
            ],
            'EEPROM pour garder, chien de garde pour relancer : deux sécurités d’un système embarqué.',
          ),
        ),
      ],
    }),
  ],
};
