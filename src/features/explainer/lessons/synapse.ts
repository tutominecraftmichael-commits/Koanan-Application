/**
 * Scénario : le fonctionnement d'une synapse chimique (Tle C, SVT, leçon 1, mini-leçon 6 ; même sujet en Tle D,
 * leçon 2, mini-leçon 7 « la transmission synaptique et les médiateurs chimiques » : les deux mini-leçons ouvrent
 * cette animation).
 * Explication « ciblée » n° 25 (fondateur, 2026-12-26).
 * Fil : une plaque motrice et ses parties → les quatre jonctions → le message passe en entier → influx et Ca²⁺ →
 * exocytose de l'acétylcholine → fixation et entrée de Na⁺ → piège : Ca²⁺ dans le bouton, Na⁺ dans la fibre →
 * dépolarisation, potentiel d'action musculaire → hydrolyse par l'acétylcholinestérase → recapture de la choline →
 * PPSE et PPSI (synapses entre neurones) → l'élève remet les huit étapes dans l'ordre → à retenir → relier.
 * Les textes écrivent les étapes en lettres (« première étape ») : deux chiffres suffiraient à faire apparaître la
 * calculatrice en SVT. Voix : « calcium », « sodium », « potassium », « chlorure » (jamais les symboles) ; PPSE et
 * PPSI dits en toutes lettres.
 */
import type { ExplainerDef } from '../types';
import { SynapseStage, type SynapseState } from '../stages/SynapseStage';

