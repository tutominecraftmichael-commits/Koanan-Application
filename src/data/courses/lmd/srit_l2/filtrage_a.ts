import type { CurriculumChapter } from '../../../../lib/curriculum/types';
import { makePoint, qcm, relier, relierStep, trou, vraiFaux } from '../entd_l2/_helpers';
import { bode, chaines, circuit, courbe, familles, relation, TRANSFERT } from './_figures';

const r = String.raw;
const C1 = 'lmd_srit_l2_filtrage_ch1';
const C2 = 'lmd_srit_l2_filtrage_ch2';
const SOURCE = 'SRIT L2 — Électronique analogique et filtrage';

// Schémas dessinés par le code : ils montrent le contenu de la carte, jamais les données de la question.
const FIG = {
  // ---- Chapitre 1 ----
  quadripole: circuit('Un quadripôle et ses quatre grandeurs', 'Les deux courants sont comptés entrants dans le quadripôle.', {
    hauteur: 175,
    elems: [
      { k: 'fil', pts: [[60, 55], [160, 55]] },
      { k: 'fil', pts: [[60, 125], [160, 125]] },
      { k: 'fil', pts: [[280, 55], [380, 55]] },
      { k: 'fil', pts: [[280, 125], [380, 125]] },
      { k: 'boite', x: 220, y: 90, w: 120, h: 100, label: 'Quadripôle', sub: 'linéaire' },
      { k: 'borne', x: 60, y: 55 },
      { k: 'borne', x: 60, y: 125 },
      { k: 'borne', x: 380, y: 55 },
      { k: 'borne', x: 380, y: 125 },
      { k: 'courant', x: 115, y: 55, dir: 'd', label: 'i₁' },
      { k: 'courant', x: 325, y: 55, dir: 'g', label: 'i₂' },
      { k: 'tension', x: 85, y1: 118, y2: 62, label: 'v₁', droite: true },
      { k: 'tension', x: 355, y1: 118, y2: 62, label: 'v₂' },
      { k: 'texte', x: 90, y: 158, s: 'entrée', color: 'slate' },
      { k: 'texte', x: 350, y: 158, s: 'sortie', color: 'slate' },
    ],
  }),
  reseauT: circuit('Le quadripôle en T', 'Ra = 1 kΩ, Rb = 2 kΩ, Rc = 4 kΩ : z11 = 5 kΩ, z22 = 6 kΩ, z12 = z21 = 4 kΩ.', {
    largeur: 360,
    hauteur: 160,
    elems: [
      { k: 'R', a: [40, 45], b: [180, 45], label: 'Ra' },
      { k: 'R', a: [180, 45], b: [320, 45], label: 'Rb' },
      { k: 'R', a: [180, 45], b: [180, 125], label: 'Rc' },
      { k: 'fil', pts: [[40, 125], [320, 125]] },
      { k: 'noeud', x: 180, y: 45 },
      { k: 'noeud', x: 180, y: 125 },
      { k: 'borne', x: 40, y: 45 },
      { k: 'borne', x: 40, y: 125 },
      { k: 'borne', x: 320, y: 45 },
      { k: 'borne', x: 320, y: 125 },
      { k: 'tension', x: 62, y1: 118, y2: 54, label: 'v₁', droite: true },
      { k: 'tension', x: 298, y1: 118, y2: 54, label: 'v₂' },
      { k: 'texte', x: 180, y: 150, s: 'z11 = Ra + Rc ; z22 = Rb + Rc ; z12 = z21 = Rc', color: 'violet', size: 10.5 },
    ],
  }),
  reseauPi: circuit('Le quadripôle en Π', 'Une admittance série Yc et deux admittances en dérivation Ya et Yb.', {
    largeur: 360,
    hauteur: 165,
    elems: [
      { k: 'fil', pts: [[40, 45], [100, 45]] },
      { k: 'R', a: [100, 45], b: [260, 45], label: 'Yc' },
      { k: 'fil', pts: [[260, 45], [320, 45]] },
      { k: 'R', a: [100, 45], b: [100, 125], label: 'Ya' },
      { k: 'R', a: [260, 45], b: [260, 125], label: 'Yb', cote: -1 },
      { k: 'fil', pts: [[40, 125], [320, 125]] },
      { k: 'noeud', x: 100, y: 45 },
      { k: 'noeud', x: 260, y: 45 },
      { k: 'noeud', x: 100, y: 125 },
      { k: 'noeud', x: 260, y: 125 },
      { k: 'borne', x: 40, y: 45 },
      { k: 'borne', x: 40, y: 125 },
      { k: 'borne', x: 320, y: 45 },
      { k: 'borne', x: 320, y: 125 },
      { k: 'texte', x: 180, y: 155, s: 'y11 = Ya + Yc ; y22 = Yb + Yc ; y12 = y21 = − Yc', color: 'violet', size: 10.5 },
    ],
  }),
  hybride: chaines(
    'Les quatre paramètres hybrides',
    'Les fabricants de transistors donnent ces paramètres ; h21 est le gain en courant β.',
    ['Paramètre', 'Mesure', 'Unité'],
    [
      ['h11', 'v1 / i1, sortie\nen court-circuit', 'ohm (Ω)'],
      ['h12', 'v1 / v2, entrée\nouverte', 'sans unité'],
      ['h21', 'i2 / i1, sortie\nen court-circuit', 'sans unité'],
      ['h22', 'i2 / v2, entrée\nouverte', 'siemens (S)'],
    ],
    ['violet', 'blue', 'green'],
  ),
  cellule: circuit('La cellule R série puis C en dérivation', 'Sa matrice de transfert est le produit de celle de R (série) par celle de C (dérivation).', {
    largeur: 340,
    hauteur: 165,
    elems: [
      { k: 'R', a: [40, 45], b: [200, 45], label: 'R' },
      { k: 'C', a: [200, 45], b: [200, 125], label: 'C' },
      { k: 'fil', pts: [[200, 45], [300, 45]] },
      { k: 'fil', pts: [[40, 125], [300, 125]] },
      { k: 'noeud', x: 200, y: 45 },
      { k: 'noeud', x: 200, y: 125 },
      { k: 'borne', x: 40, y: 45 },
      { k: 'borne', x: 40, y: 125 },
      { k: 'borne', x: 300, y: 45 },
      { k: 'borne', x: 300, y: 125 },
      { k: 'tension', x: 62, y1: 118, y2: 54, label: 'v₁', droite: true },
      { k: 'tension', x: 278, y1: 118, y2: 54, label: 'v₂' },
      { k: 'texte', x: 120, y: 152, s: '(1  R ; 0  1)', color: 'violet', size: 10.5 },
      { k: 'texte', x: 250, y: 152, s: '(1  0 ; jCω  1)', color: 'violet', size: 10.5 },
    ],
  }),
  associations: chaines(
    'Associer deux quadripôles',
    'Chaque association a sa matrice qui s’additionne ou se multiplie.',
    ['Association', 'Ce qui est commun', 'Matrice résultante'],
    [
      ['Série-série', 'les courants', 'Z = Z1 + Z2'],
      ['Parallèle-parallèle', 'les tensions', 'Y = Y1 + Y2'],
      ['Cascade', 'sortie de 1 =\nentrée de 2', 'T = T1 × T2\n(dans cet ordre)'],
    ],
    ['blue', 'slate', 'green'],
  ),
  utilisation: circuit('Le quadripôle entre un générateur et une charge', 'Ze est vue par le générateur, Zs est vue par la charge.', {
    hauteur: 190,
    elems: [
      { k: 'source', x: 45, y: 100, label: 'Eg' },
      { k: 'fil', pts: [[45, 86], [45, 50]] },
      { k: 'R', a: [45, 50], b: [140, 50], label: 'Rg' },
      { k: 'fil', pts: [[140, 50], [180, 50]] },
      { k: 'fil', pts: [[45, 114], [45, 150], [180, 150]] },
      { k: 'boite', x: 230, y: 100, w: 100, h: 116, label: 'Quadripôle', sub: 'Ze   |   Zs' },
      { k: 'fil', pts: [[280, 50], [380, 50]] },
      { k: 'fil', pts: [[280, 150], [380, 150]] },
      { k: 'R', a: [380, 50], b: [380, 150], label: 'RL' },
      { k: 'tension', x: 162, y1: 142, y2: 58, label: 'v₁' },
      { k: 'tension', x: 300, y1: 142, y2: 58, label: 'v₂', droite: true },
      { k: 'texte', x: 220, y: 180, s: 'générateur (Eg, Rg) → quadripôle → charge RL', color: 'slate', size: 10.5 },
    ],
  }),
  modele: circuit('Modèle d’un quadripôle actif', 'Entrée : Ze. Sortie : une source Av0·v1 (gain à vide) en série avec Zs.', {
    hauteur: 180,
    elems: [
      { k: 'fil', pts: [[40, 45], [110, 45]] },
      { k: 'R', a: [110, 45], b: [110, 135], label: 'Ze' },
      { k: 'fil', pts: [[40, 135], [110, 135]] },
      { k: 'borne', x: 40, y: 45 },
      { k: 'borne', x: 40, y: 135 },
      { k: 'tension', x: 64, y1: 128, y2: 52, label: 'v₁', droite: true },
      { k: 'source', x: 250, y: 90, label: 'Av0·v1' },
      { k: 'fil', pts: [[250, 76], [250, 45]] },
      { k: 'R', a: [250, 45], b: [350, 45], label: 'Zs' },
      { k: 'fil', pts: [[350, 45], [400, 45]] },
      { k: 'fil', pts: [[250, 104], [250, 135], [400, 135]] },
      { k: 'borne', x: 400, y: 45 },
      { k: 'borne', x: 400, y: 135 },
      { k: 'tension', x: 380, y1: 128, y2: 52, label: 'v₂' },
      { k: 'texte', x: 220, y: 168, s: 'à vide : v2 = Av0·v1 ; chargé par RL : v2 = Av0·v1·RL / (Zs + RL)', color: 'slate', size: 10 },
    ],
  }),
  charge: relation(
    'L’atténuation due à l’impédance d’entrée',
    'v1 = Eg × Ze / (Rg + Ze) : plus Ze est grande devant Rg, moins on perd.',
    ['Ze / Rg', 'v1 / Eg', 'Perte'],
    [
      ['1', '0,5', '− 6,02 dB'],
      ['10', '0,909', '− 0,83 dB'],
      ['100', '0,990', '− 0,086 dB'],
    ],
  ),

  // ---- Chapitre 2 ----
  familles: familles(
    'Les quatre familles de filtres',
    'Un filtre laisse passer une partie du spectre (gain proche de 1) et atténue le reste (gain proche de 0).',
  ),
  applications: chaines(
    'Un filtre pour chaque besoin',
    'La famille se choisit d’après la bande de fréquences à garder.',
    ['Famille', 'Garde', 'Exemple en télécoms'],
    [
      ['Passe-bas', 'f < fc', 'anti-repliement avant\nun convertisseur'],
      ['Passe-haut', 'f > fc', 'supprimer le continu\n(condensateur de liaison)'],
      ['Passe-bande', 'fc1 < f < fc2', 'voix au téléphone :\n300 à 3 400 Hz'],
      ['Coupe-bande', 'tout sauf une bande', 'rejeter le ronflement\ndu secteur à 50 Hz'],
    ],
    ['blue', 'slate', 'green'],
  ),
  sinus: courbe(
    'Deux sinusoïdes de même fréquence',
    'La sortie (orange) est plus petite et en retard sur l’entrée (bleu) : gain inférieur à 1, déphasage négatif.',
    {
      xMin: 0, xMax: 12.6, yMin: -1.3, yMax: 1.3, xStep: 1.57, yStep: 0.5, xLabel: 'ωt', yLabel: 'v',
      curves: [
        { label: 'entrée', color: 'blue', pieces: [{ expr: 'sin(x)', from: 0, to: 12.6 }] },
        { label: 'sortie', color: 'orange', pieces: [{ expr: '0.7*sin(x-0.785)', from: 0, to: 12.6 }] },
      ],
    },
  ),
  impedances: relation(
    'Module de l’impédance d’un condensateur de 100 nF',
    '|ZC| = 1 / (2πfC) : un condensateur bloque les basses fréquences et laisse passer les hautes.',
    ['Fréquence', '|ZC|', 'Comportement'],
    [
      ['50 Hz', '31,8 kΩ', 'presque un circuit ouvert'],
      ['1 kHz', '1,59 kΩ', 'intermédiaire'],
      ['100 kHz', '15,9 Ω', 'presque un fil'],
    ],
  ),
  rc: circuit('Le filtre RC : un diviseur de tension', 'La sortie est prise aux bornes du condensateur.', {
    largeur: 340,
    hauteur: 165,
    elems: [
      { k: 'R', a: [40, 45], b: [190, 45], label: 'R' },
      { k: 'C', a: [190, 45], b: [190, 125], label: 'C' },
      { k: 'fil', pts: [[190, 45], [300, 45]] },
      { k: 'fil', pts: [[40, 125], [300, 125]] },
      { k: 'noeud', x: 190, y: 45 },
      { k: 'noeud', x: 190, y: 125 },
      { k: 'borne', x: 40, y: 45 },
      { k: 'borne', x: 40, y: 125 },
      { k: 'borne', x: 300, y: 45 },
      { k: 'borne', x: 300, y: 125 },
      { k: 'tension', x: 62, y1: 118, y2: 54, label: 'Ve', droite: true },
      { k: 'tension', x: 278, y1: 118, y2: 54, label: 'Vs' },
      { k: 'texte', x: 170, y: 155, s: 'H = ZC / (R + ZC) = 1 / (1 + jRCω)', color: 'violet', size: 10.5 },
    ],
  }),
  tableRc: relation(
    'Le filtre RC avec R = 1,6 kΩ et C = 100 nF',
    'fc = 1 / (2π × 1 600 × 100 × 10⁻⁹) ≈ 995 Hz.',
    ['f', 'G', 'φ'],
    [
      ['100 Hz', '0,995', '− 5,7°'],
      ['995 Hz (fc)', '0,707', '− 45°'],
      ['10 kHz', '0,099', '− 84,3°'],
    ],
  ),
  decibels: relation(
    'Les valeurs de décibels à connaître',
    'GdB = 20 log G : un produit de gains devient une somme de décibels.',
    ['Gain G', 'GdB'],
    [
      ['× 10', '+ 20 dB'],
      ['× 2', '+ 6 dB'],
      ['× 1 (inchangé)', '0 dB'],
      ['÷ √2 (× 0,707)', '− 3 dB'],
      ['÷ 10', '− 20 dB'],
    ],
  ),
  bodeRc: bode(
    'Diagramme de Bode du filtre RC passe-bas',
    'Gain : 0 dB puis − 20 dB par décade ; − 3 dB à fc. Phase : de 0° à − 90°, − 45° à fc. Pointillés orange : asymptotes.',
    {
      H: TRANSFERT.pb1,
      gain: { min: -40, max: 5, pas: 10 },
      phase: { min: -90, max: 0, pas: 45 },
      asymGain: [[[-2, 0], [0, 0], [2, -40]]],
      asymPhase: [[[-2, 0], [-1, 0], [1, -90], [2, -90]]],
      reperes: [{ lx: 0, label: 'fc' }],
      points: [{ lx: 0, v: -3, label: '− 3 dB', dx: -46, dy: 16 }],
      f0: 'fc',
    },
  ),
};

