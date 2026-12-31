import { lesson, pick, q, say } from '../types';

export default lesson({
  title: 'L’IA, les centres de données et le PUE',
  question: 'Que consomme vraiment une question posée à une IA ?',
  beats: [
    say('Tu poses une question à une IA. La réponse arrive en deux secondes… mais elle vient d’un bâtiment comme celui-ci : un **centre de données**.', {
      top: 'Derrière ton écran',
      scene: { decor: 'datacenter', actors: [
        { id: 't', who: 'femme_politique', x: 150, from: 20, pose: 'montre', mood: 'content', face: 1, say: 'Ta question est arrivée ici.' },
        { id: 'o', who: 'ouvrier', x: 292, pose: 'ecrit', mood: 'neutre', face: -1 },
      ] },
    }),
    say('Des milliers de serveurs y tournent **jour et nuit**. En **2024**, ces centres ont consommé près de **1,5 %** de l’électricité du monde.', {
      top: 'Une énorme consommation',
      chart: { kind: 'parts', title: 'L’électricité du monde en 2024', decimals: 1, data: [['Centres de données', 1.5, 'rouge'], ['Tout le reste', 98.5, 'gris']], note: 'Agence internationale de l’énergie, 2025' },
    }),
    say('En **2030**, ce serait environ **945 térawattheures**, contre **415** en 2024. La première cause de cette hausse, c’est l’**IA**.', {
      top: 'Une hausse très rapide',
      chart: { kind: 'barres', title: 'Électricité des centres de données', unit: 'TWh', data: [['2024', 415, 'bleu'], ['2030 (prévu)', 945, 'rouge']], note: 'Agence internationale de l’énergie, 2025' },
    }),
    q(0),
    say('Une IA consomme à **deux moments**. D’abord l’**entraînement** : des milliers de puces calculent pendant des semaines pour apprendre.', {
      top: '1. L’entraînement',
      flow: { clear: true, nodes: [{ id: 'd', x: 0, y: 0, icon: 'livre', label: 'Textes et images' }, { id: 'e', x: 0, y: 100, icon: 'eclair', label: 'Électricité', tone: 'jaune' }, { id: 'p', x: 50, y: 50, icon: 'puce', label: 'Milliers de puces', tone: 'vert', k: 1.3 }, { id: 'i', x: 100, y: 50, icon: 'cerveau', label: 'L’IA apprend', tone: 'violet', k: 1.2 }], links: [{ from: 'd', to: 'p', by: 'papier', n: 3 }, { from: 'e', to: 'p', tone: 'jaune', by: 'eclair', n: 3, w: 9 }, { from: 'p', to: 'i', tone: 'violet' }] },
    }),
    say('C’est très coûteux, mais on ne le fait **qu’une fois**. Ensuite vient l’**inférence** : l’IA déjà entraînée répond. Une réponse consomme **très peu**.', {
      top: '2. L’inférence',
      flow: { clear: true, nodes: [{ id: 't0', x: 0, y: 50, icon: 'telephone', label: 'Une question' }, { id: 'i', x: 58, y: 50, icon: 'cerveau', label: 'L’IA répond', tone: 'violet', k: 1.4 }, { id: 'e', x: 100, y: 50, icon: 'eclair', label: 'Électricité', tone: 'jaune', k: 0.6 }], links: [{ from: 't0', to: 'i', by: 'question', n: 1 }, { from: 'i', to: 't0', tone: 'violet', by: 'coche', n: 1 }, { from: 'e', to: 'i', tone: 'jaune', w: 2, by: 'eclair', n: 1 }] },
    }),
    say('Oui, mais il y a des **milliards** de questions. Un petit coût répété des milliards de fois finit par **dépasser** celui de l’entraînement.', {
      top: 'Un petit coût, des milliards de fois',
      flow: { nodes: [{ id: 'e', k: 1.7 }, { id: 't0', y: 0, k: 0.72, label: '' }, ...[1, 2, 3, 4].map((i) => ({ id: `t${i}`, x: 0, y: i * 25, icon: 'telephone' as const, k: 0.72 }))], unlink: ['i>t0'], links: [{ from: 'e', to: 'i', tone: 'jaune', w: 11, by: 'eclair', n: 2 }, ...[0, 1, 2, 3, 4].map((i) => ({ from: `t${i}`, to: 'i', w: 2, by: 'question' as const, n: 1 }))] },
    }),
    q(1),
    q(2),
    say('Entrons dans le centre. Une partie de l’électricité fait tourner les **serveurs**. Le reste sert surtout à les **refroidir**, car ils chauffent beaucoup.', {
      top: 'Où part l’électricité ?',
      flow: { clear: true, nodes: [{ id: 'e', x: 0, y: 50, icon: 'eclair', label: 'Électricité reçue', tone: 'jaune', k: 1.3 }, { id: 's', x: 100, y: 0, icon: 'serveur', label: 'Serveurs', tone: 'vert', k: 1.3 }, { id: 'f', x: 100, y: 100, icon: 'froid', label: 'Refroidissement', sub: 'éclairage, pertes', tone: 'bleu' }], links: [{ from: 'e', to: 's', tone: 'vert', w: 12, by: 'eclair', n: 3 }, { from: 'e', to: 'f', tone: 'bleu', w: 4, by: 'eclair', n: 1 }] },
    }),
    say('Ce centre reçoit **1 300 mégawattheures**. Les serveurs en utilisent **1 000**. Les **300** autres ne calculent rien du tout.', {
      top: 'Où part l’électricité ?',
      flow: { nodes: [{ id: 'e', val: '1 300' }, { id: 's', val: '1 000' }, { id: 'f', val: '300' }] },
    }),
    say('Le **PUE** compare les deux : l’électricité **totale**, divisée par celle des **serveurs**. Ici, 1 300 divisé par 1 000, soit **1,3**.', {
      top: 'Le calcul du PUE',
      flow: { calc: ['PUE = total ÷ serveurs', 'PUE = 1 300 ÷ 1 000 = 1,3'] },
    }),
    say('Un PUE de **1** serait parfait : tout irait aux serveurs. Plus il s’éloigne de 1, plus le centre **gaspille**.', {
      top: 'Le plus près possible de 1',
      chart: { kind: 'barres', title: 'Électricité reçue pour 1 utile aux serveurs', decimals: 1, max: 2.2, data: [['Parfait', 1, 'vert'], ['Notre centre', 1.3, 'bleu'], ['Centre mal réglé', 2, 'rouge']] },
    }),
    q(3),
    q(5),
    say('Sous un climat **chaud**, la climatisation travaille davantage. L’électricité hors serveurs augmente, et le PUE monte avec elle.', {
      top: 'L’effet de la chaleur',
      flow: { clear: true, nodes: [{ id: 'o', x: 50, y: 0, icon: 'soleil', label: 'Il fait chaud', tone: 'orange', k: 1.2 }, { id: 'e', x: 0, y: 100, icon: 'eclair', label: 'Électricité', tone: 'jaune' }, { id: 'f', x: 50, y: 100, icon: 'froid', label: 'Climatisation', k: 1.5 }, { id: 's', x: 100, y: 100, icon: 'serveur', label: 'Serveurs', tone: 'vert' }], links: [{ from: 'o', to: 'f', tone: 'orange', by: 'feu', n: 2 }, { from: 'e', to: 'f', tone: 'jaune', w: 9, by: 'eclair', n: 3 }, { from: 'f', to: 's', by: 'goutte', n: 2 }] },
    }),
    q(4),
    say('Mais le PUE ne dit pas tout. Le centre **A** gaspille peu, avec du **gaz**. Le centre **B** gaspille un peu plus, avec l’eau d’un **barrage**.', {
      top: 'Deux centres à comparer',
      flow: { clear: true, nodes: [{ id: 'g', x: 0, y: 0, icon: 'gaz', label: 'Centrale à gaz', tone: 'gris' }, { id: 'a', x: 0, y: 100, icon: 'datacenter', label: 'Centre A', sub: 'PUE 1,3', tone: 'orange', k: 1.2 }, { id: 'h', x: 100, y: 0, icon: 'barrage', label: 'Barrage' }, { id: 'b', x: 100, y: 100, icon: 'datacenter', label: 'Centre B', sub: 'PUE 1,6', tone: 'vert', k: 1.2 }], links: [{ from: 'g', to: 'a', tone: 'gris', w: 5, by: 'eclair' }, { from: 'h', to: 'b', w: 7, by: 'eclair' }] },
    }),
    pick('Lequel peut rejeter **le moins de CO₂** ? Touche-le.', 'b', ['a'], { top: 'Le moins de CO₂ ?' }),
    say('C’est **B** : il consomme un peu plus, mais son électricité pollue peu. On regarde donc le **PUE**, puis l’**origine** de l’électricité.', {
      top: 'Deux questions à se poser',
      flow: { nodes: [{ id: 'n', x: 50, y: 0, icon: 'nuage', label: 'CO₂', tone: 'gris', k: 1.5 }, { id: 'b', hot: true }], links: [{ from: 'a', to: 'n', tone: 'gris', w: 7, label: 'beaucoup', at: 0.4 }, { from: 'b', to: 'n', tone: 'vert', w: 2, label: 'peu', at: 0.4 }] },
    }),
  ],
  keep: [
    ['Entraînement', 'très coûteux, mais une seule fois', 'violet'],
    ['Inférence', 'petit coût, répété des milliards de fois', 'orange'],
    ['PUE', 'électricité totale ÷ électricité des serveurs', 'bleu'],
    ['PUE proche de 1', 'le centre gaspille peu', 'vert'],
    ['Climat chaud', 'plus de climatisation, donc un PUE plus haut', 'rouge'],
    ['Origine', 'gaz ou barrage : le CO₂ change', 'gris'],
  ],
});
