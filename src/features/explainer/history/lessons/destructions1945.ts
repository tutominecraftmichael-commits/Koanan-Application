import { TODAY, URSS } from '../sets';
import { lesson, q, say, tap } from '../types';

export default lesson({
  title: 'Une Europe détruite et dépassée',
  question: 'Que reste-t-il de l’Europe en 1945 ?',
  beats: [
    say('Printemps **1945**. Un train devrait partir. Mais les rails sont coupés, le pont est tombé, et la ville n’est plus qu’un tas de pierres.', {
      date: '1945', top: 'Un continent en ruines',
      scene: { decor: 'ruines', props: [['locomotive', 120, 0.9]], actors: [{ id: 'a', who: 'ouvrier', x: 226, skin: 'tres_clair', pose: 'triste', mood: 'triste', face: -1, say: 'Plus de rails, plus de pont…' }] },
    }),
    say('L’**URSS** a été ravagée. **1 700 villes** y sont détruites, en partie ou totalement.', {
      top: 'Les villes d’URSS',
      map: { id: 'europe', view: { see: [[14, 61], [46, 44]] }, fill: { rouge: URSS }, note: TODAY, pins: [['leningrad', 'Leningrad', 'rouge', 'feu'], ['stalingrad', 'Stalingrad', 'rouge', 'feu'], ['kiev', 'Kiev', 'rouge', 'feu'], ['minsk', 'Minsk', 'rouge', 'feu']] },
    }),
    say('Et ce n’est pas fini : **70 000 villages** et **6 millions de maisons** détruits. Des familles vivent dans des trous creusés dans la terre.', {
      boxes: { rows: [[['1 700 villes', 'détruites en URSS', 'rouge']], [['70 000 villages', undefined, 'orange'], ['6 millions', 'de maisons', 'gris']]] },
    }),
    q(1),
    say('En **France**, **300 000 maisons** sont **complètement** détruites. Un million d’autres sont abîmées.', {
      top: 'Les maisons en France',
      chart: { kind: 'barres', title: 'Maisons touchées en France', data: [['Complètement détruites', 300000, 'rouge'], ['En partie détruites', 1000000, 'orange']] },
    }),
    q(2),
    say('Une maison, ça se reconstruit. Mais comment faire quand les **usines**, les **chemins de fer** et les **ponts** sont détruits aussi ?', {
      top: 'Ce qui fait vivre un pays',
      boxes: { rows: [[['Usines', 'on ne fabrique plus', 'gris'], ['Chemins de fer', 'on ne transporte plus', 'orange'], ['Ponts', 'on ne traverse plus', 'bleu']], [['Une économie arrêtée', undefined, 'rouge']]], links: [[0, 3], [1, 3], [2, 3]] },
    }),
    q(3),
    say('Pour la France, retiens : **37 000 kilomètres** de voies ferrées, et **10 000 ponts**. Le plus grand nombre, c’est le **rail**.', {
      top: 'Les transports en France',
      chart: { kind: 'barres', title: 'Endommagés en France', data: [['Voies ferrées (km)', 37000, 'orange'], ['Ponts', 10000, 'bleu']] },
    }),
    q(4),
    say('La guerre a coûté à l’Europe plus de **mille milliards** de dollars. Les caisses sont vides.', {
      top: 'Des caisses vides',
      scene: { decor: 'bureau', props: [['table', 200], ['drapeau:FRA', 330]], actors: [
        { id: 'a', who: 'homme_politique', x: 120, skin: 'tres_clair', pose: 'lit', mood: 'surpris', face: 1, say: 'Il ne reste plus rien !' },
        { id: 'b', who: 'femme_politique', x: 276, skin: 'tres_clair', pose: 'reflechit', mood: 'triste', face: -1 },
      ] },
    }),
    say('En Amérique, c’est le contraire. Aucune ville n’est en ruines. Les usines ont tourné à plein, et tout le monde leur a acheté des armes.', {
      top: 'Pendant ce temps, aux États-Unis',
      scene: { decor: 'usine', props: [['drapeau:USA', 336], ['caisses', 270]], actors: [
        { id: 'a', who: 'ouvrier', x: 104, from: 0, skin: 'tres_clair', pose: 'marche', mood: 'content', face: 1 },
        { id: 'b', who: 'ouvrier', x: 186, skin: 'fonce', pose: 'montre', mood: 'content', face: 1 },
      ] },
    }),
    say('Résultat : à la fin de la guerre, les Américains possèdent les **deux tiers** de l’or du monde.', {
      top: 'Où est l’or ?',
      chart: { kind: 'parts', title: 'Les stocks d’or dans le monde', data: [['États-Unis', 66.7, 'jaune'], ['Tous les autres pays', 33.3, 'gris']] },
    }),
    q(5),
    tap('Touche le pays qui possède les **deux tiers** de l’or du monde.', [[-98, 40], 'les États-Unis'], [[[2.6, 47], 'la France'], [[90, 60], 'l’URSS'], [[138, 37], 'le Japon']], { date: null, top: 'Qui est devenu riche ?', map: { id: 'monde', view: [[10, 26], 1], clear: 'tout' } }),
    say('L’Europe n’est plus le centre du monde. Deux géants la remplacent : les **États-Unis** et l’**URSS**. C’est le **déclin de l’Europe**.', {
      date: '1945', top: 'Le déclin de l’Europe',
      map: { clear: 'tout', view: [[10, 30], 1], fill: { bleu: 'USA', rouge: URSS, gris: 'FRA GBR DEU ITA BEL NLD' }, names: [[[-98, 40], 'États-Unis', 'bleu'], [[90, 60], 'URSS', 'rouge'], [[4, 47], 'Europe', 'nuit']] },
    }),
    q(0),
  ],
  keep: [
    ['URSS', '1 700 villes et 70 000 villages détruits', 'rouge'],
    ['France', '300 000 maisons complètement détruites', 'orange'],
    ['Transports', 'France : 37 000 km de voies ferrées, 10 000 ponts', 'bleu'],
    ['L’or', 'les deux tiers du stock mondial sont américains', 'jaune'],
    ['Déclin', 'l’Europe laisse la place aux États-Unis et à l’URSS', 'gris'],
  ],
});
