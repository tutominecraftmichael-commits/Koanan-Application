import type { CurriculumChapter } from '../../../../lib/curriculum/types';
import { makePoint, qcm, relier, relierStep, trou, vraiFaux } from '../entd_l2/_helpers';
import { chaines, courbe, processus, relation } from './_figures';

const r = String.raw;
const C3 = 'lmd_srit_l2_analyse_3_ch3';
const C4 = 'lmd_srit_l2_analyse_3_ch4';
const SOURCE = 'SRIT L2 — Analyse 3 (suites de fonctions et séries)';

const FIG = {
  // ---- Chapitre 3 ----
  puissances: courbe(
    'Les fonctions x ↦ xⁿ sur [0, 1]',
    'Pour x < 1 fixé, xⁿ tend vers 0 ; en x = 1 elle vaut toujours 1 : la limite simple n’est pas continue.',
    {
      xMin: 0, xMax: 1, yMin: 0, yMax: 1.1, xStep: 0.25, yStep: 0.25, xLabel: 'x', yLabel: 'y',
      curves: [
        { label: 'n = 1', color: 'slate', pieces: [{ expr: 'x', from: 0, to: 1 }] },
        { label: 'n = 2', color: 'violet', pieces: [{ expr: 'x^2', from: 0, to: 1 }] },
        { label: 'n = 5', color: 'orange', pieces: [{ expr: 'x^5', from: 0, to: 1 }] },
        { label: 'n = 20', color: 'blue', pieces: [{ expr: 'x^20', from: 0, to: 1 }] },
      ],
      points: [{ x: 1, y: 1, label: 'f(1) = 1', color: 'green' }],
    },
  ),
  bosse: courbe(
    'Une bosse qui glisse vers 0',
    'fn(x) = n x e^(−nx) : en chaque x fixé la limite est 0, mais le maximum reste égal à 1/e ≈ 0,37 (atteint en x = 1/n).',
    {
      xMin: 0, xMax: 3, yMin: 0, yMax: 0.45, xStep: 0.5, yStep: 0.1, xLabel: 'x', yLabel: 'y',
      curves: [
        { label: 'n = 1', color: 'slate', pieces: [{ expr: 'x*exp(-x)', from: 0, to: 3 }] },
        { label: 'n = 3', color: 'violet', pieces: [{ expr: '3*x*exp(-3*x)', from: 0, to: 3 }] },
        { label: 'n = 10', color: 'blue', pieces: [{ expr: '10*x*exp(-10*x)', from: 0, to: 3 }] },
      ],
      horizontalLines: [{ y: 0.3679, label: '1/e', color: 'orange' }],
    },
  ),
  bande: courbe(
    'La convergence uniforme : rester dans une bande',
    'fn(x) = sin(8x)/8 reste entre − 1/8 et 1/8 sur tout l’intervalle : l’écart maximal avec la limite 0 est 1/8.',
    {
      xMin: 0, xMax: 6.3, yMin: -0.3, yMax: 0.3, xStep: 1, yStep: 0.1, xLabel: 'x', yLabel: 'y',
      curves: [
        { label: 'limite f = 0', color: 'green', pieces: [{ expr: '0', from: 0, to: 6.3 }] },
        { label: 'fn = sin(8x)/8', color: 'blue', pieces: [{ expr: 'sin(8*x)/8', from: 0, to: 6.3 }] },
      ],
      horizontalLines: [
        { y: 0.125, label: '+ 1/8', color: 'orange' },
        { y: -0.125, label: '− 1/8', color: 'orange' },
      ],
    },
  ),
  methodeCU: processus('Montrer (ou réfuter) la convergence uniforme', 'On calcule d’abord la limite simple, puis on mesure le plus grand écart.', {
    direction: 'vertical',
    steps: [
      { label: '1. Limite simple : x fixé, n → +∞, on trouve f(x)', kind: 'start', color: 'blue' },
      { label: '2. Écart : étudier gn = |fn − f| (dérivée, tableau de variations)', kind: 'process', color: 'violet' },
      { label: '3. an = sup |fn − f| : une majoration indépendante de x suffit', kind: 'process', color: 'orange' },
      { label: '4. an → 0 : CU. Sinon, une suite xn avec |fn(xn) − f(xn)| ↛ 0', kind: 'end', color: 'green' },
    ],
  }),
  theoremes: chaines(
    'Ce que permet la convergence uniforme',
    'La convergence simple seule ne permet aucun de ces passages à la limite.',
    ['Propriété', 'Hypothèse', 'Conclusion'],
    [
      ['Continuité', 'fn continues,\nCU sur I', 'f continue sur I'],
      ['Intégration', 'fn continues,\nCU sur [a, b]', '∫ fn → ∫ f\nsur [a, b]'],
      ['Dérivation', 'fn de classe C¹, CS,\nfn′ CU sur I', 'f de classe C¹,\nf′ = lim fn′'],
    ],
    ['blue', 'violet', 'green'],
  ),

  // ---- Chapitre 4 ----
  geometrique: courbe(
    'Sommes partielles de la série des xⁿ',
    'Sn(x) = 1 + x + … + xⁿ se rapproche de 1/(1 − x) sur ]−1, 1[, mais de plus en plus mal près de 1.',
    {
      xMin: -1, xMax: 1, yMin: 0, yMax: 8, xStep: 0.25, yStep: 1, xLabel: 'x', yLabel: 'y',
      curves: [
        { label: 'somme 1/(1 − x)', color: 'green', pieces: [{ expr: '1/(1-x)', from: -1, to: 0.875 }] },
        { label: 'S1 = 1 + x', color: 'slate', pieces: [{ expr: '1+x', from: -1, to: 1 }] },
        { label: 'S3', color: 'violet', pieces: [{ expr: '1+x+x^2+x^3', from: -1, to: 1 }] },
        { label: 'S8', color: 'blue', pieces: [{ expr: '(1-x^9)/(1-x)', from: -1, to: 0.999 }] },
      ],
    },
  ),
  modes: chaines(
    'Les quatre modes de convergence d’une série de fonctions',
    'De la plus forte à la plus faible : normale, puis uniforme, puis simple.',
    ['Mode', 'Ce qu’on vérifie', 'Entraîne'],
    [
      ['Normale (CN)', 'Σ ‖fn‖∞ converge', 'CU et CA'],
      ['Uniforme (CU)', 'sup |Rn(x)| → 0', 'CS'],
      ['Absolue (CA)', 'Σ |fn(x)| converge\npour chaque x', 'CS'],
      ['Simple (CS)', 'Σ fn(x) converge\npour chaque x', '—'],
    ],
    ['blue', 'violet', 'green'],
  ),
  methodeCN: processus('Montrer une convergence normale', 'Le critère de Weierstrass : un majorant qui ne dépend pas de x.', {
    direction: 'vertical',
    steps: [
      { label: '1. Majorer |fn(x)| par un nombre αn indépendant de x', kind: 'start', color: 'blue' },
      { label: '2. Le meilleur choix : αn = ‖fn‖∞ = sup |fn(x)| sur I', kind: 'process', color: 'violet' },
      { label: '3. Vérifier que la série numérique Σ αn converge', kind: 'process', color: 'orange' },
      { label: '4. Conclure : CN, donc CU et CA sur I', kind: 'end', color: 'green' },
    ],
  }),
  grandsTheoremes: relation(
    'Les théorèmes sur la somme d’une série de fonctions',
    'Chaque théorème transporte une propriété des fn à la somme S, à condition d’avoir la bonne convergence.',
    ['Pour obtenir', 'Il faut'],
    [
      ['S continue sur I', 'fn continues et CU sur I (ou sur tout segment de I)'],
      ['∫ S = Σ ∫ fn sur [a, b]', 'fn continues et CU sur [a, b]'],
      ['S de classe C¹, S′ = Σ fn′', 'fn de classe C¹, Σ fn CS, Σ fn′ CU'],
      ['lim de S en a = Σ lim de fn en a', 'CU au voisinage de a'],
    ],
  ),
};

