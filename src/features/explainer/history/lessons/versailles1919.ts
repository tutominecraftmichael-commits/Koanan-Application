import { AUTRICHE_HONGRIE, TODAY, TOUTE_AFRIQUE } from '../sets';
import { lesson, q, say, tap } from '../types';

export default lesson({
  title: 'Versailles, la nouvelle carte et la SDN',
  question: 'Comment la paix a-t-elle redessiné l’Europe ?',
  beats: [
    say('**28 juin 1919**, au château de **Versailles**. Les vainqueurs attendent les Allemands pour signer la fin de la guerre.', {
      date: '28 juin 1919', top: 'La galerie des Glaces, à Versailles',
      scene: { decor: 'salle', props: [['drapeau:FRA', 26, 1, -14], ['drapeau:GBR', 88, 1, -14], ['drapeau:USA', 150, 1, -14], ['table', 236]], actors: [
        { id: 'v', who: 'homme_politique', x: 116, n: 3, gap: 46, skin: 'tres_clair', pose: 'debout', mood: 'determine', face: 1 },
        { id: 'a', who: 'homme_politique', x: 326, from: 440, skin: 'clair', pose: 'ecrit', mood: 'triste', face: -1 },
      ] },
    }),
    say('Cette signature fait partie de la **Conférence de Paris**. Et la date est choisie : cinq ans jour pour jour après l’attentat de Sarajevo.'),
    q(3),
    say('Le traité est dur. L’Allemagne est déclarée **responsable** de la guerre. Elle doit rendre ses armes et réduire son armée.', {
      top: 'Le traité de Versailles',
      scene: { decor: 'rue', props: [['canon', 246], ['caisses', 316]], actors: [
        { id: 's', who: 'soldat_allemand', x: 176, from: 60, pose: 'triste', mood: 'triste', face: 1 },
        { id: 'f', who: 'soldat_francais', x: 86, pose: 'montre', mood: 'determine', face: 1, say: 'Déposez vos armes ici.' },
      ] },
    }),
    say('Elle doit aussi payer les dégâts : ce sont les **réparations**. Une somme énorme, **132 milliards de marks-or**.', {
      top: 'Les réparations',
      boxes: { rows: [[['L’Allemagne doit payer', '132 milliards de marks-or', 'rouge']], [['Responsable', 'de la guerre', 'orange'], ['Désarmée', 'une petite armée', 'gris'], ['Démilitarisée', 'pas de soldats sur le Rhin', 'violet']]] },
    }),
    q(2),
    say('Les Allemands n’ont pas pu discuter. Pour eux, ce traité est un **diktat** : un ordre humiliant, imposé par les vainqueurs.', {
      top: 'Dans une rue de Berlin',
      scene: { decor: 'rue', props: [['journal', 244]], actors: [
        { id: 'a', who: 'ouvrier', x: 128, skin: 'tres_clair', pose: 'montre', mood: 'determine', face: 1, say: 'On nous a humiliés !' },
        { id: 'b', who: 'femme_politique', x: 178, skin: 'tres_clair', pose: 'triste', mood: 'triste', face: 1 },
        { id: 'c', who: 'soldat_allemand', x: 306, pose: 'triste', mood: 'determine', face: -1 },
      ] },
    }),
    q(0),
    say('L’Allemagne perd aussi ses colonies d’Afrique : le **Togo**, le **Cameroun**, le **Rwanda**, le **Burundi**, la **Tanzanie** et la **Namibie**.', {
      top: 'Les colonies perdues',
      map: { id: 'afrique', view: { see: [[-3, 13], [42, -28]] }, note: TODAY, fill: { gris: 'TGO CMR RWA BDI TZA NAM' }, names: [[[1, 8.6], 'Togo', 'nuit'], [[12.6, 5.6], 'Cameroun', 'nuit'], [[35, -6.4], 'Tanzanie', 'nuit'], [[17.4, -21.6], 'Namibie', 'nuit'], [[29.9, -2.6], 'Rwanda, Burundi', 'nuit']] },
    }),
    say('Les vainqueurs se les partagent : la **France**, la **Grande-Bretagne** et la **Belgique**. On ne demande pas leur avis aux Africains.', {
      map: { fill: { bleu: 'TGO CMR', rose: 'TZA NAM', jaune: 'RWA BDI' }, legend: [['bleu', 'France surtout'], ['rose', 'Grande-Bretagne'], ['jaune', 'Belgique']] },
    }),
    q(5),
    say('L’Europe aussi change. L’immense **Autriche-Hongrie** disparaît : elle est découpée en morceaux.', {
      date: '1919-1920', top: 'La fin d’un empire',
      map: { id: 'europe', view: [[18, 48.6], 2], clear: 'tout', note: TODAY, fill: { rouge: AUTRICHE_HONGRIE }, names: [[[17.6, 47.4], 'Autriche-Hongrie', 'rouge']] },
    }),
    say('À sa place naissent l’**Autriche**, la **Hongrie**, la **Tchécoslovaquie** et la **Yougoslavie**.', {
      top: 'De nouveaux États',
      map: { clear: 'tout', fill: { rouge: 'AUT', orange: 'HUN', violet: 'CZE SVK', vert: 'SVN HRV BIH SRB MNE MKD' }, names: [[[14.2, 47.4], 'Autriche', 'rouge'], [[19.4, 47], 'Hongrie', 'orange'], [[17, 49.4], 'Tchécoslovaquie', 'violet'], [[18.6, 44.2], 'Yougoslavie', 'vert']] },
    }),
    say('Au nord, la **Pologne** renaît. La **Finlande**, l’**Estonie**, la **Lettonie** et la **Lituanie** deviennent indépendantes.', {
      map: { clear: true, view: 'auto', fill: { bleu: 'POL', turquoise: 'FIN EST LVA LTU' }, names: [[[19.4, 52.2], 'Pologne', 'bleu'], [[26.4, 63], 'Finlande', 'turquoise'], [[25.8, 58.8], 'Estonie', 'turquoise'], [[25.4, 56.9], 'Lettonie', 'turquoise'], [[23.8, 55.3], 'Lituanie', 'turquoise']] },
    }),
    q(1),
    tap('Touche une ancienne colonie **allemande** d’Afrique.', [[12.6, 5.6], 'le Cameroun'], [[[2.6, 28], 'l’Algérie'], [[-14.6, 14.5], 'le Sénégal'], [[30, 27], 'l’Égypte']], { date: null, top: 'Les colonies perdues', map: { id: 'afrique', view: { see: TOUTE_AFRIQUE }, clear: 'tout', note: TODAY, legend: [] } }),
    say('Un homme veut empêcher la prochaine guerre : **Wilson**, le président américain. À son initiative, la **SDN** naît en **1920**.', {
      date: '1920', top: 'La Société des Nations',
      scene: { decor: 'assemblee', props: [['tribune', 200]], actors: [{ id: 'w', who: 'homme_politique', x: 200, y: -8, skin: 'tres_clair', pose: 'montre', mood: 'determine', face: 1, say: 'Réglons nos disputes en parlant !' }] },
    }),
    say('SDN veut dire **Société des Nations**. Belle idée, mais deux faiblesses : elle n’a **pas d’armée**, et les **États-Unis** n’y entrent même pas.', {
      top: 'Les faiblesses de la SDN',
      versus: { a: { title: 'Son but', tone: 'vert', rows: ['maintenir la paix', 'régler les disputes en parlant'] }, b: { title: 'Ses faiblesses', tone: 'rouge', rows: ['aucune armée', 'les États-Unis absents'] } },
    }),
    q(4),
    say('Une Allemagne en colère, une SDN sans force : cette paix est **fragile**. Vingt ans plus tard, la guerre reviendra.', {
      date: null, top: 'Une paix fragile',
      years: { marks: [['1914', 'La guerre commence', 'rouge'], ['1919', 'Traité de Versailles', 'orange'], ['1920', 'Création de la SDN', 'bleu'], ['1939', 'Une nouvelle guerre', 'nuit']] },
    }),
  ],
  keep: [
    ['28 juin 1919', 'traité de Versailles, à la Conférence de Paris', 'rouge'],
    ['Diktat', 'le nom que l’Allemagne donne au traité', 'orange'],
    ['132 milliards', 'de marks-or de réparations à payer', 'violet'],
    ['Nouvelle carte', 'Tchécoslovaquie, Yougoslavie, Pologne… ; colonies perdues', 'vert'],
    ['SDN, 1920', 'idée de Wilson ; pas d’armée, sans les États-Unis', 'bleu'],
  ],
});
