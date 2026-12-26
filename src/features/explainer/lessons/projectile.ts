/**
 * Scénario : trajectoire du projectile, flèche et portée (Tle C/D, leçon 4 « Mouvements dans les champs g et E
 * uniformes », mini-leçon 3). Première explication « ciblée » (fondateur, 2026-12-26 : des vidéos seulement pour les
 * mini-leçons où il faut VOIR quelque chose).
 * Fil : la sortie de but (20 m/s sous 45°, g = 9,8 N/kg, sans frottements) → images tous les 0,25 s : même pas en x
 * → les équations horaires de la leçon d'avant → on élimine t → z(x) du second degré, a < 0 : parabole tournée vers
 * le bas → la vitesse en montant, vz = 0 au sommet S → tₛ puis la flèche Zₛ → z = 0 au point de chute P → la portée
 * xₚ = v₀²·sin(2α)/g → trois frappes à 30°, 45°, 60° → pourquoi 45° → l'élève frappe → l'exemple chiffré (10,2 m et
 * 40,8 m) → la vitesse à l'arrivée vaut v₀ → à retenir → relier.
 * Voix : « ixe », « zède », « té », « gé », « vé zéro », « vé zède », « esse », « pé », « o ».
 */
import type { ExplainerDef } from '../types';
import { ProjectileStage, type ProjectileState } from '../stages/ProjectileStage';

const whole: ProjectileState = { mode: 'field', ball: 'P', frame: true, parab: true };

