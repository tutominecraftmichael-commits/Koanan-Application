/**
 * Scénario : la loi d'Ohm (2nde, leçon 9 « dipôles passifs », mini-leçon 1).
 * Fil de l'histoire : on part de ce que l'élève sait (mesurer I et U), on fait l'expérience, on observe les points,
 * on en DÉDUIT la formule, on la vérifie autrement (anneaux de couleur), puis seulement on résume.
 */
import type { ExplainerDef } from '../types';
import { OhmBench, type OhmState } from '../stages/OhmBench';

const base: OhmState = { camera: 'all', volts: 0, graph: 0 };
const measured: Partial<OhmState> = { points: [0, 2], withUserPoints: true };

export const ohmLawExplainer: ExplainerDef<OhmState> = {
  id: 'seconde_c_physique_ch9_p1_loi_ohm',
  title: 'La loi d’Ohm',
  question: 'Quel lien entre la tension U et l’intensité I ?',
  Stage: OhmBench,
  scenes: [
    {
      id: 'intro',
      text: "Dans les leçons précédentes, tu as appris à mesurer une **intensité** et une **tension**. Aujourd'hui, une question : quel lien y a-t-il entre les deux ?",
      state: { ...base },
    },
    {
      id: 'generateur',
      text: 'Voici le montage. Le **générateur** fournit une tension que l’on règle avec ce bouton, de 0 à 12 V.',
      state: { ...base, camera: 'generator', labels: ['generator'], glow: 'generator' },
    },
    {
      id: 'resistor',
      text: 'Le dipôle étudié : un **conducteur ohmique**, qu’on appelle aussi résistor. Ses deux bornes se nomment A et B.',
      state: { ...base, camera: 'resistor', labels: ['resistor'], glow: 'resistor' },
    },
    {
      id: 'amperemetre',
      text: 'L’**ampèremètre** est branché **en série** : tout le courant qui traverse le résistor passe aussi par lui. Il mesure l’intensité I.',
      state: { ...base, labels: ['ammeter'], glow: 'series' },
    },
    {
      id: 'voltmetre',
      text: 'Le **voltmètre** est branché **en dérivation**, entre A et B. Il mesure la tension U aux bornes du résistor.',
      state: { ...base, camera: 'voltmeter', labels: ['voltmeter'], glow: 'parallel' },
    },
    {
      id: 'zero',
      text: 'Générateur à 0 V : aucun courant, et aucune tension aux bornes du résistor. C’est un **dipôle passif**. Premier point du graphique : l’**origine**.',
      state: { ...base, graph: 1, points: [0] },
    },
    {
      id: 'deux-volts',
      text: 'On tourne le bouton jusqu’à 2 V. Le courant passe : l’ampèremètre affiche 20 mA. On place le point.',
      state: { ...base, volts: 2, graph: 1, points: [0, 2] },
      minMs: 3200,
    },
    {
      id: 'a-toi',
      text: 'À toi ! Tourne le bouton du générateur, lis les deux appareils, puis touche « Noter la mesure ». Fais **3 mesures**.',
      say: 'À toi ! Tourne le bouton du générateur, lis les deux appareils, puis touche : noter la mesure. Fais trois mesures.',
      state: { ...base, volts: 2, graph: 1, ...measured },
      interactive: true,
    },
    {
      id: 'alignes',
      text: 'Regarde tes points : ils sont **alignés** sur une droite qui passe par l’**origine**.',
      state: { ...base, volts: 6, graph: 2, ...measured, line: true },
      minMs: 3000,
    },
    {
      id: 'proportionnelles',
      text: 'Quand la tension double (2 V → 4 V), l’intensité double aussi (20 mA → 40 mA). U et I sont **proportionnelles**.',
      say: 'Quand la tension double, de 2 à 4 volts, l’intensité double aussi, de 20 à 40 milliampères. U et I sont proportionnelles.',
      state: { ...base, volts: 6, graph: 2, ...measured, line: true, proportional: true },
    },
    {
      id: 'pente',
      text: 'Le coefficient de proportionnalité, c’est la **pente** de la droite. On la lit avec un triangle : ΔU / ΔI.',
      say: 'Le coefficient de proportionnalité, c’est la pente de la droite. On la lit avec un triangle : delta U divisé par delta I.',
      state: { ...base, volts: 6, graph: 2, ...measured, line: true, slope: 1 },
    },
    {
      id: 'calcul',
      text: 'ΔU = 6 V et ΔI = 60 mA. Attention, on convertit d’abord : 60 mA = 0,060 A. Pente = 6 / 0,060 = **100 Ω**.',
      say: 'Delta U vaut 6 volts et delta I vaut 60 milliampères. Attention, on convertit d’abord : 60 milliampères font 0 virgule 060 ampère. La pente vaut 6 divisé par 0 virgule 060, soit 100 ohms.',
      state: { ...base, volts: 6, graph: 2, ...measured, line: true, slope: 2 },
      minMs: 4000,
    },
    {
      id: 'loi',
      text: 'Cette pente, c’est la **résistance R** du conducteur, en ohms (Ω). Tu viens de retrouver la **loi d’Ohm** : U = R × I.',
      say: 'Cette pente, c’est la résistance R du conducteur, en ohms. Tu viens de retrouver la loi d’Ohm : U égale R fois I.',
      state: { ...base, volts: 6, graph: 2, ...measured, line: true, slope: 1, formula: true },
      minMs: 3500,
    },
    {
      id: 'inverse',
      text: 'Et si le courant passait dans l’autre sens ? On **inverse les fiches** du générateur : les deux appareils affichent des valeurs **négatives**.',
      state: { ...base, volts: 4, swapped: true, graph: 1, negative: true, points: [0, 2, -4], withUserPoints: true },
      minMs: 3800,
    },
    {
      id: 'symetrique',
      text: 'Les nouveaux points sont sur la **même droite**, de l’autre côté de l’origine. Le conducteur ohmique est **symétrique** ; et comme sa caractéristique est une droite, il est **linéaire**.',
      state: { ...base, volts: 4, swapped: true, graph: 2, negative: true, points: [0, 2, -2, -4, -6, -8], withUserPoints: true, line: true },
      minMs: 3500,
    },
    {
      id: 'anneaux',
      text: 'Vérifions sur le résistor lui-même. Ses anneaux se lisent de gauche à droite : **marron** = 1, **noir** = 0, puis **marron** : on multiplie par 10.',
      say: 'Vérifions sur le résistor lui-même. Ses anneaux se lisent de gauche à droite : marron, 1. Noir, 0. Puis marron : on multiplie par 10.',
      state: { ...base, camera: 'bands', volts: 4, swapped: true, bands: true },
      minMs: 3800,
    },
    {
      id: 'anneaux-resultat',
      text: '10 × 10 = **100 Ω** : la valeur trouvée avec le graphique ! Le dernier anneau, **or**, donne la précision : ± 5 %.',
      say: '10 fois 10 égale 100 ohms : la valeur trouvée avec le graphique ! Le dernier anneau, or, donne la précision : plus ou moins 5 pour cent.',
      state: { ...base, camera: 'bands', volts: 4, swapped: true, bands: true },
    },
    {
      id: 'astuce-couleurs',
      text: 'Astuce pour retenir l’ordre des couleurs : « **N**e **M**anger **R**ien **O**u **J**eûner, **V**oilà **B**ien **V**otre **G**rande **B**onté ». Noir 0, marron 1, rouge 2… jusqu’à blanc 9.',
      say: 'Astuce pour retenir l’ordre des couleurs : Ne Manger Rien Ou Jeûner, Voilà Bien Votre Grande Bonté. Chaque mot commence comme sa couleur : noir 0, marron 1, rouge 2, et ainsi de suite jusqu’à blanc, 9.',
      state: { ...base, volts: 4, swapped: true, overlay: 'colors' },
      minMs: 6000,
    },
    {
      id: 'retenir',
      text: 'À retenir : U = R × I, avec U en volts, R en ohms et I en **ampères**. L’inverse de R est la **conductance** G = 1 / R, en siemens.',
      say: 'À retenir : U égale R fois I, avec U en volts, R en ohms, et I en ampères. L’inverse de R s’appelle la conductance : G égale 1 sur R, en siemens.',
      state: { ...base, volts: 4, swapped: true, overlay: 'recap' },
      minMs: 5000,
    },
  ],
};
