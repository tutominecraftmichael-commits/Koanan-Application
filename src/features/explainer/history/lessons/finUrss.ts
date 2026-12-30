import { RDA, SATELLITES, URSS } from '../sets';
import { lesson, q, say } from '../types';

export default lesson({
  title: 'La fin de l’URSS',
  question: 'Comment un géant a-t-il disparu en six ans ?',
  beats: [
    say('En 1985, l’URSS est immense, mais épuisée : magasins vides, usines vieilles, armée trop chère.', {
      date: '1985', top: 'Un géant fatigué',
      map: { id: 'monde', view: [[70, 48], 1.9], fill: { rouge: URSS }, names: [[[95, 62], 'URSS', 'rouge']], pins: [['moscou', 'Moscou', 'rouge', 'etoile']] },
    }),
    say('Son nouveau chef, **Gorbatchev**, veut la **sauver**. Premier outil : la **perestroïka**, la restructuration de l’économie.', {
      top: 'La perestroïka',
      scene: { decor: 'marche', props: [['drapeau:URS', 40]], actors: [
        { id: 'g', who: 'homme_politique', x: 124, from: 0, skin: 'tres_clair', pose: 'parle', mood: 'content', face: 1, say: 'Vous pouvez travailler à votre compte.' },
        { id: 'c', who: 'commercante', x: 268, skin: 'tres_clair', pose: 'joie', mood: 'content', face: -1 },
        { id: 'p', who: 'paysan', x: 330, skin: 'tres_clair', pose: 'debout', mood: 'content', face: -1 },
      ] },
    }),
    say('Travail individuel, entreprises plus autonomes, terres louées 50 ans, sociétés avec l’étranger : c’est plus de **liberté économique**.'),
    q(0),
    say('Deuxième outil : la **glasnost**, la **transparence**. Finie la censure : on peut lire, critiquer et dire la vérité.', {
      top: 'La glasnost', quote: { kind: 'journal', text: 'Fin de la censure : on peut enfin tout dire' },
    }),
    q(1),
    say('Depuis 1968, la **doctrine Brejnev** disait : un pays de l’Est n’a pas le droit de quitter le chemin de Moscou. En **1987**, Gorbatchev l’abandonne.', {
      date: '1987', top: 'Chacun choisit son chemin',
      map: { id: 'europe', view: 'auto', clear: 'tout', fill: { rouge: `${URSS} ${SATELLITES}` }, areas: [[RDA, 'rouge']], pins: [['moscou', 'Moscou', 'rouge'], ['varsovie', 'Varsovie', 'orange'], ['prague', 'Prague', 'orange'], ['budapest', 'Budapest', 'orange']], routes: [{ via: ['moscou', 'varsovie'], tone: 'vert', by: 'colombe', n: 1, dash: true }, { via: ['moscou', 'budapest'], tone: 'vert', by: 'colombe', n: 1, dash: true }] },
    }),
    q(2),
    say('En 1989, les régimes communistes tombent l’un après l’autre. L’Armée rouge **ne bouge pas**.', {
      date: '1989', top: 'L’Est se libère',
      map: { view: 'auto', clear: true, fill: { bleu: SATELLITES }, areas: [[RDA, 'bleu']], pins: [['varsovie', 'Pologne', 'bleu'], ['budapest', 'Hongrie', 'bleu'], ['prague', 'Prague', 'bleu'], [[26.1, 44.4], 'Roumanie', 'bleu'], [[23.3, 42.7], 'Bulgarie', 'bleu']] },
    }),
    say('Le **9 novembre 1989**, la foule passe : le **mur de Berlin** tombe. Des familles se retrouvent après 28 ans.', {
      date: '9 novembre 1989', top: 'Le mur de Berlin tombe',
      scene: { decor: 'mur', time: 'nuit', actors: [
        { id: 'a', who: 'ouvrier', x: 120, from: 10, skin: 'tres_clair', pose: 'joie', mood: 'content', face: 1 },
        { id: 'b', who: 'villageoise', x: 176, from: 60, skin: 'tres_clair', pose: 'joie', mood: 'content', face: 1 },
        { id: 'c', who: 'eleve_garcon', x: 256, from: 380, skin: 'tres_clair', pose: 'joie', mood: 'content', face: -1, say: 'Enfin !' },
        { id: 'd', who: 'eleve_fille', x: 310, from: 420, skin: 'tres_clair', pose: 'joie', mood: 'content', face: -1 },
      ] },
    }),
    q(3),
    say('À Moscou, des communistes refusent ces réformes. En **août 1991**, ils tentent un **putsch** : prendre le pouvoir par la force.', {
      date: '18-23 août 1991', top: 'Le putsch manqué',
      scene: { decor: 'ville', props: [['char', 316, 0.95]], actors: [
        { id: 's', who: 'soldat_sovietique', x: 246, pose: 'debout', mood: 'determine', face: -1 },
        { id: 'e', who: 'homme_politique', x: 150, from: 20, skin: 'tres_clair', pose: 'salue', mood: 'determine', face: 1, say: 'Le peuple dit non !' },
        { id: 'p', who: 'ouvrier', x: 66, from: -40, n: 2, gap: 40, skin: 'tres_clair', pose: 'joie', mood: 'determine', face: 1 },
      ] },
    }),
    say('La foule suit **Boris Eltsine** : le putsch échoue. Piège d’examen : Gorbatchev voulait **sauver** l’URSS, pas la détruire.'),
    q(4),
    say('Les républiques proclament leur **indépendance** : Lettonie, Ukraine, Géorgie, Kazakhstan… L’URSS éclate en 15 pays.', {
      date: 'Fin 1991', top: 'Quinze pays à la place d’un',
      map: { id: 'monde', view: [[62, 50], 2.3], clear: 'tout', fill: { rouge: 'RUS', jaune: 'UKR UZB', vert: 'KAZ EST', violet: 'BLR TKM', bleu: 'LTU KGZ AZE', orange: 'LVA GEO', rose: 'MDA TJK ARM' }, names: [[[92, 62], 'Russie', 'rouge'], [[67, 48], 'Kazakhstan', 'vert'], [[31, 48.6], 'Ukraine', 'jaune']] },
    }),
    say('Le **21 décembre 1991**, Eltsine et 11 anciennes républiques créent la **CEI**. Le 25, Gorbatchev démissionne : l’URSS n’existe plus.', {
      voix: 'Le vingt et un décembre mille neuf cent quatre-vingt-onze, Eltsine et onze anciennes républiques créent la Communauté des États indépendants. Le vingt-cinq, Gorbatchef démissionne : l’u-ère-esse-esse n’existe plus.',
      date: 'Décembre 1991', top: 'La fin',
      scene: { decor: 'bureau', time: 'nuit', props: [['drapeau:RUS', 320], ['table', 206], ['micros', 224, 0.8, -34]], actors: [{ id: 'g', who: 'homme_politique', x: 134, skin: 'tres_clair', pose: 'lit', mood: 'triste', face: 1, say: 'Je mets fin à mes fonctions.' }] },
    }),
    q(5),
  ],
  keep: [
    ['Perestroïka', 'restructurer l’économie', 'bleu'],
    ['Glasnost', 'transparence, fin de la censure', 'violet'],
    ['9 nov. 1989', 'le mur de Berlin tombe', 'vert'],
    ['Août 1991', 'putsch manqué des conservateurs', 'orange'],
    ['Déc. 1991', 'naissance de la CEI, fin de l’URSS', 'rouge'],
  ],
});
