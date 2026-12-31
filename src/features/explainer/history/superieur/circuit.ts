import { lesson, pick, q, say } from '../types';

const MENAGES = { id: 'm', x: 0, y: 50, icon: 'gens' as const, label: 'Ménages', tone: 'bleu' as const, k: 1.25 };
const FIRMES = { id: 'e', x: 100, y: 50, icon: 'usine' as const, label: 'Entreprises', tone: 'orange' as const, k: 1.25 };

export default lesson({
  title: 'Le circuit économique',
  question: 'Où passe l’argent de tout un pays ?',
  beats: [
    say('Un pays, ce sont des **millions** de personnes, d’entreprises et de bureaux. Impossible de suivre chacun. Alors on les **regroupe**.', {
      top: 'Des millions d’échanges',
      scene: { decor: 'marche', actors: [
        { id: 'a', who: 'commercante', x: 92, pose: 'parle', mood: 'content', face: 1, say: 'Deux sacs, c’est ça ?' },
        { id: 'b', who: 'eleve_garcon', x: 160, from: 260, pose: 'montre', mood: 'content', face: -1 },
        { id: 'c', who: 'ouvrier', x: 250, from: 60, pose: 'debout', mood: 'neutre', face: 1 },
        { id: 'd', who: 'femme_politique', x: 322, from: 400, pose: 'debout', mood: 'content', face: -1 },
      ] },
    }),
    say('On obtient **six secteurs**. Une banque n’est pas une entreprise comme les autres : elle est dans les sociétés **financières**.', {
      top: 'Les six secteurs',
      boxes: { rows: [[['Ménages', 'nous tous', 'bleu'], ['Sociétés non financières', 'usines, commerces, garages', 'orange']], [['Sociétés financières', 'banques, assurances', 'vert'], ['Administrations publiques', 'État, mairies', 'violet']], [['Associations', 'au service des ménages', 'rose'], ['Reste du monde', 'l’étranger', 'gris']]] },
    }),
    q(0),
    say('Chacun vit d’une ressource différente. Une entreprise vit de ses **ventes**. L’administration vit des **impôts**, car l’école ou la police ne se vendent pas.', {
      top: 'De quoi vivent-ils ?',
      flow: { clear: true, nodes: [{ id: 'c', x: 0, y: 0, icon: 'toi', label: 'Les clients' }, { id: 'e', x: 100, y: 0, icon: 'usine', label: 'L’entreprise', tone: 'orange', k: 1.2 }, { id: 'p', x: 0, y: 100, icon: 'gens', label: 'Les contribuables' }, { id: 'a', x: 100, y: 100, icon: 'etat', label: 'L’administration', tone: 'violet', k: 1.2 }], links: [{ from: 'c', to: 'e', tone: 'orange', by: 'argent', label: 'ventes' }, { from: 'p', to: 'a', tone: 'violet', by: 'argent', label: 'impôts' }] },
    }),
    q(1),
    say('Construisons le circuit. Les ménages apportent leur **travail** aux entreprises. C’est un flux **réel** : quelque chose de concret.', {
      top: 'Un flux réel',
      flow: { clear: true, nodes: [MENAGES, FIRMES], links: [{ from: 'm', to: 'e', tone: 'vert', by: 'salarie', label: 'travail' }] },
    }),
    say('En échange, un **salaire** repart dans l’autre sens. Cette fois, c’est de l’argent : un flux **monétaire**.', {
      top: 'Un flux monétaire',
      flow: { links: [{ from: 'e', to: 'm', tone: 'orange', by: 'argent', label: 'salaire' }] },
    }),
    say('Quand tu achètes, c’est pareil. La **marchandise** vient vers toi, et ton **argent** part vers l’entreprise. Toujours deux flèches **opposées**.', {
      top: 'Toujours deux flèches opposées',
      flow: { links: [{ from: 'e', to: 'm', tone: 'vert', by: 'sac', label: 'marchandise' }, { from: 'm', to: 'e', tone: 'orange', by: 'argent', label: 'prix payé' }] },
    }),
    pick('À toi. Touche le flux **monétaire**.', 'l', ['h', 'r'], {
      top: 'Où est l’argent ?',
      flow: { clear: true, nodes: [{ id: 'h', x: 0, y: 50, icon: 'horloge', label: 'Une heure de travail', k: 1.25 }, { id: 'l', x: 50, y: 50, icon: 'villa', label: 'Un loyer payé', k: 1.25 }, { id: 'r', x: 100, y: 50, icon: 'sac', label: 'Un sac livré', k: 1.25 }] },
    }),
    q(2),
    say('Mais tout l’argent ne reste pas dans ce cercle. Une partie s’échappe : l’**épargne**, les **impôts**, les **importations**. Ce sont les **fuites**.', {
      top: 'Les fuites',
      flow: { clear: true, nodes: [MENAGES, { ...FIRMES, y: 50 }, { id: 'b', x: 50, y: 0, icon: 'banque', label: 'Banques', tone: 'vert' }, { id: 'a', x: 50, y: 50, icon: 'etat', label: 'État', tone: 'violet' }, { id: 'r', x: 50, y: 100, icon: 'navire', label: 'Étranger', tone: 'gris' }], links: [{ from: 'm', to: 'b', tone: 'rouge', by: 'argent', n: 1, label: 'épargne' }, { from: 'm', to: 'a', tone: 'rouge', by: 'argent', n: 1, label: 'impôts' }, { from: 'm', to: 'r', tone: 'rouge', by: 'argent', n: 1, label: 'importations' }] },
    }),
    say('Et une partie revient : l’**investissement**, les **dépenses publiques**, les **exportations**. Ce sont les **injections**.', {
      top: 'Les injections',
      flow: { links: [{ from: 'b', to: 'e', tone: 'vert', by: 'argent', n: 1, label: 'investissement' }, { from: 'a', to: 'e', tone: 'vert', by: 'argent', n: 1, label: 'dépenses' }, { from: 'r', to: 'e', tone: 'vert', by: 'argent', n: 1, label: 'exportations' }] },
    }),
    say('À l’équilibre, ce qui sort est **égal** à ce qui entre. Comme une bassine : si elle se vide autant qu’elle se remplit, le niveau ne bouge pas.', {
      top: 'Fuites = injections',
      flow: { calc: ['S + T + M = I + G + X'] },
    }),
    say('En regroupant, on obtient : **épargne** moins **investissement**, plus **impôts** moins **dépenses**, égale **exportations** moins **importations**.', {
      top: 'La même égalité, regroupée',
      flow: { calc: ['S + T + M = I + G + X', '(S − I) + (T − G) = X − M'] },
    }),
    say('Exemple. L’épargne dépasse l’investissement de **50**, mais l’État dépense **80** de plus que ses impôts. Le solde avec l’étranger est de **moins 30**.', {
      top: 'Un pays en déficit',
      flow: { calc: ['(S − I) + (T − G) = X − M', '50 + (−80) = −30'] },
    }),
    q(5),
    say('Regarde la **banque** de plus près. Certains ont trop d’argent pour l’instant, d’autres en manquent. Ton épargne devient le **crédit** d’une entreprise.', {
      top: 'Relier ceux qui ont et ceux qui cherchent',
      flow: { clear: true, nodes: [{ id: 'm', x: 0, y: 50, icon: 'gens', label: 'Les ménages', sub: 'ils ont trop d’argent', k: 1.1 }, { id: 'b', x: 50, y: 50, icon: 'banque', label: 'La banque', tone: 'vert', k: 1.3 }, { id: 'e', x: 100, y: 50, icon: 'usine', label: 'L’entreprise', sub: 'il lui en manque', tone: 'orange', k: 1.1 }], links: [{ from: 'm', to: 'b', by: 'argent', label: 'épargne' }, { from: 'b', to: 'e', tone: 'vert', by: 'argent', label: 'crédit' }] },
    }),
    say('C’est une opération **financière**. Il existe trois familles d’opérations, selon ce qui circule.', {
      top: 'Trois familles d’opérations',
      boxes: { rows: [[['Biens et services', 'acheter du pain, exporter du cacao', 'orange']], [['Répartition', 'verser un salaire, payer un impôt', 'violet']], [['Financières', 'épargner, emprunter', 'vert']]] },
    }),
    q(3),
    say('Tout cela se négocie sur des **marchés** : celui des biens, celui du travail… et celui des **capitaux**, où l’on vend des **actions** et des obligations.', {
      top: 'Les grands marchés',
      boxes: { rows: [[['Biens et services', 'ce que l’on achète', 'orange'], ['Travail', 'l’emploi et les salaires', 'bleu']], [['Monnaie', 'l’argent à court terme', 'jaune'], ['Capitaux', 'actions et obligations', 'vert']], [['Changes', 'échanger des monnaies de pays différents', 'gris']]] },
    }),
    q(4),
  ],
  keep: [
    ['Flux réel', 'travail, marchandises, services', 'vert'],
    ['Flux monétaire', 'l’argent, dans le sens opposé', 'orange'],
    ['Fuites', 'épargne, impôts, importations', 'rouge'],
    ['Injections', 'investissement, dépenses publiques, exportations', 'bleu'],
    ['L’égalité', '(S − I) + (T − G) = X − M', 'violet'],
  ],
});
