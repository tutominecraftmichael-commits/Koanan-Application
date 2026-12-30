import { TODAY, URSS } from '../sets';
import { lesson, q, say, tap } from '../types';

export default lesson({
  title: 'L’Axe contre les Alliés',
  question: 'Pendant la guerre, qui était avec qui ?',
  beats: [
    say('Hitler cherche des partenaires. Le premier est tout trouvé : **Benito Mussolini**, le dictateur de l’Italie fasciste.', {
      date: '1936', top: 'Deux dictateurs se rapprochent',
      scene: { decor: 'salle', props: [['drapeau:ITA', 336]], actors: [
        { id: 's', who: 'soldat_allemand', x: 66, pose: 'debout', mood: 'determine', face: 1, y: -6 },
        { id: 'h', who: 'homme_politique', x: 152, from: 60, skin: 'tres_clair', pose: 'debout', mood: 'content', face: 1 },
        { id: 'm', who: 'homme_politique', x: 262, from: 360, skin: 'clair', pose: 'montre', mood: 'determine', face: -1, say: 'Ensemble, l’Europe sera à nous !' },
      ] },
    }),
    say('En **novembre 1936**, ils proclament leur union : l’**axe Rome-Berlin**. Regarde, une ligne qui coupe l’Europe en deux.', {
      date: 'Novembre 1936', top: 'L’axe Rome-Berlin',
      map: { id: 'europe', view: 'auto', note: TODAY, fill: { gris: 'DEU', vert: 'ITA' }, pins: [['berlin', 'Berlin', 'nuit', 'etoile'], ['rome', 'Rome', 'vert', 'etoile']], lines: [[['berlin', 'rome'], 'rouge', 'l’Axe']] },
    }),
    q(1),
    say('À l’autre bout du monde, le **Japon** signe avec l’Allemagne le pacte **Anti-Komintern**, contre le communisme. L’Italie y adhère en **1937**.', {
      date: '1936-1937', top: 'Le pacte Anti-Komintern',
      map: { id: 'monde', view: [[72, 40], 1.9], clear: 'tout', fill: { gris: 'DEU', vert: 'ITA', rouge: 'JPN' }, pins: [['berlin', 'Berlin', 'nuit'], ['rome', 'Rome', 'vert'], ['tokyo', 'Tokyo', 'rouge']], lines: [[['berlin', 'tokyo'], 'rouge', '1936'], [['rome', 'tokyo'], 'vert', '1937']] },
    }),
    q(5),
    say('Le **22 mai 1939**, Hitler et Mussolini vont plus loin. Ils signent le **pacte d’acier** : un pacte militaire **offensif**. On attaque ensemble.', {
      date: '22 mai 1939', top: 'Le pacte d’acier',
      scene: { decor: 'salle', props: [['table', 200], ['drapeau:ITA', 340]], actors: [
        { id: 's', who: 'soldat_allemand', x: 62, pose: 'debout', mood: 'determine', face: 1, y: -6 },
        { id: 'a', who: 'homme_politique', x: 118, skin: 'tres_clair', pose: 'ecrit', mood: 'determine', face: 1 },
        { id: 'b', who: 'homme_politique', x: 284, skin: 'clair', pose: 'ecrit', mood: 'determine', face: -1 },
      ] },
    }),
    q(0),
    say('Voilà les puissances de l’**Axe** et leurs dirigeants : **Hitler**, **Mussolini**, et l’empereur **Hirohito** pour le Japon.', {
      date: null, top: 'Les puissances de l’Axe',
      boxes: { rows: [[['Allemagne', 'Adolf Hitler', 'gris'], ['Italie', 'Benito Mussolini', 'vert'], ['Japon', 'l’empereur Hirohito', 'rouge']], [['L’Axe', 'Rome, Berlin, Tokyo', 'nuit']]], links: [[0, 3], [1, 3], [2, 3]] },
    }),
    q(2),
    say('En face, les **Alliés**. En 1940, Londres est bombardée chaque nuit. Le Premier ministre **Winston Churchill** refuse de se rendre.', {
      date: '1940', top: 'Londres sous les bombes',
      scene: { decor: 'ruines', time: 'nuit', props: [['avion', 44, 0.62, -146], ['avion', 356, 0.66, -152], ['drapeau:GBR', 326], ['feu', 60, 0.9, -8]], actors: [
        { id: 'c', who: 'homme_politique', x: 214, from: 330, skin: 'tres_clair', pose: 'montre', mood: 'determine', face: -1, say: 'Nous ne nous rendrons jamais !' },
        { id: 'a', who: 'villageoise', x: 128, skin: 'tres_clair', pose: 'debout', mood: 'surpris', face: 1 },
      ] },
    }),
    say('Depuis Londres aussi, un général français parle à la radio : **de Gaulle**. Il appelle à continuer le combat. C’est la **France libre**.', {
      date: 'Juin 1940', top: 'L’appel du général de Gaulle',
      scene: { decor: 'bureau', props: [['micros', 236], ['drapeau:FRA', 316]], actors: [{ id: 'g', who: 'soldat_francais', x: 178, hold: 'micro', pose: 'parle', mood: 'determine', face: 1, say: 'La France n’a pas perdu la guerre !' }] },
    }),
    say('En **1941**, deux géants rejoignent les Alliés. Hitler attaque l’**URSS** de Staline. Le Japon attaque les **États-Unis** de Franklin Roosevelt.', {
      date: '1941', top: 'Deux géants entrent en guerre',
      map: { id: 'monde', view: [[-9, 30], 1], clear: 'tout', fill: { gris: 'DEU', rouge: 'JPN', bleu: `USA ${URSS}` }, names: [[[-98, 40], 'États-Unis', 'bleu'], [[84, 60], 'URSS', 'bleu']], routes: [{ via: ['berlin', 'moscou'], tone: 'gris', by: 'char', n: 1 }], boom: ['moscou', 'pearlHarbor'], pins: [['pearlHarbor', 'Pearl Harbor', 'nuit'], ['tokyo', 'Tokyo', 'rouge']] },
    }),
    q(3),
    say('Le piège, c’est **Staline**. En août 1939, il signe un pacte avec Hitler. Mais en juin 1941, Hitler le trahit : Staline passe du côté des **Alliés**.', {
      date: null, top: 'Le piège de Staline',
      years: { marks: [['Août 1939', 'Pacte de non-agression avec Hitler', 'gris'], ['Juin 1941', 'Hitler envahit l’URSS', 'rouge'], ['Ensuite', 'L’URSS combat avec les Alliés', 'bleu']] },
    }),
    q(4),
    tap('Touche la capitale d’un pays de l’**Axe**.', ['tokyo', 'Tokyo'], [['moscou', 'Moscou'], ['londres', 'Londres'], ['washington', 'Washington']], { top: 'Axe ou Alliés ?', map: { id: 'monde', view: [[16, 34], 1], clear: 'tout' } }),
    say('Les deux équipes sont complètes. D’un côté, l’**Axe** : trois pays. De l’autre, les **Alliés**, de plus en plus nombreux.', {
      top: 'L’Axe contre les Alliés',
      versus: { a: { title: 'L’Axe', tone: 'rouge', rows: ['Allemagne : Hitler', 'Italie : Mussolini', 'Japon : Hirohito'] }, b: { title: 'Les Alliés', tone: 'bleu', rows: ['Royaume-Uni : Churchill', 'France libre : de Gaulle', 'URSS : Staline', 'États-Unis : Roosevelt'] } },
    }),
  ],
  keep: [
    ['Novembre 1936', 'axe Rome-Berlin', 'vert'],
    ['Anti-Komintern', 'Japon et Allemagne ; l’Italie en 1937', 'violet'],
    ['22 mai 1939', 'pacte d’acier : Allemagne et Italie', 'gris'],
    ['L’Axe', 'Hitler, Mussolini, Hirohito', 'rouge'],
    ['Les Alliés', 'Churchill, de Gaulle, Staline, Roosevelt', 'bleu'],
  ],
});
