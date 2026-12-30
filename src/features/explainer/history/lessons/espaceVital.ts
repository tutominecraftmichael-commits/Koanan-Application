import { TODAY } from '../sets';
import { lesson, q, say, tap, type Spot } from '../types';

/** Bordure de la Bohême, où vivaient les Sudètes. */
const SUDETES: Spot[] = [[12.2, 50.3], [13.4, 50.7], [14.7, 50.95], [16.2, 50.6], [17.4, 50.3], [17.2, 49.95], [16, 50.2], [14.8, 50.6], [13.4, 50.35], [12.9, 49.8], [13.6, 49], [14.6, 48.75], [14.2, 48.6], [13.2, 48.95], [12.4, 49.6]];

export default lesson({
  title: 'L’espace vital et les annexions',
  question: 'Comment Hitler avale-t-il ses voisins, sans tirer un coup de feu ?',
  beats: [
    say('En 1938, **Hitler** dirige l’Allemagne. Il répète un mensonge raciste : les Allemands seraient une race supérieure, la « race aryenne ».', {
      date: '1938', top: 'L’Allemagne nazie',
      scene: { decor: 'assemblee', props: [['tribune', 200]], actors: [
        { id: 'h', who: 'homme_politique', x: 200, y: -8, skin: 'tres_clair', pose: 'montre', mood: 'determine', face: 1, say: 'Il nous faut plus de terres !' },
        { id: 's', who: 'soldat_allemand', x: 92, pose: 'debout', mood: 'determine', face: 1 },
        { id: 't', who: 'soldat_allemand', x: 312, pose: 'debout', mood: 'determine', face: -1 },
      ] },
    }),
    say('Il veut un **espace vital** : réunir dans un seul État **tous ceux qui parlent allemand**, même s’ils vivent ailleurs.', {
      top: 'L’espace vital',
      map: { id: 'europe', view: 'auto', note: TODAY, fill: { gris: 'DEU' }, pins: [['berlin', 'Berlin', 'nuit']], names: [[[14.2, 47.4], 'Autriche', 'orange'], [[15.4, 49.7], 'Tchécoslovaquie', 'orange'], [[19.4, 52.2], 'Pologne', 'orange']], routes: [{ via: ['munich', [14, 47.7]], tone: 'gris', by: 'soldats', n: 1, dash: true }, { via: ['berlin', [15.2, 50]], tone: 'gris', by: 'soldats', n: 1, dash: true }, { via: ['berlin', [18.6, 52.6]], tone: 'gris', by: 'soldats', n: 1, dash: true }] },
    }),
    q(0),
    say('Première étape, le **12 mars 1938** : l’armée allemande entre en **Autriche**. Personne ne tire. Le pays disparaît de la carte.', {
      date: '12 mars 1938', top: 'L’Anschluss',
      map: { view: 'auto', clear: true, fill: { rouge: 'AUT' }, pins: [['munich', 'Munich', 'nuit'], ['vienne', 'Vienne', 'rouge']], routes: [{ via: ['munich', [13.6, 48], 'vienne'], tone: 'gris', by: 'char' }] },
    }),
    say('Cette annexion s’appelle l’**Anschluss** : le rattachement de l’Autriche à l’Allemagne.', {
      scene: { decor: 'ville', props: [['char', 86]], actors: [
        { id: 's', who: 'soldat_allemand', x: 170, from: -20, n: 2, gap: 38, pose: 'debout', mood: 'determine', face: 1 },
        { id: 'a', who: 'femme_politique', x: 282, skin: 'tres_clair', pose: 'triste', mood: 'triste', face: -1 },
        { id: 'b', who: 'ouvrier', x: 330, skin: 'tres_clair', pose: 'triste', mood: 'surpris', face: -1 },
      ] },
    }),
    q(1),
    say('Deuxième étape, **octobre 1938** : la **Tchécoslovaquie**. Dans ses montagnes vivent les **Sudètes**, une population d’origine allemande.', {
      date: 'Octobre 1938', top: 'L’affaire des Sudètes',
      map: { id: 'europe', view: [[14.6, 49.8], 4.2], clear: true, fill: { gris: 'DEU AUT', orange: 'CZE SVK' }, areas: [[SUDETES, 'rouge']], names: [[[16.4, 49.35], 'Tchécoslovaquie', 'orange'], [[13.6, 50.75], 'Sudètes', 'rouge']], pins: [['prague', 'Prague', 'orange']] },
    }),
    say('Hitler prétend que les Tchèques les **oppriment**. Il dit venir les libérer… et il **envahit** la région.', {
      map: { routes: [{ via: ['berlin', [13.6, 50.9]], tone: 'gris', by: 'char', n: 1 }, { via: ['nuremberg', [12.7, 49.7]], tone: 'gris', by: 'char', n: 1 }, { via: ['vienne', [14.8, 48.8]], tone: 'gris', by: 'char', n: 1 }] },
    }),
    q(2),
    say('Hitler a des amis. L’**Italie** de Mussolini et le **Japon** signent des pactes avec lui : ce sont les puissances de l’**Axe**.', {
      date: '1936-1940', top: 'Les puissances de l’Axe',
      map: { id: 'monde', view: [[72, 40], 1.9], clear: 'tout', fill: { gris: 'DEU AUT', vert: 'ITA', rouge: 'JPN' }, pins: [['berlin', 'Berlin', 'nuit'], ['rome', 'Rome', 'vert'], ['tokyo', 'Tokyo', 'rouge']], lines: [[['berlin', 'rome'], 'nuit'], [['berlin', 'tokyo'], 'nuit']] },
    }),
    say('Les trois pays ont un point commun : un régime **autoritaire**. Un seul chef commande, et personne n’a le droit de le critiquer.', {
      boxes: { rows: [[['Allemagne', 'Hitler', 'gris'], ['Italie', 'Mussolini', 'vert'], ['Japon', 'l’armée et l’empereur', 'rouge']], [['Un régime autoritaire', 'pas de liberté, pas d’opposition', 'violet']]], links: [[0, 3], [1, 3], [2, 3]] },
    }),
    q(3),
    say('Ne mélange pas les mots : le **fascisme**, c’est Mussolini en Italie. Le **nazisme**, c’est Hitler en Allemagne.', {
      date: null, top: 'Fascisme et nazisme',
      versus: { a: { title: 'Fascisme', tone: 'vert', rows: ['Mussolini', 'en Italie'] }, b: { title: 'Nazisme', tone: 'gris', rows: ['Hitler', 'en Allemagne'] } },
    }),
    q(4),
    say('Remets les annexions dans l’ordre : l’**Autriche** en mars, les **Sudètes** en octobre. La même année.', {
      top: '1938, l’année des annexions',
      years: { marks: [['12 mars 1938', 'L’Autriche : l’Anschluss', 'rouge'], ['Oct. 1938', 'Les Sudètes, en Tchécoslovaquie', 'orange']] },
    }),
    q(5),
    tap('Touche le pays rattaché à l’Allemagne par l’**Anschluss**.', [[14.4, 47.5], 'l’Autriche'], [[[12.4, 42.8], 'l’Italie'], [[2.6, 47], 'la France'], [[19.4, 52.2], 'la Pologne']], { top: 'L’Anschluss', map: { id: 'europe', view: 'auto', clear: 'tout', note: TODAY, fill: { gris: 'DEU' } } }),
  ],
  keep: [
    ['Espace vital', 'réunir tous les peuples qui parlent allemand', 'violet'],
    ['Anschluss', '12 mars 1938 : l’Autriche annexée', 'rouge'],
    ['Sudètes', 'octobre 1938, en Tchécoslovaquie', 'orange'],
    ['Axe', 'Allemagne, Italie, Japon', 'gris'],
    ['Fascisme', 'Mussolini en Italie, et non Hitler', 'vert'],
  ],
});
