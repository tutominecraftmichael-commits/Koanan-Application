import type { CurriculumChapter } from '../../../../lib/curriculum/types';
import { makePoint, qcm, relier, relierStep, trou, vraiFaux } from '../entd_l2/_helpers';
import { processus, relation } from './_figures';

const C3 = 'lmd_srit_l2_micro_ch3';
const SOURCE = 'SRIT L2 — Microcontrôleur';

const FIG = {
  notation: relation(
    'Les notations du jeu d’instructions',
    'Dans `addwf f,d`, d = W (ou 0) range le résultat dans W, d = F (ou 1) le range dans le registre f.',
    ['Symbole', 'Signification', 'Exemple'],
    [
      ['f', 'adresse d’un registre (spécial ou variable)', 'PORTB, CPT'],
      ['d', 'destination du résultat : W (0) ou F (1)', 'incf CPT,F'],
      ['k', 'valeur littérale (8 bits) ou adresse de saut', 'movlw 0x3C'],
      ['b', 'numéro du bit, de 0 à 7', 'bsf PORTB,3'],
      ['L', 'étiquette, écrite en colonne 1', 'boucle'],
    ],
  ),
  octet: relation(
    'Instructions orientées octet (extrait)',
    'Toutes durent 1 cycle, sauf decfsz et incfsz quand elles sautent (2 cycles).',
    ['Instruction', 'Effet', 'Indicateurs'],
    [
      ['movf f,d', 'copie f dans d', 'Z'],
      ['movwf f', 'copie W dans f', 'aucun'],
      ['clrf f / clrw', 'met f ou W à 0', 'Z'],
      ['addwf f,d', 'W + f → d', 'C, DC, Z'],
      ['subwf f,d', 'f − W → d', 'C, DC, Z'],
      ['incf / decf f,d', 'f + 1 ou f − 1 → d', 'Z'],
      ['andwf / iorwf / xorwf f,d', 'ET, OU, OU exclusif avec W → d', 'Z'],
      ['comf f,d', 'complément (inverse tous les bits)', 'Z'],
      ['rlf / rrf f,d', 'rotation à gauche / à droite à travers C', 'C'],
      ['swapf f,d', 'échange les deux quartets', 'aucun'],
      ['decfsz / incfsz f,d', '− 1 ou + 1, saute l’instruction suivante si 0', 'aucun'],
    ],
  ),
  autres: relation(
    'Instructions sur les bits, littérales et de contrôle',
    'goto, call, return, retlw et retfie durent 2 cycles ; btfss et btfsc 2 cycles quand elles sautent.',
    ['Instruction', 'Effet', 'Cycles'],
    [
      ['bcf / bsf f,b', 'met le bit b de f à 0 / à 1', '1'],
      ['btfsc f,b', 'saute la suivante si le bit vaut 0', '1 ou 2'],
      ['btfss f,b', 'saute la suivante si le bit vaut 1', '1 ou 2'],
      ['movlw k', 'k → W', '1'],
      ['addlw / sublw k', 'W + k → W ; k − W → W', '1'],
      ['andlw / iorlw / xorlw k', 'ET, OU, OU exclusif de W avec k', '1'],
      ['goto k', 'saut à l’adresse k', '2'],
      ['call k / return', 'appel / retour de sous-programme', '2'],
      ['retlw k', 'retour avec k dans W', '2'],
      ['retfie', 'retour d’interruption, GIE ← 1', '2'],
      ['nop, clrwdt, sleep', 'rien ; RAZ du chien de garde ; sommeil', '1'],
    ],
  ),
  masques: relation(
    'Les masques logiques',
    'ET pour forcer à 0, OU pour forcer à 1, OU exclusif pour inverser : seuls les bits à 1 du masque agissent (sauf pour ET).',
    ['Opération', 'Masque', 'Effet sur W = B’0011 0111’', 'Résultat'],
    [
      ['andlw', 'B’0000 1111’', 'garde les 4 bits de droite', 'B’0000 0111’'],
      ['iorlw', 'B’1000 0000’', 'force le bit 7 à 1', 'B’1011 0111’'],
      ['xorlw', 'B’1111 1111’', 'inverse tous les bits', 'B’1100 1000’'],
    ],
  ),
  config: relation(
    'Le mot de configuration du 16F84A (14 bits)',
    '3FF1h : pas de protection du code, temporisation de mise sous tension active, chien de garde arrêté, oscillateur XT.',
    ['Bits', 'Nom', 'Rôle', 'Dans 3FF1h'],
    [
      ['13 à 4', 'CP', 'protection du code (1 = non protégé)', '1…1'],
      ['3', 'PWRTE (actif à 0)', 'temporisation d’environ 72 ms à la mise sous tension', '0 : active'],
      ['2', 'WDTE', 'chien de garde (1 = en marche)', '0 : arrêté'],
      ['1 et 0', 'FOSC1 FOSC0', 'oscillateur : 00 LP, 01 XT, 10 HS, 11 RC', '01 : XT'],
    ],
  ),
  programme: relation(
    'Un premier programme : faire clignoter une LED sur RB7',
    'Colonne 1 : étiquettes ; puis l’instruction ; après le point-virgule, un commentaire ignoré par l’assembleur.',
    ['Étiquette', 'Instruction', 'Commentaire'],
    [
      ['', 'ORG 0x0000', 'vecteur de reset'],
      ['', 'goto debut', 'sauter par-dessus 0004h'],
      ['', 'ORG 0x0005', ''],
      ['debut', 'bsf STATUS,RP0', 'banque 1'],
      ['', 'movlw 0x7F', 'RB7 en sortie, le reste en entrée'],
      ['', 'movwf TRISB', ''],
      ['', 'bcf STATUS,RP0', 'banque 0'],
      ['boucle', 'bsf PORTB,7', 'LED allumée'],
      ['', 'call tempo', 'attendre'],
      ['', 'bcf PORTB,7', 'LED éteinte'],
      ['', 'call tempo', ''],
      ['', 'goto boucle', 'recommencer sans fin'],
    ],
  ),
  chaine: processus(
    'Développer avec MPLAB',
    'Le simulateur permet de suivre les registres et de compter les cycles avant de programmer le composant.',
    {
      direction: 'horizontal',
      steps: [
        { label: 'Projet', sublabel: 'choisir le PIC 16F84A', kind: 'start', color: 'blue' },
        { label: 'Écrire le .asm', sublabel: 'éditeur', kind: 'process', color: 'violet' },
        { label: 'Assembler (MPASM)', sublabel: '.hex, .lst, erreurs', kind: 'process', color: 'green' },
        { label: 'Simuler', sublabel: 'registres, chronomètre', kind: 'process', color: 'orange' },
        { label: 'Programmer', sublabel: 'PICkit vers la Flash', kind: 'end', color: 'blue' },
      ],
    },
  ),
  si: processus(
    'Un test en assembleur : allumer la LED si le bouton est appuyé',
    'Bouton avec pull-up sur RB0 : appuyé = 0. btfsc saute la ligne suivante quand le bit vaut 0.',
    {
      direction: 'vertical',
      steps: [
        { label: 'btfsc PORTB,0', sublabel: 'RB0 vaut-il 0 (bouton appuyé) ?', kind: 'decision', color: 'violet', branchLabel: 'RB0 = 1 : on exécute goto eteindre' },
        { label: 'goto eteindre', sublabel: 'sautée si RB0 = 0', kind: 'process', color: 'slate' },
        { label: 'bsf PORTB,7', sublabel: 'LED allumée', kind: 'process', color: 'green' },
        { label: 'goto suite', kind: 'process', color: 'slate' },
        { label: 'eteindre : bcf PORTB,7', sublabel: 'LED éteinte', kind: 'end', color: 'orange' },
      ],
    },
  ),
  comparer: relation(
    'Comparer A et B : calculer A − B',
    'Après `movf B,W` puis `subwf A,W` (W = A − B), C et Z donnent la réponse ; A et B ne sont pas modifiés.',
    ['Cas', 'Z', 'C', 'Test à écrire'],
    [
      ['A = B', '1', '1', 'btfsc STATUS,Z'],
      ['A > B', '0', '1', 'C = 1 et Z = 0'],
      ['A < B', '0', '0', 'btfss STATUS,C'],
      ['A ≥ B', '—', '1', 'btfsc STATUS,C'],
    ],
  ),
  table7: relation(
    'Une table de valeurs avec retlw',
    'W contient l’indice ; addwf PCL,F saute d’autant de lignes ; chaque retlw revient avec sa valeur dans W.',
    ['Ligne', 'Instruction', 'Si W vaut'],
    [
      ['1', 'table addwf PCL,F', 'saut de W lignes'],
      ['2', 'retlw 0x3F', '0 → code du chiffre 0'],
      ['3', 'retlw 0x06', '1 → code du chiffre 1'],
      ['4', 'retlw 0x5B', '2 → code du chiffre 2'],
      ['5', 'retlw 0x4F', '3 → code du chiffre 3'],
    ],
  ),
  boucle: relation(
    'Durée d’une boucle simple (sous-programme tempo, N passages)',
    'decfsz dure 1 cycle quand elle ne saute pas et 2 cycles au dernier passage ; goto dure 2 cycles.',
    ['Instruction', 'Cycles', 'Exécutions', 'Total'],
    [
      ['movlw N', '1', '1', '1'],
      ['movwf CPT', '1', '1', '1'],
      ['boucle decfsz CPT,F', '1 (2 au dernier)', 'N', 'N + 1'],
      ['goto boucle', '2', 'N − 1', '2N − 2'],
      ['return', '2', '1', '2'],
      ['Total', '', '', '3N + 3'],
    ],
  ),
  double: relation(
    'Durée d’une double boucle (A tours extérieurs, B tours intérieurs)',
    'Total du sous-programme : 3AB + 4A + 3 cycles ; l’appel call ajoute 2 cycles.',
    ['Partie', 'Cycles'],
    [
      ['movlw A, movwf V1', '2'],
      ['movlw B, movwf V2 (A fois)', '2A'],
      ['boucle intérieure (A fois)', 'A (3B − 1)'],
      ['decfsz V1 et goto (boucle extérieure)', '3A − 1'],
      ['return', '2'],
      ['Total', '3AB + 4A + 3'],
    ],
  ),
};

