import { SATELLITES, URSS } from '../sets';
import { lesson, q, say } from '../types';

export default lesson({
  title: 'La coexistence pacifique et la détente',
  question: 'Pourquoi les deux Grands ont-ils fini par se parler ?',
  beats: [
    say('Staline meurt en 1953. En **février 1956**, devant le parti communiste, **Khrouchtchev** surprend tout le monde.', {
      date: 'Février 1956', top: 'Le XXe congrès, à Moscou',
      scene: { decor: 'assemblee', props: [['drapeau:URS', 74], ['tribune', 200]], actors: [{ id: 'k', who: 'homme_politique', x: 200, y: -8, skin: 'tres_clair', pose: 'parle', mood: 'content', face: 1, say: 'Vivons côte à côte, sans guerre.' }] },
    }),
    say('C’est la **coexistence pacifique** : chaque camp accepte que l’autre **existe**.', {
      top: 'Chacun chez soi',
      map: { id: 'monde', view: [[10, 30], 1], fill: { bleu: 'USA CAN GBR FRA ITA ESP PRT DEU BEL NLD LUX DNK NOR GRC TUR', rouge: `${URSS} ${SATELLITES} CHN` }, legend: [['bleu', 'bloc de l’Ouest'], ['rouge', 'bloc de l’Est']] },
    }),
    q(0),
    say('Pourquoi ce changement ? Parce que chacun a assez de **bombes** pour détruire l’autre… et mourir avec lui.', {
      top: 'L’équilibre de la terreur',
      map: { clear: true, legend: [], pins: [[[-100, 40], 'États-Unis', 'bleu', 'missile'], [[60, 57], 'URSS', 'rouge', 'missile']], routes: [{ via: [[-95, 47], [0, 74], [50, 62]], tone: 'bleu', by: 'missile', n: 1, dash: true }, { via: [[62, 48], [0, 16], [-90, 32]], tone: 'rouge', by: 'missile', n: 1, dash: true }] },
    }),
    say('Alors **personne n’ose tirer**. À Cuba, en 1962, les deux Grands ont compris qu’ils avaient frôlé le pire.', {
      scene: { decor: 'bureau', time: 'nuit', props: [['table', 200], ['drapeau:USA', 34], ['drapeau:URS', 326]], actors: [
        { id: 'a', who: 'homme_politique', x: 118, skin: 'tres_clair', pose: 'reflechit', mood: 'triste', face: 1 },
        { id: 'b', who: 'homme_politique', x: 286, skin: 'tres_clair', pose: 'reflechit', mood: 'triste', face: -1 },
      ] },
    }),
    q(1),
    say('Pendant ce temps, chaque bloc se **fissure**. À l’Ouest, la France de **De Gaulle** quitte le commandement de l’OTAN et reconnaît la Chine.', {
      top: 'Des fissures à l’Ouest et à l’Est',
      map: { id: 'europe', view: 'auto', clear: 'tout', fill: { orange: 'FRA', bleu: 'GBR ITA ESP DEU BEL NLD', rouge: `${SATELLITES} ${URSS}` }, pins: [['paris', 'De Gaulle', 'orange'], ['prague', 'Prague', 'rouge'], ['moscou', 'Moscou', 'rouge']] },
    }),
    say('À l’Est, en **1968**, la Tchécoslovaquie rêve d’un socialisme plus libre. En août, les **chars** du Pacte de Varsovie entrent dans **Prague**.', {
      date: 'Août 1968', top: 'La fin du Printemps de Prague',
      scene: { decor: 'rue', props: [], actors: [
        { id: 'f', who: 'eleve_fille', x: 92, skin: 'tres_clair', pose: 'triste', mood: 'triste', face: 1 },
        { id: 'g', who: 'eleve_garcon', x: 140, skin: 'tres_clair', pose: 'salue', mood: 'determine', face: 1, say: 'Laissez-nous vivre libres !' },
        { id: 's', who: 'soldat_sovietique', x: 334, from: 440, mood: 'determine', face: -1, y: 8 },
      ] },
    }),
    say('**Alexandre Dubček**, qui dirigeait ces réformes, est écarté. L’URSS garde la main sur ses alliés.', {
      map: { clear: true, view: 'auto', pins: [['prague', 'Prague', 'rouge']], boom: ['prague'], routes: [{ via: ['varsovie', 'prague'], tone: 'rouge', by: 'char', n: 1 }, { via: ['kiev', 'prague'], tone: 'rouge', by: 'char', n: 1 }, { via: ['budapest', 'prague'], tone: 'rouge', by: 'char', n: 1 }] },
    }),
    q(2),
    say('Il y a une autre raison de se calmer : l’argent. Au début des années 1980, les armes coûtent **un million de dollars par seconde**.', {
      date: 'Années 1980', top: 'Une course ruineuse',
      boxes: { rows: [[['1 million de dollars', 'dépensé chaque seconde pour les armes', 'rouge']], [['Ruineux', 'pour les deux Grands', 'orange'], ['Dangereux', 'pour toute la planète', 'violet']]] },
    }),
    q(3),
    say('Alors ils **signent**. 1963 : on arrête les essais nucléaires dans l’air et sous la mer. 1972 : moins de missiles. 1987 : on en détruit.', {
      date: '1963-1987', top: 'Les accords de désarmement',
      years: { marks: [['1963', 'Traité de Moscou : essais interdits dans l’air et la mer', 'bleu'], ['1968', 'Traité de non-prolifération', 'violet'], ['1972', 'SALT 1 : missiles limités', 'orange'], ['1987', 'Reagan et Gorbatchev détruisent des missiles', 'vert']] },
    }),
    q(4),
    say('Un **téléphone rouge** relie maintenant Washington et Moscou : on s’appelle avant de se menacer.', {
      date: null, top: 'Se parler',
      map: { id: 'monde', view: [[0, 40], 1.25], clear: 'tout', fill: { bleu: 'USA', rouge: URSS }, pins: [['washington', 'Washington', 'bleu', 'telephone'], ['moscou', 'Moscou', 'rouge', 'telephone']], routes: [{ via: ['washington', 'moscou'], tone: 'violet', by: 'colombe', dash: true }] },
    }),
    say('En **février 1972**, le président **Nixon** prend l’avion pour **Pékin**. Il joue la Chine contre l’URSS : la diplomatie triangulaire.', {
      date: 'Février 1972', top: 'Nixon en Chine',
      map: { id: 'monde', view: [[10, 30], 1], clear: 'tout', fill: { bleu: 'USA', rouge: 'CHN', violet: URSS }, pins: [['washington', 'Washington', 'bleu'], ['pekin', 'Pékin', 'rouge']], routes: [{ via: ['washington', 'pekin'], tone: 'bleu', by: 'avion', bend: 0.18 }] },
    }),
    q(5),
  ],
  keep: [
    ['Coexistence', 'chaque camp accepte l’autre, février 1956', 'bleu'],
    ['Terreur', 'chacun peut détruire l’autre : personne n’attaque', 'rouge'],
    ['Prague 1968', 'les chars écrasent le socialisme de Dubček', 'orange'],
    ['Accords', 'Moscou 1963, SALT 1 en 1972, Washington 1987', 'vert'],
    ['Pékin 1972', 'Nixon rend visite à la Chine', 'violet'],
  ],
});
