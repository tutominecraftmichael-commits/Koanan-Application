/**
 * Scénario : mouvement d'une particule chargée dans un champ électrique uniforme (Tle C/D, leçon 4 « Mouvements dans
 * les champs g et E uniformes », mini-leçon 5). Explication « ciblée » n° 2 (fondateur, 2026-12-26).
 * Fil : le tube d'oscilloscope, faisceau tout droit → on branche U = 100 V, le faisceau se courbe → zoom entre les
 * plaques : E uniforme de + vers −, E = U/d → F = q·E, q = −e : F opposée à E → le poids est négligeable → TCI :
 * a = (q/m)·E → la même histoire que le ballon → équations horaires, on élimine t : y = e·E·x²/(2m·v₀²), parabole →
 * après les plaques : aucune force, tout droit → l'exemple du cours (5 000 V/m, 8,8 × 10¹⁴ m/s², 3,8 ns, 6,5 mm) →
 * on inverse U → le piège du sens → l'élève règle U et v₀ → à retenir → relier.
 * Voix : « eu » (la charge e et le champ E), « ku », « aime », « a », « u », « dé », « elle », « ixe », « i grec »,
 * « té », « vé zéro », « effe », « pé », « gé ».
 */
import type { ExplainerDef } from '../types';
import { ElectronStage, type ElectronState } from '../stages/ElectronStage';

const zoomAll: ElectronState = { mode: 'zoom', field: true, electron: true, force: true, frame: true, path: true, exit: true };

