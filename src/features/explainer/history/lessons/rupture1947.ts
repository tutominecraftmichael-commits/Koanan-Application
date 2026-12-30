import { LIMITE_RDA, MARSHALL, RDA, RIDEAU, SATELLITES, URSS } from '../sets';
import { lesson, q, say, tap } from '../types';

export default lesson({
  title: 'La rupture de 1947',
  question: 'Comment les alliés d’hier sont-ils devenus ennemis ?',
  beats: [
    say('En 1945, les soldats américains et soviétiques gagnent la guerre **ensemble**.', {
      date: '1945', top: 'La victoire',
      scene: { decor: 'champ', props: [['drapeau:USA', 46], ['drapeau:URS', 312]], actors: [
        { id: 'us', who: 'soldat_americain', x: 150, from: 20, pose: 'joie', mood: 'content', face: 1 },
        { id: 'ur', who: 'soldat_sovietique', x: 246, from: 380, pose: 'joie', mood: 'content', face: -1 },
      ] },
    }),
    say('Deux ans plus tard, ils ne se supportent plus : chacun veut un monde **à son image**.', {
      date: '1947', top: 'La rupture',
      scene: { actors: [
        { id: 'us', who: 'soldat_americain', x: 104, pose: 'debout', mood: 'determine', face: -1 },
        { id: 'ur', who: 'soldat_sovietique', x: 292, pose: 'debout', mood: 'determine', face: 1 },
      ] },
    }),
    say('Le monde se divise en **deux blocs** : le bloc capitaliste autour des États-Unis, le bloc socialiste autour de l’URSS. C’est la **bipolarisation**.', {
      top: 'Deux blocs face à face',
      map: { id: 'monde', view: [[10, 30], 1], fill: { bleu: `USA CAN ${MARSHALL} DEU`, rouge: `${URSS} ${SATELLITES}` }, legend: [['bleu', 'bloc de l’Ouest'], ['rouge', 'bloc de l’Est']] },
    }),
    q(0),
    say('Première dispute : la **Pologne**. Staline fait avancer sa frontière vers l’ouest, jusqu’à la ligne **Oder-Neisse**.', {
      top: 'La question polonaise',
      map: { id: 'europe', view: 'auto', fill: { rouge: 'POL' }, pins: [['varsovie', 'Varsovie', 'rouge']], names: [[[10.2, 51.2], 'Allemagne', 'bleu']], lines: [[[[14.2, 53.9], [14.4, 52.9], [14.7, 52.2], [14.75, 51.5], [15, 50.9]], 'nuit', 'ligne Oder-Neisse']], routes: [{ via: ['minsk', [16.6, 52.2]], tone: 'rouge', by: 'soldats', n: 1 }] },
    }),
    say('Deuxième dispute : l’**Allemagne**. À l’Ouest, on relance les usines. À l’Est, les Soviétiques les **démontent**.', {
      top: 'La question allemande',
      scene: { decor: 'usine', props: [['caisses', 206]], actors: [
        { id: 'ov', who: 'ouvrier', x: 92, skin: 'tres_clair', pose: 'triste', mood: 'triste', face: 1 },
        { id: 'so', who: 'soldat_sovietique', x: 300, from: 400, pose: 'montre', mood: 'determine', face: -1, say: 'Emportez les machines !' },
      ] },
    }),
    q(1),
    say('Entre 1947 et 1949, six pays d’Europe de l’Est deviennent communistes : ce sont les **démocraties populaires**.', {
      date: '1947-1949', top: 'Les démocraties populaires',
      map: { id: 'europe', view: 'auto', clear: 'tout', fill: { rouge: SATELLITES, violet: URSS }, areas: [[RDA, 'rouge']], names: [[[19.3, 52.6], 'Pologne', 'rouge'], [[19.4, 47], 'Hongrie', 'rouge'], [[25, 45.8], 'Roumanie', 'rouge'], [[25.3, 42.6], 'Bulgarie', 'rouge'], [[16.4, 49.6], 'Tchécoslovaquie', 'rouge'], [[36, 53], 'URSS', 'violet']] },
    }),
    say('Churchill, l’Anglais, trouve l’image qui reste : un **rideau de fer** coupe l’Europe en deux.', {
      top: 'Le rideau de fer',
      map: { view: 'auto', clear: true, areas: [[RDA, 'rouge']], lines: [[RIDEAU, 'nuit', 'rideau de fer']], names: [[[3, 47.5], 'Ouest', 'bleu'], [[24, 48.5], 'Est', 'rouge']] },
    }),
    q(2),
    say('**12 mars 1947** : le président américain **Truman** promet d’aider tout peuple qui résiste au communisme.', {
      date: '12 mars 1947', top: 'La doctrine Truman',
      scene: { decor: 'assemblee', props: [['drapeau:USA', 74], ['tribune', 200]], actors: [{ id: 't', who: 'homme_politique', x: 200, y: -8, skin: 'tres_clair', pose: 'parle', mood: 'determine', face: 1, say: 'Nous aiderons les peuples libres !' }] },
    }),
    say('Les deux premiers pays aidés sont la **Grèce** et la **Turquie** : de l’argent et des armes.', {
      map: { view: 'auto', clear: 'tout', fill: { bleu: 'GRC TUR', rouge: `${SATELLITES} ${URSS}` }, pins: [['athenes', 'Grèce', 'bleu'], [[32.8, 39.9], 'Turquie', 'bleu']], routes: [{ via: [[2, 38], [13, 36.6], 'athenes'], tone: 'bleu', by: 'navire', n: 1, cargo: ['argent'] }, { via: [[2, 36.5], [20, 34.4], [32.8, 39.9]], tone: 'bleu', by: 'navire', n: 1, cargo: ['fusil'] }] },
    }),
    q(3),
    say('**5 juin 1947** : à l’université **Harvard**, le général **Marshall** propose une aide à toute l’Europe. Car la misère nourrit le communisme.', {
      date: '5 juin 1947', top: 'Le plan Marshall',
      map: { id: 'atlantique', view: 'auto', clear: 'tout', fill: { bleu: `USA ${MARSHALL}` }, pins: [[[-71.1, 42.4], 'Harvard', 'bleu', 'livre'], ['paris', '16 pays aidés', 'bleu']], routes: [{ via: [[-71.1, 42.4], 'paris'], tone: 'bleu', by: 'navire', cargo: ['argent', 'caisse'], bend: 0.12 }] },
    }),
    say('Seize pays disent oui. **Staline** refuse, et il oblige l’Europe de l’Est à refuser aussi.', {
      top: 'Staline dit non',
      scene: { decor: 'bureau', time: 'nuit', props: [['drapeau:URS', 62], ['table', 238]], actors: [{ id: 's', who: 'soldat_sovietique', x: 150, skin: 'tres_clair', pose: 'montre', mood: 'determine', face: 1, hold: 'livre', say: 'Pas d’argent américain chez nous !' }] },
    }),
    q(4),
    say('En **septembre 1947**, le Soviétique **Jdanov** répond : le monde a deux camps, et tous les communistes doivent suivre l’URSS.', {
      date: 'Septembre 1947', top: 'La doctrine Jdanov',
      scene: { decor: 'assemblee', props: [['drapeau:URS', 74], ['tribune', 200]], actors: [{ id: 'j', who: 'homme_politique', x: 200, y: -8, skin: 'tres_clair', pose: 'parle', mood: 'determine', face: 1, say: 'Le monde est coupé en deux camps !' }] },
    }),
    q(5),
    say('Retiens l’ordre : **Truman**, puis **Marshall**, puis **Jdanov**. Les deux premiers sont américains, le dernier est soviétique.', {
      date: null, top: '1947, mois par mois',
      years: { marks: [['12 mars', 'Doctrine Truman (États-Unis)', 'bleu'], ['5 juin', 'Plan Marshall (États-Unis)', 'bleu'], ['Septembre', 'Doctrine Jdanov (URSS)', 'rouge']] },
    }),
    tap('Où est tombé le **rideau de fer** ? Touche le pays communiste.', [[19.3, 52.2], 'la Pologne, à l’Est'], [[[2.5, 46.8], 'la France, à l’Ouest'], [[12.6, 42.8], 'l’Italie, à l’Ouest'], [[-3.7, 40.2], 'l’Espagne, à l’Ouest']], { top: 'À l’Est du rideau', map: { id: 'europe', view: 'auto', clear: 'tout', lines: [[LIMITE_RDA, 'nuit']] } }),
  ],
  keep: [
    ['Bipolarisation', 'le monde divisé en deux blocs opposés', 'violet'],
    ['12 mars 1947', 'Truman : aider ceux qui résistent au communisme', 'bleu'],
    ['5 juin 1947', 'Marshall : une aide économique à l’Europe', 'bleu'],
    ['Septembre 1947', 'Jdanov : deux camps, tous derrière l’URSS', 'rouge'],
    ['Rideau de fer', 'la coupure de l’Europe, dit Churchill', 'gris'],
  ],
});
