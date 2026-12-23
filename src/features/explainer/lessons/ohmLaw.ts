/**
 * Scénario : la loi d'Ohm (2nde, leçon 9 « dipôles passifs », mini-leçon 1).
 * Ton : un grand frère qui explique à son petit frère (fondateur, 2026-12-23) : des mots simples d'abord, le mot
 * officiel ensuite (« les profs appellent ça… »), des phrases courtes, et des questions au fil de l'histoire.
 * Fil : le tuyau d'eau pour sentir l'idée → le montage → l'expérience (l'élève mesure) → les points → on DÉDUIT
 * la loi → on la vérifie autrement (anneaux) → astuce → à retenir → relier.
 * Les phrases « say » sont celles que dit la voix (nombres et symboles écrits comme on les prononce).
 */
import type { ExplainerDef } from '../types';
import { OhmBench, type OhmState } from '../stages/OhmBench';

const base: OhmState = { camera: 'all', volts: 0, graph: 0 };
const measured: Partial<OhmState> = { points: [0, 2], withUserPoints: true };
const graphFull: OhmState = { ...base, volts: 6, graph: 2, ...measured, line: true };
const reversed: OhmState = { ...base, volts: 4, swapped: true, graph: 2, negative: true, points: [0, 2, -2, -4, -6, -8], withUserPoints: true, line: true };

