import { AUTRICHE_HONGRIE, TODAY } from '../sets';
import { lesson, q, say, tap } from '../types';

export default lesson({
  title: 'La rivalité économique et la weltpolitik',
  question: 'Comment l’Allemagne a-t-elle pris la place de l’Angleterre ?',
  beats: [
    say('À la fin du 19e siècle, les usines anglaises tournent jour et nuit. Tissus, machines, rails, bateaux : elles fabriquent de tout.', {
      date: 'Avant 1900', top: 'Dans une ville anglaise',
      scene: { decor: 'usine', props: [['drapeau:GBR', 330], ['caisses', 268]], actors: [
        { id: 'a', who: 'ouvrier', x: 108, from: 20, skin: 'tres_clair', pose: 'marche', mood: 'determine', face: 1 },
        { id: 'b', who: 'ouvrier', x: 190, skin: 'clair', pose: 'montre', mood: 'content', face: 1 },
      ] },
    }),
    say('Ses navires vendent ces produits partout. **Jusqu’en 1900**, l’**Angleterre** domine le marché mondial.', {
      date: 'Jusqu’en 1900', top: 'L’Angleterre domine',
      map: { id: 'monde', view: 'auto', fill: { bleu: 'GBR' }, pins: [['londres', 'Londres', 'bleu']], routes: [{ via: ['londres', 'newYork'], tone: 'bleu', by: 'navire', n: 1 }, { via: ['londres', [-14, 42], [-20, 20], [-6, 1], 'leCap'], tone: 'bleu', by: 'navire', n: 1 }, { via: ['londres', [-11, 40], [12, 36], [32, 30], [44, 12.5], 'bombay'], tone: 'bleu', by: 'navire', n: 1, cargo: ['caisse'] }] },
    }),
    say('Presque tout le monde achète anglais. Quand un seul pays tient ainsi les ventes, on parle de **monopole**.', { top: 'Le monopole anglais' }),
    q(1),
    say('Mais une rivale grandit : l’**Allemagne**. Dans la région de la **Ruhr**, elle a du charbon, de l’acier et des milliers d’usines.', {
      date: 'Vers 1900', top: 'La rivale allemande',
      map: { id: 'europe', view: [[8, 51.6], 3.2], note: TODAY, clear: 'tout', fill: { gris: 'DEU', bleu: 'GBR' }, pins: [['essen', 'la Ruhr', 'nuit', 'usine'], ['berlin', 'Berlin', 'nuit', 'usine'], ['hambourg', 'Hambourg', 'nuit', 'navire'], ['londres', 'Londres', 'bleu', 'usine']] },
    }),
    say('Un ministre allemand le dit devant les députés : son pays veut, lui aussi, sa **place au soleil**.', {
      date: '1897', top: 'À Berlin',
      scene: { decor: 'assemblee', props: [['tribune', 200], ['drapeau:KAI', 300]], actors: [
        { id: 'm', who: 'homme_politique', x: 200, y: -8, skin: 'tres_clair', pose: 'montre', mood: 'determine', face: 1, say: 'Nous voulons, nous aussi, notre place au soleil !' },
      ] },
    }),
    say('Cette ambition porte un nom : la **weltpolitik**, la politique mondiale. Vendre partout, s’étendre partout, et **écarter** les autres nations.', {
      date: null, top: 'La politique mondiale',
      boxes: { rows: [[['Weltpolitik', 'la politique mondiale de l’Allemagne', 'gris']], [['Inonder le marché', 'de produits allemands', 'orange'], ['Écarter les autres', 'nations d’Europe', 'rouge']]], links: [[0, 1], [0, 2]] },
    }),
    q(0),
    say('**À partir de 1906**, les produits allemands arrivent partout, en masse. On dit que l’Allemagne **inonde** le marché.', {
      date: '1906', top: 'Le marché inondé',
      map: { id: 'monde', view: 'auto', clear: 'tout', fill: { gris: 'DEU', bleu: 'GBR' }, pins: [['hambourg', 'Hambourg', 'nuit']], routes: [{ via: ['hambourg', [-6, 54], 'newYork'], tone: 'gris', by: 'navire', cargo: ['caisse'] }, { via: ['hambourg', [-12, 42], [-24, 10], 'rio'], tone: 'gris', by: 'navire' }, { via: ['hambourg', [-11, 40], [12, 36], [32, 30], [44, 12.5], 'bombay'], tone: 'gris', by: 'navire' }, { via: ['berlin', 'moscou'], tone: 'gris', by: 'train', n: 1 }] },
    }),
    say('Sur les quais, les caisses allemandes remplacent les caisses anglaises. Les marchands anglais voient partir leurs clients.', {
      top: 'Sur un quai',
      scene: { decor: 'quai', props: [['drapeau:KAI', 306, 1, -10], ['caisses', 262, 1.1], ['caisses', 318, 0.9]], actors: [
        { id: 'c', who: 'homme_politique', x: 214, from: 330, skin: 'tres_clair', pose: 'montre', mood: 'content', face: 1, say: 'Cette fois, je prends les machines allemandes.' },
        { id: 'a', who: 'homme_politique', x: 104, skin: 'clair', pose: 'triste', mood: 'triste', face: 1 },
      ] },
    }),
    q(5),
    say('Regarde les usines. En treize ans, la part de l’Angleterre **baisse**, celle de l’Allemagne **monte**. Elle passe devant.', {
      date: '1900-1913', top: 'Le renversement',
      chart: { kind: 'barres', title: 'Part de l’industrie mondiale', unit: '%', decimals: 1, data: [['Angleterre 1900', 18.5, 'bleu'], ['Allemagne 1900', 13.2, 'gris'], ['Angleterre 1913', 13.6, 'bleu'], ['Allemagne 1913', 14.8, 'gris']], note: 'Estimations des historiens' },
    }),
    q(2),
    say('Garde le bon ordre : le monopole est anglais **d’abord**. Il passe à l’Allemagne **ensuite**. Jamais l’inverse.', {
      date: null, top: 'Le bon ordre',
      years: { marks: [['Jusqu’en 1900', 'L’Angleterre domine le marché', 'bleu'], ['Dès 1906', 'L’Allemagne prend sa place', 'gris']] },
    }),
    q(4),
    say('**À partir de 1907**, la concurrence devient une vraie **rivalité**. Chaque pays voit l’autre comme un ennemi possible.', {
      date: '1907', top: 'De la concurrence à la rivalité',
      scene: { decor: 'salle', props: [['drapeau:GBR', 60], ['drapeau:KAI', 326], ['table', 200]], actors: [
        { id: 'a', who: 'homme_politique', x: 122, skin: 'clair', pose: 'montre', mood: 'determine', face: 1, say: 'Vous prenez nos clients !' },
        { id: 'b', who: 'homme_politique', x: 284, skin: 'tres_clair', pose: 'debout', mood: 'determine', face: -1 },
      ] },
    }),
    q(3),
    tap('Touche le pays qui **inonde** le marché à partir de 1906.', [[10.4, 51.2], 'l’Allemagne'], [[[-1.6, 52.6], 'l’Angleterre'], [[12.6, 42.6], 'l’Italie'], [[18.6, 47.2], 'l’Autriche-Hongrie']], { date: null, top: 'Quel pays ?', map: { id: 'europe', view: 'auto', clear: 'tout', note: TODAY, fill: { orange: 'ITA', rouge: AUTRICHE_HONGRIE, bleu: 'GBR', gris: 'DEU' } } }),
    say('Cette bataille pour vendre ne tue personne. Mais elle installe la **méfiance** : c’est une **cause lointaine** de la guerre.', {
      top: 'Vers la guerre',
      boxes: { rows: [[['Concurrence', 'vendre plus que l’autre', 'orange'], ['Rivalité', 'à partir de 1907', 'rouge'], ['Guerre', 'en 1914', 'nuit']]], links: [[0, 1], [1, 2]] },
    }),
  ],
  keep: [
    ['Weltpolitik', 'politique mondiale et expansionniste de l’Allemagne', 'gris'],
    ['Jusqu’en 1900', 'l’Angleterre domine le marché mondial', 'bleu'],
    ['Dès 1906', 'l’Allemagne inonde le marché et prend sa place', 'orange'],
    ['Dès 1907', 'la concurrence devient une rivalité', 'rouge'],
    ['À classer', 'c’est une cause lointaine de la guerre', 'violet'],
  ],
});
