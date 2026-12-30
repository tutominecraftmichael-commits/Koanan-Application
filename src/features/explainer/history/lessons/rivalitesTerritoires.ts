import { ALSACE_LORRAINE, AUTRICHE_HONGRIE, RUSSIE_1914, TODAY } from '../sets';
import { lesson, q, say, tap, type Spot } from '../types';

const TRENTIN: Spot[] = [[10.5, 46.5], [11.4, 46.6], [11.9, 46.2], [11.4, 45.75], [10.8, 45.8]];
const ISTRIE: Spot[] = [[13.5, 45.6], [14, 45.65], [14.4, 45.3], [14.1, 44.9], [13.85, 44.75], [13.55, 45.1]];
const DALMATIE: Spot[] = [[14.9, 44.5], [15.6, 44.3], [16.6, 43.7], [17.7, 43.1], [18.4, 42.5], [17, 42.75], [15.9, 43.3], [14.9, 43.9]];

export default lesson({
  title: 'Les rivalités pour des territoires',
  question: 'Avant 1914, qui voulait prendre quoi à qui ?',
  beats: [
    say('Avant 1914, les grandes puissances d’Europe se méfient les unes des autres. Chacune veut un **territoire** que l’autre tient, ou convoite.', {
      date: 'Avant 1914', top: 'Les puissances d’Europe',
      map: { id: 'europe', view: [[15, 49.5], 1.1], note: TODAY, fill: { bleu: 'FRA', gris: 'DEU', rouge: AUTRICHE_HONGRIE, vert: RUSSIE_1914, orange: 'ITA' }, names: [[[2.4, 46.8], 'France', 'bleu'], [[10, 51.4], 'Allemagne', 'nuit'], [[17.4, 47.6], 'Autriche-Hongrie', 'rouge'], [[36, 54.5], 'Russie', 'vert'], [[12.6, 42.6], 'Italie', 'orange']] },
    }),
    say('La France garde une vieille blessure. En **1870**, à **Sedan**, son armée est battue par les Allemands.', {
      date: '1870', top: 'La bataille de Sedan',
      map: { clear: true, view: [[6, 49.4], 4], pins: [['sedan', 'Sedan', 'rouge'], ['paris', 'Paris', 'bleu']], boom: ['sedan'], routes: [{ via: [[8.4, 50.2], 'sedan'], tone: 'gris', by: 'soldats', n: 1 }, { via: ['paris', 'sedan'], tone: 'bleu', by: 'soldats', n: 1 }] },
    }),
    say('Elle perd deux territoires : l’**Alsace** et la **Lorraine**. L’Allemagne les garde. La France, elle, veut les reprendre.', {
      top: 'L’Alsace-Lorraine perdue',
      map: { clear: true, view: [[6.9, 48.7], 5], areas: [[ALSACE_LORRAINE, 'rouge', 'Alsace-Lorraine']], pins: [['strasbourg', 'Strasbourg', 'rouge']], names: [[[4.4, 47.8], 'France', 'bleu'], [[9.6, 49.6], 'Allemagne', 'nuit']] },
    }),
    say('Dans les écoles de France, on montre aux enfants la région perdue sur la carte. Personne n’a le droit d’oublier.', {
      date: 'Après 1870', top: 'Dans une école de France',
      scene: { decor: 'ecole', actors: [
        { id: 'm', who: 'enseignant', x: 128, skin: 'tres_clair', pose: 'montre', mood: 'determine', face: 1, say: 'Un jour, elles redeviendront françaises !' },
        { id: 'a', who: 'eleve_garcon', x: 236, skin: 'tres_clair', child: true, pose: 'debout', mood: 'determine', face: -1, y: 6 },
        { id: 'b', who: 'eleve_fille', x: 286, skin: 'tres_clair', child: true, pose: 'debout', mood: 'triste', face: -1, y: 6 },
      ] },
    }),
    q(5),
    say('Autre dispute, entre **1905 et 1911** : le **Maroc**. La France et l’Allemagne veulent toutes les deux le contrôler.', {
      date: '1905-1911', top: 'La rivalité au Maroc',
      map: { id: 'mediterranee', view: { see: [[-12, 54], [16, 29]] }, clear: 'tout', note: TODAY, fill: { bleu: 'FRA', gris: 'DEU', orange: 'MAR' }, names: [[[-6, 32], 'Maroc', 'orange'], [[2.4, 46.8], 'France', 'bleu'], [[10, 51.4], 'Allemagne', 'nuit']], pins: [['tanger', 'Tanger', 'orange']], routes: [{ via: ['marseille', [2, 39], [-2.5, 36]], tone: 'bleu', by: 'navire', n: 1 }, { via: ['hambourg', [3, 53.4], [-6, 48.5], [-10.4, 41], 'tanger'], tone: 'gris', by: 'navire', n: 1 }] },
    }),
    say('En **1911**, l’Allemagne envoie même un navire de guerre devant le port marocain d’**Agadir**. La guerre passe tout près.', {
      date: '1911', top: 'Un navire de guerre à Agadir',
      scene: { decor: 'large', props: [['cuirasse', 206, 1, -10]] },
    }),
    say('Pourquoi le Maroc ? Il borde l’entrée de la **Méditerranée**. Qui le tient surveille le **commerce** qui passe par là.', {
      date: null, top: 'La porte de la Méditerranée',
      map: { id: 'mediterranee', view: [[-4.6, 35.8], 4.4], clear: 'tout', note: TODAY, fill: { orange: 'MAR' }, names: [[[-5.2, 33.6], 'Maroc', 'orange'], [[-4.6, 38.2], 'Espagne'], [[0.6, 36.6], 'Méditerranée', 'bleu']], pins: [['gibraltar', 'Gibraltar', 'nuit']], routes: [{ via: [[-10, 35.6], [-5.7, 35.95], [1, 37.2]], tone: 'bleu', by: 'navire', cargo: ['caisse'] }] },
    }),
    q(1),
    say('À l’est, l’endroit dangereux s’appelle les **Balkans**. Des peuples **slaves** y ont vécu longtemps sous la domination turque de l’**Empire ottoman**.', {
      date: null, top: 'Les Balkans',
      map: { id: 'europe', view: [[24, 43], 2.6], clear: 'tout', note: TODAY, fill: { orange: 'SRB BIH MNE MKD BGR XKX ALB', jaune: 'TUR' }, names: [[[21.6, 43.6], 'Balkans', 'orange'], [[31.6, 39.8], 'Empire ottoman', 'jaune']] },
    }),
    say('En **mai 1909**, deux empires s’y affrontent du regard. La **Russie** veut libérer les Slaves. L’**Autriche-Hongrie** veut y étendre sa domination.', {
      date: 'Mai 1909', top: 'La tension dans les Balkans',
      map: { view: [[25, 47], 1.75], fill: { rouge: AUTRICHE_HONGRIE, vert: RUSSIE_1914 }, routes: [{ via: ['kiev', [22.8, 44.6]], tone: 'vert', by: 'soldats', n: 1, label: 'Russie', dash: true }, { via: ['vienne', [19.6, 44.4]], tone: 'rouge', by: 'soldats', n: 1, label: 'Autriche-Hongrie', dash: true }] },
    }),
    q(2),
    say('La Russie veut aussi deux passages : les **détroits** du **Bosphore** et des **Dardanelles**. Sans eux, ses navires restent enfermés dans la mer Noire.', {
      date: null, top: 'Les détroits',
      map: { clear: 'tout', view: [[29.4, 41.6], 3], fill: { jaune: 'TUR', vert: 'UKR RUS' }, pins: [['bosphore', 'Bosphore', 'rouge'], ['dardanelles', 'Dardanelles', 'rouge']], names: [[[34, 43.4], 'mer Noire', 'bleu']], routes: [{ via: ['odessa', [30.4, 43.4], 'bosphore', [28, 40.7], 'dardanelles', [25, 38.6], [24.6, 36.4]], tone: 'vert', by: 'navire' }] },
    }),
    say('Au bout de cette route, il y a la **Méditerranée**. La **Serbie**, alliée de la Russie, peut l’aider à y arriver. L’Autriche-Hongrie **la bloque**.', {
      map: { clear: true, view: [[24.4, 42], 2.1], fill: { rouge: AUTRICHE_HONGRIE, orange: 'SRB' }, names: [[[21, 43.9], 'Serbie', 'orange'], [[17.6, 47.4], 'Autriche-Hongrie', 'rouge'], [[18.6, 37.4], 'Méditerranée', 'bleu']], routes: [{ via: [[32, 48.6], [23.4, 44.6], [22.6, 40.9]], tone: 'vert', by: 'soldats', n: 1, dash: true }] },
    }),
    q(3),
    say('Et l’**Italie** ? Elle réclame trois régions tenues par l’Autriche-Hongrie : le **Trentin**, l’**Istrie** et la **Dalmatie**.', {
      top: 'Les terres irrédentes',
      map: { clear: 'tout', view: [[14, 44.7], 4.2], fill: { orange: 'ITA' }, areas: [[TRENTIN, 'rouge'], [ISTRIE, 'rouge'], [DALMATIE, 'rouge']], names: [[[11.2, 47.1], 'Trentin', 'rouge'], [[14.6, 45.9], 'Istrie', 'rouge'], [[17.7, 44.2], 'Dalmatie', 'rouge'], [[12, 43.2], 'Italie', 'orange']] },
    }),
    say('Des Italiens y vivent encore sous un pouvoir étranger. On appelle ces régions les **terres irrédentes** : les terres pas encore libérées.'),
    say('Ne mélange pas. L’**Alsace-Lorraine** : la France la réclame à l’Allemagne. Les **terres irrédentes** : l’Italie les réclame à l’Autriche-Hongrie.', {
      top: 'Ne pas confondre',
      versus: { a: { title: 'Alsace-Lorraine', tone: 'bleu', rows: ['réclamée par la France', 'à l’Allemagne'] }, b: { title: 'Terres irrédentes', tone: 'orange', rows: ['réclamées par l’Italie', 'à l’Autriche-Hongrie'] } },
    }),
    q(4),
    tap('Touche le territoire perdu à **Sedan**, que la France veut reprendre.', [[7.3, 48.7], 'l’Alsace-Lorraine'], [[[14, 45.3], 'l’Istrie'], [[21, 43.9], 'la Serbie'], [[21, 52.2], 'la Pologne']], { top: 'Où est-ce ?', map: { clear: 'tout', view: 'auto', fill: {}, legend: [] } }),
    say('Ces disputes durent des années. Elles **préparent** la guerre, mais elles ne la déclenchent pas d’un coup. Ce sont des **causes lointaines**.', {
      top: 'Des causes lointaines',
      boxes: { rows: [[['Alsace-Lorraine', 'France et Allemagne', 'bleu'], ['Maroc', 'France et Allemagne', 'orange'], ['Balkans, détroits', 'Russie et Autriche-Hongrie', 'vert']], [['Causes lointaines', 'elles préparent la guerre', 'rouge']]], links: [[0, 3], [1, 3], [2, 3]] },
    }),
    q(0),
  ],
  keep: [
    ['Alsace-Lorraine', 'perdue à Sedan en 1870, la France la réclame à l’Allemagne', 'bleu'],
    ['Maroc', '1905-1911 : rivalité entre la France et l’Allemagne', 'orange'],
    ['Balkans', 'mai 1909 : tension entre la Russie et l’Autriche-Hongrie', 'vert'],
    ['Détroits', 'Bosphore et Dardanelles : la voie russe vers la Méditerranée', 'violet'],
    ['Terres irrédentes', 'Trentin, Istrie, Dalmatie : réclamées par l’Italie', 'rouge'],
  ],
});
