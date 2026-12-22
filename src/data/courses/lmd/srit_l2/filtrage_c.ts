import type { CurriculumChapter, PointVisualSchema } from '../../../../lib/curriculum/types';
import { makePoint, qcm, relier, relierStep, trou, vraiFaux } from '../entd_l2/_helpers';
import { bode, cDiv, chaines, circuit, courbe, cx, relation, TRANSFERT, type Cx, type ElemCircuit } from './_figures';

const r = String.raw;
const C5 = 'lmd_srit_l2_filtrage_ch5';
const C6 = 'lmd_srit_l2_filtrage_ch6';
const SOURCE = 'SRIT L2 — Électronique analogique et filtrage';

type Comp = { k: 'R' | 'C'; label: string };

/** Montage inverseur : une ou deux branches d'entrée en série, une ou deux branches de retour en parallèle. */
function inverseur(title: string, caption: string, entree: Comp[], retour: Comp[], formule: string): PointVisualSchema {
  const e: ElemCircuit[] = [];
  if (entree.length === 1) e.push({ k: entree[0].k, a: [30, 110], b: [150, 110], label: entree[0].label });
  else {
    e.push({ k: entree[0].k, a: [30, 110], b: [92, 110], label: entree[0].label });
    e.push({ k: entree[1].k, a: [92, 110], b: [150, 110], label: entree[1].label });
  }
  e.push(
    { k: 'fil', pts: [[150, 110], [200, 110]] },
    { k: 'noeud', x: 150, y: 110 },
    { k: 'aop', x: 200, y: 127 },
    { k: 'fil', pts: [[200, 144], [185, 144], [185, 168]] },
    { k: 'masse', x: 185, y: 168 },
    { k: 'fil', pts: [[262, 127], [360, 127]] },
    { k: 'noeud', x: 310, y: 127 },
    { k: 'fil', pts: [[150, 110], [150, 65]] },
    { k: retour[0].k, a: [150, 65], b: [310, 65], label: retour[0].label },
    { k: 'fil', pts: [[310, 65], [310, 127]] },
    { k: 'borne', x: 30, y: 110 },
    { k: 'masse', x: 30, y: 172 },
    { k: 'tension', x: 44, y1: 168, y2: 118, label: 'Ve', droite: true },
    { k: 'borne', x: 360, y: 127 },
    { k: 'masse', x: 360, y: 172 },
    { k: 'tension', x: 374, y1: 168, y2: 135, label: 'Vs', droite: true },
    { k: 'texte', x: 205, y: 200, s: formule, color: 'violet', size: 10.5 },
  );
  if (retour[1]) {
    e.push(
      { k: 'fil', pts: [[150, 65], [150, 28]] },
      { k: retour[1].k, a: [150, 28], b: [310, 28], label: retour[1].label },
      { k: 'fil', pts: [[310, 28], [310, 65]] },
      { k: 'noeud', x: 150, y: 65 },
      { k: 'noeud', x: 310, y: 65 },
    );
  }
  return circuit(title, caption, { largeur: 410, hauteur: 210, elems: e });
}

/** Structure de Rauch : Y1 entrée → A, Y2 A → masse, Y3 A → e−, Y4 A → sortie, Y5 e− → sortie. */
function rauch(title: string, caption: string, y: [Comp, Comp, Comp, Comp, Comp], formule: string): PointVisualSchema {
  return circuit(title, caption, {
    largeur: 440,
    hauteur: 230,
    elems: [
      { k: y[0].k, a: [30, 120], b: [140, 120], label: y[0].label },
      { k: 'noeud', x: 140, y: 120 },
      { k: y[1].k, a: [140, 120], b: [140, 185], label: y[1].label, cote: -1 },
      { k: 'masse', x: 140, y: 185 },
      { k: y[2].k, a: [140, 120], b: [245, 120], label: y[2].label },
      { k: 'noeud', x: 245, y: 120 },
      { k: 'fil', pts: [[245, 120], [265, 120]] },
      { k: 'aop', x: 265, y: 137 },
      { k: 'fil', pts: [[265, 154], [250, 154], [250, 178]] },
      { k: 'masse', x: 250, y: 178 },
      { k: 'fil', pts: [[140, 120], [140, 30]] },
      { k: y[3].k, a: [140, 30], b: [380, 30], label: y[3].label },
      { k: 'fil', pts: [[245, 120], [245, 75]] },
      { k: y[4].k, a: [245, 75], b: [360, 75], label: y[4].label },
      { k: 'fil', pts: [[360, 75], [360, 137]] },
      { k: 'fil', pts: [[380, 30], [380, 137]] },
      { k: 'fil', pts: [[327, 137], [410, 137]] },
      { k: 'noeud', x: 360, y: 137 },
      { k: 'noeud', x: 380, y: 137 },
      { k: 'borne', x: 30, y: 120 },
      { k: 'borne', x: 410, y: 137 },
      { k: 'texte', x: 30, y: 145, s: 'Ve', color: 'orange', bold: true, size: 12 },
      { k: 'texte', x: 410, y: 160, s: 'Vs', color: 'orange', bold: true, size: 12 },
      { k: 'texte', x: 140, y: 112, s: 'A', color: 'slate', bold: true, anchor: 'end' },
      { k: 'texte', x: 220, y: 222, s: formule, color: 'violet', size: 10.5 },
    ],
  });
}

/** Cycle d'hystérésis d'un trigger de Schmitt inverseur (seuils ± Vh, sortie ± Vsat). */
function hysteresis(title: string, caption: string, seuil: string, sat: string): PointVisualSchema {
  const ax = '#64748B';
  const bl = '#2563EB';
  const t = (x: number, y: number, s: string, c = '#334155', a = 'middle') =>
    `<text x="${x}" y="${y}" font-size="11" fill="${c}" text-anchor="${a}" font-weight="700">${s}</text>`;
  const svg =
    '<svg viewBox="0 0 440 230" xmlns="http://www.w3.org/2000/svg" class="w-full max-w-md mx-auto" font-family="sans-serif">' +
    `<defs><marker id="khy" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 1 L10 5 L0 9 z" fill="${bl}"/></marker></defs>` +
    `<line x1="30" y1="115" x2="415" y2="115" stroke="${ax}" stroke-width="1.4"/><line x1="220" y1="215" x2="220" y2="12" stroke="${ax}" stroke-width="1.4"/>` +
    t(410, 108, 've', ax, 'end') + t(228, 22, 'vs', ax, 'start') +
    // branche haute : vs = +Vsat tant que ve < +Vh
    `<polyline points="40,45 300,45" fill="none" stroke="${bl}" stroke-width="2.6" marker-end="url(#khy)"/>` +
    `<line x1="300" y1="45" x2="300" y2="185" stroke="${bl}" stroke-width="2.6" marker-end="url(#khy)"/>` +
    `<polyline points="400,185 140,185" fill="none" stroke="${bl}" stroke-width="2.6" marker-end="url(#khy)"/>` +
    `<line x1="140" y1="185" x2="140" y2="45" stroke="${bl}" stroke-width="2.6" marker-end="url(#khy)"/>` +
    `<line x1="300" y1="45" x2="400" y2="45" stroke="${bl}" stroke-width="1.4" stroke-dasharray="4 3"/>` +
    `<line x1="40" y1="185" x2="140" y2="185" stroke="${bl}" stroke-width="1.4" stroke-dasharray="4 3"/>` +
    t(306, 130, `+ ${seuil}`, '#7C3AED', 'start') + t(134, 108, `− ${seuil}`, '#7C3AED', 'end') +
    t(214, 40, `+ ${sat}`, '#B45309', 'end') + t(226, 200, `− ${sat}`, '#B45309', 'start') +
    t(220, 228, 'la sortie bascule à + Vh en montant et à − Vh en descendant', '#475569') +
    '</svg>';
  return { type: 'geometry_svg', title, caption, svgContent: svg };
}

// Fonctions de transfert des filtres actifs (variable réduite x = f / f0)
const pbInverseur = (x: number): Cx => cDiv(cx(-10), cx(1, x));
const bandeLarge = (x: number): Cx => {
  // passe-haut 339 Hz puis passe-bas 3 386 Hz, gain − 10 ; x = f / 1 kHz
  const a = x / 0.339;
  const b = x / 3.386;
  return cDiv(cx(0, -10 * a), cx(1 - a * b, a + b));
};
const hertz = (d: number) => ['10 Hz', '100 Hz', '1 kHz', '10 kHz', '100 kHz'][d + 2] || '';

