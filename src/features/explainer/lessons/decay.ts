/**
 * Scénario : la loi de décroissance radioactive et la demi-vie (Tle C/D, leçon 18 « Réactions nucléaires
 * spontanées », mini-leçon 5). Explication « ciblée » n° 10 (fondateur, 2026-12-26).
 * Fil : 400 noyaux qui se désintègrent → un noyau seul : impossible à prévoir → beaucoup de noyaux : une loi →
 * une proportion fixe à chaque instant (dN = −λN·dt) → λ, constante radioactive (s⁻¹) → N = N₀·e^(−λt) → la
 * demi-vie T (moitié), puis le quart, le huitième → T = ln 2 / λ → piège : 100 ou 400 noyaux, même T → des
 * demi-vies très différentes → l'élève manipule → le cobalt → à retenir → relier.
 * Voix : « lambda », « ène » (N), « ène zéro » (N₀), « té » (T), « logarithme népérien de deux » ; nombres en
 * toutes lettres.
 */
import type { ExplainerDef } from '../types';
import { DecayStage, type DecayState } from '../stages/DecayStage';

export const decayExplainer: ExplainerDef<DecayState> = {
  id: 'terminale_c_physique_l18_p05_decroissance',
  title: 'La moitié, puis le quart : la demi-vie',
  question: 'Peut-on savoir quand un noyau va se désintégrer ?',
  Stage: DecayStage,
  scenes: [
    {
      id: 'intro',
      text: 'Voici un échantillon de **400 noyaux radioactifs**. Chacun finira par se **désintégrer** : il émet une particule et se transforme. Regarde-les disparaître un à un.',
      say: 'Voici un échantillon de quatre cents noyaux radioactifs. Chacun finira par se désintégrer : il émet une particule et se transforme. Regarde-les disparaître un à un.',
      state: { mode: 'box', card: 'echantillon' },
      minMs: 12000,
    },
    {
      id: 'hasard',
      text: 'Lequel va se désintégrer en premier ? **Impossible de le prévoir**. Celui-ci part tout de suite, celui-là tient longtemps. Pour un noyau seul, c’est le **hasard**.',
      state: { mode: 'box', highlight: true, card: 'hasard' },
      minMs: 13000,
    },
    {
      id: 'loi',
      text: 'Mais avec **beaucoup** de noyaux, une **loi** apparaît. On compte les noyaux restants, **N**, et on trace N en fonction du temps.',
      say: 'Mais avec beaucoup de noyaux, une loi apparaît. On compte les noyaux restants, ène, et on trace ène en fonction du temps.',
      state: { mode: 'graph', card: 'loi' },
      minMs: 13000,
    },
    {
      id: 'q-aleatoire',
      text: 'Vrai ou faux : la désintégration d’un noyau radioactif pris isolément est un phénomène aléatoire.',
      state: { mode: 'box', highlight: true },
      quiz: {
        kind: 'true_false',
        answer: true,
        explain: 'Vrai : on ne peut pas prévoir l’instant où un noyau donné va se désintégrer. Seul un grand nombre de noyaux suit une loi exacte.',
        details: [
          'Un noyau **seul** : on ne sait pas **quand** il va se désintégrer.',
          'C’est un phénomène **aléatoire**.',
          'Mais pour **beaucoup** de noyaux, la loi statistique est **exacte**.',
        ],
      },
    },
    {
      id: 'proportion',
      text: 'À chaque instant, une **même proportion** des noyaux présents se désintègre. Beaucoup au début, quand il y en a beaucoup ; peu à la fin. On l’écrit **dN = −λN·dt**.',
      say: 'À chaque instant, une même proportion des noyaux présents se désintègre. Beaucoup au début, quand il y en a beaucoup ; peu à la fin. On l’écrit : dé ène égale moins lambda ène dé té.',
      state: { mode: 'graph', rate: true, card: 'dn' },
      minMs: 15000,
    },
    {
      id: 'lambda',
      text: 'Le coefficient **λ** s’appelle la **constante radioactive**. Il caractérise le noyau, et s’exprime en **s⁻¹** : par seconde. **N₀** est le nombre de noyaux au départ.',
      say: 'Le coefficient lambda s’appelle la constante radioactive. Il caractérise le noyau, et s’exprime en seconde puissance moins un : par seconde. Ène zéro est le nombre de noyaux au départ.',
      state: { mode: 'graph', card: 'lambda' },
      minMs: 13000,
    },
    {
      id: 'q-lambda',
      text: 'La constante radioactive λ caractérise le nucléide et s’exprime en :',
      say: 'La constante radioactive lambda caractérise le nucléide et s’exprime en :',
      state: { mode: 'graph' },
      quiz: {
        kind: 'mcq',
        options: ['Becquerels', 'Joules', 's⁻¹ (par seconde)', 'Années'],
        answer: 2,
        explain: 'λ s’exprime en s⁻¹ (par seconde). C’est l’activité, une autre grandeur, qui s’exprime en becquerels.',
        details: [
          'λ relie dN à N et à dt : **dN = −λN·dt**.',
          'Donc λ s’exprime en **s⁻¹**, par seconde.',
          'Le **becquerel** est l’unité de l’**activité**, pas de λ.',
        ],
      },
    },
    {
      id: 'exponentielle',
      text: 'La courbe est une **exponentielle décroissante** : **N = N₀·e^(−λt)**. C’est la **loi de décroissance radioactive**.',
      say: 'La courbe est une exponentielle décroissante : ène égale ène zéro fois exponentielle de moins lambda té. C’est la loi de décroissance radioactive.',
      state: { mode: 'graph', curve: true, card: 'expo' },
      minMs: 13000,
    },
    {
      id: 'q-expo',
      text: 'Complète la loi.',
      state: { mode: 'graph', curve: true },
      quiz: {
        kind: 'fill',
        sentence: 'La loi de décroissance radioactive s’écrit N = N₀·e^(___).',
        bank: ['λt', '−λt', '−t/λ', 't/λ'],
        answer: 1,
        explain: 'N = N₀·e^(−λt) : le signe moins traduit la diminution du nombre de noyaux au cours du temps.',
        details: [
          'Le nombre de noyaux **diminue** : l’exposant est **négatif**.',
          'Il contient **λ** et le temps **t** multipliés : **−λt**.',
          'Donc **N = N₀·e^(−λt)**.',
        ],
      },
    },
    {
      id: 'demi-vie',
      text: 'Au bout d’une certaine durée **T**, il ne reste que la **moitié** des noyaux. Cette durée s’appelle la **demi-vie**, ou **période**.',
      say: 'Au bout d’une certaine durée té, il ne reste que la moitié des noyaux. Cette durée s’appelle la demi-vie, ou période.',
      state: { mode: 'graph', curve: true, marks: 1, card: 'T' },
      minMs: 13000,
    },
    {
      id: 'suite',
      text: 'Et ça continue ! Après **2T**, il reste le **quart** ; après **3T**, le **huitième**. À chaque demi-vie, le nombre de noyaux est **divisé par deux**.',
      say: 'Et ça continue ! Après deux té, il reste le quart ; après trois té, le huitième. À chaque demi-vie, le nombre de noyaux est divisé par deux.',
      state: { mode: 'graph', curve: true, marks: 3, card: 'suite' },
      minMs: 15000,
    },
    {
      id: 'q-demi-vie',
      text: 'Complète la phrase.',
      state: { mode: 'graph', curve: true, marks: 3 },
      quiz: {
        kind: 'fill',
        sentence: 'La demi-vie est le temps au bout duquel la ___ des noyaux initialement présents s’est désintégrée.',
        bank: ['totalité', 'majorité', 'moitié', 'dizaine'],
        answer: 2,
        explain: 'Après une demi-vie, la moitié des noyaux s’est désintégrée ; après deux demi-vies, il reste le quart.',
        details: [
          'Après **T** : il reste la **moitié** des noyaux.',
          'Après **2T** : il reste le **quart**.',
          'Après **3T** : il reste le **huitième**.',
        ],
      },
    },
    {
      id: 'formule',
      text: 'En écrivant que N vaut **N₀/2** à l’instant **T** dans la loi, on trouve : **T = ln 2 / λ**.',
      say: 'En écrivant que ène vaut ène zéro sur deux à l’instant té dans la loi, on trouve : té égale logarithme népérien de deux, divisé par lambda.',
      state: { mode: 'graph', curve: true, marks: 1, card: 'lnT' },
      minMs: 13000,
    },
    {
      id: 'q-formule',
      text: 'La demi-vie T et la constante radioactive λ sont liées par :',
      say: 'La demi-vie té et la constante radioactive lambda sont liées par :',
      state: { mode: 'graph', curve: true, marks: 1 },
      quiz: {
        kind: 'mcq',
        options: ['T = ln 2 / λ', 'T = λ / ln 2', 'T = 2λ', 'T = λ · ln 2'],
        answer: 0,
        explain: 'On pose N(T) = N₀/2 : e^(−λT) = 1/2, donc λT = ln 2 et T = ln 2 / λ.',
        details: [
          'À l’instant **T**, il reste **N₀/2**.',
          'Donc **e^(−λT) = 1/2**, soit **λT = ln 2**.',
          'D’où **T = ln 2 / λ** : plus λ est grand, plus la demi-vie est courte.',
        ],
      },
    },
    {
      id: 'taille',
      text: 'Piège : la demi-vie dépend-elle de la **taille** de l’échantillon ? Comparons **100** et **400** noyaux du même type… Les deux arrivent à la **moitié** au **même instant** !',
      say: 'Piège : la demi-vie dépend-elle de la taille de l’échantillon ? Comparons cent et quatre cents noyaux du même type… Les deux arrivent à la moitié au même instant !',
      state: { mode: 'compare', card: 'taille' },
      minMs: 15000,
    },
    {
      id: 'q-taille',
      text: 'La demi-vie d’un nucléide dépend :',
      state: { mode: 'compare' },
      quiz: {
        kind: 'mcq',
        options: ['De la masse de l’échantillon', 'De la température', 'De l’âge de l’échantillon', 'Uniquement du nucléide, pas du nombre de noyaux de l’échantillon'],
        answer: 3,
        explain: 'T = ln 2 / λ ne dépend que de λ, donc du nucléide. Un gramme ou une tonne de carbone 14 mettent le même temps à perdre la moitié de leurs noyaux.',
        details: [
          '**T = ln 2 / λ** : seul **λ** compte.',
          'λ est propre au **nucléide**.',
          'Petit ou gros échantillon : **même demi-vie**.',
        ],
      },
    },
    {
      id: 'echelle',
      text: 'Chaque noyau a sa demi-vie, et elles sont **très différentes** : **3 minutes** pour le soufre 30, **5,3 ans** pour le cobalt, environ **5 590 ans** pour le carbone 14, **4,5 milliards d’années** pour l’uranium 235.',
      say: 'Chaque noyau a sa demi-vie, et elles sont très différentes : trois minutes pour le soufre trente, cinq virgule trois ans pour le cobalt, environ cinq mille cinq cent quatre-vingt-dix ans pour le carbone quatorze, quatre virgule cinq milliards d’années pour l’uranium deux cent trente-cinq.',
      state: { mode: 'scale', card: 'echelle' },
      minMs: 17000,
    },
    {
      id: 'q-echelle',
      text: 'Les périodes de l’uranium 235, du carbone 14 et du soufre 30 valent respectivement environ :',
      say: 'Les périodes de l’uranium deux cent trente-cinq, du carbone quatorze et du soufre trente valent respectivement environ :',
      state: { mode: 'scale' },
      quiz: {
        kind: 'mcq',
        options: ['3 min ; 5 590 ans ; 4,5 × 10⁹ ans', '5 590 ans ; 4,5 × 10⁹ ans ; 3 min', '4,5 × 10⁹ ans ; quelques milliers d’années ; 3 min', '138 jours dans les trois cas'],
        answer: 2,
        explain: 'Uranium 235 : 4,5 × 10⁹ ans ; carbone 14 : quelques milliers d’années (environ 5 590 ans) ; soufre 30 : 3 minutes.',
        details: [
          '**Uranium 235** : 4,5 milliards d’années.',
          '**Carbone 14** : environ 5 590 ans.',
          '**Soufre 30** : 3 minutes. (138 jours, c’est le polonium 210.)',
        ],
      },
    },
    {
      id: 'a-toi',
      text: 'À toi ! Choisis le nombre de noyaux et la demi-vie, lance… et regarde quand il en reste la moitié.',
      state: { mode: 'lab' },
      interactive: true,
    },
    {
      id: 'q-cobalt',
      text: 'Un échantillon de cobalt a une demi-vie T = 5,3 ans. Sa constante radioactive λ = ln 2 / T vaut environ :',
      say: 'Un échantillon de cobalt a une demi-vie té égale cinq virgule trois ans. Sa constante radioactive, lambda égale logarithme népérien de deux sur té, vaut environ :',
      state: { mode: 'graph', curve: true, marks: 1 },
      quiz: {
        kind: 'mcq',
        options: ['3,7 par an', '0,13 par an', '5,3 par an', '0,69 par an'],
        answer: 1,
        explain: 'λ = ln 2 / T = 0,693 / 5,3 ≈ 0,13 par an.',
        details: [
          'On utilise **λ = ln 2 / T**.',
          '**ln 2 ≈ 0,693** et **T = 5,3 ans**.',
          'λ ≈ 0,693 / 5,3 ≈ **0,13 par an**.',
        ],
      },
    },
    {
      id: 'retenir',
      text: 'Retenons : un noyau seul se désintègre au hasard, mais beaucoup de noyaux suivent la loi N = N₀·e^(−λt). Après une demi-vie T, il en reste la moitié, et T = ln 2 / λ ne dépend que du noyau.',
      say: 'Retenons : un noyau seul se désintègre au hasard, mais beaucoup de noyaux suivent la loi ène égale ène zéro fois exponentielle de moins lambda té. Après une demi-vie té, il en reste la moitié, et té égale logarithme népérien de deux sur lambda ne dépend que du noyau.',
      state: { mode: 'graph', curve: true, marks: 3, overlay: 'recap' },
      minMs: 17000,
    },
    {
      id: 'q-relier',
      text: 'Pour finir, relie chaque élément à ce qui lui correspond.',
      state: { mode: 'graph', curve: true, marks: 3, overlay: 'recap' },
      quiz: {
        kind: 'match',
        pairs: [
          ['Nombre de noyaux restants N', 'N₀·e^(−λt)'],
          ['Demi-vie T', 'ln 2 / λ'],
          ['Constante radioactive λ', 'propre au nucléide (s⁻¹)'],
          ['Après une demi-vie', 'il reste la moitié des noyaux'],
        ],
        explain: 'N = N₀·e^(−λt), où λ (en s⁻¹) caractérise le nucléide. La demi-vie T = ln 2 / λ est la durée au bout de laquelle la moitié des noyaux s’est désintégrée ; elle ne dépend pas de la taille de l’échantillon.',
        details: [
          '**N = N₀·e^(−λt)** : la loi de décroissance.',
          '**T = ln 2 / λ** : la demi-vie.',
          '**λ** : propre au nucléide, en **s⁻¹**.',
          'Après **T** : il reste la **moitié**.',
        ],
      },
    },
  ],
};
