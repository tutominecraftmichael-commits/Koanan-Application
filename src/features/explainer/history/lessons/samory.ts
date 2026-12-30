import { COMOE, TODAY } from '../sets';
import { lesson, q, say, tap } from '../types';

export default lesson({
  title: 'Résistances lagunaires et samoriennes',
  question: 'Comment nos ancêtres ont-ils dit non à la conquête ?',
  beats: [
    say('Fin du XIXe siècle : les Français veulent prendre le pays. En face, des peuples se défendent pour garder leur **liberté** et leur **dignité**.', {
      date: 'XIXe – XXe s.', top: 'Résister',
      scene: { decor: 'village', props: [['drapeau:FRA', 352]], actors: [
        { id: 'c', who: 'chef_traditionnel', x: 104, pose: 'salue', mood: 'determine', face: 1, say: 'Vous n’irez pas plus loin.' },
        { id: 'v', who: 'villageois', x: 58, pose: 'debout', mood: 'determine', face: 1, y: -6 },
        { id: 's', who: 'soldat_colonial', x: 292, from: 420, n: 2, gap: 40, pose: 'debout', mood: 'neutre', face: -1 },
      ] },
    }),
    q(0),
    say('On peut résister **sans armes**. En **1885**, les **Abouré** de Yaou ferment le fleuve **Comoé** : les Français ne passent plus.', {
      date: '1885', top: 'La résistance passive',
      map: { id: 'ci', view: 'auto', fill: { vert: 'CIV' }, lines: [[COMOE, 'turquoise', 'le Comoé']], pins: [[[-3.62, 5.28], 'Yaou', 'rouge'], ['abidjan', 'Abidjan', 'gris']], routes: [{ via: [[-3.9, 4.5], [-3.76, 5.05]], tone: 'bleu', by: 'navire', n: 1 }] },
    }),
    say('En **1886**, les **Ébrié** ferment la **lagune** au commerce européen. D’autres peuples quittent leur village plutôt que d’obéir.', {
      date: '1886',
      scene: { decor: 'fleuve', props: [['pirogue', 306, 1.3, -10]], actors: [
        { id: 'p', who: 'pecheur', x: 120, pose: 'salue', mood: 'determine', face: 1, say: 'La lagune est fermée !' },
        { id: 'q', who: 'pecheur', x: 74, pose: 'debout', mood: 'determine', face: 1, y: -6 },
        { id: 'm', who: 'marin_europeen', x: 306, y: -19, pose: 'debout', mood: 'surpris', face: -1 },
      ] },
    }),
    q(1),
    say('En **1890**, la lutte devient **violente** : les postes de douane de **Lahou** et de **Jacqueville** sont attaqués. Les Français bombardent les villages.', {
      date: '1890', top: 'La résistance violente',
      map: { id: 'ci', view: [[-4.7, 5.5], 4.4], clear: true, pins: [[[-5.02, 5.14], 'Lahou', 'rouge'], [[-4.42, 5.2], 'Jacqueville', 'rouge']], boom: [[-5.02, 5.14], [-4.42, 5.2]] },
    }),
    say('En **1891**, les **Adjoukrou** et les **Bouboury** attaquent à leur tour le fort de **Dabou**.', {
      date: '1891',
      scene: { decor: 'foret', props: [['fort', 320, 1.2]], actors: [
        { id: 'a', who: 'combattant', x: 128, from: -20, n: 4, gap: 42, pose: 'court', mood: 'determine', face: 1 },
        { id: 's', who: 'soldat_colonial', x: 276, pose: 'debout', mood: 'surpris', face: -1 },
      ] },
    }),
    q(2),
    say('Plus au nord, un chef de guerre fait trembler la France : l’almamy **Samory Touré**. De **1893 à 1898**, il se bat contre elle sans arrêt.', {
      date: '1893-1898', top: 'Samory Touré',
      scene: { decor: 'savane', props: [], actors: [
        { id: 's', who: 'cavalier', x: 224, from: 20, pose: 'parle', mood: 'determine', face: 1, say: 'Jamais je ne me rendrai !' },
        { id: 'a', who: 'combattant', x: 92, from: -80, n: 3, gap: 40, pose: 'debout', mood: 'determine', face: 1 },
      ] },
    }),
    say('Chassé de Guinée, il déplace son empire vers l’**est**, jusqu’à Kong et Dabakala, avec son armée et tout son peuple.', {
      map: { id: 'ouest', view: 'auto', note: TODAY, fill: { vert: 'CIV' }, pins: [['bissandougou', 'Bissandougou', 'rouge'], ['kong', 'Kong', 'rouge'], ['dabakala', 'Dabakala', 'rouge']], routes: [{ via: ['bissandougou', [-7, 9.4], 'dabakala'], tone: 'rouge', by: 'soldats' }] },
    }),
    say('Quand l’ennemi avance, il recule et **brûle tout** : cases, greniers, récoltes. Les Français ne trouvent plus rien à manger.', {
      top: 'La terre brûlée',
      scene: { decor: 'savane', time: 'soir', props: [['case', 70], ['feu', 112, 1.1], ['feu', 176, 0.9], ['case', 228], ['feu', 250, 1.1]], actors: [{ id: 'f', who: 'soldat_colonial', x: 326, from: 430, n: 2, gap: 36, pose: 'triste', mood: 'triste', face: -1, say: 'Plus rien à manger…' }] },
    }),
    say('Cette technique s’appelle la **terre brûlée** : tout détruire derrière soi pour **affamer** l’ennemi.'),
    q(3),
    say('En **1898**, après un dur combat à Doué, ses hommes ont faim à leur tour. Samory est pris par surprise à **Guélémou**, dans l’ouest.', {
      date: '1898', top: 'La capture',
      map: { id: 'ci', view: 'auto', clear: true, fill: { vert: 'CIV' }, pins: [['gueliemou', 'Guélémou', 'rouge', 'epee'], ['man', 'Man', 'gris'], ['dabakala', 'Dabakala', 'gris']], boom: ['gueliemou'], routes: [{ via: ['dabakala', [-6, 8.4], 'gueliemou'], tone: 'rouge', by: 'soldats' }] },
    }),
    say('On l’envoie très loin de chez lui, au **Gabon**. Il y meurt en 1900.', {
      top: 'La déportation',
      map: { id: 'afrique', view: 'auto', note: TODAY, fill: { vert: 'CIV', orange: 'GAB' }, pins: [['gueliemou', 'Guélémou', 'rouge'], [[10.8, -0.2], 'Gabon', 'orange']], routes: [{ via: ['gueliemou', [-7, 3], [2, 1.5], [8.6, 0], [10.8, -0.2]], tone: 'rouge', by: 'navire', n: 1 }] },
    }),
    q(4),
    say('Ne les confonds pas : **Samory** a été pris à Guélémou. **Zokou Gbeli**, lui, a résisté dans la forêt, à **Daloa**.', {
      date: null, top: 'Deux résistants',
      map: { id: 'ci', view: 'auto', clear: true, fill: { vert: 'CIV' }, pins: [['gueliemou', 'Samory Touré', 'rouge', 'epee'], ['daloa', 'Zokou Gbeli', 'violet', 'epee'], ['abidjan', 'Abidjan', 'gris']] },
    }),
    q(5),
    tap('Où **Zokou Gbeli** a-t-il résisté ? Touche sa ville.', ['daloa', 'Daloa'], [['gueliemou', 'Guélémou'], ['kong', 'Kong'], ['grandBassam', 'Grand-Bassam']], { map: { clear: true, view: 'auto' } }),
  ],
  keep: [
    ['1885', 'les Abouré de Yaou ferment le Comoé', 'turquoise'],
    ['1886', 'les Ébrié ferment la lagune', 'bleu'],
    ['1890-1891', 'Lahou, Jacqueville, puis Dabou attaqués', 'orange'],
    ['Terre brûlée', 'tout détruire pour affamer l’ennemi', 'rouge'],
    ['Samory', 'pris à Guélémou, déporté au Gabon', 'violet'],
  ],
});
