/**
 * Scénario : la solution sinusoïdale du pendule élastique horizontal (Tle C/D, leçon 5 « Oscillations mécaniques
 * libres », mini-leçon 3). Explication « ciblée » n° 3 (fondateur, 2026-12-26).
 * Fil : le solide au repos en O → on l'écarte de 2 cm et on le lâche → un stylet écrit sur une bande qui défile : une
 * sinusoïde → la bande tourne d'un quart de tour : x(t) = Xm·cos(ω₀t + φ) → Xm → T₀ et N₀ → ω₀ = √(k/m) →
 * T₀ = 2π√(m/k), vérifié au chronomètre (10 oscillations en 6,28 s) → masse × 4, ressort × 4, amplitude × 2 →
 * φ → l'exemple 2 × 10⁻²·cos(40πt − π/6) → les conditions initiales (x₀ = 2 cm, v₀ = −0,2 m/s : φ = π/4,
 * Xm ≈ 2,83 cm) → l'élève règle k, m, Xm → à retenir → relier.
 * Voix : « ixe », « ixe aime », « oméga zéro », « té zéro », « ène zéro », « phi », « ka », « aime », « pi », « té ».
 */
import type { ExplainerDef } from '../types';
import { OscillatorStage, type OscillatorState } from '../stages/OscillatorStage';

