import { lesson, q, say, tap } from '../types';

export default lesson({
  title: 'Le commerce triangulaire',
  question: 'Que transportaient ces navires, et vers où ?',
  beats: [
    say('Du XVIe au XIXe siècle, des navires d’Europe font un long voyage qui passe par **trois continents**.', {
      date: 'XVIe – XIXe s.', top: 'Le commerce triangulaire',
      map: {
        id: 'atlantique', view: [null, 1], note: 'Frontières d’aujourd’hui',
        fill: { bleu: 'FRA GBR PRT ESP NLD', orange: 'SEN GMB GNB GIN SLE LBR CIV GHA TGO BEN NGA CMR GAB COG AGO COD', vert: 'USA CUB HTI DOM JAM BRA PRI' },
        names: [[[16, 48], 'Europe', 'bleu'], [[17, 13], 'Afrique', 'orange'], [[-62, 27], 'Amérique', 'vert']],
      },
    }),
    say('Le trajet dessine un **triangle** : Europe, Afrique, Amérique, puis retour en Europe.', {
      map: { routes: [
        { via: ['nantes', 'goree'], tone: 'bleu', by: 'voilier', n: 1, bend: 0.1 },
        { via: ['goree', 'antilles'], tone: 'rouge', by: 'voilier', n: 1, bend: 0.1 },
        { via: ['antilles', 'nantes'], tone: 'vert', by: 'voilier', n: 1, bend: 0.18 },
      ] },
    }),
    q(0),
    say('Tout commence dans un port d’Europe. Les marins chargent des miroirs, des perles de verre, des tissus, de l’alcool et des armes.', {
      date: null, top: 'Dans un port d’Europe',
      scene: { decor: 'port', props: [['caisses', 62], ['sacs', 120, 0.9]], actors: [
        { id: 'marin', who: 'marin_europeen', x: 236, from: 40, pose: 'debout' },
        { id: 'marchand', who: 'colon_europeen', x: 318, pose: 'montre', mood: 'content', face: -1 },
      ] },
    }),
    say('Ces objets ne valent pas cher : on les appelle la **pacotille**. Elle va servir à acheter des êtres humains.', {
      scene: { actors: [{ id: 'marchand', who: 'colon_europeen', x: 318, pose: 'parle', face: -1, say: 'De la pacotille !' }] },
    }),
    q(1),
    say('**Première étape** : de Nantes, Bordeaux, Liverpool ou Lisbonne, les navires descendent vers l’Afrique, chargés de pacotille.', {
      top: 'Étape 1 : Europe → Afrique',
      map: { clear: true, view: 'auto', pins: [['nantes', 'Nantes', 'bleu'], ['bordeaux', 'Bordeaux', 'bleu'], ['liverpool', 'Liverpool', 'bleu'], ['lisbonne', 'Lisbonne', 'bleu']], routes: [{ via: ['nantes', [-14, 40], [-20, 26], 'goree'], tone: 'bleu', by: 'voilier', cargo: ['tissu', 'fusil'], label: 'pacotille' }] },
    }),
    q(2),
    say('**Deuxième étape** : sur la côte africaine, la pacotille est échangée contre des **captifs** : des hommes, des femmes et des enfants arrachés à leur famille.', {
      top: 'Étape 2 : Afrique → Amérique',
      scene: { decor: 'cote', props: [['caisses', 78, 0.9]], actors: [
        { id: 'marin', who: 'marin_europeen', x: 128, from: 20, pose: 'montre' },
        { id: 'captifs', who: 'captif', x: 292, from: 430, n: 4, gap: 36, bound: true, mood: 'triste', pose: 'triste', face: -1 },
      ] },
    }),
    say('On les enferme dans des **comptoirs** : Gorée au Sénégal, Elmina au Ghana, Ouidah au Bénin. Puis on les embarque de force.', {
      map: { clear: true, view: 'auto', pins: [['goree', 'Gorée', 'rouge'], ['elmina', 'Elmina', 'rouge'], ['ouidah', 'Ouidah', 'rouge']], routes: [{ via: ['goree', [-32, 13]], tone: 'rouge', by: 'voilier', n: 1, bend: 0.05 }, { via: ['ouidah', [-8, 2], [-28, 4]], tone: 'rouge', by: 'voilier', n: 1 }] },
    }),
    tap('Touche **Gorée**, le comptoir du Sénégal.', ['goree', 'Gorée'], [['ouidah', 'Ouidah'], ['lisbonne', 'Lisbonne'], ['antilles', 'les Antilles']], { map: { clear: true, view: 'auto' } }),
    q(5),
    say('La traversée de l’Atlantique dure **plusieurs semaines**. Dans la cale, les captifs sont enchaînés et entassés.', {
      top: 'La traversée',
      scene: { decor: 'mer', time: 'nuit', props: [], actors: [
        { id: 'c1', who: 'captif', x: 150, n: 5, gap: 38, bound: true, mood: 'triste', pose: 'triste', face: 1, y: 14 },
        { id: 'garde', who: 'marin_europeen', x: 338, pose: 'debout', face: -1 },
      ] },
    }),
    say('Les maladies et les mauvais traitements en tuent un **très grand nombre** avant l’arrivée.', { map: { clear: true, view: [[-32, 14], 1.5], routes: [{ via: ['goree', 'antilles'], tone: 'rouge', by: 'voilier', cargo: ['captifs'], bend: 0.1 }, { via: ['ouidah', [-12, -3], 'salvador'], tone: 'rouge', by: 'voilier', cargo: ['captifs'] }] } }),
    q(6),
    q(3),
    say('En Amérique, les captifs sont **vendus aux planteurs**. Ils travaillent sans salaire dans les champs de canne à sucre et de coton.', {
      top: 'Dans les plantations d’Amérique',
      scene: { decor: 'plantation', actors: [
        { id: 'e1', who: 'captif', x: 90, pose: 'triste', hold: 'houe', mood: 'triste', face: 1 },
        { id: 'e2', who: 'captif', x: 170, pose: 'triste', hold: 'houe', mood: 'triste', face: 1, y: 12 },
        { id: 'planteur', who: 'colon_europeen', x: 322, from: 420, pose: 'montre', mood: 'determine', face: -1 },
      ] },
    }),
    say('**Troisième étape** : les navires rentrent en Europe pleins de produits tropicaux : sucre, coton, café, tabac, indigo.', {
      top: 'Étape 3 : Amérique → Europe',
      map: { clear: true, view: [[-32, 32], 1.5], pins: [['antilles', 'Antilles', 'vert'], ['nantes', 'Nantes', 'bleu']], routes: [{ via: ['antilles', 'nantes'], tone: 'vert', by: 'voilier', cargo: ['sucre', 'coton', 'cafe'], bend: 0.14 }] },
    }),
    q(4),
    say('Regarde le triangle en entier. À chaque étape, les marchands d’Europe **gagnent de l’argent** ; l’Afrique, elle, perd ses habitants.', {
      top: 'Le triangle complet',
      map: { clear: true, view: [null, 1], routes: [
        { via: ['nantes', 'goree'], tone: 'bleu', by: 'voilier', label: '1. pacotille', bend: 0.1 },
        { via: ['goree', 'antilles'], tone: 'rouge', by: 'voilier', label: '2. captifs', bend: 0.1 },
        { via: ['antilles', 'nantes'], tone: 'vert', by: 'voilier', label: '3. sucre, coton, café', bend: 0.18 },
      ] },
    }),
  ],
  keep: [
    ['Le triangle', 'Europe → Afrique → Amérique → Europe', 'violet'],
    ['Étape 1', 'la pacotille part vers l’Afrique', 'bleu'],
    ['Étape 2', 'les captifs traversent l’Atlantique, enchaînés', 'rouge'],
    ['Étape 3', 'sucre, coton, café, tabac rentrent en Europe', 'vert'],
    ['Comptoirs', 'Gorée, Elmina, Ouidah', 'orange'],
  ],
});
