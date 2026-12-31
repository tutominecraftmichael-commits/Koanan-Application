import { URSS } from '../sets';
import { lesson, q, say, tap, type Spot } from '../types';

/** Berlin : ses quatre secteurs (tracés simplifiés). */
const FRANCAIS: Spot[] = [[13.19, 52.6], [13.28, 52.66], [13.4, 52.64], [13.4, 52.55], [13.33, 52.54], [13.21, 52.56]];
const BRITANNIQUE: Spot[] = [[13.12, 52.52], [13.13, 52.59], [13.21, 52.56], [13.33, 52.54], [13.37, 52.52], [13.33, 52.49], [13.2, 52.47], [13.12, 52.46]];
const AMERICAIN: Spot[] = [[13.12, 52.46], [13.2, 52.47], [13.33, 52.49], [13.37, 52.51], [13.45, 52.49], [13.5, 52.42], [13.42, 52.38], [13.3, 52.4], [13.14, 52.4]];
const SOVIETIQUE: Spot[] = [[13.4, 52.64], [13.5, 52.66], [13.64, 52.54], [13.75, 52.44], [13.66, 52.35], [13.52, 52.41], [13.45, 52.49], [13.37, 52.52], [13.4, 52.55]];

export default lesson({
  title: 'Un nouvel ordre politique mondial',
  question: 'Après 1945, qui commande dans le monde ?',
  beats: [
    say('**1945**. Hitler et Mussolini sont morts. Partout, les régimes **fascistes** s’effondrent.', {
      date: '1945', top: 'La fin des dictateurs',
      scene: { decor: 'ruines', props: [['char', 306, 0.9, -8]], actors: [
        { id: 'a', who: 'soldat_americain', x: 226, from: 380, n: 2, gap: 40, pose: 'debout', mood: 'determine', face: -1 },
        { id: 'b', who: 'soldat_allemand', x: 104, pose: 'triste', mood: 'triste', face: 1 },
      ] },
    }),
    q(5),
    say('Que faire des chefs nazis ? Les vainqueurs choisissent de les **juger**, devant le monde entier, à **Nuremberg**, en Allemagne.', {
      date: 'Novembre 1945', top: 'Le procès de Nuremberg',
      scene: { decor: 'assemblee', props: [['tribune', 254], ['balance', 330, 0.9]], actors: [
        { id: 'j', who: 'juge', x: 254, y: -8, skin: 'tres_clair', pose: 'montre', mood: 'determine', face: -1, say: 'Vous répondrez de vos crimes !' },
        { id: 'n', who: 'homme_politique', x: 104, n: 3, gap: 38, skin: 'tres_clair', pose: 'triste', mood: 'triste', face: 1 },
      ] },
    }),
    say('Le procès dure jusqu’en **octobre 1946**. On les accuse de **crimes de guerre** et de **crimes contre l’humanité**.', {
      date: '1945-1946', top: 'De quoi les accuse-t-on ?',
      boxes: { rows: [[['Procès de Nuremberg', 'novembre 1945 à octobre 1946', 'violet']], [['Crimes de guerre', 'villes rasées, prisonniers tués', 'orange'], ['Crimes contre l’humanité', 'le génocide des Juifs', 'rouge']]], links: [[0, 1], [0, 2]] },
    }),
    q(1),
    say('Il faut surtout empêcher une troisième guerre. Le **25 juin 1945**, à **San Francisco**, les vainqueurs créent l’**ONU**.', {
      date: '25 juin 1945', top: 'La naissance de l’ONU',
      scene: { decor: 'assemblee', props: [['tribune', 200], ['drapeau:ONU', 128], ['drapeau:USA', 40], ['drapeau:URS', 326]], actors: [{ id: 'a', who: 'homme_politique', x: 200, y: -8, skin: 'tres_clair', pose: 'joie', mood: 'content', face: 1, say: 'Plus jamais la guerre !' }] },
    }),
    say('Son objectif tient en trois mots : **maintenir la paix**. Voici ce qu’écrivent ses fondateurs.', {
      top: 'La Charte des Nations unies',
      quote: { text: 'Résolus à préserver les générations futures du fléau de la guerre…', who: 'Charte de l’ONU, 1945' },
    }),
    q(0),
    say('Ne la confonds pas avec la **SDN**. La SDN, c’est après la **Première** Guerre. L’ONU, c’est après la **Deuxième**.', {
      date: null, top: 'Ne pas confondre',
      versus: { a: { title: 'Après 1918', tone: 'gris', rows: ['la SDN', 'créée en 1920', 'elle a échoué'] }, b: { title: 'Après 1945', tone: 'bleu', rows: ['l’ONU', 'créée en 1945', 'elle existe toujours'] } },
    }),
    q(4),
    say('En Allemagne, les vainqueurs s’installent. **Berlin** est divisée en **quatre zones** : américaine, britannique, française et soviétique.', {
      date: '1945', top: 'Berlin en quatre zones',
      map: { id: 'europe', view: [[13.43, 52.5], 50], clear: 'tout', note: 'Tracés simplifiés', areas: [[FRANCAIS, 'violet'], [BRITANNIQUE, 'orange'], [AMERICAIN, 'bleu'], [SOVIETIQUE, 'rouge']], names: [[[13.3, 52.6], 'France', 'violet'], [[13.23, 52.525], 'Grande-Bretagne', 'orange'], [[13.3, 52.44], 'États-Unis', 'bleu'], [[13.56, 52.52], 'URSS', 'rouge']] },
    }),
    q(2),
    say('Mais deux pays sortent de la guerre bien plus forts que les autres : les **États-Unis** et l’**URSS**. Ce sont les deux **superpuissances**.', {
      top: 'Les deux superpuissances',
      map: { id: 'monde', view: [[10, 30], 1], clear: 'tout', fill: { bleu: 'USA', rouge: URSS }, names: [[[-98, 40], 'États-Unis', 'bleu'], [[90, 60], 'URSS', 'rouge']] },
    }),
    q(3),
    tap('Touche la ville où l’**ONU** a été créée.', ['sanFrancisco', 'San Francisco'], [['nuremberg', 'Nuremberg'], ['tokyo', 'Tokyo'], ['rio', 'Rio de Janeiro']], { date: null, top: 'Où est née l’ONU ?', map: { clear: 'tout', view: [[10, 30], 1] } }),
    say('L’une défend la **démocratie**, l’autre le **communisme**. Hier alliées contre Hitler, elles vont bientôt devenir rivales.', {
      top: 'Deux visions du monde',
      versus: { a: { title: 'États-Unis', tone: 'bleu', rows: ['démocratie', 'plusieurs partis', 'entreprises privées'] }, b: { title: 'URSS', tone: 'rouge', rows: ['communisme', 'un seul parti', 'tout appartient à l’État'] } },
    }),
  ],
  keep: [
    ['ONU', 'créée le 25 juin 1945 à San Francisco, pour maintenir la paix', 'bleu'],
    ['Nuremberg', 'les chefs nazis jugés, de novembre 1945 à octobre 1946', 'violet'],
    ['Berlin', 'quatre zones : États-Unis, France, URSS, Grande-Bretagne', 'orange'],
    ['Superpuissances', 'les États-Unis et l’URSS', 'rouge'],
    ['Piège', 'la SDN date de 1920, l’ONU de 1945', 'gris'],
  ],
});
