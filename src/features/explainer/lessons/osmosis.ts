/**
 * Scénario : la loi de l'osmose, l'osmomètre de Dutrochet et la pression osmotique (2nde C, SVT, leçon 11,
 * mini-leçon 2). Explication « ciblée » n° 19 (fondateur, 2026-12-26).
 * Fil : l'osmomètre du cours → le niveau monte (Δh) → tout près de la membrane (l'eau passe, le sucre non) → le sens
 * (hypotonique → hypertonique) → isotonie → la pression osmotique (le piston) → Pos = n · R · C · T → n (glucose 1,
 * NaCl 2, CaCl₂ 3) → l'exemple du cours à 28 °C (sel 0,1 mol/L, glucose 36 g/L : 4,94 atm chacun) → piège : ce qui
 * compte, c'est n × C → l'élève règle deux solutions → à retenir → relier.
 * Voix : « la pression osmotique » au lieu de « Pos », formules et nombres en mots.
 */
import type { ExplainerDef } from '../types';
import { OsmosisStage, type OsmosisState } from '../stages/OsmosisStage';

export const osmosisExplainer: ExplainerDef<OsmosisState> = {
  id: 'seconde_c_svt_ch11_p2_osmose',
  title: 'L’eau va vers le plus concentré',
  question: 'Pourquoi le niveau monte-t-il dans l’osmomètre ?',
  Stage: OsmosisStage,
  scenes: [
    {
      id: 'intro',
      text: 'L’expérience de **Dutrochet** : un entonnoir fermé par une **membrane semi-perméable** et prolongé par un **tube fin gradué**. Il contient une **solution concentrée de sucre** et plonge dans de l’**eau distillée**.',
      say: 'L’expérience de Dutrochet : un entonnoir fermé par une membrane semi-perméable, et prolongé par un tube fin gradué. Il contient une solution concentrée de sucre, et plonge dans de l’eau distillée.',
      state: { mode: 'bench', marks: true, card: 'dutrochet' },
      minMs: 14000,
    },
    {
      id: 'monte',
      text: 'Quelques heures plus tard : le niveau **monte** dans le tube, de h₀ à h₁. Dans le cristallisoir, le niveau d’eau **baisse** un peu. L’eau est **entrée** dans l’entonnoir, à travers la membrane.',
      say: 'Quelques heures plus tard : le niveau monte dans le tube, de ache zéro à ache un. Dans le cristallisoir, le niveau d’eau baisse un peu. L’eau est entrée dans l’entonnoir, à travers la membrane.',
      state: { mode: 'bench', run: true, card: 'monte' },
      minMs: 15000,
    },
    {
      id: 'q-dutrochet',
      text: 'Dans l’osmomètre de Dutrochet, pourquoi le niveau du liquide monte-t-il dans le tube fin ?',
      state: { mode: 'bench', run: true },
      quiz: {
        kind: 'mcq',
        options: [
          'Parce que le sucre sort de l’entonnoir vers le cristallisoir',
          'Parce que la membrane se dissout',
          'Parce que l’eau du cristallisoir entre dans l’entonnoir, vers la solution concentrée',
          'Parce que la température de la pièce augmente beaucoup',
        ],
        answer: 2,
        explain: 'L’eau distillée traverse la membrane semi-perméable pour aller vers la solution concentrée de l’entonnoir : le volume intérieur augmente et le liquide monte dans le tube.',
        details: ['L’eau **entre** dans l’entonnoir.', 'Elle va vers la solution **concentrée**.', 'Le sucre, lui, **reste** dans l’entonnoir.'],
      },
    },
    {
      id: 'membrane',
      text: 'Tout près de la membrane : l’eau la traverse dans les deux sens, mais **beaucoup plus** vers la solution de sucre. Le sucre, lui, **ne passe pas** : la membrane est **semi-perméable**.',
      state: { mode: 'zoom', card: 'membrane' },
      minMs: 14000,
    },
    {
      id: 'q-membrane',
      text: 'Une membrane semi-perméable (hémiperméable) parfaite :',
      state: { mode: 'zoom' },
      quiz: {
        kind: 'mcq',
        options: [
          'Laisse passer l’eau et tous les solutés',
          'Laisse passer l’eau et retient les solutés dissous',
          'Ne laisse rien passer, ni l’eau ni les solutés',
          'Laisse passer seulement les grosses protéines',
        ],
        answer: 1,
        explain: 'Semi-perméable veut dire « perméable à moitié » : elle laisse passer le solvant (l’eau) et retient les molécules et les ions dissous.',
        details: ['L’**eau** passe.', 'Les **solutés** (sucre, sel) sont retenus.', 'C’est pour ça que seule l’eau se déplace.'],
      },
    },
    {
      id: 'sens',
      text: 'C’est l’**osmose** : l’eau va **toujours** du milieu le **moins concentré** (hypotonique) vers le milieu le **plus concentré** (hypertonique). Le niveau monte du côté concentré.',
      state: { mode: 'utube', a: { s: 'eau', c: 0 }, b: { s: 'glucose', c: 0.2 }, card: 'sens' },
      minMs: 15000,
    },
    {
      id: 'q-sens',
      text: 'Complète la phrase.',
      state: { mode: 'utube', a: { s: 'eau', c: 0 }, b: { s: 'glucose', c: 0.2 } },
      quiz: {
        kind: 'fill',
        sentence: 'Lors de l’osmose, l’eau se déplace spontanément du milieu ___ vers le milieu hypertonique.',
        bank: ['hypertonique', 'isotonique', 'hypotonique'],
        answer: 2,
        explain: 'L’eau quitte le milieu le moins concentré (hypotonique) pour aller vers le plus concentré (hypertonique).',
        details: ['Hypo**tonique** : le **moins** concentré.', 'Hyper**tonique** : le **plus** concentré.', 'L’eau va de l’**hypo** vers l’**hyper**.'],
      },
    },
    {
      id: 'iso',
      text: 'Si les deux solutions ont la **même** concentration, elles sont **isotoniques** : l’eau passe **autant** dans un sens que dans l’autre. Les niveaux ne bougent pas.',
      state: { mode: 'utube', a: { s: 'glucose', c: 0.2 }, b: { s: 'glucose', c: 0.2 }, card: 'iso' },
      minMs: 12000,
    },
    {
      id: 'pression',
      text: 'Pour **empêcher** l’eau d’entrer dans la solution concentrée, il faudrait **appuyer** dessus. Cette pression, c’est la **pression osmotique**.',
      state: { mode: 'utube', a: { s: 'eau', c: 0 }, b: { s: 'glucose', c: 0.2 }, piston: true, card: 'pression' },
      minMs: 13000,
    },
    {
      id: 'formule',
      text: 'Elle se calcule par la loi de **Van ’t Hoff** : **Pos = n · R · C · T**. R vaut 0,082 ; C est en mol/L ; T en **kelvins** : T = θ + 273. La pression est alors en **atmosphères**.',
      say: 'Elle se calcule par la loi de Van t’Hoff : la pression osmotique égale ène fois ère fois cé fois té. Ère vaut zéro virgule zéro quatre-vingt-deux ; cé est en moles par litre ; té, en kelvins : la température en degrés, plus deux cent soixante-treize. La pression est alors en atmosphères.',
      state: { mode: 'formula', card: 'formule' },
      minMs: 17000,
    },
    {
      id: 'particules',
      text: '**n**, c’est le nombre de **particules** que donne une molécule dissoute. Le glucose reste entier : n = 1. Le sel NaCl donne Na⁺ et Cl⁻ : n = 2. CaCl₂ donne 3 ions : n = 3.',
      say: 'n, c’est le nombre de particules que donne une molécule dissoute. Le glucose reste entier : n égale un. Le sel, le chlorure de sodium, donne un ion sodium et un ion chlorure : n égale deux. Le chlorure de calcium donne trois ions : n égale trois.',
      state: { mode: 'ions', card: 'n' },
      minMs: 16000,
    },
    {
      id: 'q-n',
      text: 'Vrai ou faux : pour le chlorure de sodium (NaCl) en solution, le coefficient n vaut 1.',
      say: 'Vrai ou faux : pour le chlorure de sodium en solution, le coefficient n vaut un.',
      state: { mode: 'ions' },
      quiz: {
        kind: 'true_false',
        answer: false,
        explain: 'Faux : n = 2, car chaque NaCl se dissocie en un ion Na⁺ et un ion Cl⁻, deux particules.',
        details: ['NaCl → **Na⁺ + Cl⁻**.', 'Deux particules : **n = 2**.', 'Le glucose, lui, reste entier : **n = 1**.'],
      },
    },
    {
      id: 'calc1',
      text: 'L’exemple du cours, à 28 °C : T = 28 + 273 = **301 K**. Le sel à 0,1 mol/L : n = 2, donc Pos₁ = 2 × 0,082 × 0,1 × 301 ≈ **4,94 atm**.',
      say: 'L’exemple du cours, à vingt-huit degrés : té égale vingt-huit plus deux cent soixante-treize, soit trois cent un kelvins. Le sel à zéro virgule un mole par litre : ène égale deux, donc sa pression osmotique vaut environ quatre virgule quatre-vingt-quatorze atmosphères.',
      state: { mode: 'calc', step: 1, card: 'calc' },
      minMs: 17000,
    },
    {
      id: 'q-T',
      text: 'Complète la phrase.',
      state: { mode: 'calc', step: 1 },
      quiz: {
        kind: 'fill',
        sentence: 'La température absolue s’obtient par T = θ(°C) + ___.',
        bank: ['100', '373', '273'],
        answer: 2,
        explain: 'On passe des degrés Celsius aux kelvins en ajoutant 273 : à 28 °C, T = 301 K.',
        details: ['T en **kelvins**.', 'T = θ + **273**.', 'Exemple : 28 °C → **301 K**.'],
      },
    },
    {
      id: 'calc2',
      text: 'Le glucose à 36 g/L : n = 1 et C₂ = 36 / 180 = **0,2 mol/L**. Pos₂ = 1 × 0,082 × 0,2 × 301 ≈ **4,94 atm** : la **même** pression que le sel !',
      say: 'Le glucose à trente-six grammes par litre : ène égale un, et sa concentration vaut trente-six divisé par cent quatre-vingts, soit zéro virgule deux mole par litre. Sa pression osmotique vaut environ quatre virgule quatre-vingt-quatorze atmosphères : la même pression que le sel !',
      state: { mode: 'calc', step: 2, card: 'calc2' },
      minMs: 18000,
    },
    {
      id: 'piege',
      text: 'Piège : le sel à 0,1 mol/L n’est **pas moins concentré** que le glucose à 0,2 mol/L ! Le sel donne **2 particules** : n × C est le même. Les deux solutions sont **isotoniques** : l’eau ne bouge pas.',
      say: 'Piège : le sel à zéro virgule un mole par litre n’est pas moins concentré que le glucose à zéro virgule deux ! Le sel donne deux particules : ène fois cé est le même. Les deux solutions sont isotoniques : l’eau ne bouge pas.',
      state: { mode: 'utube', a: { s: 'sel', c: 0.1 }, b: { s: 'glucose', c: 0.2 }, card: 'piege' },
      minMs: 16000,
    },
    {
      id: 'q-calc',
      text: 'Pression osmotique d’une solution de glucose à 0,5 mol/L à 34 °C (T = 307 K, R = 0,082 L·atm·mol⁻¹·K⁻¹) ?',
      say: 'Quelle est la pression osmotique d’une solution de glucose à zéro virgule cinq mole par litre, à trente-quatre degrés, soit trois cent sept kelvins, avec R égale zéro virgule zéro quatre-vingt-deux ?',
      state: { mode: 'formula' },
      quiz: {
        kind: 'mcq',
        options: ['6,29 atm', '25,18 atm', '1,26 atm', '12,59 atm'],
        answer: 3,
        explain: 'Glucose : n = 1. Pos = 1 × 0,082 × 0,5 × 307 ≈ 12,59 atm.',
        details: ['Glucose : **n = 1**.', 'Pos = 1 × 0,082 × 0,5 × 307.', 'Pos ≈ **12,59 atm**.'],
      },
    },
    {
      id: 'q-flux',
      text: 'Deux solutions A et B, séparées par une membrane semi-perméable, ont pour pressions osmotiques Pos(A) = 15 atm et Pos(B) = 8 atm. L’eau passe :',
      say: 'Deux solutions A et B, séparées par une membrane semi-perméable, ont pour pressions osmotiques quinze atmosphères pour A, et huit atmosphères pour B. L’eau passe :',
      state: { mode: 'utube', a: { s: 'glucose', c: 0.3 }, b: { s: 'glucose', c: 0.1 } },
      quiz: {
        kind: 'mcq',
        options: ['De B vers A', 'De A vers B', 'Nulle part, car les deux pressions ne sont pas nulles', 'Dans les deux sens, autant'],
        answer: 0,
        explain: 'L’eau va vers la plus forte pression osmotique (le milieu hypertonique) : ici A (15 atm). Elle passe donc de B vers A.',
        details: ['A : **15 atm**, hypertonique.', 'B : **8 atm**, hypotonique.', 'L’eau va de **B vers A**.'],
      },
    },
    {
      id: 'a-toi',
      text: 'À toi ! Règle les deux solutions : fais aller l’eau vers A, puis vers B. Ensuite, mets du sel dans A et trouve les réglages où rien ne bouge.',
      state: { mode: 'lab' },
      interactive: true,
    },
    {
      id: 'q-lab',
      text: 'Solution A : sel (NaCl) à 0,15 mol/L. Solution B : glucose à 0,2 mol/L. Elles sont séparées par une membrane semi-perméable. L’eau va :',
      say: 'Solution A : du sel à zéro virgule quinze mole par litre. Solution B : du glucose à zéro virgule deux mole par litre. Elles sont séparées par une membrane semi-perméable. L’eau va :',
      state: { mode: 'utube', a: { s: 'sel', c: 0.15 }, b: { s: 'glucose', c: 0.2 } },
      quiz: {
        kind: 'mcq',
        options: ['De A vers B', 'De B vers A', 'Nulle part : isotoniques', 'Seulement dans le sel'],
        answer: 1,
        explain: 'Sel : n × C = 2 × 0,15 = 0,3. Glucose : 1 × 0,2 = 0,2. A est plus concentré en particules (hypertonique) : l’eau va de B vers A.',
        details: ['A : 2 × 0,15 = **0,3**.', 'B : 1 × 0,2 = **0,2**.', 'A est hypertonique : l’eau va de **B vers A**.'],
      },
    },
    {
      id: 'retenir',
      text: 'Retenons : l’osmose, c’est le passage de l’eau à travers une membrane semi-perméable, du milieu le moins concentré vers le plus concentré. La pression osmotique se calcule par n fois R fois C fois T.',
      say: 'Retenons : l’osmose, c’est le passage de l’eau à travers une membrane semi-perméable, du milieu le moins concentré vers le plus concentré. La pression osmotique se calcule par ène fois ère fois cé fois té.',
      state: { mode: 'formula', overlay: 'recap' },
      minMs: 17000,
    },
    {
      id: 'q-relier',
      text: 'Pour finir, relie chaque mot à ce qui lui correspond.',
      state: { mode: 'formula', overlay: 'recap' },
      quiz: {
        kind: 'match',
        pairs: [
          ['Osmose', 'L’eau va vers le plus concentré'],
          ['Membrane semi-perméable', 'Laisse passer l’eau, pas le soluté'],
          ['Isotoniques', 'Même pression osmotique'],
          ['n pour le sel NaCl', '2 particules'],
        ],
        explain: 'L’osmose est le passage de l’eau à travers une membrane semi-perméable (l’eau passe, les solutés non), du milieu hypotonique vers le milieu hypertonique. Deux solutions de même pression osmotique sont isotoniques. Pos = n · R · C · T, avec n = 2 pour NaCl.',
        details: [
          'Osmose : l’eau va vers le **plus concentré**.',
          'Membrane : l’**eau** passe, pas le **soluté**.',
          'Isotoniques : **même** pression.',
          'NaCl → Na⁺ + Cl⁻ : **n = 2**.',
        ],
      },
    },
  ],
};
