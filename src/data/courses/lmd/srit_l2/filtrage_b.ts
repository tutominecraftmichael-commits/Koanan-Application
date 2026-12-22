import type { CurriculumChapter } from '../../../../lib/curriculum/types';
import { makePoint, qcm, relier, relierStep, trou, vraiFaux } from '../entd_l2/_helpers';
import { bode, cAdd, chaines, circuit, courbe, cDiv, cMul, cx, processus, relation, TRANSFERT, type Cx } from './_figures';

const r = String.raw;
const C3 = 'lmd_srit_l2_filtrage_ch3';
const C4 = 'lmd_srit_l2_filtrage_ch4';
const SOURCE = 'SRIT L2 — Électronique analogique et filtrage';

// Deux cellules RC identiques en cascade (la seconde charge la première) et version « naïve » sans effet de charge.
const cascadeReelle = (x: number): Cx => cDiv(cx(1), cx(1 - x * x, 3 * x));
const cascadeNaive = (x: number): Cx => cMul(TRANSFERT.pb1(x), TRANSFERT.pb1(x));
const cascadeDix = (x: number): Cx => cDiv(cx(1), cx(1 - x * x, 2.1 * x));

// Passe-bande téléphonique : CR (5,1 kΩ ; 100 nF) puis RC (47 kΩ ; 1 nF), x = f / 1 kHz.
const telephone = (x: number): Cx => {
  const w = 2 * Math.PI * 1000 * x;
  const t1 = 5100 * 100e-9;
  const t2 = 47000 * 1e-9;
  const a = cAdd(cMul(cAdd(cx(1), cDiv(cx(1), cx(0, w * t1))), cx(1, w * t2)), cx(1e-9 / 100e-9));
  return cDiv(cx(1), a);
};
const ordre = (n: number) => (x: number): Cx => {
  let h: Cx = cx(1);
  for (let i = 0; i < n; i++) h = cMul(h, TRANSFERT.pb1(x));
  return h;
};
const hertz = (d: number) => ['10 Hz', '100 Hz', '1 kHz', '10 kHz', '100 kHz'][d + 2] || '';

const FIG = {
  // ---- Chapitre 3 ----
  methode: processus('Étudier un filtre du premier ordre en quatre étapes', 'La nature, le gain de la bande passante et la coupure se lisent sans long calcul.', {
    direction: 'vertical',
    steps: [
      { label: '1. Basse fréquence : C ouvert, L = fil → H(0)', kind: 'start', color: 'blue' },
      { label: '2. Haute fréquence : C = fil, L ouverte → H(∞)', kind: 'process', color: 'violet' },
      { label: '3. Constante de temps τ = Req·C ou L / Req', kind: 'process', color: 'orange' },
      { label: '4. Forme canonique et fc = 1 / (2πτ)', kind: 'end', color: 'green' },
    ],
  }),
  rl: circuit('Le filtre RL passe-bas', 'La bobine en série laisse passer le continu et bloque les hautes fréquences ; la sortie est prise sur R.', {
    largeur: 340,
    hauteur: 165,
    elems: [
      { k: 'L', a: [40, 45], b: [190, 45], label: 'L' },
      { k: 'R', a: [190, 45], b: [190, 125], label: 'R' },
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
      { k: 'texte', x: 170, y: 155, s: 'H = 1 / (1 + jLω / R) ; fc = R / (2πL)', color: 'violet', size: 10.5 },
    ],
  }),
  charge: circuit('Le filtre RC chargé par une résistance', 'R2 en parallèle sur C : le gain baisse et la coupure monte.', {
    largeur: 360,
    hauteur: 170,
    elems: [
      { k: 'R', a: [40, 45], b: [170, 45], label: 'R1' },
      { k: 'C', a: [170, 45], b: [170, 125], label: 'C' },
      { k: 'fil', pts: [[170, 45], [250, 45]] },
      { k: 'R', a: [250, 45], b: [250, 125], label: 'R2', cote: -1 },
      { k: 'fil', pts: [[250, 45], [320, 45]] },
      { k: 'fil', pts: [[40, 125], [320, 125]] },
      { k: 'noeud', x: 170, y: 45 },
      { k: 'noeud', x: 250, y: 45 },
      { k: 'noeud', x: 170, y: 125 },
      { k: 'noeud', x: 250, y: 125 },
      { k: 'borne', x: 40, y: 45 },
      { k: 'borne', x: 40, y: 125 },
      { k: 'borne', x: 320, y: 45 },
      { k: 'borne', x: 320, y: 125 },
      { k: 'tension', x: 62, y1: 118, y2: 54, label: 'Ve', droite: true },
      { k: 'tension', x: 300, y1: 118, y2: 54, label: 'Vs' },
      { k: 'texte', x: 180, y: 158, s: 'H0 = R2 / (R1 + R2) ; Req = R1 // R2 ; fc = 1 / (2π·Req·C)', color: 'violet', size: 10 },
    ],
  }),
  quatre: chaines(
    'Les quatre cellules du premier ordre',
    'Un condensateur sur la sortie ou une bobine en série : passe-bas. L’inverse : passe-haut.',
    ['Cellule', 'Sortie prise sur', 'Nature', 'fc'],
    [
      ['R en série, C', 'le condensateur', 'passe-bas', '1 / (2πRC)'],
      ['C en série, R', 'la résistance', 'passe-haut', '1 / (2πRC)'],
      ['L en série, R', 'la résistance', 'passe-bas', 'R / (2πL)'],
      ['R en série, L', 'la bobine', 'passe-haut', 'R / (2πL)'],
    ],
    ['slate', 'slate', 'blue', 'green'],
  ),
  cr: circuit('Le filtre CR passe-haut', 'Le condensateur en série bloque le continu ; la sortie est prise sur R.', {
    largeur: 340,
    hauteur: 165,
    elems: [
      { k: 'C', a: [40, 45], b: [190, 45], label: 'C' },
      { k: 'R', a: [190, 45], b: [190, 125], label: 'R' },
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
      { k: 'texte', x: 170, y: 155, s: 'H = jRCω / (1 + jRCω) ; fc = 1 / (2πRC)', color: 'violet', size: 10.5 },
    ],
  }),
  bodeCr: bode(
    'Diagramme de Bode du filtre CR passe-haut',
    'Gain : + 20 dB par décade puis 0 dB ; − 3 dB à fc. Phase : de + 90° à 0°, + 45° à fc.',
    {
      H: TRANSFERT.ph1,
      gain: { min: -40, max: 5, pas: 10 },
      phase: { min: 0, max: 90, pas: 45 },
      asymGain: [[[-2, -40], [0, 0], [2, 0]]],
      asymPhase: [[[-2, 90], [-1, 90], [1, 0], [2, 0]]],
      reperes: [{ lx: 0, label: 'fc' }],
      points: [{ lx: 0, v: -3, label: '− 3 dB', dx: 8, dy: 14 }],
      f0: 'fc',
    },
  ),
  liaison: circuit('Le condensateur de liaison', 'C et l’impédance d’entrée Ze de l’étage suivant forment un passe-haut qui bloque le continu.', {
    hauteur: 170,
    elems: [
      { k: 'boite', x: 70, y: 85, w: 100, h: 80, label: 'Étage 1', sub: '2,5 V + signal' },
      { k: 'C', a: [120, 55], b: [250, 55], label: 'C' },
      { k: 'fil', pts: [[120, 115], [320, 115]] },
      { k: 'fil', pts: [[250, 55], [320, 55]] },
      { k: 'R', a: [250, 55], b: [250, 115], label: 'Ze' },
      { k: 'noeud', x: 250, y: 55 },
      { k: 'noeud', x: 250, y: 115 },
      { k: 'boite', x: 370, y: 85, w: 100, h: 80, label: 'Étage 2', sub: 'signal seul' },
      { k: 'texte', x: 185, y: 150, s: 'fc = 1 / (2π·Ze·C) : 1 µF et 10 kΩ donnent 15,9 Hz', color: 'violet', size: 10.5 },
    ],
  }),
  indicielle: courbe(
    'Réponse d’un filtre RC à un échelon de tension',
    'vs(t) = E (1 − e^(−t/τ)) : 63 % à τ, 95 % à 3τ, 99,3 % à 5τ (temps en multiples de τ).',
    {
      xMin: 0, xMax: 6, yMin: 0, yMax: 1.1, xStep: 1, yStep: 0.2, xLabel: 't / τ', yLabel: 'vs / E',
      curves: [
        { label: 'vs / E', color: 'blue', pieces: [{ expr: '1-exp(-x)', from: 0, to: 6 }] },
        { label: 'tangente à l’origine', color: 'orange', pieces: [{ expr: 'x', from: 0, to: 1 }] },
      ],
      points: [
        { x: 1, y: 0.632, label: '63 %', color: 'orange' },
        { x: 3, y: 0.95, label: '95 %', color: 'violet' },
        { x: 5, y: 0.993, label: '99,3 %', color: 'green' },
      ],
    },
  ),
  series: relation(
    'Les séries normalisées de composants',
    'On choisit d’abord C (peu de valeurs disponibles), puis R dans une série plus fine.',
    ['Série', 'Valeurs par décade', 'Usage'],
    [
      ['E6', '1 ; 1,5 ; 2,2 ; 3,3 ; 4,7 ; 6,8', 'condensateurs (± 10 à 20 %)'],
      ['E12', 'E6 + 1,2 ; 1,8 ; 2,7 ; 3,9 ; 5,6 ; 8,2', 'résistances (± 10 %)'],
      ['E24', '24 valeurs (1,6 ; 3,0 ; 5,1…)', 'résistances (± 5 %)'],
    ],
  ),
  cascade: bode(
    'Deux cellules RC identiques en cascade',
    'La seconde cellule charge la première : la coupure réelle (bleu, 0,374 f0) est bien plus basse que le calcul naïf (orange, 0,644 f0).',
    {
      H: cascadeReelle,
      decades: [-2, 2],
      gain: { min: -80, max: 5, pas: 20 },
      reperes: [{ lx: Math.log10(0.374), label: '0,374 f₀' }],
      autres: [
        { H: cascadeNaive, color: 'orange', label: 'sans effet de charge' },
        { H: cascadeDix, color: 'green', label: 'R2 = 10 R1' },
      ],
      legende: 'cellules identiques',
    },
  ),
  telephone: circuit('Le passe-bande téléphonique passif', 'Un passe-haut CR (312 Hz) suivi d’un passe-bas RC (3 386 Hz), la seconde cellule ayant une impédance environ dix fois plus grande.', {
    hauteur: 170,
    elems: [
      { k: 'C', a: [30, 45], b: [130, 45], label: 'C1 = 100 nF' },
      { k: 'R', a: [130, 45], b: [130, 125], label: 'R1 = 5,1 kΩ' },
      { k: 'R', a: [130, 45], b: [300, 45], label: 'R2 = 47 kΩ' },
      { k: 'C', a: [300, 45], b: [300, 125], label: 'C2 = 1 nF' },
      { k: 'fil', pts: [[300, 45], [410, 45]] },
      { k: 'fil', pts: [[30, 125], [410, 125]] },
      { k: 'noeud', x: 130, y: 45 },
      { k: 'noeud', x: 300, y: 45 },
      { k: 'noeud', x: 130, y: 125 },
      { k: 'noeud', x: 300, y: 125 },
      { k: 'borne', x: 30, y: 45 },
      { k: 'borne', x: 30, y: 125 },
      { k: 'borne', x: 410, y: 45 },
      { k: 'borne', x: 410, y: 125 },
      { k: 'texte', x: 80, y: 158, s: 'passe-haut : 312 Hz', color: 'violet', size: 10.5 },
      { k: 'texte', x: 300, y: 158, s: 'passe-bas : 3 386 Hz', color: 'violet', size: 10.5 },
    ],
  }),
  bodeTel: bode(
    'Gain du passe-bande téléphonique',
    'Bande passante d’environ 300 à 3 400 Hz ; le ronflement à 50 Hz n’est atténué que d’environ 16 dB.',
    {
      H: telephone,
      decades: [-2, 2],
      gain: { min: -40, max: 5, pas: 10 },
      reperes: [{ lx: Math.log10(0.312), label: '312 Hz' }, { lx: Math.log10(3.386), label: '3 386 Hz' }],
      points: [{ lx: Math.log10(0.05), v: 20 * Math.log10(Math.hypot(...telephone(0.05))), label: '50 Hz', dx: 6, dy: 14 }],
      etiquette: hertz,
    },
  ),
  ordres: bode(
    'La pente dépend de l’ordre du filtre',
    'Après la coupure : − 20 dB par décade au premier ordre, − 40 au deuxième, − 60 au troisième.',
    {
      H: ordre(1),
      decades: [-1, 1.5],
      gain: { min: -100, max: 5, pas: 20 },
      legende: 'ordre 1',
      autres: [
        { H: ordre(2), color: 'violet', label: 'ordre 2' },
        { H: ordre(3), color: 'orange', label: 'ordre 3' },
      ],
      f0: 'fc',
    },
  ),
  limites: chaines(
    'Les limites des filtres passifs',
    'Ces limites justifient les filtres actifs, à amplificateur opérationnel.',
    ['Limite', 'Conséquence'],
    [
      ['Gain au plus égal à 1', 'aucune amplification possible'],
      ['Effet de charge', 'la coupure dépend de ce qu’on branche'],
      ['Pente de 20 dB par décade et par ordre', 'il faut beaucoup de cellules\npour un filtre sélectif'],
      ['Bobines encombrantes', 'difficiles en basse fréquence\net sur circuit imprimé'],
    ],
    ['orange', 'slate'],
  ),

  // ---- Chapitre 4 ----
  rlc: circuit('Le circuit RLC série, sortie sur le condensateur', 'Un filtre passe-bas du deuxième ordre.', {
    largeur: 360,
    hauteur: 165,
    elems: [
      { k: 'R', a: [40, 45], b: [130, 45], label: 'R' },
      { k: 'L', a: [130, 45], b: [230, 45], label: 'L' },
      { k: 'C', a: [230, 45], b: [230, 125], label: 'C' },
      { k: 'fil', pts: [[230, 45], [320, 45]] },
      { k: 'fil', pts: [[40, 125], [320, 125]] },
      { k: 'noeud', x: 230, y: 45 },
      { k: 'noeud', x: 230, y: 125 },
      { k: 'borne', x: 40, y: 45 },
      { k: 'borne', x: 40, y: 125 },
      { k: 'borne', x: 320, y: 45 },
      { k: 'borne', x: 320, y: 125 },
      { k: 'tension', x: 62, y1: 118, y2: 54, label: 'Ve', droite: true },
      { k: 'tension', x: 298, y1: 118, y2: 54, label: 'Vs' },
      { k: 'texte', x: 180, y: 155, s: 'H = 1 / (1 − LCω² + jRCω)', color: 'violet', size: 10.5 },
    ],
  }),
  bodePb2: bode(
    'Bode du passe-bas du deuxième ordre (m = 0,2)',
    'Gain : 0 dB puis − 40 dB par décade ; au voisinage de f0, une surtension. Phase : de 0° à − 180°, − 90° à f0.',
    {
      H: TRANSFERT.pb2(0.2),
      decades: [-2, 1.5],
      gain: { min: -75, max: 15, pas: 15 },
      phase: { min: -180, max: 0, pas: 90 },
      asymGain: [[[-2, 0], [0, 0], [1.5, -60]]],
      asymPhase: [[[-2, 0], [0, 0], [0, -180], [1.5, -180]]],
      reperes: [{ lx: 0, label: 'f₀' }],
      points: [{ lx: 0, v: 20 * Math.log10(2.5), label: '20 log Q', dx: -62, dy: -4 }],
    },
  ),
  amortissement: bode(
    'Influence du coefficient d’amortissement m',
    'm = 0,1 : forte résonance ; m = 0,707 : la réponse la plus plate (Butterworth) ; m = 1,5 : coupure très arrondie.',
    {
      H: TRANSFERT.pb2(0.707),
      decades: [-1, 1],
      gain: { min: -40, max: 15, pas: 10 },
      legende: 'm = 0,707',
      autres: [
        { H: TRANSFERT.pb2(0.1), color: 'red', label: 'm = 0,1' },
        { H: TRANSFERT.pb2(1.5), color: 'orange', label: 'm = 1,5' },
      ],
      reperes: [{ lx: 0, label: '' }],
    },
  ),
  regimes: chaines(
    'Le coefficient d’amortissement en un coup d’œil',
    'm = 1 / (2Q). La réponse à un échelon et la courbe de gain dépendent de m.',
    ['m (Q = 1 / 2m)', 'Gain près de f0', 'Réponse à un échelon'],
    [
      ['m < 0,707', 'pic de résonance', 'oscillations\namorties'],
      ['m = 0,707', 'le plus plat,\n− 3 dB à f0', 'dépassement\nde 4 %'],
      ['m = 1', 'pas de pic', 'critique : rapide,\nsans dépassement'],
      ['m > 1', 'coupure arrondie', 'apériodique, lent'],
    ],
    ['violet', 'blue', 'orange'],
  ),
  bandeRlc: circuit('Le RLC série, sortie sur la résistance', 'Un filtre passe-bande : à f0, L et C se compensent et tout passe.', {
    largeur: 360,
    hauteur: 165,
    elems: [
      { k: 'L', a: [40, 45], b: [130, 45], label: 'L' },
      { k: 'C', a: [130, 45], b: [230, 45], label: 'C' },
      { k: 'R', a: [230, 45], b: [230, 125], label: 'R' },
      { k: 'fil', pts: [[230, 45], [320, 45]] },
      { k: 'fil', pts: [[40, 125], [320, 125]] },
      { k: 'noeud', x: 230, y: 45 },
      { k: 'noeud', x: 230, y: 125 },
      { k: 'borne', x: 40, y: 45 },
      { k: 'borne', x: 40, y: 125 },
      { k: 'borne', x: 320, y: 45 },
      { k: 'borne', x: 320, y: 125 },
      { k: 'tension', x: 62, y1: 118, y2: 54, label: 'Ve', droite: true },
      { k: 'tension', x: 298, y1: 118, y2: 54, label: 'Vs' },
      { k: 'texte', x: 180, y: 155, s: 'H = 1 / (1 + jQ(x − 1/x)) avec x = f / f0', color: 'violet', size: 10.5 },
    ],
  }),
  bodeBande: bode(
    'Bode du passe-bande du deuxième ordre (Q = 2)',
    'Gain maximal 0 dB à f0, pentes ± 20 dB par décade ; bande passante Δf = f0 / Q. Phase : de + 90° à − 90°, 0° à f0.',
    {
      H: TRANSFERT.bp2(2),
      gain: { min: -40, max: 5, pas: 10 },
      phase: { min: -90, max: 90, pas: 45 },
      reperes: [{ lx: Math.log10(0.781), label: '' }, { lx: Math.log10(1.281), label: '' }],
      points: [
        { lx: Math.log10(0.781), v: -3, label: 'fc1', dx: -30, dy: 4 },
        { lx: Math.log10(1.281), v: -3, label: 'fc2', dx: 8, dy: 4 },
      ],
    },
  ),
  sorties: chaines(
    'Un même RLC série, trois filtres',
    'Le choix du composant aux bornes duquel on prend la sortie fixe la nature du filtre.',
    ['Sortie sur', 'Nature', 'Comportement'],
    [
      ['le condensateur', 'passe-bas', '0 dB puis\n− 40 dB par décade'],
      ['la résistance', 'passe-bande', 'maximum à f0,\nΔf = f0 / Q'],
      ['la bobine', 'passe-haut', '+ 40 dB par décade\npuis 0 dB'],
    ],
    ['slate', 'blue', 'green'],
  ),
};

