/**
 * Scénario : encapsulation, segmentation, contrôle de flux, modes de remise (LMD, ENTD L1, réseaux, chapitre 2, mini-leçon 1).
 * Explication « ciblée » n° 31 (fondateur, 2026-12-28).
 * Fil : le message et les étages → on emballe → ce que contient chaque en-tête → on déballe → on découpe les gros
 * messages → le câble partagé → le morceau perdu → le contrôle de flux → à qui on parle → l'élève emballe → à retenir.
 * Voix : IP = « i pé », TCP = « té cé pé », MAC = « mac », Wi-Fi = « ouifi ».
 */
import type { ExplainerDef } from '../types';
import { EncapsulationStage, type EncapsState } from '../stages/EncapsulationStage';

export const encapsulationExplainer: ExplainerDef<EncapsState> = {
  id: 'lmd_entd_l1_reseaux_ch2_p1_encapsulation',
  title: 'Le voyage d’un message',
  question: 'Que se passe-t-il entre « Envoyer » et « Reçu » ?',
  Stage: EncapsulationStage,
  scenes: [
    {
      id: 'intro',
      text: 'Tu envoies un message. Pour voyager, il passe par plusieurs **étages** dans ta machine : application, transport, réseau, liaison, puis physique. À l’arrivée, l’autre machine a **les mêmes étages**.',
      say: 'Tu envoies un message. Pour voyager, il passe par plusieurs étages dans ta machine : application, transport, réseau, liaison, puis physique. À l’arrivée, l’autre machine a les mêmes étages.',
      state: { mode: 'pile', phase: 'repos', card: 'pile' },
      minMs: 11000,
    },
    {
      id: 'descente',
      text: 'Le message descend. À chaque étage, on lui ajoute un **en-tête**, comme une enveloppe. Transport : c’est un **segment**. Réseau : un **paquet**. Liaison : une **trame**. C’est l’**encapsulation**. Tout en bas, il ne reste que des bits.',
      say: 'Le message descend. À chaque étage, on lui ajoute un en-tête, comme une enveloppe. Transport : c’est un segment. Réseau : un paquet. Liaison : une trame. C’est l’encapsulation. Tout en bas, il ne reste que des zéros et des uns.',
      state: { mode: 'pile', phase: 'descente', card: 'descente' },
      minMs: 15000,
    },
    {
      id: 'q-paquet',
      text: 'Un segment arrive à l’étage réseau, qui lui ajoute un en-tête IP.',
      state: { mode: 'pile', phase: 'repos' },
      quiz: {
        kind: 'fill',
        sentence: 'On obtient ___.',
        bank: ['une trame', 'un paquet', 'un segment plus court', 'des bits'],
        answer: 1,
        explain: 'Segment + en-tête IP = paquet. La trame vient après, à l’étage liaison, avec les adresses MAC.',
        details: ['Transport : **segment**.', 'Réseau : **paquet**.', 'Liaison : **trame**.'],
      },
    },
    {
      id: 'champs',
      text: 'Chaque en-tête a son rôle. **TCP** : les ports, pour trouver la bonne application. **IP** : les adresses du départ et de l’arrivée finale. **MAC** : la machine voisine, sur le même réseau. À la **fin** de la trame, un contrôle d’erreur.',
      say: 'Chaque en-tête a son rôle. Té cé pé : les ports, pour trouver la bonne application. I pé : les adresses du départ et de l’arrivée finale. Mac : la machine voisine, sur le même réseau. À la fin de la trame, un contrôle d’erreur.',
      state: { mode: 'champs', card: 'champs' },
      minMs: 16500,
    },
    {
      id: 'q-champs',
      text: 'Une trame traverse un routeur, puis repart vers le réseau suivant. Quel en-tête est refait pour désigner la nouvelle machine voisine ?',
      state: { mode: 'pile', phase: 'repos' },
      quiz: {
        kind: 'mcq',
        options: ['L’en-tête TCP', 'Aucun : la trame ne change jamais', 'L’en-tête MAC', 'Le message lui-même'],
        answer: 2,
        explain: 'Les adresses MAC ne servent que jusqu’à la machine voisine : elles changent à chaque réseau. Les adresses IP, elles, désignent le départ et l’arrivée finale.',
        details: ['MAC : la machine **voisine**, donc refait à chaque étape.', 'IP : le départ et l’arrivée **finale**.', 'TCP et message : ils servent à **l’arrivée**.'],
      },
    },
    {
      id: 'montee',
      text: 'Les bits arrivent. L’autre machine remonte les étages et retire les enveloppes **dans l’ordre inverse** : d’abord MAC, puis IP, puis TCP. C’est la **désencapsulation**. L’application reçoit le message, tout simple. Une trame mal formée, elle, est jetée.',
      say: 'Les zéros et les uns arrivent. L’autre machine remonte les étages et retire les enveloppes dans l’ordre inverse : d’abord mac, puis i pé, puis té cé pé. C’est la désencapsulation. L’application reçoit le message, tout simple. Une trame mal formée, elle, est jetée.',
      state: { mode: 'pile', phase: 'montee', card: 'montee' },
      minMs: 17000,
    },
    {
      id: 'q-montee',
      text: 'Vrai ou faux : à la réception, la première enveloppe retirée est l’en-tête TCP.',
      state: { mode: 'pile', phase: 'repos' },
      quiz: {
        kind: 'true_false',
        answer: false,
        explain: 'Faux : TCP a été posé en premier, il est donc tout à l’intérieur. On retire d’abord MAC (posé en dernier), puis IP, puis TCP.',
        details: ['Posés au départ : **TCP, IP, MAC**.', 'Retirés à l’arrivée : **MAC, IP, TCP**.', 'Le dernier posé est le **premier** retiré.'],
      },
    },
    {
      id: 'decoupe',
      text: 'Et une vidéo de 500 Mo ? Impossible en une fois : une trame Ethernet ne dépasse pas **1 518 octets**. Alors on **coupe** le fichier en petits morceaux. Chacun a ses en-têtes et son **numéro** : c’est la **segmentation**.',
      say: 'Et une vidéo de cinq cents mégaoctets ? Impossible en une fois : une trame éthèrenette ne dépasse pas mille cinq cent dix-huit octets. Alors on coupe le fichier en petits morceaux. Chacun a ses en-têtes et son numéro : c’est la segmentation.',
      state: { mode: 'segments', seg: 'decoupe', card: 'decoupe' },
      minMs: 13500,
    },
    {
      id: 'q-decoupe',
      text: 'Un fichier de 9 000 octets doit partir. Chaque morceau peut porter au maximum 1 500 octets du fichier.',
      state: { mode: 'segments', seg: 'decoupe' },
      quiz: {
        kind: 'fill',
        sentence: 'Il faut au moins ___ morceaux.',
        bank: ['1 500', '9', '5', '6'],
        answer: 3,
        explain: 'On divise : 9 000 / 1 500 = 6. Il faut donc 6 morceaux, numérotés de 1 à 6.',
        details: ['Taille totale : **9 000** octets.', 'Par morceau : **1 500** octets.', '9 000 / 1 500 = **6**.'],
      },
    },
    {
      id: 'partage',
      text: 'Premier avantage : le câble se **partage**. Tu écoutes de la musique, tu télécharges un document, un courriel arrive : les morceaux passent **à tour de rôle**. C’est le **multiplexage**.',
      say: 'Premier avantage : le câble se partage. Tu écoutes de la musique, tu télécharges un document, un courriel arrive : les morceaux passent à tour de rôle. C’est le multiplexage.',
      state: { mode: 'segments', seg: 'partage', card: 'partage' },
      minMs: 11000,
    },
    {
      id: 'perte',
      text: 'Deuxième avantage : un morceau se perd ? L’arrivée confirme chaque morceau reçu. Si une confirmation n’arrive pas avant le **délai**, on renvoie **seulement** celui-là. Puis les numéros remettent tout dans l’ordre.',
      say: 'Deuxième avantage : un morceau se perd ? L’arrivée confirme chaque morceau reçu. Si une confirmation n’arrive pas avant le délai, on renvoie seulement celui-là. Puis les numéros remettent tout dans l’ordre.',
      state: { mode: 'segments', seg: 'perte', card: 'perte' },
      minMs: 17500,
    },
    {
      id: 'q-perte',
      text: 'Un fichier est envoyé avec TCP en 200 morceaux. Seul le morceau 57 se perd. Que fait l’émetteur ?',
      state: { mode: 'segments', seg: 'partage' },
      quiz: {
        kind: 'mcq',
        options: ['Il renvoie seulement le morceau 57', 'Il renvoie les 200 morceaux', 'Il abandonne le fichier', 'Il renvoie les morceaux 1 à 57'],
        answer: 0,
        explain: 'Chaque morceau est numéroté et confirmé. Sans confirmation pour le 57 avant la fin du délai, on renvoie celui-là et rien d’autre.',
        details: ['Chaque morceau a son **numéro**.', 'Le 57 n’est **pas confirmé** à temps.', 'On renvoie **le 57**, pas le reste.'],
      },
    },
    {
      id: 'flux',
      text: 'Autre souci : un serveur très rapide parle à un petit téléphone. Sa mémoire se remplit, elle va déborder. Le téléphone répond : **doucement !** Le serveur ralentit. C’est le **contrôle de flux**.',
      say: 'Autre souci : un serveur très rapide parle à un petit téléphone. Sa mémoire se remplit, elle va déborder. Le téléphone répond : doucement ! Le serveur ralentit. C’est le contrôle de flux.',
      state: { mode: 'flux', card: 'flux' },
      minMs: 13000,
    },
    {
      id: 'q-flux',
      text: 'Vrai ou faux : le contrôle de flux sert à choisir le chemin le plus court entre deux routeurs.',
      state: { mode: 'flux' },
      quiz: {
        kind: 'true_false',
        answer: false,
        explain: 'Faux : choisir le chemin, c’est le travail du routage. Le contrôle de flux règle la vitesse d’envoi selon ce que le récepteur peut absorber.',
        details: ['Contrôle de flux : **à quelle vitesse** envoyer.', 'Délai d’attente : **quand renvoyer**.', 'Le chemin : c’est le **routage**.'],
      },
    },
    {
      id: 'unimulti',
      text: 'À qui parle-t-on ? À une seule machine : c’est l’**unicast**, comme une page web. À un groupe d’abonnés : c’est le **multicast**, comme la télévision par Internet. Un seul envoi suffit, et le switch le distribue au groupe.',
      say: 'À qui parle-t-on ? À une seule machine : c’est l’unicast, comme une page web. À un groupe d’abonnés : c’est le multicast, comme la télévision par Internet. Un seul envoi suffit, et le switch le distribue au groupe.',
      state: { mode: 'remise', cast: 'unimulti', card: 'unimulti' },
      minMs: 13000,
    },
    {
      id: 'broadcast',
      text: 'À tout le monde : c’est le **broadcast**. Chaque machine du réseau local reçoit le message. Mais le **routeur l’arrête**. Heureusement : sinon, une seule demande inonderait Internet.',
      say: 'À tout le monde : c’est le broadcast. Chaque machine du réseau local reçoit le message. Mais le routeur l’arrête. Heureusement : sinon, une seule demande inonderait Internet.',
      state: { mode: 'remise', cast: 'broadcast', card: 'broadcast' },
      minMs: 11000,
    },
    {
      id: 'q-remise',
      text: 'Une machine demande à tout son réseau local : « Qui a l’adresse 192.168.1.1 ? »',
      state: { mode: 'remise', cast: 'unimulti' },
      quiz: {
        kind: 'fill',
        sentence: 'Ce message est envoyé en ___.',
        bank: ['broadcast', 'unicast', 'multicast'],
        answer: 0,
        explain: 'Elle ne sait pas encore à qui parler : elle demande donc à toutes les machines du réseau local. C’est un broadcast, arrêté par le routeur.',
        details: ['Unicast : **une** machine connue.', 'Multicast : un **groupe** abonné.', 'Broadcast : **toutes** les machines du réseau local.'],
      },
    },
    {
      id: 'a-toi',
      text: 'À toi ! Ton message quitte l’application. Pose les trois en-têtes **dans le bon ordre** pour fabriquer la trame.',
      say: 'À toi ! Ton message quitte l’application. Pose les trois en-têtes dans le bon ordre pour fabriquer la trame.',
      state: { mode: 'lab' },
      interactive: true,
    },
    {
      id: 'q-lab',
      text: 'On capture une trame sur le câble. En partant de l’extérieur, dans quel ordre trouve-t-on ses éléments ?',
      state: { mode: 'pile', phase: 'repos' },
      quiz: {
        kind: 'mcq',
        options: ['TCP, IP, MAC, message', 'IP, MAC, TCP, message', 'Message, TCP, IP, MAC', 'MAC, IP, TCP, message'],
        answer: 3,
        explain: 'Le dernier en-tête posé est le plus à l’extérieur : MAC. Puis on trouve IP, puis TCP, et enfin le message au centre.',
        details: ['Posé en premier : **TCP**, collé au message.', 'Ensuite **IP**.', 'Posé en dernier : **MAC**, à l’extérieur.'],
      },
    },
    {
      id: 'retenir',
      text: 'Retenons : au départ, on **encapsule** ; à l’arrivée, on **désencapsule** à l’envers. Les gros messages sont **segmentés**. Et le **broadcast** s’arrête au routeur.',
      say: 'Retenons : au départ, on encapsule ; à l’arrivée, on désencapsule à l’envers. Les gros messages sont segmentés. Et le broadcast s’arrête au routeur.',
      state: { mode: 'pile', phase: 'tour', overlay: 'recap' },
      minMs: 11000,
    },
    {
      id: 'q-relier',
      text: 'Pour finir, relie chaque mot à ce qu’il veut dire.',
      state: { mode: 'pile', phase: 'tour', overlay: 'recap' },
      quiz: {
        kind: 'match',
        pairs: [
          ['Encapsulation', 'Ajouter un en-tête à chaque étage'],
          ['Segmentation', 'Couper un gros message en morceaux'],
          ['Contrôle de flux', 'Ralentir pour ne pas noyer le récepteur'],
          ['Multicast', 'Envoyer à un groupe abonné'],
        ],
        explain: 'On emballe étage par étage, on coupe ce qui est trop gros, on règle la vitesse sur le récepteur, et on choisit à qui l’on parle.',
        details: ['Encapsulation : **les enveloppes**.', 'Segmentation : **les morceaux numérotés**.', 'Contrôle de flux : **la vitesse**.', 'Multicast : **un groupe**.'],
      },
    },
  ],
};
