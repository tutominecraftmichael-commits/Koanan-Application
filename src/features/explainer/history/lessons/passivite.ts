import { TODAY } from '../sets';
import { lesson, q, say, tap } from '../types';

export default lesson({
  title: 'La passivité des démocraties',
  question: 'Pourquoi personne n’a-t-il arrêté Hitler à temps ?',
  beats: [
    say('Dans les années 1930, les dictateurs attaquent. Le **Japon** prend la Mandchourie, en Chine. L’**Italie** envahit l’Éthiopie, en Afrique.', {
      date: '1931-1936', top: 'Les premières agressions',
      map: { id: 'monde', view: 'auto', fill: { rouge: 'JPN', vert: 'ITA', orange: 'ETH' }, pins: [['mandchourie', 'Mandchourie', 'rouge'], ['addisAbeba', 'Éthiopie', 'orange']], boom: ['mandchourie', 'addisAbeba'], routes: [{ via: ['tokyo', 'mandchourie'], tone: 'rouge', by: 'soldats', n: 1 }, { via: ['rome', [20, 34.6], [32.4, 30.4], [40, 17], 'addisAbeba'], tone: 'vert', by: 'soldats' }] },
    }),
    say('Et l’**Allemagne** réarme, puis avance chez ses voisins. En face, que font les démocraties ? Presque **rien**.', {
      date: '1936-1938', top: 'L’Allemagne avance',
      map: { id: 'europe', view: [[9, 49.6], 2.2], note: TODAY, fill: { gris: 'DEU', rouge: 'AUT', bleu: 'FRA GBR' }, pins: [['cologne', 'Rhénanie', 'rouge'], ['vienne', 'Autriche', 'rouge']], routes: [{ via: ['berlin', 'cologne'], tone: 'gris', by: 'soldats', n: 1 }, { via: ['munich', 'vienne'], tone: 'gris', by: 'char', n: 1 }] },
    }),
    say('Rester sans réagir, c’est la **passivité**. La France et le Royaume-Uni s’occupent d’abord de leurs problèmes à eux : la crise, le chômage.', {
      top: 'Chacun ses problèmes',
      scene: { decor: 'bureau', props: [['drapeau:FRA', 46], ['drapeau:GBR', 340]], actors: [
        { id: 'a', who: 'homme_politique', x: 128, skin: 'tres_clair', pose: 'reflechit', mood: 'triste', face: 1, say: 'Nous avons déjà nos chômeurs…' },
        { id: 'b', who: 'homme_politique', x: 272, skin: 'clair', pose: 'lit', mood: 'triste', face: -1 },
      ] },
    }),
    say('En **1938**, à **Munich**, elles vont jusqu’à céder à Hitler un morceau de la Tchécoslovaquie. Elles espèrent éviter la guerre.', {
      date: 'Septembre 1938', top: 'La conférence de Munich',
      scene: { decor: 'salle', props: [['drapeau:FRA', 26, 1, -14], ['drapeau:GBR', 88, 1, -14], ['table', 220]], actors: [
        { id: 'a', who: 'homme_politique', x: 112, n: 2, gap: 60, skin: 'clair', pose: 'debout', mood: 'triste', face: 1 },
        { id: 'h', who: 'homme_politique', x: 300, skin: 'tres_clair', pose: 'montre', mood: 'determine', face: -1, say: 'C’est ma dernière demande.' },
        { id: 's', who: 'soldat_allemand', x: 352, pose: 'debout', mood: 'determine', face: -1, y: -6 },
      ] },
    }),
    q(0),
    say('Et les **États-Unis** ? De l’autre côté de l’océan, ils ferment leur porte. Depuis la crise de **1929**, ils ne veulent plus se mêler des affaires du monde.', {
      date: 'Depuis 1929', top: 'Le repli américain',
      map: { id: 'atlantique', view: { see: [[-100, 56], [20, 26]] }, fill: { bleu: 'USA', gris: 'DEU AUT', vert: 'ITA' }, names: [[[-94, 40], 'États-Unis', 'bleu'], [[11, 50.6], 'Allemagne', 'nuit']], lines: [[[[-44, 58], [-42, 44], [-46, 24]], 'bleu', 'on reste chez soi']] },
    }),
    say('Ils n’ont même pas rejoint la **SDN**, l’organisation chargée de la paix. Sans eux, elle proteste… et personne ne l’écoute.', {
      top: 'Une SDN trop faible',
      scene: { decor: 'assemblee', props: [['tribune', 200], ['chaise', 318]], actors: [{ id: 'a', who: 'homme_politique', x: 200, y: -8, skin: 'tres_clair', pose: 'parle', mood: 'triste', face: 1, say: 'Nous condamnons cette attaque…' }] },
    }),
    q(1),
    q(5),
    say('Reste l’**URSS** de Staline. Elle est grande, elle a une armée. Mais elle est **communiste**, et les Occidentaux **se méfient** d’elle.', {
      date: null, top: 'La méfiance envers l’URSS',
      scene: { decor: 'salle', props: [['drapeau:FRA', 52], ['drapeau:URS', 322]], actors: [
        { id: 'a', who: 'homme_politique', x: 126, from: 176, skin: 'tres_clair', pose: 'reflechit', mood: 'determine', face: 1, say: 'Un communiste ? Je n’ai pas confiance.' },
        { id: 'b', who: 'homme_politique', x: 278, skin: 'tres_clair', pose: 'salue', mood: 'surpris', face: -1 },
      ] },
    }),
    q(2),
    say('Fais le compte : les démocraties ne réagissent pas, l’Amérique se replie, l’URSS est tenue à l’écart. Il n’y a **pas de front uni**.', {
      top: 'Chacun dans son coin',
      boxes: { rows: [[['Démocraties d’Europe', 'sans réaction', 'bleu'], ['États-Unis', 'repliés chez eux', 'violet'], ['URSS', 'tenue à l’écart', 'rouge']], [['Pas de front uni', 'contre les régimes fascistes', 'nuit']]], links: [[0, 3], [1, 3], [2, 3]] },
    }),
    q(3),
    tap('Touche le pays tenu à l’écart parce qu’il est **communiste**.', [[37.6, 55.7], 'l’URSS'], [[[2.6, 47], 'la France'], [[12.6, 42.6], 'l’Italie'], [[-1.6, 52.6], 'le Royaume-Uni']], { top: 'Quel pays ?', map: { id: 'europe', view: 'auto', clear: 'tout', note: TODAY, fill: {} } }),
    say('Hitler comprend vite. Il avance d’un pas : rien. Encore un pas : toujours rien. Alors il **continue**, et il **prospère**.', {
      date: '1936-1939', top: 'Un pas après l’autre',
      years: { marks: [['Mars 1936', 'Rhénanie : aucune réaction', 'orange'], ['Mars 1938', 'Autriche : aucune réaction', 'orange'], ['Oct. 1938', 'Sudètes : on le laisse faire', 'rouge'], ['Sept. 1939', 'Pologne : la guerre éclate', 'nuit']] },
    }),
    say('Mais attention : la passivité n’est **pas la seule cause** de la guerre. Elle a surtout laissé le champ libre aux dictateurs.', {
      date: null, top: 'Plusieurs causes',
      boxes: { rows: [[['Rejet de Versailles', undefined, 'orange'], ['Crise de 1929', undefined, 'violet']], [['Annexions', undefined, 'rouge'], ['Passivité', 'elle laisse faire', 'bleu']]], hi: 3 },
    }),
    q(4),
  ],
  keep: [
    ['Passivité', 'les démocraties restent sans réaction', 'bleu'],
    ['États-Unis', 'repliés depuis 1929, absents de la SDN', 'violet'],
    ['URSS', 'tenue à l’écart, à cause du communisme', 'rouge'],
    ['Résultat', 'aucun front uni contre les régimes fascistes', 'orange'],
    ['Piège', 'c’est une cause parmi d’autres, pas la seule', 'gris'],
  ],
});