export const oscillatorExplainer: ExplainerDef<OscillatorState> = {
  id: 'terminale_c_physique_l05_p03_oscillateur',
  title: 'La solution sinusoïdale de l’oscillateur',
  question: 'Quelle courbe dessine un solide accroché à un ressort ?',
  Stage: OscillatorStage,
  scenes: [
    {
      id: 'intro',
      text: 'Un solide de masse **m**, accroché à un **ressort** de raideur **k**, sur un banc horizontal **sans frottement**. Au repos, il reste en **O** : sa position d’équilibre.',
      say: 'Un solide de masse aime, accroché à un ressort de raideur ka, sur un banc horizontal sans frottement. Au repos, il reste en o : sa position d’équilibre.',
      state: { mode: 'bench', rest: true, names: true },
      minMs: 10000,
    },
    {
      id: 'lacher',
      text: 'On l’écarte de **2 cm** et on le **lâche** : il va et vient autour de O, entre **−Xm** et **+Xm**. Sans frottement, il ne s’arrête jamais.',
      say: 'On l’écarte de deux centimètres et on le lâche : il va et vient autour de o, entre moins ixe aime et plus ixe aime. Sans frottement, il ne s’arrête jamais.',
      state: { mode: 'bench', pull: true, bounds: true },
      minMs: 10000,
    },
    {
      id: 'enregistrement',
      text: 'Un **stylet** fixé au solide écrit sur une bande de papier qui **défile**. Regarde la trace qui sort : une **sinusoïde** !',
      state: { mode: 'bench', paper: true },
      minMs: 10000,
    },
    {
      id: 'tourner',
      text: 'Tournons la bande d’un quart de tour : le temps à l’horizontale, x à la verticale. C’est la courbe **x(t) = Xm·cos(ω₀t + φ)**.',
      say: 'Tournons la bande d’un quart de tour : le temps à l’horizontale, ixe à la verticale. C’est la courbe ixe de té égale ixe aime, fois cosinus de oméga zéro té plus phi.',
      state: { mode: 'graph', graph: 'main', turn: true, card: 'eq' },
      minMs: 11000,
    },
    {
      id: 'amplitude',
      text: '**Xm**, c’est l’**amplitude** : l’écart maximal à O, toujours positif, en mètres. Ici, Xm = 2 cm.',
      say: 'Ixe aime, c’est l’amplitude : l’écart maximal à o, toujours positif, en mètres. Ici, ixe aime égale deux centimètres.',
      state: { mode: 'graph', graph: 'main', showXm: true, card: 'Xm' },
      minMs: 9000,
    },
    {
      id: 'periode',
      text: 'La courbe se répète : la durée d’un motif est la **période propre T₀**, en secondes. Et la **fréquence propre**, N₀ = 1/T₀, en hertz.',
      say: 'La courbe se répète : la durée d’un motif est la période propre, té zéro, en secondes. Et la fréquence propre, ène zéro égale un sur té zéro, en hertz.',
      state: { mode: 'graph', graph: 'main', showT: true, card: 'T0' },
      minMs: 10000,
    },
    {
      id: 'pulsation',
      text: 'Et ω₀ ? Il vient de l’équation différentielle **ẍ + (k/m)·x = 0**. On la compare à ẍ + ω₀²·x = 0 : ω₀² = k/m, donc **ω₀ = √(k/m)**, en rad/s.',
      say: 'Et oméga zéro ? Il vient de l’équation différentielle : ixe seconde, plus ka sur aime fois ixe, égale zéro. On la compare à ixe seconde plus oméga zéro carré fois ixe, égale zéro : oméga zéro carré égale ka sur aime, donc oméga zéro égale racine de ka sur aime, en radians par seconde.',
      state: { mode: 'bench', card: 'w0' },
      minMs: 14000,
    },
    {
      id: 'q-omega',
      text: 'Complète la phrase.',
      state: { mode: 'bench' },
      quiz: {
        kind: 'fill',
        sentence: 'Pour un pendule élastique de raideur k et de masse m, la pulsation propre vaut ω₀ = √(k / ___).',
        bank: ['g', 'x', 'm', 'T₀'],
        answer: 2,
        explain: 'ω₀ = √(k/m) : elle ne dépend que du ressort (k) et de la masse (m).',
        details: [
          'L’équation différentielle est **ẍ + (k/m)·x = 0**.',
          'On la compare à ẍ + ω₀²·x = 0 : **ω₀² = k/m**, donc **ω₀ = √(k/m)**.',
          'Le piège : g n’intervient pas, le banc est **horizontal**.',
        ],
      },
    },
    {
      id: 'mesure',
      text: 'Donc **T₀ = 2π/ω₀ = 2π√(m/k)**. Ici k = 10 N/m et m = 100 g : T₀ ≈ **0,63 s**. Vérifions au chronomètre : on compte 10 oscillations…',
      say: 'Donc té zéro égale deux pi sur oméga zéro, égale deux pi racine de aime sur ka. Ici, ka égale dix newtons par mètre, et aime égale cent grammes : té zéro vaut environ zéro virgule soixante-trois seconde. Vérifions au chronomètre : on compte dix oscillations…',
      state: { mode: 'bench', chrono: true, card: 'T0f', card2: 'numT' },
      minMs: 14000,
    },
    {
      id: 'masse',
      text: 'Même ressort, masse **4 fois plus grande** : il oscille **2 fois plus lentement**. Pendant que le léger fait 2 allers-retours, le lourd n’en fait qu’un.',
      say: 'Même ressort, masse quatre fois plus grande : il oscille deux fois plus lentement. Pendant que le léger fait deux allers-retours, le lourd n’en fait qu’un.',
      state: { mode: 'compare', cmp: 'masse', card: 'masse' },
      minMs: 11000,
    },
    {
      id: 'raideur',
      text: 'Même masse, ressort **4 fois plus raide** : il oscille **2 fois plus vite**. Un ressort raide ramène le solide plus fort.',
      say: 'Même masse, ressort quatre fois plus raide : il oscille deux fois plus vite. Un ressort raide ramène le solide plus fort.',
      state: { mode: 'compare', cmp: 'raideur', card: 'raideur' },
      minMs: 10000,
    },
    {
      id: 'q-raideur',
      text: 'Un pendule élastique a une période propre T₀. On garde la même masse, mais on prend un ressort 4 fois plus raide. Que devient la période propre ?',
      state: { mode: 'compare', cmp: 'raideur' },
      quiz: {
        kind: 'mcq',
        options: ['Elle est 4 fois plus grande', 'Elle ne change pas', 'Elle est 2 fois plus grande', 'Elle est 2 fois plus petite'],
        answer: 3,
        explain: 'T₀ = 2π√(m/k) : k est 4 fois plus grand, donc √(m/k) est 2 fois plus petit. Le ressort raide oscille 2 fois plus vite.',
        details: [
          'T₀ = **2π√(m/k)** : k est sous la racine, **en bas**.',
          'k × 4 → √(m/k) ÷ √4 = **÷ 2**.',
          'Le piège : « 4 fois », on oublie la **racine**.',
        ],
      },
    },
    {
      id: 'amplitude-cmp',
      text: 'Et si on l’écarte **plus loin** ? Regarde : les deux passent en O **en même temps**. La période **ne dépend pas** de l’amplitude !',
      say: 'Et si on l’écarte plus loin ? Regarde : les deux passent en o en même temps. La période ne dépend pas de l’amplitude !',
      state: { mode: 'compare', cmp: 'amplitude', card: 'ampl' },
      minMs: 10000,
    },
    {
      id: 'q-amplitude',
      text: 'Vrai ou faux : si on écarte le solide deux fois plus loin avant de le lâcher, sa période propre double.',
      state: { mode: 'compare', cmp: 'amplitude' },
      quiz: {
        kind: 'true_false',
        answer: false,
        explain: 'Faux : T₀ = 2π√(m/k) ne dépend que de m et de k. Plus loin, il va plus vite, et il met le même temps.',
        details: [
          'T₀ = **2π√(m/k)** : ni Xm, ni φ dans la formule.',
          'Écarté plus loin, le ressort tire plus fort : il va **plus vite** sur un chemin **plus long**.',
          'Résultat : **la même période**. Seule l’amplitude Xm change.',
        ],
      },
    },
    {
      id: 'phase',
      text: '**φ**, c’est la **phase à l’origine des dates**, en radians : elle dit où en est le mouvement à t = 0. Avec φ = 0, il part de +Xm. Avec φ = π/4, il part plus bas : **x₀ = Xm·cos φ**.',
      say: 'Phi, c’est la phase à l’origine des dates, en radians : elle dit où en est le mouvement à té égale zéro. Avec phi égale zéro, il part de plus ixe aime. Avec phi égale pi sur quatre, il part plus bas : ixe zéro égale ixe aime cosinus phi.',
      state: { mode: 'graph', graph: 'main', phi: Math.PI / 4, ghost: true, showPhi: true, card: 'phi', card2: 'x0' },
      minMs: 14000,
    },
    {
      id: 'q-phi',
      text: 'Dans l’équation horaire x(t) = Xm·cos(ω₀t + φ) d’un oscillateur, que représente φ ?',
      state: { mode: 'graph', graph: 'main', phi: Math.PI / 4, ghost: true, showPhi: true },
      quiz: {
        kind: 'mcq',
        options: ['La phase du mouvement à l’origine des dates', 'L’amplitude', 'La période propre', 'La pulsation propre'],
        answer: 0,
        explain: 'φ est la phase à t = 0. Xm est l’amplitude, ω₀ la pulsation propre, et (ω₀t + φ) la phase à la date t.',
        details: [
          '**Xm** : l’amplitude. **ω₀** : la pulsation propre. **T₀** : la période propre.',
          '**φ** : la phase à l’**origine des dates**, t = 0 (en radians).',
          'À t = 0, x₀ = Xm·cos φ : φ dit **d’où part** le mouvement.',
        ],
      },
    },
    {
      id: 'exemple',
      text: 'Exemple : x = 2 × 10⁻²·cos(40πt − π/6), en unités SI. On **identifie** avec Xm·cos(ω₀t + φ) : **Xm = 2 cm**, **ω₀ = 40π rad/s**, **φ = −π/6 rad**.',
      say: 'Exemple : ixe égale deux fois dix puissance moins deux, fois cosinus de quarante pi té, moins pi sur six, en unités du système international. On identifie avec ixe aime cosinus de oméga zéro té plus phi : ixe aime égale deux centimètres, oméga zéro égale quarante pi radians par seconde, et phi égale moins pi sur six radian.',
      state: { mode: 'graph', graph: 'ex', showXm: true, card: 'ex-eq', card2: 'ex-res' },
      minMs: 15000,
    },
    {
      id: 'exemple-T',
      text: 'Puis **T₀ = 2π/ω₀ = 2π/40π = 0,05 s**, et **N₀ = 1/T₀ = 20 Hz** : vingt allers-retours par seconde !',
      say: 'Puis té zéro égale deux pi sur oméga zéro, deux pi sur quarante pi : zéro virgule zéro cinq seconde. Et ène zéro égale un sur té zéro : vingt hertz. Vingt allers-retours par seconde !',
      state: { mode: 'graph', graph: 'ex', showT: true, card: 'ex-T' },
      minMs: 12000,
    },
    {
      id: 'q-freq',
      text: 'Complète la phrase.',
      state: { mode: 'graph', graph: 'ex' },
      quiz: {
        kind: 'fill',
        sentence: 'Un oscillateur a pour équation horaire x = 3 × 10⁻²·cos(50πt + π/3), en unités SI. Sa fréquence propre vaut N₀ = ___ Hz.',
        bank: ['50', '25', '0,04', '3'],
        answer: 1,
        explain: 'ω₀ = 50π rad/s, donc T₀ = 2π/50π = 0,04 s et N₀ = 1/T₀ = 25 Hz.',
        details: [
          'On identifie : **ω₀ = 50π rad/s**.',
          '**T₀ = 2π/ω₀ = 0,04 s**, puis **N₀ = 1/T₀ = 25 Hz** (ou N₀ = ω₀/2π).',
          'Les pièges : 50 (on a oublié de diviser par 2π), 0,04 (c’est T₀, en secondes).',
        ],
      },
    },
    {
      id: 'ci',
      text: 'Xm et φ se trouvent avec les **conditions initiales**, la position et la vitesse à t = 0 : **x₀ = Xm·cos φ** et **v₀ = −ω₀·Xm·sin φ**.',
      say: 'Ixe aime et phi se trouvent avec les conditions initiales, la position et la vitesse à té égale zéro : ixe zéro égale ixe aime cosinus phi, et vé zéro égale moins oméga zéro, ixe aime, sinus phi.',
      state: { mode: 'bench', ci: true, card: 'ci' },
      minMs: 12000,
    },
    {
      id: 'ci-calcul',
      text: 'Avec k = 10 N/m et m = 0,1 kg, ω₀ = 10 rad/s. À t = 0, x₀ = 2 cm et v₀ = −0,2 m/s. Donc **Xm·cos φ = 2 cm**, et **Xm·sin φ = 0,2 / 10 = 2 cm**.',
      say: 'Avec ka égale dix newtons par mètre et aime égale zéro virgule un kilogramme, oméga zéro égale dix radians par seconde. À té égale zéro, ixe zéro égale deux centimètres, et vé zéro égale moins zéro virgule deux mètre par seconde. Donc ixe aime cosinus phi égale deux centimètres, et ixe aime sinus phi égale zéro virgule deux sur dix : deux centimètres.',
      state: { mode: 'graph', graph: 'ci', showPhi: true, card: 'ci-a', card2: 'ci-b' },
      minMs: 16000,
    },
    {
      id: 'ci-resultat',
      text: 'Les deux sont égaux : tan φ = 1, et cos φ > 0, donc **φ = π/4**. Puis Xm = 2 cm / cos(π/4) ≈ **2,83 cm**. Bilan : x(t) = 2,83 × 10⁻²·cos(10t + π/4).',
      say: 'Les deux sont égaux : tangente phi égale un, et cosinus phi est positif, donc phi égale pi sur quatre. Puis ixe aime égale deux centimètres divisé par cosinus de pi sur quatre : environ deux virgule quatre-vingt-trois centimètres. Bilan : ixe de té égale deux virgule quatre-vingt-trois fois dix puissance moins deux, fois cosinus de dix té plus pi sur quatre.',
      state: { mode: 'graph', graph: 'ci', showPhi: true, showXm: true, card: 'ci-phi', card2: 'ci-xm' },
      minMs: 16000,
    },
    {
      id: 'q-ci',
      text: 'Un pendule élastique (k = 10 N/m ; m = 0,1 kg) passe, à t = 0, en x₀ = 2 cm avec la vitesse v₀ = −0,2 m/s. Quelle est son équation horaire, en unités SI ?',
      state: { mode: 'bench', ci: true },
      quiz: {
        kind: 'mcq',
        options: ['x(t) = 2 × 10⁻²·cos(t)', 'x(t) = 2,83 × 10⁻²·sin(10t)', 'x(t) = 2,83 × 10⁻²·cos(10t + π/4)', 'x(t) = 2,83·cos(100t)'],
        answer: 2,
        explain: 'ω₀ = √(10/0,1) = 10 rad/s. Xm·cos φ = 2 cm et Xm·sin φ = 0,2/10 = 2 cm : φ = π/4 et Xm = 2√2 ≈ 2,83 cm.',
        details: [
          '**ω₀ = √(k/m) = √(10/0,1) = 10 rad/s**.',
          'x₀ = Xm·cos φ = 2 cm et v₀ = −ω₀·Xm·sin φ donne Xm·sin φ = **2 cm** : tan φ = 1, cos φ > 0, **φ = π/4**.',
          'Xm = 2 / cos(π/4) ≈ **2,83 cm** = 2,83 × 10⁻² m. Les pièges : sin(10t) donne x = 0 à t = 0 ; 100 rad/s, c’est k/m sans la racine.',
        ],
      },
    },
    {
      id: 'a-toi',
      text: 'À toi ! Change la raideur k, la masse m et l’écart de départ Xm. Regarde la bande : les vagues se serrent ou s’étalent.',
      say: 'À toi ! Change la raideur ka, la masse aime et l’écart de départ ixe aime. Regarde la bande : les vagues se serrent ou s’étalent.',
      state: { mode: 'lab' },
      interactive: true,
    },
    {
      id: 'retenir',
      text: 'Retenons : x(t) = Xm·cos(ω₀t + φ). ω₀ = √(k/m) et T₀ = 2π√(m/k) ne dépendent que de k et m, pas de l’amplitude. Xm et φ viennent des conditions initiales.',
      say: 'Retenons : ixe de té égale ixe aime cosinus de oméga zéro té plus phi. Oméga zéro égale racine de ka sur aime, et té zéro égale deux pi racine de aime sur ka : ils ne dépendent que de ka et de aime, pas de l’amplitude. Ixe aime et phi viennent des conditions initiales.',
      state: { mode: 'bench', overlay: 'recap' },
      minMs: 16000,
    },
    {
      id: 'q-relier',
      text: 'Pour finir, relie chaque élément à ce qui lui correspond.',
      state: { mode: 'bench', overlay: 'recap' },
      quiz: {
        kind: 'match',
        pairs: [
          ['Pulsation propre ω₀', '√(k/m)'],
          ['Période propre T₀', '2π√(m/k)'],
          ['Xm', 'amplitude (élongation maximale)'],
          ['φ', 'phase à l’origine des dates'],
        ],
        explain: 'ω₀ = √(k/m) et T₀ = 2π/ω₀ = 2π√(m/k) ne dépendent que de k et m. Xm est l’élongation maximale ; φ, la phase à t = 0, vient des conditions initiales.',
        details: [
          '**ω₀ → √(k/m)** : en rad/s.',
          '**T₀ → 2π√(m/k)** : en secondes.',
          '**Xm → amplitude** : l’écart maximal, toujours positif.',
          '**φ → phase à t = 0** : donnée par x₀ et v₀.',
        ],
      },
    },
  ],
};
