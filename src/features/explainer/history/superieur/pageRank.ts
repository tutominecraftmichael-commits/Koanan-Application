import { lesson, pick, q, say } from '../types';

export default lesson({
  title: 'Indexation et PageRank',
  question: 'Pourquoi une page passe-t-elle devant une autre ?',
  beats: [
    say('Tu tapes une question. En moins d’une seconde, le moteur affiche des pages dans un **ordre précis**. Qui décide de cet ordre ?', {
      top: 'Une question, des pages classées',
      flow: { clear: true, nodes: [{ id: 'toi', x: 0, y: 50, icon: 'toi', label: 'Toi' }, { id: 'm', x: 48, y: 50, icon: 'loupe', label: 'Moteur', k: 1.25 }, { id: 'p1', x: 100, y: 0, icon: 'page', val: '1', tone: 'vert' }, { id: 'p2', x: 100, y: 50, icon: 'page', val: '2' }, { id: 'p3', x: 100, y: 100, icon: 'page', val: '3', tone: 'gris' }], links: [{ from: 'toi', to: 'm', by: 'question', n: 1 }, { from: 'm', to: 'p1', tone: 'vert' }, { from: 'm', to: 'p2' }, { from: 'm', to: 'p3', tone: 'gris' }] },
    }),
    say('Avant de classer, le moteur **range** ce qu’il a trouvé. C’est l’**indexation** : il analyse le texte et le titre de chaque page.', {
      top: 'D’abord, ranger : l’indexation',
      flow: { clear: true, nodes: [{ id: 'a', x: 0, y: 0, icon: 'page', label: 'Page A' }, { id: 'b', x: 0, y: 50, icon: 'page', label: 'Page B' }, { id: 'c', x: 0, y: 100, icon: 'page', label: 'Page C' }, { id: 'r', x: 48, y: 50, icon: 'robot', label: 'Le moteur lit', k: 1.2 }, { id: 'i', x: 100, y: 50, icon: 'livre', label: 'L’index', sub: 'toutes les pages rangées', tone: 'violet', k: 1.25 }], links: [{ from: 'a', to: 'r', by: 'papier', n: 1 }, { from: 'b', to: 'r', by: 'papier', n: 1 }, { from: 'c', to: 'r', by: 'papier', n: 1 }, { from: 'r', to: 'i', tone: 'violet', by: 'papier' }] },
    }),
    say('Souvent, plusieurs adresses montrent le **même contenu**. Le moteur n’en garde qu’une comme référence : c’est la version **canonique**.', {
      top: 'Trois adresses, un seul contenu',
      flow: { clear: true, nodes: [{ id: 'a', x: 0, y: 0, icon: 'page', label: '/robe-rouge', tone: 'vert', hot: true }, { id: 'b', x: 0, y: 50, icon: 'page', label: '/promo/robe', tone: 'gris', dim: true }, { id: 'c', x: 0, y: 100, icon: 'page', label: '/robe?couleur=rouge', tone: 'gris', dim: true }, { id: 'i', x: 100, y: 50, icon: 'livre', label: 'L’index', tone: 'violet', k: 1.25 }], links: [{ from: 'a', to: 'i', tone: 'vert', by: 'papier', label: 'référence' }, { from: 'b', to: 'i', cut: true, by: 'papier', n: 1 }, { from: 'c', to: 'i', cut: true, by: 'papier', n: 1 }] },
    }),
    q(0),
    say('Rien n’est garanti : une page peut ne **jamais** entrer dans l’index. Et y entrer ne donne pas une **bonne place**.', {
      top: 'Aucune garantie',
      flow: { clear: true, nodes: [{ id: 'a', x: 0, y: 0, icon: 'page', label: 'Page ignorée', tone: 'gris' }, { id: 'b', x: 0, y: 100, icon: 'page', label: 'Page indexée' }, { id: 'i', x: 50, y: 50, icon: 'livre', label: 'L’index', tone: 'violet', k: 1.2 }, { id: 'z', x: 100, y: 50, icon: 'loupe', label: 'Résultats', sub: 'page 1… ou page 40 ?', tone: 'orange' }], links: [{ from: 'a', to: 'i', cut: true, by: 'papier', n: 1 }, { from: 'b', to: 'i', by: 'papier' }, { from: 'i', to: 'z', tone: 'orange', dash: true, by: 'question', n: 1 }] },
    }),
    say('Passons au classement. Pour le **PageRank**, un lien d’une page vers une autre est un **vote de confiance**.', {
      top: 'Un lien = un vote',
      flow: { clear: true, nodes: [{ id: 'a', x: 0, y: 0, icon: 'page', label: 'Un blog' }, { id: 'b', x: 0, y: 100, icon: 'page', label: 'Un journal' }, { id: 'c', x: 100, y: 0, icon: 'page', label: 'Une école' }, { id: 't', x: 50, y: 60, icon: 'page', label: 'Ta page', tone: 'vert', hot: true, k: 1.1 }], links: [{ from: 'a', to: 't', tone: 'vert', by: 'coche' }, { from: 'b', to: 't', tone: 'vert', by: 'coche' }, { from: 'c', to: 't', tone: 'vert', by: 'coche' }] },
    }),
    say('Plus elle reçoit de votes, plus sa valeur **grandit**.', {
      top: 'Un lien = un vote',
      flow: { nodes: [{ id: 't', k: 1.65 }] },
    }),
    say('Mais tous les votes ne se valent pas. Celui d’une page **importante** pèse plus lourd que celui d’une page **inconnue**.', {
      top: 'Qui vote ?',
      flow: { clear: true, nodes: [{ id: 'g', x: 0, y: 0, icon: 'page', label: 'Page importante', tone: 'orange', k: 1.6 }, { id: 'x', x: 100, y: 0, icon: 'page', label: 'Page X', tone: 'vert' }, { id: 'p', x: 0, y: 100, icon: 'page', label: 'Page inconnue', tone: 'gris', k: 0.8 }, { id: 'y', x: 100, y: 100, icon: 'page', label: 'Page Y', tone: 'vert' }], links: [{ from: 'g', to: 'x', tone: 'orange', w: 8, by: 'coche' }, { from: 'p', to: 'y', tone: 'gris', w: 2, by: 'coche', n: 1 }] },
    }),
    say('Chacune reçoit **un seul** vote. Pourtant, la page **X** passe devant la page **Y**.', {
      top: 'Un vote de poids',
      flow: { nodes: [{ id: 'x', k: 1.45, val: '1re' }, { id: 'y', k: 0.85, val: '2e' }] },
    }),
    pick('À toi. Touche la page que le PageRank placera **en premier**.', 'm', ['n', 'o'], {
      top: 'Laquelle sera première ?',
      flow: { clear: true, nodes: [{ id: 'g', x: 0, y: 0, icon: 'page', tone: 'orange', k: 1.6 }, { id: 'p', x: 0, y: 100, icon: 'page', tone: 'gris', k: 0.8 }, { id: 'm', x: 58, y: 0, icon: 'page', label: 'Page M' }, { id: 'n', x: 58, y: 100, icon: 'page', label: 'Page N' }, { id: 'o', x: 100, y: 50, icon: 'page', label: 'Page O' }], links: [{ from: 'g', to: 'm', tone: 'orange', w: 8, by: 'coche' }, { from: 'p', to: 'n', tone: 'gris', w: 2, by: 'coche', n: 1 }] },
    }),
    say('Une page **partage** aussi sa valeur entre tous ses liens. Avec **4 liens**, chacun reçoit un quart. Avec **40 liens**, chacun reçoit presque rien.', {
      top: 'La valeur se partage',
      flow: { clear: true, nodes: [{ id: 'a', x: 6, y: 50, icon: 'page', label: '4 liens', tone: 'orange', k: 1.3 }, { id: 'a1', x: 42, y: 0, icon: 'page', k: 0.8 }, { id: 'a2', x: 42, y: 33, icon: 'page', k: 0.8 }, { id: 'a3', x: 42, y: 66, icon: 'page', k: 0.8 }, { id: 'a4', x: 42, y: 100, icon: 'page', k: 0.8 }, { id: 'b', x: 64, y: 50, icon: 'page', label: '40 liens', tone: 'orange', k: 1.3 }, ...[0, 14, 28, 42, 56, 70, 84, 100].map((y, i) => ({ id: `b${i}`, x: 100, y, icon: 'page' as const, k: 0.42, tone: 'gris' as const }))], links: [...['a1', 'a2', 'a3', 'a4'].map((to) => ({ from: 'a', to, tone: 'orange' as const, w: 4, pay: '1/4' })), ...[0, 1, 2, 3, 4, 5, 6, 7].map((i) => ({ from: 'b', to: `b${i}`, tone: 'gris' as const, w: 1.2 }))] },
    }),
    q(1),
    say('Calculons. La page **A** vaut 2 et fait **4 liens**. Elle donne à ta page 2 divisé par 4, soit **0,5**.', {
      top: 'Étape 1 : la part de chaque page',
      flow: { clear: true, nodes: [{ id: 'a', x: 0, y: 0, icon: 'page', label: 'Page A', sub: '4 liens', val: '2', tone: 'orange', k: 1.2 }, { id: 'b', x: 0, y: 100, icon: 'page', label: 'Page B', sub: '1 lien', val: '1', tone: 'violet' }, { id: 't', x: 100, y: 50, icon: 'page', label: 'Ta page', tone: 'vert', hot: true, k: 1.2 }], links: [{ from: 'a', to: 't', tone: 'orange', pay: '0,5' }], calc: ['A donne 2 ÷ 4 = 0,5'] },
    }),
    say('La page **B** vaut 1 et ne fait qu’**un seul** lien : elle donne tout, soit 1. Ta page reçoit donc **1,5** en tout.', {
      top: 'Étape 2 : on additionne',
      flow: { links: [{ from: 'b', to: 't', tone: 'violet', pay: '1' }], calc: ['A donne 2 ÷ 4 = 0,5', 'B donne 1 ÷ 1 = 1', 'Somme : 0,5 + 1 = 1,5'] },
    }),
    say('Dernière étape : le **facteur d’amortissement**, souvent **0,85**. Il rappelle qu’un visiteur ne suit pas toujours les liens.', {
      top: 'Étape 3 : l’amortissement',
      flow: { calc: ['Somme : 0,5 + 1 = 1,5', 'PR = (1 − 0,85) + 0,85 × somme'] },
    }),
    say('On obtient 0,15 plus 0,85 fois 1,5. Le PageRank de ta page est d’environ **1,43**.', {
      voix: 'On obtient zéro virgule quinze, plus zéro virgule quatre-vingt-cinq multiplié par un virgule cinq. Le Péje Rannk de ta page est d’environ un virgule quarante-trois.',
      top: 'Le PageRank de ta page',
      flow: { nodes: [{ id: 't', val: '1,43', k: 1.4 }], calc: ['Somme : 0,5 + 1 = 1,5', 'PR = (1 − 0,85) + 0,85 × somme', 'PR = 0,15 + 0,85 × 1,5 ≈ 1,43'] },
    }),
    q(2),
    say('Aujourd’hui, le PageRank n’est plus qu’**un signal** parmi d’autres. Le **contenu**, la vitesse et la lecture sur téléphone comptent beaucoup.', {
      top: 'Un signal parmi d’autres',
      flow: { clear: true, nodes: [{ id: 'c', x: 0, y: 0, icon: 'livre', label: 'Contenu', tone: 'vert' }, { id: 'v', x: 0, y: 50, icon: 'vitesse', label: 'Vitesse', tone: 'vert' }, { id: 'l', x: 0, y: 100, icon: 'page', label: 'PageRank', tone: 'gris', k: 0.85 }, { id: 't', x: 100, y: 0, icon: 'telephone', label: 'Téléphone' }, { id: 'u', x: 100, y: 50, icon: 'gens', label: 'Usage' }, { id: 'i', x: 100, y: 100, icon: 'cerveau', label: 'IA', tone: 'violet' }, { id: 'z', x: 50, y: 50, icon: 'loupe', label: 'Classement', tone: 'orange', k: 1.4, hot: true }], links: [{ from: 'c', to: 'z', tone: 'vert', w: 5 }, { from: 'v', to: 'z', tone: 'vert', w: 4 }, { from: 'l', to: 'z', tone: 'gris', w: 2 }, { from: 't', to: 'z', w: 4 }, { from: 'u', to: 'z', w: 4 }, { from: 'i', to: 'z', tone: 'violet', w: 4 }] },
    }),
    q(3),
    say('Et le moteur ne compare plus seulement des mots. La recherche **lexicale** cherche les mêmes mots. La recherche **sémantique** cherche le **sens**.', {
      top: 'Les mots, puis le sens',
      versus: { a: { title: 'Lexicale', tone: 'orange', rows: ['Compare les mots', 'Il faut le mot exact', '« pas cher » ≠ « abordable »'] }, b: { title: 'Sémantique', tone: 'vert', rows: ['Compare le sens', 'Comprend l’intention', '« pas cher » ≈ « abordable »'] } },
    }),
    say('Tu cherches « téléphone qui tient longtemps ». Une page sur l’**autonomie de la batterie** sort en premier. Aucun mot en commun, mais le **même sens**.', {
      top: 'Aucun mot en commun',
      flow: { clear: true, nodes: [{ id: 'a', x: 0, y: 50, icon: 'telephone', label: 'téléphone qui tient longtemps', sub: 'ta recherche' }, { id: 's', x: 50, y: 50, icon: 'cerveau', label: 'Le sens', tone: 'violet', k: 1.3 }, { id: 'b', x: 100, y: 50, icon: 'batterie', label: 'autonomie de la batterie', sub: 'la page trouvée', tone: 'vert' }], links: [{ from: 'a', to: 's', by: 'question', n: 1 }, { from: 's', to: 'b', tone: 'vert', by: 'coche', n: 1 }] },
    }),
    q(4),
    say('Pour comprendre, il reconnaît des choses précises : une personne, un lieu, un produit. Ce sont des **entités**, avec des **liens** entre elles.', {
      top: 'Des choses, pas des mots',
      flow: { clear: true, nodes: [{ id: 'a', x: 0, y: 0, icon: 'femme', label: 'Une autrice', tone: 'violet' }, { id: 'l', x: 100, y: 0, icon: 'livre', label: 'Un roman' }, { id: 'm', x: 0, y: 100, icon: 'musee', label: 'Un musée', tone: 'orange' }, { id: 'v', x: 100, y: 100, icon: 'ville', label: 'Une ville', tone: 'gris' }], links: [{ from: 'a', to: 'l', tone: 'violet', label: 'a écrit' }, { from: 'm', to: 'v', tone: 'orange', label: 'situé à' }] },
    }),
    say('Dans « horaires du musée », l’entité est le **musée**, et l’intention est de connaître les **horaires**. Le moteur peut répondre tout de suite.', {
      top: 'Entité et intention',
      flow: { clear: true, nodes: [{ id: 'q', x: 0, y: 50, icon: 'loupe', label: 'horaires du musée' }, { id: 'm', x: 58, y: 0, icon: 'musee', label: 'le musée', sub: 'l’entité', tone: 'orange' }, { id: 'h', x: 58, y: 100, icon: 'horloge', label: 'les horaires', sub: 'l’intention', tone: 'violet' }, { id: 'r', x: 100, y: 50, icon: 'coche', label: '9 h – 17 h', tone: 'vert' }], links: [{ from: 'q', to: 'm', tone: 'orange' }, { from: 'q', to: 'h', tone: 'violet' }, { from: 'm', to: 'r', tone: 'vert' }, { from: 'h', to: 'r', tone: 'vert' }] },
    }),
    q(5),
  ],
  keep: [
    ['Canonique', 'l’adresse de référence parmi des doublons', 'vert'],
    ['Un lien', 'un vote ; il pèse plus s’il vient d’une page importante', 'orange'],
    ['Le partage', 'PageRank de la page ÷ nombre de ses liens', 'violet'],
    ['La formule', '(1 − d) + d × somme, avec d = 0,85', 'bleu'],
    ['Sémantique', 'le sens et l’intention, pas les mots exacts', 'gris'],
  ],
});
