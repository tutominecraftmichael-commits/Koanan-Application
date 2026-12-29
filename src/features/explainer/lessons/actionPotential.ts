/**
 * Scénario : le potentiel d'action monophasique et ses phases (Tle C, SVT, leçon 1, mini-leçon 3 ; même sujet en
 * Tle D, leçon 2, mini-leçon 3 : les deux mini-leçons ouvrent cette animation).
 * Explication « ciblée » n° 24 (fondateur, 2026-12-26).
 * Fil : le montage (électrodes excitatrices, réceptrices, oscilloscope) → R2 enfoncée : potentiel de repos →
 * stimulation efficace : l'influx court jusqu'à R2, une courbe à un seul sommet → la courbe en grand, avec la
 * membrane au même instant → A et AB (artefact, latence) → BC (entrée massive de Na⁺) → inversion momentanée →
 * CD (sortie de K⁺) → DE (canaux K⁺ restés ouverts) → EF (pompe Na⁺/K⁺, ATP) → piège : diphasique avec deux
 * électrodes en surface → l'élève fait défiler le temps → à retenir → relier.
 * Voix : « sodium », « potassium » (jamais « Na plus », « K plus ») ; pas de lettres seules (on dit les phases par
 * leur nom) ; « millivolts » en toutes lettres ; ATP = « a-té-pé ».
 */
import type { ExplainerDef } from '../types';
import { ActionPotentialStage, type ActionPotentialState } from '../stages/ActionPotentialStage';

