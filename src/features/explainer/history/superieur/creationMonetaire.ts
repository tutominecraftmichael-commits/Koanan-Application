import { lesson, pick, q, say } from '../types';

export default lesson({
  title: 'La création de monnaie',
  question: 'D’où vient l’argent que prête la banque ?',
  beats: [
    say('Une boulangère demande un prêt de **10 millions** de francs pour acheter un four. La banque dit oui. Mais où prend-elle cet argent ?', {
      top: 'Un prêt de 10 millions',
      scene: { decor: 'banque', props: [['table', 262]], actors: [
        { id: 'b', who: 'homme_politique', x: 302, y: -6, pose: 'parle', mood: 'content', face: -1, say: 'Votre prêt est accordé.' },
        { id: 'c', who: 'commercante', x: 152, from: 20, pose: 'joie', mood: 'content', face: 1 },
      ] },
    }),
    say('Dans l’argent des autres clients ? **Non.** Elle écrit simplement **10 millions** sur le compte de la boulangère. La veille, cet argent n’existait pas.', {
      top: 'Une simple écriture',
      flow: { clear: true, nodes: [{ id: 'a', x: 0, y: 50, icon: 'gens', label: 'Autres clients', sub: 'rien n’a bougé', tone: 'gris' }, { id: 'b', x: 50, y: 50, icon: 'banque', label: 'La banque', tone: 'vert', k: 1.35 }, { id: 'c', x: 100, y: 50, icon: 'femme', label: 'La boulangère', val: '+ 10 millions', tone: 'violet', k: 1.1 }], links: [{ from: 'a', to: 'b', cut: true, by: 'argent', n: 1 }, { from: 'b', to: 'c', tone: 'vert', by: 'argent' }] },
    }),
    say('Dans ses comptes, la banque écrit deux lignes. À l’**actif**, la cliente lui doit 10 millions. Au **passif**, il y a un dépôt de 10 millions.', {
      top: 'Deux lignes en même temps',
      versus: { a: { title: 'Actif', tone: 'bleu', rows: ['Crédit à la boulangère', '+ 10 millions'] }, b: { title: 'Passif', tone: 'violet', rows: ['Compte de la boulangère', '+ 10 millions'] } },
    }),
    say('On dit que **les crédits font les dépôts**. Et c’est de la vraie monnaie : la boulangère peut payer son four avec.', {
      top: 'Les crédits font les dépôts',
      flow: { clear: true, nodes: [{ id: 'c', x: 0, y: 50, icon: 'femme', label: 'La boulangère', tone: 'violet', k: 1.2 }, { id: 'v', x: 100, y: 50, icon: 'boutique', label: 'Vendeur de fours', tone: 'orange', k: 1.2 }], links: [{ from: 'c', to: 'v', tone: 'violet', pay: '10 millions', by: 'argent' }, { from: 'v', to: 'c', tone: 'orange', by: 'feu', n: 1 }] },
    }),
    q(0),
    say('Peut-elle en créer **sans limite** ? Non. La banque centrale l’oblige à garder une part des dépôts : ce sont les **réserves obligatoires**.', {
      top: 'Une limite : les réserves',
      flow: { clear: true, nodes: [{ id: 'd', x: 0, y: 50, icon: 'toi', label: 'Un dépôt' }, { id: 'b', x: 48, y: 50, icon: 'banque', label: 'La banque', tone: 'vert', k: 1.3 }, { id: 'r', x: 100, y: 0, icon: 'verrou', label: 'Banque centrale', sub: 'réserve bloquée', tone: 'orange' }, { id: 'p', x: 100, y: 100, icon: 'argent', label: 'Prêts possibles', tone: 'violet' }], links: [{ from: 'd', to: 'b', by: 'argent' }, { from: 'b', to: 'r', tone: 'orange', w: 2, by: 'piece', n: 1 }, { from: 'b', to: 'p', tone: 'violet', w: 7, by: 'argent' }] },
    }),
    say('Prenons un taux de **10 %**. Sur un dépôt de **100 millions**, la banque bloque 10 millions. Elle peut en prêter **90**.', {
      top: 'Avec un taux de 10 %',
      flow: { nodes: [{ id: 'd', val: '100' }, { id: 'r', val: '10' }, { id: 'p', val: '90' }], calc: ['Bloqué : 10 % × 100 = 10', 'Prêtable : 100 − 10 = 90'] },
    }),
    q(1),
    say('Ces 90 millions servent à payer quelqu’un, qui les dépose dans une **autre banque**. Elle garde 10 %, et prête à son tour **81 millions**.', {
      top: 'De banque en banque',
      flow: { clear: true, nodes: [{ id: 'a', x: 0, y: 50, icon: 'banque', label: 'Banque A', val: '100', tone: 'vert', k: 1.3 }, { id: 'b', x: 36, y: 50, icon: 'banque', label: 'Banque B', val: '90', tone: 'vert', k: 1.15 }, { id: 'c', x: 70, y: 50, icon: 'banque', label: 'Banque C', val: '81', tone: 'vert' }, { id: 'd', x: 100, y: 50, icon: 'banque', val: '73', tone: 'vert', k: 0.85 }], links: [{ from: 'a', to: 'b', tone: 'violet', by: 'argent', n: 1 }, { from: 'b', to: 'c', tone: 'violet', by: 'argent', n: 1 }, { from: 'c', to: 'd', tone: 'violet', by: 'argent', n: 1 }] },
    }),
    say('Et ainsi de suite. À chaque tour, le dépôt est plus **petit**. Mais tous ensemble, ils font un total qui **grandit**.', {
      top: 'Tour après tour',
      chart: { kind: 'barres', title: 'Dépôt à chaque tour (millions de francs)', decimals: 0, data: [['1er tour', 100, 'vert'], ['2e tour', 90, 'vert'], ['3e tour', 81, 'vert'], ['4e tour', 73, 'vert'], ['5e tour', 66, 'vert']] },
    }),
    say('À la fin, les dépôts atteignent **1 000 millions** : dix fois le départ. Ce nombre est le **multiplicateur** : 1 divisé par le taux de réserves.', {
      top: 'Le multiplicateur',
      flow: { clear: true, nodes: [{ id: 'a', x: 0, y: 50, icon: 'argent', label: 'Dépôt de départ', val: '100' }, { id: 'x', x: 48, y: 50, txt: '×10', label: 'Multiplicateur', tone: 'violet', k: 1.25 }, { id: 't', x: 95, y: 50, icon: 'banque', label: 'Total des dépôts', val: '1 000', tone: 'vert', k: 1.5 }], links: [{ from: 'a', to: 'x', by: 'argent', n: 1 }, { from: 'x', to: 't', tone: 'vert', w: 9, by: 'argent', n: 2 }], calc: ['Multiplicateur : 1 ÷ 0,10 = 10', 'Dépôts : 100 × 10 = 1 000'] },
    }),
    q(2),
    say('Attention, un piège ! Ces 1 000 millions contiennent le dépôt du **départ**. Les **nouveaux crédits** valent donc 1 000 moins 100, soit **900 millions**.', {
      top: 'Les nouveaux crédits',
      flow: { calc: ['Dépôts : 100 × 10 = 1 000', 'Nouveaux crédits : 1 000 − 100 = 900'] },
    }),
    q(3),
    say('Et quand la boulangère **rembourse** ? La dette disparaît, et le dépôt aussi. Cette monnaie est **détruite** : elle n’existe plus.', {
      top: 'Rembourser efface la monnaie',
      flow: { clear: true, nodes: [{ id: 'c', x: 0, y: 50, icon: 'femme', label: 'La boulangère', sub: 'elle ne doit plus rien', tone: 'violet', k: 1.2 }, { id: 'b', x: 58, y: 50, icon: 'banque', label: 'La banque', tone: 'vert', k: 1.3 }, { id: 'f', x: 100, y: 50, icon: 'corbeille', label: 'Monnaie détruite', tone: 'gris' }], links: [{ from: 'c', to: 'b', tone: 'violet', pay: '10 millions', by: 'argent' }, { from: 'b', to: 'f', tone: 'gris', dash: true, by: 'argent', n: 1 }] },
    }),
    say('Seul le **capital** est détruit. Les **intérêts**, eux, restent à la banque : ils paient ses salaires et ses impôts.', {
      top: 'Et les intérêts ?',
      flow: { nodes: [{ id: 'i', x: 58, y: 0, icon: 'piece', label: 'Intérêts', sub: 'ils restent', tone: 'jaune' }], links: [{ from: 'b', to: 'i', tone: 'jaune', by: 'piece', n: 1 }] },
    }),
    q(4),
    say('La banque centrale tient donc un **robinet**. Plus le taux de réserves est élevé, plus le multiplicateur est **petit**.', {
      top: 'Le robinet du crédit',
      chart: { kind: 'barres', title: 'Multiplicateur selon le taux de réserves', data: [['Taux de 10 %', 10, 'vert'], ['Taux de 20 %', 5, 'orange'], ['Taux de 25 %', 4, 'rouge']] },
    }),
    pick('Les prix montent trop vite : il faut **freiner** le crédit. Que doit faire la banque centrale ? Touche ton choix.', 'h', ['b'], {
      top: 'À toi de décider',
      flow: { clear: true, nodes: [{ id: 'c', x: 50, y: 0, icon: 'etat', label: 'La banque centrale', tone: 'violet', k: 1.3 }, { id: 'h', x: 10, y: 100, txt: '+', label: 'Augmenter le taux', tone: 'orange', k: 1.3 }, { id: 'b', x: 90, y: 100, txt: '−', label: 'Baisser le taux', tone: 'vert', k: 1.3 }] },
    }),
    q(5),
  ],
  keep: [
    ['Un crédit', 'crée de la monnaie', 'vert'],
    ['Un remboursement', 'détruit cette monnaie', 'rouge'],
    ['Réserves', 'part des dépôts bloquée à la banque centrale', 'orange'],
    ['Multiplicateur', '1 ÷ taux de réserves', 'violet'],
    ['Nouveaux crédits', 'total des dépôts − dépôt de départ', 'bleu'],
  ],
});