export const ANALYSE3_CH3: CurriculumChapter = {
  id: C3,
  subjectId: 'lmd_analyse_3',
  gradeLevel: 'lmd_srit_l2',
  order: 3,
  title: 'Chapitre 3 — Les suites de fonctions',
  summary:
    'Distinguer convergence simple et convergence uniforme d’une suite de fonctions, calculer la limite simple, mesurer l’écart maximal sup |fn − f| pour prouver ou réfuter la convergence uniforme, puis utiliser la convergence uniforme pour transmettre la continuité, l’intégrale et la dérivée à la limite.',
  contentVersion: 2,
  source: `${SOURCE}, chapitre 3`,
  points: [
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C3}_p1`,
      order: 1,
      title: 'La convergence simple',
      summary: 'Calculer la limite simple d’une suite de fonctions en fixant x, et constater qu’elle peut perdre la continuité.',
      conceptExplanation: r`Une **suite de fonctions** $(f_n)$ associe à chaque entier $n$ une fonction $f_n$ définie sur un même intervalle $I$. Exemple : $f_n(x) = x^n$ sur $[0, 1]$.

On dit que $(f_n)$ **converge simplement** sur $I$ vers $f$ si, **pour chaque $x$ fixé** dans $I$, la suite de nombres $(f_n(x))$ converge vers $f(x)$. En quantificateurs : pour tout $x$, pour tout $\varepsilon > 0$, il existe un rang $N$ (qui peut **dépendre de $x$**) tel que $|f_n(x) - f(x)| \leq \varepsilon$ pour $n \geq N$.

**Méthode** : on fixe $x$, on calcule $\lim_{n \to +\infty} f_n(x)$ comme une limite de suite, et on distingue les cas selon $x$. Pour $f_n(x) = x^n$ sur $[0, 1]$ : si $0 \leq x < 1$, $x^n \to 0$ ; si $x = 1$, $x^n = 1$. La limite simple est donc $f(x) = 0$ sur $[0, 1[$ et $f(1) = 1$.

Cet exemple montre le défaut de la convergence simple : **toutes les $f_n$ sont continues, mais la limite ne l’est pas**. De même, la limite simple ne permet pas toujours d’échanger limite et intégrale : $f_n(x) = n^2 x e^{-nx}$ tend simplement vers 0 sur $[0, 1]$, alors que $\int_0^1 f_n$ tend vers 1. Pour garder ces propriétés, il faudra une convergence plus forte : la convergence **uniforme**.`,
      keyRule: r`Convergence simple : pour chaque $x$ fixé, $f_n(x) \to f(x)$. On calcule la limite en fixant $x$ et en distinguant les cas. La limite simple de fonctions continues peut être discontinue.`,
      workedExample: {
        title: 'Calculer une limite simple par cas',
        statement: r`Déterminer la limite simple sur $[0, +\infty[$ de $f_n(x) = \frac{x^n}{1 + x^n}$.`,
        methodSteps: [
          r`Si $0 \leq x < 1$ : $x^n \to 0$, donc $f_n(x) \to 0$.`,
          r`Si $x = 1$ : $f_n(1) = \frac{1}{2}$ pour tout $n$.`,
          r`Si $x > 1$ : $f_n(x) = \frac{1}{x^{-n} + 1}$ et $x^{-n} \to 0$, donc $f_n(x) \to 1$.`,
        ],
        conclusion: r`La limite simple vaut 0 sur $[0, 1[$, $\frac{1}{2}$ en 1 et 1 sur $]1, +\infty[$ : elle est discontinue en 1.`,
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Convergence simple',
          stepTitle: 'Fixer x, puis faire tendre n vers l’infini',
          paragraphText:
            r`$(f_n)$ **converge simplement** vers $f$ sur $I$ si, **pour chaque $x \in I$**, $f_n(x) \to f(x)$.` + '\n' +
            r`• On étudie une suite de **nombres** pour chaque $x$.` + '\n' +
            r`• Le rang $N$ à partir duquel $|f_n(x) - f(x)| \leq \varepsilon$ peut dépendre de $x$.`,
          exercise: trou(
            `${C3}_p1_q1`,
            r`Pour étudier la convergence simple, on fixe ___ puis on fait tendre n vers l’infini.`,
            ['x', 'n', 'ε', 'f'],
            0,
            'On fixe le point x : f(n)(x) devient une suite de nombres dont on cherche la limite.',
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'exemple',
          stepBadge: 'Exemple',
          stepTheme: 'Puissances',
          stepTitle: 'La suite xⁿ sur [0, 1]',
          paragraphText:
            r`Pour $f_n(x) = x^n$ :` + '\n' +
            r`• si $0 \leq x < 1$, $x^n \to 0$ ;` + '\n' +
            r`• si $x = 1$, $f_n(1) = 1$.` + '\n' +
            r`La limite simple est $0$ sur $[0, 1[$ et $1$ en 1.`,
          visualSchema: FIG.puissances,
          exercise: qcm(
            `${C3}_p1_q2`,
            r`Quelle est la limite simple de $f_n(x) = x^n$ sur $]-1, 1]$ ?`,
            [r`$0$ sur $]-1, 1[$ et $1$ en $x = 1$`, r`$0$ partout`, r`$1$ partout`, r`$x$`],
            0,
            r`Pour $|x| < 1$, $x^n \to 0$ (même si $x$ est négatif) ; en $x = 1$, $x^n = 1$.`,
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Limites usuelles',
          stepTitle: 'Utiliser les limites de suites connues',
          paragraphText:
            r`• $\left(1 + \frac{x}{n}\right)^n \to e^x$ pour tout réel $x$.` + '\n' +
            r`• $\frac{\sin(nx)}{n} \to 0$ car $|\sin(nx)| \leq 1$.` + '\n' +
            r`• $n x e^{-nx} \to 0$ pour $x > 0$ (croissances comparées), et vaut 0 en $x = 0$.`,
          exercise: qcm(
            `${C3}_p1_q3`,
            r`Quelle est la limite simple sur $\mathbb{R}$ de $f_n(x) = \left(1 - \frac{x}{n}\right)^n$ ?`,
            [r`$e^{-x}$`, r`$e^{x}$`, r`$1$`, r`$0$`],
            0,
            r`$\left(1 + \frac{a}{n}\right)^n \to e^a$ avec $a = -x$ : la limite est $e^{-x}$.`,
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Continuité',
          stepTitle: 'La limite simple peut être discontinue',
          paragraphText:
            r`• Les fonctions $x \mapsto x^n$ sont toutes continues sur $[0, 1]$.` + '\n' +
            r`• Leur limite simple saute de 0 à 1 en $x = 1$ : elle est **discontinue**.` + '\n' +
            r`La convergence simple ne conserve **pas** la continuité.`,
          exercise: vraiFaux(
            `${C3}_p1_q4`,
            'Vrai ou faux : la limite simple d’une suite de fonctions continues est toujours continue.',
            false,
            'Faux : la suite des xⁿ sur [0, 1] est faite de fonctions continues, et sa limite simple est discontinue en 1.',
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'exemple',
          stepBadge: 'Exemple',
          stepTheme: 'Limite par cas',
          stepTitle: 'Distinguer plusieurs zones',
          paragraphText:
            r`Pour $f_n(x) = \frac{x^n}{1 + x^n}$ sur $[0, +\infty[$ :` + '\n' +
            r`• $x < 1$ : limite 0 ; $x = 1$ : limite $\frac{1}{2}$ ; $x > 1$ : limite 1.` + '\n' +
            r`On écrit la limite simple **par morceaux**.`,
          exercise: qcm(
            `${C3}_p1_q5`,
            r`Que vaut la limite simple de $f_n(x) = \frac{1}{1 + x^{2n}}$ au point $x = 2$ ?`,
            [r`$0$`, r`$1$`, r`$\frac{1}{2}$`, r`$\frac{1}{5}$`],
            0,
            r`$2^{2n} \to +\infty$, donc $\frac{1}{1 + 2^{2n}} \to 0$. (Pour $|x| < 1$ la limite vaut 1, et $\frac{1}{2}$ en $x = \pm 1$.)`,
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Intégrale',
          stepTitle: 'Limite et intégrale ne s’échangent pas toujours',
          paragraphText:
            r`Pour $f_n(x) = n^2 x e^{-nx}$ sur $[0, 1]$ :` + '\n' +
            r`• pour chaque $x$, $f_n(x) \to 0$ ;` + '\n' +
            r`• mais $\int_0^1 f_n(x)\,dx = \int_0^n u e^{-u}\,du \to 1$ (avec $u = nx$).` + '\n' +
            r`$\lim \int f_n \neq \int \lim f_n$ : la convergence simple ne suffit pas.`,
          exercise: vraiFaux(
            `${C3}_p1_q6`,
            r`Vrai ou faux : si $f_n \to f$ simplement sur $[a, b]$, alors forcément $\int_a^b f_n \to \int_a^b f$.`,
            false,
            r`Faux : avec $f_n(x) = n^2 x e^{-nx}$ sur $[0, 1]$, la limite simple est nulle mais les intégrales tendent vers 1. Il faut une convergence uniforme.`,
          ),
        },
        relierStep(
          7,
          'les limites simples',
          'Associe chaque suite de fonctions à sa limite simple.',
          relier(
            `${C3}_p1_q7`,
            'Relie chaque suite à sa limite simple.',
            [
              ['xⁿ sur [0, 1[', '0'],
              ['(1 + x/n)ⁿ sur ℝ', 'eˣ'],
              ['sin(nx) / n sur ℝ', '0, en tout x'],
              ['xⁿ / (1 + xⁿ) en x = 1', '1/2'],
            ],
            'Pour chaque x fixé, on calcule la limite d’une suite de nombres.',
          ),
        ),
      ],
    }),
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C3}_p2`,
      order: 2,
      title: 'La convergence uniforme',
      summary: 'Définir la convergence uniforme par l’écart maximal, la prouver en majorant cet écart et la réfuter à l’aide d’une suite de points.',
      conceptExplanation: r`La suite $(f_n)$ **converge uniformément** vers $f$ sur $I$ si l’écart **maximal** tend vers 0 : $a_n = \sup_{x \in I} |f_n(x) - f(x)| \to 0$ quand $n \to +\infty$. Cette fois, le rang $N$ est le **même pour tous les $x$** : à partir de $N$, la courbe de $f_n$ reste entière dans la bande de largeur $\varepsilon$ autour de la courbe de $f$. La convergence uniforme entraîne la convergence simple ; la limite uniforme est donc forcément la limite simple, qu’on calcule en premier.

**Prouver la CU** : majorer $|f_n(x) - f(x)|$ par un nombre $b_n$ **indépendant de $x$** avec $b_n \to 0$ ; ou étudier la fonction $g_n = |f_n - f|$ (dérivée, tableau de variations) pour calculer $a_n$. Exemple : $\left|\frac{\sin(nx)}{n}\right| \leq \frac{1}{n}$, donc $\frac{\sin(nx)}{n} \to 0$ uniformément sur $\mathbb{R}$.

**Réfuter la CU** : trouver une suite de points $(x_n)$ telle que $|f_n(x_n) - f(x_n)|$ ne tende pas vers 0. Exemple : $f_n(x) = n x e^{-nx}$ tend simplement vers 0 sur $[0, +\infty[$, mais $f_n\left(\frac{1}{n}\right) = e^{-1}$ : pas de convergence uniforme. Sur $[a, +\infty[$ avec $a > 0$, pour $n \geq \frac{1}{a}$, $f_n$ décroît sur $[a, +\infty[$ et $a_n = n a e^{-na} \to 0$ : il y a convergence uniforme.

Piège : converger uniformément **sur tout segment** $[a, b] \subset I$ n’entraîne pas la convergence uniforme sur $I$ tout entier. Ainsi $x^n$ converge uniformément sur chaque $[0, a]$ avec $a < 1$ (car $a_n = a^n$), mais pas sur $[0, 1[$ (où $a_n = 1$).`,
      keyRule: r`CU : $a_n = \sup_I |f_n - f| \to 0$. Prouver : majorer par $b_n \to 0$ indépendant de $x$. Réfuter : une suite $x_n$ avec $|f_n(x_n) - f(x_n)| \not\to 0$.`,
      workedExample: {
        title: 'Calculer l’écart maximal',
        statement: r`Étudier la convergence uniforme de $f_n(x) = \frac{x}{1 + n x^2}$ sur $\mathbb{R}$.`,
        methodSteps: [
          r`Limite simple : pour $x \neq 0$, $f_n(x) \sim \frac{1}{nx} \to 0$ ; et $f_n(0) = 0$. Donc $f = 0$.`,
          r`$f_n'(x) = \frac{1 - nx^2}{(1 + nx^2)^2}$ s’annule en $x = \frac{1}{\sqrt{n}}$ ; $f_n$ est impaire et tend vers 0 en $\pm\infty$.`,
          r`$a_n = f_n\left(\frac{1}{\sqrt{n}}\right) = \frac{1/\sqrt{n}}{2} = \frac{1}{2\sqrt{n}} \to 0$.`,
        ],
        conclusion: r`La suite converge uniformément vers 0 sur $\mathbb{R}$.`,
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Convergence uniforme',
          stepTitle: 'L’écart maximal doit tendre vers 0',
          paragraphText:
            r`$(f_n)$ **converge uniformément** vers $f$ sur $I$ si $a_n = \sup_{x \in I}|f_n(x) - f(x)| \to 0$.` + '\n' +
            r`• Le rang $N$ est le même pour **tous** les $x$.` + '\n' +
            r`• La courbe de $f_n$ reste dans une bande autour de celle de $f$.` + '\n' +
            r`• CU ⇒ CS : la limite uniforme est la limite simple.`,
          formula: { name: 'Écart uniforme', formula: r`a_n = \sup_{x \in I}\,|f_n(x) - f(x)| \longrightarrow 0` },
          visualSchema: FIG.bande,
          exercise: trou(
            `${C3}_p2_q1`,
            r`Pour la convergence uniforme, le rang N à partir duquel l’écart est inférieur à ε est le même pour ___.`,
            ['tous les x de I', 'un seul x', 'les x positifs', 'aucun x'],
            0,
            'C’est la différence avec la convergence simple, où N peut dépendre de x.',
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Majoration',
          stepTitle: 'Majorer par un nombre indépendant de x',
          paragraphText:
            r`Si $|f_n(x) - f(x)| \leq b_n$ pour **tout** $x \in I$, avec $b_n \to 0$, alors la convergence est uniforme.` + '\n' +
            r`• Exemple : $\left|\frac{\cos(nx)}{\sqrt{n}}\right| \leq \frac{1}{\sqrt{n}} \to 0$ : CU vers 0 sur $\mathbb{R}$.` + '\n' +
            r`• Le majorant ne doit **pas** contenir $x$.`,
          exercise: qcm(
            `${C3}_p2_q2`,
            r`Quelle majoration prouve que $f_n(x) = \frac{\sin(x^2 + n)}{n + 1}$ converge uniformément vers 0 sur $\mathbb{R}$ ?`,
            [r`$|f_n(x)| \leq \frac{1}{n + 1}$ pour tout $x$`, r`$|f_n(x)| \leq \frac{x^2}{n}$`, r`$|f_n(x)| \leq 1$`, r`$f_n(0) \to 0$`],
            0,
            r`$|\sin| \leq 1$ donne un majorant $\frac{1}{n + 1}$ qui ne dépend pas de $x$ et tend vers 0. Un majorant en $x^2$ n’est pas uniforme sur $\mathbb{R}$.`,
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Étude de fonction',
          stepTitle: 'Calculer le maximum de l’écart',
          paragraphText:
            r`On étudie $g_n = |f_n - f|$ comme une fonction de $x$ :` + '\n' +
            r`• dérivée, tableau de variations, maximum $a_n$ ;` + '\n' +
            r`• exemple : $\frac{x}{1 + nx^2}$ atteint son maximum en $\frac{1}{\sqrt{n}}$, d’où $a_n = \frac{1}{2\sqrt{n}} \to 0$.`,
          visualSchema: FIG.methodeCU,
          exercise: qcm(
            `${C3}_p2_q3`,
            r`On étudie $f_n(x) = x^n(1 - x)$ sur $[0, 1]$, de limite simple 0. Son maximum est atteint en $x = \frac{n}{n + 1}$ et vaut $\left(\frac{n}{n + 1}\right)^n \frac{1}{n + 1}$. Que conclure ?`,
            ['Convergence uniforme, car ce maximum tend vers 0', 'Pas de convergence uniforme, car le maximum tend vers 1/e', 'Pas de convergence simple', 'On ne peut pas conclure'],
            0,
            r`$\left(\frac{n}{n + 1}\right)^n \to e^{-1}$ et $\frac{1}{n + 1} \to 0$ : $a_n \sim \frac{1}{e(n + 1)} \to 0$, la convergence est uniforme.`,
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Réfuter',
          stepTitle: 'Trouver une suite de points qui résiste',
          paragraphText:
            r`Si l’on trouve $(x_n)$ avec $|f_n(x_n) - f(x_n)| \not\to 0$, il n’y a **pas** de convergence uniforme, car $a_n \geq |f_n(x_n) - f(x_n)|$.` + '\n' +
            r`• Exemple : $f_n(x) = n x e^{-nx}$, limite simple 0, et $f_n\left(\frac{1}{n}\right) = \frac{1}{e}$.` + '\n' +
            r`• On choisit souvent $x_n$ là où se trouve la « bosse ».`,
          visualSchema: FIG.bosse,
          exercise: qcm(
            `${C3}_p2_q4`,
            r`$f_n(x) = \frac{nx}{1 + n^2x^2}$ tend simplement vers 0 sur $[0, +\infty[$. Quel point montre qu’il n’y a pas convergence uniforme ?`,
            [r`$x_n = \frac{1}{n}$, où $f_n(x_n) = \frac{1}{2}$`, r`$x_n = n$, où $f_n(x_n) \to 0$`, r`$x = 0$, où $f_n(0) = 0$`, r`$x = 1$, où $f_n(1) \to 0$`],
            0,
            r`$f_n\left(\frac{1}{n}\right) = \frac{1}{1 + 1} = \frac{1}{2}$ pour tout $n$ : l’écart maximal reste au moins $\frac{1}{2}$, donc ne tend pas vers 0.`,
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Segments',
          stepTitle: 'Uniforme sur chaque segment ≠ uniforme sur I',
          paragraphText:
            r`• $x^n$ converge uniformément vers 0 sur chaque $[0, a]$ avec $a < 1$ : $a_n = a^n \to 0$.` + '\n' +
            r`• Mais pas sur $[0, 1[$ : $\sup_{[0, 1[} x^n = 1$ pour tout $n$.` + '\n' +
            r`Le choix de l’intervalle change la réponse.`,
          exercise: vraiFaux(
            `${C3}_p2_q5`,
            r`Vrai ou faux : la suite $f_n(x) = x^n$ converge uniformément vers 0 sur $\left[0, \frac{1}{2}\right]$.`,
            true,
            r`Vrai : sur $\left[0, \frac{1}{2}\right]$, $\sup x^n = \left(\frac{1}{2}\right)^n \to 0$. C’est sur $[0, 1[$ entier que la convergence n’est pas uniforme.`,
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'exemple',
          stepBadge: 'Exemple',
          stepTheme: 'Intervalle réduit',
          stepTitle: 'S’éloigner de la bosse',
          paragraphText:
            r`Pour $f_n(x) = n x e^{-nx}$ sur $[a, +\infty[$ avec $a > 0$ :` + '\n' +
            r`• dès que $\frac{1}{n} \leq a$, $f_n$ est décroissante sur $[a, +\infty[$ ;` + '\n' +
            r`• donc $a_n = f_n(a) = n a e^{-na} \to 0$ : convergence uniforme.`,
          exercise: qcm(
            `${C3}_p2_q6`,
            r`Sur quel intervalle la suite $f_n(x) = n x e^{-nx}$ converge-t-elle uniformément vers 0 ?`,
            [r`$[2, +\infty[$`, r`$[0, +\infty[$`, r`$]0, 1]$`, r`$[0, 2]$`],
            0,
            r`Sur $[2, +\infty[$ le maximum, pour $n \geq 1$, est $f_n(2) = 2n e^{-2n} \to 0$. Tout intervalle qui touche 0 contient les points $\frac{1}{n}$ où $f_n = \frac{1}{e}$.`,
          ),
        },
        relierStep(
          7,
          'la convergence uniforme',
          'Associe chaque situation à sa conclusion.',
          relier(
            `${C3}_p2_q7`,
            'Relie chaque situation à sa conclusion.',
            [
              ['|fn(x) − f(x)| ≤ 1/n pour tout x', 'CU par majoration uniforme'],
              ['fn(1/n) − f(1/n) = 1/e', 'pas de CU : un point résiste'],
              ['xⁿ sur [0, a], a < 1', 'écart maximal aⁿ → 0'],
              ['xⁿ sur [0, 1[', 'écart maximal égal à 1'],
            ],
            'Tout se joue sur l’écart maximal entre fn et sa limite.',
          ),
        ),
      ],
    }),
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C3}_p3`,
      order: 3,
      title: 'Continuité, intégrale et dérivée de la limite',
      summary: 'Utiliser la convergence uniforme pour obtenir la continuité de la limite, l’échange limite-intégrale sur un segment et la dérivation de la limite.',
      conceptExplanation: r`La convergence uniforme permet de faire passer à la limite les propriétés des $f_n$.

**Continuité** : si les $f_n$ sont continues sur $I$ et convergent uniformément vers $f$ sur $I$ (ou sur tout segment de $I$), alors $f$ est continue sur $I$. Utilisation fréquente **par contraposée** : si la limite simple de fonctions continues est discontinue, la convergence n’est **pas** uniforme (exemple de $x^n$ sur $[0, 1]$).

**Intégration sur un segment** : si les $f_n$ sont continues sur $[a, b]$ et convergent uniformément vers $f$ sur $[a, b]$, alors $\int_a^b f_n \to \int_a^b f$, car $\left|\int_a^b f_n - \int_a^b f\right| \leq (b - a)\,a_n$. Le segment est essentiel : sur un intervalle infini, ce n’est plus vrai ($f_n = \frac{1}{n}$ sur $[0, n]$ et 0 ailleurs converge uniformément vers 0, avec une intégrale égale à 1).

**Dérivation** : si les $f_n$ sont de classe $C^1$ sur $I$, si $(f_n)$ converge simplement vers $f$ et si $(f_n')$ converge **uniformément** vers $g$ sur $I$, alors $f$ est de classe $C^1$ et $f' = g$. La convergence uniforme des $f_n$ seules ne suffit pas : $f_n(x) = \frac{\sin(nx)}{n}$ converge uniformément vers 0, mais $f_n'(x) = \cos(nx)$ ne converge même pas. Autre exemple : $\sqrt{x^2 + \frac{1}{n}}$ converge uniformément vers $|x|$, qui n’est pas dérivable en 0.`,
      keyRule: r`CU de fonctions continues ⇒ limite continue. CU sur $[a, b]$ ⇒ $\int_a^b f_n \to \int_a^b f$. Pour dériver : il faut la CU des **dérivées** $f_n'$.`,
      workedExample: {
        title: 'Utiliser la contraposée de la continuité',
        statement: r`Montrer que $f_n(x) = \frac{1}{1 + x^{2n}}$ ne converge pas uniformément sur $[0, 2]$.`,
        methodSteps: [
          r`Limite simple : $1$ sur $[0, 1[$, $\frac{1}{2}$ en 1, $0$ sur $]1, 2]$.`,
          r`Les $f_n$ sont continues sur $[0, 2]$, mais la limite simple est discontinue en 1.`,
          r`Si la convergence était uniforme, la limite serait continue : contradiction.`,
        ],
        conclusion: 'Pas de convergence uniforme sur [0, 2] : aucun calcul de maximum n’a été nécessaire.',
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Continuité',
          stepTitle: 'La limite uniforme de fonctions continues est continue',
          paragraphText:
            r`Si les $f_n$ sont continues et $f_n \to f$ **uniformément** sur $I$, alors $f$ est continue sur $I$.` + '\n' +
            r`• Il suffit même d’avoir la CU sur tout segment inclus dans $I$.` + '\n' +
            r`• Grâce à la bande : $f$ reste proche d’une fonction continue partout à la fois.`,
          visualSchema: FIG.theoremes,
          exercise: trou(
            `${C3}_p3_q1`,
            'La limite uniforme d’une suite de fonctions continues est ___.',
            ['continue', 'dérivable', 'nulle', 'constante'],
            0,
            'La continuité passe à la limite uniforme ; la dérivabilité, elle, demande plus.',
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Contraposée',
          stepTitle: 'Limite discontinue : pas de convergence uniforme',
          paragraphText:
            r`Si des fonctions **continues** ont une limite simple **discontinue**, la convergence n’est **pas** uniforme.` + '\n' +
            r`• C’est souvent la façon la plus rapide de réfuter la CU.` + '\n' +
            r`• Exemple : $x^n$ sur $[0, 1]$, limite discontinue en 1.`,
          exercise: qcm(
            `${C3}_p3_q2`,
            r`$f_n(x) = \frac{x^{2n}}{1 + x^{2n}}$ a pour limite simple 0 sur $]-1, 1[$, $\frac{1}{2}$ en $\pm 1$ et 1 ailleurs. Que dire de la convergence sur $[0, 3]$ ?`,
            ['Elle n’est pas uniforme, car la limite est discontinue', 'Elle est uniforme, car les fn sont bornées', 'Elle est uniforme, car la limite simple existe', 'On ne peut rien dire sans calculer'],
            0,
            r`Les $f_n$ sont continues sur $[0, 3]$ et la limite saute en $x = 1$ : si la convergence était uniforme, la limite serait continue.`,
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Intégration',
          stepTitle: 'Échanger limite et intégrale sur un segment',
          paragraphText:
            r`Si les $f_n$ sont continues et $f_n \to f$ **uniformément sur $[a, b]$**, alors $\int_a^b f_n \to \int_a^b f$.` + '\n' +
            r`• Preuve : $\left|\int_a^b (f_n - f)\right| \leq (b - a)\,a_n \to 0$.` + '\n' +
            r`• Le segment borné est indispensable.`,
          formula: { name: 'Passage à la limite', formula: r`\lim_{n \to +\infty}\int_a^b f_n(x)\,dx = \int_a^b \lim_{n \to +\infty} f_n(x)\,dx` },
          exercise: qcm(
            `${C3}_p3_q3`,
            r`Sachant que $f_n(x) = x + \frac{\sin(nx)}{n}$ converge uniformément vers $x$ sur $[0, 2]$, que vaut $\lim_{n \to +\infty}\int_0^2 f_n(x)\,dx$ ?`,
            [r`$2$`, r`$4$`, r`$0$`, r`$1$`],
            0,
            r`On peut échanger : la limite vaut $\int_0^2 x\,dx = \frac{2^2}{2} = 2$.`,
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Intervalle infini',
          stepTitle: 'Sur un intervalle non borné, ça ne marche plus',
          paragraphText:
            r`Prenons $f_n = \frac{1}{n}$ sur $[0, n]$ et $0$ ailleurs :` + '\n' +
            r`• $a_n = \frac{1}{n} \to 0$ : CU vers 0 sur $[0, +\infty[$ ;` + '\n' +
            r`• mais $\int_0^{+\infty} f_n = n \times \frac{1}{n} = 1$ pour tout $n$.` + '\n' +
            r`Le théorème vaut sur un **segment** $[a, b]$.`,
          exercise: vraiFaux(
            `${C3}_p3_q4`,
            r`Vrai ou faux : si $f_n \to 0$ uniformément sur $[0, +\infty[$, alors $\int_0^{+\infty} f_n \to 0$.`,
            false,
            r`Faux : l’aire peut s’étaler. Une fonction de hauteur $\frac{1}{n}$ sur $[0, n]$ converge uniformément vers 0 et garde une aire égale à 1.`,
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Dérivation',
          stepTitle: 'Dériver la limite : il faut la CU des dérivées',
          paragraphText:
            r`Si les $f_n$ sont $C^1$ sur $I$, si $f_n \to f$ simplement et si $f_n' \to g$ **uniformément** sur $I$, alors $f$ est $C^1$ et $f' = g$.` + '\n' +
            r`• La CU des $f_n$ ne suffit pas : $\frac{\sin(nx)}{n} \to 0$ uniformément, mais $\cos(nx)$ ne converge pas.`,
          exercise: qcm(
            `${C3}_p3_q5`,
            r`Pour pouvoir écrire $f' = \lim f_n'$, quelle hypothèse est indispensable ?`,
            ['La convergence uniforme de la suite des dérivées fn′', 'La convergence simple des fn seulement', 'La convergence uniforme des fn seulement', 'La continuité de la limite f'],
            0,
            r`Le théorème demande que les $f_n'$ convergent uniformément (et que les $f_n$ convergent au moins simplement).`,
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'exemple',
          stepBadge: 'Exemple',
          stepTheme: 'Perte de dérivabilité',
          stepTitle: 'Une limite uniforme non dérivable',
          paragraphText:
            r`$f_n(x) = \sqrt{x^2 + \frac{1}{n}}$ :` + '\n' +
            r`• $0 \leq f_n(x) - |x| = \frac{1/n}{f_n(x) + |x|} \leq \frac{1}{\sqrt{n}}$ : CU vers $|x|$ ;` + '\n' +
            r`• chaque $f_n$ est dérivable, mais $|x|$ ne l’est pas en 0.`,
          exercise: vraiFaux(
            `${C3}_p3_q6`,
            'Vrai ou faux : la limite uniforme d’une suite de fonctions dérivables est toujours dérivable.',
            false,
            r`Faux : $\sqrt{x^2 + \frac{1}{n}}$ converge uniformément vers $|x|$, qui n’est pas dérivable en 0.`,
          ),
        },
        relierStep(
          7,
          'les théorèmes de passage à la limite',
          'Associe chaque conclusion à l’hypothèse qu’elle demande.',
          relier(
            `${C3}_p3_q7`,
            'Relie chaque conclusion à son hypothèse.',
            [
              ['f continue', 'fn continues et CU'],
              ['∫ fn → ∫ f', 'CU sur un segment [a, b]'],
              ['f′ = lim fn′', 'CU des dérivées fn′'],
              ['Limite discontinue', 'pas de CU'],
            ],
            'La convergence simple ne suffit pour aucun de ces passages à la limite.',
          ),
        ),
      ],
    }),
  ],
};

export const ANALYSE3_CH4: CurriculumChapter = {
  id: C4,
  subjectId: 'lmd_analyse_3',
  gradeLevel: 'lmd_srit_l2',
  order: 4,
  title: 'Chapitre 4 — Les séries de fonctions',
  summary:
    'Étudier une série de fonctions : convergence simple et absolue, convergence uniforme par le reste, convergence normale par le critère de Weierstrass, puis utiliser ces convergences pour la continuité, l’intégration et la dérivation terme à terme de la somme.',
  contentVersion: 2,
  source: `${SOURCE}, chapitre 4`,
  points: [
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C4}_p1`,
      order: 1,
      title: 'Convergence simple et uniforme d’une série',
      summary: 'Définir la somme d’une série de fonctions, étudier sa convergence simple et absolue, et sa convergence uniforme à l’aide du reste.',
      conceptExplanation: r`Une **série de fonctions** $\sum f_n$ est la suite des **sommes partielles** $S_n(x) = \sum_{k=0}^{n} f_k(x)$. Tout ce qu’on a vu pour les suites de fonctions s’applique donc à $(S_n)$.

• **Convergence simple** : pour chaque $x \in I$, la série numérique $\sum f_n(x)$ converge ; sa somme est $S(x) = \sum_{n=0}^{+\infty} f_n(x)$. On étudie donc, pour $x$ fixé, une série de nombres avec les outils du chapitre 2.
• **Convergence absolue** : pour chaque $x$, $\sum |f_n(x)|$ converge.
• **Convergence uniforme** : $(S_n)$ converge uniformément vers $S$, ce qui revient à dire que le **reste** $R_n(x) = \sum_{k=n+1}^{+\infty} f_k(x)$ tend vers 0 **uniformément** : $\sup_{x \in I}|R_n(x)| \to 0$.

Exemple de référence : $\sum x^n$ converge simplement sur $]-1, 1[$ vers $S(x) = \frac{1}{1 - x}$, avec $R_n(x) = \frac{x^{n+1}}{1 - x}$. Sur $[-a, a]$ avec $0 < a < 1$, $|R_n(x)| \leq \frac{a^{n+1}}{1 - a} \to 0$ : convergence uniforme. Sur $]-1, 1[$, $R_n(x) \to +\infty$ quand $x \to 1$ : pas de convergence uniforme.

**Condition nécessaire** : si $\sum f_n$ converge uniformément sur $I$, alors $f_n \to 0$ uniformément sur $I$ (car $f_n = S_n - S_{n-1}$). C’est l’analogue de la divergence grossière : si $\sup_I |f_n|$ ne tend pas vers 0, la série ne converge pas uniformément.`,
      keyRule: r`CS : pour chaque $x$, $\sum f_n(x)$ converge. CU : $\sup_I |R_n| \to 0$. Condition nécessaire de CU : $\sup_I |f_n| \to 0$.`,
      workedExample: {
        title: 'Convergence uniforme par le reste',
        statement: r`Étudier la convergence de $\sum_{n \geq 0} \frac{x^n}{2^n}$ sur $[-1, 1]$.`,
        methodSteps: [
          r`Pour $x$ fixé, c’est une série géométrique de raison $\frac{x}{2}$, avec $\left|\frac{x}{2}\right| \leq \frac{1}{2} < 1$ : elle converge, de somme $\frac{1}{1 - x/2} = \frac{2}{2 - x}$.`,
          r`Reste : $R_n(x) = \frac{(x/2)^{n+1}}{1 - x/2}$, donc $|R_n(x)| \leq \frac{(1/2)^{n+1}}{1/2} = \frac{1}{2^n}$.`,
          r`Ce majorant ne dépend pas de $x$ et tend vers 0.`,
        ],
        conclusion: r`La série converge uniformément sur $[-1, 1]$ vers $\frac{2}{2 - x}$.`,
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Série de fonctions',
          stepTitle: 'Une suite de sommes partielles',
          paragraphText:
            r`$\sum f_n$ est la suite des fonctions $S_n(x) = f_0(x) + \dots + f_n(x)$.` + '\n' +
            r`• **Convergence simple** : pour chaque $x$, la série de nombres $\sum f_n(x)$ converge.` + '\n' +
            r`• Sa **somme** est $S(x) = \sum_{n=0}^{+\infty} f_n(x)$.`,
          visualSchema: FIG.geometrique,
          exercise: qcm(
            `${C4}_p1_q1`,
            r`Sur quel ensemble la série $\sum_{n \geq 0} (2x)^n$ converge-t-elle simplement ?`,
            [r`$\left]-\frac{1}{2}, \frac{1}{2}\right[$`, r`$]-1, 1[$`, r`$]-2, 2[$`, r`$\mathbb{R}$`],
            0,
            r`Série géométrique de raison $2x$ : elle converge si et seulement si $|2x| < 1$, soit $|x| < \frac{1}{2}$.`,
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'exemple',
          stepBadge: 'Exemple',
          stepTheme: 'Somme',
          stepTitle: 'Calculer la somme pour x fixé',
          paragraphText:
            r`Pour $x$ fixé, on reconnaît souvent une série connue :` + '\n' +
            r`• $\sum_{n \geq 0} x^n = \frac{1}{1 - x}$ pour $|x| < 1$ ;` + '\n' +
            r`• $\sum_{n \geq 0} e^{-nx} = \frac{1}{1 - e^{-x}}$ pour $x > 0$ (raison $e^{-x} < 1$).`,
          exercise: qcm(
            `${C4}_p1_q2`,
            r`Pour $x \in ]-1, 1[$, que vaut la somme $\sum_{n=0}^{+\infty} (-1)^n x^n$ ?`,
            [r`$\frac{1}{1 + x}$`, r`$\frac{1}{1 - x}$`, r`$\frac{x}{1 + x}$`, r`$\frac{1}{1 - x^2}$`],
            0,
            r`Série géométrique de raison $-x$ : $\frac{1}{1 - (-x)} = \frac{1}{1 + x}$.`,
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Reste',
          stepTitle: 'La convergence uniforme se lit sur le reste',
          paragraphText:
            r`$\sum f_n$ converge **uniformément** sur $I$ si le reste $R_n(x) = \sum_{k=n+1}^{+\infty} f_k(x)$ vérifie $\sup_{x \in I}|R_n(x)| \to 0$.` + '\n' +
            r`• Pour $\sum x^n$ : $R_n(x) = \frac{x^{n+1}}{1 - x}$.` + '\n' +
            r`• Sur $[-a, a]$ ($a < 1$) : $|R_n(x)| \leq \frac{a^{n+1}}{1 - a} \to 0$, donc CU.`,
          exercise: trou(
            `${C4}_p1_q3`,
            r`Une série de fonctions converge uniformément lorsque son ___ tend vers 0 uniformément.`,
            ['reste', 'premier terme', 'rayon', 'produit'],
            0,
            r`On demande $\sup_I |R_n| \to 0$ : c’est la convergence uniforme de $S_n$ vers $S$.`,
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Bord de l’intervalle',
          stepTitle: 'Pas de convergence uniforme sur ]−1, 1[',
          paragraphText:
            r`• Pour $\sum x^n$, $R_n(x) = \frac{x^{n+1}}{1 - x} \to +\infty$ quand $x \to 1$ : $\sup_{]-1, 1[}|R_n| = +\infty$.` + '\n' +
            r`• La série converge simplement sur $]-1, 1[$ mais **pas uniformément**.` + '\n' +
            r`• Elle converge uniformément sur chaque $[-a, a]$ avec $a < 1$.`,
          exercise: vraiFaux(
            `${C4}_p1_q4`,
            r`Vrai ou faux : la série $\sum x^n$ converge uniformément sur $[-0{,}9 ; 0{,}9]$.`,
            true,
            r`Vrai : $|R_n(x)| \leq \frac{0{,}9^{n+1}}{1 - 0{,}9} = 10 \times 0{,}9^{n+1} \to 0$, majorant indépendant de $x$.`,
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Condition nécessaire',
          stepTitle: 'Le terme général doit tendre vers 0 uniformément',
          paragraphText:
            r`Si $\sum f_n$ converge uniformément sur $I$, alors $\sup_I |f_n| \to 0$.` + '\n' +
            r`• Car $f_n = S_n - S_{n-1}$, et $S_n$, $S_{n-1}$ sont uniformément proches de $S$.` + '\n' +
            r`• Contraposée : si $\sup_I |f_n| \not\to 0$, **pas de CU**.`,
          exercise: qcm(
            `${C4}_p1_q5`,
            r`On étudie $\sum_{n \geq 1} \frac{x^n}{n}$ sur $[0, 1[$, où $\sup_{[0, 1[}\frac{x^n}{n} = \frac{1}{n}$. La condition nécessaire permet-elle de conclure ?`,
            ['Non : 1/n tend vers 0, la condition est satisfaite et ne prouve rien', 'Oui : la série converge uniformément', 'Oui : la série ne converge pas uniformément', 'Oui : la série diverge'],
            0,
            r`La condition nécessaire est vérifiée, mais elle n’est pas suffisante. (En fait la série ne converge pas uniformément : le reste en $x$ proche de 1 reste grand, car la série diverge en $x = 1$.)`,
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Séries alternées',
          stepTitle: 'Le reste d’une série alternée',
          paragraphText:
            r`Si, pour chaque $x$, $\sum (-1)^n a_n(x)$ vérifie le critère des séries alternées, alors $|R_n(x)| \leq a_{n+1}(x)$.` + '\n' +
            r`• Si $\sup_I a_{n+1} \to 0$, la série converge **uniformément**.` + '\n' +
            r`• Exemple : $\sum \frac{(-1)^n}{n + x^2}$ sur $\mathbb{R}$, $|R_n(x)| \leq \frac{1}{n + 1}$.`,
          exercise: qcm(
            `${C4}_p1_q6`,
            r`Pour $\sum_{n \geq 1} \frac{(-1)^n}{n + x}$ sur $[0, +\infty[$, quelle majoration du reste obtient-on ?`,
            [r`$|R_n(x)| \leq \frac{1}{n + 1 + x} \leq \frac{1}{n + 1}$, donc convergence uniforme`, r`$|R_n(x)| \leq \frac{1}{x}$, donc pas de convergence uniforme`, r`$|R_n(x)| \leq 1$, donc convergence uniforme`, r`Aucune, la série diverge`],
            0,
            r`Pour $x$ fixé, $\frac{1}{n + x}$ décroît vers 0 : critère des séries alternées, $|R_n(x)| \leq \frac{1}{n + 1 + x} \leq \frac{1}{n + 1}$, majorant indépendant de $x$ qui tend vers 0.`,
          ),
        },
        relierStep(
          7,
          'les séries de fonctions',
          'Associe chaque notion à ce qu’on vérifie.',
          relier(
            `${C4}_p1_q7`,
            'Relie chaque notion à ce qu’on vérifie.',
            [
              ['Convergence simple', 'Σ fn(x) converge pour chaque x'],
              ['Convergence absolue', 'Σ |fn(x)| converge pour chaque x'],
              ['Convergence uniforme', 'sup |Rn| tend vers 0'],
              ['Condition nécessaire de CU', 'sup |fn| tend vers 0'],
            ],
            'Une série de fonctions est une suite de fonctions : celle de ses sommes partielles.',
          ),
        ),
      ],
    }),
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C4}_p2`,
      order: 2,
      title: 'La convergence normale',
      summary: 'Définir la norme infinie et la convergence normale, appliquer le critère de Weierstrass et situer la convergence normale par rapport aux autres modes.',
      conceptExplanation: r`La convergence uniforme d’une série est souvent difficile à prouver directement, car le reste est rarement calculable. On utilise alors un critère plus fort et plus simple.

La **norme infinie** de $f_n$ sur $I$ est $\|f_n\|_\infty = \sup_{x \in I}|f_n(x)|$. La série $\sum f_n$ **converge normalement** sur $I$ si la **série numérique** $\sum \|f_n\|_\infty$ converge.

**Critère de Weierstrass** : s’il existe des nombres $\alpha_n$, **indépendants de $x$**, tels que $|f_n(x)| \leq \alpha_n$ pour tout $x \in I$ et que $\sum \alpha_n$ converge, alors $\sum f_n$ converge normalement sur $I$. Exemple : $\left|\frac{\sin(nx)}{n^2}\right| \leq \frac{1}{n^2}$, donc $\sum \frac{\sin(nx)}{n^2}$ converge normalement sur $\mathbb{R}$.

**Hiérarchie** : la convergence normale entraîne la convergence uniforme (car $|R_n(x)| \leq \sum_{k > n}\|f_k\|_\infty$, reste d’une série convergente) et la convergence absolue ; chacune entraîne la convergence simple. Les réciproques sont fausses : $\sum \frac{(-1)^n}{n + x}$ converge uniformément sur $[0, +\infty[$ (série alternée), mais $\|f_n\|_\infty = \frac{1}{n}$ et $\sum \frac{1}{n}$ diverge : pas de convergence normale.

Pour calculer $\|f_n\|_\infty$, on étudie les variations de $|f_n|$ sur $I$. Exemple : $f_n(x) = x e^{-nx}$ sur $[0, +\infty[$ a pour maximum $f_n\left(\frac{1}{n}\right) = \frac{1}{ne}$ ; $\sum \frac{1}{ne}$ diverge, donc pas de convergence normale sur $[0, +\infty[$. Sur $[a, +\infty[$ avec $a > 0$, pour $n \geq \frac{1}{a}$, $\|f_n\|_\infty = a e^{-na}$ et la série converge normalement.`,
      keyRule: r`CN : $\sum \|f_n\|_\infty$ converge (Weierstrass : $|f_n(x)| \leq \alpha_n$ indépendant de $x$, $\sum \alpha_n$ converge). CN ⇒ CU ⇒ CS et CN ⇒ CA ; réciproques fausses.`,
      workedExample: {
        title: 'Calculer la norme infinie',
        statement: r`Étudier la convergence normale de $\sum_{n \geq 1} \frac{x}{n^2 + x^2}$ sur $[0, +\infty[$ puis sur $[0, 1]$.`,
        methodSteps: [
          r`$f_n'(x) = \frac{n^2 - x^2}{(n^2 + x^2)^2}$ : maximum en $x = n$, $\|f_n\|_\infty = f_n(n) = \frac{1}{2n}$ sur $[0, +\infty[$.`,
          r`$\sum \frac{1}{2n}$ diverge : pas de convergence normale sur $[0, +\infty[$.`,
          r`Sur $[0, 1]$, $f_n$ est croissante (car $1 \leq n$) : $\|f_n\|_\infty = \frac{1}{n^2 + 1} \leq \frac{1}{n^2}$, série convergente.`,
        ],
        conclusion: r`Convergence normale sur $[0, 1]$ (et sur tout $[0, a]$), mais pas sur $[0, +\infty[$.`,
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Convergence normale',
          stepTitle: 'Sommer les normes infinies',
          paragraphText:
            r`• **Norme infinie** sur $I$ : $\|f_n\|_\infty = \sup_{x \in I}|f_n(x)|$.` + '\n' +
            r`• $\sum f_n$ **converge normalement** sur $I$ si la série de nombres $\sum \|f_n\|_\infty$ converge.` + '\n' +
            r`• On ramène l’étude à une **série numérique** à termes positifs.`,
          formula: { name: 'Convergence normale', formula: r`\sum_{n} \|f_n\|_\infty < +\infty, \qquad \|f_n\|_\infty = \sup_{x \in I}|f_n(x)|` },
          exercise: trou(
            `${C4}_p2_q1`,
            r`Une série de fonctions converge normalement si la série des ___ converge.`,
            ['normes infinies', 'dérivées', 'restes', 'termes en x = 0'],
            0,
            r`On somme les $\|f_n\|_\infty = \sup_I |f_n|$ : c’est une série de nombres positifs.`,
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Weierstrass',
          stepTitle: 'Le critère de Weierstrass',
          paragraphText:
            r`Si $|f_n(x)| \leq \alpha_n$ pour **tout** $x \in I$, avec $\sum \alpha_n$ convergente, alors CN sur $I$.` + '\n' +
            r`• Exemple : $\left|\frac{\cos(nx)}{n^3}\right| \leq \frac{1}{n^3}$ : CN sur $\mathbb{R}$.` + '\n' +
            r`• Le majorant ne doit pas dépendre de $x$.`,
          visualSchema: FIG.methodeCN,
          exercise: qcm(
            `${C4}_p2_q2`,
            r`Quel majorant prouve la convergence normale de $\sum_{n \geq 1} \frac{\sin(nx)}{n^2 + 1}$ sur $\mathbb{R}$ ?`,
            [r`$\frac{1}{n^2}$, terme d’une série de Riemann convergente`, r`$\frac{1}{n}$, terme de la série harmonique`, r`$\frac{x}{n^2}$`, r`$1$`],
            0,
            r`$\left|\frac{\sin(nx)}{n^2 + 1}\right| \leq \frac{1}{n^2 + 1} \leq \frac{1}{n^2}$, et $\sum \frac{1}{n^2}$ converge. Le majorant $\frac{1}{n}$ est juste, mais sa série diverge : il ne prouve rien.`,
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Hiérarchie',
          stepTitle: 'Normale ⇒ uniforme ⇒ simple',
          paragraphText:
            r`• CN ⇒ CU, car $|R_n(x)| \leq \sum_{k > n}\|f_k\|_\infty \to 0$.` + '\n' +
            r`• CN ⇒ CA, et CU ⇒ CS, CA ⇒ CS.` + '\n' +
            r`• La convergence normale est la plus forte, et souvent la plus facile à vérifier.`,
          visualSchema: FIG.modes,
          exercise: qcm(
            `${C4}_p2_q3`,
            r`Une série converge normalement sur $I$. Laquelle de ces affirmations peut être fausse ?`,
            ['La somme est dérivable sur I', 'La série converge uniformément sur I', 'La série converge absolument en chaque x de I', 'La série converge simplement sur I'],
            0,
            'La convergence normale entraîne CU, CA et CS. La dérivabilité de la somme demande des hypothèses sur les dérivées.',
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Réciproque',
          stepTitle: 'Uniforme sans être normale',
          paragraphText:
            r`$\sum_{n \geq 1} \frac{(-1)^n}{n + x}$ sur $[0, +\infty[$ :` + '\n' +
            r`• CU par le critère des séries alternées ($|R_n(x)| \leq \frac{1}{n + 1}$) ;` + '\n' +
            r`• mais $\|f_n\|_\infty = \frac{1}{n}$ et $\sum \frac{1}{n}$ diverge : **pas de CN**.`,
          exercise: vraiFaux(
            `${C4}_p2_q4`,
            'Vrai ou faux : une série de fonctions qui converge uniformément sur I converge forcément normalement sur I.',
            false,
            'Faux : la série des (−1)ⁿ / (n + x) converge uniformément sur [0, +∞[ sans converger normalement. Seule l’implication CN ⇒ CU est vraie.',
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Norme infinie',
          stepTitle: 'Calculer sup |fn| par une étude de fonction',
          paragraphText:
            r`Quand aucune majoration simple n’apparaît, on calcule $\|f_n\|_\infty$ :` + '\n' +
            r`• $f_n(x) = x e^{-nx}$ sur $[0, +\infty[$ : maximum en $\frac{1}{n}$, $\|f_n\|_\infty = \frac{1}{ne}$ ;` + '\n' +
            r`• $\sum \frac{1}{ne}$ diverge : pas de CN sur $[0, +\infty[$.`,
          exercise: qcm(
            `${C4}_p2_q5`,
            r`Pour $f_n(x) = x^2 e^{-nx}$ sur $[0, +\infty[$, le maximum est atteint en $x = \frac{2}{n}$ et vaut $\frac{4}{n^2e^2}$. Que conclure ?`,
            ['La série converge normalement sur [0, +∞[', 'La série ne converge pas normalement', 'La série diverge en x = 0', 'On ne peut rien conclure'],
            0,
            r`$\|f_n\|_\infty = \frac{4}{e^2 n^2}$ et $\sum \frac{1}{n^2}$ converge : la série converge normalement sur $[0, +\infty[$.`,
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'exemple',
          stepBadge: 'Exemple',
          stepTheme: 'Intervalle',
          stepTitle: 'Se placer sur un intervalle plus petit',
          paragraphText:
            r`Si la CN échoue sur $I$, on cherche des intervalles plus petits :` + '\n' +
            r`• $\sum \frac{1}{n^x}$ sur $[a, +\infty[$ avec $a > 1$ : $\left|\frac{1}{n^x}\right| \leq \frac{1}{n^a}$, CN ;` + '\n' +
            r`• sur $]1, +\infty[$ entier : $\|f_n\|_\infty = \frac{1}{n}$, pas de CN.`,
          exercise: qcm(
            `${C4}_p2_q6`,
            r`La série $\sum_{n \geq 1} \frac{1}{n^x}$ converge normalement sur lequel de ces intervalles ?`,
            [r`$[3, +\infty[$`, r`$]1, +\infty[$`, r`$[1, +\infty[$`, r`$]0, +\infty[$`],
            0,
            r`Sur $[3, +\infty[$, $\frac{1}{n^x} \leq \frac{1}{n^3}$ et $\sum \frac{1}{n^3}$ converge. Dès que l’intervalle s’approche de 1, le meilleur majorant est $\frac{1}{n}$ (ou plus), série divergente.`,
          ),
        },
        relierStep(
          7,
          'la convergence normale',
          'Associe chaque série à son mode de convergence.',
          relier(
            `${C4}_p2_q7`,
            'Relie chaque série à ce qu’on peut dire.',
            [
              ['Σ sin(nx) / n² sur ℝ', 'converge normalement'],
              ['Σ (−1)ⁿ / (n + x) sur [0, +∞[', 'CU mais pas CN'],
              ['Σ xⁿ sur ]−1, 1[', 'CS mais pas CU'],
              ['Critère de Weierstrass', 'majorant indépendant de x'],
            ],
            'La convergence normale est la plus forte : elle entraîne toutes les autres.',
          ),
        ),
      ],
    }),
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C4}_p3`,
      order: 3,
      title: 'Propriétés de la somme',
      summary: 'Utiliser la convergence uniforme ou normale pour obtenir la continuité de la somme, intervertir limites, intégrer et dériver terme à terme.',
      conceptExplanation: r`Les théorèmes du chapitre 3, appliqués aux sommes partielles $S_n$, donnent les propriétés de la somme $S = \sum f_n$.

**Continuité** : si les $f_n$ sont continues sur $I$ et si $\sum f_n$ converge uniformément sur $I$ (ou sur tout segment de $I$), alors $S$ est continue sur $I$. Exemple : $\zeta(x) = \sum_{n \geq 1} \frac{1}{n^x}$ converge normalement sur chaque $[a, +\infty[$ avec $a > 1$, donc $\zeta$ est continue sur $]1, +\infty[$.

**Interversion des limites** : si $\sum f_n$ converge uniformément au voisinage de $a$ et si chaque $f_n$ a une limite $\ell_n$ en $a$, alors $\sum \ell_n$ converge et $\lim_{x \to a} S(x) = \sum \ell_n$. Exemple : $\lim_{x \to +\infty}\zeta(x) = 1$ (seul le terme $n = 1$ ne tend pas vers 0).

**Intégration terme à terme** sur un segment : si les $f_n$ sont continues et $\sum f_n$ converge uniformément sur $[a, b]$, alors $\int_a^b S = \sum_{n} \int_a^b f_n$. Exemple : en intégrant $\sum t^n = \frac{1}{1 - t}$ sur $\left[0, \frac{1}{2}\right]$ (CN sur ce segment), on obtient $\ln 2 = \sum_{n \geq 0}\frac{1}{(n + 1)\,2^{n+1}}$.

**Dérivation terme à terme** : si les $f_n$ sont de classe $C^1$, si $\sum f_n$ converge simplement et si $\sum f_n'$ converge **uniformément** sur $I$ (ou sur tout segment), alors $S$ est de classe $C^1$ et $S' = \sum f_n'$. Exemple : $\sum x^n$ donne $\sum_{n \geq 1} n x^{n-1} = \frac{1}{(1 - x)^2}$ sur $]-1, 1[$.

Ces outils permettent de calculer des sommes célèbres, comme $\sum_{n \geq 1} \frac{1}{n^2} = \frac{\pi^2}{6}$ (obtenue avec les séries de Fourier).`,
      keyRule: r`CU de fonctions continues ⇒ $S$ continue. CU sur $[a, b]$ ⇒ $\int S = \sum \int f_n$. $\sum f_n$ CS et $\sum f_n'$ CU ⇒ $S' = \sum f_n'$.`,
      workedExample: {
        title: 'Dériver une série terme à terme',
        statement: r`Calculer $\sum_{n \geq 1} \frac{n}{3^n}$.`,
        methodSteps: [
          r`Sur $[-a, a]$ avec $a < 1$, $\sum x^n$ et $\sum n x^{n-1}$ convergent normalement ($n a^{n-1}$ est le terme d’une série convergente, par d’Alembert).`,
          r`On peut dériver terme à terme : $\sum_{n \geq 1} n x^{n-1} = \frac{1}{(1 - x)^2}$, donc $\sum_{n \geq 1} n x^n = \frac{x}{(1 - x)^2}$.`,
          r`En $x = \frac{1}{3}$ : $\frac{1/3}{(2/3)^2} = \frac{1}{3} \times \frac{9}{4} = \frac{3}{4}$.`,
        ],
        conclusion: r`$\sum_{n \geq 1} \frac{n}{3^n} = \frac{3}{4}$.`,
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Continuité',
          stepTitle: 'La somme d’une série uniformément convergente',
          paragraphText:
            r`Si les $f_n$ sont continues et $\sum f_n$ converge **uniformément** sur $I$ (ou sur tout segment de $I$), alors $S$ est continue sur $I$.` + '\n' +
            r`• Exemple : $\zeta(x) = \sum \frac{1}{n^x}$ est continue sur $]1, +\infty[$ (CN sur chaque $[a, +\infty[$, $a > 1$).`,
          visualSchema: FIG.grandsTheoremes,
          exercise: qcm(
            `${C4}_p3_q1`,
            r`Pourquoi $S(x) = \sum_{n \geq 1} \frac{\cos(nx)}{n^2}$ est-elle continue sur $\mathbb{R}$ ?`,
            ['Fonctions continues et convergence normale, donc uniforme, sur ℝ', 'Parce que chaque terme tend vers 0', 'Parce que la série converge simplement', 'Parce que cos est bornée'],
            0,
            r`$\left|\frac{\cos(nx)}{n^2}\right| \leq \frac{1}{n^2}$ : CN donc CU sur $\mathbb{R}$, et les termes sont continus. La convergence simple seule ne suffirait pas.`,
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Interversion des limites',
          stepTitle: 'Passer à la limite terme à terme',
          paragraphText:
            r`Si $\sum f_n$ converge uniformément au voisinage de $a$ et $f_n(x) \to \ell_n$ en $a$ :` + '\n' +
            r`• $\sum \ell_n$ converge et $\lim_{x \to a} S(x) = \sum \ell_n$.` + '\n' +
            r`• Exemple : $\frac{1}{n^x} \to 0$ en $+\infty$ pour $n \geq 2$, et vaut 1 pour $n = 1$ : $\zeta(x) \to 1$.`,
          exercise: qcm(
            `${C4}_p3_q2`,
            r`La série $\sum_{n \geq 0} \frac{e^{-nx}}{2^n}$ converge normalement sur $[0, +\infty[$. Que vaut la limite de sa somme quand $x \to +\infty$ ?`,
            [r`$1$`, r`$0$`, r`$2$`, r`$+\infty$`],
            0,
            r`Chaque terme tend vers 0 sauf celui de rang $n = 0$, qui vaut 1 : la limite est $1 + 0 + 0 + \dots = 1$.`,
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Intégration',
          stepTitle: 'Intégrer terme à terme sur un segment',
          paragraphText:
            r`Si les $f_n$ sont continues et $\sum f_n$ converge uniformément sur $[a, b]$ : $\int_a^b \sum f_n = \sum \int_a^b f_n$.` + '\n' +
            r`• Exemple : sur $[0, x]$ avec $|x| < 1$, $\sum t^n$ converge normalement ;` + '\n' +
            r`• d’où $-\ln(1 - x) = \sum_{n \geq 0}\frac{x^{n+1}}{n + 1}$.`,
          formula: { name: 'Intégration terme à terme', formula: r`\int_a^b \sum_{n=0}^{+\infty} f_n(t)\,dt = \sum_{n=0}^{+\infty}\int_a^b f_n(t)\,dt` },
          exercise: qcm(
            `${C4}_p3_q3`,
            r`En intégrant $\sum_{n \geq 0} (-1)^n t^n = \frac{1}{1 + t}$ sur $[0, x]$ ($|x| < 1$), quelle série obtient-on pour $\ln(1 + x)$ ?`,
            [r`$\sum_{n \geq 0} (-1)^n \frac{x^{n+1}}{n + 1}$`, r`$\sum_{n \geq 0} \frac{x^{n+1}}{n + 1}$`, r`$\sum_{n \geq 0} (-1)^n x^n$`, r`$\sum_{n \geq 1} n x^{n-1}$`],
            0,
            r`$\int_0^x (-1)^n t^n\,dt = (-1)^n\frac{x^{n+1}}{n + 1}$ : $\ln(1 + x) = x - \frac{x^2}{2} + \frac{x^3}{3} - \dots$`,
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Dérivation',
          stepTitle: 'Dériver terme à terme',
          paragraphText:
            r`Si les $f_n$ sont $C^1$, $\sum f_n$ converge simplement et $\sum f_n'$ converge **uniformément** sur $I$ (ou sur tout segment), alors $S$ est $C^1$ et $S' = \sum f_n'$.` + '\n' +
            r`• Exemple : $\sum_{n \geq 1} n x^{n-1} = \frac{1}{(1 - x)^2}$ sur $]-1, 1[$.`,
          exercise: qcm(
            `${C4}_p3_q4`,
            r`Sachant que $\sum_{n \geq 1} n x^n = \frac{x}{(1 - x)^2}$ pour $|x| < 1$, que vaut $\sum_{n \geq 1} \frac{n}{2^n}$ ?`,
            [r`$2$`, r`$1$`, r`$4$`, r`$\frac{1}{2}$`],
            0,
            r`En $x = \frac{1}{2}$ : $\frac{1/2}{(1/2)^2} = \frac{1/2}{1/4} = 2$.`,
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Hypothèse sur les dérivées',
          stepTitle: 'La CU de la série ne suffit pas pour dériver',
          paragraphText:
            r`• $\sum \frac{\sin(nx)}{n^2}$ converge normalement sur $\mathbb{R}$ : sa somme est continue.` + '\n' +
            r`• Mais la série dérivée $\sum \frac{\cos(nx)}{n}$ ne converge pas normalement, et diverge même en $x = 0$.` + '\n' +
            r`On vérifie toujours la convergence uniforme de $\sum f_n'$.`,
          exercise: vraiFaux(
            `${C4}_p3_q5`,
            r`Vrai ou faux : si $\sum f_n$ converge normalement sur $\mathbb{R}$ et si les $f_n$ sont dérivables, alors on peut toujours dériver la somme terme à terme.`,
            false,
            r`Faux : il faut la convergence uniforme de la série des dérivées. Pour $\sum \frac{\sin(nx)}{n^2}$, la série dérivée $\sum \frac{\cos(nx)}{n}$ diverge en 0.`,
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'exemple',
          stepBadge: 'Exemple',
          stepTheme: 'Somme célèbre',
          stepTitle: 'Calculer une somme numérique avec une série de fonctions',
          paragraphText:
            r`On choisit une série de fonctions connue, puis on évalue en un point :` + '\n' +
            r`• $-\ln(1 - x) = \sum_{n \geq 1}\frac{x^n}{n}$, en $x = \frac{1}{2}$ : $\sum_{n \geq 1}\frac{1}{n\,2^n} = \ln 2$ ;` + '\n' +
            r`• autre somme célèbre : $\sum_{n \geq 1} \frac{1}{n^2} = \frac{\pi^2}{6}$.`,
          exercise: qcm(
            `${C4}_p3_q6`,
            r`Avec $-\ln(1 - x) = \sum_{n \geq 1}\frac{x^n}{n}$ pour $|x| < 1$, que vaut $\sum_{n \geq 1}\frac{1}{n\,3^n}$ ?`,
            [r`$\ln\frac{3}{2}$`, r`$\ln 3$`, r`$\ln\frac{2}{3}$`, r`$\frac{1}{3}$`],
            0,
            r`En $x = \frac{1}{3}$ : $-\ln\left(1 - \frac{1}{3}\right) = -\ln\frac{2}{3} = \ln\frac{3}{2}$.`,
          ),
        },
        relierStep(
          7,
          'les propriétés de la somme',
          'Associe chaque opération à l’hypothèse qu’elle demande.',
          relier(
            `${C4}_p3_q7`,
            'Relie chaque opération à son hypothèse.',
            [
              ['Continuité de la somme', 'fn continues et CU'],
              ['Intégration terme à terme', 'CU sur un segment [a, b]'],
              ['Dérivation terme à terme', 'CU de la série des dérivées'],
              ['Limite terme à terme en a', 'CU au voisinage de a'],
            ],
            'La convergence normale est le moyen le plus simple d’obtenir la convergence uniforme demandée.',
          ),
        ),
      ],
    }),
  ],
};
