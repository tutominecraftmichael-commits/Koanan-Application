import { COLONIES, TODAY, TOUTE_AFRIQUE } from '../sets';
import { lesson, q, say, type Spot } from '../types';

const AKAN: Spot[] = [[-5.4, 8.1], [-3.6, 8.4], [-1.2, 7.9], [-0.2, 6.4], [-1.2, 5.1], [-3, 5.2], [-4.6, 5.5], [-5.6, 6.6]];

export default lesson({
  title: 'Les conséquences du Congrès de Berlin',
  question: 'Que devient l’Afrique après 1885 ?',
  beats: [
    say('En 1885, les Européens tiennent surtout des **ports** et des bouts de **côte**. L’intérieur reste aux royaumes africains.', {
      date: '1885', top: 'Avant la ruée',
      map: { id: 'afrique', view: { see: TOUTE_AFRIQUE }, note: TODAY, pins: [['dakar', 'Dakar', 'bleu'], ['alger', 'Alger', 'bleu'], ['lagos', 'Lagos', 'rose'], ['luanda', 'Luanda', 'vert'], ['leCap', 'Le Cap', 'rose'], ['maputo', 'Lourenço Marques', 'vert']] },
    }),
    say('Mais Berlin a dit : un territoire est à celui qui l’**occupe vraiment**. Alors tous se précipitent vers l’intérieur.', {
      date: '1885-1914', top: 'La ruée vers l’intérieur',
      map: { clear: true, routes: [
        { via: ['dakar', [-4, 15], 'tchad'], tone: 'bleu', by: 'soldats', n: 1 },
        { via: ['leCap', [26, -20], [30, -10]], tone: 'rose', by: 'soldats', n: 1 },
        { via: ['leCaire', 'khartoum', [32, 4]], tone: 'rose', by: 'soldats', n: 1 },
        { via: ['luanda', [22, -12]], tone: 'vert', by: 'soldats', n: 1 },
        { via: [[39, -7], [30.5, -4]], tone: 'gris', by: 'soldats', n: 1 },
      ] },
    }),
    say('On dirait une course où le premier arrivé gagne : c’est la **course au clocher**, en anglais **scramble**.', {
      scene: { decor: 'savane', props: [['drapeau:FRA', 330], ['drapeau:GBR', 60]], actors: [
        { id: 'f', who: 'soldat_colonial', x: 262, from: 60, pose: 'court', mood: 'determine', face: 1, skin: 'tres_clair', say: 'Vite, avant les Anglais !' },
        { id: 'e', who: 'explorateur', x: 130, from: 340, pose: 'court', mood: 'determine', face: -1, skin: 'tres_clair' },
      ] },
    }),
    q(0),
    say('Trente ans plus tard, regarde la carte : presque toute l’Afrique est **partagée**. Seuls l’**Éthiopie** et le **Liberia** restent libres.', {
      date: 'Vers 1914', top: 'L’Afrique découpée',
      map: { id: 'afrique', view: { see: TOUTE_AFRIQUE }, clear: 'tout', note: TODAY, fill: COLONIES, legend: [['bleu', 'France'], ['rose', 'Royaume-Uni'], ['gris', 'Allemagne'], ['jaune', 'Belgique'], ['vert', 'Portugal'], ['violet', 'Italie']], pins: [['addisAbeba', 'Éthiopie', 'nuit'], ['monrovia', 'Liberia', 'nuit']] },
    }),
    say('Ce morcellement en petits territoires s’appelle la **balkanisation**.'),
    q(1),
    say('Les frontières sont tracées en Europe, sans demander l’avis des habitants. Elles **coupent des peuples** en deux.', {
      top: 'Des peuples séparés',
      map: { id: 'ouest', view: [[-2.6, 7], 3.2], clear: 'tout', note: TODAY, fill: { bleu: 'CIV', rose: 'GHA' }, areas: [[AKAN, 'orange']], names: [[[-3, 6.7], 'pays akan', 'orange'], [[-6.6, 9], 'Côte d’Ivoire', 'bleu'], [[-0.9, 9.4], 'Ghana', 'rose']] },
    }),
    say('Le congrès a donc servi le **partage** de l’Afrique et la **domination de l’Europe**. Pas le développement du continent.', {
      scene: { decor: 'quai', props: [['sacs', 92], ['caisses', 150]], actors: [
        { id: 'o', who: 'ouvrier', x: 206, from: 40, n: 2, gap: 40, pose: 'triste', mood: 'triste', face: 1 },
        { id: 'c', who: 'colon_europeen', x: 46, pose: 'montre', mood: 'determine', face: 1, say: 'Tout part en Europe.' },
      ] },
    }),
    q(2),
    say('Souviens-toi de la table de Berlin : **14 nations** étaient là. Aucun État, aucun royaume africain n’y était invité.', {
      date: '1884-1885', top: 'Un congrès sans l’Afrique',
      scene: { decor: 'salle', props: [['drapeau:KAI', 34], ['table', 200, 1.25], ['globe', 200, 0.8, -36], ['drapeau:FRA', 326]], actors: [
        { id: 'a', who: 'homme_politique', x: 92, skin: 'tres_clair', pose: 'montre', mood: 'determine', face: 1 },
        { id: 'b', who: 'colon_europeen', x: 134, skin: 'tres_clair', pose: 'debout', face: 1, y: -10 },
        { id: 'c', who: 'homme_politique', x: 268, skin: 'tres_clair', pose: 'reflechit', face: -1, y: -10 },
        { id: 'd', who: 'explorateur', x: 308, skin: 'tres_clair', pose: 'debout', face: -1 },
      ] },
    }),
    q(5),
    say('Mais les Africains ne se laissent pas faire. Partout, des chefs courageux organisent la **résistance**.', {
      date: '1885-1914', top: 'Les grands résistants',
      map: { id: 'afrique', view: { see: TOUTE_AFRIQUE }, clear: 'tout', note: TODAY, pins: [['bissandougou', 'Samory Touré', 'rouge', 'epee'], [[2, 7.2], 'Béhanzin', 'rouge', 'epee'], ['adoua', 'Ménélik II', 'rouge', 'epee'], [[37, -9], 'Maji-Maji', 'rouge', 'epee']] },
    }),
    say('Ils défendent leur terre, leur foi et leurs coutumes, que la colonisation remet en cause.', {
      scene: { decor: 'savane', props: [['case', 60]], actors: [
        { id: 'r', who: 'roi_africain', x: 150, pose: 'parle', mood: 'determine', face: 1, say: 'Cette terre est la nôtre !' },
        { id: 'g', who: 'combattant', x: 230, from: 420, n: 3, gap: 44, pose: 'debout', mood: 'determine', face: -1 },
      ] },
    }),
    q(3),
    q(4),
  ],
  keep: [
    ['Course au clocher', 'la ruée coloniale, ou scramble', 'bleu'],
    ['Balkanisation', 'l’Afrique morcelée, des peuples séparés', 'orange'],
    ['14 nations', 'et aucun Africain invité', 'gris'],
    ['Domination', 'partage de l’Afrique, suprématie de l’Europe', 'violet'],
    ['Réaction', 'des résistances partout', 'rouge'],
  ],
});
