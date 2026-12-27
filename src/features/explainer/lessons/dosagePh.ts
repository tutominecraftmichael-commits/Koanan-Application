/**
 * Scénario : le dosage pH-métrique (Tle C/D, leçon 11 « Dosage acido-basique », mini-leçon 5). Explication
 * « ciblée » n° 11 (fondateur, 2026-12-26).
 * Fil : le montage (burette de soude, bécher d'acide, pH-mètre) → on verse, la courbe pH = f(V) se trace → le saut
 * de pH → la méthode des tangentes parallèles → lire E (VBE ≈ 21,5 mL, pHE ≈ 8,1) → CA·VA = CB·VBE → piège : pHE
 * n'est pas toujours 7 (acide fort : 7) → l'acide iodhydrique, pH = −log CA ≈ 1,7 = le pH du départ → le BBT →
 * l'élève fait le dosage → goutte à goutte près du saut → à retenir → relier.
 * Voix : « pé-ache », « cé A », « vé A », « cé B », « vé B E » ; le point E est dit « le point d'équivalence » ;
 * nombres en toutes lettres.
 */
import type { ExplainerDef } from '../types';
import { DosageStage, type DosageState } from '../stages/DosageStage';

export const dosagePhExplainer: ExplainerDef<DosageState> = {
  id: 'terminale_c_chimie_l11_p05_dosage_ph',
  title: 'Le saut de pH et le point E',
  question: 'Comment trouver l’équivalence sur une courbe de pH ?',
  Stage: DosageStage,
  scenes: [
    {
      id: 'intro',
      text: 'Pour doser un acide, on lui ajoute de la **soude** avec une **burette**, et on suit le **pH** du mélange avec un **pH-mètre**. Ici : **50,0 mL** d’acide méthanoïque, et de la soude à **0,10 mol/L**.',
      say: 'Pour doser un acide, on lui ajoute de la soude avec une burette, et on suit le pé-ache du mélange avec un pé-ache-mètre. Ici : cinquante millilitres d’acide méthanoïque, et de la soude à zéro virgule dix mole par litre.',
      state: { mode: 'bench', labels: true, before: true, card: 'suivi' },
      minMs: 14000,
    },
    {
      id: 'courbe',
      text: 'On verse la soude **petit à petit** et on note le pH à chaque fois. Chaque mesure donne un point : la courbe **pH = f(V)** se dessine, où **V** est le volume de soude versé.',
      say: 'On verse la soude petit à petit et on note le pé-ache à chaque fois. Chaque mesure donne un point : la courbe pé-ache en fonction de vé se dessine, où vé est le volume de soude versé.',
      state: { mode: 'bench', pour: true, card: 'courbe' },
      minMs: 16000,
    },
    {
      id: 'q-courbe',
      text: 'Dans un dosage pH-métrique, on trace :',
      say: 'Dans un dosage pé-ache-métrique, on trace :',
      state: { mode: 'bench', pour: true },
      quiz: {
        kind: 'mcq',
        options: ['V = f(pH)', 'La couleur du mélange en fonction du temps', 'pH = f(V), V étant le volume de réactif versé', 'pH = f(t), t étant la durée du dosage'],
        answer: 2,
        explain: 'On trace le pH du mélange en fonction du volume V de réactif versé : pH = f(V), la courbe pH-métrique.',
        details: [
          'On mesure le **pH** au pH-mètre…',
          '… pour chaque **volume V** de réactif versé.',
          'On trace **pH = f(V)** : c’est la courbe pH-métrique.',
        ],
      },
    },
    {
      id: 'saut',
      text: 'D’abord, le pH monte **lentement**. Puis, entre **21 et 22 mL**, il **saute** d’environ 5 à près de 11 : c’est le **saut de pH**. Il signale l’**équivalence** : tout l’acide a réagi.',
      say: 'D’abord, le pé-ache monte lentement. Puis, entre vingt et un et vingt-deux millilitres, il saute d’environ cinq à près de onze : c’est le saut de pé-ache. Il signale l’équivalence : tout l’acide a réagi.',
      state: { mode: 'bench', pour: true, jump: true, card: 'saut' },
      minMs: 17000,
    },
    {
      id: 'tangentes',
      text: 'Pour trouver le point d’équivalence **E**, on trace **deux tangentes parallèles** à la courbe, de part et d’autre du saut. Puis la parallèle **à égale distance** des deux : elle coupe la courbe en **E**.',
      say: 'Pour trouver le point d’équivalence, on trace deux tangentes parallèles à la courbe, de part et d’autre du saut. Puis la parallèle à égale distance des deux : elle coupe la courbe au point d’équivalence.',
      state: { mode: 'bench', tangents: true, card: 'tangentes' },
      minMs: 16000,
    },
    {
      id: 'q-tangentes',
      text: 'Complète la phrase.',
      state: { mode: 'bench', tangents: true },
      quiz: {
        kind: 'fill',
        sentence: 'Sur la courbe pH = f(V), on trouve le point d’équivalence E par la méthode des tangentes ___.',
        bank: ['perpendiculaires', 'parallèles', 'horizontales', 'verticales'],
        answer: 1,
        explain: 'On trace deux tangentes parallèles de part et d’autre du saut, puis la parallèle à égale distance : elle coupe la courbe en E.',
        details: [
          'Deux tangentes **parallèles**, de part et d’autre du **saut**.',
          'Puis la parallèle **à égale distance** des deux.',
          'Elle coupe la courbe au point d’équivalence **E**.',
        ],
      },
    },
    {
      id: 'lire',
      text: 'On lit les coordonnées de E : le **volume équivalent** VBE ≈ **21,5 mL**, et le **pH à l’équivalence** pHE ≈ **8,1**.',
      say: 'On lit les coordonnées du point d’équivalence : le volume équivalent, environ vingt et un virgule cinq millilitres, et le pé-ache à l’équivalence, environ huit virgule un.',
      state: { mode: 'bench', tangents: true, read: true, card: 'lire' },
      minMs: 14000,
    },
    {
      id: 'calcul',
      text: 'À l’équivalence, acide et soude ont réagi en **mêmes quantités** : **CA·VA = CB·VBE**. Donc CA = 0,10 × 21,5 / 50,0 = **4,3 × 10⁻² mol/L**.',
      say: 'À l’équivalence, acide et soude ont réagi en mêmes quantités : cé A fois vé A égale cé B fois vé B E. Donc cé A égale zéro virgule dix fois vingt et un virgule cinq, divisé par cinquante : quatre virgule trois fois dix puissance moins deux mole par litre.',
      state: { mode: 'bench', tangents: true, read: true, calc: true, card: 'relation' },
      minMs: 19000,
    },
    {
      id: 'q-calcul',
      text: 'On dose VA = 20,0 mL d’un acide par la soude à CB = 0,10 mol/L ; la méthode des tangentes donne VBE = 12,0 mL. La concentration de l’acide vaut :',
      say: 'On dose vingt millilitres d’un acide par la soude à zéro virgule dix mole par litre ; la méthode des tangentes donne un volume équivalent de douze millilitres. La concentration de l’acide vaut :',
      state: { mode: 'bench', tangents: true, read: true, calc: true },
      quiz: {
        kind: 'mcq',
        options: ['0,06 mol/L', '0,17 mol/L', '0,024 mol/L', '0,6 mol/L'],
        answer: 0,
        explain: 'CA = CB·VBE / VA = 0,10 × 12,0 / 20,0 = 0,06 mol/L.',
        details: [
          'À l’équivalence : **CA·VA = CB·VBE**.',
          'Donc **CA = CB·VBE / VA**.',
          'CA = 0,10 × 12,0 / 20,0 = **0,06 mol/L**.',
        ],
      },
    },
    {
      id: 'piege',
      text: 'Piège : le pH à l’équivalence **n’est pas toujours 7**. Avec cet acide **faible**, pHE ≈ 8,1. Avec un acide **fort**, comme l’acide iodhydrique, la courbe part plus bas et pHE = **7**.',
      say: 'Piège : le pé-ache à l’équivalence n’est pas toujours sept. Avec cet acide faible, il vaut environ huit virgule un. Avec un acide fort, comme l’acide iodhydrique, la courbe part plus bas et il vaut sept.',
      state: { mode: 'bench', compare: true, pour: true, card: 'pas7' },
      minMs: 17000,
    },
    {
      id: 'q-fort',
      text: 'Vrai ou faux : pour le dosage d’un acide fort par une base forte, à 25 °C, le pH à l’équivalence vaut 7.',
      say: 'Vrai ou faux : pour le dosage d’un acide fort par une base forte, à vingt-cinq degrés, le pé-ache à l’équivalence vaut sept.',
      state: { mode: 'bench', compare: true },
      quiz: {
        kind: 'true_false',
        answer: true,
        explain: 'Vrai : à l’équivalence d’un dosage acide fort / base forte, il ne reste que de l’eau et des ions spectateurs : le mélange est neutre, pHE = 7 à 25 °C.',
        details: [
          'Acide **fort** et base **forte** : **pHE = 7**.',
          'Acide **faible** et base forte : **pHE > 7**.',
          'On **lit** donc pHE sur la courbe, sans le supposer.',
        ],
      },
    },
    {
      id: 'depart',
      text: 'Même méthode pour **10 mL d’acide iodhydrique**, un acide **fort**, dosé par la soude à 10⁻² mol/L : VBE = 22 mL, d’où CA = **2,2 × 10⁻² mol/L**. Un acide fort est **totalement ionisé** : **pH = −log CA ≈ 1,7**. C’est bien le pH du départ !',
      say: 'Même méthode pour dix millilitres d’acide iodhydrique, un acide fort, dosé par la soude à dix puissance moins deux mole par litre : le volume équivalent vaut vingt-deux millilitres, d’où cé A égale deux virgule deux fois dix puissance moins deux mole par litre. Un acide fort est totalement ionisé : pé-ache égale moins logarithme de cé A, environ un virgule sept. C’est bien le pé-ache du départ !',
      state: { mode: 'bench', acid: 'fort', tangents: true, read: true, calc: true, start: true, card: 'fort' },
      minMs: 22000,
    },
    {
      id: 'q-ph',
      text: 'Complète la phrase.',
      state: { mode: 'bench', acid: 'fort', tangents: true, read: true, calc: true, start: true },
      quiz: {
        kind: 'fill',
        sentence: 'Une solution d’acide fort de concentration CA = 10⁻² mol/L a un pH égal à ___.',
        bank: ['−2', '2', '12', '0,01'],
        answer: 1,
        explain: 'Acide fort : pH = −log CA = −log 10⁻² = 2.',
        details: [
          'Un acide **fort** est totalement ionisé : **[H₃O⁺] = CA**.',
          'Donc **pH = −log CA**.',
          '−log 10⁻² = **2**.',
        ],
      },
    },
    {
      id: 'bbt',
      text: 'Pour voir E **à l’œil**, on ajoute un **indicateur coloré** dont la **zone de virage** contient pHE. Acide fort et base forte : pHE = 7, dans la zone du **BBT** (6 à 7,6). Regarde : **jaune** avant le saut, **bleu** après.',
      say: 'Pour voir le point d’équivalence à l’œil, on ajoute un indicateur coloré dont la zone de virage contient le pé-ache à l’équivalence. Acide fort et base forte : il vaut sept, dans la zone du bleu de bromothymol, de six à sept virgule six. Regarde : jaune avant le saut, bleu après.',
      state: { mode: 'bench', acid: 'fort', pour: true, bbt: true, card: 'bbt' },
      minMs: 18000,
    },
    {
      id: 'q-bbt',
      text: 'On dose de l’acide chlorhydrique (acide fort) par la soude (base forte) ; le pH à l’équivalence vaut 7. L’indicateur coloré approprié est :',
      say: 'On dose de l’acide chlorhydrique, un acide fort, par la soude, une base forte ; le pé-ache à l’équivalence vaut sept. L’indicateur coloré approprié est :',
      state: { mode: 'bench', acid: 'fort', bbt: true },
      quiz: {
        kind: 'mcq',
        options: ['L’hélianthine (zone 3,1 – 4,4)', 'La phénolphtaléine (zone 8,2 – 10)', 'Aucun : il faut un pH-mètre', 'Le BBT (zone 6 – 7,6)'],
        answer: 3,
        explain: 'La zone de virage du BBT (6 – 7,6) contient pHE = 7 : il change de couleur exactement au saut de pH.',
        details: [
          'Critère : la zone de virage doit **contenir pHE**.',
          'Acide fort et base forte : **pHE = 7**.',
          '6 < 7 < 7,6 : c’est le **BBT**.',
        ],
      },
    },
    {
      id: 'a-toi',
      text: 'À toi ! Verse la soude, par 2 mL ou goutte à goutte, jusqu’après le saut. Puis trace les tangentes pour trouver E. Essaie les deux acides.',
      say: 'À toi ! Verse la soude, par deux millilitres ou goutte à goutte, jusqu’après le saut. Puis trace les tangentes pour trouver le point d’équivalence. Essaie les deux acides.',
      state: { mode: 'lab' },
      interactive: true,
    },
    {
      id: 'q-goutte',
      text: 'Pendant un dosage pH-métrique, près du saut de pH, on verse le réactif :',
      say: 'Pendant un dosage pé-ache-métrique, près du saut de pé-ache, on verse le réactif :',
      state: { mode: 'bench', pour: true, jump: true },
      quiz: {
        kind: 'mcq',
        options: ['Plus vite, pour finir plus tôt', 'Goutte à goutte, car le pH change très vite', 'Plus du tout : on s’arrête avant le saut', 'Par 5 mL, pour bien voir la différence'],
        answer: 1,
        explain: 'Près du saut, une goutte suffit à changer beaucoup le pH : on resserre les mesures pour bien dessiner le saut et placer E avec précision.',
        details: [
          'Près de l’équivalence, le pH **varie très vite**.',
          'On verse **goutte à goutte** : plus de points.',
          'Le saut est bien dessiné : **E** est précis.',
        ],
      },
    },
    {
      id: 'retenir',
      text: 'Retenons : on trace pH = f(V), on trouve E par les tangentes parallèles, puis CA·VA = CB·VBE donne la concentration. Pour un acide fort, pH = −log CA et pHE = 7 : on choisit le BBT.',
      say: 'Retenons : on trace pé-ache en fonction de vé, on trouve le point d’équivalence par les tangentes parallèles, puis cé A fois vé A égale cé B fois vé B E donne la concentration. Pour un acide fort, pé-ache égale moins logarithme de cé A, et le pé-ache à l’équivalence vaut sept : on choisit le bleu de bromothymol.',
      state: { mode: 'bench', tangents: true, read: true, overlay: 'recap' },
      minMs: 18000,
    },
    {
      id: 'q-relier',
      text: 'Pour finir, relie chaque élément à ce qui lui correspond.',
      state: { mode: 'bench', tangents: true, read: true, overlay: 'recap' },
      quiz: {
        kind: 'match',
        pairs: [
          ['Courbe tracée', 'pH = f(V)'],
          ['Tangentes parallèles', 'trouver le point E'],
          ['pH d’un acide fort', '−log CA'],
          ['Acide fort et base forte', 'pHE = 7 : le BBT'],
        ],
        explain: 'On trace pH = f(V), puis la méthode des tangentes parallèles donne le point d’équivalence E (VBE, pHE), d’où la concentration par CA·VA = CB·VBE. Pour un acide fort, pH = −log CA ; dosé par une base forte, pHE = 7 : on choisit le BBT.',
        details: [
          '**pH = f(V)** : la courbe pH-métrique.',
          '**Tangentes parallèles** : on trouve **E**.',
          'Acide fort : **pH = −log CA**.',
          'Fort / fort : **pHE = 7**, indicateur **BBT**.',
        ],
      },
    },
  ],
};