export const FILTRAGE_CH1: CurriculumChapter = {
  id: C1,
  subjectId: 'lmd_filtrage_analogique',
  gradeLevel: 'lmd_srit_l2',
  order: 1,
  title: 'Chapitre 1 — Rappels sur les quadripôles',
  summary:
    'Décrire un quadripôle par ses matrices impédance, admittance, hybride et de transfert, associer des quadripôles, puis calculer impédances d’entrée et de sortie, gains et effet de charge.',
  contentVersion: 2,
  source: `${SOURCE}, chapitre 0 (rappels sur les quadripôles)`,
  points: [
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C1}_p1`,
      order: 1,
      title: 'Matrices impédance, admittance et hybride',
      summary: 'Écrire les équations d’un quadripôle linéaire avec les paramètres z, y et h, et utiliser la réciprocité des quadripôles passifs.',
      conceptExplanation: r`Un **quadripôle** est un circuit vu par deux paires de bornes : l’entrée $(v_1, i_1)$ et la sortie $(v_2, i_2)$, les deux courants étant comptés **entrants**. Un filtre, un amplificateur, une ligne ou un câble se décrivent ainsi.

S’il est linéaire, deux équations relient ses quatre grandeurs. Selon les deux grandeurs choisies comme « causes », on obtient la matrice **impédance** $[Z]$ (causes $i_1, i_2$), la matrice **admittance** $[Y]$ (causes $v_1, v_2$) ou la matrice **hybride** $[H]$ (causes $i_1, v_2$), celle des transistors.

Chaque paramètre se mesure en annulant une grandeur : un courant nul veut dire **circuit ouvert**, une tension nulle veut dire **court-circuit**. Les paramètres $z$ sont en ohms, les paramètres $y$ en siemens (ce sont des admittances, pas des impédances), $h_{11}$ en ohms, $h_{22}$ en siemens, $h_{12}$ et $h_{21}$ sans unité.

Un quadripôle **passif** (résistances, condensateurs, bobines) est **réciproque** : $z_{12} = z_{21}$, $y_{12} = y_{21}$ et $h_{12} = -h_{21}$. Quand $[Z]$ est inversible, $[Y] = [Z]^{-1}$.`,
      keyRule: r`Pour mesurer un paramètre, on annule une grandeur : $i = 0$ veut dire circuit ouvert, $v = 0$ court-circuit. Passif veut dire réciproque : $z_{12} = z_{21}$, $y_{12} = y_{21}$, $h_{12} = -h_{21}$.`,
      workedExample: {
        title: 'Matrice impédance d’un atténuateur en T',
        statement: r`Un atténuateur en T comporte une résistance série d’entrée $R_a = 150\,\Omega$, une résistance série de sortie $R_b = 150\,\Omega$ et une résistance transversale $R_c = 330\,\Omega$. Calculer sa matrice $[Z]$ et dire s’il est symétrique.`,
        methodSteps: [
          r`Sortie ouverte ($i_2 = 0$) : $i_1$ traverse $R_a$ puis $R_c$, donc $z_{11} = R_a + R_c = 480\,\Omega$ et $v_2$ est la tension de $R_c$ : $z_{21} = R_c = 330\,\Omega$.`,
          r`Entrée ouverte ($i_1 = 0$) : $z_{22} = R_b + R_c = 480\,\Omega$ et $z_{12} = R_c = 330\,\Omega$ (réciprocité vérifiée).`,
          r`$z_{11} = z_{22}$ : le quadripôle est symétrique, on peut échanger entrée et sortie.`,
        ],
        conclusion: r`$[Z] = \begin{pmatrix} 480 & 330 \\ 330 & 480 \end{pmatrix}\,\Omega$ : réciproque et symétrique.`,
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Quadripôle',
          stepTitle: 'Un circuit à deux accès',
          paragraphText:
            r`Un **quadripôle** a une paire de bornes d’**entrée** (tension $v_1$, courant $i_1$) et une paire de **sortie** ($v_2$, $i_2$).` + '\n' +
            r`• Convention : les deux courants sont comptés **entrants**.` + '\n' +
            r`• **Linéaire** : deux équations relient les quatre grandeurs.` + '\n' +
            r`• **Passif** (R, L, C) ou **actif** (il contient une source commandée, comme un amplificateur).`,
          visualSchema: FIG.quadripole,
          exercise: trou(
            `${C1}_p1_q1`,
            'Un quadripôle linéaire est entièrement décrit par ___ équations reliant ses quatre grandeurs électriques.',
            ['deux', 'quatre', 'une', 'huit'],
            0,
            'Quatre grandeurs (deux tensions, deux courants) et deux équations : on choisit deux grandeurs comme causes, les deux autres s’en déduisent.',
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Matrice impédance',
          stepTitle: 'Les paramètres z : accès ouverts',
          paragraphText:
            r`$z_{11} = \frac{v_1}{i_1}$ et $z_{21} = \frac{v_2}{i_1}$ se mesurent **sortie ouverte** ($i_2 = 0$) ; $z_{22}$ et $z_{12}$ **entrée ouverte** ($i_1 = 0$).` + '\n' +
            r`• Quadripôle en T ($R_a$, $R_b$ en série, $R_c$ transversale) : $z_{11} = R_a + R_c$, $z_{22} = R_b + R_c$, $z_{12} = z_{21} = R_c$.` + '\n' +
            r`• Exemple : $1$, $2$ et $4\,\text{k}\Omega$ donnent $z_{11} = 5\,\text{k}\Omega$ et $z_{22} = 6\,\text{k}\Omega$.`,
          formula: { name: 'Paramètres impédance', formula: r`v_1 = z_{11} i_1 + z_{12} i_2 \qquad v_2 = z_{21} i_1 + z_{22} i_2` },
          visualSchema: FIG.reseauT,
          exercise: qcm(
            `${C1}_p1_q2`,
            r`Un quadripôle en T a une résistance série d’entrée $R_a = 220\,\Omega$, une résistance série de sortie $R_b = 330\,\Omega$ et une résistance transversale $R_c = 470\,\Omega$. Que vaut $z_{22}$, mesuré entrée ouverte ?`,
            [r`$800\,\Omega$`, r`$690\,\Omega$`, r`$550\,\Omega$`, r`$1\,020\,\Omega$`],
            0,
            r`Entrée ouverte : aucun courant dans $R_a$ ; vu de la sortie, $R_b$ est en série avec $R_c$ : $z_{22} = 330 + 470 = 800\,\Omega$.`,
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Matrice admittance',
          stepTitle: 'Les paramètres y : accès en court-circuit',
          paragraphText:
            r`$y_{11} = \frac{i_1}{v_1}$ et $y_{21}$ se mesurent **sortie en court-circuit** ($v_2 = 0$) ; ils s’expriment en **siemens**.` + '\n' +
            r`• Quadripôle en Π (admittance série $Y_c$, dérivations $Y_a$ et $Y_b$) : $y_{11} = Y_a + Y_c$, $y_{22} = Y_b + Y_c$, $y_{12} = y_{21} = -Y_c$.` + '\n' +
            r`• Le T se traite naturellement avec $[Z]$, le Π avec $[Y]$.`,
          formula: { name: 'Paramètres admittance', formula: r`i_1 = y_{11} v_1 + y_{12} v_2 \qquad i_2 = y_{21} v_1 + y_{22} v_2` },
          visualSchema: FIG.reseauPi,
          exercise: qcm(
            `${C1}_p1_q3`,
            r`Un quadripôle en Π comporte une résistance de $100\,\Omega$ en dérivation à l’entrée, une résistance série de $200\,\Omega$ entre l’entrée et la sortie, et une résistance en dérivation à la sortie. Que vaut $y_{11}$ (sortie en court-circuit) ?`,
            [r`$0{,}015\ \text{S}$`, r`$0{,}005\ \text{S}$`, r`$300\ \text{S}$`, r`$0{,}010\ \text{S}$`],
            0,
            r`Sortie en court-circuit : vues de l’entrée, les deux résistances de $100$ et $200\,\Omega$ sont en parallèle. $y_{11} = \frac{1}{100} + \frac{1}{200} = 0{,}015\ \text{S}$.`,
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Matrice hybride',
          stepTitle: 'Les paramètres h du transistor',
          paragraphText:
            r`Les paramètres **hybrides** mélangent les grandeurs : causes $i_1$ et $v_2$.` + '\n' +
            r`• $h_{11}$ : impédance d’entrée sortie en court-circuit (Ω).` + '\n' +
            r`• $h_{21}$ : **gain en courant** sortie en court-circuit (le $\beta$ du transistor).` + '\n' +
            r`• $h_{12}$ : rapport de tensions (sans unité) ; $h_{22}$ : admittance de sortie entrée ouverte (S).`,
          formula: { name: 'Paramètres hybrides', formula: r`v_1 = h_{11} i_1 + h_{12} v_2 \qquad i_2 = h_{21} i_1 + h_{22} v_2` },
          visualSchema: FIG.hybride,
          exercise: qcm(
            `${C1}_p1_q4`,
            r`La fiche d’un transistor donne $h_{21} = 120$. Sortie en court-circuit ($v_2 = 0$), on lui injecte $i_1 = 25\ \mu\text{A}$. Que vaut $i_2$ ?`,
            [r`$3\ \text{mA}$`, r`$120\ \mu\text{A}$`, r`$0{,}21\ \mu\text{A}$`, r`$4{,}8\ \text{mA}$`],
            0,
            r`Avec $v_2 = 0$, il reste $i_2 = h_{21} i_1 = 120 \times 25\ \mu\text{A} = 3\,000\ \mu\text{A} = 3\ \text{mA}$.`,
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Réciprocité',
          stepTitle: 'Le signe de h12 et l’unité des y',
          paragraphText:
            r`Un quadripôle passif est réciproque, mais les égalités ne se ressemblent pas toutes :` + '\n' +
            r`• $z_{12} = z_{21}$ et $y_{12} = y_{21}$ ;` + '\n' +
            r`• **mais** $h_{12} = -h_{21}$ (signe moins).` + '\n' +
            r`• Les $y$ sont des **admittances** (en siemens), jamais des impédances.` + '\n' +
            r`• Un amplificateur (actif) n’est pas réciproque.`,
          exercise: qcm(
            `${C1}_p1_q5`,
            r`Un quadripôle passif a pour paramètre hybride $h_{21} = -0{,}8$. Que vaut $h_{12}$ ?`,
            [r`$0{,}8$`, r`$-0{,}8$`, r`$1{,}25$`, r`$0$`],
            0,
            r`Pour un quadripôle passif, $h_{12} = -h_{21} = -(-0{,}8) = 0{,}8$. Le piège est d’écrire $h_{12} = h_{21}$ comme pour les $z$.`,
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'exemple',
          stepBadge: 'Exemple',
          stepTheme: 'De Z à Y',
          stepTitle: 'Passer de la matrice impédance à la matrice admittance',
          paragraphText:
            r`$[Y] = [Z]^{-1}$ : on divise par le déterminant $\Delta Z = z_{11} z_{22} - z_{12} z_{21}$.` + '\n' +
            r`• $y_{11} = \frac{z_{22}}{\Delta Z}$, $y_{22} = \frac{z_{11}}{\Delta Z}$, $y_{12} = -\frac{z_{12}}{\Delta Z}$, $y_{21} = -\frac{z_{21}}{\Delta Z}$.` + '\n' +
            r`• Exemple : $z_{11} = 5$, $z_{12} = z_{21} = 4$, $z_{22} = 6\,\text{k}\Omega$ : $\Delta Z = 14\,\text{k}\Omega^2$ et $y_{11} = \frac{6}{14} \approx 0{,}43\ \text{mS}$.`,
          exercise: qcm(
            `${C1}_p1_q6`,
            r`Un quadripôle a pour matrice impédance $z_{11} = 3\,\text{k}\Omega$, $z_{12} = z_{21} = 1\,\text{k}\Omega$ et $z_{22} = 2\,\text{k}\Omega$. Que vaut $y_{11}$ ?`,
            [r`$0{,}4\ \text{mS}$`, r`$0{,}33\ \text{mS}$`, r`$0{,}5\ \text{mS}$`, r`$-0{,}2\ \text{mS}$`],
            0,
            r`$\Delta Z = 3 \times 2 - 1 \times 1 = 5\,\text{k}\Omega^2$, puis $y_{11} = \frac{z_{22}}{\Delta Z} = \frac{2}{5} = 0{,}4\ \text{mS}$. Le piège est de prendre $\frac{1}{z_{11}}$.`,
          ),
        },
        relierStep(
          7,
          'les paramètres',
          'Associe chaque paramètre à sa définition.',
          relier(
            `${C1}_p1_q7`,
            'Relie chaque paramètre à ce qu’il représente.',
            [
              ['z11', 'impédance d’entrée, sortie ouverte'],
              ['y11', 'admittance d’entrée, sortie en court-circuit'],
              ['h21', 'gain en courant, sortie en court-circuit'],
              ['z12 = z21', 'quadripôle passif (réciproque)'],
            ],
            'Un courant nul veut dire circuit ouvert, une tension nulle veut dire court-circuit ; la réciprocité caractérise les quadripôles passifs.',
          ),
        ),
      ],
    }),
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C1}_p2`,
      order: 2,
      title: 'Matrice de transfert et associations',
      summary: 'Utiliser la matrice de transfert pour mettre des quadripôles en cascade, et associer des quadripôles en série ou en parallèle.',
      conceptExplanation: r`La **matrice de transfert** (ou matrice chaîne) exprime l’entrée en fonction de la sortie : $v_1 = A v_2 + B i'_2$ et $i_1 = C v_2 + D i'_2$, où $i'_2 = -i_2$ est le courant **sortant** du quadripôle. $A$ est sans unité, $B$ en ohms, $C$ en siemens, $D$ sans unité.

Avec ce sens du courant, le courant qui sort du premier quadripôle est exactement celui qui entre dans le second : la matrice d’une **cascade** est le **produit** des matrices, dans l’ordre du signal ($T = T_1 \times T_2$). Certains supports comptent $i_2$ entrant ; les signes de $B$ et $D$ changent alors et le produit direct ne marche plus.

Deux matrices élémentaires suffisent pour la plupart des filtres : une impédance $Z$ en **série** a pour matrice $\begin{pmatrix} 1 & Z \\ 0 & 1 \end{pmatrix}$, une admittance $Y$ en **dérivation** a pour matrice $\begin{pmatrix} 1 & 0 \\ Y & 1 \end{pmatrix}$. Sortie ouverte ($i'_2 = 0$), $v_1 = A v_2$ : la fonction de transfert vaut $\frac{v_2}{v_1} = \frac{1}{A}$.

Les autres associations : en **série-série** (mêmes courants), les matrices $[Z]$ s’additionnent ; en **parallèle-parallèle** (mêmes tensions), les matrices $[Y]$ s’additionnent. Pour un quadripôle passif, $AD - BC = 1$.`,
      keyRule: r`Cascade : $T = T_1 \times T_2$ dans l’ordre du signal, avec le courant de sortie compté sortant. Série-série : $Z_1 + Z_2$. Parallèle-parallèle : $Y_1 + Y_2$. Sortie ouverte : $H = \frac{1}{A}$.`,
      workedExample: {
        title: 'Retrouver un filtre par la matrice de transfert',
        statement: r`Une cellule comporte une bobine $L$ en série suivie d’une résistance $R$ en dérivation. Calculer sa matrice de transfert et sa fonction de transfert à vide $\frac{v_2}{v_1}$.`,
        methodSteps: [
          r`Bobine en série : $T_1 = \begin{pmatrix} 1 & jL\omega \\ 0 & 1 \end{pmatrix}$ ; résistance en dérivation : $T_2 = \begin{pmatrix} 1 & 0 \\ \frac{1}{R} & 1 \end{pmatrix}$.`,
          r`$T = T_1 \times T_2 = \begin{pmatrix} 1 + \frac{jL\omega}{R} & jL\omega \\ \frac{1}{R} & 1 \end{pmatrix}$.`,
          r`Sortie ouverte : $\frac{v_2}{v_1} = \frac{1}{A} = \frac{1}{1 + j\frac{L\omega}{R}}$.`,
        ],
        conclusion: r`C’est un filtre passe-bas du premier ordre de pulsation de coupure $\omega_c = \frac{R}{L}$ ; on vérifie $AD - BC = 1 + \frac{jL\omega}{R} - \frac{jL\omega}{R} = 1$.`,
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Matrice de transfert',
          stepTitle: 'Exprimer l’entrée en fonction de la sortie',
          paragraphText:
            r`La **matrice de transfert** donne $(v_1, i_1)$ à partir de $(v_2, i'_2)$, avec $i'_2 = -i_2$ **sortant**.` + '\n' +
            r`• $A = \frac{v_1}{v_2}$ sortie ouverte : sans unité.` + '\n' +
            r`• $B = \frac{v_1}{i'_2}$ sortie en court-circuit : en ohms.` + '\n' +
            r`• $C$ en siemens, $D$ sans unité.`,
          formula: { name: 'Matrice de transfert', formula: r`\begin{pmatrix} v_1 \\ i_1 \end{pmatrix} = \begin{pmatrix} A & B \\ C & D \end{pmatrix} \begin{pmatrix} v_2 \\ i'_2 \end{pmatrix}` },
          exercise: qcm(
            `${C1}_p2_q1`,
            r`Dans la matrice de transfert $\begin{pmatrix} A & B \\ C & D \end{pmatrix}$ d’un quadripôle, en quelle unité s’exprime le coefficient $C$ ?`,
            ['En siemens', 'En ohms', 'Sans unité', 'En volts'],
            0,
            r`$C = \frac{i_1}{v_2}$ (sortie ouverte) est un courant divisé par une tension : une admittance, en siemens. $B$ est en ohms, $A$ et $D$ sont sans unité.`,
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Matrices élémentaires',
          stepTitle: 'Une impédance en série, une admittance en dérivation',
          paragraphText:
            r`Deux briques suffisent pour la plupart des filtres :` + '\n' +
            r`• impédance $Z$ **en série** : $\begin{pmatrix} 1 & Z \\ 0 & 1 \end{pmatrix}$ ;` + '\n' +
            r`• admittance $Y$ **en dérivation** : $\begin{pmatrix} 1 & 0 \\ Y & 1 \end{pmatrix}$.` + '\n' +
            r`Pour un condensateur, $Z = \frac{1}{jC\omega}$ et $Y = jC\omega$ ; pour une bobine, $Z = jL\omega$.`,
          exercise: trou(
            `${C1}_p2_q2`,
            r`Pour une admittance $Y$ placée seule en dérivation, le coefficient $C$ de la matrice de transfert vaut ___.`,
            ['Y', '1 / Y', '1', '0'],
            0,
            r`La dérivation ne change pas la tension ($v_1 = v_2$) mais prélève le courant $Y v_2$ : $i_1 = Y v_2 + i'_2$, donc $C = Y$ et $D = 1$.`,
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Cascade',
          stepTitle: 'Mettre deux quadripôles en cascade',
          paragraphText:
            r`En **cascade**, la sortie du premier est l’entrée du second : $T = T_1 \times T_2$, **dans l’ordre du signal**.` + '\n' +
            r`• Cellule R en série puis C en dérivation :` + '\n' +
            r`$T = \begin{pmatrix} 1 & R \\ 0 & 1 \end{pmatrix} \begin{pmatrix} 1 & 0 \\ jC\omega & 1 \end{pmatrix} = \begin{pmatrix} 1 + jRC\omega & R \\ jC\omega & 1 \end{pmatrix}$.`,
          visualSchema: FIG.cellule,
          exercise: qcm(
            `${C1}_p2_q3`,
            r`On met en cascade deux quadripôles formés chacun d’une seule résistance en série : $100\,\Omega$ puis $220\,\Omega$. Que vaut le coefficient $B$ de la matrice de transfert de l’ensemble ?`,
            [r`$320\,\Omega$`, r`$22\,000\,\Omega$`, r`$120\,\Omega$`, r`$68{,}75\,\Omega$`],
            0,
            r`$\begin{pmatrix} 1 & 100 \\ 0 & 1 \end{pmatrix} \begin{pmatrix} 1 & 220 \\ 0 & 1 \end{pmatrix} = \begin{pmatrix} 1 & 320 \\ 0 & 1 \end{pmatrix}$ : deux résistances en série s’ajoutent, $B = 320\,\Omega$.`,
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Associations',
          stepTitle: 'Série-série et parallèle-parallèle',
          paragraphText:
            r`• **Série-série** : les deux quadripôles sont traversés par les mêmes courants, les matrices impédance s’additionnent : $[Z] = [Z_1] + [Z_2]$.` + '\n' +
            r`• **Parallèle-parallèle** : ils ont les mêmes tensions, les matrices admittance s’additionnent : $[Y] = [Y_1] + [Y_2]$.` + '\n' +
            r`• **Cascade** : produit des matrices de transfert.`,
          visualSchema: FIG.associations,
          exercise: qcm(
            `${C1}_p2_q4`,
            r`Deux quadripôles sont associés en parallèle-parallèle. Le premier a $y_{11} = 2\ \text{mS}$, le second $y_{11} = 3\ \text{mS}$. Que vaut $y_{11}$ de l’association ?`,
            [r`$5\ \text{mS}$`, r`$1{,}2\ \text{mS}$`, r`$6\ \text{mS}$`, r`$1\ \text{mS}$`],
            0,
            r`En parallèle-parallèle, les matrices admittance s’additionnent terme à terme : $y_{11} = 2 + 3 = 5\ \text{mS}$.`,
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'exemple',
          stepBadge: 'Exemple',
          stepTheme: 'Fonction de transfert',
          stepTitle: 'Retrouver un filtre avec le coefficient A',
          paragraphText:
            r`Sortie ouverte ($i'_2 = 0$) : $v_1 = A v_2$, donc $\frac{v_2}{v_1} = \frac{1}{A}$.` + '\n' +
            r`• Cellule R puis C : $A = 1 + jRC\omega$, d’où $\frac{v_2}{v_1} = \frac{1}{1 + jRC\omega}$.` + '\n' +
            r`• C’est le **filtre RC passe-bas** du chapitre suivant : la matrice de transfert permet de calculer un filtre brique par brique.`,
          exercise: qcm(
            `${C1}_p2_q5`,
            r`Une cellule comporte une résistance $R$ en série puis une bobine $L$ en dérivation. Sa matrice de transfert a pour coefficient $A = 1 + \frac{R}{jL\omega}$. Que vaut sa fonction de transfert à vide $\frac{v_2}{v_1}$ ?`,
            [r`$\frac{jL\omega}{R + jL\omega}$`, r`$\frac{R}{R + jL\omega}$`, r`$1 + \frac{R}{jL\omega}$`, r`$\frac{jL\omega}{R}$`],
            0,
            r`$\frac{v_2}{v_1} = \frac{1}{A} = \frac{1}{1 + \frac{R}{jL\omega}} = \frac{jL\omega}{jL\omega + R}$. Elle tend vers 0 en basse fréquence et vers 1 en haute fréquence : c’est un passe-haut.`,
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Ordre du produit',
          stepTitle: 'Respecter l’ordre et le sens du courant',
          paragraphText:
            r`• Le produit de matrices **n’est pas commutatif** : $T_1 \times T_2 \neq T_2 \times T_1$ en général ; on écrit les matrices dans l’ordre où le signal les traverse.` + '\n' +
            r`• Le produit ne marche que si le courant de sortie est compté **sortant** ($i'_2$). Avec $i_2$ entrant, il faut changer les signes de $B$ et $D$.`,
          exercise: vraiFaux(
            `${C1}_p2_q6`,
            r`Vrai ou faux : pour une cascade d’une cellule R-C suivie d’une cellule C-R, on peut calculer indifféremment $T_1 \times T_2$ ou $T_2 \times T_1$.`,
            false,
            'Faux : le produit matriciel n’est pas commutatif. On multiplie dans l’ordre du signal : la matrice du premier quadripôle traversé à gauche.',
          ),
        },
        relierStep(
          7,
          'les associations',
          'Associe chaque association à son calcul.',
          relier(
            `${C1}_p2_q7`,
            'Relie chaque situation à la bonne matrice.',
            [
              ['Série-série', 'somme des matrices impédance'],
              ['Parallèle-parallèle', 'somme des matrices admittance'],
              ['Cascade', 'produit des matrices de transfert'],
              ['Impédance seule en série', 'matrice (1, Z ; 0, 1)'],
            ],
            'La matrice de transfert est faite pour la cascade, l’association la plus courante dans une chaîne de filtrage.',
          ),
        ),
      ],
    }),
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C1}_p3`,
      order: 3,
      title: 'Grandeurs d’utilisation et effet de charge',
      summary: 'Calculer impédance d’entrée, impédance de sortie et gains d’un quadripôle placé entre un générateur et une charge, et évaluer l’effet de charge.',
      conceptExplanation: r`En pratique, un quadripôle est placé entre un **générateur** (force électromotrice $E_g$, résistance interne $R_g$) et une **charge** $R_L$. On le caractérise alors par des grandeurs d’utilisation.

L’**impédance d’entrée** $Z_e = \frac{v_1}{i_1}$ est l’impédance vue par le générateur (charge branchée). L’**impédance de sortie** $Z_s$ est l’impédance de Thévenin vue par la charge, générateur éteint ($E_g = 0$, $R_g$ conservée). Les **gains** sont $A_v = \frac{v_2}{v_1}$ (tension), $A_i = \frac{i'_2}{i_1}$ (courant, sortie comptée sortante) et $A_p = A_v \times A_i$ (puissance).

Un quadripôle se modélise par $Z_e$ à l’entrée et, en sortie, une source $A_{v0} v_1$ (gain à vide) en série avec $Z_s$. Deux diviseurs de tension apparaissent : à l’entrée, $v_1 = E_g \frac{Z_e}{R_g + Z_e}$ ; à la sortie, $v_2 = A_{v0} v_1 \frac{R_L}{Z_s + R_L}$. C’est l’**effet de charge** : on perd du signal dès qu’une impédance d’entrée n’est pas grande devant l’impédance qui l’attaque.

Règle de conception pour transmettre une tension : $Z_e \geq 10\,R_g$ (perte inférieure à 0,83 dB) et $Z_s \leq \frac{R_L}{10}$. Quand ce n’est pas possible, on insère un **étage tampon** (suiveur à amplificateur opérationnel), d’impédance d’entrée très grande et d’impédance de sortie presque nulle.`,
      keyRule: r`Pour transmettre une tension : $Z_e$ grande devant $R_g$ (au moins 10 fois) et $Z_s$ petite devant $R_L$. Sinon, étage tampon.`,
      workedExample: {
        title: 'Un capteur, un amplificateur et un haut-parleur',
        statement: r`Un capteur ($E_g = 50\ \text{mV}$, $R_g = 5\,\text{k}\Omega$) attaque un amplificateur d’impédance d’entrée $Z_e = 45\,\text{k}\Omega$, de gain à vide $A_{v0} = 100$ et d’impédance de sortie $Z_s = 2\,\Omega$, chargé par $R_L = 8\,\Omega$. Calculer $v_1$, puis $v_2$.`,
        methodSteps: [
          r`Entrée : $v_1 = 50 \times \frac{45}{5 + 45} = 45\ \text{mV}$ (on perd 10 %).`,
          r`Sortie à vide : $A_{v0} v_1 = 100 \times 45 = 4\,500\ \text{mV} = 4{,}5\ \text{V}$.`,
          r`Sortie chargée : $v_2 = 4{,}5 \times \frac{8}{2 + 8} = 3{,}6\ \text{V}$.`,
        ],
        conclusion: r`Le gain réel $\frac{v_2}{E_g} = 72$ est bien inférieur au gain à vide 100 : les deux effets de charge coûtent 28 % du signal.`,
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Impédances',
          stepTitle: 'Impédance d’entrée et impédance de sortie',
          paragraphText:
            r`• $Z_e = \frac{v_1}{i_1}$ : impédance **vue par le générateur**, la charge étant branchée.` + '\n' +
            r`• $Z_s$ : impédance de Thévenin **vue par la charge**, générateur éteint ($E_g = 0$) mais $R_g$ conservée.` + '\n' +
            r`Ce sont ces deux impédances qui décident si un étage « charge » le précédent.`,
          visualSchema: FIG.utilisation,
          exercise: qcm(
            `${C1}_p3_q1`,
            'Pour déterminer l’impédance de sortie d’un quadripôle relié à un générateur (Eg, Rg), que fait-on du générateur ?',
            ['On éteint sa source (Eg = 0) en gardant Rg', 'On le court-circuite complètement, Rg comprise', 'On le laisse fonctionner normalement', 'On double sa tension Eg'],
            0,
            'Zs est l’impédance de Thévenin vue de la sortie : on éteint les sources indépendantes (Eg = 0) mais on garde la résistance interne Rg, qui fait partie du circuit.',
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Gains',
          stepTitle: 'Gains en tension, en courant et en puissance',
          paragraphText:
            r`• Gain en tension : $A_v = \frac{v_2}{v_1}$.` + '\n' +
            r`• Gain en courant : $A_i = \frac{i'_2}{i_1}$ (courant de sortie compté sortant).` + '\n' +
            r`• Gain en puissance : $A_p = \frac{P_2}{P_1} = A_v \times A_i$.` + '\n' +
            r`• Exemple : $A_v = 10$ et $A_i = 8$ donnent $A_p = 80$.`,
          exercise: qcm(
            `${C1}_p3_q2`,
            r`Un étage amplificateur a un gain en tension $A_v = 20$ et un gain en courant $A_i = 50$. Que vaut son gain en puissance ?`,
            ['1 000', '70', '2,5', '30'],
            0,
            r`$A_p = A_v \times A_i = 20 \times 50 = 1\,000$ : la puissance de sortie est mille fois celle d’entrée (soit 30 dB en puissance).`,
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Modèle équivalent',
          stepTitle: 'Calculer la tension de sortie chargée',
          paragraphText:
            r`Modèle : $Z_e$ à l’entrée ; en sortie, une source $A_{v0} v_1$ (gain **à vide**) en série avec $Z_s$.` + '\n' +
            r`• La charge $R_L$ forme un diviseur avec $Z_s$ : $v_2 = A_{v0} v_1 \frac{R_L}{Z_s + R_L}$.` + '\n' +
            r`• Exemple : $A_{v0} = 10$, $Z_s = 100\,\Omega$, $R_L = 900\,\Omega$ : le gain chargé vaut $10 \times 0{,}9 = 9$.`,
          visualSchema: FIG.modele,
          exercise: qcm(
            `${C1}_p3_q3`,
            r`Un amplificateur a un gain à vide $A_{v0} = 50$ et une impédance de sortie $Z_s = 1\,\text{k}\Omega$. On le charge par $R_L = 4\,\text{k}\Omega$. Que vaut son gain en tension chargé $\frac{v_2}{v_1}$ ?`,
            ['40', '50', '12,5', '10'],
            0,
            r`$\frac{v_2}{v_1} = A_{v0} \frac{R_L}{Z_s + R_L} = 50 \times \frac{4}{5} = 40$ : la charge fait perdre 20 % du gain à vide.`,
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Effet de charge',
          stepTitle: 'Le diviseur de tension à l’entrée',
          paragraphText:
            r`À l’entrée, $R_g$ et $Z_e$ forment un diviseur : $v_1 = E_g \frac{Z_e}{R_g + Z_e}$.` + '\n' +
            r`• $Z_e = R_g$ : on perd la moitié du signal.` + '\n' +
            r`• $Z_e = 10\,R_g$ : on perd environ 9 %.` + '\n' +
            r`• $Z_e = 100\,R_g$ : la perte devient négligeable.`,
          visualSchema: FIG.charge,
          exercise: qcm(
            `${C1}_p3_q4`,
            r`Un générateur de f.é.m. $E_g = 1\ \text{V}$ et de résistance interne $R_g = 50\,\Omega$ attaque un filtre d’impédance d’entrée $Z_e = 450\,\Omega$. Quelle tension $v_1$ arrive à l’entrée du filtre ?`,
            [r`$0{,}9\ \text{V}$`, r`$1\ \text{V}$`, r`$0{,}1\ \text{V}$`, r`$0{,}5\ \text{V}$`],
            0,
            r`$v_1 = E_g \frac{Z_e}{R_g + Z_e} = 1 \times \frac{450}{500} = 0{,}9\ \text{V}$.`,
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Adaptation',
          stepTitle: 'Transmettre une tension n’est pas transmettre une puissance',
          paragraphText:
            r`• Pour transmettre une **tension** (chaîne de filtrage) : $Z_e$ **grande** devant $R_g$ et $Z_s$ **petite** devant $R_L$.` + '\n' +
            r`• L’**adaptation d’impédance** ($Z_e = R_g$, par exemple $50\,\Omega$ en radiofréquence) maximise la **puissance** reçue, mais fait perdre la moitié de la tension.` + '\n' +
            r`Il ne faut pas confondre les deux objectifs.`,
          exercise: qcm(
            `${C1}_p3_q5`,
            'On veut transmettre au mieux la TENSION d’un capteur vers un filtre. Quelle condition faut-il viser ?',
            ['Impédance d’entrée du filtre grande devant la résistance du capteur', 'Impédance d’entrée du filtre égale à la résistance du capteur', 'Impédance d’entrée du filtre petite devant la résistance du capteur', 'Impédance de sortie du filtre grande devant la charge'],
            0,
            'Le diviseur Rg / Ze ne laisse passer presque toute la tension que si Ze est grande devant Rg. L’égalité Ze = Rg est l’adaptation en puissance : elle divise la tension par deux.',
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'exemple',
          stepBadge: 'Exemple',
          stepTheme: 'Étage tampon',
          stepTitle: 'Insérer un étage tampon',
          paragraphText:
            r`Un capteur de résistance interne $10\,\text{k}\Omega$ branché directement sur une charge de $1\,\text{k}\Omega$ ne transmet que $\frac{1}{11}$ de sa tension, soit environ − 21 dB.` + '\n' +
            r`• Un **étage tampon** (suiveur) a une impédance d’entrée très grande et une impédance de sortie presque nulle.` + '\n' +
            r`• Inséré entre les deux, il transmet presque toute la tension : $v_2 \approx E_g$.`,
          exercise: qcm(
            `${C1}_p3_q6`,
            r`Un microphone de résistance interne $R_g = 1\,\text{k}\Omega$ est branché directement sur une entrée d’impédance $Z_e = 4\,\text{k}\Omega$. Quelle fraction de sa f.é.m. arrive à l’entrée ?`,
            ['0,8', '0,25', '0,2', '1'],
            0,
            r`$\frac{v_1}{E_g} = \frac{Z_e}{R_g + Z_e} = \frac{4}{5} = 0{,}8$ : on perd 20 % du signal ; un étage tampon ramènerait cette fraction presque à 1.`,
          ),
        },
        relierStep(
          7,
          'les grandeurs d’utilisation',
          'Associe chaque grandeur à sa définition.',
          relier(
            `${C1}_p3_q7`,
            'Relie chaque grandeur à ce qu’elle désigne.',
            [
              ['Ze', 'impédance vue par le générateur'],
              ['Zs', 'impédance vue par la charge'],
              ['Ap', 'produit Av × Ai'],
              ['Étage tampon', 'Ze très grande et Zs presque nulle'],
            ],
            'Ces grandeurs suffisent pour prévoir les effets de charge dans une chaîne de quadripôles.',
          ),
        ),
      ],
    }),
  ],
};

export const FILTRAGE_CH2: CurriculumChapter = {
  id: C2,
  subjectId: 'lmd_filtrage_analogique',
  gradeLevel: 'lmd_srit_l2',
  order: 2,
  title: 'Chapitre 2 — Les fondamentaux du filtrage',
  summary:
    'Reconnaître les quatre familles de filtres, utiliser la notation complexe et les impédances, définir la fonction de transfert, le gain, le déphasage et la fréquence de coupure, puis lire et tracer un diagramme de Bode en décibels.',
  contentVersion: 2,
  source: `${SOURCE}, chapitre I (fondamentaux du filtrage)`,
  points: [
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C2}_p1`,
      order: 1,
      title: 'Spectre et familles de filtres',
      summary: 'Comprendre qu’un signal est une somme de sinusoïdes, et choisir parmi passe-bas, passe-haut, passe-bande et coupe-bande.',
      conceptExplanation: r`Tout signal utile (voix, mesure d’un capteur, signal radio) peut se décomposer en une somme de sinusoïdes de fréquences différentes : c’est son **spectre**. La voix au téléphone occupe la bande de 300 à 3 400 Hz ; le secteur ajoute souvent un **ronflement** à 50 Hz ; un capteur peut être pollué par du bruit à haute fréquence.

Un **filtre** est un quadripôle qui laisse passer certaines fréquences (gain proche de 1) et en atténue d’autres (gain proche de 0). La plage transmise est la **bande passante**, limitée par une ou deux **fréquences de coupure**.

On distingue quatre familles. Le **passe-bas** garde les fréquences inférieures à $f_c$ : lissage, suppression du bruit, **anti-repliement** avant un convertisseur analogique-numérique (pour une fréquence d’échantillonnage $f_e$, il faut éliminer tout ce qui dépasse $\frac{f_e}{2}$, théorème de Shannon). Le **passe-haut** garde les fréquences supérieures à $f_c$ : suppression de la composante continue. Le **passe-bande** garde une bande $[f_{c1}, f_{c2}]$ : voix téléphonique, sélection d’un canal radio. Le **coupe-bande** (réjecteur) supprime une bande étroite : le 50 Hz du secteur.

Un filtre réel n’a pas de coupure verticale : entre la bande passante et la bande atténuée, il y a une **bande de transition**, d’autant plus étroite que l’ordre du filtre est élevé.`,
      keyRule: 'On choisit la famille d’après la bande à garder : basses fréquences → passe-bas, hautes → passe-haut, une bande → passe-bande, tout sauf une bande → coupe-bande.',
      workedExample: {
        title: 'Préparer un signal pour un convertisseur',
        statement: r`Un microcontrôleur échantillonne un signal audio à $f_e = 16\ \text{kHz}$. Le signal contient de la parole (jusqu’à 4 kHz), un ronflement à 50 Hz et un bruit à 20 kHz. Quels filtres prévoir ?`,
        methodSteps: [
          r`Shannon : on ne peut représenter correctement que les fréquences inférieures à $\frac{f_e}{2} = 8\ \text{kHz}$ ; le bruit à 20 kHz doit être supprimé avant l’échantillonnage, sinon il se replie dans la bande utile.`,
          'Un passe-bas de coupure voisine de 4 kHz garde la parole et élimine le bruit : c’est le filtre anti-repliement.',
          'Le ronflement à 50 Hz est hors de la bande vocale : un passe-haut à 300 Hz ou un réjecteur à 50 Hz le supprime.',
        ],
        conclusion: 'Passe-haut (ou réjecteur) puis passe-bas : l’ensemble forme un passe-bande adapté à la parole.',
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Spectre',
          stepTitle: 'Un signal est une somme de sinusoïdes',
          paragraphText:
            r`Le **spectre** d’un signal est l’ensemble des fréquences qui le composent.` + '\n' +
            r`• Voix au téléphone : de 300 à 3 400 Hz.` + '\n' +
            r`• Ronflement du secteur : 50 Hz.` + '\n' +
            r`Un **filtre** laisse passer une partie du spectre (sa **bande passante**) et atténue le reste.`,
          exercise: trou(
            `${C2}_p1_q1`,
            'La plage de fréquences qu’un filtre laisse passer s’appelle sa ___.',
            ['bande passante', 'tension de seuil', 'impédance', 'période'],
            0,
            'La bande passante est la plage de fréquences transmises ; elle est limitée par une ou deux fréquences de coupure.',
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Quatre familles',
          stepTitle: 'Passe-bas, passe-haut, passe-bande, coupe-bande',
          paragraphText:
            r`• **Passe-bas** : garde $f < f_c$.` + '\n' +
            r`• **Passe-haut** : garde $f > f_c$.` + '\n' +
            r`• **Passe-bande** : garde $f_{c1} < f < f_{c2}$.` + '\n' +
            r`• **Coupe-bande** (réjecteur) : supprime une bande étroite.` + '\n' +
            r`Un filtre réel a une **bande de transition** au lieu d’une coupure verticale.`,
          visualSchema: FIG.familles,
          exercise: qcm(
            `${C2}_p1_q2`,
            'Un système de radio doit garder uniquement les fréquences comprises entre 88 et 108 MHz. Quel type de filtre faut-il ?',
            ['Un passe-bande', 'Un passe-bas', 'Un passe-haut', 'Un coupe-bande'],
            0,
            'On garde une bande limitée des deux côtés : il faut un passe-bande, avec une coupure basse à 88 MHz et une coupure haute à 108 MHz.',
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'exemple',
          stepBadge: 'Exemple',
          stepTheme: 'Applications',
          stepTitle: 'Un filtre pour chaque besoin',
          paragraphText:
            r`• Supprimer la composante continue d’un signal : **passe-haut** (condensateur de liaison).` + '\n' +
            r`• Garder la voix au téléphone : **passe-bande** 300 – 3 400 Hz.` + '\n' +
            r`• Rejeter précisément le 50 Hz du secteur : **coupe-bande**.` + '\n' +
            r`• Éliminer le bruit à haute fréquence : **passe-bas**.`,
          visualSchema: FIG.applications,
          exercise: qcm(
            `${C2}_p1_q3`,
            'Un électrocardiographe capte un signal utile entre 0,5 et 40 Hz, pollué par le secteur à 50 Hz qu’on veut supprimer précisément. Quel filtre vise directement ce parasite ?',
            ['Un coupe-bande centré sur 50 Hz', 'Un passe-haut de coupure 50 Hz', 'Un passe-bande de 45 à 55 Hz', 'Aucun filtre'],
            0,
            'Un coupe-bande (réjecteur) centré sur 50 Hz supprime le parasite. Un passe-bande 45 – 55 Hz ferait l’inverse : il ne garderait que le parasite.',
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Anti-repliement',
          stepTitle: 'Filtrer avant de numériser',
          paragraphText:
            r`Théorème de **Shannon** : avec une fréquence d’échantillonnage $f_e$, on ne représente correctement que les fréquences inférieures à $\frac{f_e}{2}$.` + '\n' +
            r`• Au-delà, les fréquences se **replient** dans la bande utile et la faussent.` + '\n' +
            r`• On place donc un **passe-bas anti-repliement** avant le convertisseur.` + '\n' +
            r`• Exemple : $f_e = 9{,}6\ \text{kHz}$ impose de couper au-delà de $4{,}8\ \text{kHz}$.`,
          exercise: qcm(
            `${C2}_p1_q4`,
            r`Un convertisseur échantillonne à $f_e = 44{,}1\ \text{kHz}$. Au-delà de quelle fréquence le filtre anti-repliement doit-il éliminer le signal ?`,
            [r`$22{,}05\ \text{kHz}$`, r`$44{,}1\ \text{kHz}$`, r`$88{,}2\ \text{kHz}$`, r`$11{,}0\ \text{kHz}$`],
            0,
            r`Shannon : il faut supprimer ce qui dépasse $\frac{f_e}{2} = \frac{44{,}1}{2} = 22{,}05\ \text{kHz}$, d’où la bande audio jusqu’à 20 kHz des enregistrements numériques.`,
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Passe-bande et coupe-bande',
          stepTitle: 'Ne pas inverser passe-bande et coupe-bande',
          paragraphText:
            r`• Un **passe-bande** garde la bande et **rejette** tout le reste.` + '\n' +
            r`• Un **coupe-bande** **rejette** la bande et garde tout le reste.` + '\n' +
            r`• Un passe-bas suivi d’un passe-haut de coupure plus basse donne un **passe-bande** (et non un coupe-bande).`,
          exercise: vraiFaux(
            `${C2}_p1_q5`,
            'Vrai ou faux : un filtre coupe-bande centré sur 1 kHz laisse passer les fréquences de 100 Hz et de 10 kHz.',
            true,
            'Vrai : un coupe-bande ne rejette qu’une bande étroite autour de sa fréquence centrale ; 100 Hz et 10 kHz sont loin de 1 kHz et passent.',
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Choisir un filtre',
          stepTitle: 'Choisir la famille d’après le cahier des charges',
          paragraphText:
            r`1. Repérer la bande **utile** du signal.` + '\n' +
            r`2. Repérer où sont les **parasites** : en dessous, au-dessus, ou à une fréquence précise.` + '\n' +
            r`3. Parasites seulement au-dessus → passe-bas ; seulement en dessous → passe-haut ; des deux côtés → passe-bande ; à une fréquence précise dans la bande → coupe-bande.`,
          exercise: qcm(
            `${C2}_p1_q6`,
            'Un capteur de température délivre un signal qui varie lentement (moins de 1 Hz), pollué par un bruit à 1 kHz. Quel filtre convient ?',
            ['Un passe-bas', 'Un passe-haut', 'Un coupe-bande à 1 Hz', 'Un passe-bande autour de 1 kHz'],
            0,
            'Le signal utile est à très basse fréquence et le parasite au-dessus : un passe-bas de coupure de quelques hertz garde la température et élimine le bruit.',
          ),
        },
        relierStep(
          7,
          'les familles de filtres',
          'Associe chaque besoin à la bonne famille.',
          relier(
            `${C2}_p1_q7`,
            'Relie chaque besoin au filtre qui convient.',
            [
              ['Anti-repliement', 'passe-bas'],
              ['Supprimer le continu', 'passe-haut'],
              ['Voix au téléphone', 'passe-bande'],
              ['Rejeter le 50 Hz', 'coupe-bande'],
            ],
            'La famille se choisit d’après la position des fréquences à éliminer par rapport à la bande utile.',
          ),
        ),
      ],
    }),
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C2}_p2`,
      order: 2,
      title: 'Régime sinusoïdal et impédances complexes',
      summary: 'Décrire une sinusoïde (amplitude, pulsation, phase), passer à la notation complexe et calculer les impédances de R, L et C.',
      conceptExplanation: r`Une tension sinusoïdale s’écrit $v(t) = V_m \cos(\omega t + \varphi)$ : $V_m$ est l’amplitude, $\omega = 2\pi f$ la pulsation (rad/s), $T = \frac{1}{f}$ la période et $\varphi$ la phase à l’origine. Sa valeur efficace vaut $V_{\text{eff}} = \frac{V_m}{\sqrt{2}}$. Le secteur : 220 V efficaces, soit $V_m = 311\ \text{V}$, $f = 50\ \text{Hz}$, $\omega \approx 314\ \text{rad/s}$, $T = 20\ \text{ms}$.

En régime sinusoïdal, on associe à chaque grandeur un nombre complexe $\underline{V} = V_m e^{j\varphi}$ (on note $j$ l’unité imaginaire pour ne pas confondre avec le courant). L’avantage est énorme : **dériver revient à multiplier par $j\omega$**, et les équations différentielles deviennent des équations algébriques.

On en déduit les **impédances complexes** : $Z_R = R$, $Z_L = jL\omega$, $Z_C = \frac{1}{jC\omega}$. Leur module dépend de la fréquence : un condensateur de 100 nF vaut 31,8 kΩ à 50 Hz mais 15,9 Ω à 100 kHz. Un condensateur se comporte donc comme un **circuit ouvert en basse fréquence** et comme un **fil en haute fréquence** ; une bobine fait l’inverse. C’est ce qui permet de filtrer.

Le déphasage $\varphi$ entre deux sinusoïdes de même fréquence correspond à un décalage temporel $\Delta t = \frac{|\varphi|}{\omega}$, soit $\Delta t = \frac{|\varphi|}{360° \times f}$ avec $\varphi$ en degrés ; un déphasage négatif signifie un retard.`,
      keyRule: r`$Z_R = R$, $Z_L = jL\omega$, $Z_C = \frac{1}{jC\omega}$. Condensateur : ouvert en basse fréquence, fil en haute fréquence ; bobine : l’inverse.`,
      workedExample: {
        title: 'Un condensateur de découplage',
        statement: r`Un condensateur de $10\ \mu\text{F}$ est placé sur la ligne d’alimentation d’une carte. Calculer son impédance à 50 Hz et à 1 MHz, et conclure.`,
        methodSteps: [
          r`$|Z_C| = \frac{1}{2\pi f C}$.`,
          r`À 50 Hz : $|Z_C| = \frac{1}{2\pi \times 50 \times 10 \times 10^{-6}} \approx 318\,\Omega$.`,
          r`À 1 MHz : $|Z_C| = \frac{1}{2\pi \times 10^6 \times 10^{-5}} \approx 0{,}016\,\Omega$.`,
        ],
        conclusion: 'Le condensateur est presque un court-circuit pour les parasites à haute fréquence, qu’il envoie à la masse, sans gêner la tension continue d’alimentation.',
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Sinusoïde',
          stepTitle: 'Amplitude, pulsation, période, valeur efficace',
          paragraphText:
            r`$v(t) = V_m \cos(\omega t + \varphi)$ avec $\omega = 2\pi f$ et $T = \frac{1}{f}$.` + '\n' +
            r`• Valeur efficace : $V_{\text{eff}} = \frac{V_m}{\sqrt{2}}$.` + '\n' +
            r`• Secteur : 220 V efficaces, donc $V_m = 220\sqrt{2} \approx 311\ \text{V}$ ; $f = 50\ \text{Hz}$, $T = 20\ \text{ms}$.`,
          exercise: qcm(
            `${C2}_p2_q1`,
            r`Un transformateur délivre une tension sinusoïdale d’amplitude $V_m = 17\ \text{V}$. Quelle est sa valeur efficace ?`,
            [r`$12\ \text{V}$`, r`$24\ \text{V}$`, r`$8{,}5\ \text{V}$`, r`$17\ \text{V}$`],
            0,
            r`$V_{\text{eff}} = \frac{V_m}{\sqrt{2}} = \frac{17}{1{,}414} \approx 12\ \text{V}$.`,
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Notation complexe',
          stepTitle: 'Dériver, c’est multiplier par jω',
          paragraphText:
            r`On associe à $v(t) = V_m \cos(\omega t + \varphi)$ le complexe $\underline{V} = V_m e^{j\varphi}$ (module = amplitude, argument = phase).` + '\n' +
            r`• Dériver par rapport au temps revient à **multiplier par** $j\omega$.` + '\n' +
            r`• Intégrer revient à **diviser par** $j\omega$.` + '\n' +
            r`Les équations différentielles du circuit deviennent algébriques.`,
          formula: { name: 'Dérivation en complexe', formula: r`\frac{dv}{dt} \;\longleftrightarrow\; j\omega\,\underline{V}` },
          exercise: trou(
            `${C2}_p2_q2`,
            r`En notation complexe, intégrer une grandeur sinusoïdale par rapport au temps revient à la ___.`,
            ['diviser par jω', 'multiplier par jω', 'multiplier par ω²', 'conjuguer'],
            0,
            'Dériver multiplie par jω ; l’opération inverse, intégrer, divise par jω.',
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Impédances',
          stepTitle: 'Les impédances de R, L et C',
          paragraphText:
            r`• Résistance : $Z_R = R$.` + '\n' +
            r`• Bobine : $Z_L = jL\omega$, module $L\omega$.` + '\n' +
            r`• Condensateur : $Z_C = \frac{1}{jC\omega}$, module $\frac{1}{2\pi f C}$.` + '\n' +
            r`Un condensateur de 100 nF : 31,8 kΩ à 50 Hz, 1,59 kΩ à 1 kHz, 15,9 Ω à 100 kHz.`,
          visualSchema: FIG.impedances,
          exercise: qcm(
            `${C2}_p2_q3`,
            r`Quel est le module de l’impédance d’un condensateur de $47\ \text{nF}$ à la fréquence $f = 5\ \text{kHz}$ ?`,
            [r`$677\,\Omega$`, r`$67{,}7\ \text{k}\Omega$`, r`$1{,}48\,\Omega$`, r`$6{,}77\,\Omega$`],
            0,
            r`$|Z_C| = \frac{1}{2\pi f C} = \frac{1}{2\pi \times 5\,000 \times 47 \times 10^{-9}} = \frac{1}{1{,}48 \times 10^{-3}} \approx 677\,\Omega$.`,
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Comportements limites',
          stepTitle: 'Remplacer L et C aux fréquences extrêmes',
          paragraphText:
            r`Pour prévoir un filtre sans calcul (« règle du robinet ») :` + '\n' +
            r`• **Basse fréquence** ($\omega \to 0$) : condensateur = **circuit ouvert**, bobine = **fil**.` + '\n' +
            r`• **Haute fréquence** ($\omega \to \infty$) : condensateur = **fil**, bobine = **circuit ouvert**.` + '\n' +
            r`On redessine le circuit dans chaque cas et on lit la sortie.`,
          exercise: qcm(
            `${C2}_p2_q4`,
            'Une bobine est placée en série entre l’entrée et la sortie d’un circuit chargé par une résistance. Comment se comporte-t-elle à très haute fréquence ?',
            ['Comme un circuit ouvert : la sortie tend vers 0', 'Comme un fil : la sortie égale l’entrée', 'Comme une résistance fixe', 'Comme une source de tension'],
            0,
            r`$|Z_L| = L\omega$ devient très grande quand $\omega \to \infty$ : la bobine se comporte comme un circuit ouvert, plus rien ne passe. Ce montage est un passe-bas.`,
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'exemple',
          stepBadge: 'Exemple',
          stepTheme: 'Déphasage',
          stepTitle: 'Traduire un déphasage en retard',
          paragraphText:
            r`Deux sinusoïdes de même fréquence décalées de $\varphi$ sont décalées dans le temps de $\Delta t = \frac{|\varphi|}{360° \times f}$.` + '\n' +
            r`• $\varphi < 0$ : la sortie est **en retard** sur l’entrée.` + '\n' +
            r`• Exemple : $\varphi = -45°$ à $f = 1\ \text{kHz}$ donne $\Delta t = \frac{45}{360\,000} = 125\ \mu\text{s}$.`,
          visualSchema: FIG.sinus,
          exercise: qcm(
            `${C2}_p2_q5`,
            r`La sortie d’un filtre est déphasée de $\varphi = -90°$ par rapport à l’entrée, à la fréquence $f = 500\ \text{Hz}$. De combien est-elle en retard ?`,
            [r`$0{,}5\ \text{ms}$`, r`$2\ \text{ms}$`, r`$0{,}18\ \text{ms}$`, r`$90\ \text{ms}$`],
            0,
            r`$\Delta t = \frac{90}{360 \times 500} = \frac{90}{180\,000} = 0{,}5\ \text{ms}$, soit un quart de la période $T = 2\ \text{ms}$.`,
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Pulsation et fréquence',
          stepTitle: 'Ne pas confondre ω et f',
          paragraphText:
            r`• $\omega = 2\pi f$ : la pulsation s’exprime en rad/s, la fréquence en hertz.` + '\n' +
            r`• Dans $|Z_C| = \frac{1}{C\omega}$, oublier le $2\pi$ (écrire $\frac{1}{Cf}$) donne une valeur 6,28 fois trop grande.` + '\n' +
            r`• Le secteur : $f = 50\ \text{Hz}$ mais $\omega \approx 314\ \text{rad/s}$.`,
          exercise: vraiFaux(
            `${C2}_p2_q6`,
            r`Vrai ou faux : un signal de fréquence $f = 1\ \text{kHz}$ a pour pulsation $\omega = 1\,000\ \text{rad/s}$.`,
            false,
            r`Faux : $\omega = 2\pi f = 2\pi \times 1\,000 \approx 6\,283\ \text{rad/s}$. Pulsation et fréquence diffèrent d’un facteur $2\pi$.`,
          ),
        },
        relierStep(
          7,
          'les impédances',
          'Associe chaque dipôle à son impédance ou à son comportement.',
          relier(
            `${C2}_p2_q7`,
            'Relie chaque élément à ce qui lui correspond.',
            [
              ['Bobine', 'jLω'],
              ['Condensateur', '1 / (jCω)'],
              ['Condensateur en basse fréquence', 'circuit ouvert'],
              ['Bobine en basse fréquence', 'simple fil'],
            ],
            'Ces comportements limites permettent de deviner la nature d’un filtre avant tout calcul.',
          ),
        ),
      ],
    }),
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C2}_p3`,
      order: 3,
      title: 'Fonction de transfert, gain, déphasage et coupure',
      summary: 'Définir la fonction de transfert d’un filtre, en tirer gain et déphasage, et calculer la fréquence de coupure du filtre RC.',
      conceptExplanation: r`La **fonction de transfert** d’un filtre est le rapport complexe $\underline{H}(j\omega) = \frac{\underline{V_s}}{\underline{V_e}}$. Son module $G(\omega) = |\underline{H}|$ est le **gain** (rapport des amplitudes) et son argument $\varphi(\omega) = \arg \underline{H}$ est le **déphasage** de la sortie par rapport à l’entrée.

Exemple fondamental : le filtre **RC** (résistance en série, sortie sur le condensateur) est un diviseur de tension : $\underline{H} = \frac{Z_C}{R + Z_C} = \frac{1}{1 + jRC\omega}$. On l’écrit sous la forme $\underline{H} = \frac{1}{1 + j\frac{f}{f_c}}$ avec $f_c = \frac{1}{2\pi RC}$. Alors $G = \frac{1}{\sqrt{1 + (f/f_c)^2}}$ et $\varphi = -\arctan\frac{f}{f_c}$.

La **fréquence de coupure** est la fréquence où le gain vaut le gain maximal divisé par $\sqrt{2}$ (soit − 3 dB) : la puissance transmise est alors divisée par deux. Pour le RC, $G(f_c) = \frac{1}{\sqrt{2}} \approx 0{,}707$ et $\varphi(f_c) = -45°$. Avec $R = 1{,}6\ \text{k}\Omega$ et $C = 100\ \text{nF}$, $f_c \approx 995\ \text{Hz}$ : à 100 Hz le gain vaut 0,995, à 10 kHz il vaut 0,099.

On lit le comportement aux limites : $G \to 1$ quand $f \to 0$ (le condensateur est ouvert) et $G \to 0$ quand $f \to \infty$ (il court-circuite la sortie) : c’est un **passe-bas**.`,
      keyRule: r`$\underline{H} = \frac{\underline{V_s}}{\underline{V_e}}$, $G = |\underline{H}|$, $\varphi = \arg \underline{H}$. Coupure : $G = \frac{G_{\max}}{\sqrt{2}}$. Filtre RC : $f_c = \frac{1}{2\pi RC}$ et $\varphi(f_c) = -45°$.`,
      workedExample: {
        title: 'Lire un filtre RC',
        statement: r`Un filtre RC a $R = 3{,}3\ \text{k}\Omega$ et $C = 22\ \text{nF}$. On applique une sinusoïde de 4 V d’amplitude à la fréquence de coupure. Calculer $f_c$, puis l’amplitude et le déphasage de la sortie.`,
        methodSteps: [
          r`$f_c = \frac{1}{2\pi \times 3\,300 \times 22 \times 10^{-9}} = \frac{1}{4{,}56 \times 10^{-4}} \approx 2\,190\ \text{Hz}$.`,
          r`À $f_c$ : $G = \frac{1}{\sqrt{2}}$, donc $V_s = \frac{4}{\sqrt{2}} \approx 2{,}83\ \text{V}$.`,
          r`À $f_c$ : $\varphi = -\arctan 1 = -45°$ ; la sortie est en retard d’un huitième de période.`,
        ],
        conclusion: r`$f_c \approx 2{,}19\ \text{kHz}$, sortie de 2,83 V d’amplitude, en retard de 45°.`,
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Fonction de transfert',
          stepTitle: 'Gain et déphasage',
          paragraphText:
            r`$\underline{H}(j\omega) = \frac{\underline{V_s}}{\underline{V_e}}$ : rapport complexe sortie / entrée.` + '\n' +
            r`• **Gain** : $G = |\underline{H}| = \frac{V_{s,\max}}{V_{e,\max}}$.` + '\n' +
            r`• **Déphasage** : $\varphi = \arg \underline{H} = \varphi_s - \varphi_e$.` + '\n' +
            r`Les deux dépendent de la fréquence : c’est ce qui fait un filtre.`,
          exercise: qcm(
            `${C2}_p3_q1`,
            r`À une certaine fréquence, un filtre reçoit une sinusoïde de 6 V d’amplitude et délivre une sinusoïde de 1,5 V d’amplitude. Que vaut son gain $G$ à cette fréquence ?`,
            ['0,25', '4', '7,5', '4,5'],
            0,
            r`$G = \frac{V_{s,\max}}{V_{e,\max}} = \frac{1{,}5}{6} = 0{,}25$.`,
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Filtre RC',
          stepTitle: 'Calculer H par le diviseur de tension',
          paragraphText:
            r`Sortie aux bornes de $C$, en série avec $R$ :` + '\n' +
            r`$\underline{H} = \frac{Z_C}{R + Z_C} = \frac{1}{1 + jRC\omega} = \frac{1}{1 + j\frac{f}{f_c}}$.` + '\n' +
            r`• Gain : $G = \frac{1}{\sqrt{1 + (f/f_c)^2}}$.` + '\n' +
            r`• Déphasage : $\varphi = -\arctan\frac{f}{f_c}$.`,
          formula: { name: 'Fréquence de coupure du RC', formula: r`f_c = \frac{1}{2\pi R C}` },
          visualSchema: FIG.rc,
          exercise: qcm(
            `${C2}_p3_q2`,
            r`Un filtre RC passe-bas utilise $R = 10\ \text{k}\Omega$ et $C = 10\ \text{nF}$. Quelle est sa fréquence de coupure ?`,
            [r`$1{,}59\ \text{kHz}$`, r`$10\ \text{kHz}$`, r`$159\ \text{Hz}$`, r`$628\ \text{Hz}$`],
            0,
            r`$f_c = \frac{1}{2\pi RC} = \frac{1}{2\pi \times 10^4 \times 10^{-8}} = \frac{1}{6{,}28 \times 10^{-4}} \approx 1\,592\ \text{Hz}$.`,
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Fréquence de coupure',
          stepTitle: 'Gain divisé par √2 à la coupure',
          paragraphText:
            r`À la **fréquence de coupure**, $G = \frac{G_{\max}}{\sqrt{2}}$ : la puissance transmise est divisée par deux (− 3 dB).` + '\n' +
            r`• Filtre RC : $G(f_c) = 0{,}707$ et $\varphi(f_c) = -45°$.` + '\n' +
            r`• Exemple : $R = 1{,}6\ \text{k}\Omega$, $C = 100\ \text{nF}$ donnent $f_c \approx 995\ \text{Hz}$.`,
          visualSchema: FIG.tableRc,
          exercise: qcm(
            `${C2}_p3_q3`,
            r`On applique à un filtre RC passe-bas une sinusoïde de 10 V d’amplitude, exactement à sa fréquence de coupure. Quelle est l’amplitude de la sortie ?`,
            [r`$7{,}07\ \text{V}$`, r`$5\ \text{V}$`, r`$10\ \text{V}$`, r`$3\ \text{V}$`],
            0,
            r`À la coupure, $G = \frac{1}{\sqrt{2}}$ : $V_s = \frac{10}{\sqrt{2}} \approx 7{,}07\ \text{V}$. Le piège est de répondre 5 V : c’est la puissance, pas la tension, qui est divisée par deux.`,
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Comportement asymptotique',
          stepTitle: 'Reconnaître la nature du filtre par les limites',
          paragraphText:
            r`On calcule $\underline{H}$ quand $f \to 0$ et quand $f \to \infty$ :` + '\n' +
            r`• $G(0) = 1$ et $G(\infty) = 0$ : **passe-bas** ;` + '\n' +
            r`• $G(0) = 0$ et $G(\infty) = 1$ : **passe-haut** ;` + '\n' +
            r`• $G(0) = G(\infty) = 0$ avec un maximum entre les deux : **passe-bande**.`,
          exercise: qcm(
            `${C2}_p3_q4`,
            r`Un filtre a pour fonction de transfert $\underline{H} = \frac{j\frac{f}{f_0}}{1 + j\frac{f}{f_0}}$. Quelle est sa nature ?`,
            ['Passe-haut', 'Passe-bas', 'Passe-bande', 'Coupe-bande'],
            0,
            r`Quand $f \to 0$, le numérateur tend vers 0 : $G \to 0$. Quand $f \to \infty$, $\underline{H} \to 1$. Les basses fréquences sont coupées, les hautes passent : passe-haut.`,
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Unités',
          stepTitle: 'Les préfixes dans le calcul de fc',
          paragraphText:
            r`L’erreur la plus fréquente dans $f_c = \frac{1}{2\pi RC}$ est un préfixe mal converti.` + '\n' +
            r`• $1\ \text{nF} = 10^{-9}\ \text{F}$, $1\ \mu\text{F} = 10^{-6}\ \text{F}$, $1\ \text{k}\Omega = 10^3\,\Omega$.` + '\n' +
            r`• Ordre de grandeur utile : $1\ \text{k}\Omega$ et $1\ \mu\text{F}$ donnent $RC = 1\ \text{ms}$ et $f_c \approx 159\ \text{Hz}$.`,
          exercise: qcm(
            `${C2}_p3_q5`,
            r`Un filtre RC a $R = 2\ \text{k}\Omega$ et $C = 0{,}5\ \mu\text{F}$. Quelle est sa constante de temps $RC$ ?`,
            [r`$1\ \text{ms}$`, r`$1\ \text{s}$`, r`$1\ \mu\text{s}$`, r`$4\ \text{ms}$`],
            0,
            r`$RC = 2 \times 10^3 \times 0{,}5 \times 10^{-6} = 10^{-3}\ \text{s} = 1\ \text{ms}$, d’où $f_c = \frac{1}{2\pi \times 10^{-3}} \approx 159\ \text{Hz}$.`,
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'exemple',
          stepBadge: 'Exemple',
          stepTheme: 'Déphasage du RC',
          stepTitle: 'Calculer le déphasage à une fréquence donnée',
          paragraphText:
            r`$\varphi = -\arctan\frac{f}{f_c}$ pour le RC passe-bas :` + '\n' +
            r`• $f = \frac{f_c}{10}$ : $\varphi \approx -5{,}7°$ ;` + '\n' +
            r`• $f = f_c$ : $\varphi = -45°$ ;` + '\n' +
            r`• $f = 10 f_c$ : $\varphi \approx -84{,}3°$.` + '\n' +
            r`Le déphasage tend vers − 90° sans jamais l’atteindre.`,
          exercise: qcm(
            `${C2}_p3_q6`,
            r`Un filtre RC passe-bas a une fréquence de coupure $f_c = 2\ \text{kHz}$. Quel est le déphasage de la sortie à $f = 2\ \text{kHz}$ ?`,
            [r`$-45°$`, r`$-90°$`, r`$0°$`, r`$+45°$`],
            0,
            r`À la fréquence de coupure, $\frac{f}{f_c} = 1$ et $\varphi = -\arctan 1 = -45°$, quelles que soient les valeurs de R et C.`,
          ),
        },
        relierStep(
          7,
          'la fonction de transfert',
          'Associe chaque grandeur à sa définition.',
          relier(
            `${C2}_p3_q7`,
            'Relie chaque grandeur à ce qu’elle désigne.',
            [
              ['Gain', 'module de H'],
              ['Déphasage', 'argument de H'],
              ['Fréquence de coupure', 'gain maximal divisé par √2'],
              ['fc du filtre RC', '1 / (2πRC)'],
            ],
            'Gain et déphasage décrivent entièrement le filtre à chaque fréquence.',
          ),
        ),
      ],
    }),
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C2}_p4`,
      order: 4,
      title: 'Décibels et diagramme de Bode',
      summary: 'Exprimer un gain en décibels, additionner les gains d’une chaîne, et tracer le diagramme de Bode asymptotique d’un filtre du premier ordre.',
      conceptExplanation: r`Le gain s’exprime souvent en **décibels** : $G_{\text{dB}} = 20 \log G$. Valeurs à connaître : un gain de 10 vaut + 20 dB, un gain de 2 vaut + 6 dB, un gain de 1 vaut 0 dB, un gain de $\frac{1}{\sqrt{2}}$ vaut − 3 dB, un gain de 0,1 vaut − 20 dB. Intérêt majeur : pour des étages en **cascade**, les gains se multiplient, donc les décibels **s’additionnent**.

Pour un rapport de **puissances**, on utilise $10 \log \frac{P_2}{P_1}$ : diviser une puissance par deux, c’est − 3 dB. Les télécoms utilisent aussi des niveaux absolus : le **dBm** ($10 \log \frac{P}{1\ \text{mW}}$) et le **dBV** ($20 \log \frac{V}{1\ \text{V}}$).

Le **diagramme de Bode** trace $G_{\text{dB}}$ et $\varphi$ en fonction de la fréquence, sur une échelle **logarithmique** : chaque **décade** (facteur 10) occupe la même largeur ; une **octave** est un facteur 2.

Pour le passe-bas du premier ordre, on trace d’abord les **asymptotes** : 0 dB et 0° pour $f \ll f_c$ ; une droite de pente **− 20 dB par décade** (soit − 6 dB par octave) et − 90° pour $f \gg f_c$. Les deux droites se coupent à $f_c$, où la courbe réelle passe 3 dB en dessous. Pour la phase, l’approximation par trois segments (0° jusqu’à $\frac{f_c}{10}$, − 90° après $10 f_c$, une droite entre les deux) fait une erreur maximale de 5,7°.`,
      keyRule: r`$G_{\text{dB}} = 20 \log G$ ; en cascade, les dB s’additionnent. Premier ordre : − 20 dB par décade (− 6 dB par octave) après $f_c$, − 3 dB à $f_c$.`,
      workedExample: {
        title: 'Bilan d’une chaîne de réception',
        statement: r`Un signal traverse un câble qui atténue de 8 dB, un amplificateur de gain en tension 50, puis un filtre RC passe-bas utilisé à $f = 10 f_c$. Quel est le gain total en dB ?`,
        methodSteps: [
          r`Amplificateur : $20 \log 50 \approx 34\ \text{dB}$.`,
          r`Filtre à $10 f_c$ : $G = \frac{1}{\sqrt{1 + 100}} \approx 0{,}0995$, soit environ − 20 dB.`,
          r`Total : $-8 + 34 - 20 = 6\ \text{dB}$.`,
        ],
        conclusion: 'Le gain total vaut environ + 6 dB, c’est-à-dire une amplitude multipliée par 2 : les décibels transforment les produits en sommes.',
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Décibel',
          stepTitle: 'Le gain en décibels',
          paragraphText:
            r`$G_{\text{dB}} = 20 \log G$ (logarithme décimal).` + '\n' +
            r`• $G > 1$ (amplification) : dB positifs ; $G < 1$ (atténuation) : dB négatifs.` + '\n' +
            r`• Valeurs repères : $\times 10$ → + 20 dB, $\times 2$ → + 6 dB, $\div \sqrt{2}$ → − 3 dB.`,
          formula: { name: 'Gain en décibels', formula: r`G_{\text{dB}} = 20 \log_{10} G` },
          visualSchema: FIG.decibels,
          exercise: qcm(
            `${C2}_p4_q1`,
            'Un amplificateur multiplie l’amplitude de la tension par 1 000. Quel est son gain en décibels ?',
            ['60 dB', '30 dB', '1 000 dB', '3 dB'],
            0,
            r`$20 \log 1\,000 = 20 \times 3 = 60\ \text{dB}$. Le piège est 30 dB, qui correspond à $10 \log$ (rapport de puissances).`,
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Cascade',
          stepTitle: 'En cascade, les décibels s’additionnent',
          paragraphText:
            r`Pour des étages en cascade, $G = G_1 \times G_2$, donc $G_{\text{dB}} = G_{1,\text{dB}} + G_{2,\text{dB}}$.` + '\n' +
            r`• Exemple : un amplificateur de + 40 dB suivi d’un câble de − 12 dB donne + 28 dB.` + '\n' +
            r`On fait des bilans de liaison par simples additions.`,
          exercise: qcm(
            `${C2}_p4_q2`,
            'Un signal traverse un amplificateur de + 26 dB puis un filtre qui atténue de 9 dB. Quel est le gain total ?',
            ['+ 17 dB', '+ 35 dB', '− 234 dB', '+ 2,9 dB'],
            0,
            'Les gains en dB s’additionnent : 26 + (− 9) = + 17 dB.',
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Puissance et niveaux',
          stepTitle: '10 log pour les puissances, dBm et dBV',
          paragraphText:
            r`• Rapport de **puissances** : $10 \log \frac{P_2}{P_1}$ (une puissance divisée par 2 : − 3 dB).` + '\n' +
            r`• **dBm** : niveau de puissance par rapport à 1 mW ; 1 mW = 0 dBm.` + '\n' +
            r`• **dBV** : niveau de tension par rapport à 1 V ; 1 V = 0 dBV.` + '\n' +
            r`On ne mélange jamais $10 \log$ et $20 \log$ pour une même grandeur.`,
          exercise: qcm(
            `${C2}_p4_q3`,
            'Un émetteur Wi-Fi rayonne une puissance de 100 mW. Quel est ce niveau en dBm ?',
            ['20 dBm', '40 dBm', '100 dBm', '10 dBm'],
            0,
            r`$10 \log \frac{100\ \text{mW}}{1\ \text{mW}} = 10 \times 2 = 20\ \text{dBm}$ (on utilise $10 \log$ pour une puissance).`,
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Diagramme de Bode',
          stepTitle: 'Une échelle logarithmique en fréquence',
          paragraphText:
            r`Le **diagramme de Bode** trace $G_{\text{dB}}$ et $\varphi$ en fonction de $f$ sur une échelle **logarithmique**.` + '\n' +
            r`• Une **décade** (fréquence $\times 10$) a toujours la même largeur.` + '\n' +
            r`• Une **octave** est une fréquence $\times 2$.` + '\n' +
            r`On voit ainsi d’un coup d’œil le comportement sur plusieurs décades.`,
          exercise: trou(
            `${C2}_p4_q4`,
            'Sur un diagramme de Bode, passer de 300 Hz à 3 000 Hz correspond à une ___.',
            ['décade', 'octave', 'demi-octave', 'période'],
            0,
            'La fréquence est multipliée par 10 : c’est une décade. Une octave serait un facteur 2 (300 Hz → 600 Hz).',
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Asymptotes',
          stepTitle: 'Tracer le Bode d’un passe-bas du premier ordre',
          paragraphText:
            r`1. $f \ll f_c$ : asymptote horizontale à 0 dB ; phase 0°.` + '\n' +
            r`2. $f \gg f_c$ : droite de pente **− 20 dB par décade** (− 6 dB par octave) ; phase − 90°.` + '\n' +
            r`3. Les asymptotes se coupent à $f_c$ ; la courbe réelle y passe à **− 3 dB** et la phase à − 45°.`,
          visualSchema: FIG.bodeRc,
          exercise: qcm(
            `${C2}_p4_q5`,
            r`Un filtre passe-bas du premier ordre a une fréquence de coupure de 500 Hz. Que vaut environ son gain à 50 kHz ?`,
            ['− 40 dB', '− 20 dB', '− 3 dB', '− 100 dB'],
            0,
            r`50 kHz, c’est deux décades au-dessus de 500 Hz : $2 \times (-20) = -40\ \text{dB}$, soit une amplitude divisée par 100.`,
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Lecture du Bode',
          stepTitle: 'La courbe réelle n’est pas sur les asymptotes',
          paragraphText:
            r`• À $f_c$, l’asymptote indique 0 dB mais le gain réel vaut **− 3 dB**.` + '\n' +
            r`• Une décade après $f_c$, les deux sont presque confondus (− 20 dB).` + '\n' +
            r`• Pour la phase, le tracé en trois segments s’écarte au plus de 5,7° de la courbe réelle.` + '\n' +
            r`On lit $f_c$ là où la courbe réelle est 3 dB sous le plateau.`,
          exercise: vraiFaux(
            `${C2}_p4_q6`,
            r`Vrai ou faux : sur le Bode réel d’un passe-bas du premier ordre de gain maximal 0 dB, le gain à la fréquence de coupure vaut 0 dB.`,
            false,
            r`Faux : 0 dB est la valeur de l’asymptote. Le gain réel à $f_c$ vaut $20 \log \frac{1}{\sqrt{2}} \approx -3\ \text{dB}$.`,
          ),
        },
        relierStep(
          7,
          'les décibels',
          'Associe chaque gain à sa valeur en décibels.',
          relier(
            `${C2}_p4_q7`,
            'Relie chaque situation à sa valeur en dB.',
            [
              ['Amplitude × 10', '+ 20 dB'],
              ['Amplitude ÷ √2', '− 3 dB'],
              ['Pente d’un premier ordre', '− 20 dB par décade'],
              ['Puissance de 1 mW', '0 dBm'],
            ],
            'Ces quelques valeurs suffisent pour lire et tracer la plupart des diagrammes de Bode.',
          ),
        ),
      ],
    }),
  ],
};
