/**
 * Scénario : repère de temps et types de trajectoires (2nde C, leçon 1 « Le mouvement », mini-leçon 4).
 * Fil : un mouvement se passe aussi dans le temps → le 100 m d'Awa : on déclenche le chrono, t = 0 s, l'origine
 * des dates (on la choisit) → dates t₁ = 3 s et t₂ = 15 s → durée Δt = t₂ − t₁ = 12 s, en secondes → le chrono de
 * Yao, lancé 3 s plus tôt : autres dates (6 s, 18 s), même durée → une durée est toujours positive → on marque
 * Awa chaque seconde, on relie : la trajectoire, ici rectiligne → goutte de pluie (rectiligne), pale d'éolienne
 * (circulaire), ballon lancé (curviligne) → piège : la valve d'une roue de vélo, cercle vu du vélo, arches vues
 * du sol : la trajectoire dépend du référentiel → l'élève compare → à retenir → relier.
 * Voix : les lettres sont écrites comme elles se prononcent (« té un » pour t₁, « delta té » pour Δt).
 */
import type { ExplainerDef } from '../types';
import { TrackStage, type TrackState } from '../stages/TrackStage';

const race: TrackState = { mode: 'race', race: 'done', timeline: true, dates: true };
const allTypes: TrackState = { mode: 'types', types: ['rect', 'circ', 'curv'] };

