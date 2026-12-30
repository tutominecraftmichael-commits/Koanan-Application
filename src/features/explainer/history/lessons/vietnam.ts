import { lesson, q, say, type Spot } from '../types';

const NORD: Spot[] = [[102.2, 22.4], [103.6, 22.7], [105.3, 23.3], [106.7, 22.6], [108, 21.5], [106.7, 20.6], [105.8, 19.2], [106.5, 17.9], [107.1, 17], [106.6, 17], [105.3, 18.4], [104, 19.4], [104.4, 20.5], [102.9, 21]];
const SUD: Spot[] = [[106.6, 17], [107.1, 17], [108.3, 16.1], [109, 14.5], [109.4, 12.6], [108.9, 11.3], [107, 10.4], [105.5, 8.7], [104.7, 10.2], [106, 11.2], [107.4, 12.3], [107.5, 14.6], [106.8, 16.4]];
const DIX_SEPT: Spot[] = [[105.9, 17], [108.2, 17]];

export default lesson({
  title: 'La guerre du Vietnam',
  question: 'Comment la plus grande armée du monde a-t-elle perdu ?',
  beats: [
    say('En **1954**, le Vietnam se bat depuis 8 ans pour sortir de la colonisation. À **Dien Bien Phu**, l’armée française est battue.', {
      date: '1954', top: 'La fin de l’Indochine française',
      map: { id: 'indochine', view: 'auto', fill: { orange: 'VNM' }, pins: [['dienBienPhu', 'Dien Bien Phu', 'rouge'], ['hanoi', 'Hanoï', 'orange'], ['hue', 'Hué', 'orange']], boom: ['dienBienPhu'], names: [[[103.6, 18.6], 'Laos']] },
    }),
    say('À **Genève**, on signe la paix. Le Vietnam est indépendant, mais **coupé en deux** au **17e parallèle**.', {
      date: '21 juillet 1954', top: 'Les accords de Genève',
      map: { view: 'auto', clear: 'tout', areas: [[NORD, 'rouge', 'Nord'], [SUD, 'bleu', 'Sud']], lines: [[DIX_SEPT, 'nuit', '17e parallèle']], pins: [['hanoi', 'Hanoï', 'rouge'], ['saigon', 'Saïgon', 'bleu']] },
    }),
    q(0),
    say('Au Nord, **Hô Chi Minh** et les communistes. Au Sud, **Ngô Dinh Diem**, soutenu par les Américains, refuse les élections promises.', {
      date: '1955', top: 'Deux Vietnam, deux chefs',
      scene: { decor: 'salle', props: [['drapeau:VNM', 48], ['drapeau:VSU', 304]], actors: [
        { id: 'h', who: 'ecrivain', x: 128, skin: 'clair', pose: 'debout', mood: 'determine', face: -1 },
        { id: 'd', who: 'homme_politique', x: 268, skin: 'clair', pose: 'montre', mood: 'determine', face: 1, say: 'Pas d’élections !' },
      ] },
    }),
    say('En **décembre 1960**, les opposants du Sud créent le **FNL**. Ils se cachent dans la forêt et attaquent par surprise.', {
      date: 'Décembre 1960', top: 'Le FNL dans la forêt',
      scene: { decor: 'foret', actors: [{ id: 'f', who: 'combattant_asie', x: 200, from: 20, n: 4, gap: 48, pose: 'debout', mood: 'determine', face: 1 }] },
    }),
    q(1),
    say('En **août 1964**, un incident entre navires dans le **golfe du Tonkin** sert de prétexte : les États-Unis entrent en guerre.', {
      date: 'Août 1964', top: 'Le prétexte',
      map: { view: 'auto', clear: true, areas: [[NORD, 'rouge'], [SUD, 'bleu']], pins: [['saigon', 'Saïgon', 'bleu'], ['hanoi', 'Hanoï', 'rouge']], names: [[[108.9, 19.4], 'golfe du Tonkin', 'nuit']], boom: ['tonkin'], routes: [{ via: [[112, 14], [109.5, 17.5], 'tonkin'], tone: 'bleu', by: 'navire', n: 1 }] },
    }),
    say('C’est l’**escalade** : 23 000 soldats américains en 1965… et **545 000** en 1969.', {
      date: '1965-1969', top: 'L’escalade américaine',
      chart: { kind: 'barres', title: 'Soldats américains au Vietnam', data: [['1965', 23000], ['1969', 545000, 'rouge']] },
    }),
    q(2),
    say('En **janvier 1968**, pendant la fête du **Têt**, le FNL et le Nord attaquent d’un coup toutes les grandes villes du Sud.', {
      date: 'Janvier 1968', top: 'L’offensive du Têt',
      map: { id: 'indochine', view: 'auto', clear: true, areas: [[NORD, 'rouge'], [SUD, 'bleu']], pins: [['saigon', 'Saïgon', 'bleu'], ['hue', 'Hué', 'bleu'], [[108.2, 16.05], 'Da Nang', 'bleu'], [[109.2, 13.8], 'Quy Nhon', 'bleu']], boom: ['saigon', 'hue', [108.2, 16.05], [109.2, 13.8]] },
    }),
    say('Aux États-Unis, la télévision montre tout. Beaucoup d’Américains ne veulent plus de cette guerre.', {
      top: 'L’opinion américaine change',
      scene: { decor: 'ville', props: [['drapeau:USA', 340]], actors: [
        { id: 'a', who: 'eleve_fille', x: 90, from: -20, skin: 'tres_clair', pose: 'joie', mood: 'determine', face: 1 },
        { id: 'b', who: 'eleve_garcon', x: 146, from: 20, skin: 'brun', pose: 'joie', mood: 'determine', face: 1, say: 'Ramenez nos soldats !' },
        { id: 'c', who: 'enseignant', x: 214, from: 60, skin: 'clair', pose: 'salue', mood: 'determine', face: 1 },
        { id: 'd', who: 'femme_politique', x: 270, from: 100, skin: 'moyen', pose: 'joie', mood: 'determine', face: 1 },
      ] },
    }),
    say('Le président **Nixon** choisit la **vietnamisation** : l’armée du Sud se bat, et les Américains **rentrent** peu à peu.', {
      date: '1969-1972', top: 'Les Américains partent',
      chart: { kind: 'barres', title: 'Soldats américains au Vietnam', data: [['1965', 23000], ['Avril 1969', 543000, 'rouge'], ['Mai 1972', 69000]] },
    }),
    q(3),
    say('Après 5 ans de discussions, la paix est signée à **Paris** le **27 janvier 1973**. Les Américains ont **60 jours** pour partir.', {
      date: '27 janvier 1973', top: 'Les accords de Paris',
      scene: { decor: 'salle', props: [['drapeau:USA', 34], ['table', 200], ['drapeau:VNM', 318]], actors: [
        { id: 'us', who: 'homme_politique', x: 112, skin: 'tres_clair', pose: 'ecrit', face: 1 },
        { id: 'vn', who: 'homme_politique', x: 288, skin: 'clair', pose: 'ecrit', face: -1 },
      ] },
    }),
    q(4),
    say('Sans les Américains, le Sud s’effondre. Le **30 avril 1975**, les chars du Nord entrent dans **Saïgon**.', {
      date: '30 avril 1975', top: 'La chute de Saïgon',
      map: { id: 'indochine', view: 'auto', clear: true, areas: [[NORD, 'rouge'], [SUD, 'bleu']], pins: [['hanoi', 'Hanoï', 'rouge'], ['saigon', 'Saïgon', 'rouge']], boom: ['saigon'], routes: [{ via: ['hanoi', [106, 18], [107.6, 15], [107.4, 12.5], 'saigon'], tone: 'rouge', by: 'char' }] },
    }),
    q(5),
    say('Le Vietnam est réuni en 1976, mais **ruiné** : des centaines de milliers de morts. Environ 56 000 Américains sont morts eux aussi.', {
      date: '1976', top: 'Un seul Vietnam',
      map: { view: 'auto', clear: 'tout', fill: { rouge: 'VNM' }, pins: [['hanoi', 'Hanoï, la capitale', 'rouge', 'etoile'], ['saigon', 'Saïgon', 'rouge']] },
    }),
  ],
  keep: [
    ['1954', 'Genève : le pays coupé au 17e parallèle', 'violet'],
    ['1964', 'golfe du Tonkin : les États-Unis entrent en guerre', 'bleu'],
    ['1968', 'offensive du Têt', 'orange'],
    ['1973', 'accords de Paris : les Américains partent', 'bleu'],
    ['30 avril 1975', 'chute de Saïgon, victoire du Nord', 'rouge'],
  ],
});
