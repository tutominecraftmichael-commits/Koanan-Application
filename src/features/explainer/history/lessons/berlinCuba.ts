import { lesson, q, say, tap, type Spot } from '../types';

/** Limite entre les deux Allemagnes, puis le tour de la zone soviétique. */
const LIMITE: Spot[] = [[10.95, 53.95], [10.7, 53.3], [11.6, 53.05], [10.75, 52.45], [11, 51.75], [10.05, 51], [10.35, 50.4], [11.6, 50.4], [12.1, 50.32]];
const EST: Spot[] = [...LIMITE, [13.6, 50.72], [14.8, 50.9], [14.7, 52.1], [14.3, 53.7], [12.7, 54.4]];

export default lesson({
  title: 'Berlin et Cuba',
  question: 'Quand la guerre froide a failli devenir une vraie guerre',
  beats: [
    say('Après 1945, l’Allemagne vaincue est coupée en **quatre zones** : américaine, britannique, française à l’Ouest ; soviétique à l’Est.', {
      date: '1945-1948', top: 'L’Allemagne occupée',
      map: { id: 'europe', view: [[11, 51.3], 3.6], fill: { bleu: 'DEU' }, lines: [[LIMITE, 'nuit']], areas: [[EST, 'rouge', 'zone soviétique']], names: [[[8.3, 50.9], 'zones de l’Ouest', 'bleu']], pins: [['berlin', 'Berlin', 'nuit']] },
    }),
    say('Berlin se trouve **au milieu de la zone soviétique**. Et la ville, elle aussi, est partagée : Berlin-Ouest et Berlin-Est.', {
      top: 'Berlin, une île à l’Est',
      map: { clear: true, view: [[12.6, 52.3], 6.5], areas: [[EST, 'rouge']], lines: [[LIMITE, 'nuit']], pins: [[[13.2, 52.5], 'Berlin-Ouest', 'bleu'], [[13.56, 52.5], 'Berlin-Est', 'rouge']] },
    }),
    say('En juin 1948, les Occidentaux créent une nouvelle monnaie. **Staline** se fâche : il coupe les routes, les trains et l’électricité de Berlin-Ouest.', {
      date: '23 juin 1948', top: 'Le blocus de Berlin',
      scene: { decor: 'rue', props: [['barbeles', 236, 1.2]], actors: [
        { id: 'sov', who: 'soldat_sovietique', x: 318, n: 2, gap: 44, pose: 'debout', mood: 'determine', face: -1 },
        { id: 'fam', who: 'villageoise', x: 112, from: 0, skin: 'tres_clair', pose: 'triste', mood: 'triste', say: 'Plus de pain, plus de lumière…' },
        { id: 'enf', who: 'enfant', x: 66, from: -40, skin: 'tres_clair', child: true, mood: 'triste', pose: 'triste' },
      ] },
    }),
    say('Il ne reste qu’un chemin : **le ciel**. Les Américains apportent tout par avion : c’est le **pont aérien**.', {
      top: 'Le pont aérien',
      map: { clear: true, view: [[10.8, 51.8], 4.4], areas: [[EST, 'rouge']], lines: [[LIMITE, 'nuit']], pins: [['berlin', 'Berlin-Ouest', 'bleu']], routes: [{ via: [[9.99, 53.55], 'berlin'], tone: 'bleu', by: 'avion' }, { via: [[9.73, 52.37], 'berlin'], tone: 'bleu', by: 'avion' }, { via: [[8.68, 50.11], 'berlin'], tone: 'bleu', by: 'avion', cargo: ['caisse'] }] },
    }),
    q(0),
    say('Pendant **318 jours**, les avions se suivent. Le 12 mai 1949, Staline lève le blocus : il a échoué.', {
      date: '12 mai 1949', top: 'Le bilan du pont aérien',
      boxes: { rows: [[['2 323 000 tonnes', 'de marchandises', 'bleu']], [['275 000 vols', 'vers Berlin-Ouest', 'orange'], ['318 jours', 'de blocus', 'rouge']]] },
    }),
    q(1),
    say('L’Allemagne se sépare en **deux États**. À l’Ouest, la **RFA**, le 23 mai 1949. À l’Est, la **RDA**, le 7 octobre 1949.', {
      date: '1949', top: 'Deux Allemagnes',
      map: { clear: true, view: [[10.6, 51.3], 3.6], areas: [[EST, 'rouge', 'RDA']], lines: [[LIMITE, 'nuit']], names: [[[8.6, 51.9], 'RFA', 'bleu']], pins: [['bonn', 'Bonn', 'bleu', 'etoile'], ['berlin', 'Berlin-Est', 'rouge', 'etoile']] },
    }),
    q(2),
    say('De 1952 à 1961, plus de **2 millions** d’Allemands de l’Est fuient vers l’Ouest. Beaucoup passent par Berlin.', {
      date: '1952-1961', top: 'La fuite vers l’Ouest',
      map: { clear: true, view: [[11.2, 51.6], 4], areas: [[EST, 'rouge', 'RDA']], lines: [[LIMITE, 'nuit']], names: [[[8.4, 51.3], 'RFA', 'bleu']], routes: [{ via: [[13.8, 51.1], 'berlin', [9.7, 52.6]], tone: 'orange', by: 'gens', n: 3 }, { via: [[12.4, 53.6], 'berlin'], tone: 'orange', by: 'gens', n: 1 }] },
    }),
    say('En 1958, **Khrouchtchev**, le chef soviétique, veut changer le statut de Berlin-Ouest pour arrêter cette fuite.', {
      date: 'Novembre 1958', top: 'La deuxième crise de Berlin',
      scene: { decor: 'salle', props: [['drapeau:URS', 60], ['tribune', 156]], actors: [
        { id: 'k', who: 'homme_politique', x: 156, y: -8, skin: 'tres_clair', pose: 'parle', mood: 'determine', face: 1, say: 'Berlin-Ouest doit devenir une ville sans armée !' },
        { id: 'j', who: 'ecrivain', x: 318, skin: 'clair', pose: 'ecrit', face: -1 },
      ] },
    }),
    q(3),
    say('Dans la nuit du **12 au 13 août 1961**, un **mur** coupe Berlin en deux. Des familles sont séparées.', {
      date: '13 août 1961', top: 'Le mur de Berlin',
      scene: { decor: 'mur', time: 'nuit', actors: [
        { id: 's', who: 'soldat_sovietique', x: 340, from: 420, pose: 'debout', mood: 'determine', face: -1 },
        { id: 'h', who: 'ouvrier', x: 100, skin: 'tres_clair', pose: 'salue', mood: 'triste', face: 1, say: 'Ma sœur est de l’autre côté…' },
        { id: 'f', who: 'villageoise', x: 160, skin: 'tres_clair', pose: 'triste', mood: 'triste', face: 1 },
      ] },
    }),
    q(4),
    say('Un an plus tard, le danger change de place. À **Cuba**, Fidel Castro a pris le pouvoir en 1959 et s’est rapproché de l’URSS.', {
      date: '1962', top: 'Cuba, tout près des États-Unis',
      map: { id: 'antilles', view: 'auto', fill: { bleu: 'USA', rouge: 'CUB' }, names: [[[-82.5, 32.5], 'États-Unis', 'bleu'], [[-77.6, 19.6], 'Cuba', 'rouge']], pins: [['miami', 'Miami', 'bleu'], ['laHavane', 'La Havane', 'rouge']] },
    }),
    say('L’URSS y installe des **missiles** : ils peuvent atteindre les grandes villes américaines.', {
      map: { view: 'auto', pins: [[[-80.3, 22.4], 'missiles', 'rouge', 'missile']], routes: [{ via: [[-56, 33], [-68, 26], 'laHavane'], tone: 'rouge', by: 'navire', cargo: ['missile'] }] },
    }),
    say('Le 22 octobre 1962, le président **Kennedy** met l’île sous **blocus**. Le monde a peur d’une guerre nucléaire.', {
      date: '22 octobre 1962', top: 'La crise des fusées',
      map: { clear: true, view: 'auto', areas: [[[[-86, 21], [-85, 25.2], [-80, 26], [-74, 23.6], [-72, 20], [-76, 17.8], [-82, 18.8]], 'bleu', '']], pins: [['cuba', '', 'rouge', 'missile'], [[-85.6, 24], 'blocus', 'bleu', 'navire'], [[-73.4, 22.6], 'blocus', 'bleu', 'navire'], [[-78.4, 17.9], 'blocus', 'bleu', 'navire']] },
    }),
    say('**U Thant**, le secrétaire général de l’**ONU**, sert de médiateur. Le 28 octobre, Khrouchtchev **retire** ses missiles.', {
      date: '28 octobre 1962', top: 'La paix, de justesse',
      scene: { decor: 'salle', time: 'jour', props: [['drapeau:USA', 40], ['drapeau:ONU', 178, 1, -14], ['drapeau:URS', 318]], actors: [
        { id: 'ken', who: 'homme_politique', x: 116, skin: 'tres_clair', pose: 'debout', face: 1 },
        { id: 'ut', who: 'enseignant', x: 206, skin: 'clair', pose: 'parle', mood: 'content', face: 1, say: 'Parlons, au lieu de tirer.' },
        { id: 'kh', who: 'homme_politique', x: 296, skin: 'tres_clair', pose: 'reflechit', face: -1 },
      ] },
    }),
    q(5),
    tap('Où se trouve **Cuba** ? Touche l’île.', [[-79.5, 22.2], 'Cuba'], [[[-81.6, 28], 'la Floride'], [[-72.3, 18.9], 'Haïti'], [[-99, 19.6], 'le Mexique']], { date: null, top: 'Où est-ce ?', map: { clear: 'tout', view: 'auto' } }),
    say('Trois crises en quatorze ans. À chaque fois, les deux Grands s’arrêtent **juste avant** la guerre.', {
      top: 'Les trois crises',
      years: { marks: [['1948-1949', 'Blocus de Berlin et pont aérien', 'bleu'], ['1949', 'Naissance de la RFA et de la RDA', 'violet'], ['1961', 'Mur de Berlin', 'rouge'], ['1962', 'Crise des fusées à Cuba', 'orange']] },
    }),
  ],
  keep: [
    ['Blocus de Berlin', '1948-1949 : l’Ouest répond par un pont aérien', 'bleu'],
    ['1949', 'RFA le 23 mai, RDA le 7 octobre', 'violet'],
    ['Mur de Berlin', '13 août 1961, pour stopper la fuite vers l’Ouest', 'rouge'],
    ['Cuba 1962', 'des missiles soviétiques, puis leur retrait', 'orange'],
    ['Piège', 'le mur vient de la crise de Berlin, pas de Cuba', 'gris'],
  ],
});
