import { RHENANIE, TODAY } from '../sets';
import { lesson, q, say, tap } from '../types';

export default lesson({
  title: 'Hitler rejette le traité de Versailles',
  question: 'Comment Hitler a-t-il déchiré le traité, morceau par morceau ?',
  beats: [
    say('En 1919, le traité de **Versailles** punit l’Allemagne vaincue. Elle l’appelle le **diktat** : un ordre humiliant.', {
      date: '1919', top: 'Le diktat',
      scene: { decor: 'rue', props: [['journal', 250]], actors: [
        { id: 'a', who: 'ouvrier', x: 128, skin: 'tres_clair', pose: 'montre', mood: 'determine', face: 1, say: 'Ce traité, on ne l’acceptera jamais !' },
        { id: 'b', who: 'villageoise', x: 180, skin: 'tres_clair', pose: 'triste', mood: 'triste', face: 1 },
      ] },
    }),
    say('Ailleurs aussi, on est mécontent. L’Europe a été **découpée** en nouveaux pays, et des peuples se retrouvent du mauvais côté d’une frontière.', {
      top: 'Une Europe en morceaux',
      map: { id: 'europe', view: [[18, 50.6], 1.8], note: TODAY, fill: { gris: 'DEU', rouge: 'AUT', orange: 'HUN', violet: 'CZE SVK', vert: 'SVN HRV BIH SRB MNE MKD', bleu: 'POL', turquoise: 'EST LVA LTU' }, names: [[[10.2, 51.2], 'Allemagne', 'nuit'], [[19.4, 52.2], 'Pologne', 'bleu'], [[17, 49.3], 'Tchécoslovaquie', 'violet'], [[18.6, 44.2], 'Yougoslavie', 'vert'], [[19.4, 47], 'Hongrie', 'orange']] },
    }),
    say('Un homme se sert de cette colère : **Hitler**. En **1933**, il prend le pouvoir. Il a promis d’effacer le traité.', {
      date: '1933', top: 'Hitler au pouvoir',
      scene: { decor: 'assemblee', props: [['tribune', 200]], actors: [
        { id: 'h', who: 'homme_politique', x: 200, y: -8, skin: 'tres_clair', pose: 'montre', mood: 'determine', face: 1, say: 'Le diktat, c’est fini !' },
        { id: 's', who: 'soldat_allemand', x: 92, pose: 'debout', mood: 'determine', face: 1 },
        { id: 't', who: 'soldat_allemand', x: 312, pose: 'debout', mood: 'determine', face: -1 },
      ] },
    }),
    q(0),
    say('La même année, les pays se réunissent pour **réduire** leurs armes. Hitler **boycotte** la conférence : la chaise de l’Allemagne reste vide.', {
      top: 'La conférence de désarmement',
      scene: { decor: 'salle', props: [['drapeau:FRA', 26, 1, -14], ['drapeau:GBR', 88, 1, -14], ['table', 206], ['chaise', 306, 1.1]], actors: [
        { id: 'a', who: 'homme_politique', x: 132, skin: 'tres_clair', pose: 'montre', mood: 'surpris', face: 1, say: 'Et l’Allemagne ?' },
        { id: 'b', who: 'homme_politique', x: 80, skin: 'clair', pose: 'reflechit', mood: 'triste', face: 1 },
      ] },
    }),
    q(1),
    say('Le traité limitait son armée. Tant pis : il rétablit le **service militaire obligatoire**. Chaque jeune homme devra servir **deux ans**.', {
      date: '1935-1936', top: 'Le service militaire',
      scene: { decor: 'rue', actors: [
        { id: 'c', who: 'soldat_allemand', x: 330, pose: 'montre', mood: 'determine', face: -1, say: 'En rang !' },
        { id: 'j', who: 'eleve_garcon', x: 160, from: -80, n: 4, gap: 46, skin: 'tres_clair', pose: 'debout', mood: 'neutre', face: 1 },
      ] },
    }),
    say('Même les garçons sont enrôlés. À **14 ans**, ils reçoivent déjà une formation militaire. On les prépare à la guerre.', {
      scene: { actors: [
        { id: 'c', who: 'soldat_allemand', x: 330, pose: 'montre', mood: 'determine', face: -1 },
        { id: 'e', who: 'enfant', x: 150, from: 30, n: 4, gap: 40, skin: 'tres_clair', pose: 'debout', mood: 'triste', face: 1 },
      ], out: ['j'] },
      top: 'Des enfants à l’exercice',
    }),
    q(5),
    say('Le traité interdisait aussi les avions de guerre. Hitler en fait construire des **milliers**, dans des usines qui tournent sans arrêt.', {
      date: '1936-1938', top: 'L’aviation militaire',
      scene: { decor: 'usine', props: [['avion', 154, 0.8, -118], ['avion', 256, 0.95, -78]], actors: [{ id: 'a', who: 'ouvrier', x: 66, skin: 'tres_clair', pose: 'debout', mood: 'neutre', face: 1 }, { id: 'b', who: 'soldat_allemand', x: 346, pose: 'debout', mood: 'determine', face: -1 }] },
    }),
    say('Plus de **4 000** avions en **1936**. Deux ans plus tard, en **1938**, il y en a **6 600**.', {
      chart: { kind: 'barres', title: 'Avions militaires allemands', max: 6600, data: [['En 1936', 4000, 'gris'], ['En 1938', 6600, 'rouge']], note: 'En 1936 : plus de 4 000' },
    }),
    q(2),
    say('**7 mars 1936**. Les soldats allemands entrent en **Rhénanie**, une région où le traité leur interdisait d’aller.', {
      date: '7 mars 1936', top: 'La Rhénanie remilitarisée',
      map: { id: 'europe', view: [[7.6, 50.2], 4.2], clear: 'tout', note: TODAY, fill: { gris: 'DEU', bleu: 'FRA' }, areas: [[RHENANIE, 'rouge', 'Rhénanie']], names: [[[4, 48.4], 'France', 'bleu']], pins: [['cologne', 'Cologne', 'rouge']], routes: [{ via: [[12, 52], [7.9, 51.2]], tone: 'gris', by: 'soldats' }, { via: [[11.6, 49.6], [8.6, 49.7]], tone: 'gris', by: 'soldats', n: 1 }] },
    }),
    say('La France est juste à côté. Elle proteste… et ne bouge pas. Hitler a **gagné son pari**.', {
      scene: { decor: 'bureau', props: [['drapeau:FRA', 262]], actors: [
        { id: 'a', who: 'homme_politique', x: 128, skin: 'tres_clair', pose: 'lit', mood: 'surpris', face: 1, say: 'Ils sont en Rhénanie !' },
        { id: 'b', who: 'homme_politique', x: 210, skin: 'clair', pose: 'reflechit', mood: 'triste', face: -1, y: -6 },
      ] },
    }),
    q(3),
    tap('Touche la **Rhénanie**, là où les soldats sont revenus.', [[7.2, 50.4], 'la Rhénanie'], [[[12, 48.6], 'la Bavière'], [[13.4, 52.5], 'la région de Berlin'], [[2.6, 47], 'la France']], { date: null, top: 'Où est-ce ?', map: { id: 'europe', view: 'auto', clear: 'tout', note: TODAY, fill: { gris: 'DEU' } } }),
    say('Il quitte aussi la **SDN**, l’organisation qui devait garder la paix. Plus personne ne peut lui demander des comptes.', {
      top: 'L’Allemagne quitte la SDN',
      scene: { decor: 'salle', props: [['drapeau:FRA', 26, 1, -14], ['drapeau:GBR', 88, 1, -14], ['table', 206]], actors: [
        { id: 'a', who: 'homme_politique', x: 132, skin: 'clair', pose: 'debout', mood: 'surpris', face: 1 },
        { id: 'h', who: 'homme_politique', x: 338, from: 230, skin: 'tres_clair', pose: 'debout', mood: 'determine', face: 1 },
      ] },
    }),
    say('Tu vois la méthode ? Hitler ne fait pas que **se plaindre** du traité. Il **agit**, une étape après l’autre.', {
      top: 'Des actes, pas des mots',
      years: { marks: [['1933', 'Il boycotte la conférence', 'orange'], ['Ensuite', 'Service militaire de deux ans', 'violet'], ['1936', 'Soldats en Rhénanie, 4 000 avions', 'rouge'], ['1938', '6 600 avions', 'nuit']] },
    }),
    q(4),
  ],
  keep: [
    ['Diktat', 'l’Allemagne n’accepte pas le traité : première cause de la guerre', 'rouge'],
    ['1933', 'Hitler boycotte la conférence de désarmement', 'orange'],
    ['Deux ans', 'de service militaire obligatoire', 'violet'],
    ['7 mars 1936', 'remilitarisation de la Rhénanie', 'bleu'],
    ['6 600 avions', 'en 1938 ; et l’Allemagne a quitté la SDN', 'gris'],
  ],
});
