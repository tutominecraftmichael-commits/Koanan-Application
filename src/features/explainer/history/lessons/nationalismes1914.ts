import { AUTRICHE_HONGRIE, TODAY } from '../sets';
import { lesson, q, say, tap, type Spot } from '../types';

/** La Pologne partagée, de 1815 à 1918. */
const POLOGNE_ALLEMANDE: Spot[] = [[17.6, 54.8], [19.2, 54.3], [19.4, 53.4], [18.6, 52.9], [18.2, 52.2], [18, 51.4], [16.3, 51.6], [15.8, 52.5], [16.6, 53.3], [17.2, 54.1]];
const POLOGNE_RUSSE: Spot[] = [[19, 53], [20.6, 53.1], [22.6, 54.2], [23.9, 53.9], [23.2, 52.4], [23.7, 51.2], [23.2, 50.7], [21.6, 50.7], [20.2, 50.3], [19.1, 50.5], [18.4, 51.3], [18.6, 52.3]];
const GALICIE: Spot[] = [[19, 49.9], [20.2, 50], [21.6, 50.4], [23.3, 50.4], [24.8, 50.4], [26, 49.6], [25.4, 48.4], [24.2, 48.3], [22.6, 49.1], [20.3, 49.3], [19.3, 49.5]];

export default lesson({
  title: 'Les agitations nationalistes',
  question: 'Pourquoi des peuples se soulèvent-ils au cœur de l’Europe ?',
  beats: [
    say('En **1867**, l’Autriche et la Hongrie **fusionnent**. Un immense empire naît au centre de l’Europe : l’**Autriche-Hongrie**.', {
      date: '1867', top: 'Un immense empire',
      map: { id: 'europe', view: [[17.4, 47.2], 2.7], note: TODAY, fill: { rouge: AUTRICHE_HONGRIE }, pins: [['vienne', 'Vienne', 'rouge', 'etoile'], ['budapest', 'Budapest', 'rouge']] },
    }),
    say('Mais regarde qui vit dedans : des **Autrichiens**, des **Hongrois**, des **Tchèques**, des **Polonais**, des **Croates**, des **Serbes**…', {
      top: 'Un empire, beaucoup de peuples',
      map: { clear: true, names: [[[14, 47.4], 'Autrichiens', 'rouge'], [[20, 47], 'Hongrois', 'vert'], [[15.2, 49.8], 'Tchèques', 'violet'], [[21.6, 49.9], 'Polonais', 'bleu'], [[15.6, 45.4], 'Croates', 'turquoise'], [[18.6, 44.2], 'Serbes', 'orange']] },
    }),
    q(1),
    say('Chaque peuple a sa langue, ses fêtes, son histoire. Mais tous doivent obéir au même empereur, qui n’est pas des leurs.', {
      date: null, top: 'Obéir à un pouvoir étranger',
      scene: { decor: 'rue', props: [['drapeau:AUH', 326]], actors: [
        { id: 's', who: 'soldat_allemand', x: 274, pose: 'montre', mood: 'determine', face: -1, say: 'Ici, c’est l’empereur qui commande !' },
        { id: 'a', who: 'paysan', x: 90, skin: 'tres_clair', pose: 'debout', mood: 'triste', face: 1 },
        { id: 'b', who: 'villageoise', x: 146, skin: 'tres_clair', pose: 'triste', mood: 'triste', face: 1 },
      ] },
    }),
    say('Être commandé par un pouvoir étranger, c’est vivre sous **tutelle**. Vouloir en sortir et avoir son propre pays, c’est le **nationalisme**.', {
      top: 'Le sentiment nationaliste',
      scene: { decor: 'champ', time: 'soir', props: [['feu', 200, 0.9]], actors: [
        { id: 'a', who: 'paysan', x: 108, skin: 'tres_clair', pose: 'montre', mood: 'determine', face: 1, say: 'Nous voulons notre propre pays !' },
        { id: 'b', who: 'villageoise', x: 278, skin: 'tres_clair', pose: 'joie', mood: 'determine', face: -1 },
        { id: 'c', who: 'eleve_garcon', x: 330, skin: 'tres_clair', pose: 'debout', mood: 'determine', face: -1 },
      ] },
    }),
    say('Les **Polonais** n’ont même plus de pays. Leurs terres sont partagées entre trois maîtres : l’**Allemagne**, la **Russie** et l’**Autriche-Hongrie**.', {
      top: 'La Pologne partagée',
      map: { id: 'europe', view: { see: [[14, 55.6], [27, 47.8]] }, clear: 'tout', note: 'Zones simplifiées', areas: [[POLOGNE_ALLEMANDE, 'gris'], [POLOGNE_RUSSE, 'vert'], [GALICIE, 'rouge']], names: [[[17.2, 53], 'Allemagne', 'nuit'], [[21.6, 52], 'Russie', 'vert'], [[22.6, 49.7], 'Autriche-Hongrie', 'rouge']], pins: [['varsovie', 'Varsovie', 'nuit']] },
    }),
    q(5),
    say('Plus au sud, les **Serbes** ont un grand projet : réunir dans un seul État tous les peuples **slaves** des **Balkans**.', {
      top: 'Le projet serbe',
      map: { clear: 'tout', view: [[18, 44.4], 3.4], note: TODAY, fill: { orange: 'SRB' }, names: [[[21, 44], 'Serbes', 'orange'], [[16, 45.3], 'Croates', 'bleu'], [[17.8, 44.1], 'Bosniaques', 'vert'], [[14.8, 46.2], 'Slovènes', 'violet']] },
    }),
    say('Croates, Bosniaques, Serbes et Slovènes ensemble… Mais presque tous vivent sous l’Autriche-Hongrie. Elle ne les laissera pas partir.', {
      map: { fill: { rouge: AUTRICHE_HONGRIE }, legend: [['rouge', 'Autriche-Hongrie']] },
    }),
    q(2),
    say('Comment se faire entendre quand personne n’écoute ? Partout en Europe éclatent des **soulèvements** populaires et des **troubles**.', {
      top: 'La colère monte',
      scene: { decor: 'rue', actors: [
        { id: 'f', who: 'ouvrier', x: 96, from: -40, n: 3, gap: 36, skin: 'tres_clair', pose: 'joie', mood: 'determine', face: 1 },
        { id: 'c', who: 'femme_politique', x: 178, from: 40, skin: 'tres_clair', pose: 'montre', mood: 'determine', face: 1, say: 'Liberté !' },
        { id: 's', who: 'soldat_allemand', x: 314, n: 2, gap: 42, pose: 'debout', mood: 'determine', face: -1 },
      ] },
    }),
    say('Et parfois, c’est l’**attentat** : on tue un chef pour frapper tout un empire.', {
      top: 'Trois façons de se révolter',
      boxes: { rows: [[['Soulèvements', 'le peuple dans la rue', 'orange'], ['Troubles', 'grèves, bagarres', 'jaune'], ['Attentats', 'contre des chefs', 'rouge']]] },
    }),
    q(3),
    q(0),
    say('Où classer ces agitations ? Pas avec les rivalités économiques, qui sont **lointaines**. Elles mettent le feu tout de suite : ce sont des causes **immédiates**.', {
      top: 'Bien classer les causes',
      versus: { a: { title: 'Lointaines', tone: 'bleu', rows: ['rivalités de territoires', 'rivalités économiques', 'alliances, armements'] }, b: { title: 'Immédiates', tone: 'rouge', rows: ['agitations nationalistes', 'attentat de Sarajevo'] } },
    }),
    q(4),
    tap('Touche la région où les Serbes veulent créer leur grand État slave.', [[19.2, 44], 'les Balkans'], [[[20.4, 52.2], 'la Pologne'], [[11.4, 43.6], 'l’Italie'], [[2.6, 47], 'la France']], { top: 'Le projet serbe', map: { clear: 'tout', view: 'auto', legend: [] } }),
    say('En juin 1914, c’est un nationaliste **serbe** qui va tirer, à **Sarajevo**, sur l’héritier de l’empire.', {
      date: 'Juin 1914', top: 'L’étincelle',
      map: { clear: 'tout', view: [[18, 45.4], 3], fill: { rouge: AUTRICHE_HONGRIE, orange: 'SRB' }, pins: [['sarajevo', 'Sarajevo', 'nuit'], ['vienne', 'Vienne', 'rouge']], boom: ['sarajevo'] },
    }),
  ],
  keep: [
    ['Nationalisme', 'vouloir sortir d’une tutelle étrangère et avoir son État', 'violet'],
    ['1867', 'fusion de l’Autriche-Hongrie : beaucoup de peuples ensemble', 'rouge'],
    ['Serbes', 'réunir tous les Slaves des Balkans', 'orange'],
    ['Polonais', 'sous trois tutelles : allemande, russe, austro-hongroise', 'bleu'],
    ['À classer', 'parmi les causes immédiates de la guerre', 'vert'],
  ],
});
