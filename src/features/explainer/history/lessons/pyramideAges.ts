import { lesson, q, say, type ChartPatch } from '../types';

/** Forme de la pyramide (en % de la population) : les 0-25 ans font bien 61,3 %, comme dans le cours. */
const AGES: [string, number, number][] = [
  ['0-4', 8, 7.8], ['5-9', 7.4, 7.2], ['10-14', 5.7, 5.3], ['15-19', 5.1, 5], ['20-24', 4.9, 4.9],
  ['25-29', 4.6, 4.6], ['30-34', 4, 3.7], ['35-39', 3.1, 2.8], ['40-44', 2.5, 2.1], ['45-49', 1.8, 1.6],
  ['50-54', 1.4, 1.3], ['55-59', 0.95, 0.9], ['60-64', 0.6, 0.65], ['65-69', 0.45, 0.55], ['70-74', 0.25, 0.4], ['75+', 0.15, 0.3],
];
const pyramide = (hi?: [number, number]): ChartPatch => ({ kind: 'pyramide', title: 'La population de la Côte d’Ivoire, par âge', data: AGES, hi, note: 'Dessin simplifié : la forme compte, pas chaque barre' });

export default lesson({
  title: 'Une population jeune',
  question: 'Que raconte la forme d’une pyramide ?',
  beats: [
    say('Dans ton quartier, qui est le plus nombreux : les enfants, les adultes ou les personnes âgées ?', {
      top: 'Qui vit ici ?',
      scene: { decor: 'ville', actors: [
        { id: 'a', who: 'enfant', x: 70, from: -20, pose: 'joie', mood: 'content', face: 1 },
        { id: 'b', who: 'eleve_fille', x: 116, from: 20, pose: 'marche', mood: 'content', face: 1 },
        { id: 'c', who: 'eleve_garcon', x: 160, from: 60, pose: 'marche', mood: 'content', face: 1 },
        { id: 'd', who: 'enfant', x: 198, from: 100, pose: 'joie', mood: 'content', face: 1 },
        { id: 'e', who: 'commercante', x: 264, pose: 'debout', mood: 'content', face: -1 },
        { id: 'f', who: 'chef_traditionnel', x: 328, pose: 'debout', mood: 'content', face: -1 },
      ] },
    }),
    say('Pour le savoir dans tout le pays, on dessine une **pyramide des âges**. Les hommes à gauche, les femmes à droite, les plus jeunes **en bas**.', {
      top: 'La pyramide des âges', chart: pyramide(),
    }),
    q(0),
    say('Regarde sa silhouette : très large en bas, toute fine en haut. C’est un **triangle**.', { chart: pyramide() }),
    q(1),
    say('En bas, la **base** est **large** : ce sont les jeunes. Les barres du bas sont les plus longues.', { top: 'La base large', chart: pyramide([0, 4]) }),
    say('Les **0 à 25 ans** font **61,3 %** de la population : plus de six habitants sur dix !', {
      chart: { kind: 'parts', title: 'Les jeunes dans la population', data: [['0 à 25 ans', 61.3, 'bleu'], ['Plus de 25 ans', 38.7, 'gris']], decimals: 1 },
    }),
    q(2),
    say('Pourquoi tant de jeunes ? Parce qu’il y a beaucoup de **naissances**, et beaucoup de **migrants** qui viennent travailler ici.', {
      top: 'Pourquoi si jeune ?',
      scene: { decor: 'village', actors: [
        { id: 'm', who: 'villageoise', x: 112, pose: 'debout', mood: 'content', face: 1 },
        { id: 'a', who: 'enfant', x: 152, pose: 'joie', mood: 'content', face: 1 },
        { id: 'b', who: 'enfant', x: 184, pose: 'joie', mood: 'content', face: -1, y: 6 },
        { id: 'c', who: 'enfant', x: 76, pose: 'debout', mood: 'content', face: 1, y: 6 },
        { id: 't', who: 'paysan', x: 290, from: 420, pose: 'marche', mood: 'content', face: -1, say: 'Je viens travailler.' },
      ] },
    }),
    say('Plus haut, les **flancs** se creusent : on dit qu’ils sont **concaves**. Les adultes de 30 à 64 ans sont moins nombreux.', { top: 'Les flancs concaves', chart: pyramide([6, 12]) }),
    say('Tout en haut, le **sommet** est **effilé**, comme la pointe d’un crayon : il y a peu de personnes âgées.', { top: 'Le sommet effilé', chart: pyramide([13, 15]) }),
    q(3),
    say('L’**espérance de vie** est courte : 51 ans pour les femmes, 48 ans pour les hommes, selon le PNUD en 2013.', {
      voix: 'L’espérance de vie est courte : cinquante et un ans pour les femmes, quarante-huit ans pour les hommes, selon les Nations unies en deux mille treize.',
      top: 'Peu de personnes âgées',
      chart: { kind: 'barres', title: 'Espérance de vie en 2013', unit: 'ans', data: [['Femmes', 51, 'rose'], ['Hommes', 48, 'bleu']], max: 60, decimals: 0 },
    }),
    q(5),
    say('Dernière surprise : ici, il y a un peu **plus d’hommes** que de femmes. Regarde bien les deux nombres.', {
      top: 'Hommes et femmes',
      chart: { kind: 'barres', title: 'Population de la Côte d’Ivoire', data: [['Hommes', 11277469, 'bleu'], ['Femmes', 10879638, 'rose']] },
    }),
    q(4),
  ],
  keep: [
    ['Base large', 'beaucoup de jeunes : 61,3 % ont 0 à 25 ans', 'bleu'],
    ['Flancs concaves', 'moins d’adultes de 30 à 64 ans', 'violet'],
    ['Sommet effilé', 'peu de personnes âgées', 'orange'],
    ['Hommes', 'un peu plus nombreux que les femmes', 'rose'],
  ],
});
