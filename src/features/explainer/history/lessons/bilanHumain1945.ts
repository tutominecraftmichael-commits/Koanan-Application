import { TODAY, URSS } from '../sets';
import { lesson, q, say } from '../types';

export default lesson({
  title: 'Un traumatisme humain énorme',
  question: 'Combien de vies la Deuxième Guerre mondiale a-t-elle prises ?',
  beats: [
    say('**1945**. La guerre se termine. Dans les villes en ruines, les survivants cherchent leur famille.', {
      date: '1945', top: 'Après la guerre',
      scene: { decor: 'ruines', actors: [
        { id: 'a', who: 'villageoise', x: 120, from: -10, skin: 'tres_clair', pose: 'triste', mood: 'triste', face: 1, say: 'As-tu vu mon frère ?' },
        { id: 'b', who: 'ouvrier', x: 262, skin: 'tres_clair', pose: 'triste', mood: 'triste', face: -1 },
      ] },
    }),
    say('On compte entre **50 et 60 millions** de morts. C’est **six fois plus** que pendant la Première Guerre mondiale.', {
      date: '1939-1945', top: 'Six fois plus de morts',
      chart: { kind: 'barres', title: 'Morts, en millions', max: 60, decimals: 1, data: [['1914-1918', 8.5, 'gris'], ['1939-1945', 55, 'rouge']], note: '1939-1945 : entre 50 et 60 millions' },
    }),
    q(0),
    say('Et ce ne sont pas que des soldats. La **moitié** des victimes sont des **civils** : des parents, des enfants, des personnes âgées.', {
      top: 'Qui sont les victimes ?',
      chart: { kind: 'parts', title: 'Les victimes de la guerre', data: [['Civils', 50, 'orange'], ['Militaires', 50, 'gris']], note: 'La moitié sont des civils' },
    }),
    say('Les **bombes** tombent sur leurs maisons. Et puis il y a les **privations**, le **froid**, et les **médicaments** qui manquent.', {
      top: 'Comment meurent les civils',
      scene: { decor: 'ruines', time: 'nuit', props: [['avion', 44, 0.62, -146], ['avion', 124, 0.5, -130], ['avion', 350, 0.66, -140], ['feu', 330, 1, -6]], actors: [
        { id: 'a', who: 'villageoise', x: 172, skin: 'tres_clair', pose: 'debout', mood: 'surpris', face: -1 },
        { id: 'b', who: 'enfant', x: 212, skin: 'tres_clair', child: true, pose: 'debout', mood: 'triste', face: -1, say: 'J’ai froid…' },
        { id: 'c', who: 'enfant', x: 132, skin: 'tres_clair', child: true, pose: 'triste', mood: 'triste', face: 1 },
      ] },
    }),
    q(1),
    say('Le pays le plus touché est l’**URSS** : à elle seule, près de **vingt millions** de morts.', {
      top: 'Le pays le plus touché',
      map: { id: 'monde', view: { see: [[6, 74], [150, 30]] }, fill: { rouge: URSS }, note: TODAY, names: [[[86, 60], 'URSS', 'rouge']] },
    }),
    q(2),
    say('Il y a pire que les combats. Dans des lieux d’extermination comme **Auschwitz**, les nazis assassinent **six millions de Juifs**.', {
      date: '1941-1945', top: 'Le génocide des Juifs',
      scene: { decor: 'camp' },
    }),
    say('Ils tuent aussi des **Tziganes** et des **Slaves**, qu’ils osent traiter de sous-hommes. Vouloir faire disparaître un peuple entier, c’est un **génocide**.'),
    q(4),
    say('Au Japon, le **6 août 1945**, un seul avion lâche une seule bombe : la **bombe atomique**. La ville d’**Hiroshima** disparaît.', {
      date: '6 août 1945', top: 'Hiroshima',
      map: { id: 'coree', view: [[131.6, 34.2], 1.5], clear: 'tout', fill: { rose: 'JPN' }, pins: [['hiroshima', 'Hiroshima', 'rouge']], boom: ['hiroshima'], routes: [{ via: [[136.6, 30.4], 'hiroshima'], tone: 'nuit', by: 'avion', n: 1 }] },
    }),
    say('Il y a **60 000 morts**. Trois jours après, le **9 août**, une autre bombe frappe **Nagasaki** : 40 000 morts.', {
      date: '9 août 1945', top: 'Nagasaki',
      map: { pins: [['nagasaki', 'Nagasaki', 'rouge']], boom: ['nagasaki'], routes: [{ via: [[133.6, 29.6], 'nagasaki'], tone: 'nuit', by: 'avion', n: 1 }] },
    }),
    q(5),
    say('Et il y a les vivants. **Trente millions** de personnes ont dû quitter leur maison : ce sont les **déplacés** et les **réfugiés**.', {
      date: '1945', top: 'Sur les routes',
      scene: { decor: 'champ', time: 'soir', actors: [
        { id: 'a', who: 'paysan', x: 300, from: 130, skin: 'tres_clair', pose: 'marche', mood: 'triste', face: 1 },
        { id: 'b', who: 'villageoise', x: 244, from: 74, skin: 'tres_clair', pose: 'marche', mood: 'triste', face: 1 },
        { id: 'c', who: 'enfant', x: 204, from: 34, skin: 'tres_clair', child: true, pose: 'marche', mood: 'triste', face: 1 },
        { id: 'd', who: 'ouvrier', x: 146, from: -24, skin: 'clair', pose: 'marche', mood: 'triste', face: 1 },
        { id: 'e', who: 'femme_politique', x: 92, from: -80, skin: 'tres_clair', pose: 'marche', mood: 'triste', face: 1 },
      ] },
    }),
    q(3),
    say('Ne mélange pas ces chiffres : les **morts** d’un côté, les **déplacés** de l’autre. Un déplacé est vivant, mais il a tout perdu.', {
      date: null, top: 'Des chiffres à ne pas mélanger',
      boxes: { rows: [[['50 à 60 millions', 'de morts en tout', 'rouge']], [['20 millions', 'en URSS', 'orange'], ['6 millions', 'de Juifs assassinés', 'nuit']], [['30 millions', 'de déplacés, vivants', 'bleu']]] },
    }),
  ],
  keep: [
    ['50 à 60 millions', 'de morts, six fois plus qu’en 1914-1918', 'rouge'],
    ['La moitié', 'des victimes sont des civils', 'orange'],
    ['Génocide', '6 millions de Juifs, et aussi des Tziganes et des Slaves', 'gris'],
    ['6 et 9 août 1945', 'Hiroshima, puis Nagasaki', 'violet'],
    ['30 millions', 'de déplacés de guerre', 'bleu'],
  ],
});
