import { TODAY } from '../sets';
import { lesson, q, say } from '../types';

export default lesson({
  title: 'La guerre d’Algérie',
  question: 'Comment les Algériens ont-ils arraché leur indépendance ?',
  beats: [
    say('En 1954, l’Algérie est française depuis plus de cent ans. Environ un million d’Européens y vivent. Les Algériens, eux, n’ont pas les mêmes droits.', {
      date: '1954', top: 'L’Algérie coloniale',
      map: { id: 'mediterranee', view: 'auto', note: TODAY, fill: { orange: 'DZA', bleu: 'FRA' }, pins: [['alger', 'Alger', 'orange'], ['paris', 'Paris', 'bleu'], ['oran', 'Oran', 'orange'], ['constantine', 'Constantine', 'orange']] },
    }),
    say('Dans la nuit du **31 octobre au 1er novembre 1954**, des bombes explosent dans toute l’Algérie. C’est la **Toussaint rouge**.', {
      date: 'Nuit du 1er novembre 1954', top: 'La Toussaint rouge',
      map: { view: 'auto', clear: true, pins: [['alger', 'Alger', 'orange'], ['oran', 'Oran', 'orange'], ['constantine', 'Constantine', 'orange'], [[6.3, 35.1], 'Aurès', 'orange']], boom: ['alger', 'oran', 'constantine', [6.3, 35.1], [4.2, 36.5]] },
    }),
    say('Un parti encore inconnu dit pourquoi : le **FLN**, le Front de libération nationale. Il veut l’**indépendance**.', {
      scene: { decor: 'desert', time: 'nuit', props: [['montagne', 330], ['feu', 200, 0.8]], actors: [
        { id: 'a', who: 'combattant', x: 112, skin: 'clair', pose: 'parle', mood: 'determine', face: 1, say: 'La lutte commence cette nuit.' },
        { id: 'b', who: 'combattant', x: 262, skin: 'clair', pose: 'debout', mood: 'determine', face: -1 },
        { id: 'c', who: 'combattant', x: 306, skin: 'moyen', pose: 'debout', mood: 'determine', face: -1 },
      ] },
    }),
    q(0),
    say('L’armée du FLN s’appelle l’**ALN**. Ses combattants se cachent dans les **montagnes**, et des paysans les nourrissent.', {
      date: '1954-1958', top: 'Le maquis',
      scene: { decor: 'desert', time: 'jour', props: [['montagne', 60, 1.3], ['montagne', 350, 1.1]], actors: [
        { id: 'a', who: 'combattant', x: 230, skin: 'clair', pose: 'debout', mood: 'content', face: -1 },
        { id: 'b', who: 'combattant', x: 276, skin: 'clair', pose: 'debout', mood: 'neutre', face: -1 },
        { id: 'p', who: 'villageoise', x: 150, from: 10, skin: 'clair', pose: 'montre', mood: 'content', face: 1, say: 'Du pain pour vous.' },
      ], out: ['c'] },
    }),
    say('Les armes, elles, arrivent des pays voisins : le **Maroc**, la **Tunisie** et l’**Égypte**.', {
      top: 'Les soutiens du FLN',
      map: { id: 'mediterranee', view: 'auto', clear: true, fill: { rien: 'FRA', vert: 'MAR TUN EGY' }, names: [[[-6.4, 32.4], 'Maroc', 'vert'], [[9.6, 34.6], 'Tunisie', 'vert'], [[29.4, 27.6], 'Égypte', 'vert'], [[2.6, 31], 'Algérie', 'orange']], routes: [{ via: [[-5, 34], [1, 34.9]], tone: 'vert', by: 'camion', cargo: ['fusil'] }, { via: ['leCaire', [20, 31], [10, 33.6], [6.6, 35]], tone: 'vert', by: 'camion', cargo: ['fusil'] }] },
    }),
    q(2),
    say('La France refuse de céder. Son armée découpe le pays en carrés, et chaque carré est surveillé : c’est le **quadrillage**.', {
      top: 'La France répond par la force',
      map: { view: [[3, 34.6], 5], clear: true, fill: { rien: 'MAR TUN EGY' }, lines: [[[[-2, 33.4], [9, 33.4]], 'bleu'], [[[-2, 34.6], [9, 34.6]], 'bleu'], [[[-2, 35.8], [9, 35.8]], 'bleu'], [[[-1, 32.4], [-1, 36.6]], 'bleu'], [[[1.5, 32.4], [1.5, 37]], 'bleu'], [[[4, 32.4], [4, 37.2]], 'bleu'], [[[6.5, 32.4], [6.5, 37.2]], 'bleu']], pins: [[[0.2, 35.2], '', 'bleu', 'soldats'], [[2.7, 34], '', 'bleu', 'soldats'], [[5.2, 35.2], '', 'bleu', 'soldats']] },
    }),
    say('Des villages entiers sont vidés, et les habitants **regroupés** dans des camps. Des prisonniers sont **torturés**.', {
      scene: { decor: 'camp', props: [['barbeles', 200, 1.2]], actors: [
        { id: 'f', who: 'villageoise', x: 226, skin: 'clair', pose: 'triste', mood: 'triste', face: -1, y: -8 },
        { id: 'e', who: 'enfant', x: 264, skin: 'clair', pose: 'triste', mood: 'triste', face: -1, y: -8 },
        { id: 'h', who: 'paysan', x: 304, skin: 'clair', pose: 'triste', mood: 'triste', face: -1, y: -8 },
        { id: 's', who: 'soldat_francais', x: 84, from: 20, pose: 'debout', mood: 'determine', face: 1 },
      ] },
    }),
    say('Ces méthodes ont l’effet inverse : les nationalistes sont encore plus **déterminés**.'),
    q(3),
    say('Le **13 mai 1958**, à Alger, des Français d’Algérie se soulèvent. Ils créent un **Comité de salut public** et appellent le général **De Gaulle**.', {
      date: '13 mai 1958', top: 'À Alger',
      scene: { decor: 'ville', props: [['drapeau:FRA', 330]], actors: [
        { id: 'a', who: 'colon_europeen', x: 92, from: 0, pose: 'joie', mood: 'determine', face: 1 },
        { id: 'b', who: 'femme_politique', x: 144, from: 40, skin: 'tres_clair', pose: 'joie', mood: 'determine', face: 1, say: 'De Gaulle au pouvoir !' },
        { id: 'c', who: 'ouvrier', x: 200, from: 90, skin: 'tres_clair', pose: 'joie', mood: 'determine', face: 1 },
        { id: 's', who: 'soldat_francais', x: 278, pose: 'debout', mood: 'neutre', face: -1 },
      ] },
    }),
    q(4),
    say('De Gaulle revient au pouvoir. Le **4 juin 1958**, à Alger, devant une foule immense, il lance une phrase restée célèbre.', {
      date: '4 juin 1958', top: 'De Gaulle à Alger',
      quote: { kind: 'discours', text: 'Je vous ai compris !', who: 'Charles de Gaulle' },
    }),
    say('Chacun croit que De Gaulle lui donne raison. Pourtant, on se bat encore pendant quatre ans, avant de **négocier** à Évian, en 1962.', {
      date: '1958-1962', top: 'Vers la fin de la guerre',
      map: { id: 'mediterranee', view: 'auto', clear: 'tout', note: TODAY, fill: { orange: 'DZA', bleu: 'FRA' }, pins: [['evian', 'Évian', 'bleu'], ['alger', 'Alger', 'orange']], routes: [{ via: ['alger', 'evian'], tone: 'vert', by: 'colombe', dash: true }] },
    }),
    say('Compte : de novembre **1954** à **1962**, la guerre a duré **près de huit ans**.', {
      top: 'Une longue guerre',
      years: { marks: [['1954', 'La Toussaint rouge : la guerre commence', 'rouge'], ['1958', 'De Gaulle revient au pouvoir', 'bleu'], ['1962', 'Accords d’Évian, indépendance', 'vert']] },
    }),
    q(1),
    say('Retiens bien : l’indépendance n’a pas été **donnée**. Les Algériens l’ont **conquise**, par les armes et par la négociation.', {
      date: '1962', top: 'Une guerre de libération nationale',
      scene: { decor: 'ville', props: [['drapeau:DZA', 70], ['drapeau:DZA', 330]], actors: [
        { id: 'a', who: 'combattant', x: 126, from: 0, skin: 'clair', pose: 'joie', mood: 'content', face: 1 },
        { id: 'b', who: 'villageoise', x: 176, from: 50, skin: 'clair', pose: 'joie', mood: 'content', face: 1, say: 'Nous sommes libres !' },
        { id: 'c', who: 'paysan', x: 226, from: 380, skin: 'moyen', pose: 'joie', mood: 'content', face: -1 },
        { id: 'd', who: 'eleve_garcon', x: 276, from: 420, skin: 'clair', pose: 'joie', mood: 'content', face: -1 },
      ] },
    }),
    q(5),
  ],
  keep: [
    ['Toussaint rouge', 'nuit du 31 octobre au 1er novembre 1954', 'rouge'],
    ['Le FLN', 'aidé par le Maroc, la Tunisie et l’Égypte', 'vert'],
    ['L’armée', 'quadrillage, regroupements, torture', 'bleu'],
    ['13 mai 1958', 'Comité de salut public à Alger', 'violet'],
    ['Bilan', 'près de huit ans, une indépendance conquise', 'orange'],
  ],
});