export const projectileExplainer: ExplainerDef<ProjectileState> = {
  id: 'terminale_c_physique_l04_p03_projectile',
  title: 'Trajectoire du projectile',
  question: 'Quelle courbe dessine un ballon frappé vers le ciel ?',
  Stage: ProjectileStage,
  scenes: [
    {
      id: 'intro',
      text: 'Sortie de but : le gardien frappe le ballon posé au sol. Il **monte**, ralentit, puis **redescend**. Quelle courbe dessine-t-il ?',
      state: { mode: 'field', ball: 'fly' },
      minMs: 8000,
    },
    {
      id: 'film',
      text: 'On le filme et on garde **une image tous les quarts de seconde**. On néglige l’air : seul le **poids** agit sur le ballon.',
      state: { mode: 'field', ball: 'fly', trail: true },
      minMs: 9000,
    },
    {
      id: 'pas',
      text: 'Regarde : en x, le ballon avance **du même pas** à chaque image. En hauteur, il monte de moins en moins, puis redescend.',
      say: 'Regarde : en ixe, le ballon avance du même pas à chaque image. En hauteur, il monte de moins en moins, puis redescend.',
      state: { mode: 'field', ball: 'P', trail: true, steps: true },
      minMs: 9000,
    },
    {
      id: 'horaires',
      text: 'C’est ce que disent les **équations horaires** de la leçon d’avant : **x = v₀·cos α·t** et **z = −½·g·t² + v₀·sin α·t**.',
      say: 'C’est ce que disent les équations horaires de la leçon d’avant : ixe égale vé zéro cosinus alpha fois té, et zède égale moins un demi gé té carré, plus vé zéro sinus alpha fois té.',
      state: { mode: 'field', ball: 'O', frame: true, v0: true, comps: true, card: 'eqx', card2: 'eqz' },
      minMs: 13000,
    },
    {
      id: 'sans-t',
      text: 'On veut la courbe : z en fonction de x, **sans t**. Dans la première équation, on isole le temps : **t = x / (v₀·cos α)**.',
      say: 'On veut la courbe : zède en fonction de ixe, sans té. Dans la première équation, on isole le temps : té égale ixe divisé par vé zéro cosinus alpha.',
      state: { mode: 'field', ball: 'P', frame: true, trail: true, card: 'eqx', card2: 't' },
      minMs: 11000,
    },
    {
      id: 'remplace',
      text: 'On remplace t dans z(t). On obtient l’**équation de la trajectoire** : **z = −g/(2v₀²·cos²α)·x² + x·tan α**.',
      say: 'On remplace té dans zède de té. On obtient l’équation de la trajectoire : zède égale moins gé sur deux vé zéro carré cosinus carré alpha, fois ixe carré, plus ixe tangente alpha.',
      state: { mode: 'field', ball: 'P', frame: true, trail: true, card: 'zx' },
      minMs: 13000,
    },
    {
      id: 'parabole',
      text: 'Un x², avec un nombre **négatif** devant : c’est une **parabole tournée vers le bas**. La courbe du ballon, c’est elle !',
      say: 'Un ixe carré, avec un nombre négatif devant : c’est une parabole tournée vers le bas. La courbe du ballon, c’est elle !',
      state: { ...whole, card: 'parab', card2: 'parab2' },
      minMs: 9000,
    },
    {
      id: 'q-forme',
      text: 'Complète la phrase.',
      state: whole,
      quiz: {
        kind: 'fill',
        sentence: 'Dans le champ de pesanteur uniforme, un projectile lancé vers le haut en biais décrit une ___.',
        bank: ['droite', 'parabole', 'ellipse', 'cercle'],
        answer: 1,
        explain: 'z(x) est du second degré en x, avec un nombre négatif devant x² : c’est une parabole tournée vers le bas.',
        details: [
          'L’équation de la trajectoire est **z = a·x² + b·x**, avec **a = −g/(2v₀²·cos²α)**.',
          'a est **négatif** : la courbe est une **parabole tournée vers le bas**.',
          'Le piège : la droite, c’est seulement si on lance tout droit vers le haut (α = 90°).',
        ],
      },
    },
    {
      id: 'q-methode',
      text: 'Pour obtenir l’équation de la trajectoire z(x), que fait-on ?',
      state: { ...whole, card: 'eqx', card2: 't' },
      quiz: {
        kind: 'mcq',
        options: ['On dérive z(t) par rapport au temps', 'On pose x = z', 'On élimine le temps t entre x(t) et z(t)', 'On intègre deux fois l’accélération'],
        answer: 2,
        explain: 'On tire t = x/(v₀·cos α) de x(t), puis on le remplace dans z(t) : il ne reste que x.',
        details: [
          'De **x = v₀·cos α·t**, on tire **t = x/(v₀·cos α)**.',
          'On remplace t dans **z(t)** : il ne reste plus que x, c’est **z(x)**.',
          'Le piège : dériver z(t) donne la vitesse vz, pas la trajectoire.',
        ],
      },
    },
    {
      id: 'vitesse',
      text: 'Suis la vitesse : en montant, sa partie verticale **vz** diminue. Au sommet **S**, **vz = 0** : la vitesse est **horizontale**.',
      say: 'Suis la vitesse : en montant, sa partie verticale, vé zède, diminue. Au sommet esse, vé zède égale zéro : la vitesse est horizontale.',
      state: { mode: 'field', ball: 'rise', frame: true, parab: true, vel: true, card: 'vz' },
      minMs: 11000,
    },
    {
      id: 'ts',
      text: 'vz = v₀·sin α − g·t s’annule à l’instant **tₛ = v₀·sin α / g**.',
      say: 'Vé zède égale vé zéro sinus alpha moins gé té. Il s’annule à l’instant té esse égale vé zéro sinus alpha sur gé.',
      state: { mode: 'field', ball: 'S', frame: true, parab: true, vel: true, card: 'vzt', card2: 'ts' },
      minMs: 10000,
    },
    {
      id: 'fleche',
      text: 'On met tₛ dans z(t) : la hauteur maximale, la **flèche**, vaut **Zₛ = v₀²·sin²α / (2g)**.',
      say: 'On met té esse dans zède de té : la hauteur maximale, la flèche, vaut zède esse égale vé zéro carré sinus carré alpha, sur deux gé.',
      state: { mode: 'field', ball: 'S', frame: true, parab: true, fleche: true, card: 'zs' },
      minMs: 10000,
    },
    {
      id: 'q-fleche',
      text: 'Un projectile est lancé à la vitesse v₀ sous l’angle α. Quelle est sa flèche (hauteur maximale) ?',
      state: { mode: 'field', ball: 'S', frame: true, parab: true, fleche: true },
      quiz: {
        kind: 'mcq',
        options: ['v₀²·sin(2α) / g', 'v₀·sin α / g', 'v₀²·sin²α / (2g)', 'v₀² / (2g), quel que soit α'],
        answer: 2,
        explain: 'Au sommet, vz = 0 à tₛ = v₀·sin α/g ; on le met dans z(t) et on trouve Zₛ = v₀²·sin²α/(2g).',
        details: [
          'Au sommet S, **vz = 0**, à l’instant **tₛ = v₀·sin α / g**.',
          'On remplace dans z(t) : **Zₛ = v₀²·sin²α / (2g)**.',
          'Les pièges : v₀²·sin(2α)/g, c’est la **portée** ; v₀·sin α/g, c’est un **temps** (tₛ).',
        ],
      },
    },
    {
      id: 'portee',
      text: 'Le ballon retombe en **P**, au niveau du sol : z = 0. La distance OP, c’est la **portée** : **xₚ = v₀²·sin(2α) / g**.',
      say: 'Le ballon retombe en pé, au niveau du sol : zède égale zéro. La distance o pé, c’est la portée : ixe pé égale vé zéro carré sinus de deux alpha, sur gé.',
      state: { mode: 'field', ball: 'P', frame: true, parab: true, portee: true, card: 'xp' },
      minMs: 11000,
    },
    {
      id: 'pourquoi-xp',
      text: 'D’où ça vient ? z = 0 donne x = 0 (le départ) ou x = 2v₀²·sin α·cos α / g. Et 2·sin α·cos α, c’est **sin(2α)**.',
      say: 'D’où ça vient ? Zède égale zéro donne ixe égale zéro, le départ, ou ixe égale deux vé zéro carré sinus alpha cosinus alpha, sur gé. Et deux sinus alpha cosinus alpha, c’est sinus de deux alpha.',
      state: { mode: 'field', ball: 'P', frame: true, parab: true, portee: true, card: 'z0', card2: 'sin2' },
      minMs: 13000,
    },
    {
      id: 'angles',
      text: 'Même frappe, trois angles : **30°**, **45°** et **60°**. À 45°, il va **le plus loin**. Et 30° et 60° tombent… au **même endroit** !',
      say: 'Même frappe, trois angles : trente, quarante-cinq et soixante degrés. À quarante-cinq degrés, il va le plus loin. Et trente et soixante degrés tombent au même endroit !',
      state: { mode: 'angles' },
      minMs: 11000,
    },
    {
      id: 'pourquoi-45',
      text: 'Pourquoi 45° ? La portée dépend de **sin(2α)**, qui vaut au plus **1**, quand 2α = 90°, donc **α = 45°**. Et sin 60° = sin 120° : même portée à 30° et à 60°.',
      say: 'Pourquoi quarante-cinq degrés ? La portée dépend de sinus de deux alpha, qui vaut au plus un, quand deux alpha égale quatre-vingt-dix degrés, donc alpha égale quarante-cinq degrés. Et sinus soixante degrés égale sinus cent vingt degrés : même portée à trente et à soixante degrés.',
      state: { mode: 'angles', card: 'sin1', card2: 'same' },
      minMs: 14000,
    },
    {
      id: 'q-45',
      text: 'Complète la phrase.',
      state: { mode: 'angles' },
      quiz: {
        kind: 'fill',
        sentence: 'À vitesse de départ fixée, la portée d’un projectile est la plus grande pour un angle de tir de ___.',
        bank: ['30°', '60°', '90°', '45°'],
        answer: 3,
        explain: 'La portée xₚ = v₀²·sin(2α)/g est la plus grande quand sin(2α) = 1, donc 2α = 90° et α = 45°.',
        details: [
          'La portée vaut **xₚ = v₀²·sin(2α) / g** : elle grandit avec **sin(2α)**.',
          'sin(2α) vaut au plus **1**, quand **2α = 90°**, donc **α = 45°**.',
          'Les pièges : 30° et 60° donnent la **même** portée, plus petite ; à 90°, le ballon retombe sur place.',
        ],
      },
    },
    {
      id: 'a-toi',
      text: 'À toi ! Règle l’angle et la vitesse, puis **frappe**. Cherche l’angle qui envoie le ballon le plus loin.',
      state: { mode: 'lab' },
      interactive: true,
    },
    {
      id: 'ex-fleche',
      text: 'Calculons notre sortie de but : v₀ = 20 m/s, α = 45°, g = 9,8 N/kg. La flèche : Zₛ = 20² × sin²45° / (2 × 9,8) ≈ **10,2 m**.',
      say: 'Calculons notre sortie de but : vé zéro égale vingt mètres par seconde, alpha égale quarante-cinq degrés, gé égale neuf virgule huit newtons par kilogramme. La flèche : zède esse égale vingt au carré fois sinus carré quarante-cinq degrés, sur deux fois neuf virgule huit : environ dix virgule deux mètres.',
      state: { mode: 'field', ball: 'S', frame: true, parab: true, v0: true, values: true, fleche: true, card: 'ex-zs' },
      minMs: 14000,
    },
    {
      id: 'ex-portee',
      text: 'La portée : xₚ = 20² × sin 90° / 9,8 = 400 / 9,8 ≈ **40,8 m**. Plus du tiers du terrain !',
      say: 'La portée : ixe pé égale vingt au carré fois sinus quatre-vingt-dix degrés, sur neuf virgule huit : quatre cents sur neuf virgule huit, environ quarante virgule huit mètres. Plus du tiers du terrain !',
      state: { mode: 'field', ball: 'P', frame: true, parab: true, values: true, portee: true, card: 'ex-xp' },
      minMs: 12000,
    },
    {
      id: 'q-calcul',
      text: 'Un projectile est lancé à v₀ = 50 m/s sous l’angle α = 30° (g = 9,8 N/kg, frottements négligés). Quelle hauteur maximale atteint-il au-dessus du point de départ ?',
      state: { mode: 'field', ball: 'S', frame: true, parab: true, fleche: true },
      quiz: {
        kind: 'mcq',
        options: ['63,8 m', '31,9 m', '220,9 m', '3,19 m'],
        answer: 1,
        explain: 'Zₛ = v₀²·sin²α/(2g) = 50² × 0,5² / (2 × 9,8) = 2 500 × 0,25 / 19,6 ≈ 31,9 m.',
        details: [
          'La flèche : **Zₛ = v₀²·sin²α / (2g)**, avec sin 30° = 0,5, donc sin²30° = **0,25**.',
          'Zₛ = 2 500 × 0,25 / 19,6 = 625 / 19,6 ≈ **31,9 m**.',
          'Les pièges : 63,8 m (on a oublié le 2 de 2g), 220,9 m (c’est la **portée**), 3,19 m (erreur de virgule).',
        ],
      },
    },
    {
      id: 'arrivee',
      text: 'Et à l’arrivée ? En P, à la même hauteur que O, vz a repris sa valeur de départ, mais vers le bas : le ballon retombe à la **même vitesse v₀**.',
      say: 'Et à l’arrivée ? En pé, à la même hauteur que o, vé zède a repris sa valeur de départ, mais vers le bas : le ballon retombe à la même vitesse vé zéro.',
      state: { mode: 'field', ball: 'P', frame: true, parab: true, impact: true, card: 'vp' },
      minMs: 11000,
    },
    {
      id: 'q-arrivee',
      text: 'Vrai ou faux : sans frottements, un projectile qui retombe à la hauteur de son point de départ arrive avec la même vitesse v₀ qu’au départ.',
      state: { mode: 'field', ball: 'P', frame: true, parab: true, impact: true },
      quiz: {
        kind: 'true_false',
        answer: true,
        explain: 'Vrai. vx ne change pas et vz reprend la même valeur, vers le bas : la vitesse vaut encore v₀. Le travail du poids est nul entre deux points de même hauteur.',
        details: [
          'La partie horizontale **vx = v₀·cos α** ne change jamais.',
          'En P, **vz = −v₀·sin α** : même valeur qu’au départ, vers le bas.',
          'Autre façon de voir : entre O et P, le poids ne travaille pas (même hauteur), donc l’énergie cinétique est la même : **vₚ = v₀**.',
        ],
      },
    },
    {
      id: 'retenir',
      text: 'Retenons : la trajectoire est une parabole tournée vers le bas. Flèche : Zₛ = v₀²·sin²α / (2g). Portée : xₚ = v₀²·sin(2α) / g, la plus grande à 45°. Et on retombe à la vitesse v₀.',
      say: 'Retenons : la trajectoire est une parabole tournée vers le bas. Flèche : zède esse égale vé zéro carré sinus carré alpha, sur deux gé. Portée : ixe pé égale vé zéro carré sinus de deux alpha, sur gé, la plus grande à quarante-cinq degrés. Et on retombe à la vitesse vé zéro.',
      state: { ...whole, overlay: 'recap' },
      minMs: 17000,
    },
    {
      id: 'q-relier',
      text: 'Pour finir, relie chaque grandeur à ce qui lui correspond.',
      state: { ...whole, overlay: 'recap' },
      quiz: {
        kind: 'match',
        pairs: [
          ['Forme de la trajectoire', 'parabole tournée vers le bas'],
          ['Flèche Zₛ', 'v₀²·sin²α / (2g)'],
          ['Portée xₚ', 'v₀²·sin(2α) / g'],
          ['Portée la plus grande', 'α = 45°'],
        ],
        explain: 'z(x) est du second degré avec un nombre négatif devant x² : parabole tournée vers le bas. Flèche Zₛ = v₀²·sin²α/(2g) ; portée xₚ = v₀²·sin(2α)/g, la plus grande quand sin(2α) = 1, soit α = 45°.',
        details: [
          '**Forme → parabole tournée vers le bas** : z(x) du second degré, a < 0.',
          '**Flèche → v₀²·sin²α / (2g)** : au sommet, vz = 0.',
          '**Portée → v₀²·sin(2α) / g** : au point de chute, z = 0.',
          '**Portée la plus grande → α = 45°** : sin(2α) = 1.',
        ],
      },
    },
  ],
};
