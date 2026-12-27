/**
 * Scénario : l'activité des fonds océaniques, dorsale, accrétion et expansion (1re D, SVT, leçon 7, mini-leçon 2).
 * Explication « ciblée » n° 21 (fondateur, 2026-12-26).
 * Fil : un navire sonde le fond → les reliefs (plateau continental, talus, plaine abyssale, dorsale et son rift) →
 * le plancher du bas vers le haut (péridotites, gabbros, basaltes, sédiments) → zoom sur le rift : l'accrétion →
 * la symétrie des âges → l'expansion des fonds océaniques → la tectonique des plaques → piège : la dorsale est le
 * siège, pas le moteur → l'élève ouvre l'océan et fore → à retenir → relier.
 * Voix : « millions d'années » au lieu de « Ma », nombres en lettres.
 */
import type { ExplainerDef } from '../types';
import { OceanFloorStage, type OceanFloorState } from '../stages/OceanFloorStage';

export const oceanFloorExplainer: ExplainerDef<OceanFloorState> = {
  id: 'premiere_d_svt_l07_p02_fonds_oceaniques',
  title: 'L’océan fabrique son plancher',
  question: 'Comment le fond d’un océan se renouvelle-t-il ?',
  Stage: OceanFloorStage,
  scenes: [
    {
      id: 'intro',
      text: 'Que cache le fond d’un océan ? Un navire le **sonde** d’un bord à l’autre : peu à peu, son **relief** apparaît, d’un continent jusqu’au milieu de l’océan, puis jusqu’à l’autre continent.',
      state: { mode: 'profile', sonar: true, marks: 'names', card: 'fond' },
      minMs: 13000,
    },
    {
      id: 'reliefs',
      text: 'Au milieu : la **dorsale médio-océanique**, une chaîne de montagnes sous-marine dont le centre est occupé par un **rift**, un fossé. De part et d’autre, on trouve successivement une **plaine abyssale**, un **talus** et un **plateau continental**.',
      state: { mode: 'profile', marks: 'names', card: 'reliefs' },
      minMs: 15000,
    },
    {
      id: 'q-rift',
      text: 'Complète la phrase.',
      state: { mode: 'profile', marks: 'names' },
      quiz: {
        kind: 'fill',
        sentence: 'Le centre de la dorsale médio-océanique est occupé par un ___, ou fossé océanique.',
        bank: ['talus', 'plateau', 'rift'],
        answer: 2,
        explain: 'Le rift est le fossé central de la dorsale : c’est là que se forme la nouvelle croûte océanique.',
        details: ['Dorsale : une **chaîne de montagnes** sous-marine.', 'En son centre : le **rift**, un fossé.', 'Le talus et le plateau sont au bord, près des continents.'],
      },
    },
    {
      id: 'pentes',
      text: 'Les **plaines abyssales** sont des reliefs **plats**. Les **talus** sont des reliefs à **forte pente**, aux limites océans-continents. Les **plateaux continentaux** sont des reliefs plats **immergés** qui prolongent les continents.',
      state: { mode: 'profile', marks: 'traits', card: 'pentes' },
      minMs: 15000,
    },
    {
      id: 'q-talus',
      text: 'Les talus des fonds océaniques sont des reliefs :',
      state: { mode: 'profile', marks: 'traits' },
      quiz: {
        kind: 'mcq',
        options: ['Plats, immergés, qui prolongent les continents', 'En forme de chaîne de montagnes océanique', 'À forte pente, aux limites océans-continents', 'Faits uniquement de sédiments'],
        answer: 2,
        explain: 'Les talus sont des reliefs à forte pente, situés aux limites océans-continents. Les reliefs plats immergés qui prolongent les continents, ce sont les plateaux continentaux.',
        details: ['Talus : **forte pente**.', 'Plateau continental : plat, il **prolonge** le continent.', 'Plaine abyssale : **plate**, au fond.'],
      },
    },
    {
      id: 'plancher',
      text: 'Le plancher des fonds océaniques est fait, **du bas vers le haut**, de **péridotites**, de **gabbros**, de **basaltes** et de **sédiments**. Il est de **nature basaltique**.',
      state: { mode: 'layers', card: 'plancher' },
      minMs: 12000,
    },
    {
      id: 'q-couches',
      text: 'Du bas vers le haut, le plancher océanique est constitué de :',
      state: { mode: 'layers' },
      quiz: {
        kind: 'mcq',
        options: ['Sédiments, basaltes, gabbros, péridotites', 'Basaltes uniquement', 'Granites et calcaires uniquement', 'Péridotites, gabbros, basaltes, sédiments'],
        answer: 3,
        explain: 'Du bas vers le haut : péridotites, gabbros, basaltes, puis sédiments. L’ordre inverse se lit du haut vers le bas.',
        details: ['En bas : les **péridotites**.', 'Puis les **gabbros** et les **basaltes**.', 'Tout en haut : les **sédiments**.'],
      },
    },
    {
      id: 'accretion',
      text: 'Zoom sur le rift. Une **fissure** s’ouvre ; un **magma basaltique** monte et la remplit ; il **cristallise** et forme une **nouvelle croûte océanique**. Puis une nouvelle fissure apparaît au milieu, et tout recommence.',
      state: { mode: 'accretion', card: 'accretion' },
      minMs: 15000,
    },
    {
      id: 'accretion-def',
      text: 'Cette formation répétée d’une nouvelle croûte océanique au niveau du rift s’appelle l’**accrétion**. Chaque bande neuve est coupée en deux par la fissure suivante : une moitié part d’un côté, l’autre moitié de l’autre côté.',
      state: { mode: 'accretion', card: 'accretion2' },
      minMs: 14000,
    },
    {
      id: 'q-accretion',
      text: 'Complète la phrase.',
      state: { mode: 'accretion' },
      quiz: {
        kind: 'fill',
        sentence: 'La création répétée d’une nouvelle croûte océanique au niveau du rift s’appelle l’___.',
        bank: ['érosion', 'accrétion', 'obduction'],
        answer: 1,
        explain: 'L’accrétion produit sans cesse de la croûte neuve au rift, à partir du magma basaltique qui cristallise.',
        details: ['Au rift : le **magma basaltique** monte.', 'Il cristallise : **croûte neuve**.', 'Ça se répète : c’est l’**accrétion**.'],
      },
    },
    {
      id: 'ages',
      text: 'Des forages datent le plancher. Au rift, il est tout neuf ; plus on s’en éloigne, plus il est **âgé**. Et à la même distance, de chaque côté, on trouve le **même âge** : les âges sont **symétriques** par rapport au rift.',
      state: { mode: 'ages', card: 'ages' },
      minMs: 15000,
    },
    {
      id: 'q-ages',
      text: 'Vrai ou faux : plus on s’éloigne du rift de la dorsale, plus le plancher océanique est jeune.',
      state: { mode: 'ages' },
      quiz: {
        kind: 'true_false',
        answer: false,
        explain: 'Faux : il est de plus en plus âgé, car la croûte se forme au rift puis s’en éloigne. Le plancher le plus jeune est au rift.',
        details: ['Au rift : le plancher **le plus jeune**.', 'Loin du rift : de plus en plus **âgé**.', 'Les âges sont **symétriques**.'],
      },
    },
    {
      id: 'expansion',
      text: 'Le plancher se renouvelle sans cesse au rift : les fonds océaniques **s’allongent**. C’est l’**expansion des fonds océaniques** : l’océan s’élargit et les deux continents s’écartent.',
      state: { mode: 'expansion', card: 'expansion' },
      minMs: 14000,
    },
    {
      id: 'tectonique',
      text: 'Cette expansion fait **déplacer les plaques lithosphériques** : c’est la **tectonique des plaques**, le mouvement des plaques lithosphériques.',
      state: { mode: 'expansion', plates: 'tecto', card: 'tectonique' },
      minMs: 11000,
    },
    {
      id: 'siege',
      text: 'Piège : la dorsale est le **siège** de l’expansion, l’endroit où le plancher se fabrique. Mais ce n’est **pas le moteur** : ce n’est pas elle qui pousse les plaques.',
      state: { mode: 'expansion', plates: 'siege', card: 'siege' },
      minMs: 11000,
    },
    {
      id: 'q-tecto',
      text: 'L’accrétion à la dorsale entraîne l’expansion des fonds océaniques. La tectonique des plaques, c’est :',
      state: { mode: 'expansion', plates: 'tecto' },
      quiz: {
        kind: 'mcq',
        options: ['La formation des sédiments océaniques', 'Le mouvement des plaques lithosphériques', 'L’ensemble des volcans du globe', 'La cristallisation du magma'],
        answer: 1,
        explain: 'La tectonique des plaques est le mouvement des plaques lithosphériques. La dorsale en est le siège, mais pas le moteur.',
        details: ['Expansion → les plaques **se déplacent**.', 'Tectonique des plaques : leur **mouvement**.', 'La dorsale : le **siège**, pas le moteur.'],
      },
    },
    {
      id: 'a-toi',
      text: 'À toi ! Fais avancer le temps pour ouvrir l’océan. Puis place le navire et **fore** le plancher : essaie deux forages à la même distance du rift, un de chaque côté.',
      state: { mode: 'lab' },
      interactive: true,
    },
    {
      id: 'q-lab',
      text: 'Un forage à 300 km à l’est du rift trouve un plancher de 15 millions d’années. À 300 km à l’ouest du même rift, le plancher a :',
      say: 'Un forage à trois cents kilomètres à l’est du rift trouve un plancher de quinze millions d’années. À trois cents kilomètres à l’ouest du même rift, le plancher a :',
      state: { mode: 'ages' },
      quiz: {
        kind: 'mcq',
        options: ['30 millions d’années', 'Moins d’un million d’années', '15 millions d’années', '7,5 millions d’années'],
        answer: 2,
        explain: 'Les âges sont symétriques par rapport au rift : à la même distance, de l’autre côté, le plancher a le même âge, 15 millions d’années.',
        details: ['Même distance du rift…', '… de l’autre côté…', '… **même âge** : 15 millions d’années.'],
      },
    },
    {
      id: 'retenir',
      text: 'Retenons : au rift, l’accrétion fabrique sans cesse une nouvelle croûte océanique, basaltique. Le plancher vieillit en s’éloignant, de façon symétrique. Les fonds océaniques s’élargissent : c’est l’expansion, qui déplace les plaques.',
      state: { mode: 'expansion', overlay: 'recap' },
      minMs: 16000,
    },
    {
      id: 'q-relier',
      text: 'Pour finir, relie chaque élément à ce qui lui correspond.',
      state: { mode: 'expansion', overlay: 'recap' },
      quiz: {
        kind: 'match',
        pairs: [
          ['Rift', 'Fossé au centre de la dorsale'],
          ['Accrétion', 'Croûte neuve faite de magma basaltique'],
          ['Âges du plancher', 'Symétriques par rapport au rift'],
          ['Plaines abyssales', 'Reliefs plats des fonds océaniques'],
        ],
        explain: 'La dorsale médio-océanique porte en son centre un rift. Là, le magma basaltique forme sans cesse une nouvelle croûte océanique : c’est l’accrétion. Le plancher vieillit symétriquement de part et d’autre du rift, et les fonds océaniques s’élargissent : c’est l’expansion. Les plaines abyssales sont des reliefs plats.',
        details: [
          'Rift : le **fossé** au centre de la dorsale.',
          'Accrétion : **croûte neuve** au rift.',
          'Âges : **symétriques**, plus âgés loin du rift.',
          'Plaines abyssales : reliefs **plats**.',
        ],
      },
    },
  ],
};
