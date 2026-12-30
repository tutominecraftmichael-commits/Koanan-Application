import { AOF, TODAY } from '../sets';
import { lesson, q, say, tap } from '../types';

export default lesson({
  title: 'De la loi-cadre à l’indépendance',
  question: 'Comment la Côte d’Ivoire est-elle devenue indépendante en quatre ans ?',
  beats: [
    say('En 1956, la Côte d’Ivoire est encore une **colonie** française. Avec ses voisins, elle forme l’AOF, dirigée depuis Dakar.', {
      date: '1956', top: 'L’Afrique occidentale française',
      map: { id: 'ouest', view: [null, 1], note: TODAY, fill: { bleu: AOF }, pins: [['dakar', 'Dakar', 'bleu', 'etoile'], ['abidjan', 'Abidjan', 'orange']] },
    }),
    say('Le **23 juin 1956**, à Paris, le ministre **Gaston Defferre** fait passer la **loi-cadre** : plus d’autonomie politique et administrative pour les colonies.', {
      date: '23 juin 1956', top: 'La loi-cadre',
      scene: { decor: 'assemblee', props: [['drapeau:FRA', 74], ['tribune', 200]], actors: [{ id: 'd', who: 'homme_politique', x: 200, y: -8, skin: 'tres_clair', pose: 'parle', mood: 'determine', face: 1, say: 'Les colonies doivent mieux se gérer elles-mêmes.' }] },
    }),
    q(0),
    say('Dans les villages, une chose change tout de suite : **tout le monde vote**, et chaque voix compte pareil. C’est le suffrage universel, en **collège unique**.', {
      date: '1957', top: 'Tout le monde vote',
      scene: { decor: 'village', props: [['urne', 214]], actors: [
        { id: 'c', who: 'chef_traditionnel', x: 292, pose: 'debout', mood: 'content', face: -1 },
        { id: 'v', who: 'villageoise', x: 150, from: 20, pose: 'joie', mood: 'content', face: 1, say: 'Ma voix compte aussi !' },
        { id: 'p', who: 'paysan', x: 92, from: -20, pose: 'debout', mood: 'content', face: 1 },
        { id: 'o', who: 'ouvrier', x: 46, from: -60, pose: 'debout', mood: 'content', face: 1 },
      ] },
    }),
    say('Un **conseil de gouvernement** dirige le territoire. Le gouverneur le préside, et le chef du parti qui a gagné les élections est son **vice-président**.', {
      top: 'Le conseil de gouvernement',
      boxes: { rows: [[['Conseil de gouvernement', 'il dirige le territoire', 'violet']], [['Président', 'le gouverneur français', 'bleu'], ['Vice-président', 'le chef du parti majoritaire', 'orange']]], links: [[0, 1], [0, 2]] },
    }),
    q(1),
    say('En **1958**, De Gaulle revient au pouvoir. Il propose la **Communauté** : les colonies deviennent des **républiques autonomes**.', {
      date: '1958', top: 'La Communauté franco-africaine',
      scene: { decor: 'ville', props: [['drapeau:FRA', 52], ['tribune', 116]], actors: [
        { id: 'g', who: 'homme_politique', x: 116, y: -8, skin: 'tres_clair', pose: 'parle', mood: 'determine', face: 1, say: 'Voulez-vous de la Communauté ?' },
        { id: 'a', who: 'homme_politique', x: 226, pose: 'reflechit', mood: 'neutre', face: -1 },
        { id: 'b', who: 'commercante', x: 280, pose: 'debout', mood: 'neutre', face: -1 },
        { id: 'c', who: 'enseignant', x: 334, pose: 'reflechit', mood: 'neutre', face: -1 },
      ] },
    }),
    say('Autonomes, mais pas libres : la France **garde** le plus important.', {
      top: 'Qui décide de quoi ?',
      versus: { a: { title: 'La république autonome', tone: 'orange', rows: ['ses affaires locales', 'ses élections', 'son gouvernement'] }, b: { title: 'La France garde', tone: 'bleu', rows: ['l’armée', 'la monnaie, la justice', 'la politique extérieure'] } },
    }),
    q(2),
    say('Le **28 septembre 1958**, on vote. Tous les territoires disent **oui**, sauf un : la **Guinée** de Sékou Touré dit **non**.', {
      date: '28 septembre 1958', top: 'Le référendum',
      map: { id: 'ouest', view: [null, 1], clear: 'tout', note: TODAY, fill: { vert: AOF, rouge: 'GIN' }, legend: [['vert', 'oui'], ['rouge', 'non']], pins: [['conakry', 'Conakry : non', 'rouge']], names: [[[-5.6, 7.6], 'oui', 'vert'], [[-3.2, 17], 'oui', 'vert'], [[-14.8, 15], 'oui', 'vert'], [[8.6, 17], 'oui', 'vert']] },
    }),
    say('Quatre jours après, le **2 octobre 1958**, la Guinée est **indépendante**. La France lui coupe aussitôt toute aide.', {
      date: '2 octobre 1958', top: 'La Guinée, seule et libre',
      scene: { decor: 'ville', props: [['drapeau:GIN', 60]], actors: [
        { id: 's', who: 'homme_politique', x: 130, pose: 'joie', mood: 'determine', face: 1, say: 'Nous choisissons la liberté !' },
        { id: 'a', who: 'villageoise', x: 212, from: 320, pose: 'joie', mood: 'content', face: -1 },
        { id: 'b', who: 'paysan', x: 262, from: 370, pose: 'joie', mood: 'content', face: -1 },
        { id: 'c', who: 'eleve_garcon', x: 312, from: 420, pose: 'joie', mood: 'content', face: -1 },
      ] },
    }),
    q(3),
    say('Les chefs africains ne sont pas d’accord entre eux. Au Sénégal, **Senghor** veut de grandes **fédérations** : rester unis pour être forts.', {
      date: '1959', top: 'Fédéralistes et territorialistes',
      map: { id: 'ouest', view: 'auto', clear: 'tout', note: TODAY, fill: { violet: 'SEN MLI', orange: 'CIV' }, pins: [['dakar', 'Senghor', 'violet'], ['bamako', 'Fédération du Mali, 1959', 'violet'], ['abidjan', 'Houphouët-Boigny', 'orange']], lines: [[['dakar', 'bamako'], 'violet']] },
    }),
    say('En Côte d’Ivoire, **Houphouët-Boigny** veut que chaque territoire avance **séparément** avec la France : on dit qu’il est **territorialiste**.', {
      versus: { a: { title: 'Fédéralistes', tone: 'violet', rows: ['Senghor', 'de grandes fédérations', 'exemple : le Mali, 1959'] }, b: { title: 'Territorialistes', tone: 'orange', rows: ['Houphouët-Boigny', 'chaque territoire à part', 'en lien avec la France'] } },
    }),
    q(4),
    say('Divisée, la Communauté ne tient pas. En **1960**, les colonies françaises deviennent **indépendantes** les unes après les autres.', {
      date: '1960', top: 'L’année des indépendances',
      map: { id: 'afrique', view: [[6, 8], 1.7], clear: 'tout', note: TODAY, fill: { vert: 'CMR TGO SEN MLI MDG BEN NER BFA CIV TCD CAF COG GAB' }, pins: [['abidjan', 'Côte d’Ivoire', 'orange']] },
    }),
    say('À Abidjan, dans la nuit du **7 août 1960**, Félix Houphouët-Boigny proclame l’indépendance. Il devient le premier **président**.', {
      date: '7 août 1960', top: 'La Côte d’Ivoire indépendante',
      scene: { decor: 'ville', time: 'nuit', props: [['drapeau:CIV', 60], ['tribune', 132]], actors: [
        { id: 'h', who: 'homme_politique', x: 132, y: -8, pose: 'parle', mood: 'content', face: 1, say: 'La Côte d’Ivoire est indépendante !' },
        { id: 'a', who: 'commercante', x: 216, from: 340, pose: 'joie', mood: 'content', face: -1 },
        { id: 'b', who: 'eleve_garcon', x: 262, from: 380, pose: 'joie', mood: 'content', face: -1 },
        { id: 'c', who: 'villageoise', x: 308, from: 420, pose: 'joie', mood: 'content', face: -1 },
        { id: 'd', who: 'ouvrier', x: 352, from: 460, pose: 'joie', mood: 'content', face: -1 },
      ] },
    }),
    q(5),
    tap('Un seul pays d’AOF a dit **non** à De Gaulle en 1958. Touche-le.', [[-10.8, 10.4], 'la Guinée'], [[[-5.4, 7.4], 'la Côte d’Ivoire'], [[-14.6, 14.8], 'le Sénégal'], [[8.4, 17], 'le Niger']], { date: '1958', top: 'Le pays du non', map: { id: 'ouest', view: [null, 1], clear: 'tout', note: TODAY, fill: { bleu: AOF } } }),
  ],
  keep: [
    ['23 juin 1956', 'loi-cadre Defferre : plus d’autonomie', 'bleu'],
    ['1958', 'la Communauté : des républiques autonomes', 'violet'],
    ['Guinée', 'non le 28 septembre, indépendante le 2 octobre 1958', 'rouge'],
    ['Houphouët', 'territorialiste ; Senghor, fédéraliste', 'orange'],
    ['7 août 1960', 'indépendance de la Côte d’Ivoire', 'vert'],
  ],
});
