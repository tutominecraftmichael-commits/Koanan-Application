import { lesson, pick, q, say } from '../types';

export default lesson({
  title: 'TCP et UDP',
  question: 'Comment deux machines se parlent-elles sans rien perdre ?',
  beats: [
    say('Ton téléphone reçoit en même temps un message, une page web et une vidéo. Pourtant, rien ne se **mélange**. Comment fait-il ?', {
      top: 'Tout arrive en même temps',
      flow: { clear: true, nodes: [{ id: 'm', x: 0, y: 0, icon: 'papier', label: 'Un message', tone: 'vert' }, { id: 'w', x: 0, y: 50, icon: 'page', label: 'Une page web' }, { id: 'v', x: 0, y: 100, icon: 'tele', label: 'Une vidéo', tone: 'orange' }, { id: 't', x: 100, y: 50, icon: 'telephone', label: 'Ton téléphone', tone: 'violet', k: 1.4 }], links: [{ from: 'm', to: 't', tone: 'vert', by: 'papier' }, { from: 'w', to: 't', by: 'page' }, { from: 'v', to: 't', tone: 'orange', by: 'tele', n: 3 }] },
    }),
    say('L’adresse **IP** désigne la **machine**. Le **numéro de port**, lui, désigne l’**application** dans cette machine. Un peu comme un immeuble et ses portes.', {
      top: 'La machine, puis l’application',
      flow: { clear: true, nodes: [{ id: 'i', x: 0, y: 50, icon: 'nuage', label: 'Internet' }, { id: 't', x: 48, y: 50, icon: 'telephone', label: 'Ton téléphone', sub: 'une adresse IP', tone: 'violet', k: 1.4 }, { id: 'a', x: 100, y: 0, icon: 'papier', label: 'Messagerie', sub: 'port 51310', tone: 'vert' }, { id: 'b', x: 100, y: 50, icon: 'page', label: 'Navigateur', sub: 'port 51204' }, { id: 'c', x: 100, y: 100, icon: 'tele', label: 'Vidéo', sub: 'port 51422', tone: 'orange' }], links: [{ from: 'i', to: 't', tone: 'violet', w: 6 }, { from: 't', to: 'a', tone: 'vert', by: 'papier', n: 1 }, { from: 't', to: 'b', by: 'page', n: 1 }, { from: 't', to: 'c', tone: 'orange', by: 'tele', n: 1 }] },
    }),
    say('Du côté du serveur, les services connus ont un port **fixe**, entre 0 et 1023. Par exemple, **443** pour le web sécurisé.', {
      top: 'Des ports fixes côté serveur',
      flow: { clear: true, nodes: [{ id: 's', x: 0, y: 50, icon: 'serveur', label: 'Le serveur', tone: 'vert', k: 1.4 }, { id: 'a', x: 100, y: 0, icon: 'page', label: 'Web sécurisé', val: '443' }, { id: 'b', x: 100, y: 50, icon: 'livre', label: 'Annuaire DNS', val: '53', tone: 'violet' }, { id: 'c', x: 100, y: 100, icon: 'verrou', label: 'Accès à distance', val: '22', tone: 'orange' }], links: [{ from: 's', to: 'a' }, { from: 's', to: 'b', tone: 'violet' }, { from: 's', to: 'c', tone: 'orange' }] },
    }),
    say('De ton côté, chaque connexion reçoit un port **temporaire**. Deux onglets ouverts sur le même site ont donc deux ports **différents**.', {
      top: 'Un port temporaire par connexion',
      flow: { clear: true, nodes: [{ id: 'a', x: 0, y: 0, icon: 'page', label: 'Onglet 1', val: '51204' }, { id: 'b', x: 0, y: 100, icon: 'page', label: 'Onglet 2', val: '51205', tone: 'orange' }, { id: 's', x: 100, y: 50, icon: 'serveur', label: 'Le même site', val: '443', tone: 'vert', k: 1.4 }], links: [{ from: 'a', to: 's', by: 'papier' }, { from: 'b', to: 's', tone: 'orange', by: 'papier' }] },
    }),
    q(0),
    say('Il faut maintenant transporter les données. Avant d’en envoyer, **TCP** vérifie que l’autre est là, par une **poignée de main** en trois temps.', {
      top: 'La poignée de main de TCP',
      flow: { clear: true, nodes: [{ id: 'c', x: 0, y: 50, icon: 'ordinateur', label: 'Le client', k: 1.3 }, { id: 's', x: 100, y: 50, icon: 'serveur', label: 'Le serveur', tone: 'vert', k: 1.3 }] },
    }),
    say('Premier temps : le client envoie **SYN**. Il demande à ouvrir la conversation.', {
      top: '1. SYN',
      flow: { links: [{ from: 'c', to: 's', pay: 'SYN' }], calc: ['SYN : « On peut se parler ? »'] },
    }),
    say('Deuxième temps : le serveur répond **SYN-ACK**. Il a bien reçu la demande, et il demande à son tour.', {
      top: '2. SYN-ACK',
      flow: { links: [{ from: 's', to: 'c', tone: 'vert', pay: 'SYN-ACK' }], unlink: ['c>s'], calc: ['SYN : « On peut se parler ? »', 'SYN-ACK : « Oui. Tu m’entends ? »'] },
    }),
    say('Troisième temps : le client confirme avec **ACK**. La connexion est **ouverte**, les données peuvent partir.', {
      top: '3. ACK',
      flow: { nodes: [{ id: 'c', hot: true }, { id: 's', hot: true }], unlink: ['s>c'], links: [{ from: 'c', to: 's', pay: 'ACK' }], calc: ['SYN : « On peut se parler ? »', 'SYN-ACK : « Oui. Tu m’entends ? »', 'ACK : « Je t’entends. »'] },
    }),
    q(1),
    say('Ensuite, chaque morceau est **numéroté**. À chaque arrivée, le serveur renvoie un **accusé de réception**.', {
      top: 'Tout est numéroté',
      flow: { calc: [], links: [{ from: 'c', to: 's', pay: 'n° 1', by: 'papier' }, { from: 's', to: 'c', tone: 'vert', pay: 'reçu 1', by: 'coche' }] },
    }),
    say('Un morceau se perd en route ? L’accusé de réception n’arrive pas. Au bout d’un moment, TCP **renvoie** le morceau.', {
      top: 'Un morceau perdu',
      flow: { unlink: ['s>c'], links: [{ from: 'c', to: 's', pay: 'n° 2', by: 'papier', cut: true }], calc: ['Pas de réponse : on renvoie le n° 2'] },
    }),
    say('Et si le destinataire est **débordé** ? Il annonce la place qu’il lui reste, sa **fenêtre**. L’expéditeur ralentit : c’est le contrôle de **flux**.', {
      top: 'Ralentir quand il le faut',
      flow: { nodes: [{ id: 's', tone: 'rouge', val: 'presque plein' }], links: [{ from: 'c', to: 's', by: 'papier', n: 1, w: 2 }, { from: 's', to: 'c', tone: 'rouge', pay: 'doucement !' }], calc: [] },
    }),
    q(2),
    say('**UDP** fait le contraire. Pas de poignée de main, pas d’accusé de réception : il envoie, et il **n’attend rien**.', {
      top: 'UDP envoie sans attendre',
      flow: { clear: true, nodes: [{ id: 'c', x: 0, y: 50, icon: 'ordinateur', label: 'L’expéditeur', tone: 'orange', k: 1.3 }, { id: 's', x: 100, y: 50, icon: 'ordinateur', label: 'Le destinataire', tone: 'orange', k: 1.3 }], links: [{ from: 'c', to: 's', tone: 'orange', by: 'papier', n: 5, w: 5 }] },
    }),
    say('Pense à un **appel vidéo** : une image qui arrive en retard ne sert plus à rien. Mieux vaut en **perdre une** que bloquer tout l’appel.', {
      top: 'Pour le direct, la vitesse d’abord',
      flow: { clear: true, nodes: [{ id: 'a', x: 0, y: 30, icon: 'femme', label: 'Elle parle', tone: 'violet', k: 1.3 }, { id: 'b', x: 100, y: 30, icon: 'toi', label: 'Tu l’entends tout de suite', k: 1.3 }, { id: 'x', x: 50, y: 100, icon: 'corbeille', label: 'Une image perdue', sub: 'tant pis, la suivante arrive', tone: 'gris' }], links: [{ from: 'a', to: 'b', tone: 'orange', by: 'tele', n: 4, w: 5 }, { from: 'a', to: 'x', tone: 'gris', dash: true, by: 'tele', n: 1 }] },
    }),
    q(3),
    pick('Tu télécharges un devoir : il ne doit manquer **aucune page**. Touche le bon choix.', 't', ['u'], {
      top: 'Lequel choisir ?',
      flow: { clear: true, nodes: [{ id: 'd', x: 50, y: 0, icon: 'papier', label: 'Ton devoir', tone: 'violet', k: 1.2 }, { id: 't', x: 10, y: 100, txt: 'TCP', label: 'TCP', sub: 'numérote et vérifie', tone: 'vert', k: 1.4 }, { id: 'u', x: 90, y: 100, txt: 'UDP', label: 'UDP', sub: 'envoie sans attendre', tone: 'orange', k: 1.4 }] },
    }),
    say('TCP est **fiable**, mais plus lourd. UDP est **léger** et rapide, et il peut s’adresser à **plusieurs** machines à la fois.', {
      top: 'Face à face',
      versus: { a: { title: 'TCP', tone: 'vert', rows: ['Se connecte d’abord', 'Tout arrive, dans l’ordre', 'En-tête d’au moins 20 octets', 'Une seule machine en face'] }, b: { title: 'UDP', tone: 'orange', rows: ['Envoie directement', 'Des pertes sont possibles', 'En-tête de 8 octets', 'Une ou plusieurs machines'] } },
    }),
    q(4),
    say('Sur un serveur, on regarde souvent l’état des ports. L’état **LISTEN** veut dire : ce service est prêt, et il **attend** des connexions.', {
      top: 'Une porte ouverte',
      flow: { clear: true, nodes: [{ id: 's', x: 50, y: 100, icon: 'serveur', label: 'Port 443 : LISTEN', sub: 'le site attend', tone: 'vert', k: 1.4 }, { id: 'a', x: 0, y: 0, icon: 'telephone', label: 'Visiteur' }, { id: 'b', x: 50, y: 0, icon: 'ordinateur', label: 'Visiteur' }, { id: 'c', x: 100, y: 0, icon: 'telephone', label: 'Visiteur' }], links: [{ from: 'a', to: 's', dash: true, by: 'question', n: 1 }, { from: 'b', to: 's', dash: true, by: 'question', n: 1 }, { from: 'c', to: 's', dash: true, by: 'question', n: 1 }] },
    }),
    say('Et un port **inconnu** qui attend ? C’est peut-être la porte d’un pirate. On laisse donc ouverts seulement les ports **nécessaires**.', {
      top: 'La porte de trop',
      flow: { clear: true, nodes: [{ id: 'p', x: 0, y: 50, icon: 'inconnu', label: 'Un pirate', tone: 'rouge', k: 1.2 }, { id: 'v', x: 50, y: 0, icon: 'question', label: 'Port 4444', sub: 'inconnu', tone: 'rouge' }, { id: 'w', x: 50, y: 100, icon: 'verrou', label: 'Port fermé', tone: 'vert' }, { id: 's', x: 100, y: 50, icon: 'serveur', label: 'Le serveur', tone: 'vert', k: 1.3 }], links: [{ from: 'p', to: 'v', tone: 'rouge', by: 'inconnu', n: 1 }, { from: 'v', to: 's', tone: 'rouge', by: 'inconnu', n: 1 }, { from: 'p', to: 'w', cut: true, by: 'inconnu', n: 1 }] },
    }),
    q(5),
  ],
  keep: [
    ['Adresse IP', 'désigne la machine', 'violet'],
    ['Port', 'désigne l’application', 'bleu'],
    ['Trois temps', 'SYN, SYN-ACK, ACK', 'vert'],
    ['TCP', 'sûr et dans l’ordre, mais plus lent', 'gris'],
    ['UDP', 'rapide, sans connexion : direct, appels', 'orange'],
    ['LISTEN', 'le service attend des connexions', 'turquoise'],
  ],
});
