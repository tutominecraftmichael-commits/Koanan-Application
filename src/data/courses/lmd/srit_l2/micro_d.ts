import type { CurriculumChapter } from '../../../../lib/curriculum/types';
import { makePoint, qcm, relier, relierStep, trou, vraiFaux } from '../entd_l2/_helpers';
import { chaines, circuit, processus, relation, septSegments, type ElemCircuit } from './_figures';

const C4 = 'lmd_srit_l2_micro_ch4';
const C5 = 'lmd_srit_l2_micro_ch5';
const SOURCE = 'SRIT L2 — Microcontrôleur';

/** Clavier matriciel 4 × 4 : lignes sur RB0 à RB3, colonnes sur RB4 à RB7. */
function clavier(): ElemCircuit[] {
  const ys = [52, 96, 140, 184];
  const xs = [170, 230, 290, 350];
  const touches = [['1', '2', '3', 'A'], ['4', '5', '6', 'B'], ['7', '8', '9', 'C'], ['*', '0', '#', 'D']];
  const e: ElemCircuit[] = [];
  ys.forEach((y, i) => {
    e.push({ k: 'fil', pts: [[92, y], [372, y]] });
    e.push({ k: 'texte', x: 86, y: y + 4, s: `L${i + 1} ← RB${i}`, color: 'orange', bold: true, size: 10.5, anchor: 'end' });
  });
  xs.forEach((x, j) => {
    e.push({ k: 'fil', pts: [[x, 34], [x, 206]] });
    e.push({ k: 'texte', x, y: 222, s: `C${j + 1} → RB${j + 4}`, color: 'blue', bold: true, size: 10 });
  });
  ys.forEach((y, i) => xs.forEach((x, j) => e.push({ k: 'boite', x, y, w: 30, h: 24, label: touches[i][j], color: 'slate' })));
  e.push({ k: 'texte', x: 260, y: 22, s: 'colonnes en entrée avec pull-up internes (RBPU = 0)', color: 'blue', size: 10 });
  return e;
}

const FIG = {
  c: relation(
    'Le même programme en assembleur et en C (MikroC)',
    'Faire clignoter une LED sur RB7 toutes les 500 ms : le C est plus court et plus lisible ; le compilateur produit l’assembleur.',
    ['Étape', 'Assembleur', 'C (MikroC)'],
    [
      ['RB7 en sortie', 'bsf STATUS,RP0 ; movlw 0x7F ; movwf TRISB ; bcf STATUS,RP0', 'TRISB = 0x7F;'],
      ['Allumer', 'bsf PORTB,7', 'PORTB.F7 = 1;'],
      ['Attendre', 'call tempo (sous-programme à écrire)', 'Delay_ms(500); (fonction fournie)'],
      ['Éteindre', 'bcf PORTB,7', 'PORTB.F7 = 0;'],
      ['Recommencer', 'goto boucle', 'while (1) { … }'],
    ],
  ),
  bits: relation(
    'Agir sur un bit en C standard',
    'Ces écritures fonctionnent avec tous les compilateurs ; (1 << n) est un octet dont seul le bit n vaut 1.',
    ['But', 'Écriture', 'Opération'],
    [
      ['Mettre le bit n à 1', 'PORTB |= (1 << n);', 'OU avec le masque'],
      ['Mettre le bit n à 0', 'PORTB &= ~(1 << n);', 'ET avec le masque inversé'],
      ['Inverser le bit n', 'PORTB ^= (1 << n);', 'OU exclusif'],
      ['Tester le bit n', 'if (PORTB & (1 << n))', 'vrai si le bit vaut 1'],
    ],
  ),
  arduino: relation(
    'La carte Arduino Uno',
    'Une carte de prototypage libre : microcontrôleur ATmega328P, connecteurs prêts à câbler, programmation par USB.',
    ['Élément', 'Caractéristique'],
    [
      ['Microcontrôleur', 'ATmega328P (AVR 8 bits), 16 MHz'],
      ['Mémoires', '32 Ko de Flash, 2 Ko de RAM, 1 Ko d’EEPROM'],
      ['Broches numériques', 'D0 à D13 ; PWM sur 3, 5, 6, 9, 10, 11 ; D0 et D1 = liaison série'],
      ['Entrées analogiques', 'A0 à A5, convertisseur 10 bits (0 à 1 023)'],
      ['Alimentation', 'USB 5 V ou 7 à 12 V (régulateur 5 V)'],
      ['Repère', 'LED intégrée sur la broche 13'],
    ],
  ),
  fonctions: relation(
    'Les fonctions Arduino essentielles',
    'setup() est exécutée une fois au démarrage, loop() se répète sans fin.',
    ['Fonction', 'Rôle'],
    [
      ['pinMode(b, OUTPUT)', 'broche b en sortie (INPUT, INPUT_PULLUP pour une entrée)'],
      ['digitalWrite(b, HIGH)', 'sortie à 5 V (LOW : 0 V)'],
      ['digitalRead(b)', 'lit HIGH ou LOW'],
      ['analogRead(A0)', 'tension 0 à 5 V convertie en 0 à 1 023'],
      ['analogWrite(b, v)', 'signal PWM, v de 0 (0 %) à 255 (100 %)'],
      ['delay(ms), millis()', 'attendre ; temps écoulé depuis le démarrage'],
      ['Serial.begin(9600), Serial.println(x)', 'envoyer des valeurs vers l’ordinateur'],
    ],
  ),
  demarche: processus(
    'Du besoin du client au dispositif',
    'Chaque étape produit un document qui sert à la suivante : notes d’entretien, problématique, schéma-bloc, organigramme, programme, carte testée.',
    {
      direction: 'vertical',
      steps: [
        { label: 'Entretien avec le client', sublabel: 'quoi, où, seuils, alimentation, budget, délai', kind: 'start', color: 'blue' },
        { label: 'Problématique', sublabel: 'le besoin en une phrase', kind: 'process', color: 'violet' },
        { label: 'Solution : schéma-bloc et composants', sublabel: 'capteurs → microcontrôleur → actionneurs', kind: 'process', color: 'green' },
        { label: 'Organigramme puis programme', sublabel: 'simulation (Proteus, MPLAB)', kind: 'process', color: 'orange' },
        { label: 'Réalisation et essais', sublabel: 'carte, circuit imprimé, tests avec le client', kind: 'end', color: 'blue' },
      ],
    },
  ),
  blocs: chaines(
    'Schéma-bloc : surveillance d’une salle de serveurs',
    'Entrées à gauche, traitement au centre, sorties à droite.',
    ['Entrées', 'Traitement', 'Sorties'],
    [
      ['capteur de\ntempérature LM35', 'microcontrôleur', 'ventilateur\n(transistor)'],
      ['bouton\nd’acquittement', 'compare au seuil\nde 27 °C', 'LED et buzzer\nd’alarme'],
      ['capteur de\nporte ouverte', 'garde le seuil\nen EEPROM', 'écran LCD\n16 × 2'],
    ],
    ['blue', 'violet', 'orange'],
  ),
  orga: processus(
    'Organigramme de la surveillance',
    'La boucle tourne sans fin : mesurer, comparer, agir, afficher.',
    {
      direction: 'vertical',
      steps: [
        { label: 'Initialiser', sublabel: 'ports, écran, seuil lu en EEPROM', kind: 'start', color: 'blue' },
        { label: 'Mesurer la température', sublabel: 'analogRead(A0) → °C', kind: 'process', color: 'violet' },
        { label: 'Température ≥ seuil ?', kind: 'decision', color: 'orange', branchLabel: 'non : ventilateur arrêté, pas d’alarme' },
        { label: 'Ventilateur en marche, alarme', kind: 'process', color: 'violet' },
        { label: 'Afficher la mesure, attendre 1 s, recommencer', kind: 'end', color: 'green' },
      ],
    },
  ),
  segNoms: septSegments(
    'Les sept segments et le point',
    'Chaque segment porte une lettre, de a à g ; dp est le point décimal. Ici le chiffre 2 (a, b, d, e, g), puis le 8 (tous).',
    [{ segs: 'abdeg', label: '2' }, { segs: 'abcdefg', label: '8' }],
    { lettres: true },
  ),
  chiffres: septSegments(
    'Les chiffres 0 à 4 et leur code',
    'Code pour un afficheur à cathode commune relié au port B : bit 0 = a, …, bit 6 = g.',
    [
      { segs: 'abcdef', label: '3Fh' },
      { segs: 'bc', label: '06h' },
      { segs: 'abdeg', label: '5Bh' },
      { segs: 'abcdg', label: '4Fh' },
      { segs: 'bcfg', label: '66h' },
    ],
  ),
  codes: relation(
    'Codes des chiffres (bit 7 = dp, bit 6 = g, …, bit 0 = a)',
    'À anode commune, un segment s’allume avec un 0 : le code est le complément (dp éteint = 1).',
    ['Chiffre', 'Segments allumés', 'Cathode commune', 'Anode commune'],
    [
      ['0', 'a b c d e f', '3Fh', 'C0h'],
      ['1', 'b c', '06h', 'F9h'],
      ['2', 'a b d e g', '5Bh', 'A4h'],
      ['5', 'a c d f g', '6Dh', '92h'],
      ['6', 'a c d e f g', '7Dh', '82h'],
      ['7', 'a b c', '07h', 'F8h'],
      ['8', 'tous', '7Fh', '80h'],
      ['9', 'a b c d f g', '6Fh', '90h'],
    ],
  ),
  multiplex: chaines(
    'Le multiplexage de quatre afficheurs',
    'Les segments sont communs ; un seul afficheur est allumé à la fois, chacun pendant 5 ms : l’œil voit les quatre chiffres en même temps.',
    ['Instant', 'Afficheur allumé', 'Code envoyé'],
    [
      ['0 à 5 ms', 'afficheur 1\n(transistor 1)', 'chiffre des milliers'],
      ['5 à 10 ms', 'afficheur 2', 'chiffre des centaines'],
      ['10 à 15 ms', 'afficheur 3', 'chiffre des dizaines'],
      ['15 à 20 ms', 'afficheur 4', 'chiffre des unités'],
    ],
    ['slate', 'orange', 'blue'],
  ),
  lcdVue: circuit(
    'Un écran LCD de 2 lignes de 16 caractères',
    'Chaque caractère est une matrice de 5 × 8 points ; le contrôleur intégré affiche ce que contient sa mémoire DDRAM.',
    {
      hauteur: 170,
      elems: [
        { k: 'boite', x: 220, y: 70, w: 340, h: 100, label: ' ', color: 'green' },
        { k: 'texte', x: 78, y: 60, s: 'TEMP : 26,5 C', color: 'green', bold: true, size: 17, anchor: 'start' },
        { k: 'texte', x: 78, y: 96, s: 'VENTIL : ARRET', color: 'green', bold: true, size: 17, anchor: 'start' },
        { k: 'texte', x: 220, y: 146, s: 'broches : VSS VDD V0 RS RW E D0 … D7 A K', color: 'slate', size: 11 },
        { k: 'texte', x: 220, y: 162, s: 'V0 : contraste (potentiomètre) ; A, K : rétroéclairage', color: 'slate', size: 10 },
      ],
    },
  ),
  lcdBus: relation(
    'Les lignes de commande de l’écran LCD',
    'En mode 4 bits, seules D4 à D7 servent : chaque octet est envoyé en deux quartets, le poids fort d’abord.',
    ['Ligne', 'Niveau 0', 'Niveau 1'],
    [
      ['RS (Register Select)', 'ordre (commande)', 'donnée (caractère)'],
      ['RW (Read / Write)', 'écriture', 'lecture (souvent reliée à la masse)'],
      ['E (Enable)', 'l’octet est pris sur le front descendant', '—'],
      ['D0 à D7', 'bus de données (8 bits)', 'ou D4 à D7 seules (4 bits)'],
    ],
  ),
  ddram: relation(
    'Adresses de la DDRAM d’un écran 16 × 2',
    'Pour placer le curseur, on envoie la commande 80h + adresse : début de la ligne 2 = 80h + 40h = C0h.',
    ['Ligne', 'Position 1', 'Position 2', '…', 'Position 16'],
    [
      ['1', '00h', '01h', '…', '0Fh'],
      ['2', '40h', '41h', '…', '4Fh'],
    ],
  ),
  commandes: relation(
    'Les commandes usuelles du contrôleur LCD',
    'Une commande est envoyée avec RS = 0 ; un caractère (code ASCII) avec RS = 1.',
    ['Commande', 'Effet'],
    [
      ['01h', 'effacer l’écran (environ 1,6 ms)'],
      ['02h', 'curseur au début'],
      ['06h', 'le curseur avance après chaque caractère'],
      ['0Ch', 'affichage allumé, curseur caché'],
      ['0Fh', 'affichage allumé, curseur clignotant'],
      ['38h', 'mode 8 bits, 2 lignes, caractères 5 × 8'],
      ['28h', 'mode 4 bits, 2 lignes, caractères 5 × 8'],
      ['80h + adresse', 'placer le curseur'],
    ],
  ),
  clavier: circuit(
    'Un clavier matriciel 4 × 4',
    'Chaque touche relie une ligne à une colonne quand on l’appuie : 16 touches pour 8 broches seulement.',
    { hauteur: 232, elems: clavier() },
  ),
  balayage: relation(
    'Le balayage du clavier',
    'On met une seule ligne à 0 ; une colonne lue à 0 désigne la touche appuyée. Ici, la touche 6 est appuyée.',
    ['Ligne mise à 0', 'C1 C2 C3 C4 lues', 'Conclusion'],
    [
      ['L1', '1 1 1 1', 'aucune touche de la ligne 1'],
      ['L2', '1 1 0 1', 'touche ligne 2, colonne 3 : « 6 »'],
      ['L3', '1 1 1 1', 'aucune touche de la ligne 3'],
      ['L4', '1 1 1 1', 'aucune touche de la ligne 4'],
    ],
  ),
};