export const MICRO_CH3: CurriculumChapter = {
  id: C3,
  subjectId: 'lmd_microcontroleur',
  gradeLevel: 'lmd_srit_l2',
  order: 3,
  title: 'Chapitre 3 — Programmer le PIC en assembleur',
  summary:
    'Lire et utiliser le jeu de 35 instructions (notations f, d, k, b), écrire un programme complet avec ses directives et son mot de configuration sous MPLAB, programmer des tests, des comparaisons, des boucles, des sous-programmes et des tables, puis calculer exactement la durée d’une temporisation.',
  contentVersion: 2,
  source: `${SOURCE}, chapitre 3`,
  points: [
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C3}_p1`,
      order: 1,
      title: 'Le jeu d’instructions du PIC 16F84A',
      summary: 'Comprendre les notations f, d, k et b, connaître les instructions de transfert, de calcul, de logique, de rotation et de contrôle, leur durée et les indicateurs qu’elles modifient.',
      conceptExplanation:
        "Le 16F84A comprend **35 instructions**, chacune codée sur un mot de 14 bits. Elles utilisent quelques notations :\n" +
        "• **f** : l’adresse d’un registre (spécial comme PORTB, ou variable comme CPT) ;\n" +
        "• **d** : la **destination** du résultat : **W** (ou 0) le range dans le registre de travail, **F** (ou 1) le range dans le registre f lui-même. Ainsi `incf CPT,F` augmente CPT, tandis que `incf CPT,W` met CPT + 1 dans W sans modifier CPT ;\n" +
        "• **k** : une valeur littérale de 8 bits (ou une adresse de saut pour goto et call) ;\n" +
        "• **b** : le numéro d’un bit, de 0 à 7 ;\n" +
        "• **L** : une étiquette, nom donné à une adresse du programme.\n\n" +
        "Trois familles :\n" +
        "• **orientées octet** (18) : transferts (`movf`, `movwf`, `clrf`), calculs (`addwf`, `subwf`, `incf`, `decf`), logique (`andwf`, `iorwf`, `xorwf`, `comf`), rotations (`rlf`, `rrf`, à travers le bit C), `swapf`, et les incréments ou décréments avec saut (`incfsz`, `decfsz`) ;\n" +
        "• **orientées bit** (4) : `bcf` et `bsf` (mettre un bit à 0 ou à 1), `btfsc` et `btfss` (tester un bit et sauter l’instruction suivante s’il vaut 0, ou s’il vaut 1) ;\n" +
        "• **littérales et de contrôle** (13) : `movlw`, `addlw`, `sublw`, `andlw`, `iorlw`, `xorlw`, `goto`, `call`, `return`, `retlw`, `retfie`, `nop`, `clrwdt`, `sleep`.\n\n" +
        "**Durée** : 1 cycle, sauf `goto`, `call`, `return`, `retlw`, `retfie` (2 cycles) ; les instructions de test (`btfsc`, `btfss`, `decfsz`, `incfsz`) durent 2 cycles quand elles sautent.\n\n" +
        "Les **masques** logiques modifient certains bits d’un octet : un ET avec 0 force à 0, un OU avec 1 force à 1, un OU exclusif avec 1 inverse le bit. Les **rotations** `rlf` et `rrf` décalent l’octet d’un rang à travers C : après avoir mis C à 0, `rlf` multiplie par 2 et `rrf` divise par 2.",
      keyRule:
        'f = registre, d = destination (W ou F), k = littéral, b = bit. 18 instructions octet, 4 bit, 13 littérales et de contrôle. 1 cycle ; 2 pour goto, call, return, retlw, retfie et pour un test qui saute. ET force à 0, OU force à 1, OU exclusif inverse ; rlf × 2, rrf ÷ 2 (C à 0).',
      workedExample: {
        title: 'Lire le quartet bas d’un port',
        statement: 'Le port B contient B’1011 0111’. On veut placer dans la variable BAS les 4 bits de droite seulement, sans modifier le port.',
        methodSteps: [
          '`movf PORTB,W` : W = B’1011 0111’ (le port n’est pas modifié, Z mis à jour).',
          '`andlw 0x0F` : ET avec B’0000 1111’ ; les 4 bits de gauche passent à 0 : W = B’0000 0111’.',
          '`movwf BAS` : BAS reçoit 07h.',
        ],
        conclusion: 'Trois instructions, trois cycles : BAS = 07h.',
        visualSchema: FIG.masques,
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Notations',
          stepTitle: 'f, d, k et b',
          paragraphText:
            '• **f** : registre ; **k** : valeur littérale ; **b** : numéro de bit.\n' +
            '• **d** = W : résultat dans W ; **d** = F : résultat dans f.\n' +
            '• `incf CPT,W` met CPT + 1 dans W sans changer CPT.',
          visualSchema: FIG.notation,
          exercise: qcm(
            'lmd_srit_l2_micro_ch3_p1_q1',
            'La variable N contient 0Ah et W contient 03h. Que contiennent N et W après `addwf N,F` ?',
            ['N = 0Dh, W = 03h', 'N = 0Ah, W = 0Dh', 'N = 0Dh, W = 0Dh', 'N = 03h, W = 0Ah'],
            0,
            'd = F : le résultat W + N = 0Dh est rangé dans N ; W n’est pas modifié.',
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Octet',
          stepTitle: 'Transferts et calculs',
          paragraphText:
            '• `movf f,d`, `movwf f`, `clrf f` : transferts.\n' +
            '• `addwf`, `subwf` (f − W), `incf`, `decf` : calculs.\n' +
            '• Pas de transfert direct case vers case : on passe par W.',
          visualSchema: FIG.octet,
          exercise: qcm(
            'lmd_srit_l2_micro_ch3_p1_q2',
            'Quelle suite d’instructions copie la variable MESURE dans la variable COPIE ?',
            ['`movf MESURE,W` puis `movwf COPIE`', '`movwf MESURE` puis `movf COPIE,W`', '`movlw MESURE` puis `movwf COPIE`', '`movf MESURE,F` puis `movf COPIE,F`'],
            0,
            'On lit MESURE dans W, puis on écrit W dans COPIE. movlw MESURE chargerait l’adresse de MESURE, pas son contenu.',
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Masques',
          stepTitle: 'Forcer, effacer, inverser des bits',
          paragraphText:
            '• **ET** (`andlw`) avec 0 : force à 0 ; avec 1 : garde le bit.\n' +
            '• **OU** (`iorlw`) avec 1 : force à 1.\n' +
            '• **OU exclusif** (`xorlw`) avec 1 : inverse le bit.',
          visualSchema: FIG.masques,
          exercise: qcm(
            'lmd_srit_l2_micro_ch3_p1_q3',
            'W contient B’0001 0101’. Que contient W après `iorlw 0x80` ?',
            ['B’1001 0101’', 'B’0001 0101’', 'B’1000 0000’', 'B’0000 0000’'],
            0,
            '80h = B’1000 0000’ : le OU force le bit 7 à 1 et laisse les autres bits inchangés : 1001 0101 = 95h.',
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Rotations',
          stepTitle: 'rlf et rrf, à travers C',
          paragraphText:
            '• `rlf` : chaque bit monte d’un rang ; le bit 7 va dans C, C entre en bit 0.\n' +
            '• `rrf` : sens inverse.\n' +
            '• Avec C = 0 : `rlf` multiplie par 2, `rrf` divise par 2.',
          exercise: qcm(
            'lmd_srit_l2_micro_ch3_p1_q4',
            'La variable X contient 45h (B’0100 0101’) et C vaut 0. Que contient X après `rlf X,F` ?',
            ['8Ah (B’1000 1010’), C = 0', '22h, C = 1', '8Bh, C = 0', '45h, C = 1'],
            0,
            'Tous les bits montent d’un rang, C (0) entre en bit 0 et le bit 7 (0) passe dans C : 1000 1010 = 8Ah = 2 × 45h.',
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Contrôle',
          stepTitle: 'Bits, sauts et durées',
          paragraphText:
            '• `bcf`, `bsf` : bit à 0 ou à 1 ; `btfsc`, `btfss` : tester et sauter.\n' +
            '• `goto`, `call`, `return`, `retlw`, `retfie` : **2 cycles**.\n' +
            '• Les autres : **1 cycle** (2 si un test saute).',
          visualSchema: FIG.autres,
          exercise: qcm(
            'lmd_srit_l2_micro_ch3_p1_q5',
            'Combien de cycles durent `movlw 0x0F`, `movwf PORTB`, `bsf PORTB,7` puis `goto fin` ?',
            ['5 cycles', '4 cycles', '6 cycles', '8 cycles'],
            0,
            '1 + 1 + 1 pour les trois premières, 2 pour goto : 5 cycles.',
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'movlw ou movf',
          stepTitle: 'Une valeur ou le contenu d’une case',
          paragraphText:
            '• `movlw 0x20` : W reçoit la **valeur** 20h.\n' +
            '• `movf 0x20,W` : W reçoit le **contenu** de la case 20h.\n' +
            '• Oublier d (`movf CPT`) : l’assembleur choisit F par défaut et avertit.',
          exercise: vraiFaux(
            'lmd_srit_l2_micro_ch3_p1_q6',
            'Vrai ou faux : l’instruction `movwf PORTB,W` est correcte pour copier W dans le port B.',
            false,
            'Faux : movwf n’a pas de destination d, elle copie toujours W dans le registre f. On écrit simplement `movwf PORTB`.',
          ),
        },
        relierStep(
          7,
          'le jeu d’instructions',
          'Associe chaque instruction à son effet.',
          relier(
            'lmd_srit_l2_micro_ch3_p1_q7',
            'Relie chaque instruction à son effet.',
            [
              ['movlw k', 'charge une valeur dans W'],
              ['andlw k', 'force des bits à 0'],
              ['xorlw k', 'inverse des bits'],
              ['rrf f,d', 'décale vers la droite'],
            ],
            'Quelques instructions bien choisies suffisent à tout faire : c’est l’esprit RISC.',
          ),
        ),
      ],
    }),
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C3}_p2`,
      order: 2,
      title: 'Structure d’un programme et outils de développement',
      summary: 'Écrire l’en-tête d’un programme (processeur, fichier de définitions, mot de configuration, variables, constantes), placer le code avec ORG, et suivre la chaîne MPLAB jusqu’au composant.',
      conceptExplanation:
        "Un programme en assembleur PIC se présente en colonnes : les **étiquettes** en colonne 1, puis les instructions (décalées par une tabulation), puis les **commentaires** après un point-virgule. Il commence par des **directives**, ordres donnés à l’assembleur et non au PIC :\n" +
        "• `list p=16F84A` (ou `processor 16F84A`) : le composant visé ;\n" +
        "• `#include <p16F84A.inc>` : le fichier qui donne leur adresse aux noms STATUS, PORTB, TRISB, RP0… ;\n" +
        "• `__config` : le **mot de configuration**, écrit dans le composant lors de la programmation. Il fixe l’oscillateur, le chien de garde, la temporisation de mise sous tension (PWRTE) et la protection du code. Par exemple `__config H'3FF1'`, ou de façon lisible `__config _XT_OSC & _WDT_OFF & _PWRTE_ON & _CP_OFF` ;\n" +
        "• `CBLOCK 0x0C` … `ENDC` : déclare des variables à partir de l’adresse 0Ch ;\n" +
        "• `EQU` : donne un nom à une valeur (`LED EQU 7`) ;\n" +
        "• `ORG` : fixe l’adresse où le code suivant sera placé ; `END` marque la fin du fichier.\n\n" +
        "Le corps du programme suit toujours le même plan : en 0000h, `goto debut` ; en 0004h, la routine d’interruption (s’il y en a une) ; puis l’**initialisation** (ports, OPTION_REG, INTCON, variables) ; enfin la **boucle principale**, sans fin, et les sous-programmes.\n\n" +
        "Le logiciel **MPLAB** (gratuit, de Microchip) réunit un éditeur, l’assembleur **MPASM** et un **simulateur**. On crée un projet pour le 16F84A, on écrit le fichier **.asm**, on l’assemble (« Build ») : on obtient le fichier **.hex** (codes machine et adresses, lisible par le programmateur), un listing et la liste des erreurs. Le simulateur montre l’évolution des registres pas à pas et compte les cycles (chronomètre). On peut aussi simuler le montage complet sous Proteus. Le programmateur (PICkit) écrit enfin le .hex dans la Flash.",
      keyRule:
        'En-tête : `list p=16F84A`, `#include <p16F84A.inc>`, `__config` (oscillateur, chien de garde, PWRTE, protection), `CBLOCK 0x0C`…`ENDC`, `EQU`. Corps : `ORG 0x0000` → `goto debut` ; 0004h → interruption ; initialisation ; boucle principale ; `END`. MPLAB : .asm → MPASM → .hex → simulation → programmateur.',
      workedExample: {
        title: 'Lire le mot de configuration 3FF1h',
        statement: 'Que signifie `__config H\'3FF1\'` pour un PIC 16F84A ?',
        methodSteps: [
          '3FF1h = 11 1111 1111 0001 en binaire (14 bits).',
          'Bits 1 et 0 = 01 : oscillateur XT. Bit 2 (WDTE) = 0 : chien de garde arrêté. Bit 3 (PWRTE, actif à 0) = 0 : temporisation de mise sous tension active.',
          'Bits 13 à 4 tous à 1 : code non protégé (lisible par un programmateur).',
        ],
        conclusion: 'Quartz XT, chien de garde arrêté, temporisation de démarrage active, pas de protection : la configuration la plus courante en TP.',
        visualSchema: FIG.config,
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Directives',
          stepTitle: 'Des ordres pour l’assembleur',
          paragraphText:
            '• `list p=16F84A`, `#include <p16F84A.inc>` : composant et noms des registres.\n' +
            '• `CBLOCK 0x0C` … `ENDC` : variables ; `EQU` : constantes.\n' +
            '• `ORG` : adresse du code ; `END` : fin du fichier.',
          exercise: trou(
            'lmd_srit_l2_micro_ch3_p2_q1',
            'Pour que le code qui suit soit placé à l’adresse 0004h de la mémoire programme, on écrit la directive ___ 0x0004.',
            ['ORG', 'EQU', 'CBLOCK', 'END'],
            0,
            'ORG (origine) fixe l’adresse de placement des instructions suivantes ; EQU nomme une valeur, CBLOCK déclare des variables.',
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Configuration',
          stepTitle: 'Le mot de configuration',
          paragraphText:
            '• Bits 1-0 : oscillateur (00 LP, 01 XT, 10 HS, 11 RC).\n' +
            '• Bit 2 : chien de garde ; bit 3 : PWRTE (actif à 0).\n' +
            '• Bits 13-4 : protection du code (1 = non protégé).',
          visualSchema: FIG.config,
          exercise: qcm(
            'lmd_srit_l2_micro_ch3_p2_q2',
            'On veut : quartz de 20 MHz (mode HS), chien de garde en marche, temporisation de mise sous tension active, code non protégé. Quel mot de configuration écrire ?',
            ['3FF6h', '3FF1h', '3FFEh', '3FF2h'],
            0,
            'Bits 3 à 0 : PWRTE = 0 (active), WDTE = 1, FOSC = 10 (HS) → 0110 = 6 ; les bits de protection restent à 1 : 3FF6h.',
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Plan',
          stepTitle: 'Le plan de tout programme',
          paragraphText:
            '1. En 0000h : `goto debut`.\n' +
            '2. En 0004h : routine d’interruption (si besoin).\n' +
            '3. `debut` : initialiser ports, OPTION_REG, INTCON, variables.\n' +
            '4. Boucle principale sans fin, puis sous-programmes.',
          visualSchema: FIG.programme,
          exercise: qcm(
            'lmd_srit_l2_micro_ch3_p2_q3',
            'Pourquoi écrit-on `goto debut` à l’adresse 0000h au lieu de commencer directement l’initialisation ?',
            [
              'Pour laisser libre l’adresse 0004h, réservée à la routine d’interruption',
              'Parce que l’adresse 0000h ne peut contenir qu’un goto',
              'Pour gagner un cycle au démarrage',
              'Parce que l’assembleur refuse les instructions avant 0004h',
            ],
            0,
            'L’initialisation déborderait sur 0004h ; un saut par-dessus le vecteur d’interruption évite ce conflit.',
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'exemple',
          stepBadge: 'Exemple',
          stepTheme: 'Premier programme',
          stepTitle: 'La LED clignotante',
          paragraphText:
            '• Initialisation : banque 1, TRISB = 7Fh (RB7 en sortie), banque 0.\n' +
            '• Boucle : `bsf PORTB,7`, `call tempo`, `bcf PORTB,7`, `call tempo`, `goto boucle`.\n' +
            'La durée de tempo fixe la vitesse du clignotement.',
          exercise: qcm(
            'lmd_srit_l2_micro_ch3_p2_q4',
            'Dans ce programme, on remplace `bsf PORTB,7` et `bcf PORTB,7` par une seule instruction placée avant `call tempo`, la boucle devenant : inverser RB7, attendre, recommencer. Quelle instruction convient, W valant 80h ?',
            ['`xorwf PORTB,F`', '`andwf PORTB,F`', '`iorwf PORTB,F`', '`movwf PORTB`'],
            0,
            'Un OU exclusif avec 80h (B’1000 0000’) inverse le seul bit 7 : la LED change d’état à chaque passage.',
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'MPLAB',
          stepTitle: 'De l’éditeur au composant',
          paragraphText:
            '• **MPLAB** : éditeur, assembleur MPASM, simulateur (gratuit).\n' +
            '• « Build » : .asm → **.hex** + listing + erreurs.\n' +
            '• Simulateur : registres pas à pas, chronomètre des cycles.\n' +
            '• Programmateur : .hex → Flash du PIC.',
          visualSchema: FIG.chaine,
          exercise: qcm(
            'lmd_srit_l2_micro_ch3_p2_q5',
            'Quel type de fichier l’assembleur MPASM produit-il pour le programmateur ?',
            ['Un fichier .hex', 'Un fichier .asm', 'Un fichier .c', 'Un fichier .inc'],
            0,
            'Le .asm est la source écrite par le programmeur, le .inc le fichier de définitions ; l’assemblage produit le .hex que lit le programmateur.',
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Fin de programme',
          stepTitle: 'Le PIC ne s’arrête jamais',
          paragraphText:
            '• Après la dernière instruction, le PC continue dans la mémoire vide.\n' +
            '• La boucle principale doit donc **se refermer** (`goto boucle`).\n' +
            '• `END` est une directive : elle ne génère aucune instruction.',
          exercise: vraiFaux(
            'lmd_srit_l2_micro_ch3_p2_q6',
            'Vrai ou faux : la directive END arrête le PIC à la fin du programme.',
            false,
            'Faux : END indique seulement à l’assembleur la fin du fichier. Sans boucle refermée, le PIC exécuterait la suite de la mémoire ; c’est le goto de la boucle principale qui le retient.',
          ),
        },
        relierStep(
          7,
          'la structure d’un programme',
          'Associe chaque directive ou fichier à son rôle.',
          relier(
            'lmd_srit_l2_micro_ch3_p2_q7',
            'Relie chaque élément à son rôle.',
            [
              ['CBLOCK', 'déclarer des variables'],
              ['EQU', 'nommer une constante'],
              ['config', 'régler oscillateur et chien de garde'],
              ['Fichier .hex', 'chargé par le programmateur'],
            ],
            'L’en-tête prépare l’assembleur et le composant ; le corps contient les instructions.',
          ),
        ),
      ],
    }),
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C3}_p3`,
      order: 3,
      title: 'Tests, comparaisons, boucles et sous-programmes',
      summary: 'Programmer une décision avec btfsc et btfss, comparer deux nombres avec subwf et les bits C et Z, répéter avec decfsz, découper en sous-programmes et lire une table avec retlw.',
      conceptExplanation:
        "L’assembleur PIC n’a ni « si » ni « tant que » : on construit les structures avec des **tests qui sautent** l’instruction suivante.\n\n" +
        "**Tester un bit** : `btfss f,b` saute l’instruction suivante si le bit vaut **1** (Set) ; `btfsc f,b` la saute s’il vaut **0** (Clear). L’instruction placée juste après est souvent un `goto` : il n’est exécuté que si le test ne saute pas. Exemple, bouton avec pull-up sur RB0 : `btfsc PORTB,0` puis `goto relache` → on ne continue vers la suite que si RB0 = 0 (bouton appuyé).\n\n" +
        "**Comparer deux nombres A et B** : `movf B,W` puis `subwf A,W` calcule A − B dans W, sans modifier A ni B. Ensuite : Z = 1 si A = B ; C = 1 si A ≥ B (pas d’emprunt) ; C = 0 si A < B. Pour comparer à une constante k : `movlw k` puis `subwf A,W`.\n\n" +
        "**Boucle à nombre de tours fixé** : on charge un compteur, et `decfsz CPT,F` le décrémente puis saute l’instruction suivante quand il atteint 0 ; le `goto` qui suit renvoie au début de la boucle tant que le compteur n’est pas nul. `incfsz` fonctionne de même en comptant vers le haut (saut quand on repasse à 0).\n\n" +
        "**Sous-programmes** : `call nom` exécute le bloc et `return` revient juste après le call. Cela évite de répéter le même code (une temporisation, l’affichage d’un chiffre). La pile limite l’imbrication à 8 niveaux.\n\n" +
        "**Tables** : `retlw k` revient d’un sous-programme avec k dans W. Une table se construit avec `addwf PCL,F` suivi d’une série de `retlw` : W contient le numéro de la ligne voulue, le PC avance d’autant, et le retlw atteint renvoie la valeur. C’est la méthode habituelle pour convertir un chiffre en code d’afficheur 7 segments. La table ne doit pas franchir une frontière de 256 mots (sinon il faut régler PCLATH).",
      keyRule:
        '`btfss` saute si le bit vaut 1, `btfsc` s’il vaut 0. Comparaison : `movf B,W`, `subwf A,W` → Z = 1 si A = B, C = 1 si A ≥ B, C = 0 si A < B. Boucle : `decfsz CPT,F` + `goto`. `call` / `return` pour les sous-programmes ; table : `addwf PCL,F` puis des `retlw`.',
      workedExample: {
        title: 'Allumer une alarme au-delà d’un seuil',
        statement: 'La variable TEMP contient une température (en °C). Si TEMP ≥ 35, allumer la LED d’alarme sur RB7 ; sinon l’éteindre.',
        methodSteps: [
          '`movlw D\'35\'` puis `subwf TEMP,W` : W = TEMP − 35, C = 1 si TEMP ≥ 35.',
          '`btfss STATUS,C` puis `goto normal` : si C = 0 (TEMP < 35), on va éteindre.',
          'Sinon : `bsf PORTB,7` puis `goto suite` ; à l’étiquette normal : `bcf PORTB,7`.',
        ],
        conclusion: 'La comparaison par soustraction et le test de C remplacent un « si TEMP ≥ 35 ».',
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Tester un bit',
          stepTitle: 'btfss et btfsc',
          paragraphText:
            '• `btfss f,b` : saute la suivante si le bit vaut **1**.\n' +
            '• `btfsc f,b` : saute la suivante si le bit vaut **0**.\n' +
            '• L’instruction suivante est souvent un `goto`.',
          visualSchema: FIG.si,
          exercise: qcm(
            'lmd_srit_l2_micro_ch3_p3_q1',
            'Le programme contient `btfss PORTA,2` puis `goto attente`, puis `bsf PORTB,0`. RA2 vaut 1. Quelle instruction est exécutée après le test ?',
            ['`bsf PORTB,0`', '`goto attente`', 'les deux, dans l’ordre', 'aucune'],
            0,
            'btfss saute l’instruction suivante quand le bit vaut 1 : le goto est sauté et le PIC exécute bsf PORTB,0.',
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Comparer',
          stepTitle: 'Comparer A et B par soustraction',
          paragraphText:
            '1. `movf B,W` puis `subwf A,W` : W = A − B.\n' +
            '2. **Z = 1** : A = B.\n' +
            '3. **C = 1** : A ≥ B ; **C = 0** : A < B.',
          visualSchema: FIG.comparer,
          exercise: qcm(
            'lmd_srit_l2_micro_ch3_p3_q2',
            'A contient 12 et B contient 20. Après `movf B,W` puis `subwf A,W`, que valent C et Z ?',
            ['C = 0 et Z = 0', 'C = 1 et Z = 0', 'C = 1 et Z = 1', 'C = 0 et Z = 1'],
            0,
            'A − B = 12 − 20 < 0 : il y a emprunt (C = 0) et le résultat n’est pas nul (Z = 0). Le test btfss STATUS,C détecte donc A < B.',
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Boucle',
          stepTitle: 'Répéter N fois avec decfsz',
          paragraphText:
            '1. `movlw N` puis `movwf CPT`.\n' +
            '2. Corps de la boucle.\n' +
            '3. `decfsz CPT,F` puis `goto boucle` : on recommence tant que CPT n’est pas nul.',
          exercise: qcm(
            'lmd_srit_l2_micro_ch3_p3_q3',
            'Le compteur est chargé à 6. Le corps de la boucle met une LED à 1 puis à 0, suivi de `decfsz CPT,F` et `goto boucle`. Combien de fois la LED s’allume-t-elle ?',
            ['6 fois', '5 fois', '7 fois', '255 fois'],
            0,
            'Le corps est exécuté avec CPT = 6, 5, 4, 3, 2, 1 ; quand decfsz fait passer CPT à 0, elle saute le goto : 6 passages.',
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Sous-programmes',
          stepTitle: 'call et return',
          paragraphText:
            '• `call nom` : empile l’adresse de retour et saute.\n' +
            '• `return` : revient juste après le call.\n' +
            '• Un même bloc (temporisation, affichage) sert plusieurs fois.',
          exercise: trou(
            'lmd_srit_l2_micro_ch3_p3_q4',
            'Un sous-programme qui doit revenir avec la valeur 3Fh dans W se termine par l’instruction ___.',
            ['retlw 0x3F', 'return 0x3F', 'goto 0x3F', 'movlw 0x3F'],
            0,
            'retlw k revient du sous-programme en plaçant k dans W, en une instruction de 2 cycles.',
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'exemple',
          stepBadge: 'Exemple',
          stepTheme: 'Table',
          stepTitle: 'Une table avec addwf PCL et retlw',
          paragraphText:
            '• W = numéro de la ligne voulue ; `call table`.\n' +
            '• `addwf PCL,F` fait avancer le PC de W lignes.\n' +
            '• Le `retlw` atteint renvoie sa valeur dans W.',
          visualSchema: FIG.table7,
          exercise: qcm(
            'lmd_srit_l2_micro_ch3_p3_q5',
            'La table contient, après `addwf PCL,F`, les lignes `retlw 0x3F`, `retlw 0x06`, `retlw 0x5B`, `retlw 0x4F`, `retlw 0x66`. On appelle la table avec W = 4. Que contient W au retour ?',
            ['66h', '4Fh', '3Fh', '04h'],
            0,
            'Avec W = 4, le PC saute les 4 premiers retlw (indices 0 à 3) et atteint le cinquième : retlw 0x66.',
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Sens du test',
          stepTitle: 'Le test saute quand la condition est vraie',
          paragraphText:
            '• `btfss` = « bit test, skip if **set** » : saute si 1.\n' +
            '• L’instruction sautée est celle qui **suit**.\n' +
            '• Erreur courante : inverser btfss et btfsc, ce qui inverse la décision.',
          exercise: vraiFaux(
            'lmd_srit_l2_micro_ch3_p3_q6',
            'Vrai ou faux : après `decfsz CPT,F`, si CPT vaut maintenant 0, l’instruction qui suit est exécutée.',
            false,
            'Faux : decfsz (decrement, skip if zero) saute l’instruction suivante quand le résultat vaut 0 ; c’est ainsi que l’on sort de la boucle.',
          ),
        },
        relierStep(
          7,
          'les structures de contrôle',
          'Associe chaque instruction à son usage.',
          relier(
            'lmd_srit_l2_micro_ch3_p3_q7',
            'Relie chaque instruction à son usage.',
            [
              ['btfsc', 'saute si le bit vaut 0'],
              ['decfsz', 'compter les tours'],
              ['call', 'appeler un sous-programme'],
              ['retlw', 'renvoyer une valeur de table'],
            ],
            'Avec ces quatre instructions et goto, on écrit toutes les décisions et toutes les boucles.',
          ),
        ),
      ],
    }),
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C3}_p4`,
      order: 4,
      title: 'Calculer une temporisation',
      summary: 'Compter les cycles d’une boucle simple et d’une double boucle, en déduire une durée à partir de la fréquence du quartz, et choisir les valeurs de chargement pour une durée voulue.',
      conceptExplanation:
        "Une **temporisation logicielle** fait tourner le PIC dans une boucle pendant un temps voulu. Sa durée = **nombre de cycles × $T_{cy}$**, avec $T_{cy} = 4 / F_{osc}$ (1 µs à 4 MHz, 0,2 µs à 20 MHz).\n\n" +
        "**Boucle simple** (sous-programme tempo) : `movlw N`, `movwf CPT`, puis `boucle decfsz CPT,F`, `goto boucle`, `return`.\n" +
        "• `decfsz` est exécutée N fois : N − 1 fois sans saut (1 cycle), la dernière fois avec saut (2 cycles) → N + 1 cycles ;\n" +
        "• `goto` est exécutée N − 1 fois (2 cycles) → 2N − 2 cycles ;\n" +
        "• avec movlw, movwf (2) et return (2), le total vaut **3N + 3** cycles ; le `call` qui appelle le sous-programme ajoute 2 cycles.\n" +
        "Exemple : N = 10 → 33 cycles, soit 33 µs à 4 MHz. Avec 8 bits, N vaut au plus 255 : la boucle simple dépasse à peine 0,77 ms à 4 MHz.\n\n" +
        "**Double boucle** : une boucle extérieure de A tours contient la boucle intérieure de B tours. Total du sous-programme : **3AB + 4A + 3** cycles. Exemple : A = 100, B = 255 → 76 500 + 400 + 3 = 76 903 cycles, soit environ 76,9 ms à 4 MHz (le comptage qui oublie le return trouve 76 901).\n\n" +
        "**Choisir les valeurs** : pour une durée voulue, on calcule le nombre de cycles nécessaires, on choisit B (souvent grand) puis on en déduit A, et on ajuste avec quelques `nop` (1 cycle chacun). Le chronomètre du simulateur MPLAB vérifie le résultat.\n\n" +
        "Attention : un compteur chargé à **0** fait **256 tours** (decfsz donne d’abord 255). Pendant une temporisation logicielle, le PIC ne fait rien d’autre ; pour des durées longues ou pendant d’autres tâches, on préfère le Timer0.",
      keyRule:
        'Durée = cycles × $T_{cy}$, $T_{cy} = 4/F_{osc}$. Boucle simple (N tours) : 3N + 3 cycles (+ 2 pour le call). Double boucle (A × B) : 3AB + 4A + 3. Un compteur chargé à 0 fait 256 tours. Ajuster avec des nop ; vérifier au chronomètre du simulateur.',
      workedExample: {
        title: 'Durée de la double boucle classique',
        statement: 'Le sous-programme tempo charge V1 = 100 et V2 = 255 (double boucle). Le quartz est de 4 MHz. Quelle est sa durée ?',
        methodSteps: [
          'Formule : 3AB + 4A + 3 avec A = 100, B = 255.',
          '3 × 100 × 255 = 76 500 ; 4 × 100 = 400 ; total = 76 500 + 400 + 3 = 76 903 cycles.',
          '$T_{cy}$ = 1 µs à 4 MHz : durée = 76 903 µs ≈ 76,9 ms (76 905 µs avec le call).',
        ],
        conclusion: 'Environ 77 ms : appelée 13 fois, elle donne à peu près une seconde.',
        visualSchema: FIG.double,
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Durée',
          stepTitle: 'Des cycles aux secondes',
          paragraphText:
            '• Durée = nombre de cycles × $T_{cy}$.\n' +
            '• $T_{cy} = 4 / F_{osc}$ : 1 µs à 4 MHz, 0,2 µs à 20 MHz.\n' +
            '• Chaque instruction compte 1 ou 2 cycles.',
          exercise: qcm(
            'lmd_srit_l2_micro_ch3_p4_q1',
            'Un sous-programme dure 2 500 cycles. Combien de temps dure-t-il avec un quartz de 20 MHz ?',
            ['500 µs', '2 500 µs', '125 µs', '50 µs'],
            0,
            '$T_{cy}$ = 4 / 20 MHz = 0,2 µs ; 2 500 × 0,2 µs = 500 µs.',
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Boucle simple',
          stepTitle: 'Compter les cycles d’une boucle',
          paragraphText:
            '1. decfsz : N fois, dont la dernière à 2 cycles → N + 1.\n' +
            '2. goto : N − 1 fois à 2 cycles → 2N − 2.\n' +
            '3. Ajouter movlw, movwf et return : **3N + 3** cycles.',
          visualSchema: FIG.boucle,
          formula: { name: 'Boucle simple de N tours', formula: '3N + 3 \\ \\text{cycles (+ 2 pour le call)}' },
          exercise: qcm(
            'lmd_srit_l2_micro_ch3_p4_q2',
            'Le sous-programme commence par `nop`, puis `movlw D\'10\'`, `movwf VAR`, `loop decfsz VAR,F`, `goto loop`, `return`. Le quartz est de 20 MHz. Quelle est sa durée, sans compter le call ?',
            ['6,8 µs', '6,6 µs', '7,2 µs', '34 µs'],
            0,
            'Boucle : 3 × 10 + 3 = 33 cycles, plus le nop : 34 cycles ; × 0,2 µs = 6,8 µs (7,2 µs en comptant les 2 cycles du call).',
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Double boucle',
          stepTitle: 'Une boucle dans une boucle',
          paragraphText:
            '• Boucle extérieure A tours, intérieure B tours.\n' +
            '• Total : **3AB + 4A + 3** cycles.\n' +
            'Exemple : A = 100, B = 255 → 76 903 cycles.',
          visualSchema: FIG.double,
          formula: { name: 'Double boucle', formula: '3AB + 4A + 3 \\ \\text{cycles}' },
          exercise: qcm(
            'lmd_srit_l2_micro_ch3_p4_q3',
            'Une double boucle a A = 10 tours extérieurs et B = 100 tours intérieurs. Combien de cycles dure le sous-programme ?',
            ['3 043 cycles', '3 000 cycles', '1 043 cycles', '3 403 cycles'],
            0,
            '3 × 10 × 100 + 4 × 10 + 3 = 3 000 + 40 + 3 = 3 043 cycles, soit environ 3 ms à 4 MHz.',
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Dimensionner',
          stepTitle: 'Trouver N pour une durée voulue',
          paragraphText:
            '1. Cycles voulus = durée / $T_{cy}$.\n' +
            '2. Boucle simple : N = (cycles − 3) / 3, arrondi.\n' +
            '3. Compléter avec des `nop` pour ajuster au cycle près.',
          exercise: qcm(
            'lmd_srit_l2_micro_ch3_p4_q4',
            'Avec un quartz de 4 MHz, on veut une boucle simple d’environ 150 µs (sans compter le call). Quelle valeur de N choisir ?',
            ['N = 49', 'N = 50', 'N = 150', 'N = 37'],
            0,
            '150 µs = 150 cycles ; 3N + 3 = 150 donne N = 49, et 3 × 49 + 3 = 150 cycles tout juste.',
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'exemple',
          stepBadge: 'Exemple',
          stepTheme: 'Clignotement',
          stepTitle: 'Une seconde avec une temporisation répétée',
          paragraphText:
            '• La double boucle (100, 255) dure environ 77 ms à 4 MHz.\n' +
            '• L’appeler plusieurs fois allonge la durée.\n' +
            '• Pour une seconde précise, le Timer0 est plus adapté.',
          exercise: qcm(
            'lmd_srit_l2_micro_ch3_p4_q5',
            'Une temporisation dure 20 ms. Combien de fois faut-il l’appeler pour attendre 0,5 s ?',
            ['25 fois', '50 fois', '10 fois', '250 fois'],
            0,
            '0,5 s = 500 ms ; 500 / 20 = 25 appels (on peut les compter avec une troisième variable).',
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Compteur à 0',
          stepTitle: 'Charger 0 donne 256 tours',
          paragraphText:
            '• decfsz sur 0 donne **255** (pas de saut), puis continue jusqu’à 0.\n' +
            '• Un compteur chargé à 0 fait donc **256 tours**.\n' +
            'C’est la boucle la plus longue possible sur 8 bits.',
          exercise: vraiFaux(
            'lmd_srit_l2_micro_ch3_p4_q6',
            'Vrai ou faux : dans une boucle simple, charger le compteur avec 0 donne une temporisation quasi nulle.',
            false,
            'Faux : le premier decfsz donne 255, sans saut ; la boucle fait 256 tours, soit 3 × 256 + 3 = 771 cycles : c’est la plus longue.',
          ),
        },
        relierStep(
          7,
          'les temporisations',
          'Associe chaque élément à sa valeur.',
          relier(
            'lmd_srit_l2_micro_ch3_p4_q7',
            'Relie chaque élément à sa valeur.',
            [
              ['Tcy à 4 MHz', '1 µs'],
              ['Boucle simple de N tours', '3N + 3 cycles'],
              ['Double boucle A × B', '3AB + 4A + 3 cycles'],
              ['Compteur chargé à 0', '256 tours'],
            ],
            'Compter les cycles une fois pour toutes donne des formules réutilisables dans tous les programmes.',
          ),
        ),
      ],
    }),
  ],
};