export const chargedParticleExplainer: ExplainerDef<ElectronState> = {
  id: 'terminale_c_physique_l04_p05_particule_chargee',
  title: 'Une particule chargée dans un champ E',
  question: 'Comment dévie-t-on les électrons d’un oscilloscope ?',
  Stage: ElectronStage,
  scenes: [
    {
      id: 'intro',
      text: 'Dans un oscilloscope, un canon tire des **électrons**, très vite, vers un écran qui s’allume là où ils arrivent. Sans rien sur leur route, ils vont **tout droit**.',
      state: { mode: 'tube', names: true },
      minMs: 9000,
    },
    {
      id: 'devie',
      text: 'On les fait passer entre **deux plaques**, et on branche une tension **U = 100 V**. Le faisceau se **courbe**, et le spot monte ! Pourquoi ?',
      say: 'On les fait passer entre deux plaques, et on branche une tension u égale cent volts. Le faisceau se courbe, et le spot monte ! Pourquoi ?',
      state: { mode: 'tube', names: true, plates: true, volts: 100 },
      minMs: 9000,
    },
    {
      id: 'champ',
      text: 'Zoomons entre les plaques. Il y règne un **champ électrique uniforme E**, de la plaque + vers la plaque −. Leçon d’avant : **E = U / d**.',
      say: 'Zoomons entre les plaques. Il y règne un champ électrique uniforme, eu, de la plaque plus vers la plaque moins. Leçon d’avant : eu égale u sur dé.',
      state: { mode: 'zoom', field: true, card: 'E' },
      minMs: 10000,
    },
    {
      id: 'force',
      text: 'L’électron porte une charge **q = −e**, négative. Il subit la force **F = q·E** : comme q est négatif, F est **opposée à E**, vers la plaque +.',
      say: 'L’électron porte une charge ku égale moins eu, négative. Il subit la force effe égale ku fois eu : comme ku est négatif, effe est opposée au champ, vers la plaque plus.',
      state: { mode: 'zoom', field: true, electron: true, force: true, card: 'F', card2: 'F2' },
      minMs: 12000,
    },
    {
      id: 'poids',
      text: 'Et son poids ? **P ≈ 9 × 10⁻³⁰ N**, contre **F ≈ 8 × 10⁻¹⁶ N** : près de cent mille milliards de fois plus petit. On l’**oublie**.',
      say: 'Et son poids ? Pé vaut environ neuf fois dix puissance moins trente newtons, contre effe, environ huit fois dix puissance moins seize newtons : près de cent mille milliards de fois plus petit. On l’oublie.',
      state: { mode: 'zoom', field: true, electron: true, force: true, card: 'P', card2: 'Fval' },
      minMs: 12000,
    },
    {
      id: 'tci',
      text: 'Le **théorème du centre d’inertie** : m·a = q·E, donc **a = (q/m)·E**. Une accélération **constante**, dans la direction du champ.',
      say: 'Le théorème du centre d’inertie : aime fois a égale ku fois eu, donc a égale ku sur aime, fois eu. Une accélération constante, dans la direction du champ.',
      state: { mode: 'zoom', field: true, electron: true, force: true, card: 'tci' },
      minMs: 10000,
    },
    {
      id: 'analogie',
      text: 'C’est **la même histoire que le ballon** ! Une vitesse de départ, une accélération constante. Seule différence : **g** est remplacé par **(q/m)·E**.',
      say: 'C’est la même histoire que le ballon ! Une vitesse de départ, une accélération constante. Seule différence : gé est remplacé par ku sur aime, fois eu.',
      state: { mode: 'compare', card: 'analog' },
      minMs: 10000,
    },
    {
      id: 'q-accel',
      text: 'Une particule de charge q et de masse m est dans un champ électrique uniforme E (poids négligeable). Que vaut son accélération ?',
      state: { mode: 'compare' },
      quiz: {
        kind: 'mcq',
        options: ['a = q × E × m', 'a = (q/m) × E', 'a = E / q', 'a = g, comme toujours'],
        answer: 1,
        explain: 'Seule la force F = q·E agit : m·a = q·E, donc a = (q/m)·E. C’est le « g » de la particule.',
        details: [
          'Une seule force compte : **F = q·E** (le poids est des milliards de fois plus petit).',
          'Théorème du centre d’inertie : **m·a = q·E**, donc **a = (q/m)·E**.',
          'Le piège : a = g, c’est pour un objet soumis à son **seul poids**, pas pour l’électron.',
        ],
      },
    },
    {
      id: 'horaires',
      text: 'Repère : O à l’entrée, x le long de v₀, y dans le sens de la force. Comme pour le ballon : **x = v₀·t** et **y = ½·a·t²**, avec a = e·E/m.',
      say: 'Repère : o à l’entrée, ixe le long de vé zéro, i grec dans le sens de la force. Comme pour le ballon : ixe égale vé zéro fois té, et i grec égale un demi a té carré, avec a égale eu fois eu sur aime.',
      state: { mode: 'zoom', field: true, electron: true, force: true, frame: true, card: 'eqx', card2: 'eqy' },
      minMs: 13000,
    },
    {
      id: 'trajectoire',
      text: 'On élimine t : t = x / v₀, donc **y = e·E/(2m·v₀²) · x²**. y est proportionnel à x² : entre les plaques, c’est un **arc de parabole** !',
      say: 'On élimine té : té égale ixe sur vé zéro, donc i grec égale eu fois eu, sur deux aime vé zéro carré, fois ixe carré. I grec est proportionnel à ixe carré : entre les plaques, c’est un arc de parabole !',
      state: { mode: 'zoom', field: true, electron: true, frame: true, path: true, card: 't', card2: 'yx' },
      minMs: 13000,
    },
    {
      id: 'q-parabole',
      text: 'Complète la phrase.',
      state: { mode: 'zoom', field: true, frame: true, path: true },
      quiz: {
        kind: 'fill',
        sentence: 'Entre les plaques du condensateur, la trajectoire de la particule chargée est un arc de ___.',
        bank: ['cercle', 'spirale', 'parabole', 'droite'],
        answer: 2,
        explain: 'y est proportionnel à x² : comme le ballon, avec (q/m)·E à la place de g.',
        details: [
          'x = v₀·t et y = ½·a·t² : on élimine t et on trouve **y = e·E·x² / (2m·v₀²)**.',
          'y proportionnel à **x²** : c’est un **arc de parabole**.',
          'Le piège : le cercle, c’est dans un champ **magnétique**, pas dans un champ électrique uniforme.',
        ],
      },
    },
    {
      id: 'sortie',
      text: 'À la sortie des plaques, plus de champ, donc **plus de force** : l’électron file **en ligne droite**, à vitesse constante, jusqu’à l’écran.',
      state: { ...zoomAll, card: 'exit' },
      minMs: 11000,
    },
    {
      id: 'q-sortie',
      text: 'Vrai ou faux : après sa sortie du condensateur, l’électron a un mouvement rectiligne uniforme jusqu’à l’écran.',
      state: zoomAll,
      quiz: {
        kind: 'true_false',
        answer: true,
        explain: 'Vrai : hors des plaques, il n’y a plus de champ, donc plus de force (son poids est négligeable). Principe de l’inertie : tout droit, à vitesse constante.',
        details: [
          'Hors des plaques, **E = 0**, donc **F = 0** ; le poids reste négligeable.',
          'Aucune force : **principe de l’inertie**, mouvement **rectiligne uniforme**.',
          'Il garde la vitesse qu’il avait en sortant : la droite prolonge la parabole, sans cassure.',
        ],
      },
    },
    {
      id: 'ex-champ',
      text: 'Calculons, avec les valeurs du cours : v₀ = 1,30 × 10⁷ m/s, plaques de **ℓ = 5 cm**, écartées de **d = 2 cm**, U = 100 V. D’abord **E = U / d = 5 000 V/m**.',
      say: 'Calculons, avec les valeurs du cours : vé zéro égale un virgule trente fois dix puissance sept mètres par seconde, plaques de elle égale cinq centimètres, écartées de dé égale deux centimètres, u égale cent volts. D’abord, eu égale u sur dé : cinq mille volts par mètre.',
      state: { ...zoomAll, force: false, values: true, card: 'ex-E' },
      minMs: 15000,
    },
    {
      id: 'ex-acc',
      text: 'Puis **a = e·E / m** = 1,6 × 10⁻¹⁹ × 5 000 / 9,1 × 10⁻³¹ ≈ **8,8 × 10¹⁴ m/s²**. Près de cent mille milliards de fois g !',
      say: 'Puis a égale eu fois eu sur aime : un virgule six fois dix puissance moins dix-neuf, fois cinq mille, divisé par neuf virgule un fois dix puissance moins trente et un. Environ huit virgule huit fois dix puissance quatorze mètres par seconde carrée. Près de cent mille milliards de fois gé !',
      state: { ...zoomAll, force: false, values: true, card: 'ex-a' },
      minMs: 15000,
    },
    {
      id: 'ex-y',
      text: 'Il traverse les plaques en **t = ℓ / v₀ ≈ 3,8 ns**. Et il en sort monté de **yM = ½·a·t² ≈ 6,5 mm**.',
      say: 'Il traverse les plaques en té égale elle sur vé zéro, environ trois virgule huit nanosecondes. Et il en sort monté de i grec aime égale un demi a té carré, environ six virgule cinq millimètres.',
      state: { ...zoomAll, force: false, values: true, card: 'ex-t', card2: 'ex-y' },
      minMs: 13000,
    },
    {
      id: 'q-calcul',
      text: 'Un électron (e = 1,6 × 10⁻¹⁹ C ; m = 9,1 × 10⁻³¹ kg) entre à v₀ = 2,0 × 10⁷ m/s entre deux plaques de longueur ℓ = 4 cm, distantes de d = 2 cm, sous U = 150 V. Quel est son déplacement vertical à la sortie ?',
      state: { ...zoomAll, force: false, values: true },
      quiz: {
        kind: 'mcq',
        options: ['2,6 cm', '1,3 mm', '5,3 mm', '2,6 mm'],
        answer: 3,
        explain: 'yM = e·U·ℓ² / (2m·d·v₀²) = (1,6 × 10⁻¹⁹ × 150 × 0,04²) / (2 × 9,1 × 10⁻³¹ × 0,02 × (2,0 × 10⁷)²) ≈ 2,6 × 10⁻³ m = 2,6 mm.',
        details: [
          'On remplace t = ℓ / v₀ et a = e·U / (m·d) dans ½·a·t² : **yM = e·U·ℓ² / (2m·d·v₀²)**.',
          'En mètres : ℓ = **0,04 m**, d = **0,02 m**. On trouve yM ≈ 2,6 × 10⁻³ m = **2,6 mm**.',
          'Les pièges : 2,6 cm (erreur d’unité), 1,3 mm (on a mis 4m au lieu de 2m), 5,3 mm (on a oublié le ½).',
        ],
      },
    },
    {
      id: 'inverse',
      text: 'On **inverse** la tension : E change de sens… et le faisceau part **vers le bas** ! L’électron suit toujours la force, opposée à E.',
      say: 'On inverse la tension : le champ change de sens… et le faisceau part vers le bas ! L’électron suit toujours la force, opposée au champ.',
      state: { mode: 'tube', plates: true, from: 100, volts: -100, card: 'flip' },
      minMs: 10000,
    },
    {
      id: 'sens',
      text: 'Le piège : on suit la **force**, pas le champ. Un électron est dévié **à l’opposé de E**. Une charge **positive**, elle, serait déviée **dans le sens de E**.',
      say: 'Le piège : on suit la force, pas le champ. Un électron est dévié à l’opposé du champ. Une charge positive, elle, serait déviée dans le sens du champ.',
      state: { mode: 'tube', plates: true, volts: -100, card: 'sens', card2: 'sens2' },
      minMs: 11000,
    },
    {
      id: 'q-sens',
      text: 'Dans le condensateur d’un oscilloscope, comment un électron est-il dévié ?',
      state: { mode: 'tube', plates: true, volts: -100 },
      quiz: {
        kind: 'mcq',
        options: ['Dans le sens du vecteur E', 'En sens opposé au vecteur E', 'Perpendiculairement à E', 'Il n’est jamais dévié'],
        answer: 1,
        explain: 'a = (q/m)·E avec q < 0 : l’accélération, donc la déviation, est opposée à E, vers la plaque +.',
        details: [
          'La déviation suit la **force** F = q·E.',
          'Pour un électron, **q = −e < 0** : F est **opposée à E**, il part vers la plaque **+**.',
          'Le piège : « dans le sens de E », c’est pour une charge **positive**.',
        ],
      },
    },
    {
      id: 'a-toi',
      text: 'À toi ! Change la tension U et la vitesse v₀ des électrons. Attention : trop dévié, l’électron **touche la plaque** !',
      say: 'À toi ! Change la tension u et la vitesse vé zéro des électrons. Attention : trop dévié, l’électron touche la plaque !',
      state: { mode: 'lab' },
      interactive: true,
    },
    {
      id: 'q-analogie',
      text: 'Complète la phrase.',
      state: { mode: 'compare' },
      quiz: {
        kind: 'fill',
        sentence: 'L’étude d’une particule chargée dans un champ E uniforme reprend celle du projectile, en remplaçant g par ___.',
        bank: ['q·E·m', '(q/m)·E', 'E/q', 'U/d'],
        answer: 1,
        explain: 'C’est l’accélération de la particule : a = (q/m)·E, comme a = g pour le projectile.',
        details: [
          'Projectile : **a = g**. Particule chargée : **a = (q/m)·E**.',
          'Tout le reste est pareil : équations horaires, on élimine t, une parabole.',
          'Le piège : U/d, c’est la valeur du **champ E**, pas une accélération.',
        ],
      },
    },
    {
      id: 'retenir',
      text: 'Retenons : la particule ne subit que F = q·E. Son accélération a = (q/m)·E est constante : un arc de parabole entre les plaques, puis tout droit. Un électron est dévié à l’opposé de E.',
      say: 'Retenons : la particule ne subit que effe égale ku fois eu. Son accélération, a égale ku sur aime fois eu, est constante : un arc de parabole entre les plaques, puis tout droit. Un électron est dévié à l’opposé du champ.',
      state: { ...zoomAll, overlay: 'recap' },
      minMs: 16000,
    },
    {
      id: 'q-relier',
      text: 'Pour finir, relie chaque élément à ce qui lui correspond.',
      state: { ...zoomAll, overlay: 'recap' },
      quiz: {
        kind: 'match',
        pairs: [
          ['Accélération entre les plaques', 'a = (q/m)·E'],
          ['Trajectoire entre les plaques', 'un arc de parabole'],
          ['Après la sortie des plaques', 'mouvement rectiligne uniforme'],
          ['Électron (charge négative)', 'dévié à l’opposé de E'],
        ],
        explain: 'm·a = q·E donne a = (q/m)·E, constante : un arc de parabole entre les plaques. Après la sortie, aucune force : tout droit. La déviation suit la force : un électron part à l’opposé de E.',
        details: [
          '**Accélération → a = (q/m)·E** : théorème du centre d’inertie.',
          '**Entre les plaques → arc de parabole** : y proportionnel à x².',
          '**Après la sortie → rectiligne uniforme** : plus aucune force.',
          '**Électron → à l’opposé de E** : q < 0.',
        ],
      },
    },
  ],
};
