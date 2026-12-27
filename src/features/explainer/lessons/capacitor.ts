/**
 * Scénario : charge et décharge d'un condensateur (1re C/D, leçon 4 « Le condensateur », mini-leçon 1).
 * Explication « ciblée » n° 15 (fondateur, 2026-12-26).
 * Fil : deux armatures + un isolant → le montage du cours (6 V, K, galvanomètre, voltmètre) → K en 1 : l'aiguille
 * dévie puis revient, U monte à 6 V → les électrons quittent A et arrivent sur B → QA = −QB → Q = QA → le courant
 * est transitoire (petite courbe) → K en 2 : courant inverse, U retombe à 0 → armatures neutres → les trois
 * symboles, piège du polarisé → l'élève manœuvre K → à retenir → relier.
 * Voix : « la charge de A » au lieu de « Q A », nombres en toutes lettres.
 */
import type { ExplainerDef } from '../types';
import { CapacitorStage, type CapacitorState } from '../stages/CapacitorStage';

export const capacitorExplainer: ExplainerDef<CapacitorState> = {
  id: 'premiere_c_physique_l04_p01_charge_condensateur',
  title: 'Le condensateur se charge',
  question: 'Que se passe-t-il quand on charge un condensateur ?',
  Stage: CapacitorStage,
  scenes: [
    {
      id: 'intro',
      text: 'Un **condensateur**, c’est deux conducteurs proches, les **armatures** A et B, séparés par un **isolant** : le **diélectrique**. Ici, c’est simplement de l’air.',
      say: 'Un condensateur, c’est deux conducteurs proches, les armatures A et B, séparés par un isolant : le diélectrique. Ici, c’est simplement de l’air.',
      state: { mode: 'circuit', k: 0, u: 0, focus: 'dielectric', card: 'deux' },
      minMs: 12000,
    },
    {
      id: 'montage',
      text: 'Le montage : un **générateur** de 6 V, un **interrupteur K** à deux positions, un **galvanomètre** G qui détecte le courant, et un **voltmètre** qui mesure la tension U du condensateur.',
      say: 'Le montage : un générateur de six volts, un interrupteur K à deux positions, un galvanomètre qui détecte le courant, et un voltmètre qui mesure la tension du condensateur.',
      state: { mode: 'circuit', k: 0, u: 0, focus: 'montage', card: 'montage' },
      minMs: 14000,
    },
    {
      id: 'q-dielectrique',
      text: 'Complète la phrase.',
      state: { mode: 'circuit', k: 0, u: 0, focus: 'dielectric' },
      quiz: {
        kind: 'fill',
        sentence: 'Un condensateur est formé de deux conducteurs séparés par un isolant appelé ___.',
        bank: ['électrolyte', 'armature', 'diélectrique'],
        answer: 2,
        explain: 'L’isolant entre les deux armatures s’appelle le diélectrique ; ce peut être simplement de l’air.',
        details: [
          'Les deux conducteurs sont les **armatures**.',
          'L’isolant entre elles : le **diélectrique**.',
          'Ce peut être de l’**air**.',
        ],
      },
    },
    {
      id: 'charge',
      text: 'On met **K en position 1**. L’aiguille du galvanomètre **dévie** vers la droite, puis **revient** à zéro. Pendant ce temps, la tension U **monte de 0 à 6 V** : le condensateur se **charge**.',
      say: 'On met K en position un. L’aiguille du galvanomètre dévie vers la droite, puis revient à zéro. Pendant ce temps, la tension monte de zéro à six volts : le condensateur se charge.',
      state: { mode: 'circuit', run: 'charge', focus: 'galva', card: 'charge' },
      minMs: 16000,
    },
    {
      id: 'electrons',
      text: 'Ce qui se passe : des **électrons quittent l’armature A** et, poussés par le générateur, **arrivent sur l’armature B**. Ils ne traversent jamais l’isolant ! A devient **positive**, B **négative**.',
      state: { mode: 'circuit', run: 'charge', focus: 'electrons', card: 'electrons' },
      minMs: 17000,
    },
    {
      id: 'opposes',
      text: 'Autant d’électrons quittent A qu’il en arrive sur B : les charges des armatures sont **opposées** et de **même valeur absolue** : **QA = −QB**.',
      say: 'Autant d’électrons quittent A qu’il en arrive sur B : les charges des armatures sont opposées, et de même valeur absolue : la charge de A est l’opposée de la charge de B.',
      state: { mode: 'circuit', k: 1, u: 6, focus: 'charges', card: 'opposes' },
      minMs: 15000,
    },
    {
      id: 'q-opposes',
      text: 'Les charges des armatures d’un condensateur chargé vérifient :',
      state: { mode: 'circuit', k: 1, u: 6, focus: 'charges' },
      quiz: {
        kind: 'mcq',
        options: ['QA = −QB : signes opposés, même valeur absolue', 'QA = QB, de même signe', 'QA = 0 et QB quelconque', 'QA + QB est maximal'],
        answer: 0,
        explain: 'Les électrons qui quittent A arrivent sur B : les charges des armatures sont opposées, QA = −QB.',
        details: [
          'Les électrons **quittent A** : A devient **+**.',
          'Ils **arrivent sur B** : B devient **−**, autant.',
          'Donc **QA = −QB**.',
        ],
      },
    },
    {
      id: 'q',
      text: 'On appelle **charge du condensateur** la charge de son armature **positive** : **Q = QA = −QB**.',
      say: 'On appelle charge du condensateur la charge de son armature positive : la charge de A.',
      state: { mode: 'circuit', k: 1, u: 6, focus: 'charges', card: 'q' },
      minMs: 11000,
    },
    {
      id: 'q-charge',
      text: 'On appelle charge d’un condensateur :',
      state: { mode: 'circuit', k: 1, u: 6, focus: 'charges' },
      quiz: {
        kind: 'mcq',
        options: ['La somme des charges des deux armatures', 'La charge de l’armature négative', 'La charge du diélectrique', 'La quantité d’électricité portée par l’armature positive'],
        answer: 3,
        explain: 'La charge d’un condensateur est celle de son armature positive : Q = QA = −QB. La somme des deux charges, elle, est nulle.',
        details: [
          'On prend l’armature **positive** : **Q = QA**.',
          'La somme QA + QB vaut **zéro** : ce n’est pas la charge.',
          'Le diélectrique est **isolant** : il ne porte pas la charge.',
        ],
      },
    },
    {
      id: 'transitoire',
      text: 'Le courant ne dure pas : **fort au début**, il **diminue** puis **s’annule** quand le condensateur est chargé. C’est un **courant transitoire**.',
      state: { mode: 'circuit', run: 'charge', chart: true, stillAt: 5, focus: 'galva', card: 'transitoire' },
      minMs: 15000,
    },
    {
      id: 'q-transitoire',
      text: 'Vrai ou faux : une fois le condensateur chargé, un courant continue de circuler dans le circuit de charge.',
      state: { mode: 'circuit', run: 'charge', chart: true, stillAt: 5 },
      quiz: {
        kind: 'true_false',
        answer: false,
        explain: 'Faux : le courant de charge est transitoire. Il s’annule quand le condensateur est chargé, et l’aiguille du galvanomètre revient à zéro.',
        details: [
          'Au début : un courant **fort**.',
          'Il **diminue**, puis **s’annule**.',
          'Condensateur chargé : **plus de courant**.',
        ],
      },
    },
    {
      id: 'decharge',
      text: 'On met **K en position 2**. L’aiguille dévie **dans l’autre sens**, puis revient à zéro : le courant circule en **sens inverse**. La tension retombe de **6 V à 0** : c’est la **décharge**.',
      say: 'On met K en position deux. L’aiguille dévie dans l’autre sens, puis revient à zéro : le courant circule en sens inverse. La tension retombe de six volts à zéro : c’est la décharge.',
      state: { mode: 'circuit', run: 'decharge', focus: 'galva', card: 'decharge' },
      minMs: 16000,
    },
    {
      id: 'neutre',
      text: 'Les électrons font le **chemin inverse**, de B vers A, par l’autre boucle. À la fin, **QA = QB = 0** : les armatures sont **neutres**, le condensateur est **déchargé**.',
      say: 'Les électrons font le chemin inverse, de B vers A, par l’autre boucle. À la fin, les deux armatures ont une charge nulle : elles sont neutres, le condensateur est déchargé.',
      state: { mode: 'circuit', run: 'decharge', stillAt: 5, focus: 'electrons', card: 'neutre' },
      minMs: 15000,
    },
    {
      id: 'q-decharge',
      text: 'À la fin de la décharge d’un condensateur, on observe :',
      state: { mode: 'circuit', k: 2, u: 0 },
      quiz: {
        kind: 'mcq',
        options: ['Une tension de 6 V conservée', 'Une tension nulle et des armatures neutres', 'Des armatures chargées au maximum', 'Un courant permanent'],
        answer: 1,
        explain: 'À la fin de la décharge, les armatures sont redevenues neutres (QA = QB = 0), la tension est nulle et le courant s’est annulé.',
        details: [
          'Les électrons sont **revenus** sur A.',
          'Armatures **neutres** : QA = QB = 0.',
          'Tension **nulle**, courant **nul**.',
        ],
      },
    },
    {
      id: 'types',
      text: 'Il existe trois sortes de condensateurs, avec trois **symboles** : **non polarisé**, **polarisé** (on dit aussi électrochimique) et à **capacité variable**.',
      state: { mode: 'types', card: 'types' },
      minMs: 12000,
    },
    {
      id: 'piege',
      text: 'Piège : un condensateur **polarisé** a un **sens de branchement imposé** : sa borne **plus** doit aller vers le plus du générateur. Un non polarisé se branche dans les **deux sens**.',
      state: { mode: 'types', polar: true, card: 'polarise' },
      minMs: 14000,
    },
    {
      id: 'q-types',
      text: 'Complète la phrase.',
      state: { mode: 'types', polar: true },
      quiz: {
        kind: 'fill',
        sentence: 'Le condensateur électrochimique est un condensateur ___ : il faut respecter le sens de ses bornes.',
        bank: ['plan', 'polarisé', 'variable'],
        answer: 1,
        explain: 'Le condensateur électrochimique est polarisé : il faut brancher sa borne + vers le + du générateur.',
        details: [
          'Électrochimique = **polarisé**.',
          'Il a une borne **+** et une borne **−**.',
          'Sens de branchement **imposé**.',
        ],
      },
    },
    {
      id: 'a-toi',
      text: 'À toi ! Mets K en position un et attends que le condensateur soit chargé. Puis mets K en position deux pour le décharger.',
      state: { mode: 'lab' },
      interactive: true,
    },
    {
      id: 'q-aiguille',
      text: 'Pendant la décharge d’un condensateur, l’aiguille du galvanomètre dévie :',
      state: { mode: 'circuit', run: 'decharge' },
      quiz: {
        kind: 'mcq',
        options: ['Du même côté que pendant la charge', 'De l’autre côté, car le courant est inversé', 'Pas du tout', 'Sans jamais revenir à zéro'],
        answer: 1,
        explain: 'Pendant la décharge, le courant circule en sens inverse : l’aiguille dévie de l’autre côté, puis revient à zéro quand le condensateur est déchargé.',
        details: [
          'Charge : l’aiguille dévie **à droite**.',
          'Décharge : courant **inverse**, l’aiguille dévie **à gauche**.',
          'Dans les deux cas, elle **revient à zéro** : courant transitoire.',
        ],
      },
    },
    {
      id: 'retenir',
      text: 'Retenons : un condensateur, c’est deux armatures séparées par un isolant. Pendant la charge, des électrons quittent A et arrivent sur B : QA = −QB, et la charge du condensateur est Q = QA. Le courant est transitoire. Pendant la décharge, il circule en sens inverse et les armatures redeviennent neutres.',
      say: 'Retenons : un condensateur, c’est deux armatures séparées par un isolant. Pendant la charge, des électrons quittent A et arrivent sur B : les charges sont opposées, et la charge du condensateur est celle de A. Le courant est transitoire. Pendant la décharge, il circule en sens inverse et les armatures redeviennent neutres.',
      state: { mode: 'circuit', k: 1, u: 6, overlay: 'recap' },
      minMs: 19000,
    },
    {
      id: 'q-relier',
      text: 'Pour finir, relie chaque élément à ce qui lui correspond.',
      state: { mode: 'circuit', k: 1, u: 6, overlay: 'recap' },
      quiz: {
        kind: 'match',
        pairs: [
          ['Condensateur', 'Deux conducteurs séparés par un isolant'],
          ['Diélectrique', 'L’isolant entre les armatures'],
          ['Charge du condensateur', 'Q = QA = −QB'],
          ['Courant de charge', 'Transitoire'],
        ],
        explain: 'Un condensateur est formé de deux armatures conductrices proches, séparées par un isolant, le diélectrique. Chargé, il porte QA = −QB ; sa charge est celle de l’armature positive, Q = QA. Le courant de charge est transitoire ; à la décharge, il circule en sens inverse.',
        details: [
          'Condensateur : **deux armatures + un isolant**.',
          'L’isolant : le **diélectrique**.',
          'Charge : **Q = QA = −QB**.',
          'Courant de charge : **transitoire**.',
        ],
      },
    },
  ],
};