export const actionPotentialExplainer: ExplainerDef<ActionPotentialState> = {
  id: 'terminale_c_svt_l01_p03_potentiel_action',
  title: 'Le message nerveux en direct',
  question: 'Que se passe-t-il dans l’axone quand l’influx passe ?',
  Stage: ActionPotentialStage,
  scenes: [
    {
      id: 'intro',
      text: 'Voici un **axone** isolé, dans un liquide physiologique. À gauche, deux électrodes **excitatrices** reliées au stimulateur ; à droite, deux électrodes **réceptrices**, R1 et R2, reliées à l’**oscilloscope**. Les deux à la surface : le spot reste à **0 mV**.',
      say: 'Voici un axone isolé, dans un liquide physiologique. À gauche, deux électrodes excitatrices reliées au stimulateur ; à droite, deux électrodes réceptrices, reliées à l’oscilloscope. Les deux à la surface : le spot reste à zéro millivolt.',
      state: { mode: 'bench', insert: 'no', marks: true, card: 'montage' },
      minMs: 14000,
    },
    {
      id: 'repos',
      text: 'On **enfonce** l’électrode R2 dans l’axone : le spot descend à **−70 mV**. C’est le **potentiel de repos** : l’intérieur est **négatif**, l’extérieur **positif**.',
      say: 'On enfonce une électrode réceptrice dans l’axone : le spot descend à moins soixante-dix millivolts. C’est le potentiel de repos : l’intérieur est négatif, l’extérieur positif.',
      state: { mode: 'bench', insert: 'go', card: 'repos' },
      minMs: 10000,
    },
    {
      id: 'influx',
      text: 'On porte une **stimulation efficace**. Là où l’on stimule, les charges s’inversent : c’est l’**influx nerveux**, qui court le long de l’axone. Quand il passe sous R2, le spot trace une courbe à **un seul sommet**.',
      say: 'On porte une stimulation efficace. Là où l’on stimule, les charges s’inversent : c’est l’influx nerveux, qui court le long de l’axone. Quand il passe sous l’électrode enfoncée, le spot trace une courbe à un seul sommet.',
      state: { mode: 'bench', insert: 'yes', stim: true, card: 'influx' },
      minMs: 13000,
    },
    {
      id: 'q-mono',
      text: 'Le potentiel d’action monophasique est obtenu quand :',
      state: { mode: 'bench', insert: 'yes', stim: true },
      quiz: {
        kind: 'mcq',
        options: ['Les deux électrodes réceptrices sont à la surface', 'Il n’y a aucune stimulation', 'Une électrode réceptrice est enfoncée dans l’axone excité', 'Les deux électrodes sont dans le muscle'],
        answer: 2,
        explain: 'Une électrode réceptrice enfoncée dans l’axone, l’autre à sa surface : après une stimulation efficace, le spot trace une courbe à un seul sommet, le potentiel d’action monophasique.',
        details: ['Une électrode **enfoncée** dans l’axone…', '… l’autre à la **surface**…', '… et une stimulation efficace : **un seul sommet**.'],
      },
    },
    {
      id: 'courbe',
      text: 'Voici la courbe en grand : le **potentiel d’action monophasique**. On la lit **phase par phase**, de A à F ; en dessous, on regarde ce que font les **ions** de la membrane au même moment.',
      say: 'Voici la courbe en grand : le potentiel d’action monophasique. On la lit phase par phase ; en dessous, on regarde ce que font les ions de la membrane au même moment.',
      state: { mode: 'curve', phase: 'all', card: 'courbe' },
      minMs: 12000,
    },
    {
      id: 'latence',
      text: '**A** : l’**artefact de stimulation**, la petite marque du moment précis où l’on stimule. **AB** : le **temps de latence**, le temps mis par l’influx pour atteindre l’électrode réceptrice. Les canaux à Na⁺ et à K⁺ restent **fermés**.',
      say: 'D’abord l’artefact de stimulation : la petite marque du moment précis où l’on stimule. Puis le temps de latence : le temps mis par l’influx pour atteindre l’électrode réceptrice. Les canaux à sodium et à potassium restent fermés.',
      state: { mode: 'curve', phase: 'AB', card: 'AB' },
      minMs: 12000,
    },
    {
      id: 'q-latence',
      text: 'Complète la phrase.',
      state: { mode: 'curve', phase: 'AB' },
      quiz: {
        kind: 'fill',
        sentence: 'Le temps de ___ est le temps mis par l’influx nerveux pour atteindre la première électrode réceptrice.',
        bank: ['repos', 'latence', 'réponse'],
        answer: 1,
        explain: 'C’est le temps de latence, le segment AB : l’influx court de la zone stimulée jusqu’à l’électrode réceptrice.',
        details: ['A : le moment de la **stimulation**.', 'AB : l’influx est **en route**.', 'C’est le temps de **latence**.'],
      },
    },
    {
      id: 'depolarisation',
      text: '**BC** : la **dépolarisation**. Les canaux à **Na⁺ voltage dépendants** s’ouvrent : les ions Na⁺ **entrent massivement** dans l’axone. L’intérieur devient positif, jusqu’à environ **+30 mV**.',
      say: 'Vient la dépolarisation. Les canaux à sodium voltage dépendants s’ouvrent : les ions sodium entrent massivement dans l’axone. L’intérieur devient positif, jusqu’à environ plus trente millivolts.',
      state: { mode: 'curve', phase: 'BC', card: 'BC' },
      minMs: 12000,
    },
    {
      id: 'inversion',
      text: 'Au sommet C, la polarité est **inversée** : la face externe est devenue **négative**, la face interne **positive**. Mais ce n’est qu’un instant : le potentiel d’action est une **inversion momentanée** de polarité.',
      say: 'Au sommet, la polarité est inversée : la face externe est devenue négative, la face interne positive. Mais ce n’est qu’un instant : le potentiel d’action est une inversion momentanée de polarité.',
      state: { mode: 'curve', phase: 'C', card: 'inversion' },
      minMs: 11000,
    },
    {
      id: 'q-depolarisation',
      text: 'Vrai ou faux : la dépolarisation du potentiel d’action est due à une entrée massive d’ions Na⁺ dans l’axone.',
      state: { mode: 'curve', phase: 'BC' },
      quiz: {
        kind: 'true_false',
        answer: true,
        explain: 'Vrai : pendant la phase BC, les canaux à Na⁺ voltage dépendants s’ouvrent et les ions Na⁺ entrent massivement ; l’intérieur devient positif.',
        details: ['BC : canaux à **Na⁺** ouverts.', 'Les Na⁺ **entrent** massivement.', 'L’intérieur devient **positif**.'],
      },
    },
    {
      id: 'repolarisation',
      text: '**CD** : la **repolarisation**. Les canaux à Na⁺ se **ferment** ; les canaux à **K⁺ voltage dépendants** s’ouvrent : les ions K⁺ **sortent** progressivement. L’intérieur redevient **négatif**.',
      say: 'Puis la repolarisation. Les canaux à sodium se ferment ; les canaux à potassium voltage dépendants s’ouvrent : les ions potassium sortent progressivement. L’intérieur est de nouveau négatif.',
      state: { mode: 'curve', phase: 'CD', card: 'CD' },
      minMs: 11000,
    },
    {
      id: 'q-repolarisation',
      text: 'Complète la phrase.',
      state: { mode: 'curve', phase: 'CD' },
      quiz: {
        kind: 'fill',
        sentence: 'La repolarisation s’explique par la sortie progressive des ions ___.',
        bank: ['Na⁺', 'Ca²⁺', 'K⁺'],
        answer: 2,
        explain: 'Pendant la phase CD, les canaux à K⁺ s’ouvrent (ceux à Na⁺ sont fermés) : les ions K⁺ sortent et l’intérieur redevient négatif.',
        details: ['CD : canaux à **K⁺** ouverts.', 'Les K⁺ **sortent**.', 'L’intérieur redevient **négatif**.'],
      },
    },
    {
      id: 'hyperpolarisation',
      text: '**DE** : l’**hyperpolarisation**. Les canaux à K⁺ restent **longtemps ouverts** : trop de K⁺ sort, et le spot descend **sous le potentiel de repos**, vers −80 mV.',
      say: 'Ensuite, l’hyperpolarisation. Les canaux à potassium restent longtemps ouverts : trop d’ions potassium sortent, et le spot descend sous le potentiel de repos, vers moins quatre-vingts millivolts.',
      state: { mode: 'curve', phase: 'DE', card: 'DE' },
      minMs: 11000,
    },
    {
      id: 'q-hyperpolarisation',
      text: 'L’hyperpolarisation du potentiel d’action est due au fait que :',
      state: { mode: 'curve', phase: 'DE' },
      quiz: {
        kind: 'mcq',
        options: ['Les canaux à Na⁺ restent ouverts', 'La pompe Na⁺/K⁺ s’arrête définitivement', 'Des ions Cl⁻ entrent massivement', 'Les canaux à K⁺ restent longtemps ouverts'],
        answer: 3,
        explain: 'Pendant la phase DE, les canaux à K⁺ restent longtemps ouverts : la sortie de K⁺ est exagérée et le potentiel passe sous le potentiel de repos.',
        details: ['DE : canaux à **K⁺** encore ouverts.', 'Sortie de K⁺ **exagérée**.', 'Le spot passe **sous** −70 mV.'],
      },
    },
    {
      id: 'restauration',
      text: '**EF** : la **restauration**. La **pompe Na⁺/K⁺** fait ressortir les Na⁺ entrés et rentrer les K⁺ sortis, **contre leur gradient**, grâce à l’énergie de l’**ATP**. Le spot revient à −70 mV.',
      say: 'Enfin, la restauration. La pompe sodium-potassium fait ressortir les ions sodium entrés et rentrer les ions potassium sortis, contre leur gradient, grâce à l’énergie de l’a-té-pé. Le spot revient à moins soixante-dix millivolts.',
      state: { mode: 'curve', phase: 'EF', card: 'EF' },
      minMs: 13000,
    },
    {
      id: 'q-pompe',
      text: 'Complète la phrase.',
      state: { mode: 'curve', phase: 'EF' },
      quiz: {
        kind: 'fill',
        sentence: 'La pompe Na⁺/K⁺ fonctionne contre le gradient de concentration, grâce à l’énergie de l’hydrolyse de l’___.',
        bank: ['ATP', 'ADN', 'eau'],
        answer: 0,
        explain: 'La pompe Na⁺/K⁺ est un transport actif : elle consomme l’énergie de l’hydrolyse de l’ATP pour remettre les ions à leur place.',
        details: ['Contre le gradient : il faut de l’**énergie**.', 'Elle vient de l’hydrolyse de l’**ATP**.', 'C’est un transport **actif**.'],
      },
    },
    {
      id: 'diphasique',
      text: 'Piège : le potentiel d’action n’est **pas toujours monophasique**. Avec les **deux électrodes à la surface**, l’influx passe sous R1, puis sous R2 : le spot dévie dans un sens, puis dans l’autre. C’est un potentiel **diphasique**.',
      say: 'Piège : le potentiel d’action n’est pas toujours monophasique. Avec les deux électrodes à la surface, l’influx passe sous la première, puis sous la deuxième : le spot dévie dans un sens, puis dans l’autre. C’est un potentiel diphasique.',
      state: { mode: 'bench', electrodes: 'di', stim: true, card: 'diphasique' },
      minMs: 14000,
    },
    {
      id: 'q-diphasique',
      text: 'L’affirmation « le potentiel d’action est toujours monophasique » est :',
      state: { mode: 'bench', electrodes: 'di', stim: true },
      quiz: {
        kind: 'mcq',
        options: ['Fausse : selon les électrodes, il peut être diphasique', 'Vraie, car il n’existe qu’une forme', 'Vraie seulement au repos', 'Sans lien avec la position des électrodes'],
        answer: 0,
        explain: 'Fausse : avec une électrode enfoncée dans l’axone, on obtient un potentiel monophasique ; avec les deux électrodes à la surface, un potentiel diphasique.',
        details: ['Une électrode **enfoncée** : monophasique.', 'Deux électrodes **en surface** : diphasique.', 'Tout dépend de la **position des électrodes**.'],
      },
    },
    {
      id: 'a-toi',
      text: 'À toi ! Fais défiler le temps avec le curseur. Arrête-toi dans chaque phase : latence, dépolarisation, repolarisation, hyperpolarisation et restauration. Regarde les canaux et la pompe.',
      state: { mode: 'lab' },
      interactive: true,
    },
    {
      id: 'q-lab',
      text: 'Pendant le temps de latence, les canaux à Na⁺ et à K⁺ voltage dépendants sont :',
      state: { mode: 'curve', phase: 'AB' },
      quiz: {
        kind: 'mcq',
        options: ['Ouverts tous les deux', 'Fermés tous les deux', 'Seuls les canaux à Na⁺ sont ouverts', 'Seuls les canaux à K⁺ sont ouverts'],
        answer: 1,
        explain: 'Pendant le temps de latence, l’influx n’est pas encore arrivé sous l’électrode : les canaux à Na⁺ et à K⁺ voltage dépendants restent fermés. Ceux à Na⁺ s’ouvrent au point B, ceux à K⁺ ensuite.',
        details: ['Latence : l’influx est **en route**.', 'Canaux à Na⁺ et à K⁺ : **fermés**.', 'Les canaux à Na⁺ s’ouvrent au point **B**.'],
      },
    },
    {
      id: 'retenir',
      text: 'Retenons : AB, la latence, canaux fermés. BC, la dépolarisation : les Na⁺ entrent. CD, la repolarisation : les K⁺ sortent. DE, l’hyperpolarisation : les canaux à K⁺ restent ouverts. EF, la restauration : la pompe Na⁺/K⁺ et l’ATP.',
      say: 'Retenons : la latence, canaux fermés. La dépolarisation : les ions sodium entrent. La repolarisation : les ions potassium sortent. L’hyperpolarisation : les canaux à potassium restent ouverts. La restauration : la pompe sodium-potassium et l’a-té-pé.',
      state: { mode: 'curve', phase: 'all', overlay: 'recap' },
      minMs: 17000,
    },
    {
      id: 'q-relier',
      text: 'Pour finir, relie chaque phase à ce qui l’explique.',
      state: { mode: 'curve', phase: 'all', overlay: 'recap' },
      quiz: {
        kind: 'match',
        pairs: [
          ['Dépolarisation', 'Entrée massive de Na⁺'],
          ['Repolarisation', 'Sortie de K⁺'],
          ['Hyperpolarisation', 'Canaux K⁺ restés longtemps ouverts'],
          ['Restauration', 'Pompe Na⁺/K⁺ et ATP'],
        ],
        explain: 'La dépolarisation vient de l’entrée massive de Na⁺, la repolarisation de la sortie de K⁺. Pendant l’hyperpolarisation, les canaux à K⁺ restent longtemps ouverts et le spot passe sous le potentiel de repos. Enfin, la pompe Na⁺/K⁺, avec l’énergie de l’ATP, restaure le potentiel de repos.',
        details: [
          'Dépolarisation : **Na⁺ entre**.',
          'Repolarisation : **K⁺ sort**.',
          'Hyperpolarisation : canaux K⁺ **restés ouverts**.',
          'Restauration : **pompe** Na⁺/K⁺ et ATP.',
        ],
      },
    },
  ],
};