export const FILTRAGE_CH3: CurriculumChapter = {
  id: C3,
  subjectId: 'lmd_filtrage_analogique',
  gradeLevel: 'lmd_srit_l2',
  order: 3,
  title: 'Chapitre 3 — Les filtres passifs du premier ordre',
  summary:
    'Étudier un filtre du premier ordre en quatre étapes, maîtriser les cellules RC, CR, RL et LR, relier réponse indicielle et fréquence de coupure, dimensionner avec des valeurs normalisées et mesurer les effets de charge d’une cascade.',
  contentVersion: 2,
  source: `${SOURCE}, chapitre II (filtres passifs du premier ordre)`,
  points: [
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C3}_p1`,
      order: 1,
      title: 'La méthode en quatre étapes et les filtres passe-bas',
      summary: 'Trouver la nature, le gain et la coupure d’un filtre du premier ordre sans long calcul, puis l’appliquer aux passe-bas RC, RL et RC chargé.',
      conceptExplanation: r`Un filtre du premier ordre contient un seul élément réactif (un condensateur ou une bobine). On l’étudie en **quatre étapes**.

1. **Basse fréquence** : on remplace le condensateur par un circuit ouvert et la bobine par un fil, et on lit $H(0)$.
2. **Haute fréquence** : condensateur = fil, bobine = circuit ouvert, on lit $H(\infty)$. Si $H(0) \neq 0$ et $H(\infty) = 0$, c’est un passe-bas ; l’inverse, un passe-haut (c’est la « règle du robinet »).
3. **Constante de temps** : $\tau = R_{\text{eq}} C$ (ou $\tau = \frac{L}{R_{\text{eq}}}$), où $R_{\text{eq}}$ est la résistance vue par l’élément réactif, **sources éteintes**.
4. **Forme canonique** : passe-bas $\underline{H} = \frac{H_0}{1 + j\frac{f}{f_c}}$ ou passe-haut $\underline{H} = H_\infty \frac{j\frac{f}{f_c}}{1 + j\frac{f}{f_c}}$, avec $f_c = \frac{1}{2\pi\tau}$.

Le **RC** (sortie sur C) et le **RL** (bobine en série, sortie sur R) sont des passe-bas : $f_c = \frac{1}{2\pi RC}$ et $f_c = \frac{R}{2\pi L}$ (100 Ω et 16 mH donnent 995 Hz, comme 1,6 kΩ et 100 nF).

Si l’on branche une résistance $R_2$ en sortie d’un RC, le gain de la bande passante devient $H_0 = \frac{R_2}{R_1 + R_2}$ et la résistance vue par C devient $R_1 /\!/ R_2$ : la coupure **monte**. Avec $R_1 = 1{,}6\ \text{k}\Omega$, $C = 100\ \text{nF}$ et $R_2 = 2{,}2\ \text{k}\Omega$ : $H_0 = 0{,}579$ (− 4,75 dB) et $f_c = 1\,718\ \text{Hz}$ au lieu de 995 Hz.`,
      keyRule: r`Quatre étapes : $H(0)$, $H(\infty)$, $\tau = R_{\text{eq}} C$ sources éteintes, forme canonique avec $f_c = \frac{1}{2\pi\tau}$. Une charge en sortie change le gain ET la coupure.`,
      workedExample: {
        title: 'Un RC passe-bas chargé',
        statement: r`Un filtre comporte $R_1 = 6{,}8\ \text{k}\Omega$ en série, puis $C = 47\ \text{nF}$ et $R_2 = 6{,}8\ \text{k}\Omega$ en parallèle sur la sortie. Donner sa nature, son gain en bande passante et sa fréquence de coupure.`,
        methodSteps: [
          r`Basse fréquence : C ouvert, il reste le diviseur $R_1$, $R_2$ : $H_0 = \frac{6{,}8}{13{,}6} = 0{,}5$ (− 6 dB). Haute fréquence : C court-circuite la sortie, $H(\infty) = 0$ : passe-bas.`,
          r`Résistance vue par C, source éteinte : $R_1 /\!/ R_2 = 3{,}4\ \text{k}\Omega$, donc $\tau = 3\,400 \times 47 \times 10^{-9} \approx 160\ \mu\text{s}$.`,
          r`$f_c = \frac{1}{2\pi\tau} = \frac{1}{2\pi \times 1{,}6 \times 10^{-4}} \approx 996\ \text{Hz}$.`,
        ],
        conclusion: r`Passe-bas de gain 0,5 (− 6 dB) et de coupure environ 1 kHz : sans $R_2$, la coupure aurait été deux fois plus basse (498 Hz).`,
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Quatre étapes',
          stepTitle: 'Étudier un filtre sans long calcul',
          paragraphText:
            r`1. $H(0)$ : condensateur ouvert, bobine = fil.` + '\n' +
            r`2. $H(\infty)$ : condensateur = fil, bobine ouverte. On en déduit la nature.` + '\n' +
            r`3. $\tau = R_{\text{eq}} C$ (ou $\frac{L}{R_{\text{eq}}}$), $R_{\text{eq}}$ vue par l’élément réactif, **sources éteintes**.` + '\n' +
            r`4. Forme canonique et $f_c = \frac{1}{2\pi\tau}$.`,
          visualSchema: FIG.methode,
          exercise: qcm(
            `${C3}_p1_q1`,
            'Pour calculer la constante de temps d’un filtre du premier ordre, comment obtient-on la résistance équivalente Req ?',
            ['C’est la résistance vue par le condensateur, sources éteintes', 'C’est la somme de toutes les résistances du montage', 'C’est la résistance de la charge seule', 'C’est la résistance vue par la source, condensateur retiré'],
            0,
            'On éteint les sources indépendantes (une source de tension devient un fil) et on calcule la résistance vue entre les bornes du condensateur (ou de la bobine).',
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Filtre RL',
          stepTitle: 'Le passe-bas RL',
          paragraphText:
            r`Bobine en série, sortie sur la résistance : $\underline{H} = \frac{R}{R + jL\omega} = \frac{1}{1 + j\frac{L\omega}{R}}$.` + '\n' +
            r`• $\tau = \frac{L}{R}$ et $f_c = \frac{R}{2\pi L}$.` + '\n' +
            r`• Exemple : $R = 100\,\Omega$, $L = 16\ \text{mH}$ donnent $f_c \approx 995\ \text{Hz}$.`,
          formula: { name: 'Coupure du RL', formula: r`f_c = \frac{R}{2\pi L}` },
          visualSchema: FIG.rl,
          exercise: qcm(
            `${C3}_p1_q2`,
            r`Un filtre passe-bas RL comporte une bobine $L = 10\ \text{mH}$ en série et une résistance de sortie $R = 470\,\Omega$. Quelle est sa fréquence de coupure ?`,
            [r`$7{,}48\ \text{kHz}$`, r`$47\ \text{kHz}$`, r`$748\ \text{Hz}$`, r`$34\ \text{Hz}$`],
            0,
            r`$f_c = \frac{R}{2\pi L} = \frac{470}{2\pi \times 0{,}01} = \frac{470}{0{,}0628} \approx 7\,480\ \text{Hz}$.`,
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'exemple',
          stepBadge: 'Exemple',
          stepTheme: 'RC chargé',
          stepTitle: 'Le filtre RC chargé par une résistance',
          paragraphText:
            r`$R_1$ en série, $C$ et $R_2$ en parallèle sur la sortie :` + '\n' +
            r`• $H_0 = \frac{R_2}{R_1 + R_2}$ (le diviseur résistif en basse fréquence) ;` + '\n' +
            r`• $\tau = (R_1 /\!/ R_2)\, C$.` + '\n' +
            r`• Exemple : $1{,}6\ \text{k}\Omega$, $100\ \text{nF}$, $2{,}2\ \text{k}\Omega$ : $H_0 = 0{,}579$ et $f_c = 1\,718\ \text{Hz}$.`,
          visualSchema: FIG.charge,
          exercise: qcm(
            `${C3}_p1_q3`,
            r`Un filtre RC a $R_1 = 10\ \text{k}\Omega$ en série et $C = 10\ \text{nF}$ en sortie ; on le charge par $R_2 = 10\ \text{k}\Omega$ en parallèle sur C. Quelle est sa nouvelle fréquence de coupure ?`,
            [r`$3{,}18\ \text{kHz}$`, r`$1{,}59\ \text{kHz}$`, r`$796\ \text{Hz}$`, r`$6{,}37\ \text{kHz}$`],
            0,
            r`Résistance vue par C : $10 /\!/ 10 = 5\ \text{k}\Omega$. $f_c = \frac{1}{2\pi \times 5\,000 \times 10^{-8}} \approx 3\,183\ \text{Hz}$, le double de la coupure sans charge.`,
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Effet de charge',
          stepTitle: 'Une charge modifie la coupure',
          paragraphText:
            r`• La formule $f_c = \frac{1}{2\pi RC}$ ne vaut que pour la cellule **seule** (sortie à vide).` + '\n' +
            r`• Une charge en sortie baisse le gain $H_0$ **et** déplace la coupure, car la résistance vue par C change.` + '\n' +
            r`• Toujours recalculer $R_{\text{eq}}$ avec la charge branchée.`,
          exercise: vraiFaux(
            `${C3}_p1_q4`,
            'Vrai ou faux : brancher une résistance de charge en sortie d’un filtre RC passe-bas ne change pas sa fréquence de coupure.',
            false,
            'Faux : la charge se met en parallèle sur C, la résistance vue par le condensateur diminue, donc τ diminue et la coupure monte (et le gain baisse).',
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Forme canonique',
          stepTitle: 'Lire H0 et fc dans la forme canonique',
          paragraphText:
            r`• Passe-bas : $\underline{H} = \frac{H_0}{1 + j\frac{f}{f_c}}$ ; gain en bande passante $H_0$.` + '\n' +
            r`• Passe-haut : $\underline{H} = H_\infty \frac{j\frac{f}{f_c}}{1 + j\frac{f}{f_c}}$.` + '\n' +
            r`Il faut que le « 1 » du dénominateur soit seul : on divise si besoin numérateur et dénominateur.`,
          exercise: qcm(
            `${C3}_p1_q5`,
            r`Un filtre a pour fonction de transfert $\underline{H} = \frac{0{,}5}{1 + j\frac{f}{2\,000}}$ ($f$ en hertz). Quelles sont ses caractéristiques ?`,
            ['Passe-bas, gain − 6 dB, coupure 2 kHz', 'Passe-haut, gain − 6 dB, coupure 2 kHz', 'Passe-bas, gain 0 dB, coupure 1 kHz', 'Passe-bas, gain + 6 dB, coupure 2 kHz'],
            0,
            r`Forme canonique du passe-bas avec $H_0 = 0{,}5$, soit $20 \log 0{,}5 \approx -6\ \text{dB}$, et $f_c = 2\,000\ \text{Hz}$.`,
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Règle du robinet',
          stepTitle: 'Reconnaître les quatre cellules',
          paragraphText:
            r`• R en série, sortie sur C : **passe-bas** (C court-circuite les hautes fréquences).` + '\n' +
            r`• C en série, sortie sur R : **passe-haut** (C bloque le continu).` + '\n' +
            r`• L en série, sortie sur R : **passe-bas**.` + '\n' +
            r`• R en série, sortie sur L : **passe-haut**.`,
          visualSchema: FIG.quatre,
          exercise: qcm(
            `${C3}_p1_q6`,
            'Une cellule comporte une résistance en série et une bobine entre la sortie et la masse. Quelle est sa nature ?',
            ['Passe-haut', 'Passe-bas', 'Passe-bande', 'Coupe-bande'],
            0,
            'En basse fréquence, la bobine est un fil qui court-circuite la sortie : H(0) = 0. En haute fréquence, elle est ouverte : H(∞) = 1. C’est un passe-haut.',
          ),
        },
        relierStep(
          7,
          'les cellules du premier ordre',
          'Associe chaque cellule à sa nature.',
          relier(
            `${C3}_p1_q7`,
            'Relie chaque cellule à ce qu’elle fait.',
            [
              ['R en série, sortie sur C', 'passe-bas'],
              ['C en série, sortie sur R', 'passe-haut'],
              ['L en série, sortie sur R', 'passe-bas, fc = R / (2πL)'],
              ['Charge en sortie d’un RC', 'gain plus faible et coupure plus haute'],
            ],
            'La règle du robinet donne la nature ; la constante de temps donne la coupure.',
          ),
        ),
      ],
    }),
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C3}_p2`,
      order: 2,
      title: 'Le filtre passe-haut CR et le condensateur de liaison',
      summary: 'Calculer et tracer le passe-haut CR, utiliser la complémentarité avec le passe-bas et dimensionner un condensateur de liaison.',
      conceptExplanation: r`Le filtre **CR** (condensateur en série, sortie sur la résistance) est un **passe-haut** : $\underline{H} = \frac{R}{R + \frac{1}{jC\omega}} = \frac{jRC\omega}{1 + jRC\omega} = \frac{j\frac{f}{f_c}}{1 + j\frac{f}{f_c}}$, avec la même $f_c = \frac{1}{2\pi RC}$ que le RC.

Son gain vaut $G = \frac{f/f_c}{\sqrt{1 + (f/f_c)^2}}$ et son déphasage $\varphi = 90° - \arctan\frac{f}{f_c}$ : la sortie est **en avance**, de + 90° en basse fréquence à 0° en haute fréquence, et + 45° à la coupure. Sur le diagramme de Bode, les asymptotes sont une droite de pente **+ 20 dB par décade** avant $f_c$, puis 0 dB.

Avec les mêmes R et C, les deux cellules sont **complémentaires** : $\underline{H}_{\text{PB}} + \underline{H}_{\text{PH}} = \frac{1}{1 + jx} + \frac{jx}{1 + jx} = 1$. C’est logique : les tensions aux bornes de C et de R s’additionnent pour redonner l’entrée.

Application majeure : le **condensateur de liaison**, placé entre deux étages, bloque la tension continue de polarisation et ne laisse passer que le signal. Avec l’impédance d’entrée $Z_e$ de l’étage suivant, il forme un passe-haut de coupure $f_c = \frac{1}{2\pi Z_e C}$ : 1 µF et 10 kΩ donnent 15,9 Hz. On choisit C pour que $f_c$ soit nettement sous la plus basse fréquence utile.`,
      keyRule: r`Passe-haut CR : $\underline{H} = \frac{jf/f_c}{1 + jf/f_c}$, + 20 dB par décade puis 0 dB, déphasage + 45° à $f_c$. Condensateur de liaison : $f_c = \frac{1}{2\pi Z_e C}$ sous la plus basse fréquence utile.`,
      workedExample: {
        title: 'Choisir un condensateur de liaison audio',
        statement: r`Un préamplificateur attaque un étage d’impédance d’entrée $Z_e = 22\ \text{k}\Omega$. On veut transmettre l’audio dès 20 Hz avec au plus 3 dB de perte. Quelle valeur minimale de C choisir dans la série E6 ?`,
        methodSteps: [
          r`Il faut $f_c \leq 20\ \text{Hz}$, donc $C \geq \frac{1}{2\pi Z_e \times 20} = \frac{1}{2\pi \times 22\,000 \times 20} \approx 362\ \text{nF}$.`,
          r`Série E6 : 330 nF est trop petit ; la valeur suivante est 470 nF.`,
          r`Vérification : $f_c = \frac{1}{2\pi \times 22\,000 \times 470 \times 10^{-9}} \approx 15{,}4\ \text{Hz}$.`,
        ],
        conclusion: 'On prend 470 nF ; on choisit souvent encore plus grand (1 µF) pour que la perte à 20 Hz soit négligeable.',
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Filtre CR',
          stepTitle: 'Le passe-haut CR',
          paragraphText:
            r`Condensateur en série, sortie sur R : $\underline{H} = \frac{jRC\omega}{1 + jRC\omega} = \frac{j\frac{f}{f_c}}{1 + j\frac{f}{f_c}}$.` + '\n' +
            r`• Même coupure que le RC : $f_c = \frac{1}{2\pi RC}$.` + '\n' +
            r`• $G(0) = 0$ (C bloque le continu), $G(\infty) = 1$.`,
          visualSchema: FIG.cr,
          exercise: qcm(
            `${C3}_p2_q1`,
            r`Un filtre passe-haut CR utilise $C = 220\ \text{nF}$ et $R = 4{,}7\ \text{k}\Omega$. Quelle est sa fréquence de coupure ?`,
            [r`$154\ \text{Hz}$`, r`$1{,}54\ \text{kHz}$`, r`$15{,}4\ \text{Hz}$`, r`$968\ \text{Hz}$`],
            0,
            r`$f_c = \frac{1}{2\pi RC} = \frac{1}{2\pi \times 4\,700 \times 220 \times 10^{-9}} = \frac{1}{6{,}50 \times 10^{-3}} \approx 154\ \text{Hz}$.`,
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Bode du passe-haut',
          stepTitle: '+ 20 dB par décade puis 0 dB',
          paragraphText:
            r`• $f \ll f_c$ : asymptote de pente **+ 20 dB par décade** ; phase + 90°.` + '\n' +
            r`• $f \gg f_c$ : 0 dB ; phase 0°.` + '\n' +
            r`• À $f_c$ : − 3 dB et + 45°.` + '\n' +
            r`C’est le miroir du passe-bas par rapport à $f_c$.`,
          visualSchema: FIG.bodeCr,
          exercise: qcm(
            `${C3}_p2_q2`,
            r`Un filtre passe-haut du premier ordre a une coupure $f_c = 2\ \text{kHz}$. Quel est environ son gain à $f = 20\ \text{Hz}$ ?`,
            ['− 40 dB', '− 20 dB', '− 3 dB', '0 dB'],
            0,
            r`20 Hz est deux décades sous 2 kHz. Sur l’asymptote de pente + 20 dB par décade, on descend de $2 \times 20 = 40\ \text{dB}$ : environ − 40 dB.`,
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Complémentarité',
          stepTitle: 'Passe-bas + passe-haut = 1',
          paragraphText:
            r`Avec les mêmes R et C : $\underline{H}_{\text{PB}} + \underline{H}_{\text{PH}} = \frac{1}{1 + jx} + \frac{jx}{1 + jx} = 1$.` + '\n' +
            r`• En complexe, la tension de C et celle de R redonnent l’entrée.` + '\n' +
            r`• Ce que l’un des filtres élimine, l’autre le garde : à $f_c$, les deux gains valent 0,707.`,
          exercise: vraiFaux(
            `${C3}_p2_q3`,
            r`Vrai ou faux : pour un même couple R, C, la somme des fonctions de transfert complexes du passe-bas RC et du passe-haut CR vaut 1 à toutes les fréquences.`,
            true,
            r`Vrai : $\frac{1}{1 + jx} + \frac{jx}{1 + jx} = \frac{1 + jx}{1 + jx} = 1$. Attention, ce sont les complexes qui s’additionnent : les gains (modules) valent chacun 0,707 à la coupure.`,
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'exemple',
          stepBadge: 'Exemple',
          stepTheme: 'Condensateur de liaison',
          stepTitle: 'Bloquer le continu entre deux étages',
          paragraphText:
            r`Le **condensateur de liaison** ne transmet que le signal, pas la tension continue de polarisation.` + '\n' +
            r`• Avec l’impédance d’entrée $Z_e$ de l’étage suivant, il forme un passe-haut : $f_c = \frac{1}{2\pi Z_e C}$.` + '\n' +
            r`• Exemple : $1\ \mu\text{F}$ et $10\ \text{k}\Omega$ donnent $15{,}9\ \text{Hz}$, sous la bande audio.`,
          visualSchema: FIG.liaison,
          exercise: qcm(
            `${C3}_p2_q4`,
            r`Un étage audio a une impédance d’entrée $Z_e = 47\ \text{k}\Omega$. Quel est le plus petit condensateur de liaison de la série E6 qui donne une coupure inférieure ou égale à 20 Hz ?`,
            ['220 nF', '100 nF', '22 nF', '10 nF'],
            0,
            r`Il faut $C \geq \frac{1}{2\pi \times 47\,000 \times 20} \approx 169\ \text{nF}$. 150 nF ne suffit pas ; 220 nF donne $f_c \approx 15{,}4\ \text{Hz}$. Avec 100 nF, on aurait 33,9 Hz.`,
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Signe du déphasage',
          stepTitle: 'Le passe-haut est en avance',
          paragraphText:
            r`• Passe-bas : la sortie est **en retard**, $\varphi$ va de 0° à − 90°.` + '\n' +
            r`• Passe-haut : la sortie est **en avance**, $\varphi$ va de + 90° à 0°.` + '\n' +
            r`• À la coupure : − 45° pour l’un, **+ 45°** pour l’autre.` + '\n' +
            r`Le signe de $\varphi$ permet de reconnaître le filtre sur un oscillogramme.`,
          exercise: qcm(
            `${C3}_p2_q5`,
            'Quel est le déphasage de la sortie d’un filtre passe-haut CR, mesuré exactement à sa fréquence de coupure ?',
            ['+ 45°', '− 45°', '+ 90°', '0°'],
            0,
            r`$\varphi = 90° - \arctan\frac{f}{f_c}$ ; à $f = f_c$, $\varphi = 90° - 45° = +45°$ : la sortie est en avance d’un huitième de période.`,
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Identification',
          stepTitle: 'Identifier un filtre à partir de mesures',
          paragraphText:
            r`On relève le gain à plusieurs fréquences :` + '\n' +
            r`1. le côté où le gain est maximal donne la **nature** ;` + '\n' +
            r`2. la fréquence où le gain est **3 dB sous le maximum** donne $f_c$ ;` + '\n' +
            r`3. la pente (20 dB par décade) confirme le **premier ordre**.`,
          exercise: qcm(
            `${C3}_p2_q6`,
            'Un filtre inconnu donne les mesures suivantes : − 20 dB à 100 Hz, − 3 dB à 1 kHz, − 0,04 dB à 10 kHz. De quel filtre s’agit-il ?',
            ['Passe-haut du premier ordre, coupure 1 kHz', 'Passe-bas du premier ordre, coupure 1 kHz', 'Passe-haut du deuxième ordre, coupure 100 Hz', 'Passe-bande centré sur 1 kHz'],
            0,
            'Le gain est maximal en haute fréquence : passe-haut. Il vaut − 3 dB à 1 kHz : c’est la coupure. Une décade plus bas il perd 20 dB : premier ordre.',
          ),
        },
        relierStep(
          7,
          'le passe-haut',
          'Associe chaque propriété du passe-haut CR à sa valeur.',
          relier(
            `${C3}_p2_q7`,
            'Relie chaque grandeur à sa valeur.',
            [
              ['Pente avant la coupure', '+ 20 dB par décade'],
              ['Déphasage à la coupure', '+ 45°'],
              ['Passe-bas + passe-haut (mêmes R, C)', '1'],
              ['Condensateur de liaison', 'bloque la tension continue'],
            ],
            'Le passe-haut CR est le miroir du passe-bas RC : même coupure, pente et phase de signe opposé.',
          ),
        ),
      ],
    }),
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C3}_p3`,
      order: 3,
      title: 'Réponse indicielle et dimensionnement',
      summary: 'Relier la réponse à un échelon à la fréquence de coupure, puis choisir R et C dans les séries normalisées en tenant compte des tolérances.',
      conceptExplanation: r`Quand on applique brusquement une tension E à l’entrée d’un RC passe-bas (un **échelon**), la sortie ne suit pas instantanément : $v_s(t) = E\left(1 - e^{-t/\tau}\right)$ avec $\tau = RC$. Elle atteint 63 % de E à $t = \tau$, 95 % à $3\tau$ et 99,3 % à $5\tau$ (on considère alors le régime établi). La tangente à l’origine coupe la valeur finale à $t = \tau$.

Le **temps de montée** (de 10 % à 90 %) vaut $t_r = \tau \ln 9 \approx 2{,}2\tau$. Comme $\tau = \frac{1}{2\pi f_c}$, on obtient $t_r \approx \frac{0{,}35}{f_c}$ : un filtre rapide a une coupure haute. Pour $f_c = 995\ \text{Hz}$, $t_r \approx 352\ \mu\text{s}$. Cette relation relie le domaine temporel et le domaine fréquentiel.

Pour **dimensionner**, on choisit d’abord **C** dans la série **E6** (1 ; 1,5 ; 2,2 ; 3,3 ; 4,7 ; 6,8), car les condensateurs existent en peu de valeurs, puis on calcule $R = \frac{1}{2\pi f_c C}$ et on l’arrondit dans la série E12 ou E24. On vise R entre 1 kΩ et 100 kΩ : trop faible, elle charge la source ; trop forte, elle devient sensible au bruit et à l’impédance de l’étage suivant. Exemple : lisser un signal d’Arduino avec $f_c = 10\ \text{Hz}$ : $C = 1\ \mu\text{F}$, $R = 15{,}9\ \text{k}\Omega$ arrondie à $16\ \text{k}\Omega$ (E24), d’où $f_c = 9{,}95\ \text{Hz}$ et $\tau = 16\ \text{ms}$.

Il faut enfin tenir compte des **tolérances** : ± 5 % sur R et ± 10 à 20 % sur C font varier $f_c$ d’autant ; un filtre précis demande des composants précis ou un réglage.`,
      keyRule: r`Échelon : 63 % à $\tau$, 99,3 % à $5\tau$ ; $t_r \approx 2{,}2\tau \approx \frac{0{,}35}{f_c}$. Dimensionnement : C d’abord (E6), puis $R = \frac{1}{2\pi f_c C}$ arrondie (E12, E24), entre 1 et 100 kΩ.`,
      workedExample: {
        title: 'Filtrer une sortie MLI pour obtenir une tension continue',
        statement: r`Une sortie MLI (modulation de largeur d’impulsion) à 490 Hz doit être lissée par un RC pour obtenir une tension presque continue. On choisit $f_c \approx 4{,}9\ \text{Hz}$. Dimensionner le filtre et estimer l’atténuation de l’ondulation à 490 Hz.`,
        methodSteps: [
          r`On prend $C = 2{,}2\ \mu\text{F}$ (E6), puis $R = \frac{1}{2\pi \times 4{,}9 \times 2{,}2 \times 10^{-6}} \approx 14{,}8\ \text{k}\Omega$, arrondie à $15\ \text{k}\Omega$ (E12).`,
          r`$f_c = \frac{1}{2\pi \times 15\,000 \times 2{,}2 \times 10^{-6}} \approx 4{,}8\ \text{Hz}$.`,
          r`490 Hz est environ deux décades au-dessus : l’ondulation est atténuée d’environ 40 dB, soit divisée par 100.`,
        ],
        conclusion: r`15 kΩ et 2,2 µF ; en contrepartie, la sortie met environ $5\tau = 5 \times 33\ \text{ms} \approx 0{,}17\ \text{s}$ à suivre un changement de consigne.`,
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Réponse indicielle',
          stepTitle: 'La réponse à un échelon',
          paragraphText:
            r`Échelon E à l’entrée d’un RC : $v_s(t) = E\left(1 - e^{-t/\tau}\right)$, $\tau = RC$.` + '\n' +
            r`• À $t = \tau$ : 63 % de E.` + '\n' +
            r`• À $3\tau$ : 95 % ; à $5\tau$ : 99,3 % (régime établi).` + '\n' +
            r`• La tangente à l’origine atteint E à $t = \tau$.`,
          visualSchema: FIG.indicielle,
          exercise: qcm(
            `${C3}_p3_q1`,
            r`Un filtre RC a une constante de temps $\tau = 2\ \text{ms}$. On applique un échelon de 5 V. Quelle tension atteint la sortie au bout de 2 ms ?`,
            [r`$3{,}2\ \text{V}$`, r`$5\ \text{V}$`, r`$2{,}5\ \text{V}$`, r`$4{,}75\ \text{V}$`],
            0,
            r`À $t = \tau$, la sortie vaut 63 % de la valeur finale : $0{,}63 \times 5 \approx 3{,}2\ \text{V}$.`,
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Temps et fréquence',
          stepTitle: 'Temps de montée et fréquence de coupure',
          paragraphText:
            r`Temps de montée (10 % → 90 %) : $t_r = \tau \ln 9 \approx 2{,}2\tau$.` + '\n' +
            r`• Avec $\tau = \frac{1}{2\pi f_c}$ : $t_r \approx \frac{0{,}35}{f_c}$.` + '\n' +
            r`• Exemple : $f_c = 995\ \text{Hz}$ donne $t_r \approx 352\ \mu\text{s}$.` + '\n' +
            r`Plus la coupure est haute, plus le filtre est rapide.`,
          formula: { name: 'Temps de montée', formula: r`t_r \approx 2{,}2\,\tau \approx \frac{0{,}35}{f_c}` },
          exercise: qcm(
            `${C3}_p3_q2`,
            r`Un filtre passe-bas du premier ordre a une fréquence de coupure de 10 kHz. Quel est environ son temps de montée ?`,
            [r`$35\ \mu\text{s}$`, r`$350\ \mu\text{s}$`, r`$16\ \mu\text{s}$`, r`$100\ \mu\text{s}$`],
            0,
            r`$t_r \approx \frac{0{,}35}{f_c} = \frac{0{,}35}{10\,000} = 35\ \mu\text{s}$.`,
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Dimensionnement',
          stepTitle: 'Choisir C, puis calculer R',
          paragraphText:
            r`1. Choisir **C** dans la série E6 (peu de valeurs disponibles).` + '\n' +
            r`2. Calculer $R = \frac{1}{2\pi f_c C}$.` + '\n' +
            r`3. Arrondir R dans la série E12 ou E24, en visant 1 à 100 kΩ, puis recalculer $f_c$.` + '\n' +
            r`• Exemple : 10 Hz avec $1\ \mu\text{F}$ : $R = 15{,}9$ puis $16\ \text{k}\Omega$, $f_c = 9{,}95\ \text{Hz}$.`,
          visualSchema: FIG.series,
          exercise: qcm(
            `${C3}_p3_q3`,
            r`On veut un passe-bas RC de coupure 1 kHz avec un condensateur de $47\ \text{nF}$. Quelle résistance de la série E12 choisir ?`,
            [r`$3{,}3\ \text{k}\Omega$`, r`$33\ \text{k}\Omega$`, r`$330\,\Omega$`, r`$1{,}5\ \text{k}\Omega$`],
            0,
            r`$R = \frac{1}{2\pi \times 1\,000 \times 47 \times 10^{-9}} \approx 3\,386\,\Omega$ ; la valeur E12 la plus proche est 3,3 kΩ, qui donne $f_c \approx 1\,026\ \text{Hz}$.`,
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Tolérances',
          stepTitle: 'La coupure réelle n’est pas la coupure calculée',
          paragraphText:
            r`• Les résistances courantes sont à ± 5 %, les condensateurs à ± 10 ou 20 %.` + '\n' +
            r`• $f_c$ est inversement proportionnelle à C : une erreur sur C se retrouve sur $f_c$.` + '\n' +
            r`• Un filtre précis demande des composants précis (1 %) ou un réglage.`,
          exercise: qcm(
            `${C3}_p3_q4`,
            r`Un passe-bas RC est calculé pour $f_c = 1\ \text{kHz}$. La résistance est exacte, mais le condensateur a une tolérance de ± 10 %. Entre quelles valeurs se situe à peu près la coupure réelle ?`,
            ['Entre 909 Hz et 1 111 Hz', 'Entre 990 Hz et 1 010 Hz', 'Entre 500 Hz et 1 500 Hz', 'Exactement 1 kHz'],
            0,
            r`$f_c$ est proportionnelle à $\frac{1}{C}$ : $\frac{1\,000}{1{,}1} \approx 909\ \text{Hz}$ et $\frac{1\,000}{0{,}9} \approx 1\,111\ \text{Hz}$.`,
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'exemple',
          stepBadge: 'Exemple',
          stepTheme: 'Lissage',
          stepTitle: 'Lisser une sortie MLI',
          paragraphText:
            r`Une sortie MLI (modulation de largeur d’impulsion) est un signal carré dont la valeur moyenne porte l’information.` + '\n' +
            r`• Un RC de coupure bien inférieure à la fréquence MLI garde la moyenne et atténue l’ondulation.` + '\n' +
            r`• Chaque décade entre $f_c$ et la fréquence MLI divise l’ondulation par 10 (− 20 dB).`,
          exercise: qcm(
            `${C3}_p3_q5`,
            r`Une sortie MLI à 980 Hz est lissée par un filtre RC de coupure 9,8 Hz. Par combien l’ondulation à 980 Hz est-elle environ divisée ?`,
            ['Par 100', 'Par 10', 'Par 2', 'Par 1 000'],
            0,
            r`980 Hz est deux décades au-dessus de 9,8 Hz : $2 \times (-20) = -40\ \text{dB}$, soit une amplitude divisée par 100.`,
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Mesurer τ',
          stepTitle: 'Lire τ sur un oscillogramme',
          paragraphText:
            r`Sur la réponse à un échelon :` + '\n' +
            r`• τ est la durée pour atteindre **63 %** de la valeur finale ;` + '\n' +
            r`• ou l’instant où la **tangente à l’origine** coupe la valeur finale.` + '\n' +
            r`Connaissant C, on en déduit $R = \frac{\tau}{C}$ (et $f_c = \frac{1}{2\pi\tau}$).`,
          exercise: qcm(
            `${C3}_p3_q6`,
            r`La sortie d’un filtre RC atteint 63 % de sa valeur finale 4,7 ms après un échelon. Le condensateur vaut $1\ \mu\text{F}$. Que vaut R ?`,
            [r`$4{,}7\ \text{k}\Omega$`, r`$47\ \text{k}\Omega$`, r`$470\,\Omega$`, r`$2{,}1\ \text{k}\Omega$`],
            0,
            r`63 % est atteint à $t = \tau$ : $\tau = 4{,}7\ \text{ms}$, donc $R = \frac{\tau}{C} = \frac{4{,}7 \times 10^{-3}}{10^{-6}} = 4\,700\,\Omega$.`,
          ),
        },
        relierStep(
          7,
          'la réponse indicielle',
          'Associe chaque instant ou grandeur à sa valeur.',
          relier(
            `${C3}_p3_q7`,
            'Relie chaque grandeur à ce qui lui correspond.',
            [
              ['t = τ', '63 % de la valeur finale'],
              ['t = 5τ', '99,3 % : régime établi'],
              ['Temps de montée', 'environ 0,35 / fc'],
              ['Premier composant choisi', 'le condensateur (série E6)'],
            ],
            'Temps et fréquence sont liés : τ = 1 / (2πfc).',
          ),
        ),
      ],
    }),
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C3}_p4`,
      order: 4,
      title: 'Cascade de cellules et limites du passif',
      summary: 'Mesurer l’effet de charge entre deux cellules, construire un passe-bande par cascade et comprendre pourquoi les filtres passifs ne suffisent pas toujours.',
      conceptExplanation: r`Pour couper plus fort, on peut mettre deux cellules RC **en cascade**. Si la seconde ne chargeait pas la première, on aurait $\underline{H} = \left(\frac{1}{1 + jx}\right)^2$ et une coupure à $0{,}644 f_0$ (avec $f_0 = \frac{1}{2\pi RC}$). Mais la seconde cellule **charge** la première : le calcul exact (produit des matrices de transfert) donne $\underline{H} = \frac{1}{1 - x^2 + 3jx}$ et une coupure à $0{,}374 f_0$ seulement. Avec $f_0 = 995\ \text{Hz}$ : 372 Hz au lieu de 640 Hz.

Pour limiter cet effet, on donne à la seconde cellule une **impédance au moins dix fois plus grande** ($R_2 = 10 R_1$ et $C_2 = \frac{C_1}{10}$, même constante de temps) : la coupure remonte à 598 Hz, proche du calcul naïf.

En cascadant un passe-haut puis un passe-bas, on obtient un **passe-bande**. Exemple de la voix au téléphone : passe-haut $C_1 = 100\ \text{nF}$, $R_1 = 5{,}1\ \text{k}\Omega$ (312 Hz), puis passe-bas $R_2 = 47\ \text{k}\Omega$, $C_2 = 1\ \text{nF}$ (3 386 Hz). Mais le ronflement à 50 Hz n’est atténué que d’environ 16 dB : un premier ordre est peu sélectif.

Les filtres passifs ont donc des **limites** : gain au plus égal à 1, effet de charge, pente de 20 dB par décade et par ordre (un filtre d’ordre n a une pente de 20n dB par décade), bobines encombrantes en basse fréquence. Les **filtres actifs**, à amplificateur opérationnel, lèvent ces limites.`,
      keyRule: r`Deux cellules identiques en cascade coupent à $0{,}374 f_0$ et non $0{,}644 f_0$ : la seconde charge la première. Règle : impédance de la seconde au moins 10 fois plus grande. Ordre n : pente de 20n dB par décade.`,
      workedExample: {
        title: 'Vérifier un passe-bande par cascade',
        statement: r`Un passe-bande est formé d’un passe-haut $C_1 = 47\ \text{nF}$, $R_1 = 10\ \text{k}\Omega$, suivi d’un passe-bas $R_2 = 100\ \text{k}\Omega$, $C_2 = 470\ \text{pF}$. Calculer les deux coupures et vérifier la règle des dix.`,
        methodSteps: [
          r`Passe-haut : $f_{c1} = \frac{1}{2\pi \times 10^4 \times 47 \times 10^{-9}} \approx 339\ \text{Hz}$.`,
          r`Passe-bas : $f_{c2} = \frac{1}{2\pi \times 10^5 \times 470 \times 10^{-12}} \approx 3\,386\ \text{Hz}$.`,
          r`$R_2 = 10 R_1$ : la règle des dix est respectée, les deux coupures restent proches de leurs valeurs calculées séparément.`,
        ],
        conclusion: 'Bande passante d’environ 340 à 3 400 Hz : la bande téléphonique, avec un faible effet de charge.',
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Cascade',
          stepTitle: 'Deux cellules identiques ne donnent pas H²',
          paragraphText:
            r`Deux cellules RC identiques en cascade : la seconde **charge** la première.` + '\n' +
            r`• Calcul exact : $\underline{H} = \frac{1}{1 - x^2 + 3jx}$, coupure à $0{,}374 f_0$.` + '\n' +
            r`• Calcul naïf $\left(\frac{1}{1 + jx}\right)^2$ : coupure à $0{,}644 f_0$, faux.` + '\n' +
            r`• Exemple : $f_0 = 995\ \text{Hz}$ donne 372 Hz et non 640 Hz.`,
          visualSchema: FIG.cascade,
          exercise: qcm(
            `${C3}_p4_q1`,
            r`On met en cascade deux cellules RC passe-bas identiques, chacune de fréquence propre $f_0 = \frac{1}{2\pi RC} = 2\ \text{kHz}$. Quelle est la fréquence de coupure réelle de l’ensemble ?`,
            [r`$748\ \text{Hz}$`, r`$1{,}29\ \text{kHz}$`, r`$2\ \text{kHz}$`, r`$4\ \text{kHz}$`],
            0,
            r`Avec l’effet de charge, la coupure est à $0{,}374 f_0 = 0{,}374 \times 2\,000 \approx 748\ \text{Hz}$. 1,29 kHz serait le résultat naïf sans effet de charge.`,
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Règle des dix',
          stepTitle: 'Rendre la seconde cellule dix fois plus « légère »',
          paragraphText:
            r`Pour que la seconde cellule ne charge presque pas la première :` + '\n' +
            r`• son impédance doit être **au moins 10 fois** celle de la première ;` + '\n' +
            r`• en pratique $R_2 = 10 R_1$ et $C_2 = \frac{C_1}{10}$ (même $\tau$).` + '\n' +
            r`Avec $f_0 = 995\ \text{Hz}$, la coupure remonte à 598 Hz, proche des 640 Hz attendus.`,
          exercise: qcm(
            `${C3}_p4_q2`,
            r`Une première cellule RC utilise $R_1 = 2{,}2\ \text{k}\Omega$ et $C_1 = 100\ \text{nF}$. On veut une seconde cellule de même constante de temps qui la charge peu. Quel choix convient ?`,
            [r`$R_2 = 22\ \text{k}\Omega$, $C_2 = 10\ \text{nF}$`, r`$R_2 = 220\,\Omega$, $C_2 = 1\ \mu\text{F}$`, r`$R_2 = 2{,}2\ \text{k}\Omega$, $C_2 = 100\ \text{nF}$`, r`$R_2 = 22\ \text{k}\Omega$, $C_2 = 100\ \text{nF}$`],
            0,
            r`$R_2 = 10 R_1$ et $C_2 = \frac{C_1}{10}$ gardent $\tau = 0{,}22\ \text{ms}$ et multiplient l’impédance de la seconde cellule par 10. Le dernier choix changerait la constante de temps.`,
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'exemple',
          stepBadge: 'Exemple',
          stepTheme: 'Passe-bande',
          stepTitle: 'Le passe-bande téléphonique passif',
          paragraphText:
            r`Passe-haut puis passe-bas :` + '\n' +
            r`• $C_1 = 100\ \text{nF}$, $R_1 = 5{,}1\ \text{k}\Omega$ : $f_{c1} \approx 312\ \text{Hz}$ ;` + '\n' +
            r`• $R_2 = 47\ \text{k}\Omega$, $C_2 = 1\ \text{nF}$ : $f_{c2} \approx 3\,386\ \text{Hz}$.` + '\n' +
            r`$R_2 \approx 9 R_1$ : la règle des dix est presque respectée.`,
          visualSchema: FIG.telephone,
          exercise: qcm(
            `${C3}_p4_q3`,
            r`Le passe-haut d’entrée d’un passe-bande utilise $C = 220\ \text{nF}$ et $R = 2{,}2\ \text{k}\Omega$. Quelle est sa fréquence de coupure ?`,
            [r`$329\ \text{Hz}$`, r`$3{,}29\ \text{kHz}$`, r`$33\ \text{Hz}$`, r`$2{,}07\ \text{kHz}$`],
            0,
            r`$f_c = \frac{1}{2\pi \times 2\,200 \times 220 \times 10^{-9}} = \frac{1}{3{,}04 \times 10^{-3}} \approx 329\ \text{Hz}$.`,
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Sélectivité',
          stepTitle: 'Un premier ordre atténue peu près de la coupure',
          paragraphText:
            r`Dans le passe-bande téléphonique, le ronflement à 50 Hz n’est atténué que d’environ **16 dB** : il reste audible.` + '\n' +
            r`• Un premier ordre ne gagne que 20 dB par décade d’écart avec la coupure.` + '\n' +
            r`• Pour rejeter fortement une fréquence proche de la bande utile, il faut un ordre plus élevé.`,
          visualSchema: FIG.bodeTel,
          exercise: qcm(
            `${C3}_p4_q4`,
            r`Un passe-haut du premier ordre a une coupure de 1 kHz. Environ de combien atténue-t-il un signal à 100 Hz ?`,
            ['20 dB', '3 dB', '40 dB', '6 dB'],
            0,
            r`100 Hz est une décade sous la coupure : sur l’asymptote de + 20 dB par décade, le gain vaut environ − 20 dB (amplitude divisée par 10).`,
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Ordre et pente',
          stepTitle: 'Ordre n : 20n dB par décade',
          paragraphText:
            r`Un filtre d’**ordre n** a une pente asymptotique de $20n$ dB par décade (soit $6n$ dB par octave).` + '\n' +
            r`• Ordre 1 : 20 dB par décade ; ordre 2 : 40 ; ordre 3 : 60.` + '\n' +
            r`L’ordre est le nombre d’éléments réactifs indépendants (condensateurs et bobines).`,
          visualSchema: FIG.ordres,
          exercise: qcm(
            `${C3}_p4_q5`,
            'Un cahier des charges impose au moins 50 dB d’atténuation une décade au-dessus de la coupure d’un passe-bas. Quel ordre minimal faut-il ?',
            ['3', '1', '2', '5'],
            0,
            'Une décade après la coupure, un ordre n atténue d’environ 20n dB : 40 dB pour l’ordre 2 ne suffit pas, 60 dB pour l’ordre 3 convient.',
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Limites',
          stepTitle: 'Pourquoi passer aux filtres actifs',
          paragraphText:
            r`Les filtres passifs (R, L, C) :` + '\n' +
            r`• ont un gain **au plus égal à 1** (0 dB) : ils ne peuvent pas amplifier ;` + '\n' +
            r`• subissent l’**effet de charge** ;` + '\n' +
            r`• demandent beaucoup de cellules pour une forte pente ;` + '\n' +
            r`• utilisent des bobines encombrantes en basse fréquence.`,
          visualSchema: FIG.limites,
          exercise: vraiFaux(
            `${C3}_p4_q6`,
            'Vrai ou faux : un filtre passif formé uniquement de résistances et de condensateurs peut avoir un gain supérieur à 0 dB dans sa bande passante.',
            false,
            'Faux : un circuit passif ne fournit pas d’énergie, son gain reste au plus égal à 1 (0 dB). Pour amplifier en filtrant, il faut un filtre actif.',
          ),
        },
        relierStep(
          7,
          'la cascade',
          'Associe chaque situation à sa conséquence.',
          relier(
            `${C3}_p4_q7`,
            'Relie chaque situation à ce qu’elle donne.',
            [
              ['Deux RC identiques en cascade', 'coupure à 0,374 f0'],
              ['Seconde cellule 10 fois plus impédante', 'effet de charge faible'],
              ['Passe-haut puis passe-bas', 'passe-bande'],
              ['Filtre d’ordre 3', '60 dB par décade'],
            ],
            'L’effet de charge et la pente limitée sont les deux faiblesses des filtres passifs.',
          ),
        ),
      ],
    }),
  ],
};

export const FILTRAGE_CH4: CurriculumChapter = {
  id: C4,
  subjectId: 'lmd_filtrage_analogique',
  gradeLevel: 'lmd_srit_l2',
  order: 4,
  title: 'Chapitre 4 — Les filtres passifs du deuxième ordre',
  summary:
    'Écrire la fonction de transfert d’un RLC sous forme canonique (f0, m, Q), tracer son diagramme de Bode, prévoir la résonance et choisir l’amortissement, puis étudier le passe-bande et le passe-haut du deuxième ordre.',
  contentVersion: 2,
  source: `${SOURCE}, chapitre I (filtres passifs)`,
  points: [
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C4}_p1`,
      order: 1,
      title: 'Le RLC passe-bas et sa forme canonique',
      summary: 'Établir la fonction de transfert du RLC série (sortie sur C), l’écrire avec f0, m et Q, et tracer son diagramme de Bode.',
      conceptExplanation: r`Le circuit **RLC série** dont la sortie est prise aux bornes du condensateur est un diviseur de tension : $\underline{H} = \frac{Z_C}{R + Z_L + Z_C} = \frac{1}{1 - LC\omega^2 + jRC\omega}$. En basse fréquence, C est ouvert et L est un fil : $H \to 1$ ; en haute fréquence, C court-circuite la sortie : $H \to 0$. C’est un **passe-bas du deuxième ordre** (deux éléments réactifs).

On l’écrit sous **forme canonique** : $\underline{H} = \frac{H_0}{1 - x^2 + 2jmx}$ avec $x = \frac{\omega}{\omega_0} = \frac{f}{f_0}$. Par identification : la **pulsation propre** $\omega_0 = \frac{1}{\sqrt{LC}}$, le **coefficient d’amortissement** $m = \frac{R}{2}\sqrt{\frac{C}{L}}$ et le **facteur de qualité** $Q = \frac{1}{2m} = \frac{1}{R}\sqrt{\frac{L}{C}}$. Exemple : $R = 100\,\Omega$, $L = 10\ \text{mH}$, $C = 100\ \text{nF}$ donnent $\omega_0 \approx 31\,600\ \text{rad/s}$ ($f_0 \approx 5{,}03\ \text{kHz}$), $m \approx 0{,}16$ et $Q \approx 3{,}16$.

Diagramme de Bode : asymptotes à 0 dB pour $f \ll f_0$ et pente de **− 40 dB par décade** pour $f \gg f_0$, se coupant à $f_0$. La phase passe de 0° à − 180° et vaut **− 90° à $f_0$**. À $f_0$ exactement, $|\underline{H}| = \frac{1}{2m} = Q$ : le gain vaut $20 \log Q$, positif si $Q > 1$ (surtension).`,
      keyRule: r`$\underline{H} = \frac{H_0}{1 - x^2 + 2jmx}$, $\omega_0 = \frac{1}{\sqrt{LC}}$, $m = \frac{R}{2}\sqrt{\frac{C}{L}}$, $Q = \frac{1}{2m}$. − 40 dB par décade, − 90° et gain Q à $f_0$.`,
      workedExample: {
        title: 'Caractériser un RLC passe-bas',
        statement: r`Un filtre RLC série (sortie sur C) a $R = 50\,\Omega$, $L = 4\ \text{mH}$ et $C = 400\ \text{nF}$. Calculer $f_0$, $m$, $Q$ et le gain à $f_0$.`,
        methodSteps: [
          r`$LC = 4 \times 10^{-3} \times 4 \times 10^{-7} = 1{,}6 \times 10^{-9}$, donc $\omega_0 = \frac{1}{\sqrt{1{,}6 \times 10^{-9}}} = 25\,000\ \text{rad/s}$ et $f_0 = \frac{25\,000}{2\pi} \approx 3{,}98\ \text{kHz}$.`,
          r`$\sqrt{\frac{C}{L}} = \sqrt{10^{-4}} = 0{,}01$, donc $m = \frac{50}{2} \times 0{,}01 = 0{,}25$ et $Q = \frac{1}{2m} = 2$.`,
          r`À $f_0$ : $G = Q = 2$, soit $20 \log 2 \approx +6\ \text{dB}$.`,
        ],
        conclusion: 'Passe-bas du deuxième ordre peu amorti : il présente une surtension d’environ 6 dB vers 4 kHz avant de chuter de 40 dB par décade.',
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'RLC passe-bas',
          stepTitle: 'Le RLC série, sortie sur C',
          paragraphText:
            r`Diviseur de tension : $\underline{H} = \frac{Z_C}{R + jL\omega + Z_C} = \frac{1}{1 - LC\omega^2 + jRC\omega}$.` + '\n' +
            r`• Basse fréquence : $H \to 1$ ; haute fréquence : $H \to 0$.` + '\n' +
            r`• Deux éléments réactifs (L et C) : **deuxième ordre**.`,
          visualSchema: FIG.rlc,
          exercise: trou(
            `${C4}_p1_q1`,
            'Dans le filtre passe-bas RLC série, la tension de sortie est prise aux bornes du ___.',
            ['condensateur', 'générateur', 'fil de masse', 'bobinage primaire'],
            0,
            'En haute fréquence, le condensateur devient un fil et court-circuite la sortie, tandis que la bobine bloque : la sortie sur C donne un passe-bas.',
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Forme canonique',
          stepTitle: 'Pulsation propre, amortissement, qualité',
          paragraphText:
            r`$\underline{H} = \frac{H_0}{1 - x^2 + 2jmx}$ avec $x = \frac{\omega}{\omega_0}$.` + '\n' +
            r`• $\omega_0 = \frac{1}{\sqrt{LC}}$ ; $m = \frac{R}{2}\sqrt{\frac{C}{L}}$ ; $Q = \frac{1}{2m} = \frac{1}{R}\sqrt{\frac{L}{C}}$.` + '\n' +
            r`• Exemple : $L = 10\ \text{mH}$, $C = 100\ \text{nF}$ : $\omega_0 \approx 31\,600\ \text{rad/s}$, $f_0 \approx 5{,}03\ \text{kHz}$.`,
          formula: { name: 'Forme canonique du deuxième ordre', formula: r`\underline{H} = \frac{H_0}{1 - \left(\frac{\omega}{\omega_0}\right)^2 + 2jm\frac{\omega}{\omega_0}}` },
          exercise: qcm(
            `${C4}_p1_q2`,
            r`Un filtre RLC utilise $L = 25\ \text{mH}$ et $C = 100\ \text{nF}$. Quelle est sa pulsation propre $\omega_0$ ?`,
            [r`$20\,000\ \text{rad/s}$`, r`$2\,000\ \text{rad/s}$`, r`$400\,000\ \text{rad/s}$`, r`$3\,183\ \text{rad/s}$`],
            0,
            r`$LC = 25 \times 10^{-3} \times 10^{-7} = 2{,}5 \times 10^{-9}$ ; $\sqrt{LC} = 5 \times 10^{-5}$ ; $\omega_0 = \frac{1}{5 \times 10^{-5}} = 20\,000\ \text{rad/s}$ ($f_0 \approx 3\,183\ \text{Hz}$, à ne pas confondre avec $\omega_0$).`,
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Calcul de m et Q',
          stepTitle: 'Identifier m par comparaison',
          paragraphText:
            r`On compare le terme en $j\omega$ : $RC\omega = 2m\frac{\omega}{\omega_0}$, d’où $m = \frac{RC\omega_0}{2} = \frac{R}{2}\sqrt{\frac{C}{L}}$.` + '\n' +
            r`• Exemple : $R = 100\,\Omega$, $L = 10\ \text{mH}$, $C = 100\ \text{nF}$ : $\sqrt{\frac{C}{L}} \approx 3{,}16 \times 10^{-3}$, donc $m \approx 0{,}16$ et $Q \approx 3{,}16$.`,
          exercise: qcm(
            `${C4}_p1_q3`,
            r`Un filtre RLC a $R = 200\,\Omega$, $L = 25\ \text{mH}$ et $C = 100\ \text{nF}$. Que vaut son coefficient d’amortissement $m$ ?`,
            ['0,2', '2,5', '0,4', '0,1'],
            0,
            r`$\sqrt{\frac{C}{L}} = \sqrt{\frac{10^{-7}}{2{,}5 \times 10^{-2}}} = \sqrt{4 \times 10^{-6}} = 2 \times 10^{-3}$, donc $m = \frac{200}{2} \times 2 \times 10^{-3} = 0{,}2$ (et $Q = 2{,}5$).`,
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Bode du deuxième ordre',
          stepTitle: '− 40 dB par décade, − 90° à f0',
          paragraphText:
            r`• Asymptotes : 0 dB pour $f \ll f_0$, pente **− 40 dB par décade** pour $f \gg f_0$.` + '\n' +
            r`• Phase : de 0° à − 180°, **− 90° à $f_0$**.` + '\n' +
            r`• À $f_0$ : $|\underline{H}| = \frac{1}{2m} = Q$, soit un gain de $20 \log Q$.`,
          visualSchema: FIG.bodePb2,
          exercise: qcm(
            `${C4}_p1_q4`,
            r`Un passe-bas du deuxième ordre a un facteur de qualité $Q = 10$ et $H_0 = 1$. Quel est son gain à la fréquence propre $f_0$ ?`,
            ['+ 20 dB', '− 3 dB', '0 dB', '+ 10 dB'],
            0,
            r`À $f_0$, $|\underline{H}| = Q = 10$, soit $20 \log 10 = +20\ \text{dB}$ : une forte surtension.`,
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'f0 et coupure',
          stepTitle: 'f0 n’est pas toujours la fréquence de coupure',
          paragraphText:
            r`• À $f_0$, le gain vaut $20 \log Q$ : il ne vaut − 3 dB que si $Q = 0{,}707$.` + '\n' +
            r`• Pour un filtre peu amorti, le gain à $f_0$ est **positif** : on n’y coupe rien !` + '\n' +
            r`• Le déphasage, lui, vaut toujours − 90° à $f_0$ : c’est le bon repère pour mesurer $f_0$.`,
          exercise: vraiFaux(
            `${C4}_p1_q5`,
            r`Vrai ou faux : pour tout passe-bas du deuxième ordre, le gain à la fréquence propre $f_0$ vaut − 3 dB.`,
            false,
            r`Faux : à $f_0$ le gain vaut $20 \log Q$. Il ne vaut − 3 dB que pour $Q = \frac{1}{\sqrt{2}}$ ; pour $Q = 5$, il vaut + 14 dB.`,
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'exemple',
          stepBadge: 'Exemple',
          stepTheme: 'Atténuation',
          stepTitle: 'Atténuation loin au-dessus de f0',
          paragraphText:
            r`Loin au-dessus de $f_0$, $|\underline{H}| \approx \frac{1}{x^2}$ : $G_{\text{dB}} \approx -40 \log \frac{f}{f_0}$.` + '\n' +
            r`• Une décade au-dessus : − 40 dB ; deux décades : − 80 dB.` + '\n' +
            r`• Une octave au-dessus : − 12 dB.`,
          exercise: qcm(
            `${C4}_p1_q6`,
            r`Un passe-bas du deuxième ordre a une fréquence propre $f_0 = 1\ \text{kHz}$. Quel est environ son gain à 20 kHz ?`,
            ['− 52 dB', '− 26 dB', '− 40 dB', '− 80 dB'],
            0,
            r`$G_{\text{dB}} \approx -40 \log 20 = -40 \times 1{,}30 \approx -52\ \text{dB}$.`,
          ),
        },
        relierStep(
          7,
          'la forme canonique',
          'Associe chaque grandeur à son expression.',
          relier(
            `${C4}_p1_q7`,
            'Relie chaque grandeur à sa formule ou sa valeur.',
            [
              ['Pulsation propre ω0', '1 / √(LC)'],
              ['Facteur de qualité Q', '(1 / R) √(L / C)'],
              ['Coefficient d’amortissement m', '1 / (2Q)'],
              ['Pente haute fréquence', '− 40 dB par décade'],
            ],
            'La forme canonique permet de lire f0 et m directement, sans tracer point par point.',
          ),
        ),
      ],
    }),
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C4}_p2`,
      order: 2,
      title: 'Résonance et choix de l’amortissement',
      summary: 'Prévoir l’existence et la hauteur du pic de résonance, choisir m (Butterworth) et relier m à la réponse à un échelon.',
      conceptExplanation: r`Le gain du passe-bas du deuxième ordre est $G = \frac{1}{\sqrt{(1 - x^2)^2 + 4m^2x^2}}$. Il présente un **maximum** (une **résonance**) seulement si $m < \frac{1}{\sqrt{2}} \approx 0{,}707$, c’est-à-dire $Q > 0{,}707$. La résonance a lieu à $f_r = f_0\sqrt{1 - 2m^2}$, un peu **sous** $f_0$, et le gain y vaut $G_{\max} = \frac{1}{2m\sqrt{1 - m^2}}$. Pour $m = 0{,}2$ : $f_r \approx 0{,}96 f_0$ et $G_{\max} \approx 2{,}55$ (+ 8,1 dB).

Attention à deux erreurs fréquentes : $f_r$ est la fréquence de **résonance**, pas la fréquence de coupure ; et le gain vaut exactement $Q$ à $f_0$, pas à $f_r$ (les deux valeurs sont très proches seulement si Q est grand). La condition est bien $Q > \frac{1}{\sqrt{2}}$ et non $Q > \frac{1}{2}$.

Le choix de **m** fixe la forme de la coupure. $m = 0{,}707$ donne la réponse **la plus plate** possible en bande passante (filtre de **Butterworth**) : pas de pic, et $f_c = f_0$ avec − 3 dB. Plus m est petit, plus le pic est haut ; plus m est grand, plus la coupure est arrondie.

Dans le temps, m décrit la réponse à un échelon : $m < 1$, **oscillations amorties** (dépassement de 4 % pour $m = 0{,}707$) ; $m = 1$, **régime critique**, le plus rapide sans dépassement ; $m > 1$, régime **apériodique**, lent.`,
      keyRule: r`Résonance seulement si $m < 0{,}707$ ($Q > 0{,}707$), à $f_r = f_0\sqrt{1 - 2m^2}$. $m = 0{,}707$ : Butterworth, le plus plat, − 3 dB à $f_0$. $m = 1$ : régime critique.`,
      workedExample: {
        title: 'Calculer R pour un Butterworth',
        statement: r`On dispose de $L = 10\ \text{mH}$ et $C = 100\ \text{nF}$ pour un passe-bas RLC. Quelle résistance donne la réponse la plus plate ? Quelle est alors la fréquence de coupure ?`,
        methodSteps: [
          r`Butterworth : $m = \frac{1}{\sqrt{2}}$. Or $m = \frac{R}{2}\sqrt{\frac{C}{L}}$, donc $R = 2m\sqrt{\frac{L}{C}} = \sqrt{2} \times \sqrt{10^5} \approx 1{,}414 \times 316 \approx 447\,\Omega$.`,
          r`Valeur normalisée proche : 470 Ω (E12), qui donne $m \approx 0{,}74$, très proche.`,
          r`Pour $m = 0{,}707$, la coupure à − 3 dB est exactement $f_0 = \frac{1}{2\pi\sqrt{LC}} \approx 5{,}03\ \text{kHz}$.`,
        ],
        conclusion: 'R ≈ 447 Ω (470 Ω en pratique) : pas de surtension, coupure à environ 5 kHz.',
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Influence de m',
          stepTitle: 'Le coefficient d’amortissement fixe la forme',
          paragraphText:
            r`• $m$ petit : **pic de résonance** près de $f_0$.` + '\n' +
            r`• $m = 0{,}707$ : réponse **la plus plate** (Butterworth), − 3 dB à $f_0$.` + '\n' +
            r`• $m$ grand : coupure arrondie, qui commence bien avant $f_0$.` + '\n' +
            r`Les asymptotes ne dépendent pas de m ; seule la forme près de $f_0$ change.`,
          visualSchema: FIG.amortissement,
          exercise: qcm(
            `${C4}_p2_q1`,
            'Quelle valeur du coefficient d’amortissement m donne la réponse en gain la plus plate possible, sans pic de résonance ?',
            ['m = 0,707', 'm = 0,1', 'm = 0', 'm = 2'],
            0,
            'm = 1 / √2 ≈ 0,707 est le filtre de Butterworth : le gain reste le plus plat possible dans la bande passante et vaut − 3 dB à f0.',
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Résonance',
          stepTitle: 'Fréquence et hauteur du pic',
          paragraphText:
            r`Si $m < 0{,}707$ :` + '\n' +
            r`• résonance à $f_r = f_0\sqrt{1 - 2m^2}$, un peu sous $f_0$ ;` + '\n' +
            r`• gain maximal $G_{\max} = \frac{1}{2m\sqrt{1 - m^2}}$.` + '\n' +
            r`• Exemple : $m = 0{,}2$ donne $f_r \approx 0{,}96 f_0$ et $G_{\max} \approx 2{,}55$ (+ 8,1 dB).`,
          formula: { name: 'Résonance du passe-bas', formula: r`f_r = f_0\sqrt{1 - 2m^2}, \qquad G_{\max} = \frac{1}{2m\sqrt{1 - m^2}}` },
          exercise: qcm(
            `${C4}_p2_q2`,
            r`Un passe-bas du deuxième ordre a un coefficient d’amortissement $m = 0{,}1$. Que vaut environ son gain maximal ?`,
            ['5,03', '10', '2,5', '0,1'],
            0,
            r`$G_{\max} = \frac{1}{2 \times 0{,}1 \times \sqrt{1 - 0{,}01}} = \frac{1}{0{,}2 \times 0{,}995} \approx 5{,}03$ (+ 14 dB), à $f_r = f_0\sqrt{0{,}98} \approx 0{,}99 f_0$.`,
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Condition de résonance',
          stepTitle: 'Q > 0,707, et non Q > 0,5',
          paragraphText:
            r`• La résonance existe si $1 - 2m^2 > 0$, soit $m < \frac{1}{\sqrt{2}}$, c’est-à-dire $Q > \frac{1}{\sqrt{2}} \approx 0{,}707$.` + '\n' +
            r`• $f_r$ est la fréquence de **résonance**, pas la fréquence de coupure.` + '\n' +
            r`• Le gain vaut $Q$ à $f_0$ ; à $f_r$, il est légèrement plus grand.`,
          exercise: qcm(
            `${C4}_p2_q3`,
            r`Un filtre passe-bas RLC a un facteur de qualité $Q = 0{,}6$. Présente-t-il un pic de résonance ?`,
            ['Non, car Q est inférieur à 0,707', 'Oui, car Q est supérieur à 0,5', 'Oui, toujours pour un RLC', 'Non, car Q est inférieur à 1'],
            0,
            r`$Q = 0{,}6$ correspond à $m = \frac{1}{1{,}2} \approx 0{,}83 > 0{,}707$ : $1 - 2m^2 < 0$, il n’y a pas de résonance. La condition $Q > 0{,}5$ est fausse.`,
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'exemple',
          stepBadge: 'Exemple',
          stepTheme: 'Butterworth',
          stepTitle: 'Dimensionner R pour m = 0,707',
          paragraphText:
            r`De $m = \frac{R}{2}\sqrt{\frac{C}{L}}$ on tire $R = 2m\sqrt{\frac{L}{C}}$.` + '\n' +
            r`• Butterworth : $R = \sqrt{2}\sqrt{\frac{L}{C}}$.` + '\n' +
            r`• Exemple : $L = 10\ \text{mH}$, $C = 100\ \text{nF}$ : $R \approx 447\,\Omega$.`,
          exercise: qcm(
            `${C4}_p2_q4`,
            r`On veut un passe-bas RLC de Butterworth ($m = 0{,}707$) avec $L = 25\ \text{mH}$ et $C = 100\ \text{nF}$. Quelle résistance faut-il ?`,
            [r`$707\,\Omega$`, r`$354\,\Omega$`, r`$500\,\Omega$`, r`$1\,000\,\Omega$`],
            0,
            r`$\sqrt{\frac{L}{C}} = \sqrt{\frac{2{,}5 \times 10^{-2}}{10^{-7}}} = \sqrt{2{,}5 \times 10^5} = 500\,\Omega$, donc $R = 2 \times 0{,}707 \times 500 \approx 707\,\Omega$.`,
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Réponse temporelle',
          stepTitle: 'm et la réponse à un échelon',
          paragraphText:
            r`• $m < 1$ : **oscillations amorties** autour de la valeur finale.` + '\n' +
            r`• $m = 1$ : **régime critique**, le plus rapide sans dépassement.` + '\n' +
            r`• $m > 1$ : régime **apériodique**, lent.` + '\n' +
            r`Le Butterworth ($m = 0{,}707$) dépasse d’environ 4 %.`,
          visualSchema: FIG.regimes,
          exercise: qcm(
            `${C4}_p2_q5`,
            r`On applique un échelon de tension à un filtre du deuxième ordre de coefficient d’amortissement $m = 0{,}3$. Comment évolue la sortie ?`,
            ['Elle oscille en s’amortissant autour de la valeur finale', 'Elle monte lentement sans jamais dépasser', 'Elle reste à zéro', 'Elle oscille sans jamais s’amortir'],
            0,
            r`$m = 0{,}3 < 1$ : régime pseudo-périodique, la sortie dépasse la valeur finale puis oscille en s’amortissant. Seul $m = 0$ donnerait des oscillations entretenues.`,
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Mesure de f0 et Q',
          stepTitle: 'Mesurer f0 et Q au laboratoire',
          paragraphText:
            r`1. Chercher la fréquence où la sortie est déphasée de **− 90°** : c’est $f_0$.` + '\n' +
            r`2. Mesurer le gain $G(f_0)$ : il vaut $Q$ (si $H_0 = 1$).` + '\n' +
            r`3. En déduire $m = \frac{1}{2Q}$.` + '\n' +
            r`Le maximum de gain, lui, donne $f_r$, pas $f_0$.`,
          exercise: qcm(
            `${C4}_p2_q6`,
            r`Au laboratoire, la sortie d’un passe-bas RLC ($H_0 = 1$) est déphasée de − 90° à 2,4 kHz, où l’on mesure un gain de 1,6. Que valent $f_0$ et $m$ ?`,
            [r`$f_0 = 2{,}4\ \text{kHz}$ et $m \approx 0{,}31$`, r`$f_0 = 2{,}4\ \text{kHz}$ et $m = 1{,}6$`, r`$f_0 = 1{,}6\ \text{kHz}$ et $m \approx 0{,}21$`, r`$f_0 = 3{,}84\ \text{kHz}$ et $m = 0{,}8$`],
            0,
            r`Le déphasage de − 90° repère $f_0 = 2{,}4\ \text{kHz}$ ; le gain y vaut $Q = 1{,}6$, donc $m = \frac{1}{2 \times 1{,}6} \approx 0{,}31$.`,
          ),
        },
        relierStep(
          7,
          'l’amortissement',
          'Associe chaque valeur de m à son comportement.',
          relier(
            `${C4}_p2_q7`,
            'Relie chaque coefficient d’amortissement à ce qu’il donne.',
            [
              ['m = 0,707', 'Butterworth : le plus plat'],
              ['m < 0,707', 'pic de résonance'],
              ['m = 1', 'régime critique'],
              ['m > 1', 'régime apériodique, lent'],
            ],
            'Le coefficient m règle le compromis entre une coupure franche et une réponse sans oscillation.',
          ),
        ),
      ],
    }),
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C4}_p3`,
      order: 3,
      title: 'Passe-bande et passe-haut du deuxième ordre',
      summary: 'Étudier le RLC série avec sortie sur la résistance (passe-bande) ou sur la bobine (passe-haut), et calculer bande passante et fréquence centrale.',
      conceptExplanation: r`Avec le même RLC série, on obtient d’autres filtres en changeant l’endroit où l’on prend la sortie.

Sortie sur la **résistance** : $\underline{H} = \frac{R}{R + jL\omega + \frac{1}{jC\omega}} = \frac{1}{1 + jQ\left(x - \frac{1}{x}\right)}$ avec $x = \frac{f}{f_0}$. À $f_0$, les impédances de L et de C se compensent : $H = 1$ (gain maximal 0 dB) et le déphasage est nul. En dessous, C bloque ; au-dessus, L bloque : c’est un **passe-bande**. Les pentes sont de ± 20 dB par décade et la phase va de + 90° à − 90°.

Sa **bande passante** à − 3 dB vaut $\Delta f = f_{c2} - f_{c1} = \frac{f_0}{Q}$ : plus Q est grand, plus le filtre est **sélectif** (c’est le principe de l’accord d’un récepteur radio). Les deux coupures vérifient $f_{c1} \times f_{c2} = f_0^2$ : la fréquence centrale est la **moyenne géométrique** $f_0 = \sqrt{f_{c1} f_{c2}}$, et non la moyenne arithmétique ni le produit des coupures. Exemple : $R = 100\,\Omega$, $L = 10\ \text{mH}$, $C = 100\ \text{nF}$ donnent $f_0 \approx 5{,}03\ \text{kHz}$, $Q \approx 3{,}16$ et $\Delta f \approx 1{,}59\ \text{kHz}$.

Sortie sur la **bobine** : $\underline{H} = \frac{-x^2}{1 - x^2 + 2jmx}$. C’est un **passe-haut du deuxième ordre** : pente de + 40 dB par décade avant $f_0$, 0 dB après, phase de + 180° à 0°.`,
      keyRule: r`Sortie sur R : passe-bande, $H(f_0) = 1$, $\Delta f = \frac{f_0}{Q}$, $f_0 = \sqrt{f_{c1} f_{c2}}$. Sortie sur L : passe-haut + 40 dB par décade. Sortie sur C : passe-bas.`,
      workedExample: {
        title: 'Un filtre sélectif pour un récepteur',
        statement: r`Un circuit d’accord RLC série (sortie sur R) utilise $L = 100\ \mu\text{H}$ et $C = 253\ \text{pF}$. On veut une bande passante de 10 kHz. Calculer $f_0$, le facteur de qualité nécessaire, puis R.`,
        methodSteps: [
          r`$f_0 = \frac{1}{2\pi\sqrt{LC}} = \frac{1}{2\pi\sqrt{10^{-4} \times 2{,}53 \times 10^{-10}}} \approx 1{,}0\ \text{MHz}$.`,
          r`$Q = \frac{f_0}{\Delta f} = \frac{10^6}{10^4} = 100$.`,
          r`$R = \frac{1}{Q}\sqrt{\frac{L}{C}} = \frac{1}{100}\sqrt{\frac{10^{-4}}{2{,}53 \times 10^{-10}}} \approx \frac{629}{100} \approx 6{,}3\,\Omega$.`,
        ],
        conclusion: 'Une résistance série d’environ 6,3 Ω (souvent la seule résistance de la bobine) donne la sélectivité voulue autour de 1 MHz.',
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Passe-bande RLC',
          stepTitle: 'Le RLC série, sortie sur R',
          paragraphText:
            r`$\underline{H} = \frac{1}{1 + jQ\left(x - \frac{1}{x}\right)}$, $x = \frac{f}{f_0}$.` + '\n' +
            r`• À $f_0$ : L et C se compensent, $H = 1$ et **déphasage nul**.` + '\n' +
            r`• Pentes de ± 20 dB par décade de part et d’autre.` + '\n' +
            r`• Phase de + 90° (basses fréquences) à − 90° (hautes fréquences).`,
          visualSchema: FIG.bandeRlc,
          exercise: trou(
            `${C4}_p3_q1`,
            'À sa fréquence centrale f0, le déphasage introduit par le passe-bande RLC (sortie sur R) vaut ___.',
            ['0°', '− 90°', '+ 90°', '− 180°'],
            0,
            'À f0, les impédances de L et C sont opposées et s’annulent : il ne reste que R, la sortie égale l’entrée, gain 1 et déphasage nul.',
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Bande passante',
          stepTitle: 'Δf = f0 / Q',
          paragraphText:
            r`• Bande passante à − 3 dB : $\Delta f = f_{c2} - f_{c1} = \frac{f_0}{Q}$.` + '\n' +
            r`• Plus Q est grand, plus le filtre est **sélectif**.` + '\n' +
            r`• Exemple : $f_0 \approx 5{,}03\ \text{kHz}$ et $Q \approx 3{,}16$ donnent $\Delta f \approx 1{,}59\ \text{kHz}$.`,
          formula: { name: 'Bande passante du passe-bande', formula: r`\Delta f = \frac{f_0}{Q}, \qquad f_{c1} \cdot f_{c2} = f_0^2` },
          visualSchema: FIG.bodeBande,
          exercise: qcm(
            `${C4}_p3_q2`,
            r`Un passe-bande RLC a une fréquence centrale $f_0 = 10\ \text{kHz}$ et un facteur de qualité $Q = 20$. Quelle est sa bande passante ?`,
            [r`$500\ \text{Hz}$`, r`$200\ \text{kHz}$`, r`$2\ \text{kHz}$`, r`$50\ \text{Hz}$`],
            0,
            r`$\Delta f = \frac{f_0}{Q} = \frac{10\,000}{20} = 500\ \text{Hz}$.`,
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'exemple',
          stepBadge: 'Exemple',
          stepTheme: 'Fréquence centrale',
          stepTitle: 'Retrouver f0 et Q à partir des coupures',
          paragraphText:
            r`On mesure les deux coupures $f_{c1}$ et $f_{c2}$ :` + '\n' +
            r`• $f_0 = \sqrt{f_{c1} \times f_{c2}}$ (moyenne géométrique) ;` + '\n' +
            r`• $Q = \frac{f_0}{f_{c2} - f_{c1}}$.` + '\n' +
            r`• Exemple : 300 Hz et 3 000 Hz donnent $f_0 \approx 949\ \text{Hz}$ et $Q \approx 0{,}35$.`,
          exercise: qcm(
            `${C4}_p3_q3`,
            r`Un passe-bande a ses coupures à − 3 dB à 400 Hz et 900 Hz. Quelle est sa fréquence centrale ?`,
            [r`$600\ \text{Hz}$`, r`$650\ \text{Hz}$`, r`$500\ \text{Hz}$`, r`$360\ \text{kHz}$`],
            0,
            r`$f_0 = \sqrt{400 \times 900} = \sqrt{360\,000} = 600\ \text{Hz}$ ; puis $Q = \frac{600}{500} = 1{,}2$. 650 Hz est la moyenne arithmétique, fausse ici.`,
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Moyenne géométrique',
          stepTitle: 'f0 n’est ni la moyenne ni le produit des coupures',
          paragraphText:
            r`• Sur une échelle logarithmique, $f_0$ est au **milieu** des deux coupures : c’est la moyenne **géométrique** $\sqrt{f_{c1} f_{c2}}$.` + '\n' +
            r`• Ce n’est pas la moyenne arithmétique $\frac{f_{c1} + f_{c2}}{2}$.` + '\n' +
            r`• Ce n’est pas non plus le produit $f_{c1} \times f_{c2}$, qui vaut $f_0^2$.`,
          exercise: vraiFaux(
            `${C4}_p3_q4`,
            'Vrai ou faux : la fréquence centrale d’un passe-bande dont les coupures sont 1 kHz et 4 kHz vaut 2,5 kHz.',
            false,
            r`Faux : $f_0 = \sqrt{1 \times 4} = 2\ \text{kHz}$, la moyenne géométrique. 2,5 kHz est la moyenne arithmétique.`,
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Sélectivité',
          stepTitle: 'Q mesure la sélectivité',
          paragraphText:
            r`• $Q = \frac{f_0}{\Delta f}$ : un grand Q donne une bande étroite.` + '\n' +
            r`• Un récepteur radio a besoin d’un Q élevé pour isoler une station de ses voisines.` + '\n' +
            r`• Un passe-bande audio large (300 – 3 400 Hz) a au contraire un Q inférieur à 1.`,
          exercise: qcm(
            `${C4}_p3_q5`,
            'Un récepteur doit isoler un canal de 10 kHz de large centré sur 1 MHz. Quel facteur de qualité faut-il au filtre d’accord ?',
            ['100', '10', '1 000', '0,01'],
            0,
            r`$Q = \frac{f_0}{\Delta f} = \frac{10^6}{10^4} = 100$.`,
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Passe-haut RLC',
          stepTitle: 'Sortie sur la bobine : passe-haut',
          paragraphText:
            r`Sortie sur L : $\underline{H} = \frac{-x^2}{1 - x^2 + 2jmx}$.` + '\n' +
            r`• Basses fréquences : pente de **+ 40 dB par décade** ; hautes fréquences : 0 dB.` + '\n' +
            r`• Phase de + 180° à 0°, + 90° à $f_0$.` + '\n' +
            r`Mêmes $f_0$ et $m$ que le passe-bas du même circuit.`,
          visualSchema: FIG.sorties,
          exercise: qcm(
            `${C4}_p3_q6`,
            'Dans un circuit RLC série, aux bornes de quel composant faut-il prendre la sortie pour obtenir un passe-haut du deuxième ordre ?',
            ['La bobine', 'Le condensateur', 'La résistance', 'Le générateur'],
            0,
            'En basse fréquence, la bobine est un fil (sortie nulle) ; en haute fréquence, elle bloque et récupère toute la tension : passe-haut. Sur C on aurait un passe-bas, sur R un passe-bande.',
          ),
        },
        relierStep(
          7,
          'les filtres RLC',
          'Associe chaque sortie à son filtre.',
          relier(
            `${C4}_p3_q7`,
            'Relie chaque élément à ce qui lui correspond.',
            [
              ['Sortie sur C', 'passe-bas du deuxième ordre'],
              ['Sortie sur R', 'passe-bande'],
              ['Sortie sur L', 'passe-haut du deuxième ordre'],
              ['Bande passante', 'f0 / Q'],
            ],
            'Un seul circuit RLC donne trois filtres : tout dépend de l’endroit où l’on prend la sortie.',
          ),
        ),
      ],
    }),
  ],
};
