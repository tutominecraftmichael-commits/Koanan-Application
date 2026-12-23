/**
 * Scénario : la loi d'Ohm (2nde, leçon 9 « dipôles passifs », mini-leçon 1).
 * Ton : un grand frère qui explique à son petit frère (fondateur, 2026-12-23) : des mots simples d'abord, le mot
 * officiel ensuite (« les profs appellent ça… »), des phrases courtes, des liaisons parlées (« Bon, regarde… »,
 * « Puisque tu as vu ça… », « Donc… », « De tout ce qu'on a vu, voici ce qu'on peut conclure… »), et des questions
 * au fil de l'histoire.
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
      text: 'Bon, écoute. Tu sais déjà mesurer une tension et une intensité. Aujourd’hui, on va chercher le lien entre les deux. Et c’est toi-même qui vas le trouver, avec une vraie expérience.',
      state: { ...base },
    },
    {
      id: 'eau-1',
      text: 'Avant tout, imagine un tuyau d’eau. La pompe pousse l’eau : ça, c’est la **tension**. Et l’eau qui passe chaque seconde : ça, c’est l’**intensité**.',
      state: { ...base, overlay: 'water' },
      minMs: 5000,
    },
    {
      id: 'eau-2',
      text: 'Maintenant, on met un passage étroit dans le tuyau. Ça freine l’eau, tu vois ? Plus c’est étroit, moins ça passe. Voilà : ça, c’est la **résistance**.',
      state: { ...base, overlay: 'water-narrow' },
      minMs: 4500,
    },
    {
      id: 'generateur',
      text: 'Bon, revenons à notre table. Ici, celui qui pousse, c’est le **générateur**. Tu tournes ce bouton, il pousse plus ou moins fort : de 0 à 12 volts.',
      say: 'Bon, revenons à notre table. Ici, celui qui pousse, c’est le générateur. Tu tournes ce bouton, il pousse plus ou moins fort : de zéro à douze volts.',
      state: { ...base, camera: 'generator', labels: ['generator'], glow: 'generator' },
    },
    {
      id: 'resistor',
      text: 'Et le passage étroit, c’est lui. Les profs l’appellent **conducteur ohmique**, ou résistor. Ses deux bouts, on les appelle A et B.',
      state: { ...base, camera: 'resistor', labels: ['resistor'], glow: 'resistor' },
    },
    {
      id: 'amperemetre',
      text: 'Pour compter le courant, on met l’**ampèremètre** sur son chemin, à la file. Comme ça, tout le courant passe dedans. Voilà : ça, c’est brancher **en série**.',
      state: { ...base, labels: ['ammeter'], glow: 'series' },
      minMs: 4000,
    },
    {
      id: 'voltmetre',
      text: 'Le **voltmètre**, lui, on le branche sur les côtés, entre A et B, comme un pont. Ça, c’est **en dérivation**. Lui, il mesure la tension du résistor.',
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
        explain: 'L’ampèremètre compte le courant qui passe dedans. Donc il doit être sur le chemin du courant : en série.',
      },
    },
    {
      id: 'zero',
      text: 'Bon, on commence à 0 volt. Personne ne pousse, donc rien ne bouge : zéro courant, zéro tension. Notre premier point, c’est l’**origine** du graphique.',
      say: 'Bon, on commence à zéro volt. Personne ne pousse, donc rien ne bouge : zéro courant, zéro tension. Notre premier point, c’est l’origine du graphique.',
      state: { ...base, graph: 1, points: [0] },
    },
    {
      id: 'passif',
      text: 'Un composant qui n’a aucune tension tant qu’on ne le branche pas, les profs disent que c’est un **dipôle passif**. Notre résistor, c’est ça.',
      state: { ...base, graph: 1, points: [0], glow: 'resistor' },
    },
    {
      id: 'deux-volts',
      text: 'Maintenant, je tourne un peu : 2 volts. Regarde les fils, le courant commence à circuler ! L’ampèremètre affiche 20 milliampères.',
      say: 'Maintenant, je tourne un peu : deux volts. Regarde les fils, le courant commence à circuler ! L’ampèremètre affiche vingt milliampères.',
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
      text: 'Regarde bien tes points. Ils sont tous sur **une même ligne droite**, et elle part de zéro. Ça, ce n’est pas un hasard !',
      state: { ...graphFull },
      minMs: 3200,
    },
    {
      id: 'proportionnelles',
      text: 'Puisque tu vois ça, regarde : tu pousses deux fois plus fort, deux fois plus de courant passe. 2 V donne 20 mA, 4 V donne 40 mA. Donc U et I sont **proportionnelles**.',
      say: 'Puisque tu vois ça, regarde : tu pousses deux fois plus fort, deux fois plus de courant passe. Deux volts donnent vingt milliampères, quatre volts donnent quarante milliampères. Donc U et I sont proportionnelles.',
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
      text: 'Bon. Puisque c’est proportionnel, on va chercher le nombre qui relie U et I. Pour ça, on dessine un petit triangle sous la droite.',
      state: { ...graphFull, slope: 1 },
      minMs: 4000,
    },
    {
      id: 'calcul',
      text: 'Ça monte de 6 volts pour 60 milliampères. Mais attention au piège : on calcule avec des ampères ! 60 mA, c’est 0,060 A. Donc 6 divisé par 0,060, ça donne **100**.',
      say: 'Ça monte de six volts pour soixante milliampères. Mais attention au piège : on calcule avec des ampères ! Soixante milliampères, c’est zéro virgule zéro six ampère. Donc six divisé par zéro virgule zéro six, ça donne cent.',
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
      text: 'Et de tout ce qu’on a vu, voici ce qu’on peut conclure : ce nombre, 100, c’est la **résistance** du composant, en ohms. La tension, c’est la résistance fois l’intensité : **U = R × I**. Voilà la **loi d’Ohm** !',
      say: 'Et de tout ce qu’on a vu, voici ce qu’on peut conclure : ce nombre, cent, c’est la résistance du composant, en ohms. La tension, c’est la résistance fois l’intensité : U égale R fois I. Voilà la loi d’Ohm !',
      state: { ...graphFull, slope: 1, formula: true },
      minMs: 5000,
    },
    {
      id: 'sens',
      text: 'Donc, grosse résistance ? Il faut pousser plus fort pour faire passer le même courant. Exactement comme le passage étroit du tuyau, tu vois ?',
      state: { ...graphFull, formula: true },
      minMs: 4000,
    },
    {
      id: 'inverse',
      text: 'Maintenant, si le courant passe dans l’autre sens ? J’échange les deux fiches du générateur… Regarde : les appareils affichent des nombres **négatifs**.',
      state: { ...base, volts: 4, swapped: true, graph: 1, negative: true, points: [0, 2, -4], withUserPoints: true },
      minMs: 4200,
    },
    {
      id: 'symetrique',
      text: 'Mais les points tombent sur **la même droite**, de l’autre côté. Donc le résistor marche pareil dans les deux sens : on dit qu’il est **symétrique**. Et comme ça donne une droite, il est **linéaire**.',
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
        explain: 'C’est faux : les nouveaux points restent sur la même droite. Donc la loi d’Ohm marche dans les deux sens.',
      },
    },
    {
      id: 'anneaux',
      text: 'Dernière vérification, et ça, c’est la classe : la valeur est écrite sur le résistor, avec des anneaux de couleur ! **Marron**, c’est 1. **Noir**, c’est 0. Et le 3e anneau, **marron**, dit d’ajouter un zéro.',
      say: 'Dernière vérification, et ça, c’est la classe : la valeur est écrite sur le résistor, avec des anneaux de couleur ! Marron, c’est un. Noir, c’est zéro. Et le troisième anneau, marron, dit d’ajouter un zéro.',
      state: { ...base, camera: 'bands', volts: 4, swapped: true, bands: true },
      minMs: 5000,
    },
    {
      id: 'anneaux-resultat',
      text: 'Donc 1, 0, et un zéro de plus : **100 Ω**. Exactement ce qu’on a trouvé avec le graphique ! Le dernier anneau, **doré**, dit que la valeur est juste à 5 % près.',
      say: 'Donc un, zéro, et un zéro de plus : cent ohms. Exactement ce qu’on a trouvé avec le graphique ! Le dernier anneau, doré, dit que la valeur est juste à cinq pour cent près.',
      state: { ...base, camera: 'bands', volts: 4, swapped: true, bands: true },
    },
    {
      id: 'astuce-couleurs',
      text: 'Pour retenir l’ordre des couleurs, il y a une phrase : « **N**e **M**anger **R**ien **O**u **J**eûner, **V**oilà **B**ien **V**otre **G**rande **B**onté ». Chaque mot commence comme sa couleur.',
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
        explain: 'Rouge, c’est 2, et encore rouge, 2 : ça fait 22. Et le marron dit d’ajouter un zéro : 220 ohms.',
      },
    },
    {
      id: 'retenir',
      text: 'Bon, retenons tout ça : **U = R × I**. U en volts, R en ohms, et I en **ampères** (pense à convertir les mA). Et 1 / R, ça s’appelle la **conductance** G, en siemens.',
      say: 'Bon, retenons tout ça : U égale R fois I. U en volts, R en ohms, et I en ampères : pense à convertir les milliampères. Et un sur R, ça s’appelle la conductance G, en siemens.',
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
