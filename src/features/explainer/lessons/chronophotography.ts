/**
 * Scénario : la chronophotographie (2nde C, leçon 1 « Le mouvement », mini-leçon 7).
 * Fil : un mouvement trop rapide pour l'œil → l'astuce du photographe : dans le noir, appareil ouvert, une lampe
 * lance un éclair à intervalles réguliers τ ; à chaque éclair, la balle s'imprime → une seule photo, toutes les
 * positions M0, M1… → entre deux points Δt = τ, de M1 à M3 Δt = 2τ (exemple 40 ms → 80 ms) → la photo dit aussi
 * comment la balle roule : écarts égaux (uniforme), qui grandissent (accéléré), qui rétrécissent (ralenti) →
 * piège : des points serrés = lent → l'élève choisit le mouvement → à retenir → relier.
 * Voix : les noms des points sont écrits comme ils se prononcent (« aime un »), « tau », « millisecondes ».
 */
import type { ExplainerDef } from '../types';
import { ChronoStage, type ChronoState } from '../stages/ChronoStage';

const photo: ChronoState = { mode: 'studio', motion: 'uniform', run: 'done', dark: true, labels: true };
const allStrips: ChronoState = { mode: 'compare', strips: ['uniform', 'accel', 'decel'] };

export const chronophotographyExplainer: ExplainerDef<ChronoState> = {
  id: 'seconde_c_physique_ch1_p7_chronophotographie',
  title: 'La chronophotographie',
  question: 'Comment photographier un mouvement ?',
  Stage: ChronoStage,
  scenes: [
    {
      id: 'intro',
      text: 'Une balle roule sur un rail. Ça va trop vite pour bien l’étudier à l’œil. Alors on utilise une astuce de photographe : la **chronophotographie**.',
      state: { mode: 'studio', motion: 'uniform', run: 'ready' },
      minMs: 6500,
    },
    {
      id: 'materiel',
      text: 'Le matériel : un **appareil photo**, et une **lampe** qui lance des éclairs très brefs.',
      state: { mode: 'studio', motion: 'uniform', run: 'ready', focus: 'lamp' },
      minMs: 5000,
    },
    {
      id: 'noir',
      text: 'On éteint tout, et on laisse l’appareil photo **ouvert**. Dans le noir, rien ne s’imprime sur la photo.',
      state: { mode: 'studio', motion: 'uniform', run: 'ready', dark: true, focus: 'camera' },
      minMs: 5500,
    },
    {
      id: 'eclairs',
      text: 'La lampe lance un éclair, toujours au même rythme. À chaque éclair, la balle est éclairée un instant : elle **s’imprime** sur la photo.',
      state: { mode: 'studio', motion: 'uniform', run: 'play', dark: true },
      minMs: 7000,
    },
    {
      id: 'cliche',
      text: 'Résultat : sur **une seule photo**, toutes les positions successives de la balle.',
      state: { mode: 'studio', motion: 'uniform', run: 'done', dark: true },
      minMs: 4500,
    },
    {
      id: 'noms',
      text: 'On les nomme dans l’ordre : **M₀, M₁, M₂**… jusqu’à M₆.',
      say: 'On les nomme dans l’ordre : aime zéro, aime un, aime deux, et ainsi de suite, jusqu’à aime six.',
      state: photo,
      minMs: 5000,
    },
    {
      id: 'tau',
      text: 'Entre deux éclairs, il s’écoule toujours la même durée : on la note **τ** (tau). Entre deux points qui se suivent : **Δt = τ**.',
      say: 'Entre deux éclairs, il s’écoule toujours la même durée : on la note tau. Entre deux points qui se suivent, delta té égale tau.',
      state: { ...photo, tau: true, card: 'tau' },
      minMs: 7000,
    },
    {
      id: 'deux-tau',
      text: 'Attention : de M₁ à M₃, il y a **deux** intervalles. Donc **Δt = 2τ**. On compte les intervalles, pas les points !',
      say: 'Attention : de aime un à aime trois, il y a deux intervalles. Donc delta té égale deux tau. On compte les intervalles, pas les points !',
      state: { ...photo, tau: true, twoTau: true, card: 'twotau' },
      minMs: 7000,
    },
    {
      id: 'exemple',
      text: 'Par exemple, avec un éclair toutes les **40 ms** (millisecondes) : de M₁ à M₃, Δt = 2 × 40 = **80 ms**, soit 0,080 s.',
      say: 'Par exemple, avec un éclair toutes les quarante millisecondes : de aime un à aime trois, delta té égale deux fois quarante, quatre-vingts millisecondes, soit zéro virgule zéro quatre-vingts seconde.',
      state: { ...photo, tau: true, twoTau: true, card: 'ex' },
      minMs: 7500,
    },
    {
      id: 'q-duree',
      text: 'Sur une chronophotographie, les éclairs se suivent toutes les τ = 50 ms. Quelle durée sépare les positions M₂ et M₆ ?',
      state: { ...photo, tau: true },
      quiz: {
        kind: 'mcq',
        options: ['250 ms', '200 ms', '50 ms', '300 ms'],
        answer: 1,
        explain: 'De M₂ à M₆, il y a 4 intervalles : Δt = 4τ = 4 × 50 = 200 ms.',
        details: [
          'On compte les **intervalles**, pas les points : de M₂ à M₆, c’est 6 − 2 = **4 intervalles**.',
          'Δt = 4τ = 4 × 50 = **200 ms** (soit 0,2 s).',
          'Le piège : 250 ms, c’est compter les 5 points (M₂, M₃, M₄, M₅, M₆) au lieu des intervalles.',
        ],
      },
    },
    {
      id: 'lire',
      text: 'La photo dit aussi **comment** la balle roule. Regarde les écarts entre les points.',
      state: { ...photo, gaps: true },
      minMs: 5000,
    },
    {
      id: 'uniforme',
      text: 'Ici, les écarts sont **égaux** : la balle fait la même distance pendant chaque τ. Sa vitesse ne change pas : le mouvement est **uniforme**.',
      state: { ...photo, gaps: true },
      minMs: 7000,
    },
    {
      id: 'accelere',
      text: 'Autre photo. Cette fois, les écarts **grandissent** : à chaque τ, la balle va plus loin. Elle accélère : mouvement **accéléré**.',
      state: { mode: 'studio', motion: 'accel', run: 'play', dark: true, gaps: true },
      minMs: 8000,
    },
    {
      id: 'ralenti',
      text: 'Et là, les écarts **rétrécissent** : à chaque τ, la balle va moins loin. Elle freine : mouvement **ralenti**.',
      state: { mode: 'studio', motion: 'decel', run: 'play', dark: true, gaps: true },
      minMs: 8000,
    },
    {
      id: 'comparer',
      text: 'Les trois photos l’une sous l’autre : écarts égaux, écarts qui grandissent, écarts qui rétrécissent.',
      state: { ...allStrips },
      minMs: 6000,
    },
    {
      id: 'q-type',
      text: 'Sur une chronophotographie, les distances entre les positions successives d’un mobile diminuent. Son mouvement est :',
      state: { ...allStrips },
      quiz: {
        kind: 'mcq',
        options: ['uniforme', 'accéléré', 'ralenti', 'circulaire'],
        answer: 2,
        explain: 'Pendant chaque τ, le mobile parcourt de moins en moins de distance : il freine. Le mouvement est ralenti.',
        details: [
          'Chaque écart est parcouru pendant la **même durée τ**.',
          'Si les écarts **diminuent**, le mobile fait de moins en moins de chemin pendant τ : sa vitesse **diminue**.',
          'C’est un mouvement **ralenti**. « Circulaire » parle de la forme de la trajectoire, pas de la vitesse.',
        ],
      },
    },
    {
      id: 'piege',
      text: 'Piège classique : des points **serrés** ne veulent pas dire « rapide ». Serrés = peu de chemin pendant τ = la balle va **lentement**.',
      state: { ...allStrips, highlight: 'decel' },
      minMs: 7000,
    },
    {
      id: 'q-serre',
      text: 'Vrai ou faux : sur une chronophotographie, là où les points sont très serrés, le mobile va très vite.',
      state: { ...allStrips, highlight: 'decel' },
      quiz: {
        kind: 'true_false',
        answer: false,
        explain: 'Faux. Des points serrés veulent dire que le mobile parcourt peu de distance pendant chaque τ : il va lentement.',
        details: [
          'Entre deux points, il s’écoule toujours la même durée **τ**.',
          'Points **serrés** : peu de distance pendant τ, donc vitesse **faible**.',
          'Points **écartés** : beaucoup de distance pendant τ, donc vitesse **grande**.',
        ],
      },
    },
    {
      id: 'q-rythme',
      text: 'Complète la phrase.',
      state: { ...photo, tau: true },
      quiz: {
        kind: 'fill',
        sentence: 'Sur une chronophotographie, la durée entre deux positions successives est toujours ___.',
        bank: ['la même', 'de plus en plus grande', 'de plus en plus petite', 'nulle'],
        answer: 0,
        explain: 'Les éclairs se suivent à un rythme constant : entre deux positions successives, il s’écoule toujours la même durée τ.',
        details: [
          'La lampe lance ses éclairs à **intervalles réguliers** : c’est tout le principe.',
          'Entre deux positions successives, la durée est donc **toujours τ**, que le mobile aille vite ou lentement.',
          'Ce qui change d’un mouvement à l’autre, ce sont les **distances** entre les points, pas les durées.',
        ],
      },
    },
    {
      id: 'a-toi',
      text: 'À toi ! Choisis comment roule la balle, et regarde la photo qui se fait.',
      state: { mode: 'lab' },
      interactive: true,
    },
    {
      id: 'retenir',
      text: 'Retenons. Une position toutes les τ : entre deux points qui se suivent Δt = τ, de M₁ à M₃ Δt = 2τ. Écarts égaux : uniforme ; qui grandissent : accéléré ; qui rétrécissent : ralenti.',
      say: 'Retenons. Une position toutes les tau : entre deux points qui se suivent, delta té égale tau ; de aime un à aime trois, delta té égale deux tau. Écarts égaux : uniforme ; qui grandissent : accéléré ; qui rétrécissent : ralenti.',
      state: { ...photo, overlay: 'recap' },
      minMs: 11000,
    },
    {
      id: 'q-relier',
      text: 'Pour finir, relie chaque élément à ce qui lui correspond.',
      state: { ...photo, overlay: 'recap' },
      quiz: {
        kind: 'match',
        pairs: [
          ['de M₃ à M₄', 'Δt = τ'],
          ['de M₁ à M₃', 'Δt = 2τ'],
          ['des écarts égaux', 'mouvement uniforme'],
          ['des écarts qui grandissent', 'mouvement accéléré'],
        ],
        explain: 'Deux points qui se suivent : τ ; de M₁ à M₃, deux intervalles : 2τ. Écarts égaux : uniforme ; écarts qui grandissent : accéléré.',
        details: [
          '**De M₃ à M₄ → Δt = τ** : un seul intervalle.',
          '**De M₁ à M₃ → Δt = 2τ** : deux intervalles.',
          '**Des écarts égaux → mouvement uniforme** : même distance pendant chaque τ.',
          '**Des écarts qui grandissent → mouvement accéléré** : de plus en plus de distance pendant chaque τ.',
        ],
      },
    },
  ],
};