export const ohmLawExplainer: ExplainerDef<OhmState> = {
  id: 'seconde_c_physique_ch9_p1_loi_ohm',
  title: 'La loi d’Ohm',
  question: 'Quel lien entre la tension U et l’intensité I ?',
  Stage: OhmBench,
  scenes: [
    {
      id: 'intro',
      text: 'Tu sais déjà mesurer une tension et une intensité. Aujourd’hui, on cherche le lien entre les deux. Et c’est toi qui vas le trouver, avec une vraie expérience.',
      state: { ...base },
    },
    {
      id: 'eau-1',
      text: 'D’abord, imagine un tuyau d’eau. La **tension**, c’est la pompe qui pousse l’eau. L’**intensité**, c’est la quantité d’eau qui passe chaque seconde.',
      state: { ...base, overlay: 'water' },
      minMs: 5000,
    },
    {
      id: 'eau-2',
      text: 'Et la **résistance** ? C’est un passage étroit dans le tuyau. Il freine l’eau : plus c’est étroit, moins ça passe.',
      state: { ...base, overlay: 'water-narrow' },
      minMs: 4500,
    },
    {
      id: 'generateur',
      text: 'Sur notre table, celui qui pousse, c’est le **générateur**. Tu tournes ce bouton, il pousse plus ou moins fort : de 0 à 12 volts.',
      say: 'Sur notre table, celui qui pousse, c’est le générateur. Tu tournes ce bouton, il pousse plus ou moins fort : de zéro à douze volts.',
      state: { ...base, camera: 'generator', labels: ['generator'], glow: 'generator' },
    },
    {
      id: 'resistor',
      text: 'Et le passage étroit, c’est lui. Les profs l’appellent **conducteur ohmique**, ou résistor. Ses deux bouts s’appellent A et B.',
      state: { ...base, camera: 'resistor', labels: ['resistor'], glow: 'resistor' },
    },
    {
      id: 'amperemetre',
      text: 'Pour compter le courant, on met l’**ampèremètre** sur son chemin, à la file. Tout le courant passe dedans. Ça, c’est brancher **en série**.',
      state: { ...base, labels: ['ammeter'], glow: 'series' },
      minMs: 4000,
    },
    {
      id: 'voltmetre',
      text: 'Le **voltmètre**, lui, se branche sur les côtés, entre A et B, comme un pont. Ça, c’est **en dérivation**. Il mesure la tension du résistor.',
      state: { ...base, camera: 'voltmeter', labels: ['voltmeter'], glow: 'parallel' },
      minMs: 4000,
    },
    {
      id: 'q-serie',
      text: 'Pour voir si tu suis : l’ampèremètre, on le branche comment ?',
      state: { ...base, labels: ['ammeter', 'voltmeter'] },
      quiz: {
        kind: 'mcq',
        options: ['En dérivation, entre A et B', 'En série, sur le chemin du courant', 'N’importe comment, ça ne change rien'],
        answer: 1,
        explain: 'L’ampèremètre compte le courant qui passe dedans. Il doit donc être sur le chemin du courant : en série.',
      },
    },
    {
      id: 'zero',
      text: 'On commence à 0 volt. Personne ne pousse : rien ne bouge. Zéro courant, zéro tension. Premier point du graphique : l’**origine**.',
      say: 'On commence à zéro volt. Personne ne pousse : rien ne bouge. Zéro courant, zéro tension. Premier point du graphique : l’origine.',
      state: { ...base, graph: 1, points: [0] },
    },
    {
      id: 'passif',
      text: 'Un composant qui n’a aucune tension tant qu’on ne le branche pas, les profs l’appellent un **dipôle passif**. Notre résistor en est un.',
      state: { ...base, graph: 1, points: [0], glow: 'resistor' },
    },
    {
      id: 'deux-volts',
      text: 'Je tourne un peu : 2 volts. Regarde les fils, le courant se met à circuler ! L’ampèremètre affiche 20 milliampères.',
      say: 'Je tourne un peu : deux volts. Regarde les fils, le courant se met à circuler ! L’ampèremètre affiche vingt milliampères.',
      state: { ...base, volts: 2, graph: 1, points: [0, 2] },
      minMs: 3500,
    },
    {
      id: 'a-toi',
      text: 'À toi maintenant ! Tourne le bouton, regarde ce que disent les deux appareils, puis touche « Noter la mesure ». Fais **3 mesures**.',
      say: 'À toi maintenant ! Tourne le bouton, regarde ce que disent les deux appareils, puis touche : noter la mesure. Fais trois mesures.',
      state: { ...base, volts: 2, graph: 1, ...measured },
      interactive: true,
    },
    {
      id: 'alignes',
      text: 'Regarde tes points. Ils sont tous sur **une même ligne droite**, et elle part de zéro. Ce n’est pas un hasard !',
      state: { ...graphFull },
      minMs: 3200,
    },
    {
      id: 'proportionnelles',
      text: 'Tu pousses deux fois plus fort, et deux fois plus de courant passe : 2 V donne 20 mA, 4 V donne 40 mA. On dit que U et I sont **proportionnelles**.',
      say: 'Tu pousses deux fois plus fort, et deux fois plus de courant passe : deux volts donnent vingt milliampères, quatre volts donnent quarante milliampères. On dit que U et I sont proportionnelles.',
      state: { ...graphFull, proportional: true },
      minMs: 4500,
    },
    {
      id: 'q-huit-volts',
      text: 'Alors, avec 8 volts, l’ampèremètre va afficher combien ?',
      say: 'Alors, avec huit volts, l’ampèremètre va afficher combien ?',
      state: { ...graphFull },
      quiz: {
        kind: 'mcq',
        options: ['16 mA', '40 mA', '80 mA', '800 mA'],
        answer: 2,
        explain: '8 volts, c’est 4 fois 2 volts. Donc 4 fois plus de courant : 4 fois 20 milliampères, ça fait 80 milliampères.',
      },
    },
    {
      id: 'pente',
      text: 'Maintenant, une question maligne : de combien monte la tension quand le courant augmente ? Pour le voir, on dessine un petit triangle sous la droite.',
      state: { ...graphFull, slope: 1 },
      minMs: 4000,
    },
    {
      id: 'calcul',
      text: 'Ça monte de 6 volts pour 60 milliampères. Attention au piège : on calcule avec des ampères ! 60 mA, c’est 0,060 A. Et 6 divisé par 0,060, ça fait **100**.',
      say: 'Ça monte de six volts pour soixante milliampères. Attention au piège : on calcule avec des ampères ! Soixante milliampères, c’est zéro virgule zéro six ampère. Et six divisé par zéro virgule zéro six, ça fait cent.',
      state: { ...graphFull, slope: 2 },
      minMs: 5000,
    },
    {
      id: 'q-conversion',
      text: 'À toi de convertir. Complète :',
      state: { ...graphFull, slope: 2 },
      quiz: {
        kind: 'fill',
        sentence: '250 mA = ___ A',
        bank: ['2,5', '0,25', '25', '0,025'],
        answer: 1,
        explain: 'Des milliampères aux ampères, on divise par 1 000 : 250 divisé par 1 000, ça fait 0,25 ampère.',
      },
    },
    {
      id: 'loi',
      text: 'Ce nombre, 100, c’est justement la **résistance** du composant, en ohms. Et voilà la loi qu’on cherchait : **U = R × I**. C’est la **loi d’Ohm**.',
      say: 'Ce nombre, cent, c’est justement la résistance du composant, en ohms. Et voilà la loi qu’on cherchait : U égale R fois I. C’est la loi d’Ohm.',
      state: { ...graphFull, slope: 1, formula: true },
      minMs: 4500,
    },
    {
      id: 'sens',
      text: 'Lis-la comme ça : la tension, c’est la résistance fois le courant. Grosse résistance ? Il faut pousser plus fort pour faire passer le même courant. Comme le passage étroit du tuyau.',
      state: { ...graphFull, formula: true },
      minMs: 4500,
    },
    {
      id: 'inverse',
      text: 'Et si le courant passe dans l’autre sens ? J’échange les deux fiches du générateur… Regarde : les appareils affichent des nombres **négatifs**.',
      state: { ...base, volts: 4, swapped: true, graph: 1, negative: true, points: [0, 2, -4], withUserPoints: true },
      minMs: 4200,
    },
    {
      id: 'symetrique',
      text: 'Mais les points tombent sur **la même droite**, de l’autre côté. Le résistor marche pareil dans les deux sens : il est **symétrique**. Et comme ça donne une droite, il est **linéaire**.',
      state: { ...reversed },
      minMs: 4500,
    },
    {
      id: 'q-sens',
      text: 'Vrai ou faux : si on inverse le sens du courant, la loi d’Ohm ne marche plus.',
      state: { ...reversed },
      quiz: {
        kind: 'true_false',
        answer: false,
        explain: 'C’est faux : les nouveaux points restent sur la même droite. La loi d’Ohm marche dans les deux sens.',
      },
    },
    {
      id: 'anneaux',
      text: 'Dernière vérification, et c’est la classe : la valeur est écrite sur le résistor, avec des anneaux de couleur ! **Marron**, c’est 1. **Noir**, c’est 0. Le 3e anneau, **marron**, dit d’ajouter un zéro.',
      say: 'Dernière vérification, et c’est la classe : la valeur est écrite sur le résistor, avec des anneaux de couleur ! Marron, c’est un. Noir, c’est zéro. Le troisième anneau, marron, dit d’ajouter un zéro.',
      state: { ...base, camera: 'bands', volts: 4, swapped: true, bands: true },
      minMs: 5000,
    },
    {
      id: 'anneaux-resultat',
      text: '1, 0, et un zéro de plus : **100 Ω**. Exactement ce qu’on a trouvé avec le graphique ! Le dernier anneau, **doré**, dit que la valeur est juste à 5 % près.',
      say: 'Un, zéro, et un zéro de plus : cent ohms. Exactement ce qu’on a trouvé avec le graphique ! Le dernier anneau, doré, dit que la valeur est juste à cinq pour cent près.',
      state: { ...base, camera: 'bands', volts: 4, swapped: true, bands: true },
    },
    {
      id: 'astuce-couleurs',
      text: 'Pour retenir l’ordre des couleurs, une phrase : « **N**e **M**anger **R**ien **O**u **J**eûner, **V**oilà **B**ien **V**otre **G**rande **B**onté ». Chaque mot commence comme sa couleur.',
      say: 'Pour retenir l’ordre des couleurs, il y a une phrase : Ne Manger Rien Ou Jeûner, Voilà Bien Votre Grande Bonté. Chaque mot commence comme sa couleur : noir zéro, marron un, rouge deux, et ainsi de suite jusqu’à blanc, neuf.',
      state: { ...base, volts: 4, swapped: true, overlay: 'colors' },
      minMs: 7000,
    },
    {
      id: 'q-lire',
      text: 'À toi de lire : un résistor **rouge, rouge, marron**. Il vaut combien ?',
      say: 'À toi de lire : un résistor rouge, rouge, marron. Il vaut combien ?',
      state: { ...base, volts: 4, swapped: true, overlay: 'colors' },
      quiz: {
        kind: 'mcq',
        options: ['22 Ω', '220 Ω', '221 Ω', '2 200 Ω'],
        answer: 1,
        explain: 'Rouge, c’est 2, et encore rouge, 2 : ça fait 22. Le marron dit d’ajouter un zéro : 220 ohms.',
      },
    },
    {
      id: 'retenir',
      text: 'À retenir : **U = R × I**. U en volts, R en ohms, et I en **ampères** (pense à convertir les mA). Et 1 / R s’appelle la **conductance** G, en siemens.',
      say: 'À retenir : U égale R fois I. U en volts, R en ohms, et I en ampères : pense à convertir les milliampères. Et un sur R, ça s’appelle la conductance G, en siemens.',
      state: { ...base, volts: 4, swapped: true, overlay: 'recap' },
      minMs: 6000,
    },
    {
      id: 'q-relier',
      text: 'Pour finir, relie chaque grandeur à son unité.',
      state: { ...base, volts: 4, swapped: true },
      quiz: {
        kind: 'match',
        pairs: [
          ['Tension U', 'volt (V)'],
          ['Résistance R', 'ohm (Ω)'],
          ['Intensité I', 'ampère (A)'],
          ['Conductance G', 'siemens (S)'],
        ],
        explain: 'La tension en volts, la résistance en ohms, l’intensité en ampères et la conductance en siemens. Tu as tout ce qu’il faut pour les exercices !',
      },
    },
  ],
};
