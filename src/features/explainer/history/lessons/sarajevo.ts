import { lesson, q, say, tap } from '../types';

const NOTE = 'Frontières d’aujourd’hui';

export default lesson({
  title: 'L’attentat de Sarajevo',
  question: 'Comment un attentat a-t-il mis l’Europe en guerre ?',
  beats: [
    say('En 1914, l’Europe est comme une **poudrière** : deux alliances se surveillent et s’arment.', {
      date: '1914', top: 'L’Europe en deux camps',
      map: {
        id: 'europe', view: [[12, 50], 1.15], note: NOTE,
        fill: { rouge: 'DEU AUT HUN CZE SVK SVN HRV BIH', bleu: 'FRA GBR IRL RUS UKR BLR LTU LVA EST FIN POL' },
        legend: [['bleu', 'France, Royaume-Uni, Russie'], ['rouge', 'Allemagne, Autriche-Hongrie']],
      },
    }),
    say('Le 28 juin 1914, l’archiduc **François Ferdinand**, héritier d’Autriche-Hongrie, visite la ville de **Sarajevo**.', {
      date: '28 juin 1914', top: 'Sarajevo',
      map: { view: [[17, 45.5], 2.7], pins: [['vienne', 'Vienne', 'rouge'], ['sarajevo', 'Sarajevo', 'rouge', 'etoile']], routes: [{ via: ['vienne', 'sarajevo'], tone: 'rouge', by: 'train', n: 1 }], fill: { orange: 'SRB' }, legend: [['rouge', 'Autriche-Hongrie'], ['orange', 'Serbie']] },
    }),
    say('L’archiduc et son épouse traversent la ville. Dans la foule, un étudiant de 19 ans les attend : **Gavrilo Princip**.', {
      top: 'Dans une rue de Sarajevo',
      scene: { decor: 'rue', actors: [
        { id: 'foule', who: 'villageoise', x: 352, skin: 'tres_clair', pose: 'salue', face: -1, k: 0.9, y: -10 },
        { id: 'archiduc', who: 'soldat_colonial', x: 176, from: 10, pose: 'salue' },
        { id: 'epouse', who: 'femme_politique', x: 116, from: -50, skin: 'tres_clair', pose: 'debout', mood: 'content' },
        { id: 'princip', who: 'eleve_garcon', x: 296, skin: 'tres_clair', pose: 'debout', mood: 'determine', face: -1 },
      ] },
    }),
    say('Il tire. L’archiduc et son épouse sont **assassinés**. La nouvelle fait le tour de l’Europe.', { top: null, quote: { kind: 'journal', text: 'L’archiduc François Ferdinand assassiné à Sarajevo' } }),
    q(0),
    q(5),
    say('Princip fait partie de la **Main noire** : une organisation **secrète** de nationalistes serbes.', {
      top: 'Qui est derrière l’attentat ?',
      scene: { decor: 'bureau', time: 'nuit', props: [['table', 210]], actors: [
        { id: 'a', who: 'homme_politique', x: 96, skin: 'tres_clair', pose: 'parle', mood: 'determine', face: 1 },
        { id: 'b', who: 'ecrivain', x: 320, skin: 'tres_clair', pose: 'reflechit', mood: 'determine', face: -1 },
        { id: 'princip', who: 'eleve_garcon', x: 156, skin: 'tres_clair', pose: 'debout', mood: 'determine', face: 1, y: -6 },
      ] },
    }),
    q(1),
    say('L’Autriche-Hongrie accuse la **Serbie** d’être complice. Elle lui envoie un **ultimatum** : obéis, ou c’est la guerre.', {
      date: 'Juillet 1914', top: 'L’ultimatum',
      scene: { decor: 'salle', props: [['drapeau:AUH', 44], ['drapeau:SRB', 330], ['table', 200]], actors: [
        { id: 'aut', who: 'homme_politique', x: 112, from: 0, skin: 'tres_clair', pose: 'montre', mood: 'determine', face: 1, say: 'Nos policiers doivent enquêter chez vous !' },
        { id: 'ser', who: 'enseignant', x: 296, skin: 'tres_clair', pose: 'reflechit', mood: 'triste', face: -1 },
      ] },
    }),
    q(2),
    say('L’Autriche-Hongrie attaque la Serbie. La **Russie**, amie des Serbes, prépare son armée. L’engrenage commence.', {
      date: 'Fin juillet 1914', top: 'Le jeu des alliances',
      map: { clear: true, view: [[24, 48.5], 1.6], legend: [], fill: { bleu: 'SRB' }, pins: [['belgrade', 'Serbie', 'bleu']], boom: ['belgrade'], routes: [{ via: ['vienne', 'belgrade'], tone: 'rouge', by: 'soldats', n: 1, label: 'attaque' }, { via: ['moscou', [28, 50.5]], tone: 'bleu', by: 'soldats', label: 'la Russie mobilise' }] },
    }),
    say('**1er août** : l’Allemagne déclare la guerre à la Russie. **3 août** : à la France.', {
      date: 'Août 1914',
      map: { clear: true, view: [[14, 50.5], 1.45], routes: [{ via: ['berlin', [30, 53]], tone: 'rouge', by: 'soldats', label: '1er août' }, { via: ['berlin', 'paris'], tone: 'rouge', by: 'soldats', label: '3 août' }] },
    }),
    say('Pour passer, l’armée allemande traverse la **Belgique**, un pays neutre. Alors, le **4 août**, le Royaume-Uni entre en guerre.', {
      map: { clear: true, view: [[4, 50.8], 3], fill: { jaune: 'BEL' }, pins: [['bruxelles', 'Belgique (neutre)', 'jaune'], ['londres', 'Londres', 'bleu']], boom: ['bruxelles'], routes: [{ via: ['essen', 'lille'], tone: 'rouge', by: 'soldats', n: 1 }, { via: ['londres', [2.6, 50.9]], tone: 'bleu', by: 'navire', n: 1, label: '4 août' }] },
    }),
    q(3),
    tap('Touche la ville où tout a commencé : **Sarajevo**.', ['sarajevo', 'Sarajevo'], [['vienne', 'Vienne'], ['berlin', 'Berlin'], ['paris', 'Paris']], { date: null, top: 'Où était-ce ?', map: { clear: true, view: [[11, 48], 1.8], legend: [], fill: { rien: 'BEL' } } }),
    say('Attention au piège : l’attentat n’est **pas la seule cause**. Il est l’étincelle ; la poudre était déjà là.', {
      top: 'Les causes de la guerre',
      versus: { a: { title: 'Causes lointaines', tone: 'bleu', rows: ['rivalités entre les puissances', 'deux camps alliés', 'course aux armements'] }, b: { title: 'Causes immédiates', tone: 'rouge', rows: ['agitations nationalistes', 'attentat de Sarajevo', '28 juin 1914'] } },
    }),
    q(4),
  ],
  keep: [
    ['28 juin 1914', 'François Ferdinand est assassiné à Sarajevo', 'rouge'],
    ['Gavrilo Princip', 'étudiant de 19 ans, membre de la Main noire', 'violet'],
    ['Ultimatum', 'envoyé par l’Autriche-Hongrie à la Serbie', 'orange'],
    ['1er, 3, 4 août', 'Russie, France, puis Royaume-Uni entrent en guerre', 'bleu'],
    ['Piège', 'l’attentat déclenche la guerre, il n’est pas sa seule cause', 'gris'],
  ],
});