const FIG = {
  // ---- Chapitre 5 ----
  brochage: circuit('L’amplificateur opérationnel et ses bornes', 'Deux entrées (− inverseuse, + non inverseuse), une sortie, deux alimentations symétriques.', {
    largeur: 400,
    hauteur: 190,
    elems: [
      { k: 'fil', pts: [[140, 78], [220, 78]] },
      { k: 'fil', pts: [[140, 112], [220, 112]] },
      { k: 'aop', x: 220, y: 95 },
      { k: 'fil', pts: [[282, 95], [370, 95]] },
      { k: 'fil', pts: [[251, 61], [251, 30]] },
      { k: 'fil', pts: [[251, 129], [251, 160]] },
      { k: 'borne', x: 140, y: 78 },
      { k: 'borne', x: 140, y: 112 },
      { k: 'borne', x: 370, y: 95 },
      { k: 'texte', x: 130, y: 82, s: 'e− (inverseuse)', anchor: 'end', size: 10.5 },
      { k: 'texte', x: 130, y: 116, s: 'e+ (non inverseuse)', anchor: 'end', size: 10.5 },
      { k: 'texte', x: 378, y: 99, s: 's', anchor: 'start', bold: true, size: 12 },
      { k: 'texte', x: 260, y: 26, s: '+ Vcc (+ 15 V)', anchor: 'start', size: 10.5, color: 'orange' },
      { k: 'texte', x: 260, y: 170, s: '− Vcc (− 15 V)', anchor: 'start', size: 10.5, color: 'orange' },
      { k: 'texte', x: 330, y: 122, s: 'vs = Ad · ε', color: 'violet', bold: true, size: 11 },
      { k: 'texte', x: 175, y: 145, s: 'ε = v+ − v−', color: 'violet', bold: true, size: 11 },
    ],
  }),
  transfert: courbe(
    'Caractéristique de transfert vs = f(ε)',
    'Une zone linéaire minuscule (quelques dizaines de microvolts) encadrée par deux zones de saturation.',
    {
      xMin: -3, xMax: 3, yMin: -16, yMax: 16, xStep: 1, yStep: 5, xLabel: 'ε (en multiples de 67,5 µV)', yLabel: 'vs (V)',
      curves: [
        {
          label: 'vs',
          color: 'blue',
          pieces: [
            { expr: '-13.5', from: -3, to: -1 },
            { expr: '13.5*x', from: -1, to: 1 },
            { expr: '13.5', from: 1, to: 3 },
          ],
        },
      ],
      horizontalLines: [
        { y: 13.5, label: '+ Vsat', color: 'orange' },
        { y: -13.5, label: '− Vsat', color: 'orange' },
      ],
    },
  ),
  defauts: relation(
    'Ordres de grandeur d’un AOP courant (type 741)',
    'L’AOP réel est proche de l’idéal en basse fréquence ; ses défauts comptent surtout en haute fréquence et en continu.',
    ['Paramètre', 'AOP idéal', 'AOP réel'],
    [
      ['Gain différentiel Ad', 'infini', '2 × 10⁵ (106 dB)'],
      ['Impédance d’entrée', 'infinie', '2 MΩ'],
      ['Impédance de sortie', 'nulle', '75 Ω'],
      ['Produit gain-bande', 'infini', '1 MHz'],
      ['Vitesse de balayage', 'infinie', '0,5 V/µs'],
      ['Tension de décalage', 'nulle', '1 à 5 mV'],
      ['TRMC', 'infini', '90 dB'],
    ],
  ),
  suiveur: circuit('Le montage suiveur', 'vs = ve : gain 1, impédance d’entrée très grande, impédance de sortie presque nulle.', {
    largeur: 400,
    hauteur: 185,
    elems: [
      { k: 'fil', pts: [[30, 93], [200, 93]] },
      { k: 'aop', x: 200, y: 110, plusEnHaut: true },
      { k: 'fil', pts: [[262, 110], [360, 110]] },
      { k: 'fil', pts: [[200, 127], [180, 127], [180, 150], [310, 150], [310, 110]] },
      { k: 'noeud', x: 310, y: 110 },
      { k: 'borne', x: 30, y: 93 },
      { k: 'borne', x: 360, y: 110 },
      { k: 'texte', x: 30, y: 82, s: 'Ve', color: 'orange', bold: true, size: 12 },
      { k: 'texte', x: 360, y: 100, s: 'Vs', color: 'orange', bold: true, size: 12 },
      { k: 'texte', x: 200, y: 178, s: 'Vs = Ve', color: 'violet', size: 11 },
    ],
  }),
  inverseur: inverseur('Le montage inverseur', 'Le gain dépend seulement du rapport R2 / R1 ; l’impédance d’entrée vaut R1.', [{ k: 'R', label: 'R1' }], [{ k: 'R', label: 'R2' }], 'Vs = − (R2 / R1) · Ve'),
  nonInverseur: circuit('Le montage non inverseur', 'Gain 1 + R2 / R1, positif ; l’entrée attaque directement e+ : impédance d’entrée très grande.', {
    largeur: 400,
    hauteur: 225,
    elems: [
      { k: 'fil', pts: [[30, 93], [200, 93]] },
      { k: 'aop', x: 200, y: 110, plusEnHaut: true },
      { k: 'fil', pts: [[262, 110], [360, 110]] },
      { k: 'fil', pts: [[200, 127], [170, 127], [170, 150]] },
      { k: 'noeud', x: 170, y: 150 },
      { k: 'R', a: [170, 150], b: [170, 200], label: 'R1', cote: -1 },
      { k: 'masse', x: 170, y: 200 },
      { k: 'R', a: [170, 150], b: [310, 150], label: 'R2', cote: -1 },
      { k: 'fil', pts: [[310, 150], [310, 110]] },
      { k: 'noeud', x: 310, y: 110 },
      { k: 'borne', x: 30, y: 93 },
      { k: 'borne', x: 360, y: 110 },
      { k: 'texte', x: 30, y: 82, s: 'Ve', color: 'orange', bold: true, size: 12 },
      { k: 'texte', x: 360, y: 100, s: 'Vs', color: 'orange', bold: true, size: 12 },
      { k: 'texte', x: 290, y: 212, s: 'Vs = (1 + R2 / R1) · Ve', color: 'violet', size: 11 },
    ],
  }),
  sommateur: circuit('Le sommateur inverseur', 'Avec des résistances égales, vs = − (v1 + v2 + v3) : le principe du mélangeur audio.', {
    largeur: 410,
    hauteur: 210,
    elems: [
      { k: 'R', a: [30, 60], b: [120, 60], label: 'R' },
      { k: 'R', a: [30, 110], b: [120, 110], label: 'R' },
      { k: 'R', a: [30, 160], b: [120, 160], label: 'R' },
      { k: 'fil', pts: [[120, 60], [150, 60], [150, 160], [120, 160]] },
      { k: 'fil', pts: [[120, 110], [200, 110]] },
      { k: 'noeud', x: 150, y: 110 },
      { k: 'aop', x: 200, y: 127 },
      { k: 'fil', pts: [[200, 144], [185, 144], [185, 175]] },
      { k: 'masse', x: 185, y: 175 },
      { k: 'fil', pts: [[262, 127], [360, 127]] },
      { k: 'fil', pts: [[150, 60], [150, 30]] },
      { k: 'R', a: [150, 30], b: [310, 30], label: 'R' },
      { k: 'fil', pts: [[310, 30], [310, 127]] },
      { k: 'noeud', x: 310, y: 127 },
      { k: 'borne', x: 30, y: 60 },
      { k: 'borne', x: 30, y: 110 },
      { k: 'borne', x: 30, y: 160 },
      { k: 'borne', x: 360, y: 127 },
      { k: 'texte', x: 22, y: 64, s: 'v1', color: 'orange', bold: true, anchor: 'end' },
      { k: 'texte', x: 22, y: 114, s: 'v2', color: 'orange', bold: true, anchor: 'end' },
      { k: 'texte', x: 22, y: 164, s: 'v3', color: 'orange', bold: true, anchor: 'end' },
      { k: 'texte', x: 368, y: 131, s: 'vs', color: 'orange', bold: true, anchor: 'start' },
      { k: 'texte', x: 260, y: 200, s: 'vs = − (v1 + v2 + v3)', color: 'violet', size: 11 },
    ],
  }),
  soustracteur: circuit('Le soustracteur (amplificateur différentiel)', 'Avec R3 = R1 et R4 = R2 : vs = (R2 / R1)(v2 − v1). Idéal pour amplifier l’écart d’un pont de capteur.', {
    largeur: 410,
    hauteur: 225,
    elems: [
      { k: 'R', a: [30, 110], b: [150, 110], label: 'R1' },
      { k: 'fil', pts: [[150, 110], [200, 110]] },
      { k: 'noeud', x: 150, y: 110 },
      { k: 'R', a: [30, 144], b: [150, 144], label: 'R3', cote: -1 },
      { k: 'fil', pts: [[150, 144], [200, 144]] },
      { k: 'noeud', x: 170, y: 144 },
      { k: 'R', a: [170, 144], b: [170, 200], label: 'R4', cote: -1 },
      { k: 'masse', x: 170, y: 200 },
      { k: 'aop', x: 200, y: 127 },
      { k: 'fil', pts: [[262, 127], [360, 127]] },
      { k: 'fil', pts: [[150, 110], [150, 65]] },
      { k: 'R', a: [150, 65], b: [310, 65], label: 'R2' },
      { k: 'fil', pts: [[310, 65], [310, 127]] },
      { k: 'noeud', x: 310, y: 127 },
      { k: 'borne', x: 30, y: 110 },
      { k: 'borne', x: 30, y: 144 },
      { k: 'borne', x: 360, y: 127 },
      { k: 'texte', x: 22, y: 114, s: 'v1', color: 'orange', bold: true, anchor: 'end' },
      { k: 'texte', x: 22, y: 148, s: 'v2', color: 'orange', bold: true, anchor: 'end' },
      { k: 'texte', x: 368, y: 131, s: 'vs', color: 'orange', bold: true, anchor: 'start' },
      { k: 'texte', x: 290, y: 212, s: 'vs = (R2 / R1)(v2 − v1)', color: 'violet', size: 11 },
    ],
  }),
  integrateur: inverseur('L’intégrateur (avec résistance de fuite R0)', 'Le condensateur dans la boucle de retour intègre ; R0 en parallèle évite la dérive vers la saturation.', [{ k: 'R', label: 'R' }], [{ k: 'C', label: 'C' }, { k: 'R', label: 'R0' }], 'vs = − (1 / RC) ∫ ve dt  au-dessus de f0 = 1 / (2πR0C)'),
  derivateur: inverseur('Le dérivateur', 'Le condensateur à l’entrée dérive : un signal triangulaire devient carré.', [{ k: 'C', label: 'C' }], [{ k: 'R', label: 'R' }], 'vs = − RC · dve / dt'),
  comparateur: courbe(
    'Le comparateur simple',
    'Sans contre-réaction, la sortie vaut + Vsat dès que ve dépasse Vref = 2 V, − Vsat sinon.',
    {
      xMin: 0, xMax: 5, yMin: -15, yMax: 15, xStep: 1, yStep: 5, xLabel: 've (V)', yLabel: 'vs (V)',
      curves: [
        {
          label: 'vs',
          color: 'blue',
          pieces: [
            { expr: '-13', from: 0, to: 2 },
            { expr: '13', from: 2, to: 5 },
          ],
        },
      ],
      verticalLines: [{ x: 2, label: 'Vref', color: 'violet' }],
    },
  ),
  schmitt: circuit('Le trigger de Schmitt inverseur', 'La réaction sur e+ (R1, R2) crée deux seuils ± R1·Vsat / (R1 + R2).', {
    largeur: 410,
    hauteur: 225,
    elems: [
      { k: 'fil', pts: [[30, 110], [200, 110]] },
      { k: 'aop', x: 200, y: 127 },
      { k: 'fil', pts: [[262, 127], [360, 127]] },
      { k: 'fil', pts: [[200, 144], [185, 144], [185, 180]] },
      { k: 'noeud', x: 185, y: 180 },
      { k: 'R', a: [90, 180], b: [185, 180], label: 'R1' },
      { k: 'fil', pts: [[90, 180], [90, 195]] },
      { k: 'masse', x: 90, y: 195 },
      { k: 'R', a: [185, 180], b: [310, 180], label: 'R2' },
      { k: 'fil', pts: [[310, 180], [310, 127]] },
      { k: 'noeud', x: 310, y: 127 },
      { k: 'borne', x: 30, y: 110 },
      { k: 'borne', x: 360, y: 127 },
      { k: 'texte', x: 30, y: 100, s: 've', color: 'orange', bold: true, size: 12 },
      { k: 'texte', x: 368, y: 131, s: 'vs', color: 'orange', bold: true, anchor: 'start' },
      { k: 'texte', x: 220, y: 218, s: 'seuils : ± R1 · Vsat / (R1 + R2)', color: 'violet', size: 11 },
    ],
  }),
  cycle: hysteresis('Le cycle d’hystérésis', 'R1 = 10 kΩ, R2 = 20 kΩ et Vsat = 12 V donnent des seuils de ± 4 V : entre les deux, la sortie garde son état.', 'Vh', 'Vsat'),

  // ---- Chapitre 6 ----
  pbActif: inverseur('Le passe-bas actif inverseur', 'R2 et C en parallèle dans la boucle de retour : gain − R2 / R1 en basse fréquence, coupure 1 / (2πR2C).', [{ k: 'R', label: 'R1' }], [{ k: 'R', label: 'R2' }, { k: 'C', label: 'C' }], 'H = − (R2 / R1) / (1 + jR2Cω)'),
  bodePbActif: bode(
    'Bode du passe-bas actif inverseur (gain 10)',
    'Plateau à + 20 dB, puis − 20 dB par décade ; la phase part de + 180° (inversion) et vaut + 135° à fc.',
    {
      H: pbInverseur,
      gain: { min: -20, max: 25, pas: 10 },
      phase: { min: 90, max: 180, pas: 45 },
      reperes: [{ lx: 0, label: 'fc' }],
      points: [{ lx: 0, v: 17, label: '+ 17 dB', dx: 8, dy: 14 }],
      f0: 'fc',
    },
  ),
  phActif: inverseur('Le passe-haut actif inverseur', 'R1 et C en série à l’entrée : le condensateur bloque le continu ; coupure 1 / (2πR1C).', [{ k: 'C', label: 'C' }, { k: 'R', label: 'R1' }], [{ k: 'R', label: 'R2' }], 'H = − (R2 / R1) · jR1Cω / (1 + jR1Cω)'),
  atouts: chaines(
    'Passif ou actif ?',
    'L’AOP apporte du gain et supprime l’effet de charge entre étages.',
    ['Critère', 'Filtre passif', 'Filtre actif'],
    [
      ['Gain', 'au plus 1', 'réglable, supérieur à 1'],
      ['Effet de charge', 'important', 'négligeable (Zs ≈ 0)'],
      ['Bobines', 'souvent nécessaires', 'inutiles'],
      ['Alimentation', 'aucune', 'nécessaire (± Vcc)'],
      ['Haute fréquence', 'sans limite', 'limitée par l’AOP'],
    ],
    ['slate', 'orange', 'green'],
  ),
  bandeActif: inverseur('Le passe-bande actif à un seul AOP', 'R1–C1 en série à l’entrée (passe-haut), R2 // C2 dans le retour (passe-bas).', [{ k: 'C', label: 'C1' }, { k: 'R', label: 'R1' }], [{ k: 'R', label: 'R2' }, { k: 'C', label: 'C2' }], 'fc1 = 1 / (2πR1C1) ; fc2 = 1 / (2πR2C2) ; gain − R2 / R1'),
  bodeBande: bode(
    'Gain du passe-bande actif (339 Hz – 3 386 Hz, gain 10)',
    'Plateau à + 20 dB entre les deux coupures ; f0 = √(fc1 · fc2) ≈ 1,07 kHz est au milieu sur l’échelle logarithmique.',
    {
      H: bandeLarge,
      gain: { min: -20, max: 25, pas: 10 },
      reperes: [{ lx: Math.log10(0.339), label: '339 Hz' }, { lx: Math.log10(3.386), label: '3,4 kHz' }],
      etiquette: hertz,
    },
  ),
  rauch: rauch(
    'La structure de Rauch (cinq admittances)',
    'Y1 de l’entrée au point A, Y2 de A à la masse, Y3 de A à e−, Y4 de A à la sortie, Y5 de e− à la sortie.',
    [
      { k: 'R', label: 'Y1' },
      { k: 'R', label: 'Y2' },
      { k: 'R', label: 'Y3' },
      { k: 'R', label: 'Y4' },
      { k: 'R', label: 'Y5' },
    ],
    'H = − Y1Y3 / [Y3Y4 + Y5(Y1 + Y2 + Y3 + Y4)]',
  ),
  rauchPb: rauch(
    'Le passe-bas de Rauch',
    'Trois résistances égales R et deux condensateurs : C2 vers la masse, C5 dans la boucle.',
    [
      { k: 'R', label: 'R' },
      { k: 'C', label: 'C2' },
      { k: 'R', label: 'R' },
      { k: 'R', label: 'R' },
      { k: 'C', label: 'C5' },
    ],
    'ω0 = 1 / (R√(C2C5)) ; m = 1,5 √(C5 / C2) ; H0 = − 1',
  ),
  rauchBande: rauch(
    'Le passe-bande de Rauch',
    'R1 à l’entrée, R2 vers la masse, deux condensateurs C égaux, R5 dans la boucle.',
    [
      { k: 'R', label: 'R1' },
      { k: 'R', label: 'R2' },
      { k: 'C', label: 'C' },
      { k: 'C', label: 'C' },
      { k: 'R', label: 'R5' },
    ],
    'H(f0) = − R5 / (2R1) ; Δf = 1 / (πR5C)',
  ),
  bodeRauch: bode(
    'Bode du passe-bas de Rauch de Butterworth',
    'Gain − 1 (0 dB) en bande passante, coupure à f0 (− 3 dB), puis − 40 dB par décade.',
    {
      H: (x: number) => cDiv(TRANSFERT.pb2(0.707)(x), cx(-1)),
      gain: { min: -60, max: 5, pas: 10 },
      decades: [-2, 1.5],
      reperes: [{ lx: 0, label: 'f₀' }],
      points: [{ lx: 0, v: -3, label: '− 3 dB', dx: -46, dy: 16 }],
    },
  ),
  reglages: chaines(
    'Régler le passe-bande de Rauch',
    'Chaque résistance a un rôle : on peut accorder f0 sans toucher au gain ni à la bande.',
    ['On modifie', 'f0', 'Gain à f0', 'Bande Δf'],
    [
      ['R1', 'change', '− R5 / (2R1)', 'inchangée'],
      ['R2', 'change seule', 'inchangé', 'inchangée'],
      ['R5', 'change', 'change', '1 / (πR5C)'],
    ],
    ['slate', 'blue', 'violet', 'green'],
  ),
};