export const synapseExplainer: ExplainerDef<SynapseState> = {
  id: 'terminale_c_svt_l01_p06_synapse',
  title: 'Le message traverse la synapse',
  question: 'Comment le message nerveux passe-t-il d’une cellule à l’autre ?',
  Stage: SynapseStage,
  scenes: [
    {
      id: 'intro',
      text: 'Voici une **synapse**, la zone de contact entre deux cellules. En haut, le **bouton présynaptique**, l’extrémité de l’axone, rempli de **vésicules synaptiques**. Au milieu, la **fente synaptique**. En bas, l’**élément postsynaptique** : ici une fibre musculaire. C’est une **plaque motrice**.',
      say: 'Voici une synapse, la zone de contact entre deux cellules. En haut, le bouton présynaptique, l’extrémité de l’axone, rempli de vésicules synaptiques. Au milieu, la fente synaptique. En bas, l’élément postsynaptique : ici une fibre musculaire. C’est une plaque motrice.',
      state: { mode: 'syn', phase: 'idle', marks: true, card: 'intro' },
      minMs: 15000,
    },
    {
      id: 'jonctions',
      text: 'Entre deux neurones, il existe trois jonctions : **axo-axonique** (entre deux axones), **axo-dendritique** (un axone et une dendrite) et **axo-somatique** (un axone et le corps cellulaire). Entre un neurone et une cellule musculaire : la **plaque motrice**, ou jonction neuro-musculaire.',
      say: 'Entre deux neurones, il existe trois jonctions : axo-axonique, entre deux axones ; axo-dendritique, entre un axone et une dendrite ; et axo-somatique, entre un axone et le corps cellulaire. Entre un neurone et une cellule musculaire : la plaque motrice, ou jonction neuro-musculaire.',
      state: { mode: 'types', card: 'types' },
      minMs: 16000,
    },
    {
      id: 'q-jonctions',
      text: 'Une jonction entre l’axone d’un neurone et la dendrite d’un autre neurone s’appelle :',
      state: { mode: 'types' },
      quiz: {
        kind: 'mcq',
        options: ['Jonction axo-axonique', 'Jonction axo-dendritique', 'Jonction axo-somatique', 'Plaque motrice'],
        answer: 1,
        explain: 'Un axone et une dendrite : la jonction est axo-dendritique. Axo-axonique : entre deux axones ; axo-somatique : avec le corps cellulaire ; plaque motrice : avec une fibre musculaire.',
        details: ['Axone → axone : **axo-axonique**.', 'Axone → dendrite : **axo-dendritique**.', 'Neurone → muscle : **plaque motrice**.'],
      },
    },
    {
      id: 'film',
      text: 'Regardons un message passer, du début à la fin. Il arrive **électrique** au bouton, devient **chimique** dans la fente, puis redevient **électrique** dans la fibre musculaire : huit étapes, toujours dans le même ordre.',
      say: 'Regardons un message passer, du début à la fin. Il arrive électrique au bouton, devient chimique dans la fente, puis redevient électrique dans la fibre musculaire : huit étapes, toujours dans le même ordre.',
      state: { mode: 'syn', phase: 'all', card: 'film' },
      minMs: 17000,
    },
    {
      id: 'arrivee',
      text: 'Première étape : l’**influx nerveux** arrive au bouton présynaptique. Deuxième étape : il ouvre les **canaux à Ca²⁺** ; les ions Ca²⁺ **entrent massivement** dans le bouton.',
      say: 'Première étape : l’influx nerveux arrive au bouton présynaptique. Deuxième étape : il ouvre les canaux à calcium ; les ions calcium entrent massivement dans le bouton.',
      state: { mode: 'syn', phase: 'arrivee', card: 'arrivee' },
      minMs: 11000,
    },
    {
      id: 'q-calcium',
      text: 'L’entrée de Ca²⁺ dans le bouton synaptique déclenche :',
      state: { mode: 'syn', phase: 'arrivee' },
      quiz: {
        kind: 'mcq',
        options: ['L’hydrolyse de l’acétylcholine', 'La repolarisation de l’axone', 'La libération des neurotransmetteurs par exocytose', 'La synthèse de myéline'],
        answer: 2,
        explain: 'L’entrée massive de Ca²⁺ dans le bouton déclenche l’exocytose : les vésicules libèrent leur neurotransmetteur dans la fente synaptique.',
        details: ['L’influx ouvre les canaux à **Ca²⁺**.', 'Les Ca²⁺ **entrent** dans le bouton.', 'Ils déclenchent l’**exocytose**.'],
      },
    },
    {
      id: 'exocytose',
      text: 'Troisième étape : l’entrée de Ca²⁺ déclenche l’**exocytose**. Les vésicules fusionnent avec la membrane présynaptique et libèrent dans la fente leur **neuromédiateur** : ici, l’**acétylcholine**.',
      say: 'Troisième étape : l’entrée de calcium déclenche l’exocytose. Les vésicules fusionnent avec la membrane présynaptique et libèrent dans la fente leur neuromédiateur : ici, l’acétylcholine.',
      state: { mode: 'syn', phase: 'exocytose', card: 'exocytose' },
      minMs: 11000,
    },
    {
      id: 'q-mediateur',
      text: 'Complète la phrase.',
      state: { mode: 'syn', phase: 'exocytose' },
      quiz: {
        kind: 'fill',
        sentence: 'L’___ est un exemple de neuromédiateur, stocké dans les vésicules synaptiques.',
        bank: ['hémoglobine', 'amylase', 'acétylcholine'],
        answer: 2,
        explain: 'L’acétylcholine est un neuromédiateur : stockée dans les vésicules synaptiques, elle est libérée dans la fente par exocytose.',
        details: ['Stocké dans les **vésicules**.', 'Libéré par **exocytose**.', 'Exemple : l’**acétylcholine**.'],
      },
    },
    {
      id: 'fixation',
      text: 'Quatrième étape : l’acétylcholine traverse la fente et **se fixe** sur ses **récepteurs spécifiques** de la membrane postsynaptique. Cinquième étape : les **canaux à Na⁺ chimio-dépendants** s’ouvrent, et les ions Na⁺ **entrent massivement** dans la fibre.',
      say: 'Quatrième étape : l’acétylcholine traverse la fente et se fixe sur ses récepteurs spécifiques de la membrane postsynaptique. Cinquième étape : les canaux à sodium chimio-dépendants s’ouvrent, et les ions sodium entrent massivement dans la fibre.',
      state: { mode: 'syn', phase: 'fixation', card: 'fixation' },
      minMs: 13000,
    },
    {
      id: 'piege-ions',
      text: 'Piège : ne confonds pas les deux entrées d’ions. Les ions **Ca²⁺** entrent dans le **bouton présynaptique** ; les ions **Na⁺** entrent dans l’**élément postsynaptique**. Les inverser fausse tout l’ordre.',
      say: 'Piège : ne confonds pas les deux entrées d’ions. Les ions calcium entrent dans le bouton présynaptique ; les ions sodium entrent dans l’élément postsynaptique. Les inverser fausse tout l’ordre.',
      state: { mode: 'syn', phase: 'ions', card: 'ions' },
      minMs: 12000,
    },
    {
      id: 'q-ions',
      text: 'Dans le fonctionnement synaptique, les ions Na⁺ entrent dans :',
      state: { mode: 'syn', phase: 'ions' },
      quiz: {
        kind: 'mcq',
        options: ['Le bouton présynaptique, à la place du Ca²⁺', 'L’élément postsynaptique, après fixation du médiateur', 'La fente, sans traverser de membrane', 'Le corps cellulaire uniquement'],
        answer: 1,
        explain: 'Après la fixation du médiateur sur ses récepteurs, les canaux à Na⁺ chimio-dépendants de la membrane postsynaptique s’ouvrent : les Na⁺ entrent dans l’élément postsynaptique. Dans le bouton, ce sont les Ca²⁺ qui entrent.',
        details: ['Bouton présynaptique : les **Ca²⁺** entrent.', 'Élément postsynaptique : les **Na⁺** entrent.', 'Après la **fixation** du médiateur.'],
      },
    },
    {
      id: 'depolarisation',
      text: 'Sixième étape : l’entrée de Na⁺ **dépolarise** la membrane postsynaptique. Quand la dépolarisation atteint le **seuil**, un **potentiel d’action musculaire** naît et se propage : la fibre se **contracte**.',
      say: 'Sixième étape : l’entrée de sodium dépolarise la membrane postsynaptique. Quand la dépolarisation atteint le seuil, un potentiel d’action musculaire naît et se propage : la fibre se contracte.',
      state: { mode: 'syn', phase: 'depol', card: 'depol' },
      minMs: 12000,
    },
    {
      id: 'q-sodium',
      text: 'Vrai ou faux : à la plaque motrice, l’acétylcholine fixée sur ses récepteurs ouvre des canaux à Ca²⁺ de la fibre musculaire.',
      state: { mode: 'syn', phase: 'depol' },
      quiz: {
        kind: 'true_false',
        answer: false,
        explain: 'Faux : l’acétylcholine fixée ouvre les canaux à Na⁺ chimio-dépendants. Les Na⁺ entrent et dépolarisent la fibre musculaire ; les Ca²⁺, eux, sont entrés dans le bouton présynaptique.',
        details: ['Acétylcholine fixée : canaux à **Na⁺** ouverts.', 'Les Na⁺ **dépolarisent** la fibre.', 'Les Ca²⁺ : dans le **bouton**.'],
      },
    },
    {
      id: 'hydrolyse',
      text: 'Septième étape : la contraction s’arrête quand l’acétylcholine est **hydrolysée** par l’**acétylcholinestérase**, en **acétate** et en **choline**. Piège : elle ne disparaît pas toute seule dans le sang.',
      say: 'Septième étape : la contraction s’arrête quand l’acétylcholine est hydrolysée par l’acétylcholinestérase, en acétate et en choline. Piège : elle ne disparaît pas toute seule dans le sang.',
      state: { mode: 'syn', phase: 'hydrolyse', card: 'hydrolyse' },
      minMs: 12000,
    },
    {
      id: 'q-hydrolyse',
      text: 'La contraction musculaire s’arrête lorsque l’acétylcholine est :',
      state: { mode: 'syn', phase: 'hydrolyse' },
      quiz: {
        kind: 'mcq',
        options: ['Hydrolysée par l’acétylcholinestérase en acétate et en choline', 'Transformée en adrénaline', 'Stockée définitivement dans le muscle', 'Éliminée toute seule dans le sang'],
        answer: 0,
        explain: 'L’acétylcholinestérase hydrolyse l’acétylcholine en acétate et en choline : les récepteurs se libèrent, les canaux à Na⁺ se ferment et la contraction s’arrête.',
        details: ['L’enzyme : l’**acétylcholinestérase**.', 'Produits : **acétate** et **choline**.', 'Plus de fixation : la contraction **s’arrête**.'],
      },
    },
    {
      id: 'recapture',
      text: 'Huitième étape : la **choline** est **réabsorbée** par le bouton présynaptique ; elle sert à fabriquer de nouvelles molécules d’acétylcholine. Les vésicules se remplissent : la synapse est prête pour le message suivant.',
      say: 'Huitième étape : la choline est réabsorbée par le bouton présynaptique ; elle sert à fabriquer de nouvelles molécules d’acétylcholine. Les vésicules se remplissent : la synapse est prête pour le message suivant.',
      state: { mode: 'syn', phase: 'recapture', card: 'recapture' },
      minMs: 12000,
    },
    {
      id: 'q-choline',
      text: 'Complète la phrase.',
      state: { mode: 'syn', phase: 'recapture' },
      quiz: {
        kind: 'fill',
        sentence: 'L’acétylcholinestérase hydrolyse l’acétylcholine en acétate et en ___.',
        bank: ['glucose', 'choline', 'dopamine'],
        answer: 1,
        explain: 'L’hydrolyse donne de l’acétate et de la choline ; la choline est ensuite réabsorbée par le bouton présynaptique pour refaire de l’acétylcholine.',
        details: ['L’enzyme coupe l’**acétylcholine**.', 'Il reste **acétate** et **choline**.', 'La choline est **recapturée**.'],
      },
    },
    {
      id: 'ppse',
      text: 'Entre deux neurones aussi, le message passe par un neurotransmetteur. S’il ouvre des **canaux à Na⁺**, la membrane postsynaptique se **dépolarise** et se rapproche du seuil : la synapse est **excitatrice**, c’est un **PPSE**, potentiel postsynaptique excitateur.',
      say: 'Entre deux neurones aussi, le message passe par un neurotransmetteur. S’il ouvre des canaux à sodium, la membrane postsynaptique se dépolarise et se rapproche du seuil : la synapse est excitatrice, c’est un potentiel postsynaptique excitateur.',
      state: { mode: 'syn', phase: 'psp', variant: 'excit', card: 'ppse' },
      minMs: 13000,
    },
    {
      id: 'ppsi',
      text: 'Si le neurotransmetteur entraîne une **sortie de K⁺** ou une **entrée de Cl⁻**, la membrane s’**hyperpolarise** : elle s’éloigne du seuil, **aucun potentiel d’action** ne naît. La synapse est **inhibitrice**, c’est un **PPSI**, potentiel postsynaptique inhibiteur.',
      say: 'Si le neurotransmetteur entraîne une sortie de potassium ou une entrée de chlorure, la membrane s’hyperpolarise : elle s’éloigne du seuil, aucun potentiel d’action ne naît. La synapse est inhibitrice, c’est un potentiel postsynaptique inhibiteur.',
      state: { mode: 'syn', phase: 'psp', variant: 'inhib', card: 'ppsi' },
      minMs: 13000,
    },
    {
      id: 'q-ppsi',
      text: 'Vrai ou faux : un PPSI correspond à une dépolarisation de la membrane postsynaptique.',
      state: { mode: 'syn', phase: 'psp', variant: 'inhib' },
      quiz: {
        kind: 'true_false',
        answer: false,
        explain: 'Faux : un PPSI, potentiel postsynaptique inhibiteur, est une hyperpolarisation ; la dépolarisation correspond au PPSE, potentiel postsynaptique excitateur.',
        details: ['**PPSE** : dépolarisation, synapse excitatrice.', '**PPSI** : hyperpolarisation, synapse inhibitrice.', 'Un PPSI éloigne du **seuil**.'],
      },
    },
    {
      id: 'a-toi',
      text: 'À toi ! Remets la transmission dans l’ordre : à chaque étape, choisis ce qui se passe ensuite. Chaque bon choix joue l’étape ; une erreur est expliquée.',
      state: { mode: 'lab' },
      interactive: true,
    },
    {
      id: 'q-lab',
      text: 'La première étape de la transmission synaptique est :',
      state: { mode: 'syn', phase: 'arrivee' },
      quiz: {
        kind: 'mcq',
        options: ['L’hydrolyse du médiateur', 'La recapture de la choline', 'La dépolarisation du muscle', 'L’arrivée de l’influx au bouton présynaptique'],
        answer: 3,
        explain: 'Tout commence par l’arrivée de l’influx nerveux au bouton présynaptique ; viennent ensuite l’entrée de Ca²⁺, l’exocytose, la fixation, l’entrée de Na⁺, la dépolarisation, l’hydrolyse et la recapture.',
        details: ['D’abord : l’**influx** arrive au bouton.', 'Puis **Ca²⁺**, **exocytose**, **fixation**.', 'Enfin **hydrolyse** et **recapture**.'],
      },
    },
    {
      id: 'retenir',
      text: 'Retenons : l’influx ouvre les canaux à Ca²⁺ ; les Ca²⁺ entrent dans le bouton et déclenchent l’exocytose de l’acétylcholine. Fixée sur ses récepteurs, elle fait entrer les Na⁺ : la fibre se dépolarise. Puis l’acétylcholinestérase l’hydrolyse, et la choline est recapturée.',
      say: 'Retenons : l’influx ouvre les canaux à calcium ; le calcium entre dans le bouton et déclenche l’exocytose de l’acétylcholine. Fixée sur ses récepteurs, elle fait entrer le sodium : la fibre se dépolarise. Puis l’acétylcholinestérase l’hydrolyse, et la choline est recapturée.',
      state: { mode: 'syn', phase: 'all', overlay: 'recap' },
      minMs: 18000,
    },
    {
      id: 'q-relier',
      text: 'Pour finir, relie chaque élément à ce qui lui correspond.',
      state: { mode: 'syn', phase: 'all', overlay: 'recap' },
      quiz: {
        kind: 'match',
        pairs: [
          ['Ions Ca²⁺', 'Entrent dans le bouton présynaptique'],
          ['Acétylcholine fixée', 'Ouverture des canaux à Na⁺'],
          ['Acétylcholinestérase', 'Hydrolyse l’acétylcholine'],
          ['Synapse inhibitrice', 'Hyperpolarise la membrane postsynaptique'],
        ],
        explain: 'L’arrivée de l’influx ouvre les canaux à Ca²⁺ : le calcium entre dans le bouton présynaptique et déclenche l’exocytose. L’acétylcholine fixée sur ses récepteurs ouvre les canaux à Na⁺ ; l’acétylcholinestérase l’hydrolyse et arrête le message. Une synapse inhibitrice hyperpolarise la membrane postsynaptique.',
        details: [
          'Ca²⁺ : entrent dans le **bouton**.',
          'Acétylcholine fixée : canaux à **Na⁺** ouverts.',
          'Acétylcholinestérase : **hydrolyse**.',
          'Synapse inhibitrice : **hyperpolarise**.',
        ],
      },
    },
  ],
};
