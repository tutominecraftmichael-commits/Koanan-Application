/**
 * Scénario : mise en évidence de la force de Laplace (Tle C/D, leçon 8 « Loi de Laplace », mini-leçon 1).
 * Explication « ciblée » n° 4 (fondateur, 2026-12-26).
 * Fil : la tige de Laplace (tige de cuivre OA, bain de mercure, aimant en U) → le champ B (⊗) → on ferme K : la tige
 * dévie → c'est la force de Laplace → on inverse I : autre sens → on retourne l'aimant : autre sens → les deux : même
 * sens → sans aimant ou K ouvert : verticale → plus de I : plus dévié → les rails de Laplace : la barre roule, plus vite
 * avec 4 A qu'avec 2 A, et dans l'autre sens si on inverse I → il faut I et B → l'élève manipule → à retenir → relier.
 * Voix : « bé » (B), « i » (I), « ka » (K), « o », « a ».
 */
import type { ExplainerDef } from '../types';
import { LaplaceStage, type LaplaceState } from '../stages/LaplaceStage';

export const laplaceExplainer: ExplainerDef<LaplaceState> = {
  id: 'terminale_c_physique_l08_p01_force_laplace',
  title: 'La force de Laplace : on la voit',
  question: 'Un aimant peut-il pousser un fil où passe un courant ?',
  Stage: LaplaceStage,
  scenes: [
    {
      id: 'intro',
      text: 'Voici la **tige de Laplace** : une tige de cuivre OA, libre de tourner autour de O. Son bout A trempe dans un bain de **mercure**, un métal liquide qui conduit le courant. Elle passe entre les branches d’un **aimant en U**.',
      say: 'Voici la tige de Laplace : une tige de cuivre o a, libre de tourner autour de o. Son bout a trempe dans un bain de mercure, un métal liquide qui conduit le courant. Elle passe entre les branches d’un aimant en U.',
      state: { mode: 'tige', names: true, hideB: true },
      minMs: 12000,
    },
    {
      id: 'champ',
      text: 'Entre les branches de l’aimant règne un **champ magnétique B**. Ici, il va du pôle N, devant, au pôle S, derrière : il **entre dans l’écran**. On le dessine avec des croix ⊗.',
      say: 'Entre les branches de l’aimant règne un champ magnétique, bé. Ici, il va du pôle nord, devant, au pôle sud, derrière : il entre dans l’écran. On le dessine avec des croix.',
      state: { mode: 'tige', card: 'champ' },
      minMs: 11000,
    },
    {
      id: 'fermer',
      text: 'On **ferme l’interrupteur K** : un courant **I** traverse la tige, de O vers A… et la tige **dévie** ! Elle est poussée sur le côté.',
      say: 'On ferme l’interrupteur ka : un courant, i, traverse la tige, de o vers a… et la tige dévie ! Elle est poussée sur le côté.',
      state: { mode: 'tige', closed: true, from: { closed: false } },
      minMs: 9000,
    },
    {
      id: 'q-observe',
      text: 'Dans l’expérience de la tige de Laplace, que se passe-t-il quand on ferme l’interrupteur ?',
      state: { mode: 'tige', closed: true },
      quiz: {
        kind: 'mcq',
        options: ['L’aimant se déplace', 'Le courant s’arrête', 'La tige dévie', 'La tige chauffe sans bouger'],
        answer: 2,
        explain: 'La tige dévie : elle subit une force. C’est la force électromagnétique de Laplace.',
        details: [
          'K fermé : un courant **I** passe dans la tige.',
          'La tige est dans le champ **B** de l’aimant : elle **dévie**.',
          'Si elle bouge, c’est qu’une **force** agit sur elle.',
        ],
      },
    },
    {
      id: 'force',
      text: 'Cette force s’appelle la **force de Laplace** : c’est la force que subit un conducteur **parcouru par un courant** et placé dans un **champ magnétique**.',
      state: { mode: 'tige', closed: true, showF: true, card: 'def' },
      minMs: 10000,
    },
    {
      id: 'inverser-I',
      text: 'On **échange les bornes** du générateur : le courant va maintenant de A vers O. La tige dévie **dans l’autre sens** !',
      say: 'On échange les bornes du générateur : le courant va maintenant de a vers o. La tige dévie dans l’autre sens !',
      state: { mode: 'tige', closed: true, swapI: true, showF: true, from: { swapI: false }, card: 'invI' },
      minMs: 9000,
    },
    {
      id: 'retourner-B',
      text: 'On remet le courant comme au début, mais on **retourne l’aimant** : B sort maintenant de l’écran (⊙). La tige dévie encore **dans l’autre sens**.',
      say: 'On remet le courant comme au début, mais on retourne l’aimant : bé sort maintenant de l’écran. La tige dévie encore dans l’autre sens.',
      state: { mode: 'tige', closed: true, flipB: true, showF: true, from: { flipB: false }, card: 'invB' },
      minMs: 10000,
    },
    {
      id: 'les-deux',
      text: 'Et si on inverse **les deux**, le courant ET l’aimant ? La tige revient du **même côté** qu’au début : les deux inversions s’annulent.',
      state: { mode: 'tige', closed: true, flipB: true, swapI: true, showF: true, from: { swapI: false }, card: 'both' },
      minMs: 10000,
    },
    {
      id: 'q-deux',
      text: 'Vrai ou faux : si on inverse à la fois le sens du courant et le sens du champ magnétique, la tige de Laplace dévie dans l’autre sens.',
      state: { mode: 'tige', closed: true, flipB: true, swapI: true },
      quiz: {
        kind: 'true_false',
        answer: false,
        explain: 'Faux : inverser I change le sens de la force, inverser B le change encore. Les deux ensemble : la force garde son sens de départ.',
        details: [
          'Inverser **I seul** ou **B seul** : la force change de sens.',
          'Inverser **les deux** : deux changements de sens, qui **s’annulent**.',
          'La tige dévie donc **du même côté** qu’au départ.',
        ],
      },
    },
    {
      id: 'sans-champ',
      text: 'On **enlève l’aimant** : plus de champ. Le courant passe toujours… mais la tige revient **verticale**. Plus de force !',
      state: { mode: 'tige', closed: true, noMagnet: true, from: { noMagnet: false }, card: 'noB' },
      minMs: 9000,
    },
    {
      id: 'ouvert',
      text: 'On remet l’aimant et on **ouvre K** : plus de courant. La tige revient verticale, là aussi.',
      say: 'On remet l’aimant et on ouvre ka : plus de courant. La tige revient verticale, là aussi.',
      state: { mode: 'tige', closed: false, from: { closed: true }, card: 'noI' },
      minMs: 9000,
    },
    {
      id: 'q-ouvrir',
      text: 'Complète la phrase.',
      state: { mode: 'tige' },
      quiz: {
        kind: 'fill',
        sentence: 'La force de Laplace disparaît si l’on supprime le champ magnétique ou si l’on ___ le circuit.',
        bank: ['ferme', 'ouvre', 'allonge', 'chauffe'],
        answer: 1,
        explain: 'Circuit ouvert : plus de courant, donc plus de force. Il faut à la fois un courant et un champ.',
        details: [
          'Sans **champ B** : pas de force.',
          'Sans **courant I** (circuit **ouvert**) : pas de force non plus.',
          'Le piège : « fermer » le circuit, c’est justement faire passer le courant.',
        ],
      },
    },
    {
      id: 'intensite',
      text: 'On passe de 2 A à **5 A** : la tige dévie **plus**. La force grandit avec l’intensité **I** du courant… et aussi avec la valeur du champ **B**.',
      say: 'On passe de deux ampères à cinq ampères : la tige dévie plus. La force grandit avec l’intensité i du courant… et aussi avec la valeur du champ bé.',
      state: { mode: 'tige', closed: true, amps: 5, showF: true, from: { amps: 2 }, card: 'grow' },
      minMs: 10000,
    },
    {
      id: 'rails',
      text: 'Deuxième expérience : les **rails de Laplace**, vus de dessus. Une barre de cuivre est posée sur deux rails, sous le pôle N d’un aimant en U. Le courant passe… et la barre **roule** !',
      say: 'Deuxième expérience : les rails de Laplace, vus de dessus. Une barre de cuivre est posée sur deux rails, sous le pôle nord d’un aimant en U. Le courant passe… et la barre roule !',
      state: { mode: 'rails', names: true, amps: 2, showF: true, card: 'rails' },
      minMs: 12000,
    },
    {
      id: 'rails-vite',
      text: 'Avec **4 A** au lieu de 2 A, la barre part **plus vite** : la force est plus grande. Regarde la barre pâle, celle de 2 A : elle est distancée.',
      say: 'Avec quatre ampères au lieu de deux, la barre part plus vite : la force est plus grande. Regarde la barre pâle, celle de deux ampères : elle est distancée.',
      state: { mode: 'rails', amps: 4, ghostAmps: 2, showF: true, card: 'vite' },
      minMs: 11000,
    },
    {
      id: 'q-rails',
      text: 'Complète la phrase.',
      state: { mode: 'rails', amps: 4, ghostAmps: 2 },
      quiz: {
        kind: 'fill',
        sentence: 'Sur les rails de Laplace, la barre va plus vite si l’on ___ l’intensité du courant.',
        bank: ['diminue', 'annule', 'inverse', 'augmente'],
        answer: 3,
        explain: 'La force de Laplace grandit avec I : plus de courant, plus de force, la barre prend plus de vitesse.',
        details: [
          'La force de Laplace **grandit avec I**.',
          'Plus de force : la barre **accélère plus**.',
          'Les pièges : annuler I supprime la force ; inverser I change seulement le **sens**.',
        ],
      },
    },
    {
      id: 'rails-sens',
      text: 'Et si on inverse le courant ? La barre part **dans l’autre sens**. C’est la même règle que pour la tige.',
      state: { mode: 'rails', amps: 2, swapI: true, showF: true, card: 'invI' },
      minMs: 10000,
    },
    {
      id: 'conditions',
      text: 'Pour avoir une force de Laplace, il faut **deux choses à la fois** : un **courant I** dans le conducteur, et un **champ B** autour de lui.',
      say: 'Pour avoir une force de Laplace, il faut deux choses à la fois : un courant, i, dans le conducteur, et un champ, bé, autour de lui.',
      state: { mode: 'tige', closed: true, showF: true, card: 'cond' },
      minMs: 10000,
    },
    {
      id: 'q-def',
      text: 'La force de Laplace est la force électromagnétique subie par :',
      state: { mode: 'tige', closed: true },
      quiz: {
        kind: 'mcq',
        options: ['Un conducteur parcouru par un courant et placé dans un champ magnétique', 'Un aimant immobile', 'Une charge immobile', 'Un conducteur sans courant placé dans un champ électrique'],
        answer: 0,
        explain: 'Il faut à la fois un conducteur parcouru par un courant et un champ magnétique : c’est ce que montrent la tige et les rails de Laplace.',
        details: [
          'Un **conducteur** (la tige, la barre)…',
          '… **parcouru par un courant** I…',
          '… et **placé dans un champ magnétique** B.',
        ],
      },
    },
    {
      id: 'a-toi',
      text: 'À toi ! Ferme K, inverse le courant, retourne ou enlève l’aimant, change I… et regarde la tige.',
      say: 'À toi ! Ferme ka, inverse le courant, retourne ou enlève l’aimant, change i… et regarde la tige.',
      state: { mode: 'lab' },
      interactive: true,
    },
    {
      id: 'q-panne',
      text: 'On ferme l’interrupteur d’une expérience de tige de Laplace, mais la tige reste verticale. L’aimant est bien en place. Quelle est la cause la plus probable ?',
      state: { mode: 'tige', closed: false },
      quiz: {
        kind: 'mcq',
        options: ['L’aimant est trop puissant', 'Le générateur est mal branché : aucun courant ne passe', 'La tige est en cuivre', 'Le champ magnétique est trop grand'],
        answer: 1,
        explain: 'Avec l’aimant en place, il ne manque que le courant : sans I, pas de force de Laplace.',
        details: [
          'Il faut **I et B**. Le champ B est là (l’aimant est en place).',
          'Si la tige ne bouge pas, c’est qu’il **manque le courant**.',
          'Les pièges : un champ plus fort ferait dévier **plus**, et le cuivre conduit très bien.',
        ],
      },
    },
    {
      id: 'retenir',
      text: 'Retenons : un conducteur parcouru par un courant, dans un champ magnétique, subit la force de Laplace. Sans I ou sans B, pas de force. Inverser I ou B inverse son sens.',
      say: 'Retenons : un conducteur parcouru par un courant, dans un champ magnétique, subit la force de Laplace. Sans i ou sans bé, pas de force. Inverser i ou bé inverse son sens.',
      state: { mode: 'tige', closed: true, overlay: 'recap' },
      minMs: 15000,
    },
    {
      id: 'q-relier',
      text: 'Pour finir, relie chaque situation à ce qu’on observe.',
      state: { mode: 'tige', closed: true, overlay: 'recap' },
      quiz: {
        kind: 'match',
        pairs: [
          ['Courant nul ou champ nul', 'aucune force de Laplace'],
          ['Inverser le sens du courant', 'la force change de sens'],
          ['Barre parcourue par un courant sur des rails', 'la barre se met en mouvement'],
          ['Force de Laplace', 'force sur un courant placé dans un champ B'],
        ],
        explain: 'Sans courant ou sans champ, la force disparaît. Inverser I (ou B) inverse son sens. Sur les rails, elle met la barre en mouvement.',
        details: [
          '**I = 0 ou B = 0 → aucune force**.',
          '**Inverser I → la force change de sens** (pareil pour B).',
          '**Rails → la barre roule**, plus vite si I est plus grand.',
          '**Force de Laplace → un courant dans un champ B**.',
        ],
      },
    },
  ],
};
