import { TODAY } from '../sets';
import { lesson, q, say, tap, type Spot } from '../types';

const CAVALLY: Spot[] = [[-8.35, 7.5], [-8.3, 6.9], [-8.4, 6.4], [-7.85, 6], [-7.45, 5.6], [-7.4, 5], [-7.53, 4.4]];
const SASSANDRA: Spot[] = [[-7, 8.4], [-6.9, 7.5], [-6.6, 6.5], [-6.35, 5.8], [-6.08, 4.95]];
const BANDAMA: Spot[] = [[-5.6, 9.3], [-5.5, 8], [-5.3, 7], [-4.95, 6.2], [-4.95, 5.16]];

export default lesson({
  title: 'Les grandes vagues migratoires',
  question: 'D’où sont venus les peuples de Côte d’Ivoire ?',
  beats: [
    say('Il y a mille ans, des familles entières marchent vers ce pays. Elles cherchent la paix, des terres et de l’or.', {
      date: 'Xe – XVIIIe s.', top: 'En route',
      scene: { decor: 'savane', actors: [
        { id: 'c', who: 'chef_traditionnel', x: 292, from: 120, pose: 'marche', mood: 'determine', face: 1, say: 'Par ici, la terre est bonne.' },
        { id: 'v', who: 'villageois', x: 236, from: 64, pose: 'marche', mood: 'content', face: 1 },
        { id: 'f', who: 'villageoise', x: 182, from: 10, pose: 'marche', mood: 'content', face: 1 },
        { id: 'e', who: 'enfant', x: 142, from: -30, pose: 'marche', mood: 'content', face: 1 },
        { id: 'p', who: 'paysan', x: 96, from: -76, pose: 'marche', mood: 'content', face: 1 },
      ] },
    }),
    say('Les plus grandes vagues arrivent entre le **Xe** et le **XVIIIe siècle**. Elles viennent de **trois côtés** : le nord, l’ouest et l’est.', {
      top: 'Une terre de migrations',
      map: { id: 'ouest', view: [[-5.5, 8.6], 2.3], note: TODAY, fill: { vert: 'CIV' }, names: [[[-5.5, 7.6], 'Côte d’Ivoire', 'vert']], routes: [{ via: [[-7.6, 13], [-6.6, 10.2]], tone: 'orange', by: 'gens', n: 1 }, { via: [[-10.6, 6.6], [-8, 6.2]], tone: 'violet', by: 'gens', n: 1 }, { via: [[-0.6, 7], [-2.9, 7]], tone: 'rouge', by: 'gens', n: 1 }] },
    }),
    q(0),
    say('Du **nord** arrivent les **Mandé**, des régions du **Mali** et de la **Guinée**, quand les grands empires s’affaiblissent.', {
      top: 'Les Mandé, venus du nord',
      map: { view: 'auto', clear: true, fill: { orange: 'MLI GIN' }, names: [[[-6, 13.4], 'Mali', 'orange'], [[-10.6, 10.8], 'Guinée', 'orange']], pins: [['odienne', 'Mandé', 'orange', 'gens']], routes: [{ via: ['bamako', [-7.6, 11], 'odienne'], tone: 'orange', by: 'gens' }, { via: [[-9.6, 10.6], 'odienne'], tone: 'orange', by: 'gens', n: 1 }, { via: ['odienne', 'kong'], tone: 'orange', by: 'gens', n: 1 }] },
    }),
    q(1),
    say('De l’**ouest** arrivent les **Krou**, de l’actuel **Liberia**. Pour entrer, ils traversent un fleuve : le **Cavally**.', {
      top: 'Les Krou, venus de l’ouest',
      map: { id: 'ouest', view: 'auto', clear: 'tout', note: TODAY, fill: { vert: 'CIV', violet: 'LBR' }, names: [[[-9.5, 6.5], 'Liberia', 'violet']], lines: [[CAVALLY, 'turquoise', 'Cavally']], pins: [[[-6.35, 5.6], 'Krou', 'violet', 'gens']], routes: [{ via: [[-9.3, 5.7], [-7.9, 5.7], [-6.6, 5.6]], tone: 'violet', by: 'gens' }] },
    }),
    say('Ils s’installent dans la forêt, entre les fleuves **Sassandra** et **Bandama**.', {
      map: { lines: [[SASSANDRA, 'turquoise', 'Sassandra'], [BANDAMA, 'turquoise', 'Bandama']] },
    }),
    q(2),
    say('De l’**est** arrivent les **Akan**, de l’actuel **Ghana**. Aux XVIIe et XVIIIe siècles : les **Abron**, les **Agni** et les **Baoulé**.', {
      date: 'XVIIe – XVIIIe s.', top: 'Les Akan, venus de l’est',
      map: { id: 'ouest', view: 'auto', clear: 'tout', note: TODAY, fill: { vert: 'CIV', rouge: 'GHA' }, names: [[[-0.9, 7.6], 'Ghana', 'rouge']], pins: [['bondoukou', 'Abron', 'rouge', 'gens'], ['abengourou', 'Agni', 'rouge', 'gens'], ['bouake', 'Baoulé', 'rouge', 'gens']], routes: [{ via: ['kumasi', 'bondoukou'], tone: 'rouge', by: 'gens', n: 1 }, { via: ['kumasi', 'abengourou'], tone: 'rouge', by: 'gens', n: 1 }, { via: ['kumasi', [-3.4, 7.3], 'bouake'], tone: 'rouge', by: 'gens', n: 1 }] },
    }),
    say('La tradition raconte la reine **Abla Pokou**, qui conduit les Baoulé jusqu’à l’autre rive du **Comoé**.', {
      scene: { decor: 'fleuve', time: 'soir', props: [['pirogue', 306, 1.4, -14]], actors: [
        { id: 'r', who: 'reine_africaine', x: 214, from: 80, pose: 'montre', mood: 'determine', face: 1, say: 'Traversons !' },
        { id: 'v', who: 'villageoise', x: 152, from: 20, pose: 'marche', mood: 'neutre', face: 1 },
        { id: 'p', who: 'villageois', x: 104, from: -30, pose: 'marche', mood: 'neutre', face: 1 },
        { id: 'e', who: 'enfant', x: 66, from: -66, pose: 'marche', mood: 'neutre', face: 1 },
      ] },
    }),
    q(3),
    say('Les **Abron** choisissent le nord-est. Leur ville : **Bondoukou**.', {
      top: 'Dans le nord-est',
      map: { id: 'ci', view: 'auto', fill: { vert: 'CIV' }, pins: [['bondoukou', 'Abron : Bondoukou', 'rouge'], ['abidjan', 'Abidjan', 'gris'], ['man', 'Man', 'gris']], routes: [{ via: [[-2, 7.2], 'bondoukou'], tone: 'rouge', by: 'gens', n: 1 }] },
    }),
    q(4),
    say('Parmi les derniers arrivés, les **Lobi**, de l’actuel **Burkina Faso**. Ils s’installent au **nord-est**, à côté des **Koulango**.', {
      top: 'Les Lobi',
      map: { id: 'ouest', view: 'auto', clear: 'tout', note: TODAY, fill: { vert: 'CIV', jaune: 'BFA' }, names: [[[-1.8, 12.2], 'Burkina Faso', 'marron']], pins: [[[-3.2, 9.5], 'Lobi', 'marron', 'gens'], [[-3.4, 8.4], 'Koulango', 'vert'], ['abidjan', 'Abidjan', 'gris']], routes: [{ via: [[-3, 11.2], [-3.15, 9.7]], tone: 'marron', by: 'gens', n: 1 }] },
    }),
    q(5),
    say('Regarde la carte entière : chaque peuple est entré par son **côté**.', {
      date: 'Xe – XVIIIe s.', top: 'Tous les chemins',
      map: { view: [[-5.5, 8.6], 2.3], clear: 'tout', note: TODAY, fill: { vert: 'CIV' }, pins: [[[-7, 9.2], 'Mandé', 'orange'], [[-6.6, 5.7], 'Krou', 'violet'], [[-3.6, 6.7], 'Akan', 'rouge'], [[-3.3, 9.3], 'Lobi', 'marron']], routes: [{ via: [[-7.8, 13], [-7, 9.4]], tone: 'orange', by: 'gens', n: 1 }, { via: [[-10.4, 6.2], [-6.9, 5.7]], tone: 'violet', by: 'gens', n: 1 }, { via: [[-0.4, 6.9], [-3.3, 6.7]], tone: 'rouge', by: 'gens', n: 1 }, { via: [[-2.6, 12], [-3.25, 9.6]], tone: 'marron', by: 'gens', n: 1 }] },
    }),
    say('Arriver d’un autre pays, c’est une migration **externe**. Se déplacer d’une région à l’autre du pays, c’est une migration **interne**.', {
      date: null, top: 'Externe ou interne ?',
      map: { id: 'ci', view: { see: [[-8.4, 10.4], [-1.6, 4.4]] }, clear: true, fill: { vert: 'CIV' }, routes: [{ via: [[-1.9, 6.9], 'abengourou'], tone: 'rouge', by: 'gens', n: 1, label: 'externe' }, { via: ['bouake', [-5.9, 6.6], [-6.5, 5.5]], tone: 'bleu', by: 'gens', n: 1, label: 'interne' }] },
    }),
    q(6),
    tap('Touche le pays d’où viennent les **Akan**.', [[-1.2, 7.4], 'le Ghana'], [[[-9.4, 6.5], 'le Liberia'], [[-6.6, 12.6], 'le Mali'], [[-1.6, 12.3], 'le Burkina Faso']], { map: { id: 'ouest', view: 'auto', clear: 'tout', note: TODAY, fill: { vert: 'CIV' } } }),
  ],
  keep: [
    ['Mandé', 'du nord : Mali et Guinée', 'orange'],
    ['Krou', 'de l’ouest : Liberia, par le Cavally', 'violet'],
    ['Akan', 'de l’est : Ghana (Abron, Agni, Baoulé)', 'rouge'],
    ['Lobi', 'du Burkina Faso, au nord-est', 'marron'],
    ['Interne', 'un déplacement dans le pays', 'bleu'],
  ],
});
