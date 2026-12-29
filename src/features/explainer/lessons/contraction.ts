/**
 * Scénario : le mécanisme de la contraction musculaire (Tle C, SVT, leçon 4, mini-leçon 2 « attachement, pivotement,
 * détachement » ; même sujet en Tle D, leçon 3, mini-leçon 2 « attachement, glissement, détachement » : les deux
 * mini-leçons ouvrent cette animation).
 * Explication « ciblée » n° 26 (fondateur, 2026-12-26).
 * Fil : un sarcomère et ses bandes → la contraction (l'actine glisse) → piège : les filaments ne raccourcissent pas →
 * les molécules au repos (la tropomyosine masque les sites) → le Ca²⁺ démasque les sites → attachement → pivotement
 * (hydrolyse de l'ATP) → détachement (nouvel ATP) → des cycles, puis le relâchement → piège : sans ATP, rigidité →
 * l'élève ajoute ou retire le Ca²⁺ et l'ATP → à retenir → relier.
 * Les textes écrivent les phases en lettres (« première phase ») : deux chiffres suffiraient à faire apparaître la
 * calculatrice en SVT. Voix : « calcium » (jamais Ca²⁺), ATP = « a-té-pé », ADP = « a-dé-pé », Pi = « phosphate
 * inorganique », zone H = « zone ache », strie Z = « strie zède ».
 */
import type { ExplainerDef } from '../types';
import { ContractionStage, type ContractionState } from '../stages/ContractionStage';

