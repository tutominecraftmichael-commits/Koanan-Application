/**
 * Scénario : les trois référentiels classiques (2nde C, leçon 1 « Le mouvement », mini-leçon 2).
 * Fil : quel repère choisir ? ça dépend de la taille du voyage → la rue (Yao à vélo) : référentiel terrestre →
 * on dézoome : la Terre tourne, ton repère collé au sol tourne avec elle → origine au centre de la Terre, axes vers
 * trois étoiles lointaines : géocentrique (satellites, Lune ; la Terre y tourne en 23 h 56 min) → on dézoome
 * encore : Mars fait des boucles si la Terre reste au centre, un tour simple avec le Soleil au centre :
 * héliocentrique (Copernic) → l'élève dézoome lui-même → pourquoi pas toujours le plus grand (la pomme, 30 km/s)
 * → questions → à retenir → relier.
 */
import type { ExplainerDef } from '../types';
import { SpaceStage, type SpaceState } from '../stages/SpaceStage';

const ground: SpaceState = { level: 'ground' };
const earth: SpaceState = { level: 'earth' };
const sun: SpaceState = { level: 'sun', mars: 'helio' };

export const referenceFramesExplainer: ExplainerDef<SpaceState> = {
  id: 'seconde_c_physique_ch1_p2_referentiels',
  title: 'Les trois référentiels',
  question: 'Quel repère choisir pour étudier un mouvement ?',
  Stage: SpaceStage,
  scenes: [
    {
      id: 'intro',
      text: 'La dernière fois, on a vu qu’un mouvement dépend du repère. Mais alors, quel repère choisir ? Ça dépend de la taille du voyage !',
      state: { ...ground },
      minMs: 4500,
    },
    {
      id: 'yao-velo',
      text: 'Commençons petit. Yao fait du vélo dans le quartier. Pour décrire son trajet, le plus simple, c’est de prendre le **sol** comme repère.',
      state: { ...ground, focus: 'cyclist' },
      minMs: 5000,
    },
    {
      id: 'terrestre',
      text: 'Un repère collé au sol, on l’appelle le **référentiel terrestre**. La rue, la salle de classe, le labo : tout ce qui est lié à la Terre.',
      state: { ...ground, groundAxes: true, badge: true },
      minMs: 5000,
    },
    {
      id: 'terrestre-usage',
      text: 'Il est parfait pour les mouvements courts, à la surface de la Terre : une voiture, une balle, un pendule, un vélo.',
      state: { ...ground, groundAxes: true, badge: true, focus: 'cyclist' },
      minMs: 4500,
    },
    {
      id: 'q-ballon',
      text: 'Complète :',
      state: { ...ground, groundAxes: true },
      quiz: {
        kind: 'fill',
        sentence: 'Un ballon lancé dans la cour du lycée s’étudie dans le référentiel ___ .',
        bank: ['terrestre', 'du ballon', 'du Soleil', 'de la Lune'],
        answer: 0,
        explain: 'Le ballon fait un mouvement court, au sol : on prend le sol comme repère, c’est le référentiel terrestre.',
        details: [
          'Le ballon reste près du sol et son vol dure quelques secondes : c’est un **mouvement court, à la surface de la Terre**.',
          'Pour ça, le repère le plus simple est **le sol** (la cour) : c’est le **référentiel terrestre**.',
          'Le piège : « du ballon ». Par rapport à lui-même, le ballon ne bouge jamais : ce repère ne sert à rien pour étudier son mouvement.',
        ],
      },
    },
    {
      id: 'zoom-terre',
      text: 'Maintenant, on dézoome. Voilà la Terre, vue d’au-dessus du pôle Nord. Regarde : elle tourne sur elle-même, à peu près en un jour.',
      state: { ...earth, spot: true, spin: '24h' },
      minMs: 6500,
    },
    {
      id: 'sol-tourne',
      text: 'Et toi, debout sur le sol, tu tournes avec elle. Ton repère collé au sol tourne aussi !',
      state: { ...earth, spot: true },
      minMs: 5500,
    },
    {
      id: 'complique',
      text: 'Alors pour suivre un satellite qui fait le tour de toute la Terre, un repère qui tourne sans arrêt, ça complique tout.',
      state: { ...earth, spot: true, satellite: true, focus: 'satellite' },
      minMs: 5000,
    },
    {
      id: 'geo-axes',
      text: 'Il nous faut un repère qui ne tourne pas. On met son origine au **centre de la Terre**, et ses trois axes visent trois **étoiles lointaines**.',
      state: { ...earth, starAxes: true, satellite: true },
      minMs: 5500,
    },
    {
      id: 'geo-nom',
      text: 'Ces étoiles sont si loin qu’elles semblent fixes : les axes ne tournent plus. C’est le **référentiel géocentrique**.',
      state: { ...earth, starAxes: true, satellite: true, badge: true },
      minMs: 5000,
    },
    {
      id: 'geo-usage',
      text: 'Dedans, le satellite fait un beau tour autour de la Terre. La Lune aussi. Satellites et Lune : référentiel géocentrique.',
      state: { ...earth, starAxes: true, satellite: true, moon: true, badge: true, focus: 'moon' },
      minMs: 5500,
    },
    {
      id: 'geo-terre-tourne',
      text: 'Et la Terre, dans ce repère ? Son centre ne bouge pas, mais elle tourne sur elle-même : un tour en **23 h 56 min**.',
      say: 'Et la Terre, dans ce repère ? Son centre ne bouge pas, mais elle tourne sur elle-même : un tour en vingt-trois heures cinquante-six minutes.',
      state: { ...earth, starAxes: true, spin: 'sideral', badge: true },
      minMs: 5500,
    },
    {
      id: 'q-axes',
      text: 'Vrai ou faux : les axes du référentiel géocentrique tournent avec la Terre.',
      state: { ...earth, starAxes: true, spot: true, badge: true },
      quiz: {
        kind: 'true_false',
        answer: false,
        explain: 'Faux. Ses axes visent trois étoiles lointaines, qui semblent fixes : ils ne tournent pas. C’est le repère collé au sol qui tourne avec la Terre.',
        details: [
          'Le référentiel géocentrique a son origine au **centre de la Terre**.',
          'Ses trois axes visent **trois étoiles lointaines**, si loin qu’elles semblent fixes : les axes **ne tournent pas**.',
          'Ce qui tourne avec la Terre, c’est le repère **collé au sol** (le référentiel terrestre). C’est justement pour ça qu’on ne le prend pas pour un satellite.',
        ],
      },
    },
    {
      id: 'zoom-soleil',
      text: 'On dézoome encore ! Le Soleil au centre. La Terre en fait le tour en un an : **365 jours et un quart**. Et plus loin, Mars.',
      state: { ...sun, focus: 'earth' },
      minMs: 7000,
    },
    {
      id: 'mars-geo',
      text: 'Si on garde la Terre au centre, comme dans le référentiel géocentrique, regarde le chemin de Mars : il fait des **boucles** !',
      state: { ...sun, mars: 'geo', badge: true, focus: 'mars' },
      minMs: 9000,
    },
    {
      id: 'mars-helio',
      text: 'Maintenant, mettons le **Soleil** au centre. Et là, Mars fait un tour tout simple, sans boucle.',
      state: { ...sun, focus: 'mars' },
      minMs: 6000,
    },
    {
      id: 'helio-nom',
      text: 'Origine au **centre du Soleil**, axes vers trois étoiles lointaines : c’est le **référentiel héliocentrique**, qu’on appelle aussi référentiel de **Copernic**.',
      state: { ...sun, starAxes: true, badge: true, focus: 'sun' },
      minMs: 6000,
    },
    {
      id: 'helio-usage',
      text: 'Les planètes autour du Soleil, les sondes qui voyagent entre les planètes : on les étudie dans le référentiel héliocentrique.',
      state: { ...sun, starAxes: true, badge: true },
      minMs: 5000,
    },
    {
      id: 'q-mars',
      text: 'Pour étudier le mouvement de la planète Mars autour du Soleil, quel référentiel choisir ?',
      state: { ...sun, badge: true },
      quiz: {
        kind: 'mcq',
        options: ['Le référentiel terrestre', 'Le référentiel géocentrique', 'Le référentiel héliocentrique (de Copernic)'],
        answer: 2,
        explain: 'Mars tourne autour du Soleil : on prend le Soleil au centre, c’est le référentiel héliocentrique. Avec la Terre au centre, Mars ferait des boucles.',
        details: [
          'Mars fait le tour du **Soleil**. Le repère le plus simple a donc son origine au **centre du Soleil** : c’est le **référentiel héliocentrique** (de Copernic).',
          'Dans le référentiel géocentrique (Terre au centre), on a vu que Mars fait des **boucles** : c’est juste, mais bien plus compliqué.',
          'Le référentiel terrestre, lui, ne sert que pour les mouvements courts au sol.',
        ],
      },
    },
    {
      id: 'a-toi',
      text: 'À toi ! Fais glisser pour dézoomer, de la rue jusqu’au Soleil, et regarde le nom du référentiel changer.',
      state: { ...ground, satellite: true, moon: true, starAxes: true, mars: 'helio' },
      interactive: true,
    },
    {
      id: 'pomme',
      text: 'Alors, pourquoi pas toujours le plus grand ? Prends une pomme qui tombe de l’arbre.',
      state: { ...ground, apple: true, focus: 'apple' },
      minMs: 4500,
    },
    {
      id: 'pomme-soleil',
      text: 'Dans le référentiel héliocentrique, la pomme file avec la Terre, à **30 km/s** ! Pour une simple chute, le calcul deviendrait fou.',
      say: 'Dans le référentiel héliocentrique, la pomme file avec la Terre, à trente kilomètres par seconde ! Pour une simple chute, le calcul deviendrait fou.',
      state: { ...sun, speed: true, focus: 'earth' },
      minMs: 6500,
    },
    {
      id: 'plus-simple',
      text: 'Pour la pomme, le sol suffit : référentiel terrestre. Retiens : on choisit toujours le repère **le plus simple** pour le mouvement étudié.',
      state: { ...ground, apple: true, groundAxes: true, badge: true },
      minMs: 6000,
    },
    {
      id: 'q-pomme',
      text: 'Pourquoi n’étudie-t-on pas la chute d’une pomme dans le référentiel héliocentrique ?',
      state: { ...ground, apple: true },
      quiz: {
        kind: 'mcq',
        options: [
          'Parce que le Soleil n’attire pas la pomme',
          'Parce que la Terre y file à 30 km/s : les calculs seraient inutilement compliqués',
          'Parce que la pomme est trop légère',
          'Parce que ce référentiel n’existe pas',
        ],
        answer: 1,
        explain: 'Dans le référentiel héliocentrique, la pomme file avec la Terre à 30 km/s : c’est juste, mais inutilement compliqué. Au sol, on prend le référentiel terrestre.',
        details: [
          'Dans le référentiel héliocentrique, la Terre (et la pomme avec elle) avance à environ **30 km/s** autour du Soleil.',
          'On pourrait faire le calcul, mais il serait **inutilement compliqué** pour une chute de quelques mètres.',
          'La règle : on prend le repère **le plus simple** pour le mouvement étudié. Pour une pomme qui tombe, c’est le **référentiel terrestre**.',
          'Les autres réponses sont fausses : le Soleil attire bien la pomme (un tout petit peu), le poids ne compte pas pour choisir un repère, et ce référentiel existe.',
        ],
      },
    },
    {
      id: 'q-satellite',
      text: 'Un satellite météo tourne autour de la Terre. Complète :',
      state: { ...earth, satellite: true, starAxes: true },
      quiz: {
        kind: 'fill',
        sentence: 'On étudie le mouvement de ce satellite dans le référentiel ___ .',
        bank: ['terrestre', 'géocentrique', 'héliocentrique', 'du satellite'],
        answer: 1,
        explain: 'Le satellite tourne autour de la Terre : origine au centre de la Terre, axes vers trois étoiles fixes, c’est le référentiel géocentrique.',
        details: [
          'Le satellite fait le tour de **toute la Terre** : on met l’origine au **centre de la Terre**.',
          'Le repère collé au sol (terrestre) ne va pas : il **tourne** avec la Terre, en un jour.',
          'Les axes visent trois étoiles lointaines, qui semblent fixes : c’est le **référentiel géocentrique**.',
          'Héliocentrique, c’est pour ce qui tourne autour du **Soleil** (les planètes).',
        ],
      },
    },
    {
      id: 'retenir',
      text: 'Retenons. Au sol : référentiel **terrestre**. Autour de la Terre : **géocentrique**. Autour du Soleil : **héliocentrique**.',
      state: { ...ground, overlay: 'recap' },
      minMs: 8000,
    },
    {
      id: 'q-relier',
      text: 'Pour finir, relie chaque mouvement au bon référentiel.',
      state: { ...ground, overlay: 'recap' },
      quiz: {
        kind: 'match',
        pairs: [
          ['Un cycliste dans le quartier', 'référentiel terrestre'],
          ['Un satellite autour de la Terre', 'référentiel géocentrique'],
          ['Mars autour du Soleil', 'référentiel héliocentrique'],
          ['Les axes de ces deux derniers', 'trois étoiles lointaines'],
        ],
        explain: 'Au sol : terrestre. Autour de la Terre : géocentrique. Autour du Soleil : héliocentrique. Les axes du géocentrique et de l’héliocentrique visent trois étoiles lointaines.',
        details: [
          '**Un cycliste dans le quartier → référentiel terrestre** : mouvement court, au sol.',
          '**Un satellite autour de la Terre → référentiel géocentrique** : origine au centre de la Terre.',
          '**Mars autour du Soleil → référentiel héliocentrique** : origine au centre du Soleil.',
          '**Les axes du géocentrique et de l’héliocentrique → trois étoiles lointaines**, qui semblent fixes.',
        ],
      },
    },
  ],
};
