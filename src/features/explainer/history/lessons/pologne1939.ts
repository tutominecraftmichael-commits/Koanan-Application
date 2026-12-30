import { AEF, ALLEMAGNE_EST, AOF, POLOGNE_1939, PRUSSE_ORIENTALE } from '../sets';
import { lesson, q, say, type Spot } from '../types';

const NOTE = 'Zones simplifiées, sur la carte d’aujourd’hui';
const OUEST: Spot[] = [[15.1, 52.9], [16.6, 53.6], [18.6, 54.4], [19.8, 53.4], [21.4, 53.4], [21.6, 52.6], [22, 51.2], [22, 50], [19.6, 49.5], [18, 50.2], [17, 50.9], [15.6, 51.6]];
const EST: Spot[] = [[21.8, 53.4], [23.6, 54], [26, 55.4], [27.4, 53.6], [27.6, 51.6], [25.6, 49.4], [23, 48.8], [22.3, 50], [22.3, 51.2], [21.9, 52.6]];

export default lesson({
  title: 'La crise polonaise et la guerre',
  question: 'Comment une ville a-t-elle servi à déclencher une guerre mondiale ?',
  beats: [
    say('Été 1939. Hitler a déjà pris l’Autriche et la Tchécoslovaquie. Il regarde maintenant vers la **Pologne**.', {
      date: 'Été 1939', top: 'La prochaine cible',
      map: { id: 'europe', view: { see: [[9, 55.2], [27.6, 46.6]] }, note: NOTE, fill: { gris: 'DEU AUT CZE' }, areas: [[ALLEMAGNE_EST, 'gris'], [PRUSSE_ORIENTALE, 'gris'], [POLOGNE_1939, 'orange']], pins: [['berlin', 'Berlin', 'nuit'], ['varsovie', 'Varsovie', 'orange']], names: [[[15.2, 47.5], 'Autriche', 'nuit'], [[23.4, 51.4], 'Pologne', 'orange']] },
    }),
    say('Il réclame **Dantzig**, un grand port. Et un passage à travers le **corridor polonais**, qui sépare deux morceaux de l’Allemagne.', {
      top: 'Dantzig et le corridor',
      map: { view: [[18.4, 53.5], 5], clear: true, areas: [[ALLEMAGNE_EST, 'gris'], [PRUSSE_ORIENTALE, 'gris'], [POLOGNE_1939, 'orange']], pins: [['dantzig', 'Dantzig', 'rouge', 'navire']], names: [[[18.1, 53.7], 'corridor', 'orange'], [[21, 54.3], 'Allemagne', 'nuit'], [[15.6, 53.7], 'Allemagne', 'nuit'], [[19.4, 52.4], 'Pologne', 'orange']] },
    }),
    q(1),
    say('Sa raison officielle ? Les Allemands de Dantzig seraient **maltraités**. Ses journaux et sa radio le répètent chaque jour.', {
      top: 'Le prétexte',
      scene: { decor: 'rue', props: [['radio', 312], ['journal', 238]], actors: [
        { id: 'a', who: 'ouvrier', x: 120, skin: 'tres_clair', pose: 'lit', mood: 'surpris', face: 1, say: 'Les nôtres seraient battus à Dantzig ?' },
        { id: 'b', who: 'femme_politique', x: 172, skin: 'tres_clair', pose: 'reflechit', mood: 'triste', face: 1 },
      ] },
    }),
    say('C’est un **prétexte** : une fausse raison, pour cacher la vraie. La vraie, c’est qu’il veut agrandir l’Allemagne.'),
    q(4),
    say('**Août 1939**, coup de théâtre : Hitler signe avec Staline, son pire ennemi. Ils se promettent de ne **pas s’attaquer**.', {
      date: 'Août 1939', top: 'Le pacte germano-soviétique',
      scene: { decor: 'salle', props: [['table', 200], ['drapeau:URS', 316]], actors: [
        { id: 'a', who: 'homme_politique', x: 112, skin: 'tres_clair', pose: 'ecrit', mood: 'content', face: 1 },
        { id: 's', who: 'soldat_allemand', x: 62, pose: 'debout', face: 1, y: -6 },
        { id: 'b', who: 'homme_politique', x: 288, skin: 'tres_clair', pose: 'ecrit', mood: 'content', face: -1 },
      ] },
    }),
    say('En secret, ils font pire : ils se **partagent la Pologne** comme un gâteau.', {
      map: { id: 'europe', view: { see: [[14, 55.6], [28.6, 48.4]] }, clear: 'tout', note: NOTE, areas: [[OUEST, 'gris'], [EST, 'rouge']], pins: [['varsovie', 'Varsovie', 'orange']], names: [[[18.6, 51.6], 'pour Hitler', 'nuit'], [[24.8, 51.8], 'pour Staline', 'rouge']] },
    }),
    q(2),
    say('**1er septembre 1939**, à l’aube : sans prévenir, les chars et les avions allemands envahissent la **Pologne**.', {
      date: '1er septembre 1939', top: 'L’invasion de la Pologne',
      map: { view: { see: [[11.5, 55.4], [27.6, 48]] }, clear: 'tout', note: NOTE, fill: { gris: 'DEU AUT CZE' }, areas: [[ALLEMAGNE_EST, 'gris'], [PRUSSE_ORIENTALE, 'gris'], [POLOGNE_1939, 'orange']], pins: [['varsovie', 'Varsovie', 'orange']], boom: ['varsovie', 'dantzig'], routes: [{ via: ['berlin', [17, 52.5], 'varsovie'], tone: 'gris', by: 'char' }, { via: [[20.6, 54.5], 'varsovie'], tone: 'gris', by: 'avion' }, { via: ['prague', [18, 50.4], 'varsovie'], tone: 'gris', by: 'char' }] },
    }),
    say('En quelques jours, des familles entières s’enfuient sur les routes. La **Deuxième Guerre mondiale** a commencé.', {
      scene: { decor: 'champ', time: 'soir', props: [['char', 340, 0.9, -18], ['feu', 296, 0.8, -16]], actors: [
        { id: 'a', who: 'villageoise', x: 200, from: 270, skin: 'tres_clair', pose: 'marche', mood: 'triste', face: -1 },
        { id: 'e', who: 'enfant', x: 164, from: 234, skin: 'tres_clair', pose: 'marche', mood: 'triste', face: -1 },
        { id: 'p', who: 'paysan', x: 110, from: 180, skin: 'tres_clair', pose: 'marche', mood: 'triste', face: -1 },
      ] },
    }),
    q(0),
    say('La France et l’Angleterre avaient promis d’aider la Pologne. Le **3 septembre 1939**, elles **déclarent la guerre** à l’Allemagne.', {
      date: '3 septembre 1939', top: 'Les déclarations de guerre',
      map: { id: 'europe', view: 'auto', clear: 'tout', note: 'Frontières d’aujourd’hui', fill: { bleu: 'FRA GBR', gris: 'DEU AUT CZE' }, pins: [['paris', 'Paris', 'bleu'], ['londres', 'Londres', 'bleu'], ['berlin', 'Berlin', 'nuit']], routes: [{ via: ['paris', 'berlin'], tone: 'bleu', by: 'blason', n: 1, dash: true }, { via: ['londres', 'berlin'], tone: 'bleu', by: 'blason', n: 1, dash: true }] },
    }),
    q(3),
    say('La guerre devient **mondiale** : les **États-Unis** y entrent en 1941. L’**Afrique** envoie aussi ses soldats.', {
      date: '1939-1945', top: 'Le monde entier en guerre',
      map: { id: 'monde', view: [[-18, 34], 1.7], clear: 'tout', fill: { bleu: 'USA GBR FRA', orange: `${AOF} ${AEF} DZA MAR TUN`, gris: 'DEU AUT CZE ITA', rouge: 'JPN' }, routes: [{ via: ['newYork', 'londres'], tone: 'bleu', by: 'navire', bend: 0.14 }, { via: ['dakar', [-20, 24], [-11, 35], [-2, 36], 'marseille'], tone: 'orange', by: 'navire', cargo: ['soldats'] }] },
    }),
    say('Des dizaines de milliers de **tirailleurs** africains se battent pour la France, loin de chez eux.', {
      scene: { decor: 'quai', props: [['drapeau:FRA', 356]], actors: [{ id: 't', who: 'tirailleur', x: 180, from: -20, n: 5, gap: 44, pose: 'debout', mood: 'determine', face: 1 }] },
    }),
    q(5),
    say('Garde l’ordre en tête : le **pacte**, l’**invasion**, puis les **déclarations de guerre**, deux jours après.', {
      date: null, top: 'L’ordre des faits',
      years: { marks: [['Août 1939', 'Pacte germano-soviétique', 'rouge'], ['1er sept.', 'Invasion de la Pologne', 'orange'], ['3 sept.', 'La France et l’Angleterre déclarent la guerre', 'bleu']] },
    }),
  ],
  keep: [
    ['Dantzig', 'un prétexte pour attaquer', 'violet'],
    ['Août 1939', 'pacte Hitler-Staline : partager la Pologne', 'rouge'],
    ['1er septembre', 'invasion de la Pologne', 'orange'],
    ['3 septembre', 'la France et l’Angleterre déclarent la guerre', 'bleu'],
    ['Mondiale', 'avec les États-Unis et l’Afrique', 'vert'],
  ],
});
