import { AUTRICHE_HONGRIE, RUSSIE_1914, TODAY } from '../sets';
import { lesson, q, say, tap } from '../types';

export default lesson({
  title: 'Les alliances et la course aux armements',
  question: 'Pourquoi une dispute entre deux pays pouvait-elle enflammer l’Europe ?',
  beats: [
    say('Quand on se méfie de son voisin, on se cherche des amis. Les puissances d’Europe font pareil : elles signent des **alliances**.', {
      date: 'Avant 1914', top: 'Chacun cherche des amis',
      scene: { decor: 'salle', props: [['table', 200]], actors: [
        { id: 'a', who: 'homme_politique', x: 116, skin: 'tres_clair', pose: 'ecrit', mood: 'determine', face: 1, say: 'Si on t’attaque, je viens.' },
        { id: 'b', who: 'homme_politique', x: 286, skin: 'clair', pose: 'ecrit', mood: 'content', face: -1 },
      ] },
    }),
    say('De **1879 à 1882**, l’**Allemagne**, l’**Autriche-Hongrie** puis l’**Italie** s’unissent. C’est la **Triple Alliance**, ou Triplice.', {
      date: '1879-1882', top: 'La Triple Alliance',
      map: { id: 'europe', view: 'auto', note: TODAY, fill: { rouge: `DEU ${AUTRICHE_HONGRIE} ITA` }, pins: [['berlin', 'Berlin', 'rouge'], ['vienne', 'Vienne', 'rouge'], ['rome', 'Rome', 'rouge']], lines: [[['berlin', 'vienne', 'rome'], 'rouge']] },
    }),
    q(0),
    say('En face, la **France** s’allie à la **Russie** en 1892. Puis elle se rapproche du **Royaume-Uni** en 1904.', {
      date: '1892-1904', top: 'L’autre bloc se forme',
      map: { clear: true, view: 'auto', fill: { bleu: `FRA GBR IRL ${RUSSIE_1914}` }, pins: [['paris', 'Paris', 'bleu'], ['petrograd', 'Saint-Pétersbourg', 'bleu'], ['londres', 'Londres', 'bleu']], lines: [[['paris', 'petrograd'], 'bleu', '1892'], [['paris', [-2.6, 50.1], 'londres'], 'bleu', '1904']] },
    }),
    say('En **1907**, le Royaume-Uni et la Russie s’entendent aussi. Le trio est complet : c’est la **Triple Entente**.', {
      date: '1907', top: 'La Triple Entente',
      map: { lines: [[['londres', 'petrograd'], 'bleu', '1907']], legend: [['bleu', 'Triple Entente'], ['rouge', 'Triple Alliance']] },
    }),
    q(1),
    say('Ces alliances sont **défensives**. La règle : si un membre est **attaqué**, les autres interviennent **immédiatement**.', {
      date: null, top: 'Un pour tous, tous pour un',
      scene: { decor: 'champ', actors: [
        { id: 'e', who: 'soldat_allemand', x: 52, from: -30, pose: 'debout', mood: 'determine', face: 1 },
        { id: 'f', who: 'soldat_francais', x: 178, pose: 'debout', mood: 'determine', face: -1, say: 'On m’attaque !' },
        { id: 'r', who: 'soldat_sovietique', x: 254, from: 440, pose: 'debout', mood: 'determine', face: -1 },
        { id: 'g', who: 'soldat_americain', x: 316, from: 500, pose: 'debout', mood: 'determine', face: -1 },
      ] },
    }),
    q(2),
    say('Tu vois le danger ? Une dispute entre **deux** pays, et voilà **six** pays en guerre, comme des dominos.', {
      top: 'L’effet domino',
      boxes: { rows: [[['Allemagne', undefined, 'rouge'], ['Autriche-Hongrie', undefined, 'rouge'], ['Italie', undefined, 'rouge']], [['Une seule dispute', 'suffit à tout entraîner', 'orange']], [['France', undefined, 'bleu'], ['Royaume-Uni', undefined, 'bleu'], ['Russie', undefined, 'bleu']]], links: [[3, 0], [3, 1], [3, 2], [3, 4], [3, 5], [3, 6]] },
    }),
    say('Alors chacun s’arme plus que l’autre. Les usines fabriquent des **canons** jour et nuit. C’est la **course aux armements**.', {
      top: 'La course aux armements',
      scene: { decor: 'usine', time: 'soir', props: [['canon', 250], ['canon', 330]], actors: [
        { id: 'a', who: 'ouvrier', x: 172, from: 80, skin: 'tres_clair', pose: 'marche', mood: 'determine', face: 1 },
        { id: 'b', who: 'ouvrier', x: 104, from: 10, skin: 'clair', pose: 'debout', mood: 'neutre', face: 1 },
      ] },
    }),
    say('Il faut aussi plus de soldats. La **Russie** en compte un million deux cent mille. L’**Autriche-Hongrie**, elle, a la meilleure **artillerie** d’Europe.', {
      top: 'Toujours plus de soldats',
      scene: { decor: 'champ', props: [['drapeau:RUS', 330]], actors: [{ id: 's', who: 'soldat_sovietique', x: 178, from: -60, n: 6, gap: 44, pose: 'debout', mood: 'determine', face: 1 }] },
    }),
    q(3),
    say('Sur la mer aussi. Les deux rivaux construisent des **cuirassés** : des navires de guerre couverts d’acier.', {
      top: 'La course sur la mer',
      scene: { decor: 'large', props: [['cuirasse', 120, 0.72, -46], ['cuirasse', 262, 0.95, -6]] },
    }),
    say('L’**Allemagne** en aligne 40. La **Grande-Bretagne**, 64. Elle veut rester la reine des mers.', {
      top: 'Les cuirassés',
      chart: { kind: 'barres', title: 'Nombre de cuirassés avant 1914', data: [['Grande-Bretagne', 64, 'bleu'], ['Allemagne', 40, 'gris']] },
    }),
    q(5),
    say('Attention à l’**Italie** ! Elle réclame des terres à l’Autriche-Hongrie. Pourtant, avant 1914, elle est **son alliée**, dans la Triple Alliance.', {
      top: 'Le piège de l’Italie',
      map: { clear: 'tout', view: [[13.4, 45.6], 2.3], fill: { rouge: `DEU ${AUTRICHE_HONGRIE}`, orange: 'ITA' }, legend: [], names: [[[12.6, 42.8], 'Italie', 'orange'], [[17.8, 47.4], 'Autriche-Hongrie', 'rouge'], [[10.6, 51], 'Allemagne', 'rouge']], lines: [[['rome', 'vienne'], 'rouge', 'alliés']] },
    }),
    q(4),
    tap('La France, la Russie… et qui d’autre dans la **Triple Entente** ? Touche ce pays.', [[-1.6, 52.6], 'le Royaume-Uni'], [[[12.6, 42.6], 'l’Italie'], [[10.4, 51.2], 'l’Allemagne'], [[18.6, 47.2], 'l’Autriche-Hongrie']], { top: 'Le troisième membre', map: { clear: 'tout', view: 'auto', fill: { bleu: 'FRA' } } }),
    say('Deux blocs, armés jusqu’aux dents, face à face. Il ne manque plus qu’une **étincelle**.', {
      date: '1914', top: 'Deux blocs face à face',
      map: { clear: 'tout', view: [[13, 50], 1.15], fill: { rouge: `DEU ${AUTRICHE_HONGRIE} ITA`, bleu: `FRA GBR IRL ${RUSSIE_1914}` }, legend: [['bleu', 'Triple Entente'], ['rouge', 'Triple Alliance']] },
    }),
  ],
  keep: [
    ['Triple Alliance', 'Allemagne, Autriche-Hongrie, Italie (1879-1882)', 'rouge'],
    ['Triple Entente', 'France, Royaume-Uni, Russie (1892, 1904, 1907)', 'bleu'],
    ['Défensives', 'intervenir tout de suite si un membre est attaqué', 'vert'],
    ['Armements', 'plus d’armes et plus de soldats ; 64 cuirassés contre 40', 'orange'],
    ['Piège', 'avant 1914, l’Italie est du côté de l’Allemagne', 'gris'],
  ],
});