export const MICRO_CH4: CurriculumChapter = {
  id: C4,
  subjectId: 'lmd_microcontroleur',
  gradeLevel: 'lmd_srit_l2',
  order: 4,
  title: 'Chapitre 4 — Programmer en C : PIC et Arduino',
  summary:
    'Écrire un programme en C pour un PIC (structure, registres, opérations sur les bits, temporisations, interruptions), utiliser la carte Arduino (setup, loop, entrées et sorties numériques et analogiques, PWM), puis mener un projet du besoin du client jusqu’au dispositif.',
  contentVersion: 2,
  source: `${SOURCE}, chapitre 3 (programmation en C) et projet`,
  points: [
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C4}_p1`,
      order: 1,
      title: 'Le langage C pour microcontrôleur PIC',
      summary: 'Structurer un programme C (main, initialisation, boucle sans fin), accéder aux registres, manipuler un bit, temporiser, écrire une routine d’interruption et respecter les conventions d’écriture.',
      conceptExplanation:
        "Programmer en **C** est plus rapide et plus lisible qu’en assembleur, et le programme se transporte d’un microcontrôleur à un autre. Un **compilateur** (MikroC, XC8) traduit le fichier .c en assembleur puis en fichier .hex. Le code produit est en général un peu plus long que l’assembleur écrit à la main, mais l’écart compte rarement.\n\n" +
        "**Structure** : tout part de la fonction `void main()`. On y écrit d’abord l’**initialisation** (directions des ports, OPTION_REG, INTCON), puis une **boucle sans fin** `while (1) { … }` : un microcontrôleur ne termine jamais son programme.\n\n" +
        "Les **registres** s’utilisent par leur nom, sans se soucier des banques (le compilateur s’en charge) : `TRISB = 0x0F;` (RB7 à RB4 en sorties, RB3 à RB0 en entrées), `PORTB = 0xFF;`. On écrit les valeurs en hexadécimal (0x0F), en binaire (0b00001111) ou en décimal.\n\n" +
        "**Agir sur un bit** : MikroC accepte `PORTB.F7 = 1;` (ou `RB7_bit = 1;`). En C standard, on utilise des masques : `PORTB |= (1 << 7);` met le bit 7 à 1, `PORTB &= ~(1 << 7);` le met à 0, `PORTB ^= (1 << 7);` l’inverse, et `if (PORTB & (1 << 0))` teste le bit 0.\n\n" +
        "**Temporiser** : MikroC fournit `Delay_ms(500)` et `Delay_us(20)`, calculés d’après la fréquence du quartz déclarée dans le projet.\n\n" +
        "**Types** : un PIC calcule sur 8 bits ; on préfère `unsigned char` (0 à 255) à `int` (16 bits), plus lent.\n\n" +
        "**Interruption** (MikroC) : on écrit la fonction `void interrupt()`. Le compilateur la place en 0004h, sauvegarde le contexte et termine par retfie ; il reste à tester le drapeau et à l’effacer : `if (INTCON.T0IF) { … ; INTCON.T0IF = 0; }`.\n\n" +
        "**Conventions d’écriture** : une seule instruction par ligne, terminée par un point-virgule ; une accolade ouvrante en fin de ligne ou seule sur sa ligne, une accolade fermante toujours seule ; un espace après if, while, for et après les virgules, autour des opérateurs binaires ; les instructions d’un même bloc alignées (indentation).",
      keyRule:
        '`void main()` : initialisation puis `while (1) { … }`. Registres par leur nom (`TRISB = 0x0F;`). Bit n : `|= (1 << n)` met à 1, `&= ~(1 << n)` met à 0, `^= (1 << n)` inverse, `& (1 << n)` teste. `Delay_ms()`. `unsigned char` sur 8 bits. Interruption : `void interrupt()`, effacer le drapeau.',
      workedExample: {
        title: 'Une LED qui clignote, en C',
        statement: 'Écrire en C (MikroC) le programme qui fait clignoter une LED sur RB7 toutes les 500 ms.',
        methodSteps: [
          'Initialisation : `TRISB = 0x7F;` (RB7 en sortie) et `PORTB = 0;`.',
          'Boucle sans fin : `while (1) {` puis `PORTB.F7 = 1;` `Delay_ms(500);` `PORTB.F7 = 0;` `Delay_ms(500);` `}`.',
          'Tout cela dans `void main() { … }` ; le compilateur produit le .hex.',
        ],
        conclusion: 'Huit lignes de C remplacent une vingtaine de lignes d’assembleur avec la temporisation.',
        visualSchema: FIG.c,
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Structure',
          stepTitle: 'main, initialisation, boucle',
          paragraphText:
            '• `void main()` : point de départ.\n' +
            '• Initialisation : ports, registres, variables.\n' +
            '• `while (1) { … }` : la boucle principale ne s’arrête jamais.',
          visualSchema: FIG.c,
          exercise: qcm(
            'lmd_srit_l2_micro_ch4_p1_q1',
            'Pourquoi le programme principal d’un microcontrôleur contient-il une boucle `while (1)` ?',
            [
              'Parce que le microcontrôleur doit répéter sa tâche tant qu’il est alimenté',
              'Pour que le compilateur accepte le programme',
              'Pour mettre le PIC en sommeil',
              'Pour sauvegarder le contexte',
            ],
            0,
            'Un système embarqué surveille et commande en permanence ; sans boucle, l’exécution sortirait de main et le comportement serait imprévisible.',
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Registres',
          stepTitle: 'Les registres par leur nom',
          paragraphText:
            '• `TRISB = 0x0F;` : RB7 à RB4 en sorties, RB3 à RB0 en entrées.\n' +
            '• `PORTB = 0xFF;` : toutes les sorties à 1.\n' +
            '• Le compilateur gère les banques à notre place.',
          exercise: qcm(
            'lmd_srit_l2_micro_ch4_p1_q2',
            'Après `TRISB = 0b11110000;`, quelles broches du port B sont des sorties ?',
            ['RB3 à RB0', 'RB7 à RB4', 'toutes', 'aucune'],
            0,
            'Un bit à 0 fait une sortie : les bits 3 à 0 valent 0, donc RB3 à RB0 sont des sorties, RB7 à RB4 des entrées.',
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Bits',
          stepTitle: 'Mettre à 1, à 0, inverser, tester',
          paragraphText:
            '• À 1 : `PORTB |= (1 << n);`\n' +
            '• À 0 : `PORTB &= ~(1 << n);`\n' +
            '• Inverser : `PORTB ^= (1 << n);` ; tester : `if (PORTB & (1 << n))`.\n' +
            'MikroC accepte aussi `PORTB.F7 = 1;`.',
          visualSchema: FIG.bits,
          exercise: qcm(
            'lmd_srit_l2_micro_ch4_p1_q3',
            'PORTB vaut 0b10100000. Que vaut-il après `PORTB |= (1 << 2);` puis `PORTB &= ~(1 << 7);` ?',
            ['0b00100100', '0b10100100', '0b00100000', '0b10100000'],
            0,
            'Le OU met le bit 2 à 1 : 1010 0100 ; le ET avec le masque inversé met le bit 7 à 0 : 0010 0100.',
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Outils',
          stepTitle: 'Temporisation et types',
          paragraphText:
            '• `Delay_ms(n)`, `Delay_us(n)` : attentes fournies par MikroC.\n' +
            '• Elles dépendent du quartz déclaré dans le projet.\n' +
            '• Préférer `unsigned char` (8 bits, 0 à 255) à `int` (16 bits).',
          exercise: trou(
            'lmd_srit_l2_micro_ch4_p1_q4',
            'Pour une variable qui compte de 0 à 200 sur un PIC, le type le plus adapté est ___.',
            ['unsigned char', 'float', 'long', 'double'],
            0,
            'unsigned char tient sur 8 bits (0 à 255) : c’est la taille naturelle du PIC, donc le calcul le plus rapide.',
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'exemple',
          stepBadge: 'Exemple',
          stepTheme: 'Interruption',
          stepTitle: 'La fonction interrupt',
          paragraphText:
            '• `void interrupt()` : placée en 0004h par le compilateur.\n' +
            '• Contexte sauvegardé et retfie ajoutés automatiquement.\n' +
            '• À nous : `if (INTCON.T0IF) { … ; INTCON.T0IF = 0; }`.',
          exercise: qcm(
            'lmd_srit_l2_micro_ch4_p1_q5',
            'Dans une routine `void interrupt()` en MikroC, que doit encore faire le programmeur ?',
            [
              'Tester le drapeau de la source et le remettre à 0',
              'Sauvegarder W et STATUS avec swapf',
              'Écrire retfie à la fin',
              'Placer la routine en 0004h avec ORG',
            ],
            0,
            'Le compilateur gère l’adresse, la sauvegarde du contexte et retfie ; le programmeur identifie la source et efface son drapeau.',
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Écriture',
          stepTitle: 'Les conventions d’écriture',
          paragraphText:
            '• Une instruction par ligne, terminée par un point-virgule.\n' +
            '• Accolade fermante seule sur sa ligne ; blocs indentés.\n' +
            '• Espaces après if, while, les virgules et autour des opérateurs.',
          exercise: vraiFaux(
            'lmd_srit_l2_micro_ch4_p1_q6',
            'Vrai ou faux : écrire `if(x>3){PORTB=1;y=2;}` sur une seule ligne respecte les conventions d’écriture d’un programme C lisible.',
            false,
            'Faux : le compilateur l’accepte, mais les conventions demandent un espace après if et autour des opérateurs, une instruction par ligne et un bloc indenté.',
          ),
        },
        relierStep(
          7,
          'le C pour PIC',
          'Associe chaque écriture à son effet.',
          relier(
            'lmd_srit_l2_micro_ch4_p1_q7',
            'Relie chaque écriture à son effet.',
            [
              ['while (1)', 'boucle sans fin'],
              ['PORTB ^= (1 << 3)', 'inverse RB3'],
              ['TRISB = 0', 'tout le port B en sortie'],
              ['Delay_ms(100)', 'attend 100 ms'],
            ],
            'Ces quelques écritures suffisent pour la plupart des programmes de TP.',
          ),
        ),
      ],
    }),
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C4}_p2`,
      order: 2,
      title: 'La plateforme Arduino',
      summary: 'Décrire la carte Arduino Uno, écrire un programme avec setup et loop, utiliser les entrées et sorties numériques, lire une tension analogique et produire un signal PWM.',
      conceptExplanation:
        "**Arduino** est une plateforme de prototypage électronique **libre** (open source) : une carte toute prête et un logiciel gratuit, disponible sous Windows, Linux et macOS, avec une communauté très active. Elle réunit un **microcontrôleur** et des **entrées / sorties** faciles à câbler. Les PIC permettent les mêmes réalisations ; Arduino va plus vite pour un prototype.\n\n" +
        "La carte **Uno** porte un **ATmega328P** (microcontrôleur AVR 8 bits) cadencé à 16 MHz, avec 32 Ko de Flash, 2 Ko de RAM et 1 Ko d’EEPROM. Elle offre **14 broches numériques** (D0 à D13, dont 6 capables de PWM : 3, 5, 6, 9, 10, 11 ; D0 et D1 servent à la liaison série), **6 entrées analogiques** (A0 à A5) et une LED intégrée sur la broche 13. Elle s’alimente par USB (5 V) ou par une source de 7 à 12 V, abaissée par un régulateur 5 V. Une broche délivre au mieux une vingtaine de milliampères (40 mA au maximum absolu).\n\n" +
        "Un programme (**croquis**) contient deux fonctions : **`setup()`**, exécutée **une fois** au démarrage (configuration), et **`loop()`**, répétée **sans fin**.\n\n" +
        "Fonctions de base : `pinMode(13, OUTPUT)` (ou `INPUT`, `INPUT_PULLUP` qui active une résistance de tirage interne) ; `digitalWrite(13, HIGH)` ou `LOW` ; `digitalRead(2)` ; `delay(500)` (en millisecondes) ; `millis()` (temps écoulé).\n\n" +
        "**Entrées analogiques** : `analogRead(A0)` convertit une tension de 0 à 5 V en un nombre N de 0 à 1 023 (convertisseur de 10 bits) : $V = N × 5 / 1\\,023$. Exemple : N = 512 → environ 2,5 V.\n\n" +
        "**Sorties « analogiques »** : `analogWrite(9, v)` produit un signal **PWM** (modulation de largeur d’impulsion) : un créneau dont le rapport cyclique vaut v / 255. La tension moyenne vaut $5 × v / 255$ ; on règle ainsi la luminosité d’une LED ou la vitesse d’un moteur.\n\n" +
        "Pour suivre le programme : `Serial.begin(9600)` puis `Serial.println(valeur)` affiche des valeurs sur l’ordinateur (moniteur série).",
      keyRule:
        'Uno : ATmega328P à 16 MHz, D0 à D13 (PWM sur 3, 5, 6, 9, 10, 11), A0 à A5 en 10 bits. `setup()` une fois, `loop()` sans fin. `pinMode`, `digitalWrite`, `digitalRead`, `delay`. `analogRead` : N de 0 à 1 023, $V = 5N/1\\,023$. `analogWrite` : PWM, rapport cyclique v / 255.',
      workedExample: {
        title: 'Lire un potentiomètre et régler une LED',
        statement: 'Un potentiomètre (0 à 5 V) est relié à A0, une LED (avec sa résistance) à la broche 9. Écrire le croquis qui règle la luminosité de la LED avec le potentiomètre.',
        methodSteps: [
          '`setup()` : `pinMode(9, OUTPUT);`.',
          '`loop()` : `int n = analogRead(A0);` donne 0 à 1 023 ; `analogWrite(9, n / 4);` ramène la valeur entre 0 et 255.',
          'Potentiomètre à mi-course : n ≈ 512, n / 4 = 128, rapport cyclique ≈ 50 %, tension moyenne ≈ 2,5 V.',
        ],
        conclusion: 'Deux lignes dans loop() : lire puis recopier à l’échelle 0 à 255.',
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'La carte',
          stepTitle: 'Ce que contient l’Arduino Uno',
          paragraphText:
            '• ATmega328P à 16 MHz : 32 Ko de Flash, 2 Ko de RAM.\n' +
            '• D0 à D13 numériques (PWM sur 3, 5, 6, 9, 10, 11).\n' +
            '• A0 à A5 analogiques ; LED intégrée sur 13.',
          visualSchema: FIG.arduino,
          exercise: qcm(
            'lmd_srit_l2_micro_ch4_p2_q1',
            'Sur une carte Uno, laquelle de ces broches peut produire un signal PWM avec analogWrite ?',
            ['La broche 10', 'La broche 7', 'La broche 2', 'La broche 13'],
            0,
            'Seules les broches 3, 5, 6, 9, 10 et 11 sont reliées à un générateur PWM du microcontrôleur.',
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'setup et loop',
          stepTitle: 'Deux fonctions obligatoires',
          paragraphText:
            '• **`setup()`** : exécutée **une fois**, au démarrage.\n' +
            '• **`loop()`** : répétée **sans fin**.\n' +
            '• La configuration (pinMode, Serial.begin) va dans setup.',
          exercise: trou(
            'lmd_srit_l2_micro_ch4_p2_q2',
            'L’instruction qui règle la broche 7 en sortie se place dans la fonction ___.',
            ['setup()', 'loop()', 'delay()', 'millis()'],
            0,
            'Une configuration se fait une seule fois : elle va dans setup() ; loop() contient ce qui se répète.',
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Numérique',
          stepTitle: 'Entrées et sorties tout ou rien',
          paragraphText:
            '• `pinMode(b, OUTPUT)`, `INPUT`, `INPUT_PULLUP`.\n' +
            '• `digitalWrite(b, HIGH)` ou `LOW` ; `digitalRead(b)`.\n' +
            '• `delay(ms)` attend, `millis()` donne le temps écoulé.',
          visualSchema: FIG.fonctions,
          exercise: qcm(
            'lmd_srit_l2_micro_ch4_p2_q3',
            'Un bouton relie la broche 4 à la masse, sans résistance extérieure. Comment configurer la broche pour lire un état fiable ?',
            ['`pinMode(4, INPUT_PULLUP);` : bouton appuyé, digitalRead(4) renvoie LOW', '`pinMode(4, OUTPUT);`', '`pinMode(4, INPUT);` suffit toujours', '`analogWrite(4, 255);`'],
            0,
            'INPUT_PULLUP active la résistance de tirage interne : l’entrée est à HIGH au repos et passe à LOW à l’appui. Sans elle, l’entrée serait en l’air.',
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Analogique',
          stepTitle: 'Convertir une mesure',
          paragraphText:
            '1. `analogRead(A0)` donne N entre 0 et 1 023.\n' +
            '2. Tension : $V = N × 5 / 1\\,023$.\n' +
            'Exemple : N = 512 → environ 2,5 V.',
          formula: { name: 'Convertisseur 10 bits sous 5 V', formula: 'V = N \\times \\frac{5}{1\\,023}' },
          exercise: qcm(
            'lmd_srit_l2_micro_ch4_p2_q4',
            'Une tension de 1,25 V est appliquée sur A2. Quelle valeur renvoie environ `analogRead(A2)` ?',
            ['256', '125', '512', '64'],
            0,
            'N = 1,25 / 5 × 1 023 ≈ 255,75, soit environ 256 : un quart de la pleine échelle.',
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'exemple',
          stepBadge: 'Exemple',
          stepTheme: 'PWM',
          stepTitle: 'Régler une LED ou un moteur',
          paragraphText:
            '• `analogWrite(b, v)` : créneau de rapport cyclique v / 255.\n' +
            '• Tension moyenne : $5 × v / 255$.\n' +
            '• v = 128 → environ 50 %, 2,5 V en moyenne.',
          exercise: qcm(
            'lmd_srit_l2_micro_ch4_p2_q5',
            'On veut faire tourner un petit moteur à environ 75 % de sa vitesse maximale par PWM. Quelle valeur passer à analogWrite ?',
            ['191', '75', '128', '255'],
            0,
            '0,75 × 255 ≈ 191 : le signal est à 5 V pendant 75 % de chaque période.',
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Courant',
          stepTitle: 'Une broche n’alimente pas un moteur',
          paragraphText:
            '• Une broche fournit au mieux une vingtaine de mA.\n' +
            '• Moteur, relais, ventilateur : passer par un **transistor**.\n' +
            '• Ajouter une diode de roue libre sur une charge inductive.',
          exercise: vraiFaux(
            'lmd_srit_l2_micro_ch4_p2_q6',
            'Vrai ou faux : un ventilateur de 12 V et 300 mA peut se brancher directement sur une broche numérique de l’Arduino.',
            false,
            'Faux : la broche ne fournit que 5 V et quelques dizaines de mA au plus. On commande le ventilateur par un transistor alimenté en 12 V, avec une diode de roue libre.',
          ),
        },
        relierStep(
          7,
          'Arduino',
          'Associe chaque fonction à son rôle.',
          relier(
            'lmd_srit_l2_micro_ch4_p2_q7',
            'Relie chaque fonction à son rôle.',
            [
              ['setup()', 'exécutée une seule fois'],
              ['loop()', 'répétée sans fin'],
              ['analogRead()', 'mesure de 0 à 1 023'],
              ['analogWrite()', 'signal PWM'],
            ],
            'Avec ces quatre fonctions et digitalWrite, on réalise déjà la plupart des montages.',
          ),
        ),
      ],
    }),
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C4}_p3`,
      order: 3,
      title: 'Du besoin du client au dispositif',
      summary: 'Recueillir le besoin lors d’un entretien, formuler la problématique, concevoir le schéma-bloc et choisir les composants, écrire l’organigramme puis le programme, et tester le dispositif.',
      conceptExplanation:
        "Un dispositif à microcontrôleur se conçoit en partant du **besoin du client**, et non des composants. La démarche compte cinq étapes.\n\n" +
        "1. **Entretien avec le client** : on recueille les données. Que faut-il surveiller ou commander ? Dans quelles conditions (lieu, température, humidité) ? Quels seuils, quelles réactions attendues ? Quelle alimentation ? Quel budget, quel délai ? Qui utilisera l’appareil ? On note les réponses et on fait valider le résumé.\n\n" +
        "2. **Problématique** : on transcrit fidèlement le besoin en une question précise. Exemple : « Comment maintenir la salle de serveurs sous 27 °C et alerter le technicien en cas de dépassement, avec un module autonome à faible coût ? »\n\n" +
        "3. **Solution** : un **schéma-bloc** sépare les **entrées** (capteurs, boutons), le **traitement** (le microcontrôleur) et les **sorties** (actionneurs, affichage, alarme). On choisit ensuite les composants : par exemple un capteur **LM35** (10 mV par °C) sur une entrée analogique, un ventilateur commandé par un **transistor**, une LED et un buzzer d’alarme, un écran LCD ; le seuil est gardé en EEPROM.\n\n" +
        "4. **Organigramme puis programme** : l’organigramme décrit la boucle (mesurer, comparer, agir, afficher) avant d’écrire le code ; on simule (Proteus, MPLAB) avant de câbler.\n\n" +
        "5. **Réalisation et essais** : montage sur plaque d’essai, puis **circuit imprimé** ; tests dans les conditions réelles avec le client.\n\n" +
        "Calcul type avec le LM35 et un convertisseur 10 bits sous 5 V : à 30 °C, le capteur donne 0,30 V, soit N = 0,30 × 1 023 / 5 ≈ 61. Inversement, la température vaut $T = N × 500 / 1\\,023$ en °C (environ 0,49 °C par pas).",
      keyRule:
        'Entretien (besoin, conditions, seuils, alimentation, budget) → problématique (une question précise) → schéma-bloc entrées / traitement / sorties et choix des composants → organigramme et programme, simulation → réalisation et essais. LM35 : 10 mV/°C ; 10 bits sous 5 V : $T = N × 500 / 1\\,023$.',
      workedExample: {
        title: 'Une enseigne lumineuse « TAXI »',
        statement: 'Une entreprise de transport veut un module qui affiche « TAXI » sur ses véhicules. Proposer deux réalisations et le matériel nécessaire.',
        methodSteps: [
          'Affichage **statique** : les lettres sont dessinées par des groupes de LED, chaque groupe commandé par une sortie (avec un transistor si le courant dépasse 25 mA).',
          'Affichage **défilant** : une matrice de LED (par exemple 8 × 32) balayée par le microcontrôleur, colonne par colonne, assez vite pour que l’œil voie un texte continu.',
          'Questions à poser au client : visible le jour ? alimentation 12 V du véhicule ? texte modifiable ? Ces réponses fixent le choix.',
        ],
        conclusion: 'Statique : simple et bon marché ; défilant : plus attractif, mais plus de composants et un programme de balayage.',
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Démarche',
          stepTitle: 'Cinq étapes, du client au dispositif',
          paragraphText:
            '1. Entretien avec le client.\n' +
            '2. Problématique.\n' +
            '3. Schéma-bloc et composants.\n' +
            '4. Organigramme, programme, simulation.\n' +
            '5. Réalisation et essais.',
          visualSchema: FIG.demarche,
          exercise: qcm(
            'lmd_srit_l2_micro_ch4_p3_q1',
            'Un étudiant commence un projet en achetant une carte et des capteurs, avant d’avoir rencontré le client. Quelle étape a-t-il sautée ?',
            ['L’entretien et la problématique, qui fixent le besoin', 'La réalisation du circuit imprimé', 'La simulation sous Proteus', 'Les essais finaux'],
            0,
            'Le choix des composants découle du besoin ; sans entretien ni problématique, on risque d’acheter un matériel inadapté.',
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Entretien',
          stepTitle: 'Les questions à poser',
          paragraphText:
            '• Que surveiller, que commander ? Dans quelles conditions ?\n' +
            '• Quels seuils, quelles réactions ?\n' +
            '• Quelle alimentation, quel budget, quel délai ?\n' +
            'On fait valider le résumé par le client.',
          exercise: qcm(
            'lmd_srit_l2_micro_ch4_p3_q2',
            'Lors de l’entretien pour un module de surveillance de salle de serveurs, quelle question est la plus utile ?',
            [
              'À partir de quelle température faut-il réagir, et comment ?',
              'Préférez-vous un PIC ou un Arduino ?',
              'Quelle couleur de fil faut-il utiliser ?',
              'Combien de lignes aura le programme ?',
            ],
            0,
            'Le seuil et la réaction attendue font partie du besoin ; le choix du microcontrôleur et le câblage sont des décisions techniques du concepteur.',
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Problématique',
          stepTitle: 'Le besoin en une question',
          paragraphText:
            '• Une question précise, fidèle au besoin.\n' +
            '• Elle cite le but, les contraintes et le critère de réussite.\n' +
            'Exemple : maintenir la salle sous 27 °C et alerter, à faible coût.',
          exercise: trou(
            'lmd_srit_l2_micro_ch4_p3_q3',
            'L’étape qui transcrit fidèlement le besoin du client en une question précise s’appelle ___.',
            ['la problématique', 'le schéma-bloc', 'l’organigramme', 'le circuit imprimé'],
            0,
            'La problématique résume le besoin ; le schéma-bloc et l’organigramme viennent ensuite pour y répondre.',
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Schéma-bloc',
          stepTitle: 'Entrées, traitement, sorties',
          paragraphText:
            '• **Entrées** : capteurs, boutons.\n' +
            '• **Traitement** : le microcontrôleur et son programme.\n' +
            '• **Sorties** : actionneurs, affichage, alarme.\n' +
            'Puis l’organigramme décrit la boucle.',
          visualSchema: FIG.blocs,
          exercise: qcm(
            'lmd_srit_l2_micro_ch4_p3_q4',
            'Dans un module qui ferme un portail quand un capteur infrarouge ne détecte plus de véhicule, dans quel bloc place-t-on le moteur du portail ?',
            ['Les sorties', 'Les entrées', 'Le traitement', 'L’alimentation seulement'],
            0,
            'Le moteur est un actionneur commandé par le microcontrôleur : c’est une sortie. Le capteur infrarouge est une entrée.',
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'exemple',
          stepBadge: 'Exemple',
          stepTheme: 'Calcul',
          stepTitle: 'Le seuil de température en nombre',
          paragraphText:
            '• LM35 : 10 mV par °C ; à 30 °C, 0,30 V.\n' +
            '• 10 bits sous 5 V : N = 0,30 × 1 023 / 5 ≈ 61.\n' +
            '• Inversement : $T = N × 500 / 1\\,023$ °C.',
          visualSchema: FIG.orga,
          exercise: qcm(
            'lmd_srit_l2_micro_ch4_p3_q5',
            'Un LM35 (10 mV par °C) est lu par un convertisseur 10 bits sous 5 V. À quelle valeur N faut-il comparer la mesure pour un seuil de 27 °C ?',
            ['Environ 55', 'Environ 27', 'Environ 270', 'Environ 138'],
            0,
            '27 °C donnent 0,27 V ; N = 0,27 × 1 023 / 5 ≈ 55,2, soit 55.',
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Essais',
          stepTitle: 'Un programme qui simule bien n’est pas fini',
          paragraphText:
            '• La simulation ne voit ni les parasites, ni la chaleur, ni les rebonds.\n' +
            '• Tester sur le vrai montage, dans les conditions réelles.\n' +
            '• Faire valider le résultat par le client.',
          exercise: vraiFaux(
            'lmd_srit_l2_micro_ch4_p3_q6',
            'Vrai ou faux : si le programme fonctionne parfaitement en simulation sous Proteus, les essais sur le montage réel sont inutiles.',
            false,
            'Faux : un montage réel subit des parasites, des rebonds, des chutes de tension et des conditions de température que le simulateur ne reproduit pas ; les essais restent indispensables.',
          ),
        },
        relierStep(
          7,
          'la démarche de projet',
          'Associe chaque étape à ce qu’elle produit.',
          relier(
            'lmd_srit_l2_micro_ch4_p3_q7',
            'Relie chaque étape à ce qu’elle produit.',
            [
              ['Entretien', 'les données du client'],
              ['Problématique', 'le besoin en une question'],
              ['Schéma-bloc', 'entrées, traitement, sorties'],
              ['Organigramme', 'l’enchaînement du programme'],
            ],
            'Chaque étape s’appuie sur la précédente : on ne programme qu’une fois le besoin compris.',
          ),
        ),
      ],
    }),
  ],
};

export const MICRO_CH5: CurriculumChapter = {
  id: C5,
  subjectId: 'lmd_microcontroleur',
  gradeLevel: 'lmd_srit_l2',
  order: 5,
  title: 'Chapitre 5 — Afficheurs et clavier',
  summary:
    'Commander un afficheur 7 segments (cathode ou anode commune, codes, résistances, multiplexage), piloter un écran LCD alphanumérique (lignes RS, RW, E, modes 8 et 4 bits, DDRAM, commandes) et lire un clavier matriciel par balayage avec anti-rebond.',
  contentVersion: 2,
  source: `${SOURCE}, chapitre 4`,
  points: [
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C5}_p1`,
      order: 1,
      title: 'L’afficheur 7 segments',
      summary: 'Distinguer cathode commune et anode commune, coder un chiffre, choisir les résistances, utiliser un décodeur et multiplexer plusieurs afficheurs.',
      conceptExplanation:
        "Un **afficheur 7 segments** est formé de sept LED en barres, nommées **a** à **g** (a en haut, puis b, c, d, e, f dans le sens des aiguilles d’une montre, g au milieu), plus un point **dp**. En allumant certains segments, on forme les chiffres de 0 à 9 et quelques lettres (A, b, C, d, E, F, H…).\n\n" +
        "Deux montages :\n" +
        "• **cathode commune** : les cathodes sont reliées à la masse ; un segment s’allume quand sa broche reçoit un **1** ;\n" +
        "• **anode commune** : les anodes sont reliées à VDD ; un segment s’allume quand sa broche reçoit un **0**.\n\n" +
        "Chaque segment a sa **résistance** série, calculée comme pour une LED : $R = (V_{DD} - V_{seg}) / I$.\n\n" +
        "Relié au port B (bit 0 = a, …, bit 6 = g, bit 7 = dp), chaque chiffre a son **code** : à cathode commune, 0 → 3Fh, 1 → 06h, 2 → 5Bh, 3 → 4Fh, 4 → 66h, 5 → 6Dh, 6 → 7Dh, 7 → 07h, 8 → 7Fh, 9 → 6Fh. À anode commune, on prend le **complément** (0 → C0h). Le programme range ces codes dans une **table** (addwf PCL puis retlw, ou un tableau en C).\n\n" +
        "Un **décodeur BCD → 7 segments** (CD4511 pour cathode commune, 7447 pour anode commune) reçoit le chiffre en binaire sur 4 fils et allume les bons segments : il économise 3 broches.\n\n" +
        "Pour plusieurs chiffres, on **multiplexe** : les segments de tous les afficheurs sont reliés ensemble, et le microcontrôleur allume **un seul afficheur à la fois** (son commun est commandé par un transistor), en envoyant le code du chiffre correspondant. En changeant d’afficheur toutes les quelques millisecondes, la **persistance rétinienne** fait voir tous les chiffres à la fois. Avec 4 afficheurs, il faut 7 (ou 8) lignes de segments + 4 lignes de commande, au lieu de 28. Chaque afficheur n’est allumé qu’un quart du temps : sa luminosité baisse un peu.",
      keyRule:
        'Segments a à g + dp. Cathode commune : segment allumé par 1 ; anode commune : par 0 (code complémenté). Codes (cathode commune, bit 0 = a) : 0 → 3Fh, 1 → 06h, 2 → 5Bh, 3 → 4Fh, 4 → 66h, 8 → 7Fh. Une résistance par segment. Multiplexage : un afficheur à la fois, assez vite pour l’œil.',
      workedExample: {
        title: 'Coder la lettre A',
        statement: 'Quel code envoyer sur le port B pour afficher la lettre A sur un afficheur à cathode commune (bit 0 = a, …, bit 6 = g, point éteint) ?',
        methodSteps: [
          'Le A allume a, b, c, e, f et g ; seul d (le bas) reste éteint.',
          'Bits : g f e d c b a = 1 1 1 0 1 1 1, et dp = 0 : 0111 0111.',
          'En hexadécimal : 77h.',
        ],
        conclusion: 'PORTB = 77h affiche A (à anode commune, on enverrait le complément 88h).',
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Segments',
          stepTitle: 'Sept segments et un point',
          paragraphText:
            '• Segments **a** (haut), b, c, d (bas), e, f, **g** (milieu), et **dp**.\n' +
            '• Chaque segment est une LED.\n' +
            '• Le 8 allume tous les segments.',
          visualSchema: FIG.segNoms,
          exercise: qcm(
            'lmd_srit_l2_micro_ch5_p1_q1',
            'Quels segments faut-il allumer pour afficher le chiffre 7 ?',
            ['a, b et c', 'b et c', 'a, b, c et g', 'a, f, g et c'],
            0,
            'Le 7 se forme avec la barre du haut (a) et les deux barres de droite (b et c).',
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Commun',
          stepTitle: 'Cathode commune ou anode commune',
          paragraphText:
            '• **Cathode commune** (commun à la masse) : segment allumé par un **1**.\n' +
            '• **Anode commune** (commun à VDD) : segment allumé par un **0**.\n' +
            '• Le code anode commune est le complément du code cathode commune.',
          visualSchema: FIG.codes,
          exercise: qcm(
            'lmd_srit_l2_micro_ch5_p1_q2',
            'Le chiffre 3 s’écrit 4Fh sur un afficheur à cathode commune. Quel code faut-il envoyer sur un afficheur à anode commune, point éteint ?',
            ['B0h', '4Fh', 'F4h', '30h'],
            0,
            'À anode commune, un segment s’allume avec un 0 : on inverse tous les bits de 0100 1111, ce qui donne 1011 0000 = B0h (dp à 1, donc éteint).',
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Coder',
          stepTitle: 'Trouver le code d’un caractère',
          paragraphText:
            '1. Lister les segments allumés.\n' +
            '2. Écrire les bits dans l’ordre dp g f e d c b a.\n' +
            '3. Convertir en hexadécimal.\n' +
            'Exemple : 4 = b, c, f, g → 0110 0110 = 66h.',
          visualSchema: FIG.chiffres,
          exercise: qcm(
            'lmd_srit_l2_micro_ch5_p1_q3',
            'La lettre H allume les segments b, c, e, f et g. Quel est son code pour un afficheur à cathode commune (bit 0 = a, point éteint) ?',
            ['76h', '77h', '36h', '6Eh'],
            0,
            'dp g f e d c b a = 0 1 1 1 0 1 1 0 : 0111 0110 = 76h.',
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Résistances',
          stepTitle: 'Une résistance par segment',
          paragraphText:
            '• $R = (V_{DD} - V_{seg}) / I$ pour chaque segment.\n' +
            '• Ne pas mettre une seule résistance dans le commun : la luminosité varierait avec le nombre de segments allumés.\n' +
            '• Un décodeur BCD (CD4511) économise des broches.',
          exercise: qcm(
            'lmd_srit_l2_micro_ch5_p1_q4',
            'Les segments d’un afficheur ont une tension de 1,8 V et doivent recevoir 8 mA, sous 5 V. Quelle résistance faut-il calculer pour chaque segment ?',
            ['400 Ω', '225 Ω', '625 Ω', '40 Ω'],
            0,
            'R = (5 − 1,8) / 0,008 = 3,2 / 0,008 = 400 Ω (on prend 390 Ω ou 470 Ω en valeur normalisée).',
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Multiplexage',
          stepTitle: 'Plusieurs chiffres, peu de broches',
          paragraphText:
            '• Segments communs à tous les afficheurs.\n' +
            '• Un seul afficheur allumé à la fois (son commun par un transistor).\n' +
            '• Balayage rapide : l’œil voit tous les chiffres.\n' +
            '4 afficheurs : 7 + 4 = 11 lignes au lieu de 28.',
          visualSchema: FIG.multiplex,
          exercise: qcm(
            'lmd_srit_l2_micro_ch5_p1_q5',
            'Une horloge affiche 6 chiffres sur des afficheurs multiplexés, sans utiliser les points. Combien de lignes du microcontrôleur faut-il ?',
            ['13', '42', '7', '48'],
            0,
            '7 lignes de segments communes + 6 lignes de commande des afficheurs = 13, au lieu de 6 × 7 = 42 sans multiplexage.',
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Scintillement',
          stepTitle: 'Balayer assez vite',
          paragraphText:
            '• Chaque afficheur doit être rallumé au moins 50 fois par seconde.\n' +
            '• 4 afficheurs de 5 ms chacun : cycle de 20 ms, soit 50 Hz.\n' +
            'Trop lent, l’affichage scintille.',
          exercise: qcm(
            'lmd_srit_l2_micro_ch5_p1_q6',
            'Trois afficheurs multiplexés restent allumés 4 ms chacun, à tour de rôle. Combien de fois par seconde chaque afficheur est-il rallumé ?',
            ['Environ 83 fois', '250 fois', '12 fois', '50 fois'],
            0,
            'Un cycle complet dure 3 × 4 = 12 ms ; 1 000 / 12 ≈ 83 fois par seconde : pas de scintillement visible.',
          ),
        },
        relierStep(
          7,
          'l’afficheur 7 segments',
          'Associe chaque élément à sa caractéristique.',
          relier(
            'lmd_srit_l2_micro_ch5_p1_q7',
            'Relie chaque élément à sa caractéristique.',
            [
              ['Cathode commune', 'segment allumé par un 1'],
              ['Anode commune', 'segment allumé par un 0'],
              ['3Fh', 'code du chiffre 0'],
              ['Multiplexage', 'un afficheur à la fois'],
            ],
            'Codes, montage et balayage : les trois choses à régler pour afficher des nombres.',
          ),
        ),
      ],
    }),
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C5}_p2`,
      order: 2,
      title: 'L’écran LCD alphanumérique',
      summary: 'Connaître les broches d’un écran LCD à contrôleur intégré, le rôle de RS, RW et E, les modes 8 et 4 bits, les mémoires DDRAM et CGRAM et les commandes usuelles.',
      conceptExplanation:
        "Les **afficheurs à cristaux liquides** (LCD, Liquid Crystal Display) alphanumériques sont des modules compacts qui demandent peu de composants. Ils existent en 1 à 4 lignes de 8 à 40 caractères (le plus courant : **2 lignes de 16**), avec ou sans rétroéclairage. Chaque caractère est une matrice de **5 × 8 points** (parfois 5 × 10).\n\n" +
        "Un **contrôleur** intégré (de type HD44780) reçoit du microcontrôleur soit un **ordre** (effacer l’écran, placer le curseur), soit une **donnée** (le code ASCII d’un caractère). Broches : VSS et VDD (alimentation), **V0** (contraste, réglé par un potentiomètre), **RS**, **RW**, **E**, **D0 à D7** (données), **A** et **K** (rétroéclairage).\n" +
        "• **RS** (Register Select) : 0 = ordre, 1 = donnée ;\n" +
        "• **RW** (Read / Write) : 0 = écriture, 1 = lecture ; souvent reliée à la masse car on ne fait qu’écrire ;\n" +
        "• **E** (Enable) : signale qu’un octet (ou un quartet) est prêt ; le contrôleur le prend sur le **front descendant** de E. C’est la synchronisation entre le microcontrôleur et l’afficheur.\n\n" +
        "En **mode 8 bits**, l’octet passe par D0 à D7. En **mode 4 bits**, seules D4 à D7 servent : l’octet est envoyé en deux quartets, le poids fort d’abord. Avec RW à la masse, il ne faut alors que **6 broches** (RS, E, D4 à D7).\n\n" +
        "Mémoires : la **DDRAM** contient les caractères affichés ; pour un écran 16 × 2, la ligne 1 occupe les adresses 00h à 0Fh et la ligne 2 les adresses 40h à 4Fh. La **CGRAM** permet de dessiner 8 caractères personnalisés (codes 0 à 7). Les caractères usuels suivent le code ASCII : « A » = 41h, « 0 » = 30h.\n\n" +
        "Commandes (RS = 0) : 01h efface l’écran ; 02h ramène le curseur au début ; 06h fait avancer le curseur après chaque caractère ; 0Ch allume l’affichage sans curseur ; 38h choisit le mode 8 bits, 2 lignes, 5 × 8 (28h en mode 4 bits) ; **80h + adresse** place le curseur (début de la ligne 2 : C0h).\n\n" +
        "Les bibliothèques simplifient tout : en MikroC, `Lcd_Init()` puis `Lcd_Out(1, 1, \"TAXI\")` ; sur Arduino, `lcd.begin(16, 2)`, `lcd.setCursor(0, 1)` (colonne puis ligne, comptées à partir de 0) et `lcd.print(\"TAXI\")`.",
      keyRule:
        'LCD 16 × 2, caractères 5 × 8, contrôleur intégré. RS : 0 ordre, 1 donnée ; RW : 0 écriture ; E : prise sur front descendant. Mode 4 bits (D4 à D7) : 6 broches avec RW à la masse. DDRAM : ligne 1 = 00h à 0Fh, ligne 2 = 40h à 4Fh ; curseur : 80h + adresse. 01h efface ; ASCII « A » = 41h.',
      workedExample: {
        title: 'Écrire « OK » au début de la ligne 2',
        statement: 'Quelles commandes et données envoyer à un écran 16 × 2 pour écrire OK au début de la deuxième ligne ?',
        methodSteps: [
          'Placer le curseur : adresse 40h, commande 80h + 40h = **C0h**, avec RS = 0.',
          'Envoyer les caractères avec RS = 1 : « O » = 4Fh, puis « K » = 4Bh.',
          'Pour chaque octet, une impulsion sur E (le contrôleur le prend sur le front descendant).',
        ],
        conclusion: 'C0h (ordre), puis 4Fh et 4Bh (données) ; le curseur avance seul si l’entrée a été réglée par 06h.',
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Module LCD',
          stepTitle: 'Un écran à contrôleur intégré',
          paragraphText:
            '• 2 lignes de 16 caractères, chacun en 5 × 8 points.\n' +
            '• Le contrôleur reçoit des **ordres** ou des **données**.\n' +
            '• V0 règle le contraste ; A et K alimentent le rétroéclairage.',
          visualSchema: FIG.lcdVue,
          exercise: qcm(
            'lmd_srit_l2_micro_ch5_p2_q1',
            'Un écran LCD neuf est alimenté et reçoit bien les données, mais rien n’est visible. Quelle broche faut-il vérifier en premier ?',
            ['V0, le réglage du contraste par le potentiomètre', 'RW', 'D0', 'la broche de rétroéclairage K seulement'],
            0,
            'Avec un contraste mal réglé, les caractères sont invisibles alors que tout fonctionne : on tourne d’abord le potentiomètre relié à V0.',
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'RS, RW, E',
          stepTitle: 'Les trois lignes de commande',
          paragraphText:
            '• **RS** = 0 : ordre ; RS = 1 : donnée (caractère).\n' +
            '• **RW** = 0 : écriture (souvent relié à la masse).\n' +
            '• **E** : l’octet est pris sur le **front descendant**.',
          visualSchema: FIG.lcdBus,
          exercise: qcm(
            'lmd_srit_l2_micro_ch5_p2_q2',
            'Pour afficher la lettre B (code 42h) à la position du curseur, quels niveaux faut-il sur RS et RW ?',
            ['RS = 1 et RW = 0', 'RS = 0 et RW = 0', 'RS = 1 et RW = 1', 'RS = 0 et RW = 1'],
            0,
            'Un caractère est une donnée (RS = 1) que l’on écrit dans l’afficheur (RW = 0).',
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Curseur',
          stepTitle: 'Placer le curseur',
          paragraphText:
            '1. Trouver l’adresse : ligne 1 → 00h + (colonne − 1) ; ligne 2 → 40h + (colonne − 1).\n' +
            '2. Envoyer la commande **80h + adresse** (RS = 0).\n' +
            'Exemple : début de la ligne 2 → C0h.',
          visualSchema: FIG.ddram,
          exercise: qcm(
            'lmd_srit_l2_micro_ch5_p2_q3',
            'Quelle commande place le curseur à la 8e position de la ligne 2 d’un écran 16 × 2 ?',
            ['C7h', 'C8h', '87h', '48h'],
            0,
            'La 8e position de la ligne 2 a l’adresse 40h + 7 = 47h ; la commande vaut 80h + 47h = C7h.',
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Commandes',
          stepTitle: 'Les ordres usuels',
          paragraphText:
            '• 01h : effacer ; 02h : curseur au début ; 06h : avance du curseur.\n' +
            '• 0Ch : affichage sans curseur ; 0Fh : curseur clignotant.\n' +
            '• 38h : 8 bits, 2 lignes ; 28h : 4 bits, 2 lignes.',
          visualSchema: FIG.commandes,
          exercise: trou(
            'lmd_srit_l2_micro_ch5_p2_q4',
            'Pour effacer tout l’écran et ramener le curseur au début, on envoie la commande ___.',
            ['01h', '0Ch', '80h', '38h'],
            0,
            '01h (Clear Display) efface la DDRAM et replace le curseur en position 1 ; cette commande dure environ 1,6 ms.',
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'exemple',
          stepBadge: 'Exemple',
          stepTheme: 'Mode 4 bits',
          stepTitle: 'Économiser des broches',
          paragraphText:
            '• Mode 4 bits : D4 à D7 seules, l’octet en deux quartets (poids fort d’abord).\n' +
            '• Avec RW à la masse : RS, E, D4 à D7 = **6 broches**.\n' +
            '• Les bibliothèques (Lcd_Out, lcd.print) font ce découpage.',
          exercise: qcm(
            'lmd_srit_l2_micro_ch5_p2_q5',
            'Un écran LCD est câblé en mode 8 bits, la ligne RW étant reliée au microcontrôleur. Combien de broches du microcontrôleur occupe-t-il ?',
            ['11', '6', '8', '16'],
            0,
            'RS, RW, E et D0 à D7 : 3 + 8 = 11 broches. En mode 4 bits avec RW à la masse, on descend à 6.',
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Code ASCII',
          stepTitle: 'Envoyer le caractère, pas le nombre',
          paragraphText:
            '• Pour afficher le chiffre 7, on envoie son code ASCII **37h**, pas 07h.\n' +
            '• Chiffre → code : ajouter 30h.\n' +
            '• Les codes 0 à 7 désignent les caractères personnalisés de la CGRAM.',
          exercise: vraiFaux(
            'lmd_srit_l2_micro_ch5_p2_q6',
            'Vrai ou faux : pour afficher le chiffre 5 sur un écran LCD, on envoie la donnée 35h.',
            true,
            'Vrai : le code ASCII du caractère « 5 » vaut 30h + 5 = 35h. La donnée 05h afficherait le caractère personnalisé numéro 5.',
          ),
        },
        relierStep(
          7,
          'l’écran LCD',
          'Associe chaque élément à son rôle.',
          relier(
            'lmd_srit_l2_micro_ch5_p2_q7',
            'Relie chaque élément à son rôle.',
            [
              ['RS', 'ordre ou donnée'],
              ['E', 'valide l’octet envoyé'],
              ['C0h', 'début de la ligne 2'],
              ['V0', 'réglage du contraste'],
            ],
            'Ligne de sélection, validation, adressage et contraste : le minimum pour qu’un texte apparaisse.',
          ),
        ),
      ],
    }),
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C5}_p3`,
      order: 3,
      title: 'Le clavier matriciel',
      summary: 'Comprendre l’organisation en lignes et colonnes, balayer le clavier pour trouver la touche appuyée, utiliser les pull-up et l’interruption du port B, et éliminer les rebonds.',
      conceptExplanation:
        "Relier chaque bouton à sa propre broche devient vite impossible : 16 touches demanderaient 16 broches. Un **clavier matriciel** range les touches en **lignes** et **colonnes** : chaque touche, quand on l’appuie, relie **une ligne à une colonne**. Un clavier de n lignes et m colonnes a n × m touches pour seulement **n + m** fils : 4 × 4 = 16 touches sur 8 broches, 4 × 3 (clavier de téléphone) = 12 touches sur 7 broches.\n\n" +
        "**Balayage** : les colonnes sont des **entrées** tirées à 1 (sur le port B du PIC, les pull-up internes s’activent avec RBPU = 0), les lignes des **sorties**. On met **une seule ligne à 0**, les autres à 1, et on lit les colonnes : si une colonne est lue à 0, la touche au croisement de cette ligne et de cette colonne est appuyée. On passe à la ligne suivante, et ainsi de suite, très vite. Le numéro de touche peut se calculer par ligne × 4 + colonne (de 0 à 15), puis une table donne le caractère.\n\n" +
        "Sur le 16F84A, brancher les colonnes sur **RB4 à RB7** est astucieux : toutes les lignes à 0 au repos, un appui fait changer une colonne d’état et déclenche l’**interruption RBIE** ; le programme ne balaie le clavier qu’à ce moment-là.\n\n" +
        "**Rebonds** : un contact mécanique ne se ferme pas net, il rebondit pendant quelques millisecondes (souvent 5 à 20 ms). Sans précaution, le programme compterait plusieurs appuis. **Anti-rebond logiciel** : après une détection, attendre environ 20 ms et relire ; on peut aussi attendre le relâchement avant de traiter une nouvelle touche. Un anti-rebond matériel (condensateur, bascule) est aussi possible.\n\n" +
        "Sur Arduino, la bibliothèque Keypad fait le balayage et l’anti-rebond ; `getKey()` renvoie la touche appuyée.",
      keyRule:
        'n × m touches sur n + m fils (4 × 4 : 16 touches, 8 broches). Colonnes en entrée avec pull-up, lignes en sortie ; une ligne à 0 à la fois ; colonne lue à 0 → touche au croisement. Colonnes sur RB4 à RB7 : interruption au changement. Rebonds de 5 à 20 ms : attendre environ 20 ms et relire.',
      workedExample: {
        title: 'Identifier une touche',
        statement: 'Clavier 4 × 4 (touches `1 2 3 A` / `4 5 6 B` / `7 8 9 C` / `* 0 # D`). Quand on met la ligne L2 à 0, on lit C1 C2 C3 C4 = 1 1 0 1 ; pour les autres lignes, on lit 1 1 1 1. Quelle touche est appuyée ?',
        methodSteps: [
          'Seule la ligne L2 fait apparaître un 0 : la touche est sur la ligne 2 (4 5 6 B).',
          'Le 0 est sur la colonne C3 : troisième touche de la ligne.',
          'Numéro : (2 − 1) × 4 + (3 − 1) = 6 dans l’ordre 0 à 15.',
        ],
        conclusion: 'La touche appuyée est le « 6 ».',
        visualSchema: FIG.balayage,
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Matrice',
          stepTitle: 'Des touches en lignes et colonnes',
          paragraphText:
            '• Chaque touche relie une **ligne** à une **colonne**.\n' +
            '• n lignes × m colonnes : n × m touches, n + m fils.\n' +
            '• 4 × 4 : 16 touches sur 8 broches.',
          visualSchema: FIG.clavier,
          exercise: qcm(
            'lmd_srit_l2_micro_ch5_p3_q1',
            'Combien de broches du microcontrôleur faut-il pour lire un clavier matriciel de 4 lignes et 3 colonnes (clavier de téléphone) ?',
            ['7', '12', '4', '3'],
            0,
            '4 lignes + 3 colonnes = 7 fils pour 4 × 3 = 12 touches.',
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Balayage',
          stepTitle: 'Une ligne à 0 à la fois',
          paragraphText:
            '1. Colonnes en entrée avec pull-up, lignes en sortie.\n' +
            '2. Mettre **une seule ligne à 0**, lire les colonnes.\n' +
            '3. Une colonne à 0 → touche au croisement ; sinon, ligne suivante.',
          visualSchema: FIG.balayage,
          exercise: qcm(
            'lmd_srit_l2_micro_ch5_p3_q2',
            'Clavier 4 × 4 (lignes : `1 2 3 A` / `4 5 6 B` / `7 8 9 C` / `* 0 # D`). La ligne L3 est mise à 0 et on lit C1 C2 C3 C4 = 0 1 1 1. Quelle touche est appuyée ?',
            ['7', '9', '4', '*'],
            0,
            'Ligne 3 (7 8 9 C), colonne 1 : c’est la touche 7.',
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Port B',
          stepTitle: 'Pull-up et interruption au changement',
          paragraphText:
            '• Colonnes sur **RB4 à RB7**, pull-up internes (RBPU = 0).\n' +
            '• Lignes à 0 au repos : un appui change une colonne.\n' +
            '• L’interruption **RBIE** réveille le programme ; on balaie alors.',
          exercise: qcm(
            'lmd_srit_l2_micro_ch5_p3_q3',
            'Pourquoi relie-t-on les colonnes d’un clavier aux broches RB4 à RB7 du PIC 16F84A plutôt qu’à RA0 à RA3 ?',
            [
              'Parce qu’elles ont des pull-up internes et une interruption au changement d’état',
              'Parce que le port A ne peut pas être une entrée',
              'Parce que RB4 à RB7 fournissent plus de courant',
              'Parce que le port A est réservé à l’écran',
            ],
            0,
            'RB4 à RB7 offrent des résistances de tirage internes (RBPU = 0) et l’interruption RBIE sur changement : pas de résistance extérieure, pas de scrutation permanente.',
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'exemple',
          stepBadge: 'Exemple',
          stepTheme: 'Numéro',
          stepTitle: 'Du croisement au caractère',
          paragraphText:
            '• Numéro de touche : (ligne − 1) × 4 + (colonne − 1), de 0 à 15.\n' +
            '• Une table (retlw ou tableau C) donne le caractère.\n' +
            'Exemple : ligne 2, colonne 3 → 6.',
          exercise: qcm(
            'lmd_srit_l2_micro_ch5_p3_q4',
            'Dans un clavier 4 × 4, une touche est détectée à la ligne 4, colonne 2. Quel numéro (de 0 à 15) lui donne la formule (ligne − 1) × 4 + (colonne − 1) ?',
            ['13', '14', '9', '6'],
            0,
            '(4 − 1) × 4 + (2 − 1) = 12 + 1 = 13 ; sur le clavier usuel, c’est la touche 0.',
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Rebonds',
          stepTitle: 'Le contact rebondit',
          paragraphText:
            '• Un contact mécanique rebondit pendant **5 à 20 ms**.\n' +
            '• Sans précaution, un appui compte plusieurs fois.\n' +
            '• **Anti-rebond** : attendre environ 20 ms et relire, ou attendre le relâchement.',
          exercise: trou(
            'lmd_srit_l2_micro_ch5_p3_q5',
            'Le phénomène qui fait compter plusieurs appuis pour une seule pression sur une touche s’appelle ___.',
            ['les rebonds', 'le multiplexage', 'le débordement', 'la persistance rétinienne'],
            0,
            'Les rebonds du contact produisent plusieurs fronts en quelques millisecondes ; un anti-rebond logiciel ou matériel les élimine.',
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Lignes',
          stepTitle: 'Toutes les lignes à 0 : impossible de savoir',
          paragraphText:
            '• Pendant le balayage, **une seule** ligne doit être à 0.\n' +
            '• Si toutes sont à 0, une colonne à 0 indique seulement qu’une touche de cette colonne est appuyée.\n' +
            'Ce mode sert uniquement à détecter un appui (interruption).',
          exercise: vraiFaux(
            'lmd_srit_l2_micro_ch5_p3_q6',
            'Vrai ou faux : en mettant les quatre lignes à 0 en même temps et en lisant C2 = 0, on sait exactement quelle touche est appuyée.',
            false,
            'Faux : on sait seulement qu’une touche de la colonne 2 est appuyée, sans savoir sur quelle ligne ; il faut ensuite balayer les lignes une par une.',
          ),
        },
        relierStep(
          7,
          'le clavier matriciel',
          'Associe chaque élément à son rôle.',
          relier(
            'lmd_srit_l2_micro_ch5_p3_q7',
            'Relie chaque élément à son rôle.',
            [
              ['Lignes', 'sorties mises à 0 une à une'],
              ['Colonnes', 'entrées avec pull-up'],
              ['RBIE', 'détecte un appui'],
              ['Anti-rebond', 'attendre puis relire'],
            ],
            'Balayer, détecter, filtrer : un clavier fiable avec seulement 8 broches.',
          ),
        ),
      ],
    }),
  ],
};
