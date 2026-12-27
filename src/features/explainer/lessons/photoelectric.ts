/**
 * Scénario : l'effet photoélectrique (Tle C/D, leçon 17 « Modèle corpusculaire de la lumière », mini-leçon 1).
 * Explication « ciblée » n° 9 (fondateur, 2026-12-26).
 * Fil : la plaque de zinc chargée sur l'électroscope → les ultraviolets la déchargent → définition, photoélectrons
 * → le verre arrête l'effet → une lampe ordinaire très puissante : rien → vu de très près : les photons → un photon
 * donne son énergie d'un bloc à un électron → assez d'énergie (UV) / trop peu (rouge) → piège : plus intense = plus
 * de photons, même énergie → l'intensité règle le nombre, la fréquence l'énergie → « convenable » → ne pas inverser
 * les rôles (lampe) → la dualité onde-corpuscule → l'élève manipule → à retenir → relier.
 */
import type { ExplainerDef } from '../types';
import { PhotoelectricStage, type PhotoState } from '../stages/PhotoelectricStage';

export const photoelectricExplainer: ExplainerDef<PhotoState> = {
  id: 'terminale_c_physique_l17_p01_photoelectrique',
  title: 'Quand la lumière arrache des électrons',
  question: 'Pourquoi une lumière très forte ne suffit-elle pas toujours ?',
  Stage: PhotoelectricStage,
  scenes: [
    {
      id: 'intro',
      text: 'Voici une **plaque de zinc** posée sur un **électroscope**. On l’a chargée **négativement** : elle porte des **électrons en trop**. Ils se repoussent jusque dans les deux **feuilles**, qui **s’écartent**.',
      state: { mode: 'bench', names: true, card: 'charge' },
      minMs: 13000,
    },
    {
      id: 'uv',
      text: 'On l’éclaire avec une lampe à **ultraviolets**. Regarde les feuilles : elles **retombent** peu à peu ! Des **électrons** quittent la plaque.',
      state: { mode: 'bench', light: 'uv', replay: true, card: 'uv' },
      minMs: 12000,
    },
    {
      id: 'definition',
      text: 'La lumière **arrache des électrons** au zinc. C’est l’**effet photoélectrique** : l’émission d’électrons par un matériau soumis à la lumière. Les électrons émis s’appellent des **photoélectrons**.',
      state: { mode: 'bench', light: 'uv', replay: true, def: true, card: 'def' },
      minMs: 14000,
    },
    {
      id: 'q-definition',
      text: 'Complète la phrase.',
      state: { mode: 'bench', light: 'uv', replay: true },
      quiz: {
        kind: 'fill',
        sentence: 'L’effet photoélectrique est l’émission d’___ par un matériau soumis à la lumière.',
        bank: ['ions', 'atomes', 'électrons', 'ondes'],
        answer: 2,
        explain: 'La lumière arrache des électrons au matériau. Ces électrons émis s’appellent des photoélectrons.',
        details: [
          '**Effet photoélectrique** : la lumière arrache des **électrons** à la matière.',
          'Les électrons émis s’appellent des **photoélectrons**.',
          'Dans l’expérience, la plaque de zinc **perd** ses électrons en trop : les feuilles retombent.',
        ],
      },
    },
    {
      id: 'verre',
      text: 'On recharge la plaque, et on place une **plaque de verre** devant la lampe. Le verre **arrête les ultraviolets**. Résultat : les feuilles **restent écartées**. Plus aucun électron ne sort.',
      state: { mode: 'bench', light: 'uv', glass: true, card: 'verre' },
      minMs: 12000,
    },
    {
      id: 'visible',
      text: 'Et avec une lampe **ordinaire**, très **puissante** ? Beaucoup de lumière visible… mais les feuilles **ne bougent pas**. Aucun électron n’est arraché.',
      state: { mode: 'bench', light: 'blanche', intense: true, card: 'visible' },
      minMs: 11000,
    },
    {
      id: 'q-visible',
      text: 'Vrai ou faux : une plaque de zinc chargée négativement, éclairée par une lampe ordinaire très puissante (lumière visible), perd ses électrons en trop.',
      state: { mode: 'bench', light: 'blanche', intense: true },
      quiz: {
        kind: 'true_false',
        answer: false,
        explain: 'Faux : la lumière visible, même très forte, n’arrache aucun électron au zinc. Il faut des ultraviolets.',
        details: [
          'Avec les **ultraviolets**, les feuilles retombent : des électrons sont arrachés.',
          'Avec une lampe **ordinaire**, même très puissante : **rien**.',
          'Toutes les lumières ne conviennent pas : ce n’est **pas** une question de quantité de lumière.',
        ],
      },
    },
    {
      id: 'photons',
      text: 'Zoomons sur la surface du métal. La lumière arrive en **petits grains d’énergie** : les **photons**. Ici, des photons **ultraviolets**.',
      state: { mode: 'zoom', light: 'uv', names: true, card: 'photon' },
      minMs: 11000,
    },
    {
      id: 'bloc',
      text: 'Chaque photon donne **toute son énergie, d’un bloc**, à **un seul électron**. Si c’est assez pour l’**extraire** du métal, l’électron **s’échappe**.',
      state: { mode: 'zoom', light: 'uv', card: 'bloc' },
      minMs: 11000,
    },
    {
      id: 'assez',
      text: 'Compare : un photon ultraviolet apporte **plus** que l’énergie qu’il faut pour arracher un électron. Chaque photon qui frappe un électron peut donc le **libérer**.',
      state: { mode: 'zoom', light: 'uv', gauge: true, card: 'assez' },
      minMs: 11000,
    },
    {
      id: 'rouge',
      text: 'Avec la **lumière rouge**, chaque photon apporte **trop peu** d’énergie. Il est absorbé, l’électron **bouge à peine**… et **reste** dans le métal.',
      state: { mode: 'zoom', light: 'rouge', gauge: true, card: 'rouge' },
      minMs: 11000,
    },
    {
      id: 'q-photon',
      text: 'Dans le modèle corpusculaire, l’effet photoélectrique se produit si :',
      state: { mode: 'zoom', light: 'rouge', gauge: true },
      quiz: {
        kind: 'mcq',
        options: [
          'Le nombre de photons est assez grand, quelle que soit leur énergie',
          'La lumière est assez chaude',
          'Le matériau est un isolant parfait',
          'L’énergie d’un photon suffit à extraire un électron du matériau',
        ],
        answer: 3,
        explain: 'L’échange se fait photon par photon : chaque photon donne son énergie d’un bloc à un électron. Il faut que cette énergie suffise à l’extraire.',
        details: [
          'Un photon donne **toute** son énergie à **un seul** électron.',
          'Si cette énergie **suffit**, l’électron s’échappe du matériau.',
          'Sinon, **rien** ne se passe, même avec beaucoup de photons.',
        ],
      },
    },
    {
      id: 'piege',
      text: 'Piège : on rend la lumière rouge **beaucoup plus intense**. Il arrive **beaucoup plus de photons**… mais chacun garde la **même petite énergie**. Toujours **aucun électron** !',
      state: { mode: 'zoom', light: 'rouge', intense: true, gauge: true, card: 'piege' },
      minMs: 13000,
    },
    {
      id: 'q-piege',
      text: 'Si un rayonnement ne produit pas l’effet photoélectrique, augmenter son intensité :',
      state: { mode: 'zoom', light: 'rouge', intense: true, gauge: true },
      quiz: {
        kind: 'mcq',
        options: [
          'Finira par arracher des électrons',
          'Ne changera rien si la fréquence reste trop faible : chaque photon garde la même énergie',
          'Diminuera l’énergie des photons',
          'Transformera le rayonnement en rayons X',
        ],
        answer: 1,
        explain: 'L’intensité règle le nombre de photons, pas l’énergie de chacun : si chaque photon est trop peu énergétique, aucun électron n’est arraché.',
        details: [
          'Plus **intense** = **plus de photons**.',
          'Mais chaque photon garde la **même énergie**.',
          'Si cette énergie est trop petite, **aucun** électron ne sort, même avec une lumière très forte.',
        ],
      },
    },
    {
      id: 'nombre',
      text: 'Avec les ultraviolets, plus intense veut dire **plus de photons**, donc **plus d’électrons** arrachés. L’intensité règle le **nombre** de photons ; la **fréquence** règle l’**énergie** de chacun.',
      state: { mode: 'zoom', light: 'uv', intense: true, gauge: true, card: 'nombre' },
      minMs: 14000,
    },
    {
      id: 'convenable',
      text: 'Voilà le sens du mot **convenable** : la lumière doit avoir une **fréquence suffisante**, pour que **chaque photon** soit assez énergétique. Ce n’est pas une question d’intensité.',
      state: { mode: 'zoom', light: 'uv', gauge: true, card: 'convenable' },
      minMs: 12000,
    },
    {
      id: 'q-convenable',
      text: 'Pour produire l’effet photoélectrique sur un matériau donné, le rayonnement doit être :',
      state: { mode: 'zoom', light: 'uv', gauge: true },
      quiz: {
        kind: 'mcq',
        options: ['Convenable : ses photons doivent être assez énergétiques', 'Très intense, quelle que soit sa fréquence', 'Toujours du domaine visible', 'Polarisé'],
        answer: 0,
        explain: '« Convenable » veut dire que chaque photon doit apporter assez d’énergie, donc que la fréquence doit être suffisante. L’intensité seule ne suffit pas.',
        details: [
          '**Convenable** : des photons **assez énergétiques**.',
          'Donc une **fréquence** suffisante.',
          'Une lumière très **intense** mais de fréquence trop faible ne marche **pas**.',
        ],
      },
    },
    {
      id: 'roles',
      text: 'Attention à ne pas **inverser les rôles**. Ici, la **lumière** est la cause, et ce sont des **électrons** qui sortent. Dans une **lampe**, c’est l’inverse : des électrons qui circulent produisent de la lumière.',
      state: { mode: 'roles', card: 'roles' },
      minMs: 14000,
    },
    {
      id: 'q-roles',
      text: 'Vrai ou faux : lors de l’effet photoélectrique, les particules émises par le matériau sont des électrons.',
      state: { mode: 'roles' },
      quiz: {
        kind: 'true_false',
        answer: true,
        explain: 'Vrai : les photons de la lumière sont absorbés, et ce sont des électrons qui sont émis.',
        details: [
          'La **lumière** arrive : c’est la **cause**.',
          'Des **électrons** sortent : ce sont les particules **émises**.',
          'Dans une lampe, c’est l’inverse : des électrons produisent de la lumière.',
        ],
      },
    },
    {
      id: 'dualite',
      text: 'Ce phénomène a surpris les physiciens. La **diffraction** montre que la lumière est une **onde**. L’effet photoélectrique montre qu’elle est aussi faite de **grains**, les photons. Les deux sont vrais : c’est la **dualité onde-corpuscule**.',
      state: { mode: 'dual', card: 'dual' },
      minMs: 16000,
    },
    {
      id: 'q-dualite',
      text: 'Complète la phrase.',
      state: { mode: 'dual' },
      quiz: {
        kind: 'fill',
        sentence: 'Le débat historique sur la nature de la lumière s’est conclu par la ___ onde-corpuscule.',
        bank: ['neutralité', 'fusion', 'dualité', 'vitesse'],
        answer: 2,
        explain: 'La lumière est à la fois une onde (diffraction) et un ensemble de grains, les photons (effet photoélectrique) : c’est la dualité onde-corpuscule.',
        details: [
          'La **diffraction** : la lumière se comporte comme une **onde**.',
          'L’**effet photoélectrique** : elle est faite de **grains**, les photons.',
          'Les deux à la fois : la **dualité** onde-corpuscule.',
        ],
      },
    },
    {
      id: 'a-toi',
      text: 'À toi ! Choisis la lumière, règle son intensité, mets ou enlève le verre… et regarde les feuilles.',
      state: { mode: 'lab' },
      interactive: true,
    },
    {
      id: 'q-verre',
      text: 'Une plaque de zinc chargée négativement est éclairée par des ultraviolets. On place une plaque de verre entre la lampe et le zinc. Que se passe-t-il ?',
      state: { mode: 'bench', light: 'uv', glass: true },
      quiz: {
        kind: 'mcq',
        options: [
          'Les feuilles de l’électroscope retombent plus vite',
          'La plaque se charge davantage',
          'Les feuilles retombent, mais plus lentement',
          'Les feuilles restent écartées : le verre arrête les ultraviolets',
        ],
        answer: 3,
        explain: 'Le verre arrête les ultraviolets. La lumière qui passe ne peut pas arracher d’électrons au zinc : la plaque garde sa charge.',
        details: [
          'Sans verre, les ultraviolets arrachent des électrons : les feuilles **retombent**.',
          'Le **verre** arrête les ultraviolets.',
          'Plus d’électrons arrachés : les feuilles **restent écartées**.',
        ],
      },
    },
    {
      id: 'retenir',
      text: 'Retenons : la lumière peut arracher des électrons à la matière, c’est l’effet photoélectrique. Il faut un rayonnement convenable, avec des photons assez énergétiques. Augmenter l’intensité ajoute des photons, pas d’énergie à chacun.',
      state: { mode: 'bench', light: 'uv', replay: true, overlay: 'recap' },
      minMs: 15000,
    },
    {
      id: 'q-relier',
      text: 'Pour finir, relie chaque élément à ce qui lui correspond.',
      state: { mode: 'bench', light: 'uv', replay: true, overlay: 'recap' },
      quiz: {
        kind: 'match',
        pairs: [
          ['Effet photoélectrique', 'électrons arrachés à la matière par la lumière'],
          ['Particules émises', 'des photoélectrons'],
          ['Fréquence trop faible', 'aucun électron émis, même très intense'],
          ['Phénomène expliqué par', 'le modèle corpusculaire (photons)'],
        ],
        explain: 'La lumière arrache des électrons (photoélectrons) à un métal, à condition que sa fréquence soit suffisante : augmenter l’intensité ne remplace pas la fréquence. Ce phénomène s’explique avec des photons qui échangent leur énergie d’un bloc.',
        details: [
          '**Effet photoélectrique** : la lumière arrache des électrons.',
          '**Particules émises** : des **photoélectrons**.',
          '**Fréquence trop faible** : **aucun** électron, même très intense.',
          '**Explication** : le **modèle corpusculaire**, avec les photons.',
        ],
      },
    },
  ],
};
