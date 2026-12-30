import { LIMITE_RDA, OTAN_EUROPE, RDA, SATELLITES, URSS } from '../sets';
import { lesson, q, say } from '../types';

export default lesson({
  title: 'La structuration des deux blocs',
  question: 'Comment chaque camp s’est-il armé et organisé ?',
  beats: [
    say('Face à l’URSS, les pays de l’Ouest veulent une protection. Le **4 avril 1949**, à Washington, ils signent une alliance.', {
      date: '4 avril 1949', top: 'À Washington',
      scene: { decor: 'salle', props: [['drapeau:USA', 40], ['table', 200], ['drapeau:FRA', 312]], actors: [
        { id: 'a', who: 'homme_politique', x: 120, skin: 'tres_clair', pose: 'ecrit', face: 1 },
        { id: 'b', who: 'homme_politique', x: 282, skin: 'tres_clair', pose: 'ecrit', face: -1 },
      ] },
    }),
    say('Cette alliance, c’est l’**OTAN**. Si l’un est attaqué, tous le défendent. L’arme nucléaire américaine les couvre comme un **parapluie**.', {
      voix: 'Cette alliance, c’est l’o-tan. Si l’un est attaqué, tous le défendent. L’arme nucléaire américaine les couvre comme un parapluie.',
      top: 'L’OTAN, alliance militaire de l’Ouest',
      map: { id: 'atlantique', view: 'auto', fill: { bleu: `USA CAN ${OTAN_EUROPE}` }, pins: [['washington', 'Washington', 'bleu', 'etoile']], names: [[[4, 46.5], 'Europe de l’Ouest', 'bleu']], routes: [{ via: ['washington', 'londres'], tone: 'bleu', by: 'avion', cargo: ['blason'], bend: 0.14 }] },
    }),
    q(0),
    say('D’autres pays entrent ensuite : la **Grèce** et la **Turquie** en 1952, l’**Allemagne de l’Ouest** en 1955, l’**Espagne** en 1982.', {
      date: '1952-1982', top: 'L’OTAN s’agrandit',
      map: { id: 'europe', view: 'auto', clear: 'tout', fill: { bleu: `${OTAN_EUROPE} DEU GRC TUR ESP`, rouge: `${URSS} ${SATELLITES}` }, areas: [[RDA, 'rouge']], pins: [[[22, 39.2], '1952', 'bleu'], [[33, 39.4], '1952', 'bleu'], ['bonn', '1955', 'bleu'], ['madrid', '1982', 'bleu']] },
    }),
    say('Des **bases américaines** entourent peu à peu le bloc de l’Est.', {
      map: { view: 'auto', clear: true, areas: [[RDA, 'rouge']], pins: [[[8.4, 49.6], 'base', 'bleu', 'avion'], [[14.4, 40.8], 'base', 'bleu', 'navire'], [[35.4, 37], 'base', 'bleu', 'avion'], [[0.3, 52.3], 'base', 'bleu', 'avion']] },
    }),
    q(1),
    say('En face, le bloc de l’Est s’organise. Le **14 mai 1955**, juste après l’entrée de l’Allemagne de l’Ouest dans l’OTAN, naît le **Pacte de Varsovie**.', {
      date: '14 mai 1955', top: 'L’alliance militaire de l’Est',
      map: { view: 'auto', clear: true, areas: [[RDA, 'rouge']], lines: [[LIMITE_RDA, 'nuit']], pins: [['varsovie', 'Varsovie', 'rouge', 'etoile'], ['moscou', 'Moscou', 'rouge']], routes: [{ via: ['moscou', 'varsovie'], tone: 'rouge', by: 'char' }, { via: ['moscou', 'budapest'], tone: 'rouge', by: 'soldats' }] },
    }),
    say('Il réunit l’URSS et les démocraties populaires, sous commandement **soviétique**. Il disparaît en 1991.', {
      scene: { decor: 'ville', props: [['drapeau:URS', 52], ['char', 296, 0.9]], actors: [{ id: 's', who: 'soldat_sovietique', x: 150, n: 3, gap: 36, pose: 'debout', mood: 'determine', face: 1 }] },
    }),
    q(3),
    say('Les blocs s’organisent aussi pour l’**argent**. Le 25 janvier 1949, à Moscou, l’URSS crée le **CAEM** : sa réponse au plan Marshall.', {
      date: '25 janvier 1949', top: 'L’économie de l’Est',
      map: { id: 'europe', view: 'auto', clear: true, areas: [[RDA, 'rouge']], pins: [['moscou', 'Moscou', 'rouge', 'usine'], ['prague', 'Prague', 'rouge'], [[26.1, 44.4], 'Bucarest', 'rouge']], routes: [{ via: ['moscou', 'prague'], tone: 'rouge', by: 'train', cargo: ['petrole'] }, { via: ['moscou', [26.1, 44.4]], tone: 'rouge', by: 'train', cargo: ['caisse'] }] },
    }),
    say('Résultat : les pays de l’Est deviennent **dépendants** de l’économie soviétique.'),
    q(4),
    say('À l’Ouest, l’**OCDE** naît à Paris en **1961**. Elle remplace l’OECE. Elle ne commande pas : elle **conseille** ses membres.', {
      date: '1961', top: 'L’économie de l’Ouest',
      scene: { decor: 'bureau', props: [['table', 206], ['graphique', 330]], actors: [
        { id: 'a', who: 'enseignant', x: 116, skin: 'tres_clair', pose: 'parle', face: 1, say: 'Voici nos conseils pour l’emploi et le commerce.' },
        { id: 'b', who: 'homme_politique', x: 292, skin: 'tres_clair', pose: 'reflechit', face: -1 },
      ] },
    }),
    q(2),
    say('Résume en quatre cases : chaque bloc a son **armée** et son **économie**.', {
      date: null, top: 'Qui fait quoi ?',
      boxes: { rows: [[['OTAN', 'armée de l’Ouest, 1949', 'bleu'], ['Pacte de Varsovie', 'armée de l’Est, 1955', 'rouge']], [['OCDE', 'économie de l’Ouest, 1961', 'bleu'], ['CAEM', 'économie de l’Est, 1949', 'rouge']]] },
    }),
    q(5),
  ],
  keep: [
    ['OTAN', 'alliance militaire de l’Ouest, 4 avril 1949', 'bleu'],
    ['Pacte de Varsovie', 'alliance militaire de l’Est, 14 mai 1955', 'rouge'],
    ['CAEM', 'économie de l’Est, 25 janvier 1949', 'rouge'],
    ['OCDE', 'économie de l’Ouest, 1961, remplace l’OECE', 'bleu'],
    ['Piège', 'le CAEM est économique, l’OTAN est militaire', 'gris'],
  ],
});
