import { CONGO, NIGER, TODAY } from '../sets';
import { lesson, q, say } from '../types';

export default lesson({
  title: 'Les résolutions du Congrès de Berlin',
  question: 'Qu’ont décidé les Européens autour de cette table ?',
  beats: [
    say('Novembre 1884, à **Berlin**. Quatorze nations s’assoient autour d’une table pour parler de l’Afrique. Aucun Africain n’est invité.', {
      date: 'Novembre 1884', top: 'Le congrès de Berlin',
      scene: { decor: 'salle', props: [['drapeau:KAI', 34], ['table', 200, 1.25], ['globe', 200, 0.8, -36], ['drapeau:GBR', 326]], actors: [
        { id: 'a', who: 'homme_politique', x: 92, skin: 'tres_clair', pose: 'parle', mood: 'determine', face: 1, say: 'Parlons du Congo.' },
        { id: 'b', who: 'colon_europeen', x: 134, skin: 'tres_clair', pose: 'debout', face: 1, y: -10 },
        { id: 'c', who: 'homme_politique', x: 268, skin: 'tres_clair', pose: 'reflechit', face: -1, y: -10 },
        { id: 'd', who: 'explorateur', x: 308, skin: 'tres_clair', pose: 'debout', face: -1 },
      ] },
    }),
    say('En février 1885, elles signent un texte : l’**Acte général**. Il a **6 chapitres** et **38 articles**.', {
      date: 'Février 1885', top: 'L’Acte général',
      scene: { actors: [
        { id: 'a', who: 'homme_politique', x: 92, skin: 'tres_clair', pose: 'ecrit', mood: 'content', face: 1 },
        { id: 'd', who: 'explorateur', x: 308, skin: 'tres_clair', pose: 'ecrit', mood: 'content', face: -1 },
      ] },
    }),
    q(0),
    say('Première décision, **économique** : sur les fleuves **Congo** et **Niger**, les navires de tous les pays peuvent faire du **commerce**.', {
      top: '1. Le commerce libre',
      map: { id: 'afrique', view: 'auto', note: TODAY, lines: [[NIGER, 'turquoise', 'le Niger'], [CONGO, 'turquoise', 'le Congo']], routes: [{ via: [[-14, 1], [0, 1.6], [6.4, 4.6]], tone: 'bleu', by: 'navire', cargo: ['caisse'] }, { via: [[-10, -10], [4, -9], [12.2, -6]], tone: 'orange', by: 'navire', cargo: ['caisse'] }] },
    }),
    q(1),
    say('Deuxième décision, **politique** : on se partage les bords du Congo. La rive **droite** va à la **France**, la rive **gauche** à **Léopold II**, le roi des Belges.', {
      top: '2. Les rives du Congo',
      map: { view: { see: [[9, 4.5], [31, -12]] }, clear: true, fill: { bleu: 'COG', jaune: 'COD' }, lines: [[CONGO, 'turquoise', 'le Congo']], names: [[[14.8, 0.8], 'France', 'bleu'], [[22, -4], 'Léopold II', 'marron']] },
    }),
    say('Le **Portugal** reçoit un petit morceau près de la mer : le **Cabinda**.', { map: { pins: [[[12.4, -5.1], 'Cabinda', 'vert']] } }),
    say('Astuce : droite ou gauche ? Imagine-toi en pirogue, en **descendant** vers la mer. La rive droite est à ta droite.', {
      scene: { decor: 'fleuve', props: [['pirogue', 200, 1.4, -12]], actors: [{ id: 'p', who: 'pecheur', x: 200, y: -20, pose: 'montre', mood: 'content', face: -1, say: 'Ma droite, c’est la France.' }] },
    }),
    q(2),
    say('Avant, un drapeau planté sur la **côte** suffisait. On réclamait ensuite tout l’arrière-pays, qu’on appelle l’**hinterland**.', {
      top: '3. La nouvelle règle',
      scene: { decor: 'cote', props: [['drapeau:FRA', 258]], actors: [{ id: 'c', who: 'colon_europeen', x: 176, from: 40, pose: 'montre', mood: 'content', face: 1, say: 'Tout l’intérieur est à nous !' }] },
    }),
    say('C’est fini. Il faut maintenant occuper **vraiment** l’intérieur, avec des soldats et des postes : c’est l’occupation **effective**.', {
      map: { id: 'afrique', view: 'auto', clear: 'tout', note: TODAY, pins: [['dakar', 'la côte', 'bleu'], ['abidjan', 'la côte', 'bleu']], routes: [{ via: ['dakar', [-10, 14.2], [-2, 14.5]], tone: 'bleu', by: 'soldats' }, { via: ['abidjan', [-5, 9], [-3, 12.4]], tone: 'bleu', by: 'soldats' }, { via: ['lagos', [6, 9.6], [8, 12]], tone: 'rouge', by: 'soldats' }] },
    }),
    say('Il faut aussi **prévenir** les autres puissances : l’occupation doit être **notifiée**.', {
      scene: { decor: 'bureau', props: [['table', 214], ['drapeau:FRA', 330]], actors: [{ id: 'g', who: 'homme_politique', x: 138, skin: 'tres_clair', pose: 'ecrit', mood: 'determine', face: 1, say: 'Nous occupons ce territoire. Signé : la France.' }] },
    }),
    q(3),
    say('Quatrième décision, **humanitaire** : les Européens promettent de lutter contre la **traite négrière** et les **sacrifices humains**.', {
      top: '4. Les promesses humanitaires',
      scene: { decor: 'salle', props: [['chaines_brisees', 202, 2]], actors: [
        { id: 'r', who: 'religieux', x: 104, skin: 'tres_clair', pose: 'parle', mood: 'determine', face: 1 },
        { id: 'c', who: 'homme_politique', x: 300, skin: 'tres_clair', pose: 'salue', mood: 'content', face: -1 },
      ] },
    }),
    q(4),
    say('Attention au piège d’examen : ce qui est **écrit** dans l’Acte est une résolution. Ce qui arrive **après** est une conséquence.', {
      date: null, top: 'Résolution ou conséquence ?',
      versus: { a: { title: 'Écrit à Berlin', tone: 'bleu', rows: ['commerce libre', 'rives du Congo', 'occupation effective', 'lutte contre la traite'] }, b: { title: 'Arrivé après', tone: 'orange', rows: ['course au clocher', 'balkanisation', 'peuples séparés', 'résistances'] } },
    }),
    q(5),
  ],
  keep: [
    ['Acte général', '6 chapitres, 38 articles, février 1885', 'violet'],
    ['Économie', 'commerce libre sur le Congo et le Niger', 'turquoise'],
    ['Congo', 'rive droite : France ; rive gauche : Léopold II', 'bleu'],
    ['Occupation', 'effective, et notifiée aux autres puissances', 'orange'],
    ['Humanitaire', 'contre la traite et les sacrifices humains', 'vert'],
  ],
});
