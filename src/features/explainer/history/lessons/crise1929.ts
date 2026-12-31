import { lesson, q, say, tap } from '../types';

export default lesson({
  title: 'La crise de 1929 et l’arrivée d’Hitler',
  question: 'Comment une crise à New York a-t-elle porté Hitler au pouvoir ?',
  beats: [
    say('**24 octobre 1929**, à la Bourse de **New York**. Tout le monde veut vendre en même temps, et personne ne veut acheter.', {
      date: '24 octobre 1929', top: 'La Bourse de New York',
      scene: { decor: 'salle', props: [['drapeau:USA', 330]], actors: [
        { id: 'a', who: 'homme_politique', x: 78, skin: 'tres_clair', pose: 'court', mood: 'surpris', face: 1 },
        { id: 'b', who: 'homme_politique', x: 150, skin: 'clair', pose: 'joie', mood: 'surpris', face: 1, say: 'Vendez ! Vendez tout !' },
        { id: 'c', who: 'ecrivain', x: 220, skin: 'tres_clair', pose: 'triste', mood: 'triste', face: -1 },
        { id: 'd', who: 'homme_politique', x: 280, skin: 'tres_clair', pose: 'court', mood: 'surpris', face: -1 },
      ] },
    }),
    say('Les prix **s’effondrent**. Des gens riches le matin sont ruinés le soir. C’est le **crash boursier**.', {
      top: 'Le crash boursier',
      chart: { kind: 'courbe', title: 'Valeur de la Bourse américaine (indice)', tone: 'rouge', data: [['Sept. 1929', 381], ['Nov. 1929', 199], ['Juil. 1932', 41]] },
    }),
    q(0),
    say('Les banques américaines manquent d’argent. Alors elles **reprennent** celui qu’elles avaient prêté à l’Europe : c’est le **retrait des capitaux**.', {
      date: 'Après 1929', top: 'L’argent repart en Amérique',
      map: { id: 'atlantique', view: { see: [[-82, 58], [22, 34]] }, fill: { bleu: 'USA', orange: 'DEU GBR FRA AUT ITA' }, pins: [['newYork', 'New York', 'bleu'], ['berlin', 'Berlin', 'orange'], ['londres', 'Londres', 'orange']], routes: [{ via: ['berlin', [-20, 47], 'newYork'], tone: 'rouge', by: 'argent', n: 3 }, { via: ['londres', [-30, 53], 'newYork'], tone: 'rouge', by: 'argent' }] },
    }),
    q(1),
    say('L’**Allemagne** vivait de cet argent. Ses usines ferment. **Six millions** de personnes se retrouvent au **chômage**.', {
      date: 'Vers 1932', top: 'L’Allemagne sans travail',
      scene: { decor: 'usine', actors: [
        { id: 'a', who: 'ouvrier', x: 180, n: 3, gap: 48, from: 320, skin: 'tres_clair', pose: 'triste', mood: 'triste', face: -1 },
        { id: 'b', who: 'ouvrier', x: 306, skin: 'tres_clair', pose: 'triste', mood: 'triste', face: -1, say: 'L’usine a fermé…' },
      ] },
    }),
    q(2),
    say('Dans la rue, des familles font la queue pour un bol de soupe. Les gens ont **faim**. Ils ont **peur** de demain.', {
      top: 'La queue pour la soupe',
      scene: { decor: 'rue', time: 'soir', props: [['marmite', 316]], actors: [
        { id: 's', who: 'femme_politique', x: 352, skin: 'tres_clair', pose: 'debout', mood: 'neutre', face: -1, y: -8 },
        { id: 'a', who: 'ouvrier', x: 250, skin: 'tres_clair', pose: 'triste', mood: 'triste', face: 1 },
        { id: 'b', who: 'villageoise', x: 204, skin: 'tres_clair', pose: 'triste', mood: 'triste', face: 1 },
        { id: 'c', who: 'enfant', x: 168, skin: 'tres_clair', child: true, pose: 'debout', mood: 'triste', face: 1 },
        { id: 'd', who: 'paysan', x: 118, skin: 'tres_clair', pose: 'triste', mood: 'triste', face: 1 },
      ] },
    }),
    say('**Hitler** en profite. Il accuse de faux coupables, surtout les Juifs, et il promet du travail et du pain. Beaucoup de gens désespérés le croient.', {
      top: 'Hitler profite de la crise',
      scene: { decor: 'rue', time: 'soir', out: ['s', 'a', 'b', 'c', 'd'], props: [['tribune', 292]], actors: [
        { id: 'h', who: 'homme_politique', x: 292, y: -8, skin: 'tres_clair', pose: 'montre', mood: 'determine', face: -1, say: 'Du travail et du pain !' },
        { id: 'f', who: 'ouvrier', x: 130, n: 4, gap: 38, skin: 'tres_clair', pose: 'debout', mood: 'surpris', face: 1 },
      ] },
    }),
    say('Aux élections, son parti fait un bond : de 12 à **107 sièges** de députés. Le parti **nazi** devient impossible à ignorer.', {
      date: '1930', top: 'La percée du parti nazi',
      chart: { kind: 'barres', title: 'Sièges du parti nazi au parlement', data: [['1928', 12, 'gris'], ['1930', 107, 'rouge']] },
    }),
    q(5),
    say('Le **30 janvier 1933**, Hitler est nommé **chancelier**, le chef du gouvernement. Il arrive au pouvoir **sans coup d’État**.', {
      date: '30 janvier 1933', top: 'Hitler chancelier',
      scene: { decor: 'bureau', props: [['table', 200]], actors: [
        { id: 'p', who: 'homme_politique', x: 112, skin: 'tres_clair', pose: 'montre', mood: 'neutre', face: 1, say: 'Je vous nomme chancelier.' },
        { id: 'h', who: 'homme_politique', x: 284, from: 400, skin: 'tres_clair', pose: 'debout', mood: 'content', face: -1 },
      ] },
    }),
    q(3),
    say('Puis il ferme la porte derrière lui : plus d’autres partis, plus de presse libre. Un seul chef contrôle **tout** : c’est un régime **totalitaire**.', {
      date: '1933', top: 'Un régime totalitaire',
      boxes: { rows: [[['Un seul chef', 'on doit lui obéir', 'rouge'], ['Un seul parti', 'les autres sont interdits', 'nuit']], [['La presse contrôlée', 'on ne critique plus', 'orange'], ['La police partout', 'les opposants arrêtés', 'violet']]] },
    }),
    tap('Touche la ville où la crise a **commencé**.', ['newYork', 'New York'], [['berlin', 'Berlin'], ['madrid', 'Madrid'], ['dakar', 'Dakar']], { date: null, top: 'Le point de départ', map: { id: 'atlantique', view: 'auto', clear: 'tout' } }),
    say('Le piège : croire que cette crise est seulement **américaine**. Partie de New York, elle fait tomber toute l’Europe, comme des dominos.', {
      top: 'De New York à Berlin',
      boxes: { rows: [[['Crash à New York', '24 octobre 1929', 'bleu'], ['Capitaux retirés', 'd’Europe', 'orange']], [['6 millions de chômeurs', 'en Allemagne', 'rouge'], ['Hitler au pouvoir', '30 janvier 1933', 'nuit']]], links: [[0, 1], [1, 2], [2, 3]] },
    }),
    q(4),
  ],
  keep: [
    ['24 octobre 1929', 'crash boursier à New York', 'bleu'],
    ['Capitaux', 'l’Amérique retire son argent d’Europe', 'orange'],
    ['6 millions', 'de chômeurs en Allemagne', 'rouge'],
    ['107 sièges', 'la percée du parti nazi aux élections', 'violet'],
    ['30 janvier 1933', 'Hitler, nommé chancelier, arrive au pouvoir', 'gris'],
  ],
});
