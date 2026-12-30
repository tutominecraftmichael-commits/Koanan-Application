import { lesson, q, say, tap } from '../types';

export default lesson({
  title: 'Les pertes humaines et la ruine économique',
  question: 'Dans quel état la guerre laisse-t-elle l’Europe ?',
  beats: [
    say('**11 novembre 1918**. Après plus de quatre ans de guerre, les canons se taisent enfin.', {
      date: '11 novembre 1918', top: 'La fin des combats',
      scene: { decor: 'front', time: 'soir', actors: [
        { id: 'a', who: 'soldat_francais', x: 132, pose: 'debout', mood: 'triste', face: 1 },
        { id: 'b', who: 'soldat_francais', x: 196, pose: 'triste', mood: 'triste', face: 1, say: 'C’est fini…' },
        { id: 'c', who: 'tirailleur', x: 262, pose: 'debout', mood: 'triste', face: -1 },
      ] },
    }),
    say('Mais beaucoup de soldats ne rentreront jamais. Derrière eux, il reste des champs entiers de **tombes**.', {
      top: 'Ceux qui ne reviennent pas',
      scene: { decor: 'champ', time: 'soir', props: [['tombes', 130, 1.1], ['tombes', 280, 1.1, -14]], actors: [{ id: 'v', who: 'villageoise', x: 206, from: 360, skin: 'tres_clair', pose: 'triste', mood: 'triste', face: -1, y: 8 }] },
    }),
    say('En Europe, on compte **8,5 millions de morts**, soldats et civils. C’est plus que tous les habitants d’Abidjan.', {
      date: '1914-1918', top: 'Le bilan humain',
      chart: { kind: 'barres', title: 'Bilan humain en Europe (en millions)', max: 20, decimals: 1, data: [['Morts', 8.5, 'rouge']] },
    }),
    say('Et **20 millions** de blessés et de **mutilés** : des hommes qui ont perdu un bras, une jambe, la vue.', {
      chart: { kind: 'barres', title: 'Bilan humain en Europe (en millions)', max: 20, decimals: 1, data: [['Morts', 8.5, 'rouge'], ['Blessés et mutilés', 20, 'orange']] },
    }),
    q(1),
    say('Qui manque le plus ? Les hommes en âge de travailler : la **population active masculine**. Dans les champs, il ne reste que les femmes et les enfants.', {
      date: 'Après 1918', top: 'Il manque des bras',
      scene: { decor: 'champ', actors: [
        { id: 'a', who: 'villageoise', x: 118, skin: 'tres_clair', pose: 'marche', mood: 'determine', face: 1, hold: 'houe' },
        { id: 'b', who: 'femme_politique', x: 214, skin: 'tres_clair', pose: 'triste', mood: 'triste', face: -1 },
        { id: 'c', who: 'enfant', x: 276, skin: 'tres_clair', child: true, pose: 'debout', mood: 'triste', face: -1, say: 'Et papa ?' },
      ] },
    }),
    q(2),
    say('La **France**, par exemple, perd plus d’un million d’hommes. Dans presque chaque village, on grave leurs noms sur un monument.', {
      top: 'L’exemple de la France',
      scene: { decor: 'rue', props: [['monument', 226], ['drapeau:FRA', 286]], actors: [
        { id: 'a', who: 'ecrivain', x: 96, skin: 'tres_clair', pose: 'triste', mood: 'triste', face: 1 },
        { id: 'b', who: 'villageoise', x: 146, skin: 'tres_clair', pose: 'triste', mood: 'triste', face: 1 },
      ] },
    }),
    q(5),
    say('Les morts ne sont pas tout. Il y a les **veuves**, les **orphelins**, et des millions de personnes **traumatisées** par ce qu’elles ont vu.', {
      top: 'Ceux qui restent',
      boxes: { rows: [[['Morts', '8,5 millions', 'rouge'], ['Blessés, mutilés', '20 millions', 'orange']], [['Veuves', undefined, 'violet'], ['Orphelins', undefined, 'bleu'], ['Traumatisés', undefined, 'gris']]] },
    }),
    q(4),
    say('Regarde maintenant les villes et les usines : des **ruines**. Et les champs sont troués par les obus.', {
      top: 'Un continent dévasté',
      scene: { decor: 'ruines', actors: [
        { id: 'a', who: 'ouvrier', x: 128, from: -10, skin: 'tres_clair', pose: 'triste', mood: 'triste', face: 1, say: 'Mon usine était ici…' },
        { id: 'b', who: 'paysan', x: 262, skin: 'tres_clair', pose: 'triste', mood: 'triste', face: -1 },
      ] },
    }),
    say('On récolte moins. On fabrique moins. Quand la production **baisse** partout, c’est une **crise de sous-production**.', {
      top: 'La crise de sous-production',
      boxes: { rows: [[['Champs détruits', 'moins de récoltes', 'vert'], ['Usines détruites', 'moins de produits', 'gris']], [['Sous-production', 'tout manque, tout devient cher', 'rouge']]], links: [[0, 2], [1, 2]] },
    }),
    q(0),
    say('Pour payer la guerre, l’Europe a beaucoup **emprunté**, surtout à l’Amérique. La voilà ruinée, et **endettée**.', {
      top: 'Une Europe endettée',
      map: { id: 'atlantique', view: { see: [[-82, 56], [20, 34]] }, fill: { bleu: 'USA', rouge: 'FRA GBR BEL DEU ITA' }, pins: [['newYork', 'New York', 'bleu'], ['paris', 'Paris', 'rouge']], routes: [{ via: ['newYork', 'paris'], tone: 'bleu', by: 'argent', label: 'prêts', bend: 0.2 }, { via: ['paris', 'newYork'], tone: 'rouge', by: 'argent', n: 1, label: 'dettes', bend: 0.2 }] },
    }),
    say('Elle perd alors sa place de **première puissance** du monde. Les **États-Unis** et le **Japon** passent devant.', {
      top: 'L’Europe perd sa place',
      map: { id: 'monde', view: [[10, 26], 1], clear: 'tout', fill: { bleu: 'USA', vert: 'JPN', gris: 'FRA GBR BEL DEU ITA' }, names: [[[-98, 40], 'États-Unis', 'bleu'], [[138, 37], 'Japon', 'vert'], [[8, 49], 'Europe', 'nuit']] },
    }),
    q(3),
    tap('Touche un pays qui passe **devant** l’Europe après la guerre.', [[-98, 40], 'les États-Unis'], [[[2.6, 47], 'la France'], [[-52, -10], 'le Brésil'], [[78, 22], 'l’Inde']], { top: 'La nouvelle première place', map: { clear: 'tout', view: [[10, 20], 1] } }),
    say('Suis la chaîne : la guerre **détruit**, l’Europe **s’endette**, puis elle **perd** la première place.', {
      top: 'De la ruine au déclin',
      boxes: { rows: [[['Dévastée', 'villes, usines, champs', 'gris'], ['Endettée', 'elle a emprunté', 'orange'], ['Dépassée', 'États-Unis, Japon', 'rouge']]], links: [[0, 1], [1, 2]] },
    }),
  ],
  keep: [
    ['8,5 millions', 'de morts en Europe, soldats et civils', 'rouge'],
    ['20 millions', 'de blessés et de mutilés', 'orange'],
    ['Population active', 'les hommes en âge de travailler, les plus touchés', 'bleu'],
    ['Sous-production', 'champs et usines produisent beaucoup moins', 'gris'],
    ['Première place', 'perdue au profit des États-Unis et du Japon', 'violet'],
  ],
});