export const contractionExplainer: ExplainerDef<ContractionState> = {
  id: 'terminale_c_svt_l04_p02_contraction',
  title: 'Le muscle se contracte',
  question: 'Comment l’actine et la myosine font-elles raccourcir le muscle ?',
  Stage: ContractionStage,
  scenes: [
    {
      id: 'intro',
      text: 'Voici un **sarcomère**, l’unité de contraction du muscle strié, entre deux **stries Z**. Les filaments fins d’**actine** partent des stries Z ; les filaments épais de **myosine** sont au centre. La **bande sombre** correspond à la myosine, la **bande claire** n’a que de l’actine, et la **zone H**, au centre, n’a que de la myosine.',
      say: 'Voici un sarcomère, l’unité de contraction du muscle strié, entre deux stries zède. Les filaments fins d’actine partent des stries zède ; les filaments épais de myosine sont au centre. La bande sombre correspond à la myosine, la bande claire n’a que de l’actine, et la zone ache, au centre, n’a que de la myosine.',
      state: { mode: 'sarc', sarc: 'rest', bands: true, card: 'sarcomere' },
      minMs: 17000,
    },
    {
      id: 'contraction',
      text: 'Quand le muscle se contracte, les filaments d’actine **glissent** vers le centre du sarcomère, entre les filaments de myosine. Les stries Z se rapprochent : le **sarcomère**, la **bande claire** et la **zone H** raccourcissent.',
      say: 'Quand le muscle se contracte, les filaments d’actine glissent vers le centre du sarcomère, entre les filaments de myosine. Les stries zède se rapprochent : le sarcomère, la bande claire et la zone ache raccourcissent.',
      state: { mode: 'sarc', sarc: 'play', bands: true, card: 'contraction' },
      minMs: 13000,
    },
    {
      id: 'q-sombre',
      text: 'Vrai ou faux : pendant la contraction, la bande sombre raccourcit fortement.',
      state: { mode: 'sarc', sarc: 'contracted', bands: true },
      quiz: {
        kind: 'true_false',
        answer: false,
        explain: 'Faux : la bande sombre garde la même longueur, celle des filaments de myosine. Ce sont le sarcomère, la bande claire et la zone H qui raccourcissent.',
        details: ['Bande sombre : **ne change pas**.', 'Bande claire et zone H : **raccourcissent**.', 'Le sarcomère **diminue**.'],
      },
    },
    {
      id: 'piege-filaments',
      text: 'Piège : les filaments **ne raccourcissent pas**. L’actine et la myosine gardent leur longueur, et la bande sombre aussi. C’est le **glissement** des filaments les uns entre les autres qui raccourcit le sarcomère.',
      say: 'Piège : les filaments ne raccourcissent pas. L’actine et la myosine gardent leur longueur, et la bande sombre aussi. C’est le glissement des filaments les uns entre les autres qui raccourcit le sarcomère.',
      state: { mode: 'sarc', sarc: 'play', bands: true, compare: true, card: 'filaments' },
      minMs: 13000,
    },
    {
      id: 'q-glissement',
      text: 'Complète la phrase.',
      state: { mode: 'sarc', sarc: 'play', bands: true, compare: true },
      quiz: {
        kind: 'fill',
        sentence: 'La contraction s’explique par le ___ des filaments d’actine le long des filaments de myosine.',
        bank: ['raccourcissement', 'glissement', 'enroulement'],
        answer: 1,
        explain: 'Les filaments ne changent pas de longueur : l’actine glisse entre les filaments de myosine, vers le centre du sarcomère.',
        details: ['Les filaments : **même longueur**.', 'L’actine **glisse** vers le centre.', 'Le sarcomère **raccourcit**.'],
      },
    },
    {
      id: 'repos',
      text: 'Zoomons sur les molécules. L’actine porte des **sites de fixation** pour la myosine. Au repos, ils sont **masqués** par la **tropomyosine**, un long filament tenu par la **troponine**. Les têtes de myosine, chargées d’**ATP**, ne peuvent pas s’attacher.',
      say: 'Zoomons sur les molécules. L’actine porte des sites de fixation pour la myosine. Au repos, ils sont masqués par la tropomyosine, un long filament tenu par la troponine. Les têtes de myosine, chargées d’a-té-pé, ne peuvent pas s’attacher.',
      state: { mode: 'zoom', zphase: 'repos', card: 'repos' },
      minMs: 15000,
    },
    {
      id: 'q-tropomyosine',
      text: 'Complète la phrase.',
      state: { mode: 'zoom', zphase: 'repos' },
      quiz: {
        kind: 'fill',
        sentence: 'Au repos, les sites d’attachement de l’actine à la myosine sont masqués par la ___.',
        bank: ['myéline', 'kératine', 'tropomyosine'],
        answer: 2,
        explain: 'Au repos, la tropomyosine masque les sites : l’actine et la myosine ne sont pas liées. Les ions Ca²⁺ la déplaceront pour démasquer les sites.',
        details: ['Au repos : sites **masqués**.', 'Par la **tropomyosine**.', 'Actine et myosine **non liées**.'],
      },
    },
    {
      id: 'calcium',
      text: 'L’excitation de la fibre libère les ions **Ca²⁺** stockés dans le **réticulum sarcoplasmique**. Ils se fixent sur la **troponine**, qui repousse la tropomyosine : les sites de l’actine sont **démasqués**.',
      say: 'L’excitation de la fibre libère les ions calcium stockés dans le réticulum sarcoplasmique. Ils se fixent sur la troponine, qui repousse la tropomyosine : les sites de l’actine sont démasqués.',
      state: { mode: 'zoom', zphase: 'calcium', card: 'calcium' },
      minMs: 12000,
    },
    {
      id: 'q-calcium',
      text: 'Dans la contraction musculaire, le rôle du Ca²⁺ est de :',
      state: { mode: 'zoom', zphase: 'calcium' },
      quiz: {
        kind: 'mcq',
        options: ['Permettre l’interaction entre actine et myosine', 'Fournir directement l’énergie', 'Détruire l’ATP', 'Remplacer la myosine'],
        answer: 0,
        explain: 'Le Ca²⁺ se fixe sur la troponine, qui repousse la tropomyosine : les sites de l’actine sont libérés et la myosine peut s’y attacher. L’énergie, elle, vient de l’ATP.',
        details: ['Ca²⁺ fixé sur la **troponine**.', 'La tropomyosine est **repoussée**.', 'Actine et myosine peuvent **interagir**.'],
      },
    },
    {
      id: 'attache',
      text: 'Première phase, l’**attachement** : chaque tête de myosine, chargée d’ATP, se fixe sur un site libre de l’actine. Le **pont actomyosine** s’établit.',
      say: 'Première phase, l’attachement : chaque tête de myosine, chargée d’a-té-pé, se fixe sur un site libre de l’actine. Le pont actomyosine s’établit.',
      state: { mode: 'zoom', zphase: 'attache', card: 'attache' },
      minMs: 10000,
    },
    {
      id: 'q-attache',
      text: 'La phase d’attachement correspond à :',
      state: { mode: 'zoom', zphase: 'attache' },
      quiz: {
        kind: 'mcq',
        options: ['La rupture du pont actomyosine', 'La réabsorption du Ca²⁺', 'Le relâchement complet du muscle', 'L’établissement du pont actomyosine après l’action du Ca²⁺'],
        answer: 3,
        explain: 'Une fois les sites démasqués par le Ca²⁺, la tête de myosine chargée d’ATP se fixe sur l’actine : le pont actomyosine s’établit, c’est l’attachement.',
        details: ['Le Ca²⁺ **démasque** les sites.', 'La tête **se fixe** sur l’actine.', 'C’est le **pont actomyosine**.'],
      },
    },
    {
      id: 'pivot',
      text: 'Deuxième phase, le **pivotement** : l’actine active la myosine, qui **hydrolyse l’ATP** en ADP, phosphate inorganique (Pi) et **énergie**. Cette énergie fait **pivoter** les têtes : elles tirent l’actine, qui **glisse** vers le centre.',
      say: 'Deuxième phase, le pivotement : l’actine active la myosine, qui hydrolyse l’a-té-pé en a-dé-pé, phosphate inorganique et énergie. Cette énergie fait pivoter les têtes : elles tirent l’actine, qui glisse vers le centre.',
      state: { mode: 'zoom', zphase: 'pivot', card: 'pivot' },
      minMs: 13000,
    },
    {
      id: 'q-energie',
      text: 'L’énergie du pivotement de la tête de myosine provient de :',
      state: { mode: 'zoom', zphase: 'pivot' },
      quiz: {
        kind: 'mcq',
        options: ['La synthèse d’ATP', 'L’hydrolyse de l’ATP en ADP, phosphate inorganique et énergie', 'La réabsorption du Ca²⁺', 'La fermentation lactique'],
        answer: 1,
        explain: 'L’ATP fixé sur la tête de myosine est hydrolysé en ADP, phosphate inorganique et énergie : cette énergie fait pivoter la tête et glisser l’actine.',
        details: ['L’ATP est **hydrolysé**.', 'Il libère de l’**énergie**.', 'La tête **pivote**, l’actine **glisse**.'],
      },
    },
    {
      id: 'detache',
      text: 'Troisième phase, le **détachement** : une **nouvelle molécule d’ATP** se fixe sur chaque tête de myosine, et le pont actomyosine **se rompt**. La tête se redresse, prête pour un nouveau cycle ; l’actine, elle, reste avancée.',
      say: 'Troisième phase, le détachement : une nouvelle molécule d’a-té-pé se fixe sur chaque tête de myosine, et le pont actomyosine se rompt. La tête se redresse, prête pour un nouveau cycle ; l’actine, elle, reste avancée.',
      state: { mode: 'zoom', zphase: 'detache', card: 'detache' },
      minMs: 13000,
    },
    {
      id: 'q-detache',
      text: 'Le détachement de la tête de myosine est provoqué par :',
      state: { mode: 'zoom', zphase: 'detache' },
      quiz: {
        kind: 'mcq',
        options: ['L’arrivée de Ca²⁺ supplémentaire', 'L’hydrolyse de la phosphocréatine', 'La fixation d’une nouvelle molécule d’ATP', 'L’accumulation d’acide lactique'],
        answer: 2,
        explain: 'Une nouvelle molécule d’ATP se fixe sur la tête de myosine et rompt le pont actomyosine : c’est le détachement.',
        details: ['Un **nouvel ATP** arrive.', 'Il se fixe sur la **tête de myosine**.', 'Le pont actomyosine **se rompt**.'],
      },
    },
    {
      id: 'cycle',
      text: 'Tant qu’il y a du Ca²⁺ et de l’ATP, les cycles se répètent : attachement, pivotement, détachement, et l’actine avance à chaque cycle. Quand l’excitation cesse, les Ca²⁺ sont **réabsorbés** par le réticulum : la tropomyosine masque à nouveau les sites, le muscle se **relâche**.',
      say: 'Tant qu’il y a du calcium et de l’a-té-pé, les cycles se répètent : attachement, pivotement, détachement, et l’actine avance à chaque cycle. Quand l’excitation cesse, le calcium est réabsorbé par le réticulum : la tropomyosine masque à nouveau les sites, le muscle se relâche.',
      state: { mode: 'zoom', zphase: 'cycle', card: 'cycle' },
      minMs: 17000,
    },
    {
      id: 'piege-rigidite',
      text: 'Piège : sans ATP, le muscle ne se relâche pas ! Aucun nouvel ATP ne vient rompre les ponts : les têtes de myosine restent **accrochées** à l’actine. C’est la **rigidité cadavérique**, qui suit la mort.',
      say: 'Piège : sans a-té-pé, le muscle ne se relâche pas ! Aucun nouvel a-té-pé ne vient rompre les ponts : les têtes de myosine restent accrochées à l’actine. C’est la rigidité cadavérique, qui suit la mort.',
      state: { mode: 'zoom', zphase: 'rigor', card: 'rigor' },
      minMs: 12000,
    },
    {
      id: 'q-atp',
      text: 'Complète la phrase.',
      state: { mode: 'zoom', zphase: 'rigor' },
      quiz: {
        kind: 'fill',
        sentence: 'Le détachement de l’actine et de la myosine est provoqué par la fixation d’une nouvelle molécule d’___.',
        bank: ['ATP', 'ADN', 'eau'],
        answer: 0,
        explain: 'Une nouvelle molécule d’ATP rompt le pont actomyosine. Sans nouvel ATP, la myosine reste accrochée à l’actine : c’est la rigidité cadavérique.',
        details: ['Nouvel **ATP** : le pont se rompt.', 'Sans ATP : la myosine reste **accrochée**.', 'C’est la **rigidité cadavérique**.'],
      },
    },
    {
      id: 'a-toi',
      text: 'À toi ! Ajoute ou retire le Ca²⁺ et l’ATP, et regarde le sarcomère. Obtiens une **contraction**, puis un **relâchement**, puis la **rigidité** : retire l’ATP pendant une contraction.',
      say: 'À toi ! Ajoute ou retire le calcium et l’a-té-pé, et regarde le sarcomère. Obtiens une contraction, puis un relâchement, puis la rigidité : retire l’a-té-pé pendant une contraction.',
      state: { mode: 'lab' },
      interactive: true,
    },
    {
      id: 'q-lab',
      text: 'Lors du passage du sarcomère au repos au sarcomère contracté, on observe :',
      state: { mode: 'sarc', sarc: 'contracted', bands: true },
      quiz: {
        kind: 'mcq',
        options: ['Un allongement de la zone H', 'L’allongement des filaments d’actine', 'L’augmentation de la bande sombre', 'Le raccourcissement de la zone H et la diminution du sarcomère'],
        answer: 3,
        explain: 'Les filaments d’actine glissent entre les filaments de myosine : la zone H raccourcit et le sarcomère diminue, mais les filaments gardent leur longueur et la bande sombre reste constante.',
        details: ['Zone H : **raccourcit**.', 'Sarcomère : **diminue**.', 'Filaments et bande sombre : **constants**.'],
      },
    },
    {
      id: 'retenir',
      text: 'Retenons : les filaments ne raccourcissent pas, l’actine glisse. Les Ca²⁺ démasquent les sites de l’actine ; la tête de myosine s’attache (pont actomyosine), pivote grâce à l’hydrolyse de l’ATP, puis se détache grâce à un nouvel ATP.',
      say: 'Retenons : les filaments ne raccourcissent pas, l’actine glisse. Le calcium démasque les sites de l’actine ; la tête de myosine s’attache, c’est le pont actomyosine, pivote grâce à l’hydrolyse de l’a-té-pé, puis se détache grâce à un nouvel a-té-pé.',
      state: { mode: 'zoom', zphase: 'cycle', overlay: 'recap' },
      minMs: 17000,
    },
    {
      id: 'q-relier',
      text: 'Pour finir, relie chaque élément à ce qui lui correspond.',
      state: { mode: 'zoom', zphase: 'cycle', overlay: 'recap' },
      quiz: {
        kind: 'match',
        pairs: [
          ['Ions calcium', 'Démasquent les sites de l’actine'],
          ['Hydrolyse de l’ATP', 'Pivotement et glissement'],
          ['Nouvel ATP sur la myosine', 'Détachement du pont actomyosine'],
          ['Longueur de la bande sombre', 'Ne change pas'],
        ],
        explain: 'Les ions calcium se fixent sur la troponine, qui repousse la tropomyosine : les sites de l’actine sont démasqués. L’hydrolyse de l’ATP fait pivoter la tête de myosine et glisser l’actine ; un nouvel ATP rompt le pont actomyosine. Les filaments glissent sans raccourcir : la bande sombre ne change pas.',
        details: [
          'Ions calcium : sites **démasqués**.',
          'Hydrolyse de l’ATP : **pivotement**.',
          'Nouvel ATP : **détachement**.',
          'Bande sombre : **ne change pas**.',
        ],
      },
    },
  ],
};