export const FILTRAGE_CH5: CurriculumChapter = {
  id: C5,
  subjectId: 'lmd_filtrage_analogique',
  gradeLevel: 'lmd_srit_l2',
  order: 5,
  title: 'Chapitre 5 — L’amplificateur opérationnel',
  summary:
    'Décrire l’AOP et son modèle idéal, connaître ses défauts réels (produit gain-bande, vitesse de balayage, décalage), calculer les montages linéaires (suiveur, inverseur, non inverseur, sommateur, soustracteur, intégrateur, dérivateur) et les montages en régime saturé (comparateur, trigger de Schmitt).',
  contentVersion: 2,
  source: `${SOURCE}, chapitre II (amplificateur opérationnel)`,
  points: [
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C5}_p1`,
      order: 1,
      title: 'Présentation de l’AOP et modèle idéal',
      summary: 'Identifier les bornes de l’AOP, sa relation vs = Ad·ε et sa saturation, puis utiliser le modèle idéal et reconnaître le régime de fonctionnement.',
      conceptExplanation: r`L’**amplificateur opérationnel** (AOP) est un circuit intégré à cinq bornes utiles : l’entrée **inverseuse** $e^-$, l’entrée **non inverseuse** $e^+$, la **sortie** $s$ et deux alimentations symétriques $+V_{cc}$ et $-V_{cc}$ (souvent ± 15 V). Dans le boîtier classique à 8 broches du 741, $e^-$ est la broche 2, $e^+$ la 3, la sortie la 6, $+V_{cc}$ la 7 et $-V_{cc}$ la 4.

Il amplifie la **différence** entre ses entrées : $v_s = A_d\,\varepsilon$ avec $\varepsilon = v^+ - v^-$, et un gain différentiel énorme ($A_d \approx 2 \times 10^5$ pour le 741). Mais la sortie ne peut pas dépasser les alimentations : elle **sature** à $\pm V_{\text{sat}}$, un peu en dessous de $V_{cc}$ (environ ± 13,5 V sous ± 15 V). La zone linéaire est donc minuscule : $|\varepsilon| < \frac{V_{\text{sat}}}{A_d} = \frac{13{,}5}{2 \times 10^5} \approx 67{,}5\ \mu\text{V}$.

Le **modèle idéal** simplifie les calculs : gain infini, courants d’entrée nuls ($i^+ = i^- = 0$), impédance de sortie nulle.

Deux régimes existent. En **régime linéaire**, une **contre-réaction** ramène une partie de la sortie sur l’entrée $e^-$ : l’AOP s’équilibre et $\varepsilon = 0$, soit $v^+ = v^-$. En **régime saturé** (pas de contre-réaction, ou réaction sur $e^+$), la sortie vaut $+V_{\text{sat}}$ si $\varepsilon > 0$ et $-V_{\text{sat}}$ si $\varepsilon < 0$.`,
      keyRule: r`AOP idéal : $i^+ = i^- = 0$. Contre-réaction sur $e^-$ : régime linéaire, $v^+ = v^-$. Sinon : saturation, $v_s = \pm V_{\text{sat}}$ selon le signe de $\varepsilon$.`,
      workedExample: {
        title: 'Linéaire ou saturé ?',
        statement: r`Un AOP alimenté en ± 12 V ($V_{\text{sat}} = 10{,}5\ \text{V}$, $A_d = 10^5$) reçoit, sans aucune contre-réaction, $v^+ = 1{,}002\ \text{V}$ et $v^- = 1{,}000\ \text{V}$. Que vaut la sortie ?`,
        methodSteps: [
          r`$\varepsilon = v^+ - v^- = 2\ \text{mV}$.`,
          r`Si l’AOP restait linéaire : $v_s = A_d\,\varepsilon = 10^5 \times 2 \times 10^{-3} = 200\ \text{V}$, impossible.`,
          r`La sortie est donc saturée : $v_s = +V_{\text{sat}} = +10{,}5\ \text{V}$ (car $\varepsilon > 0$).`,
        ],
        conclusion: 'Sans contre-réaction, un écart de quelques millivolts suffit à saturer l’AOP : c’est le principe du comparateur.',
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Bornes de l’AOP',
          stepTitle: 'Deux entrées, une sortie, deux alimentations',
          paragraphText:
            r`• $e^-$ : entrée **inverseuse** ; $e^+$ : entrée **non inverseuse**.` + '\n' +
            r`• $s$ : la sortie.` + '\n' +
            r`• $+V_{cc}$ et $-V_{cc}$ : alimentations symétriques (souvent ± 15 V), parfois omises sur les schémas.` + '\n' +
            r`L’AOP amplifie la différence $\varepsilon = v^+ - v^-$.`,
          visualSchema: FIG.brochage,
          exercise: trou(
            `${C5}_p1_q1`,
            'L’entrée de l’AOP repérée par le signe « + » s’appelle l’entrée ___.',
            ['non inverseuse', 'inverseuse', 'de masse', 'd’alimentation'],
            0,
            'Le signe « + » repère l’entrée non inverseuse : une tension positive sur cette entrée rend la sortie positive. Le « − » repère l’entrée inverseuse.',
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Gain et saturation',
          stepTitle: 'vs = Ad · ε, limité par la saturation',
          paragraphText:
            r`• $v_s = A_d\,\varepsilon$ avec un gain énorme ($A_d \approx 2 \times 10^5$ pour le 741).` + '\n' +
            r`• La sortie reste entre $-V_{\text{sat}}$ et $+V_{\text{sat}}$ (environ ± 13,5 V sous ± 15 V).` + '\n' +
            r`• Zone linéaire : $|\varepsilon| < \frac{V_{\text{sat}}}{A_d}$, soit environ $67{,}5\ \mu\text{V}$.`,
          visualSchema: FIG.transfert,
          exercise: qcm(
            `${C5}_p1_q2`,
            r`Un AOP de gain différentiel $A_d = 10^5$, de tension de saturation ± 13 V, reçoit un écart $\varepsilon = 50\ \mu\text{V}$ entre ses entrées. Que vaut sa sortie ?`,
            [r`$5\ \text{V}$`, r`$13\ \text{V}$`, r`$50\ \text{V}$`, r`$0{,}5\ \text{V}$`],
            0,
            r`$A_d\,\varepsilon = 10^5 \times 50 \times 10^{-6} = 5\ \text{V}$, inférieur à 13 V : l’AOP est dans sa zone linéaire et $v_s = 5\ \text{V}$.`,
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Modèle idéal',
          stepTitle: 'Les trois hypothèses de l’AOP idéal',
          paragraphText:
            r`• Gain différentiel **infini**.` + '\n' +
            r`• Courants d’entrée **nuls** : $i^+ = i^- = 0$ (impédance d’entrée infinie).` + '\n' +
            r`• Impédance de sortie **nulle** : la sortie impose sa tension quelle que soit la charge.` + '\n' +
            r`Ce modèle suffit pour presque tous les calculs de montages.`,
          exercise: vraiFaux(
            `${C5}_p1_q3`,
            'Vrai ou faux : dans le modèle de l’AOP idéal, aucun courant n’entre par les bornes e+ et e−.',
            true,
            'Vrai : l’impédance d’entrée est supposée infinie, donc i+ = i− = 0. C’est cette hypothèse qui permet d’écrire la loi des nœuds sur e− sans courant vers l’AOP.',
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Régime de fonctionnement',
          stepTitle: 'Linéaire ou saturé : regarder la réaction',
          paragraphText:
            r`• Une boucle relie la sortie à $e^-$ (**contre-réaction**) : **régime linéaire**, on écrit $v^+ = v^-$.` + '\n' +
            r`• Aucune boucle, ou une boucle vers $e^+$ seulement : **régime saturé**, $v_s = \pm V_{\text{sat}}$.` + '\n' +
            r`C’est la première question à se poser devant un montage.`,
          exercise: qcm(
            `${C5}_p1_q4`,
            'Dans un montage, la sortie de l’AOP est reliée à son entrée e+ par une résistance, et rien ne relie la sortie à e−. Dans quel régime fonctionne-t-il ?',
            ['Régime saturé', 'Régime linéaire avec v+ = v−', 'Régime linéaire de gain 1', 'Il ne fonctionne pas'],
            0,
            'Une réaction sur e+ renforce l’écart au lieu de le corriger : la sortie part en saturation. C’est la structure du trigger de Schmitt.',
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Limites de la sortie',
          stepTitle: 'Le calcul linéaire ne vaut que sous Vsat',
          paragraphText:
            r`• Même en contre-réaction, la sortie ne dépasse jamais $\pm V_{\text{sat}}$.` + '\n' +
            r`• Si le calcul donne plus que $V_{\text{sat}}$, l’AOP sature et $v^+ = v^-$ n’est plus vrai.` + '\n' +
            r`• Exemple : gain − 10, entrée 2 V, alimentation ± 15 V : on n’obtient pas − 20 V mais − 13,5 V.`,
          exercise: qcm(
            `${C5}_p1_q5`,
            r`Un amplificateur inverseur de gain − 10 est alimenté en ± 12 V ($V_{\text{sat}} = 10{,}5\ \text{V}$). On applique une tension continue $v_e = 1{,}5\ \text{V}$. Que vaut $v_s$ ?`,
            [r`$-10{,}5\ \text{V}$`, r`$-15\ \text{V}$`, r`$+10{,}5\ \text{V}$`, r`$-1{,}5\ \text{V}$`],
            0,
            r`Le calcul linéaire donnerait $-15\ \text{V}$, au-delà de la saturation : la sortie se bloque à $-V_{\text{sat}} = -10{,}5\ \text{V}$.`,
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'exemple',
          stepBadge: 'Exemple',
          stepTheme: 'Zone linéaire',
          stepTitle: 'Calculer la largeur de la zone linéaire',
          paragraphText:
            r`La zone linéaire s’étend de $-\frac{V_{\text{sat}}}{A_d}$ à $+\frac{V_{\text{sat}}}{A_d}$.` + '\n' +
            r`• 741 sous ± 15 V : $\frac{13{,}5}{2 \times 10^5} \approx 67{,}5\ \mu\text{V}$.` + '\n' +
            r`• En dehors, la sortie est saturée : sans contre-réaction, l’AOP est presque toujours saturé.`,
          exercise: qcm(
            `${C5}_p1_q6`,
            r`Un AOP a un gain différentiel $A_d = 2 \times 10^5$ et une tension de saturation de 14 V. Au-delà de quel écart $|\varepsilon|$ sa sortie est-elle saturée ?`,
            [r`$70\ \mu\text{V}$`, r`$14\ \text{mV}$`, r`$7\ \mu\text{V}$`, r`$2{,}8\ \text{V}$`],
            0,
            r`$\frac{V_{\text{sat}}}{A_d} = \frac{14}{2 \times 10^5} = 7 \times 10^{-5}\ \text{V} = 70\ \mu\text{V}$.`,
          ),
        },
        relierStep(
          7,
          'l’AOP idéal',
          'Associe chaque notion à sa signification.',
          relier(
            `${C5}_p1_q7`,
            'Relie chaque élément à ce qu’il signifie.',
            [
              ['Entrée e−', 'entrée inverseuse'],
              ['i+ = i− = 0', 'AOP idéal : impédance d’entrée infinie'],
              ['Contre-réaction sur e−', 'régime linéaire, v+ = v−'],
              ['Pas de contre-réaction', 'sortie saturée à ± Vsat'],
            ],
            'Repérer la réaction est le premier réflexe : il décide de la méthode de calcul.',
          ),
        ),
      ],
    }),
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C5}_p2`,
      order: 2,
      title: 'Les défauts de l’AOP réel',
      summary: 'Connaître les paramètres réels de l’AOP et calculer leurs effets : produit gain-bande, vitesse de balayage, tension de décalage, taux de réjection du mode commun.',
      conceptExplanation: r`Un AOP réel s’écarte de l’idéal. Son **impédance d’entrée** est grande mais finie (2 MΩ pour le 741, bien plus pour un AOP à entrée JFET), son **impédance de sortie** vaut quelques dizaines d’ohms.

Son gain n’est énorme qu’en basse fréquence. Le **produit gain-bande** (GBW) est constant : un montage de gain $A$ a une bande passante $f_c \approx \frac{\text{GBW}}{A}$. Avec GBW = 1 MHz, un gain de 10 laisse 100 kHz de bande.

La sortie ne peut pas varier plus vite que la **vitesse de balayage** (slew rate) $SR$, en V/µs. Une sinusoïde d’amplitude $V_m$ et de fréquence $f$ a une pente maximale $2\pi f V_m$ ; elle n’est restituée sans déformation que si $f \leq \frac{SR}{2\pi V_m}$. Avec $SR = 0{,}5\ \text{V/µs}$ et $V_m = 10\ \text{V}$ : environ 8 kHz seulement.

En continu, une **tension de décalage** (offset) de 1 à 5 mV existe entre les entrées : elle est amplifiée comme le signal, par le gain non inverseur $1 + \frac{R_2}{R_1}$. Les **courants de polarisation** des entrées, de l’ordre de 80 nA pour le 741, créent aussi de petites tensions d’erreur.

Enfin, l’AOP amplifie un peu la tension **commune** aux deux entrées : le **taux de réjection du mode commun** $\text{TRMC} = \frac{A_d}{A_{mc}}$ (90 dB pour le 741) mesure sa capacité à ne garder que la différence.`,
      keyRule: r`Bande d’un montage : $\frac{\text{GBW}}{A}$. Sinusoïde sans déformation : $f \leq \frac{SR}{2\pi V_m}$. Décalage en sortie : $V_{os}\left(1 + \frac{R_2}{R_1}\right)$.`,
      workedExample: {
        title: 'Un préamplificateur est-il assez rapide ?',
        statement: r`On veut amplifier un signal audio (jusqu’à 20 kHz) avec un gain de 100 et une sortie de 5 V d’amplitude. On hésite entre un AOP de GBW 1 MHz et SR 0,5 V/µs, et un AOP de GBW 3 MHz et SR 13 V/µs.`,
        methodSteps: [
          r`Premier AOP : bande $\frac{10^6}{100} = 10\ \text{kHz}$, insuffisante ; et $\frac{SR}{2\pi V_m} = \frac{0{,}5 \times 10^6}{2\pi \times 5} \approx 16\ \text{kHz}$, insuffisant aussi.`,
          r`Second AOP : bande $\frac{3 \times 10^6}{100} = 30\ \text{kHz}$ et $\frac{13 \times 10^6}{2\pi \times 5} \approx 414\ \text{kHz}$ : les deux conditions sont remplies.`,
          'On choisit le second (ou on répartit le gain sur deux étages de gain 10).',
        ],
        conclusion: 'Le produit gain-bande et la vitesse de balayage se vérifient toujours avant de choisir un AOP.',
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Paramètres réels',
          stepTitle: 'Ce qui distingue l’AOP réel de l’idéal',
          paragraphText:
            r`• Impédance d’entrée finie (2 MΩ), impédance de sortie non nulle (75 Ω).` + '\n' +
            r`• Gain limité en fréquence : **produit gain-bande**.` + '\n' +
            r`• Pente de sortie limitée : **vitesse de balayage**.` + '\n' +
            r`• En continu : **tension de décalage** et courants de polarisation.` + '\n' +
            r`• **TRMC** : réjection de la tension commune aux deux entrées.`,
          visualSchema: FIG.defauts,
          exercise: qcm(
            `${C5}_p2_q1`,
            'Comment s’appelle le rapport entre le gain différentiel d’un AOP et son gain de mode commun ?',
            ['Le taux de réjection du mode commun (TRMC)', 'Le produit gain-bande', 'La vitesse de balayage', 'La tension de décalage'],
            0,
            'TRMC = Ad / Amc : plus il est grand, mieux l’AOP ignore la tension commune aux deux entrées pour ne garder que leur différence.',
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Produit gain-bande',
          stepTitle: 'Plus de gain, moins de bande',
          paragraphText:
            r`Le produit (gain du montage) × (bande passante) est constant : $A \times f_c = \text{GBW}$.` + '\n' +
            r`• Exemple : GBW = 1 MHz et gain 10 donnent $f_c = 100\ \text{kHz}$.` + '\n' +
            r`• Pour beaucoup de gain sur une large bande, on répartit le gain sur plusieurs étages.`,
          formula: { name: 'Produit gain-bande', formula: r`f_c \approx \frac{\text{GBW}}{A}` },
          exercise: qcm(
            `${C5}_p2_q2`,
            'Un AOP a un produit gain-bande de 1 MHz. On l’utilise dans un amplificateur de gain 50. Quelle est environ la bande passante du montage ?',
            ['20 kHz', '50 MHz', '1 MHz', '200 kHz'],
            0,
            r`$f_c \approx \frac{\text{GBW}}{A} = \frac{10^6}{50} = 20\ \text{kHz}$.`,
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Vitesse de balayage',
          stepTitle: 'La sortie ne peut pas varier plus vite que SR',
          paragraphText:
            r`La **vitesse de balayage** $SR$ (en V/µs) limite la pente de la sortie.` + '\n' +
            r`• Une sinusoïde d’amplitude $V_m$ a une pente maximale $2\pi f V_m$.` + '\n' +
            r`• Sans déformation si $f \leq \frac{SR}{2\pi V_m}$.` + '\n' +
            r`• Exemple : 0,5 V/µs et 10 V d’amplitude : environ 8 kHz.` + '\n' +
            r`Au-delà, la sinusoïde se déforme en triangle.`,
          exercise: qcm(
            `${C5}_p2_q3`,
            r`Un AOP a une vitesse de balayage de 13 V/µs. Jusqu’à quelle fréquence peut-il délivrer une sinusoïde de 10 V d’amplitude sans la déformer ?`,
            [r`$207\ \text{kHz}$`, r`$1{,}3\ \text{MHz}$`, r`$20{,}7\ \text{kHz}$`, r`$130\ \text{kHz}$`],
            0,
            r`$f_{\max} = \frac{SR}{2\pi V_m} = \frac{13 \times 10^6}{2\pi \times 10} \approx 207\ \text{kHz}$.`,
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Tension de décalage',
          stepTitle: 'Le décalage est amplifié comme le signal',
          paragraphText:
            r`• La tension de décalage $V_{os}$ se comporte comme une petite source sur l’entrée $e^+$.` + '\n' +
            r`• Elle est amplifiée par le gain **non inverseur** $1 + \frac{R_2}{R_1}$, même dans un montage inverseur.` + '\n' +
            r`• Exemple : 2 mV avec un gain de 101 donnent environ 0,2 V continus en sortie.`,
          exercise: qcm(
            `${C5}_p2_q4`,
            r`Un AOP a une tension de décalage de 1 mV. Il est monté en non inverseur avec $R_1 = 1\ \text{k}\Omega$ et $R_2 = 47\ \text{k}\Omega$, entrée à la masse. Quelle tension continue parasite trouve-t-on en sortie ?`,
            [r`$48\ \text{mV}$`, r`$1\ \text{mV}$`, r`$47\ \text{mV}$`, r`$0{,}48\ \text{V}$`],
            0,
            r`Le décalage est multiplié par $1 + \frac{R_2}{R_1} = 1 + 47 = 48$ : $48 \times 1\ \text{mV} = 48\ \text{mV}$.`,
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'TRMC',
          stepTitle: 'Le TRMC en décibels',
          paragraphText:
            r`$\text{TRMC} = \frac{A_d}{A_{mc}}$, souvent donné en dB : $20 \log \frac{A_d}{A_{mc}}$.` + '\n' +
            r`• 741 : environ 90 dB.` + '\n' +
            r`• Un grand TRMC est essentiel pour mesurer un petit écart entre deux tensions élevées (pont de capteur, ligne différentielle).`,
          exercise: qcm(
            `${C5}_p2_q5`,
            r`Un AOP a un gain différentiel $A_d = 10^5$ et un gain de mode commun $A_{mc} = 1$. Que vaut son TRMC en décibels ?`,
            ['100 dB', '50 dB', '10 dB', '5 dB'],
            0,
            r`$\text{TRMC} = 20 \log \frac{10^5}{1} = 20 \times 5 = 100\ \text{dB}$.`,
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Choix d’un AOP',
          stepTitle: 'Vérifier un AOP avant de l’utiliser',
          paragraphText:
            r`1. Bande : il faut $\text{GBW} \geq A \times f_{\max}$ (avec de la marge).` + '\n' +
            r`2. Vitesse : il faut $SR \geq 2\pi f_{\max} V_m$.` + '\n' +
            r`3. En continu : vérifier que $V_{os}\left(1 + \frac{R_2}{R_1}\right)$ reste acceptable.` + '\n' +
            r`Si une condition échoue, choisir un AOP plus rapide ou répartir le gain.`,
          exercise: qcm(
            `${C5}_p2_q6`,
            'On veut un amplificateur de gain 20 dont la bande passante atteigne 50 kHz. Quel produit gain-bande minimal faut-il à l’AOP ?',
            ['1 MHz', '70 kHz', '2,5 kHz', '20 MHz'],
            0,
            r`$\text{GBW} \geq A \times f_{\max} = 20 \times 50\ \text{kHz} = 1\ \text{MHz}$ ; on prendra en pratique un AOP plus rapide pour garder de la marge.`,
          ),
        },
        relierStep(
          7,
          'les défauts de l’AOP',
          'Associe chaque défaut à son effet.',
          relier(
            `${C5}_p2_q7`,
            'Relie chaque paramètre à ce qu’il limite.',
            [
              ['Produit gain-bande', 'la bande passante d’un montage'],
              ['Vitesse de balayage', 'la pente maximale de la sortie'],
              ['Tension de décalage', 'une tension continue parasite en sortie'],
              ['TRMC', 'le rejet de la tension commune'],
            ],
            'Ces défauts sont négligeables en basse fréquence, mais décident du choix de l’AOP dès que le signal est rapide ou très faible.',
          ),
        ),
      ],
    }),
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C5}_p3`,
      order: 3,
      title: 'Les montages linéaires fondamentaux',
      summary: 'Calculer le suiveur, l’inverseur, le non-inverseur, le sommateur et le soustracteur avec v+ = v− et i+ = i− = 0.',
      conceptExplanation: r`En régime linéaire, deux relations suffisent : $v^+ = v^-$ et $i^+ = i^- = 0$. On écrit ensuite la loi des nœuds (ou le théorème de Millman) sur l’entrée $e^-$.

Le **suiveur** (sortie reliée directement à $e^-$, signal sur $e^+$) donne $v_s = v_e$ : gain 1, impédance d’entrée très grande, impédance de sortie presque nulle. C’est l’**étage tampon** qui supprime l’effet de charge.

L’**inverseur** ($R_1$ de l’entrée vers $e^-$, $R_2$ de la sortie vers $e^-$, $e^+$ à la masse) : $e^-$ est une **masse virtuelle** ($v^- = v^+ = 0$), le même courant traverse $R_1$ et $R_2$, d’où $v_s = -\frac{R_2}{R_1} v_e$. Son impédance d’entrée vaut $R_1$.

Le **non-inverseur** (signal sur $e^+$, $R_1$ de $e^-$ à la masse, $R_2$ de la sortie à $e^-$) : $v^- = \frac{R_1}{R_1 + R_2} v_s = v_e$, d’où $v_s = \left(1 + \frac{R_2}{R_1}\right) v_e$, gain positif et toujours supérieur ou égal à 1.

Le **sommateur inverseur** additionne les courants de plusieurs entrées dans la masse virtuelle : $v_s = -R\left(\frac{v_1}{R_1} + \frac{v_2}{R_2} + \frac{v_3}{R_3}\right)$, soit $-(v_1 + v_2 + v_3)$ si toutes les résistances sont égales (mélangeur, convertisseur numérique-analogique). Le **soustracteur** amplifie une différence : avec $R_3 = R_1$ et $R_4 = R_2$, $v_s = \frac{R_2}{R_1}(v_2 - v_1)$.`,
      keyRule: r`Suiveur : $v_s = v_e$. Inverseur : $-\frac{R_2}{R_1}$, $Z_e = R_1$. Non-inverseur : $1 + \frac{R_2}{R_1}$. Sommateur : $-R\sum\frac{v_i}{R_i}$. Soustracteur : $\frac{R_2}{R_1}(v_2 - v_1)$.`,
      workedExample: {
        title: 'Amplifier un capteur de température',
        statement: r`Un capteur délivre 10 mV par degré. On veut 100 mV par degré, gain positif, sans charger le capteur. Proposer un montage et ses résistances.`,
        methodSteps: [
          'Gain positif et impédance d’entrée très grande : montage non inverseur.',
          r`Il faut $1 + \frac{R_2}{R_1} = 10$, soit $\frac{R_2}{R_1} = 9$.`,
          r`Par exemple $R_1 = 10\ \text{k}\Omega$ et $R_2 = 91\ \text{k}\Omega$ (E24), qui donnent un gain de 10,1.`,
        ],
        conclusion: r`Non-inverseur avec $R_1 = 10\ \text{k}\Omega$ et $R_2 = 91\ \text{k}\Omega$ : à 25 °C, le capteur fournit 0,25 V et la sortie 2,5 V.`,
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Suiveur',
          stepTitle: 'Le suiveur, étage tampon',
          paragraphText:
            r`Sortie reliée à $e^-$, signal sur $e^+$ : $v^- = v_s$ et $v^- = v^+ = v_e$, donc $v_s = v_e$.` + '\n' +
            r`• Gain 1, mais impédance d’entrée très grande et impédance de sortie presque nulle.` + '\n' +
            r`• Il sert à **isoler** un étage du suivant : il supprime l’effet de charge.`,
          visualSchema: FIG.suiveur,
          exercise: trou(
            `${C5}_p3_q1`,
            'Le montage suiveur à AOP a un gain en tension égal à ___.',
            ['1', '0', '− 1', 'l’infini'],
            0,
            'v+ = v− et v− = vs donnent vs = ve : gain 1. Son intérêt est l’adaptation d’impédance, pas l’amplification.',
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Inverseur',
          stepTitle: 'L’amplificateur inverseur',
          paragraphText:
            r`$e^+$ à la masse, donc $e^-$ est une **masse virtuelle**.` + '\n' +
            r`• Le courant $\frac{v_e}{R_1}$ traverse aussi $R_2$ : $v_s = -\frac{R_2}{R_1} v_e$.` + '\n' +
            r`• Impédance d’entrée : $R_1$.` + '\n' +
            r`• Exemple : $R_1 = 10\ \text{k}\Omega$, $R_2 = 220\ \text{k}\Omega$ : gain − 22.`,
          formula: { name: 'Montage inverseur', formula: r`v_s = -\frac{R_2}{R_1}\,v_e` },
          visualSchema: FIG.inverseur,
          exercise: qcm(
            `${C5}_p3_q2`,
            r`Un amplificateur inverseur a $R_1 = 4{,}7\ \text{k}\Omega$ et $R_2 = 47\ \text{k}\Omega$. On applique $v_e = 0{,}3\ \text{V}$. Que vaut $v_s$ ?`,
            [r`$-3\ \text{V}$`, r`$+3\ \text{V}$`, r`$-3{,}3\ \text{V}$`, r`$-0{,}03\ \text{V}$`],
            0,
            r`$v_s = -\frac{47}{4{,}7} \times 0{,}3 = -10 \times 0{,}3 = -3\ \text{V}$.`,
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Non-inverseur',
          stepTitle: 'L’amplificateur non inverseur',
          paragraphText:
            r`Signal sur $e^+$ ; $R_1$ et $R_2$ forment un diviseur de la sortie vers $e^-$ : $v^- = \frac{R_1}{R_1 + R_2} v_s = v_e$.` + '\n' +
            r`• $v_s = \left(1 + \frac{R_2}{R_1}\right) v_e$ : gain positif, au moins égal à 1.` + '\n' +
            r`• Impédance d’entrée très grande (l’entrée attaque $e^+$).`,
          formula: { name: 'Montage non inverseur', formula: r`v_s = \left(1 + \frac{R_2}{R_1}\right) v_e` },
          visualSchema: FIG.nonInverseur,
          exercise: qcm(
            `${C5}_p3_q3`,
            r`Un amplificateur non inverseur a $R_1 = 1\ \text{k}\Omega$ (vers la masse) et $R_2 = 9{,}1\ \text{k}\Omega$ (retour). On applique $v_e = 0{,}2\ \text{V}$. Que vaut $v_s$ ?`,
            [r`$2{,}02\ \text{V}$`, r`$1{,}82\ \text{V}$`, r`$-1{,}82\ \text{V}$`, r`$0{,}2\ \text{V}$`],
            0,
            r`Gain $1 + \frac{9{,}1}{1} = 10{,}1$, donc $v_s = 10{,}1 \times 0{,}2 = 2{,}02\ \text{V}$. 1,82 V oublie le « 1 + ».`,
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Masse virtuelle',
          stepTitle: 'La méthode de calcul en régime linéaire',
          paragraphText:
            r`1. Vérifier la contre-réaction sur $e^-$.` + '\n' +
            r`2. Calculer $v^+$ (souvent 0 ou $v_e$).` + '\n' +
            r`3. Écrire $v^- = v^+$.` + '\n' +
            r`4. Loi des nœuds en $e^-$ avec $i^- = 0$ : tout le courant d’entrée passe dans la branche de retour.`,
          exercise: qcm(
            `${C5}_p3_q4`,
            'Dans un amplificateur inverseur idéal en régime linéaire, quel est le potentiel de l’entrée e− ?',
            ['0 V : c’est une masse virtuelle', 'La tension d’entrée ve', 'La tension de sortie vs', '+ Vsat'],
            0,
            'e+ est relié à la masse, donc v+ = 0 ; en régime linéaire v− = v+ = 0. L’entrée e− est au potentiel de la masse sans y être reliée : masse virtuelle.',
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'exemple',
          stepBadge: 'Exemple',
          stepTheme: 'Sommateur',
          stepTitle: 'Additionner des tensions',
          paragraphText:
            r`Plusieurs entrées, chacune par sa résistance, vers la masse virtuelle :` + '\n' +
            r`$v_s = -R\left(\frac{v_1}{R_1} + \frac{v_2}{R_2} + \frac{v_3}{R_3}\right)$.` + '\n' +
            r`• Résistances toutes égales : $v_s = -(v_1 + v_2 + v_3)$.` + '\n' +
            r`• Usages : mélangeur audio, convertisseur numérique-analogique à résistances pondérées.`,
          visualSchema: FIG.sommateur,
          exercise: qcm(
            `${C5}_p3_q5`,
            r`Un sommateur inverseur a quatre résistances égales de $10\ \text{k}\Omega$ (trois entrées et le retour). On applique $v_1 = 1\ \text{V}$, $v_2 = -0{,}5\ \text{V}$ et $v_3 = 2\ \text{V}$. Que vaut $v_s$ ?`,
            [r`$-2{,}5\ \text{V}$`, r`$+2{,}5\ \text{V}$`, r`$-3{,}5\ \text{V}$`, r`$-0{,}83\ \text{V}$`],
            0,
            r`$v_s = -(1 - 0{,}5 + 2) = -2{,}5\ \text{V}$.`,
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'exemple',
          stepBadge: 'Exemple',
          stepTheme: 'Soustracteur',
          stepTitle: 'Amplifier une différence',
          paragraphText:
            r`$v_1$ par $R_1$ vers $e^-$ (retour $R_2$), $v_2$ par $R_3$ vers $e^+$ ($R_4$ à la masse).` + '\n' +
            r`• Si $R_3 = R_1$ et $R_4 = R_2$ : $v_s = \frac{R_2}{R_1}(v_2 - v_1)$.` + '\n' +
            r`• Toutes les résistances égales : $v_s = v_2 - v_1$.` + '\n' +
            r`Usage : mesurer l’écart d’un pont de capteur en ignorant la tension commune.`,
          visualSchema: FIG.soustracteur,
          exercise: qcm(
            `${C5}_p3_q6`,
            r`Un soustracteur a $\frac{R_2}{R_1} = \frac{R_4}{R_3} = 10$. Un pont de capteur lui fournit $v_1 = 2{,}00\ \text{V}$ et $v_2 = 2{,}05\ \text{V}$. Que vaut $v_s$ ?`,
            [r`$0{,}5\ \text{V}$`, r`$20{,}5\ \text{V}$`, r`$-0{,}5\ \text{V}$`, r`$0{,}05\ \text{V}$`],
            0,
            r`$v_s = 10 \times (2{,}05 - 2{,}00) = 10 \times 0{,}05 = 0{,}5\ \text{V}$ : seule la différence est amplifiée.`,
          ),
        },
        relierStep(
          7,
          'les montages linéaires',
          'Associe chaque montage à son gain.',
          relier(
            `${C5}_p3_q7`,
            'Relie chaque montage à sa relation.',
            [
              ['Suiveur', 'vs = ve'],
              ['Inverseur', 'vs = − (R2 / R1) ve'],
              ['Non-inverseur', 'vs = (1 + R2 / R1) ve'],
              ['Sommateur à résistances égales', 'vs = − (v1 + v2 + v3)'],
            ],
            'Tous se calculent avec v+ = v− et i− = 0.',
          ),
        ),
      ],
    }),
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C5}_p4`,
      order: 4,
      title: 'Intégrateur, dérivateur et régime saturé',
      summary: 'Calculer l’intégrateur et le dérivateur, puis les montages en saturation : comparateur simple et trigger de Schmitt.',
      conceptExplanation: r`En remplaçant une résistance de l’inverseur par un condensateur, on obtient des opérations mathématiques. **Intégrateur** (R à l’entrée, C dans le retour) : le courant $\frac{v_e}{R}$ charge C, donc $v_s = -\frac{1}{RC}\int v_e\,dt$ ; en complexe, $\underline{H} = -\frac{1}{jRC\omega}$. Une tension constante donne une rampe, un signal carré donne un triangle. Mais la moindre tension de décalage est intégrée sans fin et l’amène à saturation : on place une **résistance de fuite** $R_0$ en parallèle sur C ; le montage intègre alors au-dessus de $f_0 = \frac{1}{2\pi R_0 C}$.

**Dérivateur** (C à l’entrée, R dans le retour) : $v_s = -RC\,\frac{dv_e}{dt}$. Un triangle devient un carré. Son gain croît avec la fréquence, ce qui le rend sensible au bruit.

En **régime saturé**, la sortie ne prend que deux valeurs. Le **comparateur simple** (sans réaction) compare $v_e$ à une référence : $v_s = +V_{\text{sat}}$ si $v^+ > v^-$, $-V_{\text{sat}}$ sinon. Avec un signal bruité proche du seuil, il bascule plusieurs fois de suite.

Le **trigger de Schmitt** corrige ce défaut par une réaction **positive** : dans la version inverseuse, $v_e$ attaque $e^-$, et $e^+$ reçoit une fraction de la sortie par le diviseur $R_1$ (vers la masse), $R_2$ (vers la sortie). Il y a deux **seuils** $\pm V_h = \pm\frac{R_1}{R_1 + R_2} V_{\text{sat}}$ ; la sortie bascule à $+V_h$ quand $v_e$ monte et à $-V_h$ quand il descend : c’est l’**hystérésis**, de largeur $\frac{2R_1 V_{\text{sat}}}{R_1 + R_2}$. Un bruit plus petit que cette largeur ne provoque plus de basculements parasites.`,
      keyRule: r`Intégrateur : $-\frac{1}{RC}\int v_e\,dt$, avec $R_0$ contre la dérive. Dérivateur : $-RC\frac{dv_e}{dt}$. Schmitt : seuils $\pm\frac{R_1}{R_1 + R_2}V_{\text{sat}}$, hystérésis $\frac{2R_1V_{\text{sat}}}{R_1 + R_2}$.`,
      workedExample: {
        title: 'Un générateur de rampe',
        statement: r`Un intégrateur a $R = 100\ \text{k}\Omega$ et $C = 1\ \mu\text{F}$ ; sa sortie part de 0 V. On applique $v_e = -0{,}5\ \text{V}$ constant. Au bout de combien de temps la sortie atteint-elle $+V_{\text{sat}} = 13\ \text{V}$ ?`,
        methodSteps: [
          r`$RC = 10^5 \times 10^{-6} = 0{,}1\ \text{s}$.`,
          r`$v_s(t) = -\frac{1}{RC} v_e\,t = -\frac{-0{,}5}{0{,}1}\,t = 5t$ (en volts, t en secondes) : une rampe de 5 V/s.`,
          r`$5t = 13$ donne $t = 2{,}6\ \text{s}$.`,
        ],
        conclusion: 'La sortie monte de 5 V par seconde et sature au bout de 2,6 s : un intégrateur transforme une tension constante en rampe.',
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Intégrateur',
          stepTitle: 'Le condensateur dans le retour intègre',
          paragraphText:
            r`R à l’entrée, C dans la boucle de retour : $v_s = -\frac{1}{RC}\int v_e\,dt$.` + '\n' +
            r`• En complexe : $\underline{H} = -\frac{1}{jRC\omega}$ (− 20 dB par décade).` + '\n' +
            r`• Une tension constante donne une **rampe** ; un carré donne un **triangle**.`,
          formula: { name: 'Intégrateur', formula: r`v_s(t) = -\frac{1}{RC}\int v_e(t)\,dt` },
          visualSchema: FIG.integrateur,
          exercise: qcm(
            `${C5}_p4_q1`,
            r`Un intégrateur a $R = 10\ \text{k}\Omega$ et $C = 100\ \text{nF}$ ; sa sortie part de 0 V. On applique $v_e = 1\ \text{V}$ constant. Que vaut $v_s$ au bout de 2 ms ?`,
            [r`$-2\ \text{V}$`, r`$+2\ \text{V}$`, r`$-0{,}2\ \text{V}$`, r`$-20\ \text{V}$`],
            0,
            r`$RC = 10^4 \times 10^{-7} = 1\ \text{ms}$ : la sortie descend de $\frac{1}{10^{-3}} = 1\,000\ \text{V/s}$, soit $-2\ \text{V}$ en 2 ms.`,
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Dérive',
          stepTitle: 'L’intégrateur idéal finit saturé',
          paragraphText:
            r`• La tension de décalage, même de 1 mV, est intégrée sans fin : la sortie dérive jusqu’à la saturation.` + '\n' +
            r`• Remède : une résistance $R_0$ en parallèle sur C.` + '\n' +
            r`• Le montage intègre alors au-dessus de $f_0 = \frac{1}{2\pi R_0 C}$ ; exemple : 1 MΩ et 100 nF donnent 1,59 Hz.`,
          exercise: qcm(
            `${C5}_p4_q2`,
            r`Un intégrateur a une résistance de fuite $R_0 = 100\ \text{k}\Omega$ en parallèle sur $C = 10\ \text{nF}$. Au-dessus de quelle fréquence se comporte-t-il en intégrateur ?`,
            [r`$159\ \text{Hz}$`, r`$1{,}59\ \text{kHz}$`, r`$15{,}9\ \text{Hz}$`, r`$1\ \text{kHz}$`],
            0,
            r`$f_0 = \frac{1}{2\pi R_0 C} = \frac{1}{2\pi \times 10^5 \times 10^{-8}} = \frac{1}{6{,}28 \times 10^{-3}} \approx 159\ \text{Hz}$.`,
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Dérivateur',
          stepTitle: 'Le condensateur à l’entrée dérive',
          paragraphText:
            r`C à l’entrée, R dans le retour : $v_s = -RC\,\frac{dv_e}{dt}$.` + '\n' +
            r`• Une rampe donne une tension constante ; un triangle donne un **carré**.` + '\n' +
            r`• Son gain croît avec la fréquence : il amplifie le bruit, on le limite souvent par une petite résistance en série avec C.`,
          visualSchema: FIG.derivateur,
          exercise: qcm(
            `${C5}_p4_q3`,
            r`Un dérivateur a $R = 10\ \text{k}\Omega$ et $C = 100\ \text{nF}$. Son entrée est une rampe qui monte de 500 V/s. Que vaut $v_s$ ?`,
            [r`$-0{,}5\ \text{V}$`, r`$+0{,}5\ \text{V}$`, r`$-5\ \text{V}$`, r`$-500\ \text{V}$`],
            0,
            r`$RC = 1\ \text{ms}$, donc $v_s = -10^{-3} \times 500 = -0{,}5\ \text{V}$, constant tant que la pente ne change pas.`,
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Comparateur',
          stepTitle: 'Le comparateur simple',
          paragraphText:
            r`Sans contre-réaction, l’AOP compare ses deux entrées :` + '\n' +
            r`• $v^+ > v^-$ : $v_s = +V_{\text{sat}}$ ;` + '\n' +
            r`• $v^+ < v^-$ : $v_s = -V_{\text{sat}}$.` + '\n' +
            r`On place le signal sur une entrée et une tension de référence sur l’autre (exemple : seuil de 2 V).`,
          visualSchema: FIG.comparateur,
          exercise: qcm(
            `${C5}_p4_q4`,
            r`Un comparateur reçoit le signal $v_e$ sur $e^+$ et une référence de 3 V sur $e^-$ ; il est alimenté en ± 12 V ($V_{\text{sat}} = 11\ \text{V}$). Que vaut la sortie quand $v_e = 2{,}8\ \text{V}$ ?`,
            [r`$-11\ \text{V}$`, r`$+11\ \text{V}$`, r`$-0{,}2\ \text{V}$`, r`$0\ \text{V}$`],
            0,
            r`$v^+ = 2{,}8\ \text{V} < v^- = 3\ \text{V}$ : $\varepsilon < 0$, la sortie est à $-V_{\text{sat}} = -11\ \text{V}$.`,
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Trigger de Schmitt',
          stepTitle: 'Calculer les seuils du trigger',
          paragraphText:
            r`Trigger inverseur : $v_e$ sur $e^-$, $e^+$ relié au diviseur $R_1$ (masse), $R_2$ (sortie).` + '\n' +
            r`• $v^+ = \frac{R_1}{R_1 + R_2} v_s$, avec $v_s = \pm V_{\text{sat}}$.` + '\n' +
            r`• Seuils : $\pm V_h = \pm\frac{R_1}{R_1 + R_2}V_{\text{sat}}$.` + '\n' +
            r`• Exemple : $R_1 = 10\ \text{k}\Omega$, $R_2 = 20\ \text{k}\Omega$, $V_{\text{sat}} = 12\ \text{V}$ : ± 4 V.`,
          visualSchema: FIG.schmitt,
          exercise: qcm(
            `${C5}_p4_q5`,
            r`Un trigger de Schmitt inverseur a $R_1 = 10\ \text{k}\Omega$ (de $e^+$ à la masse), $R_2 = 40\ \text{k}\Omega$ (de la sortie à $e^+$) et $V_{\text{sat}} = 15\ \text{V}$. Quels sont ses seuils de basculement ?`,
            [r`$\pm 3\ \text{V}$`, r`$\pm 3{,}75\ \text{V}$`, r`$\pm 15\ \text{V}$`, r`$\pm 12\ \text{V}$`],
            0,
            r`$V_h = \frac{10}{10 + 40} \times 15 = 0{,}2 \times 15 = 3\ \text{V}$ : seuils $\pm 3\ \text{V}$.`,
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'exemple',
          stepBadge: 'Exemple',
          stepTheme: 'Hystérésis',
          stepTitle: 'Pourquoi l’hystérésis supprime les rebonds',
          paragraphText:
            r`• Un comparateur simple bascule plusieurs fois si un signal bruité passe lentement par le seuil.` + '\n' +
            r`• Le trigger ne rebascule qu’après avoir franchi **l’autre** seuil.` + '\n' +
            r`• Largeur de l’hystérésis : $\frac{2R_1 V_{\text{sat}}}{R_1 + R_2}$ ; elle doit dépasser l’amplitude du bruit.`,
          visualSchema: FIG.cycle,
          exercise: qcm(
            `${C5}_p4_q6`,
            r`Un trigger de Schmitt a $R_1 = 10\ \text{k}\Omega$, $R_2 = 100\ \text{k}\Omega$ et $V_{\text{sat}} = 11\ \text{V}$. Quelle est la largeur de son hystérésis ?`,
            [r`$2\ \text{V}$`, r`$1\ \text{V}$`, r`$22\ \text{V}$`, r`$0{,}2\ \text{V}$`],
            0,
            r`$\frac{2R_1V_{\text{sat}}}{R_1 + R_2} = \frac{2 \times 10 \times 11}{110} = 2\ \text{V}$ (seuils à ± 1 V) : un bruit de moins de 2 V crête à crête ne fait plus basculer la sortie.`,
          ),
        },
        relierStep(
          7,
          'les montages non linéaires',
          'Associe chaque montage à ce qu’il fait.',
          relier(
            `${C5}_p4_q7`,
            'Relie chaque montage à son effet.',
            [
              ['Intégrateur', 'un carré devient un triangle'],
              ['Dérivateur', 'un triangle devient un carré'],
              ['Comparateur simple', 'sortie ± Vsat selon le signe de ε'],
              ['Trigger de Schmitt', 'deux seuils : hystérésis'],
            ],
            'Les deux premiers fonctionnent en régime linéaire, les deux derniers en régime saturé.',
          ),
        ),
      ],
    }),
  ],
};

export const FILTRAGE_CH6: CurriculumChapter = {
  id: C6,
  subjectId: 'lmd_filtrage_analogique',
  gradeLevel: 'lmd_srit_l2',
  order: 6,
  title: 'Chapitre 6 — Les filtres actifs',
  summary:
    'Concevoir des filtres actifs à amplificateur opérationnel : passe-bas et passe-haut du premier ordre, passe-bande par cascade, puis filtres du deuxième ordre à structure de Rauch (passe-bas, passe-haut, passe-bande) et leur dimensionnement.',
  contentVersion: 2,
  source: `${SOURCE}, chapitre II (filtres actifs)`,
  points: [
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C6}_p1`,
      order: 1,
      title: 'Les filtres actifs du premier ordre',
      summary: 'Calculer les passe-bas et passe-haut actifs inverseurs, et dimensionner un filtre actif à partir d’un gain et d’une coupure.',
      conceptExplanation: r`Un **filtre actif** associe un AOP à des résistances et des condensateurs. Il lève les limites du passif : il peut **amplifier**, son impédance de sortie presque nulle supprime l’**effet de charge** (on peut cascader les étages sans recalcul) et il se passe de bobines. En contrepartie, il faut une alimentation, et l’AOP limite le fonctionnement en haute fréquence (produit gain-bande).

Le **passe-bas inverseur** est un inverseur dont la résistance de retour $R_2$ est shuntée par un condensateur C : $Z_2 = \frac{R_2}{1 + jR_2C\omega}$, d’où $\underline{H} = -\frac{Z_2}{R_1} = -\frac{R_2/R_1}{1 + jR_2C\omega}$. Gain en bande passante $-\frac{R_2}{R_1}$, coupure $f_c = \frac{1}{2\pi R_2 C}$. Exemple : $R_1 = 10\ \text{k}\Omega$, $R_2 = 100\ \text{k}\Omega$, $C = 1{,}6\ \text{nF}$ : gain 10 (+ 20 dB) et $f_c \approx 995\ \text{Hz}$.

Le **passe-haut inverseur** place un condensateur en série avec $R_1$ : $Z_1 = R_1 + \frac{1}{jC\omega}$, d’où $\underline{H} = -\frac{R_2}{R_1}\,\frac{jR_1C\omega}{1 + jR_1C\omega}$. Gain en haute fréquence $-\frac{R_2}{R_1}$, coupure $f_c = \frac{1}{2\pi R_1 C}$.

Le signe moins ajoute 180° à la phase : à la coupure, le passe-bas inverseur est déphasé de $180° - 45° = 135°$. Pour un gain positif, on fait suivre un RC passif d’un non-inverseur (ou d’un suiveur).

Pour **dimensionner** : choisir C, en déduire la résistance qui fixe la coupure, puis l’autre résistance d’après le gain.`,
      keyRule: r`Passe-bas inverseur : $H_0 = -\frac{R_2}{R_1}$, $f_c = \frac{1}{2\pi R_2 C}$. Passe-haut inverseur : $H_\infty = -\frac{R_2}{R_1}$, $f_c = \frac{1}{2\pi R_1 C}$. Le signe moins ajoute 180°.`,
      workedExample: {
        title: 'Un filtre anti-repliement avec gain',
        statement: r`Avant un convertisseur, on veut un passe-bas de gain 5 et de coupure 4 kHz, avec une impédance d’entrée de 10 kΩ. Dimensionner un passe-bas actif inverseur.`,
        methodSteps: [
          r`Impédance d’entrée de l’inverseur : $R_1 = 10\ \text{k}\Omega$.`,
          r`Gain 5 : $R_2 = 5 R_1 = 50\ \text{k}\Omega$, soit 51 kΩ en E24 (gain 5,1).`,
          r`Coupure : $C = \frac{1}{2\pi \times 51\,000 \times 4\,000} \approx 780\ \text{pF}$, soit 820 pF en E12 ($f_c \approx 3{,}8\ \text{kHz}$).`,
        ],
        conclusion: r`$R_1 = 10\ \text{k}\Omega$, $R_2 = 51\ \text{k}\Omega$, $C = 820\ \text{pF}$ : gain d’environ 14 dB et coupure vers 3,8 kHz.`,
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Intérêt des filtres actifs',
          stepTitle: 'Ce que l’AOP apporte au filtrage',
          paragraphText:
            r`• Un **gain** supérieur à 1, réglable par des résistances.` + '\n' +
            r`• Une impédance de sortie presque nulle : **pas d’effet de charge** entre étages.` + '\n' +
            r`• **Pas de bobine** : filtres compacts, même en basse fréquence.` + '\n' +
            r`• Limites : alimentation nécessaire, fréquences hautes limitées par l’AOP.`,
          visualSchema: FIG.atouts,
          exercise: vraiFaux(
            `${C6}_p1_q1`,
            'Vrai ou faux : on peut mettre deux filtres actifs à AOP en cascade sans que le second modifie la fonction de transfert du premier.',
            true,
            'Vrai : la sortie d’un AOP a une impédance presque nulle, elle impose sa tension quelle que soit la charge. Les fonctions de transfert se multiplient simplement.',
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Passe-bas inverseur',
          stepTitle: 'R2 // C dans le retour',
          paragraphText:
            r`$Z_2 = \frac{R_2}{1 + jR_2C\omega}$ donne $\underline{H} = -\frac{R_2/R_1}{1 + jR_2C\omega}$.` + '\n' +
            r`• Gain en bande passante : $-\frac{R_2}{R_1}$.` + '\n' +
            r`• Coupure : $f_c = \frac{1}{2\pi R_2 C}$ (c’est $R_2$, pas $R_1$).` + '\n' +
            r`• Exemple : 10 kΩ, 100 kΩ et 1,6 nF : gain 10 et $f_c \approx 995\ \text{Hz}$.`,
          formula: { name: 'Passe-bas actif inverseur', formula: r`\underline{H} = -\frac{R_2}{R_1}\cdot\frac{1}{1 + jR_2C\omega}` },
          visualSchema: FIG.pbActif,
          exercise: qcm(
            `${C6}_p1_q2`,
            r`Un passe-bas actif inverseur a $R_1 = 2{,}2\ \text{k}\Omega$, $R_2 = 22\ \text{k}\Omega$ et $C = 10\ \text{nF}$ en parallèle sur $R_2$. Quelles sont ses caractéristiques ?`,
            ['Gain + 20 dB (inverseur), coupure 723 Hz', 'Gain + 20 dB, coupure 7,23 kHz', 'Gain − 20 dB, coupure 723 Hz', 'Gain + 10 dB, coupure 72 Hz'],
            0,
            r`$\frac{R_2}{R_1} = 10$, soit + 20 dB (avec inversion) ; $f_c = \frac{1}{2\pi \times 22\,000 \times 10^{-8}} \approx 723\ \text{Hz}$. Calculer avec $R_1$ donnerait 7,23 kHz.`,
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Passe-haut inverseur',
          stepTitle: 'C en série avec R1 à l’entrée',
          paragraphText:
            r`$Z_1 = R_1 + \frac{1}{jC\omega}$ donne $\underline{H} = -\frac{R_2}{R_1}\,\frac{jR_1C\omega}{1 + jR_1C\omega}$.` + '\n' +
            r`• Gain en haute fréquence : $-\frac{R_2}{R_1}$.` + '\n' +
            r`• Coupure : $f_c = \frac{1}{2\pi R_1 C}$.` + '\n' +
            r`Le condensateur bloque en plus le continu de l’étage précédent.`,
          visualSchema: FIG.phActif,
          exercise: qcm(
            `${C6}_p1_q3`,
            r`Un passe-haut actif inverseur a $C = 100\ \text{nF}$ en série avec $R_1 = 4{,}7\ \text{k}\Omega$ à l’entrée et $R_2 = 47\ \text{k}\Omega$ dans le retour. Quelle est sa fréquence de coupure ?`,
            [r`$339\ \text{Hz}$`, r`$33{,}9\ \text{Hz}$`, r`$3{,}39\ \text{kHz}$`, r`$1{,}06\ \text{kHz}$`],
            0,
            r`Pour le passe-haut, c’est $R_1$ qui compte : $f_c = \frac{1}{2\pi \times 4\,700 \times 10^{-7}} \approx 339\ \text{Hz}$ (gain − 10 au-dessus). Avec $R_2$, on trouverait 33,9 Hz.`,
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Phase de l’inverseur',
          stepTitle: 'Le signe moins ajoute 180°',
          paragraphText:
            r`• $-1 = e^{j\pi}$ : un montage inverseur ajoute 180° à la phase.` + '\n' +
            r`• Passe-bas inverseur : la phase va de 180° à 90°, et vaut **135°** à la coupure (− 45° + 180°).` + '\n' +
            r`• On écrit parfois − 225°, c’est la même valeur à 360° près.`,
          visualSchema: FIG.bodePbActif,
          exercise: qcm(
            `${C6}_p1_q4`,
            'Quel est le déphasage de la sortie d’un passe-bas actif INVERSEUR, mesuré à sa fréquence de coupure ?',
            ['135° (ou − 225°)', '− 45°', '+ 45°', '0°'],
            0,
            'Le passe-bas seul donne − 45° à la coupure, l’inversion ajoute 180° : − 45° + 180° = 135°.',
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Dimensionnement',
          stepTitle: 'Dimensionner un passe-bas actif inverseur',
          paragraphText:
            r`1. Choisir C (série E6).` + '\n' +
            r`2. Coupure : $R_2 = \frac{1}{2\pi f_c C}$.` + '\n' +
            r`3. Gain $|A|$ : $R_1 = \frac{R_2}{|A|}$.` + '\n' +
            r`4. Arrondir et vérifier que $R_1$ (l’impédance d’entrée) n’est pas trop faible.`,
          exercise: qcm(
            `${C6}_p1_q5`,
            r`On veut un passe-bas actif inverseur de coupure 1 kHz et de gain 10, avec $C = 10\ \text{nF}$. Quelle valeur faut-il pour $R_1$ ?`,
            [r`$1{,}59\ \text{k}\Omega$`, r`$15{,}9\ \text{k}\Omega$`, r`$159\ \text{k}\Omega$`, r`$159\,\Omega$`],
            0,
            r`$R_2 = \frac{1}{2\pi \times 1\,000 \times 10^{-8}} \approx 15{,}9\ \text{k}\Omega$, puis $R_1 = \frac{R_2}{10} \approx 1{,}59\ \text{k}\Omega$.`,
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'exemple',
          stepBadge: 'Exemple',
          stepTheme: 'Gain positif',
          stepTitle: 'RC passif suivi d’un non-inverseur',
          paragraphText:
            r`Pour un gain **positif** :` + '\n' +
            r`• un RC passif fixe la coupure $\frac{1}{2\pi RC}$ ;` + '\n' +
            r`• un non-inverseur ($R_3$ vers la masse, $R_4$ en retour) apporte le gain $1 + \frac{R_4}{R_3}$ ;` + '\n' +
            r`• son impédance d’entrée très grande ne charge pas le RC.`,
          exercise: qcm(
            `${C6}_p1_q6`,
            r`Un RC passif ($R = 10\ \text{k}\Omega$, $C = 10\ \text{nF}$) est suivi d’un non-inverseur avec $R_3 = 1\ \text{k}\Omega$ vers la masse et $R_4 = 4{,}7\ \text{k}\Omega$ en retour. Quel est le gain en bande passante ?`,
            ['5,7', '4,7', '− 4,7', '1'],
            0,
            r`Le RC passe 1 en basse fréquence ; le non-inverseur multiplie par $1 + \frac{4{,}7}{1} = 5{,}7$ (environ 15 dB). La coupure reste $\frac{1}{2\pi \times 10^4 \times 10^{-8}} \approx 1{,}59\ \text{kHz}$.`,
          ),
        },
        relierStep(
          7,
          'les filtres actifs du premier ordre',
          'Associe chaque filtre à sa caractéristique.',
          relier(
            `${C6}_p1_q7`,
            'Relie chaque élément à ce qui lui correspond.',
            [
              ['Passe-bas inverseur', 'fc = 1 / (2πR2C)'],
              ['Passe-haut inverseur', 'fc = 1 / (2πR1C)'],
              ['Gain des deux montages', '− R2 / R1'],
              ['Inversion du signal', '180° ajoutés à la phase'],
            ],
            'Dans le passe-bas, C est en parallèle sur R2 ; dans le passe-haut, en série avec R1.',
          ),
        ),
      ],
    }),
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C6}_p2`,
      order: 2,
      title: 'Le passe-bande actif par cascade',
      summary: 'Construire un passe-bande à partir d’un passe-haut et d’un passe-bas actifs, calculer sa fréquence centrale et le dimensionner pour la bande téléphonique.',
      conceptExplanation: r`Grâce à l’AOP, un passe-haut suivi d’un passe-bas ne s’influencent plus : la fonction de transfert est le **produit** $\underline{H} = \underline{H}_{\text{PH}} \times \underline{H}_{\text{PB}}$ et les gains en décibels s’additionnent. On obtient un **passe-bande** de coupures $f_{c1}$ (passe-haut) et $f_{c2}$ (passe-bas).

On peut même le faire avec **un seul AOP** : $R_1$ en série avec $C_1$ à l’entrée (passe-haut, $f_{c1} = \frac{1}{2\pi R_1 C_1}$) et $R_2$ en parallèle avec $C_2$ dans le retour (passe-bas, $f_{c2} = \frac{1}{2\pi R_2 C_2}$). Entre les deux coupures, le gain vaut $-\frac{R_2}{R_1}$, à condition que les coupures soient bien séparées (au moins un facteur 10). Exemple : $R_1 = 10\ \text{k}\Omega$, $C_1 = 47\ \text{nF}$ (339 Hz), $R_2 = 100\ \text{k}\Omega$, $C_2 = 470\ \text{pF}$ (3 386 Hz), gain − 10.

La **fréquence centrale** est la moyenne **géométrique** des coupures : $f_0 = \sqrt{f_{c1} f_{c2}}$, et de même $\omega_0 = \sqrt{\omega_1 \omega_2}$. Certains supports écrivent $\omega_0 = \omega_1\omega_2$ : c’est faux (et ce n’est même pas homogène, on obtiendrait des rad²/s²). Pour la bande téléphonique (300 Hz – 3 400 Hz), $f_0 \approx 1\,010\ \text{Hz}$. La bande passante vaut $f_{c2} - f_{c1}$ ; quand les coupures sont éloignées, c’est un filtre **large bande** de facteur de qualité inférieur à 0,5.`,
      keyRule: r`Cascade d’étages actifs : $\underline{H} = \underline{H}_1\underline{H}_2$, les dB s’additionnent. Passe-bande : $f_0 = \sqrt{f_{c1} f_{c2}}$ (jamais $f_{c1} \times f_{c2}$). Un seul AOP : $f_{c1} = \frac{1}{2\pi R_1C_1}$, $f_{c2} = \frac{1}{2\pi R_2C_2}$, gain $-\frac{R_2}{R_1}$.`,
      workedExample: {
        title: 'Un filtre pour un capteur de vibrations',
        statement: r`Un capteur de vibrations utile entre 10 Hz et 1 kHz doit être amplifié 20 fois. Dimensionner un passe-bande actif à un seul AOP avec $R_1 = 10\ \text{k}\Omega$.`,
        methodSteps: [
          r`Gain 20 : $R_2 = 20 R_1 = 200\ \text{k}\Omega$.`,
          r`Coupure basse 10 Hz : $C_1 = \frac{1}{2\pi \times 10^4 \times 10} \approx 1{,}59\ \mu\text{F}$, on prend $1{,}5\ \mu\text{F}$ (10,6 Hz).`,
          r`Coupure haute 1 kHz : $C_2 = \frac{1}{2\pi \times 2 \times 10^5 \times 1\,000} \approx 796\ \text{pF}$, on prend 820 pF (970 Hz).`,
        ],
        conclusion: r`Bande d’environ 10,6 Hz à 970 Hz, gain − 20 (+ 26 dB), fréquence centrale $\sqrt{10{,}6 \times 970} \approx 101\ \text{Hz}$.`,
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Cascade active',
          stepTitle: 'Les étages actifs se multiplient simplement',
          paragraphText:
            r`• Sortie d’AOP : impédance presque nulle, donc aucun effet de charge.` + '\n' +
            r`• $\underline{H} = \underline{H}_1 \times \underline{H}_2$ ; en dB, les gains s’additionnent.` + '\n' +
            r`• Exemple : un étage de + 12 dB suivi d’un étage de + 6 dB donne + 18 dB dans la bande.`,
          exercise: qcm(
            `${C6}_p2_q1`,
            'Un passe-haut actif de gain 10 dans sa bande est suivi d’un passe-bas actif de gain 2. Quel est le gain de l’ensemble entre les deux coupures ?',
            ['+ 26 dB', '+ 12 dB', '+ 20 dB', '+ 200 dB'],
            0,
            r`Gain total $10 \times 2 = 20$, soit $20 \log 20 \approx 26\ \text{dB}$ (ou 20 dB + 6 dB).`,
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Passe-bande à un AOP',
          stepTitle: 'R1–C1 à l’entrée, R2 // C2 en retour',
          paragraphText:
            r`• $f_{c1} = \frac{1}{2\pi R_1 C_1}$ (passe-haut) ; $f_{c2} = \frac{1}{2\pi R_2 C_2}$ (passe-bas).` + '\n' +
            r`• Gain entre les coupures : $-\frac{R_2}{R_1}$, si $f_{c2} \geq 10 f_{c1}$.` + '\n' +
            r`• Exemple : 10 kΩ, 47 nF, 100 kΩ, 470 pF : de 339 Hz à 3 386 Hz, gain − 10.`,
          visualSchema: FIG.bandeActif,
          exercise: qcm(
            `${C6}_p2_q2`,
            r`Un passe-bande à un seul AOP a $R_1 = 10\ \text{k}\Omega$ et $C_1 = 100\ \text{nF}$ en série à l’entrée, $R_2 = 100\ \text{k}\Omega$ et $C_2 = 1\ \text{nF}$ en parallèle dans le retour. Quelle est sa bande passante approximative ?`,
            ['De 159 Hz à 1,59 kHz', 'De 1,59 Hz à 159 Hz', 'De 159 Hz à 15,9 kHz', 'De 1,59 kHz à 159 kHz'],
            0,
            r`$f_{c1} = \frac{1}{2\pi \times 10^4 \times 10^{-7}} \approx 159\ \text{Hz}$ et $f_{c2} = \frac{1}{2\pi \times 10^5 \times 10^{-9}} \approx 1{,}59\ \text{kHz}$, avec un gain de − 10 entre les deux.`,
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Fréquence centrale',
          stepTitle: 'f0 = √(fc1 · fc2)',
          paragraphText:
            r`La fréquence centrale est la **moyenne géométrique** des coupures : $f_0 = \sqrt{f_{c1} f_{c2}}$.` + '\n' +
            r`• Sur l’échelle logarithmique du Bode, elle est au milieu.` + '\n' +
            r`• Exemple : 300 Hz et 3 400 Hz donnent $f_0 \approx 1\,010\ \text{Hz}$.`,
          formula: { name: 'Fréquence centrale', formula: r`f_0 = \sqrt{f_{c1}\,f_{c2}}, \qquad \omega_0 = \sqrt{\omega_1\,\omega_2}` },
          visualSchema: FIG.bodeBande,
          exercise: qcm(
            `${C6}_p2_q3`,
            'Un passe-bande actif a ses coupures à 100 Hz et 10 kHz. Quelle est sa fréquence centrale ?',
            ['1 kHz', '5,05 kHz', '1 MHz', '9,9 kHz'],
            0,
            r`$f_0 = \sqrt{100 \times 10\,000} = \sqrt{10^6} = 1\,000\ \text{Hz}$. 5,05 kHz est la moyenne arithmétique ; 1 MHz est le produit, faux.`,
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Produit ou racine',
          stepTitle: 'Une erreur fréquente : ω0 = ω1 · ω2',
          paragraphText:
            r`• On lit parfois $\omega_0 = \omega_1 \omega_2$ : c’est **faux**, le produit de deux pulsations est en rad²/s².` + '\n' +
            r`• La bonne relation est $\omega_0 = \sqrt{\omega_1 \omega_2}$.` + '\n' +
            r`• Vérifier l’**unité** d’une formule évite ce genre d’erreur.`,
          exercise: vraiFaux(
            `${C6}_p2_q4`,
            r`Vrai ou faux : la pulsation centrale d’un passe-bande obtenu en cascadant un passe-haut de pulsation $\omega_1$ et un passe-bas de pulsation $\omega_2$ vaut $\omega_1 \times \omega_2$.`,
            false,
            r`Faux : $\omega_0 = \sqrt{\omega_1 \omega_2}$. Le produit n’a même pas la bonne unité (rad²/s²).`,
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'exemple',
          stepBadge: 'Exemple',
          stepTheme: 'Bande téléphonique',
          stepTitle: 'Dimensionner le passe-bande téléphonique',
          paragraphText:
            r`Objectif : 300 Hz – 3 400 Hz, gain 10.` + '\n' +
            r`• $C_1 = 100\ \text{nF}$ : $R_1 = \frac{1}{2\pi \times 300 \times 10^{-7}} \approx 5{,}3\ \text{k}\Omega$, soit 5,1 kΩ.` + '\n' +
            r`• Gain 10 : $R_2 = 51\ \text{k}\Omega$.` + '\n' +
            r`• $C_2 = \frac{1}{2\pi \times 3\,400 \times 51\,000} \approx 918\ \text{pF}$, soit 1 nF (3,1 kHz).`,
          exercise: qcm(
            `${C6}_p2_q5`,
            r`Dans un passe-bande à un seul AOP, la résistance de retour vaut $R_2 = 47\ \text{k}\Omega$. Quel condensateur $C_2$ mettre en parallèle pour une coupure haute voisine de 3,4 kHz ?`,
            ['1 nF', '10 nF', '100 pF', '1 µF'],
            0,
            r`$C_2 = \frac{1}{2\pi \times 3\,400 \times 47\,000} \approx 996\ \text{pF}$, soit 1 nF.`,
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Lecture du gain',
          stepTitle: 'Prévoir l’amplitude de sortie',
          paragraphText:
            r`• Au voisinage de $f_0$ (loin des deux coupures), le gain vaut $\frac{R_2}{R_1}$.` + '\n' +
            r`• À une coupure, il est divisé par $\sqrt{2}$.` + '\n' +
            r`• Une décade hors de la bande, il est divisé par 10 de plus.`,
          exercise: qcm(
            `${C6}_p2_q6`,
            r`Un passe-bande actif a ses coupures à 50 Hz et 5 kHz et un gain de − 10 dans la bande. On applique une sinusoïde de 0,2 V d’amplitude à 500 Hz. Quelle est l’amplitude de la sortie ?`,
            [r`$2\ \text{V}$`, r`$0{,}2\ \text{V}$`, r`$1{,}41\ \text{V}$`, r`$20\ \text{V}$`],
            0,
            r`500 Hz est la fréquence centrale ($\sqrt{50 \times 5\,000} = 500$), loin des deux coupures : gain 10, sortie $10 \times 0{,}2 = 2\ \text{V}$ (en opposition de phase).`,
          ),
        },
        relierStep(
          7,
          'le passe-bande actif',
          'Associe chaque grandeur à son expression.',
          relier(
            `${C6}_p2_q7`,
            'Relie chaque grandeur à sa formule.',
            [
              ['Coupure basse', '1 / (2πR1C1)'],
              ['Coupure haute', '1 / (2πR2C2)'],
              ['Fréquence centrale', '√(fc1 × fc2)'],
              ['Gain dans la bande', '− R2 / R1'],
            ],
            'Avec un AOP, passe-haut et passe-bas se combinent sans effet de charge.',
          ),
        ),
      ],
    }),
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C6}_p3`,
      order: 3,
      title: 'La structure de Rauch : passe-bas et passe-haut',
      summary: 'Utiliser la fonction de transfert générale de Rauch pour obtenir des filtres actifs du deuxième ordre et les dimensionner (Butterworth).',
      conceptExplanation: r`La **structure de Rauch** (à contre-réaction multiple) réalise un filtre du **deuxième ordre** avec un seul AOP inverseur et cinq admittances : $Y_1$ de l’entrée au nœud A, $Y_2$ de A à la masse, $Y_3$ de A à l’entrée $e^-$, $Y_4$ de A à la sortie, $Y_5$ de $e^-$ à la sortie. La loi des nœuds en A et en $e^-$ (masse virtuelle) donne :
$\underline{H} = -\frac{Y_1 Y_3}{Y_3 Y_4 + Y_5(Y_1 + Y_2 + Y_3 + Y_4)}$.

**Passe-bas** : $Y_1 = Y_3 = Y_4 = \frac{1}{R}$, $Y_2 = jC_2\omega$, $Y_5 = jC_5\omega$. On obtient $\underline{H} = \frac{-1}{1 + 3jRC_5\omega - R^2C_2C_5\omega^2}$ : $H_0 = -1$, $\omega_0 = \frac{1}{R\sqrt{C_2 C_5}}$ et $m = \frac{3}{2}\sqrt{\frac{C_5}{C_2}}$. Le rapport des condensateurs règle l’amortissement, R règle la fréquence. Pour un Butterworth ($m = 0{,}707$), il faut $C_2 \approx 4{,}5\,C_5$.

**Passe-haut** : on échange les rôles, $Y_1 = Y_3 = Y_4 = jC\omega$, $Y_2 = \frac{1}{R_2}$, $Y_5 = \frac{1}{R_5}$. On obtient $H_\infty = -1$, $\omega_0 = \frac{1}{C\sqrt{R_2 R_5}}$ et $m = \frac{3}{2}\sqrt{\frac{R_2}{R_5}}$.

Ces filtres ont une pente de 40 dB par décade, comme le RLC, mais sans bobine et avec une sortie à basse impédance. Une autre structure classique du deuxième ordre, non inverseuse, est celle de Sallen-Key.`,
      keyRule: r`Rauch : $\underline{H} = -\frac{Y_1Y_3}{Y_3Y_4 + Y_5(Y_1 + Y_2 + Y_3 + Y_4)}$. Passe-bas ($R$, $C_2$, $C_5$) : $\omega_0 = \frac{1}{R\sqrt{C_2C_5}}$, $m = 1{,}5\sqrt{\frac{C_5}{C_2}}$, $H_0 = -1$. Butterworth : $C_2 \approx 4{,}5\,C_5$.`,
      workedExample: {
        title: 'Un passe-bas de Butterworth à 1 kHz',
        statement: r`Dimensionner un passe-bas de Rauch de Butterworth ($m = 0{,}707$) de coupure 1 kHz, avec $C_5 = 10\ \text{nF}$.`,
        methodSteps: [
          r`$m = 1{,}5\sqrt{\frac{C_5}{C_2}} = 0{,}707$ donne $\frac{C_5}{C_2} = \left(\frac{0{,}707}{1{,}5}\right)^2 \approx 0{,}222$, donc $C_2 \approx 4{,}5\,C_5 = 45\ \text{nF}$ (47 nF en pratique).`,
          r`$\sqrt{C_2 C_5} = \sqrt{45 \times 10^{-9} \times 10 \times 10^{-9}} \approx 2{,}12 \times 10^{-8}\ \text{F}$.`,
          r`Pour un Butterworth, la coupure est $f_0$ : $R = \frac{1}{2\pi f_0\sqrt{C_2C_5}} = \frac{1}{2\pi \times 1\,000 \times 2{,}12 \times 10^{-8}} \approx 7{,}5\ \text{k}\Omega$.`,
        ],
        conclusion: r`Trois résistances de 7,5 kΩ, $C_2 = 47\ \text{nF}$ et $C_5 = 10\ \text{nF}$ : passe-bas de gain − 1, coupure à 1 kHz, − 40 dB par décade ensuite.`,
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Structure de Rauch',
          stepTitle: 'Un AOP inverseur et cinq admittances',
          paragraphText:
            r`• $Y_1$ : entrée → nœud A ; $Y_2$ : A → masse ; $Y_3$ : A → $e^-$ ;` + '\n' +
            r`• $Y_4$ : A → sortie ; $Y_5$ : $e^-$ → sortie.` + '\n' +
            r`• $e^+$ à la masse : $e^-$ est une masse virtuelle.` + '\n' +
            r`Deux condensateurs parmi les cinq éléments : filtre du **deuxième ordre**.`,
          visualSchema: FIG.rauch,
          exercise: trou(
            `${C6}_p3_q1`,
            'Avec deux condensateurs parmi ses cinq admittances, la structure de Rauch réalise un filtre du ___ ordre.',
            ['deuxième', 'premier', 'troisième', 'cinquième'],
            0,
            'L’ordre est le nombre d’éléments réactifs indépendants : deux condensateurs, donc un deuxième ordre (pente de 40 dB par décade).',
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Fonction de transfert générale',
          stepTitle: 'La formule de Rauch',
          paragraphText:
            r`Loi des nœuds en A et en $e^-$ (avec $v^- = 0$) :` + '\n' +
            r`$\underline{H} = -\frac{Y_1 Y_3}{Y_3 Y_4 + Y_5(Y_1 + Y_2 + Y_3 + Y_4)}$.` + '\n' +
            r`• Condensateurs en $Y_2$ et $Y_5$ : **passe-bas**.` + '\n' +
            r`• Condensateurs en $Y_1$, $Y_3$, $Y_4$ : **passe-haut**.` + '\n' +
            r`• Condensateurs en $Y_3$ et $Y_4$ : **passe-bande**.`,
          formula: { name: 'Structure de Rauch', formula: r`\underline{H} = -\frac{Y_1 Y_3}{Y_3 Y_4 + Y_5\,(Y_1 + Y_2 + Y_3 + Y_4)}` },
          exercise: qcm(
            `${C6}_p3_q2`,
            'Dans une structure de Rauch, quelles admittances faut-il réaliser avec des condensateurs pour obtenir un passe-bas ?',
            ['Y2 et Y5', 'Y1 et Y3', 'Y3 et Y4', 'Y1 et Y4'],
            0,
            'En haute fréquence, C2 (Y2) court-circuite le nœud A à la masse et C5 (Y5) court-circuite la sortie sur la masse virtuelle : la sortie s’annule, c’est un passe-bas.',
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Passe-bas de Rauch',
          stepTitle: 'Calculer f0 et m du passe-bas',
          paragraphText:
            r`$Y_1 = Y_3 = Y_4 = \frac{1}{R}$, $Y_2 = jC_2\omega$, $Y_5 = jC_5\omega$ :` + '\n' +
            r`• $\omega_0 = \frac{1}{R\sqrt{C_2C_5}}$ ; $m = \frac{3}{2}\sqrt{\frac{C_5}{C_2}}$ ; $H_0 = -1$.` + '\n' +
            r`• Exemple : $R = 10\ \text{k}\Omega$, $C_2 = 90\ \text{nF}$, $C_5 = 10\ \text{nF}$ : $\omega_0 \approx 3\,330\ \text{rad/s}$ et $m = 0{,}5$.`,
          visualSchema: FIG.rauchPb,
          exercise: qcm(
            `${C6}_p3_q3`,
            r`Un passe-bas de Rauch a $R = 10\ \text{k}\Omega$, $C_2 = 40\ \text{nF}$ et $C_5 = 10\ \text{nF}$. Que vaut son coefficient d’amortissement $m$ ?`,
            ['0,75', '3', '0,375', '6'],
            0,
            r`$m = 1{,}5\sqrt{\frac{C_5}{C_2}} = 1{,}5\sqrt{0{,}25} = 1{,}5 \times 0{,}5 = 0{,}75$ (et $\omega_0 = \frac{1}{10^4 \times 2 \times 10^{-8}} = 5\,000\ \text{rad/s}$).`,
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'exemple',
          stepBadge: 'Exemple',
          stepTheme: 'Butterworth',
          stepTitle: 'Choisir C2 / C5 pour m = 0,707',
          paragraphText:
            r`$1{,}5\sqrt{\frac{C_5}{C_2}} = 0{,}707$ donne $C_2 \approx 4{,}5\,C_5$.` + '\n' +
            r`• On choisit $C_5$, on en déduit $C_2$, puis R d’après $f_0$.` + '\n' +
            r`• Exemple : 1 kHz avec $C_5 = 10\ \text{nF}$ : $C_2 = 45\ \text{nF}$ (47 nF) et $R \approx 7{,}5\ \text{k}\Omega$.`,
          visualSchema: FIG.bodeRauch,
          exercise: qcm(
            `${C6}_p3_q4`,
            r`Pour un passe-bas de Rauch de Butterworth, on choisit $C_5 = 22\ \text{nF}$. Quelle valeur normalisée prendre pour $C_2$ ?`,
            ['100 nF', '22 nF', '4,7 nF', '470 nF'],
            0,
            r`Il faut $C_2 \approx 4{,}5 \times 22 = 99\ \text{nF}$ : on prend 100 nF.`,
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Passe-haut de Rauch',
          stepTitle: 'Échanger résistances et condensateurs',
          paragraphText:
            r`$Y_1 = Y_3 = Y_4 = jC\omega$, $Y_2 = \frac{1}{R_2}$, $Y_5 = \frac{1}{R_5}$ :` + '\n' +
            r`• $\omega_0 = \frac{1}{C\sqrt{R_2R_5}}$ ; $m = \frac{3}{2}\sqrt{\frac{R_2}{R_5}}$ ;` + '\n' +
            r`• gain en haute fréquence $H_\infty = -1$ ; pente de + 40 dB par décade avant $f_0$.`,
          exercise: qcm(
            `${C6}_p3_q5`,
            r`Un passe-haut de Rauch a trois condensateurs $C = 10\ \text{nF}$, $R_2 = 5\ \text{k}\Omega$ et $R_5 = 20\ \text{k}\Omega$. Que vaut sa pulsation propre $\omega_0$ ?`,
            [r`$10\,000\ \text{rad/s}$`, r`$1\,000\ \text{rad/s}$`, r`$159\ \text{rad/s}$`, r`$100\,000\ \text{rad/s}$`],
            0,
            r`$\sqrt{R_2R_5} = \sqrt{10^8} = 10^4\,\Omega$, donc $\omega_0 = \frac{1}{10^{-8} \times 10^4} = 10\,000\ \text{rad/s}$, soit $f_0 \approx 1{,}59\ \text{kHz}$ ; $m = 1{,}5\sqrt{0{,}25} = 0{,}75$.`,
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Gain et inversion',
          stepTitle: 'Un gain de − 1, pas de + 1',
          paragraphText:
            r`• Avec trois éléments égaux, le gain en bande passante vaut **− 1** : le signal est inversé (déphasage de 180°).` + '\n' +
            r`• Pour avoir du gain, on prend $Y_1 \neq Y_4$ (passe-bas : $H_0 = -\frac{R_4}{R_1}$).` + '\n' +
            r`• Ne pas confondre $\omega_0$ (rad/s) et $f_0 = \frac{\omega_0}{2\pi}$ (Hz).`,
          exercise: vraiFaux(
            `${C6}_p3_q6`,
            r`Vrai ou faux : le passe-bas de Rauch avec trois résistances égales a un gain de + 1 en bande passante.`,
            false,
            r`Faux : la structure de Rauch est inverseuse, $H_0 = -1$. Le module vaut 1 (0 dB), mais la sortie est en opposition de phase avec l’entrée.`,
          ),
        },
        relierStep(
          7,
          'la structure de Rauch',
          'Associe chaque élément à son rôle.',
          relier(
            `${C6}_p3_q7`,
            'Relie chaque grandeur à son expression.',
            [
              ['ω0 du passe-bas de Rauch', '1 / (R √(C2C5))'],
              ['m du passe-bas de Rauch', '1,5 √(C5 / C2)'],
              ['Butterworth', 'C2 ≈ 4,5 C5'],
              ['Gain avec trois éléments égaux', '− 1'],
            ],
            'Le rapport des condensateurs règle la forme, la résistance règle la fréquence.',
          ),
        ),
      ],
    }),
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C6}_p4`,
      order: 4,
      title: 'Le passe-bande de Rauch',
      summary: 'Calculer la fréquence centrale, le gain et la bande passante du passe-bande de Rauch, et l’accorder en ne modifiant qu’une résistance.',
      conceptExplanation: r`Pour un **passe-bande**, on place les condensateurs en $Y_3$ et $Y_4$ (deux condensateurs égaux C) et des résistances ailleurs : $Y_1 = \frac{1}{R_1}$, $Y_2 = \frac{1}{R_2}$, $Y_5 = \frac{1}{R_5}$. La formule de Rauch donne alors :
$\omega_0 = \frac{1}{C}\sqrt{\frac{R_1 + R_2}{R_1 R_2 R_5}}$, un gain à la fréquence centrale $\underline{H}(f_0) = -\frac{R_5}{2R_1}$ et une bande passante $\Delta f = \frac{1}{\pi R_5 C}$. Le facteur de qualité vaut $Q = \frac{f_0}{\Delta f}$.

Exemple : $C = 10\ \text{nF}$, $R_1 = 10\ \text{k}\Omega$, $R_2 = 1\ \text{k}\Omega$, $R_5 = 200\ \text{k}\Omega$ : $\omega_0 \approx 7\,420\ \text{rad/s}$ ($f_0 \approx 1{,}18\ \text{kHz}$), gain − 10 (+ 20 dB), $\Delta f \approx 159\ \text{Hz}$ et $Q \approx 7{,}4$ : un filtre sélectif.

Ce montage est apprécié car ses réglages sont **indépendants** : $R_2$ n’intervient ni dans le gain ni dans la bande passante. On peut donc **accorder** $f_0$ avec $R_2$ (par exemple un potentiomètre) sans changer le gain ni la largeur de bande. $R_1$ règle le gain, $R_5$ et C règlent la bande.

Limite : un Q élevé demande un grand $R_5$ et un AOP rapide, car le gain de boucle doit rester grand à $f_0$ (le produit gain-bande doit dépasser largement $2Q^2 f_0$).`,
      keyRule: r`Passe-bande de Rauch : $\omega_0 = \frac{1}{C}\sqrt{\frac{R_1 + R_2}{R_1R_2R_5}}$, $H(f_0) = -\frac{R_5}{2R_1}$, $\Delta f = \frac{1}{\pi R_5 C}$. $R_2$ accorde $f_0$ sans toucher au gain ni à la bande.`,
      workedExample: {
        title: 'Accorder un filtre de détection de tonalité',
        statement: r`Un passe-bande de Rauch a $C = 10\ \text{nF}$, $R_1 = 10\ \text{k}\Omega$ et $R_5 = 200\ \text{k}\Omega$. On veut le centrer sur 1 kHz. Quelle valeur de $R_2$ faut-il ? Quels sont alors le gain et la bande passante ?`,
        methodSteps: [
          r`$\omega_0 = 2\pi \times 1\,000 \approx 6\,283\ \text{rad/s}$, donc $\frac{R_1 + R_2}{R_1R_2R_5} = (C\omega_0)^2 \approx 3{,}95 \times 10^{-9}$.`,
          r`Avec $R_5 = 2 \times 10^5$ : $\frac{1}{R_1} + \frac{1}{R_2} = 3{,}95 \times 10^{-9} \times 2 \times 10^5 \approx 7{,}9 \times 10^{-4}\ \text{S}$, soit $\frac{1}{R_2} \approx 6{,}9 \times 10^{-4}$ et $R_2 \approx 1{,}45\ \text{k}\Omega$.`,
          r`Gain $-\frac{R_5}{2R_1} = -10$ et $\Delta f = \frac{1}{\pi \times 2 \times 10^5 \times 10^{-8}} \approx 159\ \text{Hz}$, inchangés.`,
        ],
        conclusion: r`$R_2 \approx 1{,}45\ \text{k}\Omega$ (un potentiomètre de 2,2 kΩ permet d’ajuster) : centré sur 1 kHz, gain − 10, bande de 159 Hz, $Q \approx 6{,}3$.`,
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Passe-bande de Rauch',
          stepTitle: 'Les condensateurs en Y3 et Y4',
          paragraphText:
            r`• $Y_1 = \frac{1}{R_1}$ (entrée), $Y_2 = \frac{1}{R_2}$ (vers la masse), $Y_5 = \frac{1}{R_5}$ (retour).` + '\n' +
            r`• $Y_3 = Y_4 = jC\omega$ : deux condensateurs égaux.` + '\n' +
            r`En basse fréquence, $Y_3$ bloque ; en haute fréquence, $Y_4$ court-circuite A sur la sortie : il ne reste qu’une bande.`,
          visualSchema: FIG.rauchBande,
          exercise: qcm(
            `${C6}_p4_q1`,
            'Dans le passe-bande de Rauch, quels éléments sont des condensateurs ?',
            ['Y3 et Y4', 'Y2 et Y5', 'Y1 et Y5', 'Y1, Y3 et Y4'],
            0,
            'Y3 et Y4, deux condensateurs égaux. Y2 et Y5 en condensateurs donneraient un passe-bas ; Y1, Y3 et Y4 un passe-haut.',
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Fréquence et gain',
          stepTitle: 'f0 et gain à la fréquence centrale',
          paragraphText:
            r`• $\omega_0 = \frac{1}{C}\sqrt{\frac{R_1 + R_2}{R_1 R_2 R_5}}$.` + '\n' +
            r`• Gain à $f_0$ : $\underline{H}(f_0) = -\frac{R_5}{2R_1}$.` + '\n' +
            r`• Exemple : 10 nF, 10 kΩ, 1 kΩ, 200 kΩ : $f_0 \approx 1{,}18\ \text{kHz}$ et gain − 10.`,
          formula: { name: 'Passe-bande de Rauch', formula: r`\omega_0 = \frac{1}{C}\sqrt{\frac{R_1 + R_2}{R_1 R_2 R_5}}, \qquad H(f_0) = -\frac{R_5}{2R_1}` },
          exercise: qcm(
            `${C6}_p4_q2`,
            r`Un passe-bande de Rauch a $R_1 = 20\ \text{k}\Omega$ et $R_5 = 100\ \text{k}\Omega$. Quel est son gain à la fréquence centrale ?`,
            ['− 2,5', '− 5', '− 0,2', '− 10'],
            0,
            r`$H(f_0) = -\frac{R_5}{2R_1} = -\frac{100}{40} = -2{,}5$. Le piège est d’oublier le facteur 2 et de répondre − 5.`,
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Bande passante',
          stepTitle: 'Δf ne dépend que de R5 et C',
          paragraphText:
            r`• Bande passante : $\Delta f = \frac{1}{\pi R_5 C}$.` + '\n' +
            r`• Facteur de qualité : $Q = \frac{f_0}{\Delta f}$.` + '\n' +
            r`• Exemple : 200 kΩ et 10 nF donnent $\Delta f \approx 159\ \text{Hz}$ ; avec $f_0 \approx 1{,}18\ \text{kHz}$, $Q \approx 7{,}4$.`,
          exercise: qcm(
            `${C6}_p4_q3`,
            r`Un passe-bande de Rauch a $R_5 = 330\ \text{k}\Omega$ et deux condensateurs $C = 4{,}7\ \text{nF}$. Quelle est sa bande passante ?`,
            [r`$205\ \text{Hz}$`, r`$103\ \text{Hz}$`, r`$645\ \text{Hz}$`, r`$2{,}05\ \text{kHz}$`],
            0,
            r`$\Delta f = \frac{1}{\pi R_5 C} = \frac{1}{\pi \times 3{,}3 \times 10^5 \times 4{,}7 \times 10^{-9}} = \frac{1}{4{,}87 \times 10^{-3}} \approx 205\ \text{Hz}$.`,
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Accord',
          stepTitle: 'Accorder f0 avec R2',
          paragraphText:
            r`• $R_2$ n’apparaît ni dans le gain $-\frac{R_5}{2R_1}$ ni dans $\Delta f = \frac{1}{\pi R_5 C}$.` + '\n' +
            r`• Modifier $R_2$ déplace $f_0$ **seule** : on accorde le filtre sans changer son gain ni sa largeur.` + '\n' +
            r`• $R_1$ règle le gain ; $R_5$ et C règlent la bande.`,
          visualSchema: FIG.reglages,
          exercise: qcm(
            `${C6}_p4_q4`,
            'On veut décaler la fréquence centrale d’un passe-bande de Rauch sans modifier ni son gain ni sa bande passante. Quel élément faut-il changer ?',
            ['R2', 'R1', 'R5', 'Les deux condensateurs'],
            0,
            'R2 n’intervient que dans ω0 : c’est la résistance d’accord. R1 changerait le gain, R5 et C changeraient la bande.',
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'exemple',
          stepBadge: 'Exemple',
          stepTheme: 'Calcul de f0',
          stepTitle: 'Calculer la fréquence centrale',
          paragraphText:
            r`On calcule d’abord $\frac{R_1 + R_2}{R_1R_2R_5}$, puis sa racine, puis on divise par C.` + '\n' +
            r`• Exemple : $C = 10\ \text{nF}$, $R_1 = 10\ \text{k}\Omega$, $R_2 = 1\ \text{k}\Omega$, $R_5 = 200\ \text{k}\Omega$ : $\frac{11\,000}{2 \times 10^{12}} = 5{,}5 \times 10^{-9}$, racine $7{,}42 \times 10^{-5}$, $\omega_0 \approx 7\,420\ \text{rad/s}$.`,
          exercise: qcm(
            `${C6}_p4_q5`,
            r`Un passe-bande de Rauch a $C = 10\ \text{nF}$, $R_1 = R_2 = 10\ \text{k}\Omega$ et $R_5 = 200\ \text{k}\Omega$. Quelle est sa fréquence centrale $f_0$ ?`,
            [r`$503\ \text{Hz}$`, r`$3{,}16\ \text{kHz}$`, r`$1{,}18\ \text{kHz}$`, r`$159\ \text{Hz}$`],
            0,
            r`$\frac{R_1 + R_2}{R_1R_2R_5} = \frac{2 \times 10^4}{10^8 \times 2 \times 10^5} = 10^{-9}$, racine $3{,}16 \times 10^{-5}$, donc $\omega_0 = 3\,162\ \text{rad/s}$ et $f_0 = \frac{3\,162}{2\pi} \approx 503\ \text{Hz}$. 3,16 kHz confond $\omega_0$ et $f_0$.`,
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Sélectivité et R5',
          stepTitle: 'R5 change à la fois la bande et le gain',
          paragraphText:
            r`• Augmenter $R_5$ **rétrécit** la bande ($\Delta f = \frac{1}{\pi R_5C}$) : le filtre devient plus sélectif.` + '\n' +
            r`• Mais le gain $\frac{R_5}{2R_1}$ augmente aussi, et $f_0$ baisse.` + '\n' +
            r`• Un Q très élevé exige un AOP rapide (grand produit gain-bande).`,
          exercise: vraiFaux(
            `${C6}_p4_q6`,
            r`Vrai ou faux : dans un passe-bande de Rauch, doubler $R_5$ divise la bande passante par deux.`,
            true,
            r`Vrai : $\Delta f = \frac{1}{\pi R_5 C}$ est inversement proportionnelle à $R_5$. Attention, le gain à $f_0$ double en même temps.`,
          ),
        },
        relierStep(
          7,
          'le passe-bande de Rauch',
          'Associe chaque réglage à son effet.',
          relier(
            `${C6}_p4_q7`,
            'Relie chaque grandeur à son expression ou son rôle.',
            [
              ['Gain à f0', '− R5 / (2R1)'],
              ['Bande passante', '1 / (πR5C)'],
              ['Résistance d’accord', 'R2 : déplace f0 seule'],
              ['Facteur de qualité', 'f0 / Δf'],
            ],
            'L’indépendance des réglages fait du passe-bande de Rauch un filtre très utilisé pour détecter une fréquence.',
          ),
        ),
      ],
    }),
  ],
};