export const timeAndPathExplainer: ExplainerDef<TrackState> = {
  id: 'seconde_c_physique_ch1_p4_temps_trajectoire',
  title: 'Le temps et la trajectoire',
  question: 'Quand se passe un mouvement, et quelle forme a-t-il ?',
  Stage: TrackStage,
  scenes: [
    {
      id: 'intro',
      text: 'Jusqu’ici, on a dit **où** est un objet. Mais un mouvement, ça se passe aussi **dans le temps**. Regarde Awa : elle va courir le 100 mètres.',
      say: 'Jusqu’ici, on a dit où est un objet. Mais un mouvement, ça se passe aussi dans le temps. Regarde Awa : elle va courir le cent mètres.',
      state: { mode: 'race', race: 'ready', focus: 'awa' },
      minMs: 5500,
    },
    {
      id: 'chrono',
      text: 'Pour l’espace, on avait un repère. Pour le temps aussi, il faut un **repère de temps**. Son outil : le **chronomètre**.',
      state: { mode: 'race', race: 'ready', focus: 'chrono' },
      minMs: 5000,
    },
    {
      id: 'origine',
      text: 'On déclenche le chrono : à cet instant, il affiche **t = 0 s**. C’est l’**origine des dates**. C’est nous qui la choisissons.',
      say: 'On déclenche le chrono : à cet instant, il affiche té égale zéro seconde. C’est l’origine des dates. C’est nous qui la choisissons.',
      state: { mode: 'race', race: 'play', timeline: true },
      minMs: 8500,
    },
    {
      id: 'dates',
      text: 'Awa part quand le chrono affiche 3 s : c’est la **date t₁ = 3 s**. Elle franchit l’arrivée à la **date t₂ = 15 s**.',
      say: 'Awa part quand le chrono affiche trois secondes : c’est la date té un, égale trois secondes. Elle franchit l’arrivée à la date té deux, égale quinze secondes.',
      state: { mode: 'race', race: 'play', timeline: true, dates: true },
      minMs: 8500,
    },
    {
      id: 'duree',
      text: 'Combien de temps a-t-elle couru ? C’est la **durée** : Δt = t₂ − t₁ = 15 − 3 = **12 s**.',
      say: 'Combien de temps a-t-elle couru ? C’est la durée : delta té égale té deux moins té un. Quinze moins trois : douze secondes.',
      state: { ...race, delta: true },
      minMs: 6000,
    },
    {
      id: 'unite',
      text: 'Dates et durées se mesurent en **secondes** : c’est l’unité de temps du Système international.',
      state: { ...race, delta: true },
      minMs: 4500,
    },
    {
      id: 'q-duree',
      text: 'Un mobile part à la date t₁ = 4,5 s et arrive à la date t₂ = 11,2 s. Quelle est la durée Δt du trajet ?',
      state: { ...race },
      quiz: {
        kind: 'mcq',
        options: ['15,7 s', '4,5 s', '6,7 s', '11,2 s'],
        answer: 2,
        explain: 'Δt = t₂ − t₁ = 11,2 − 4,5 = 6,7 s.',
        details: [
          'Une durée, c’est toujours **arrivée moins départ** : **Δt = t₂ − t₁**.',
          'Ici : 11,2 − 4,5 = **6,7 s**.',
          'Le piège : 15,7 s, c’est l’addition des deux dates. Et 4,5 s ou 11,2 s, ce sont des **dates** (des instants), pas des durées.',
        ],
      },
    },
    {
      id: 'yao',
      text: 'Yao, lui, avait lancé son chrono **3 s plus tôt**. Pour lui, Awa part à t₁ = 6 s et arrive à t₂ = 18 s. Les dates changent !',
      say: 'Yao, lui, avait lancé son chrono trois secondes plus tôt. Pour lui, Awa part à té un égale six secondes, et arrive à té deux égale dix-huit secondes. Les dates changent !',
      state: { mode: 'race', race: 'play', timeline: true, dates: true, yao: true },
      minMs: 8500,
    },
    {
      id: 'meme-duree',
      text: 'Mais la durée ? 18 − 6 = **12 s**. Pareil ! Les dates dépendent de l’origine choisie, la durée, **non**.',
      say: 'Mais la durée ? Dix-huit moins six : douze secondes. Pareil ! Les dates dépendent de l’origine choisie, la durée, non.',
      state: { ...race, yao: true, delta: true },
      minMs: 6000,
    },
    {
      id: 'positive',
      text: 'Et une durée est toujours **positive** : t₂ vient après t₁, et le temps ne recule jamais.',
      say: 'Et une durée est toujours positive : té deux vient après té un, et le temps ne recule jamais.',
      state: { ...race, delta: true },
      minMs: 5000,
    },
    {
      id: 'q-origine',
      text: 'Vrai ou faux : si on change l’origine des dates, la durée de la course d’Awa change aussi.',
      state: { ...race, yao: true },
      quiz: {
        kind: 'true_false',
        answer: false,
        explain: 'Faux. Les dates changent (3 s et 15 s pour Awa, 6 s et 18 s pour Yao), mais la durée reste 12 s : les deux chronos avancent ensemble.',
        details: [
          'Changer l’origine des dates, c’est déclencher le chrono à un autre moment : **toutes les dates** sont décalées d’autant.',
          'Pour Awa : 15 − 3 = **12 s**. Pour Yao : 18 − 6 = **12 s**. Le décalage s’annule dans la soustraction.',
          'Les **dates** dépendent de l’origine ; la **durée**, jamais.',
        ],
      },
    },
    {
      id: 'positions',
      text: 'Maintenant, la forme du chemin. On marque la position d’Awa **chaque seconde**, pendant qu’elle court.',
      state: { mode: 'race', race: 'play', dots: true },
      minMs: 8500,
    },
    {
      id: 'trajectoire',
      text: 'Relie tous ces points : c’est la **trajectoire**. C’est l’ensemble des positions successives occupées par le mobile.',
      state: { mode: 'race', race: 'done', dots: true, path: true },
      minMs: 5500,
    },
    {
      id: 'rectiligne',
      text: 'Ici, c’est une ligne droite : la trajectoire d’Awa est **rectiligne**.',
      state: { mode: 'race', race: 'done', dots: true, path: true },
      minMs: 4000,
    },
    {
      id: 'goutte',
      text: 'D’autres exemples. Une goutte de pluie qui tombe sans vent : tout droit, vers le bas. **Rectiligne** aussi !',
      state: { mode: 'types', types: ['rect'], highlight: 'rect' },
      minMs: 5000,
    },
    {
      id: 'eolienne',
      text: 'La pointe d’une pale d’éolienne, elle, tourne en rond : sa trajectoire est un cercle. Elle est **circulaire**.',
      state: { mode: 'types', types: ['rect', 'circ'], highlight: 'circ' },
      minMs: 5500,
    },
    {
      id: 'ballon',
      text: 'Et un ballon lancé ? Il monte, puis redescend, en courbe : sa trajectoire est **curviligne**.',
      state: { ...allTypes, highlight: 'curv' },
      minMs: 5500,
    },
    {
      id: 'q-type',
      text: 'Un enfant est assis sur un manège qui tourne. Par rapport au sol, quelle est sa trajectoire ?',
      state: { ...allTypes },
      quiz: {
        kind: 'mcq',
        options: ['Rectiligne', 'Circulaire', 'Curviligne en arches', 'Il n’a pas de trajectoire'],
        answer: 1,
        explain: 'Le manège tourne autour de son axe : l’enfant fait des tours, toujours à la même distance du centre. Sa trajectoire est un cercle : circulaire.',
        details: [
          'L’enfant reste à la **même distance** du centre du manège, et il tourne autour.',
          'L’ensemble de ses positions forme un **cercle** : la trajectoire est **circulaire**, comme la pointe de la pale d’éolienne.',
          'Le piège : « il n’a pas de trajectoire ». Par rapport au manège, il est au repos ; mais par rapport au **sol**, il bouge bien.',
        ],
      },
    },
    {
      id: 'valve',
      text: 'Attention, piège ! Regarde la petite **valve** rouge, sur la roue du vélo de Yao.',
      state: { mode: 'wheel', view: 'bike', focus: 'valve' },
      minMs: 4500,
    },
    {
      id: 'cercle',
      text: 'Vue depuis le vélo, la valve tourne autour du centre de la roue : elle dessine un **cercle**. Trajectoire circulaire.',
      state: { mode: 'wheel', view: 'bike', trace: true },
      minMs: 6500,
    },
    {
      id: 'arches',
      text: 'Mais vue depuis le sol, la même valve avance en tournant : elle dessine des **arches**. Trajectoire curviligne !',
      state: { mode: 'wheel', view: 'ground', trace: true },
      minMs: 9000,
    },
    {
      id: 'depend',
      text: 'Même valve, deux trajectoires. Retiens : la trajectoire **dépend du référentiel**, comme le mouvement lui-même.',
      state: { mode: 'wheel', view: 'ground', trace: true },
      minMs: 5500,
    },
    {
      id: 'a-toi',
      text: 'À toi ! Regarde la valve depuis le vélo, puis depuis le sol, et compare les deux dessins.',
      state: { mode: 'wheel', view: 'bike', trace: true },
      interactive: true,
    },
    {
      id: 'q-velo',
      text: 'Un vélo roule en ligne droite. Par rapport au sol, quelle est la trajectoire de la valve de sa roue ?',
      state: { mode: 'wheel', view: 'ground' },
      quiz: {
        kind: 'mcq',
        options: ['Un cercle : circulaire', 'Des arches : curviligne', 'Une ligne droite : rectiligne', 'Un seul point : elle ne bouge pas'],
        answer: 1,
        explain: 'Par rapport au sol, la valve tourne ET avance avec le vélo : elle dessine des arches, une trajectoire curviligne. Le cercle, c’est par rapport au vélo.',
        details: [
          'Par rapport au **vélo**, la valve ne fait que tourner autour du centre de la roue : un **cercle**.',
          'Par rapport au **sol**, elle tourne **et** elle avance avec le vélo : les deux se combinent en **arches**. C’est une trajectoire **curviligne**.',
          'C’est la même valve : seule la trajectoire change, parce que le **référentiel** a changé.',
        ],
      },
    },
    {
      id: 'retenir',
      text: 'Retenons. L’origine des dates, on la choisit. La durée Δt = t₂ − t₁, toujours positive. Et la trajectoire, rectiligne, circulaire ou curviligne, dépend du référentiel.',
      say: 'Retenons. L’origine des dates, on la choisit. La durée, delta té égale té deux moins té un, est toujours positive. Et la trajectoire, rectiligne, circulaire ou curviligne, dépend du référentiel.',
      state: { ...race, overlay: 'recap' },
      minMs: 9000,
    },
    {
      id: 'q-relier',
      text: 'Pour finir, relie chaque élément à ce qu’il représente.',
      state: { ...race, overlay: 'recap' },
      quiz: {
        kind: 'match',
        pairs: [
          ['t = 0 s', 'l’origine des dates'],
          ['t₂ − t₁', 'la durée Δt'],
          ['la pointe d’une pale d’éolienne', 'trajectoire circulaire'],
          ['un ballon lancé', 'trajectoire curviligne'],
        ],
        explain: 't = 0 s : l’origine des dates, choisie. t₂ − t₁ : la durée. La pale d’éolienne tourne en rond : circulaire. Le ballon lancé fait une courbe : curviligne.',
        details: [
          '**t = 0 s → l’origine des dates** : l’instant où l’on déclenche le chrono.',
          '**t₂ − t₁ → la durée Δt** : arrivée moins départ, toujours positive.',
          '**La pointe d’une pale d’éolienne → trajectoire circulaire** : un cercle.',
          '**Un ballon lancé → trajectoire curviligne** : une courbe qui monte puis redescend.',
        ],
      },
    },
  ],
};
