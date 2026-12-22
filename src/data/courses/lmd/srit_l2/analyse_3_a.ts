import type { CurriculumChapter } from '../../../../lib/curriculum/types';
import { makePoint, qcm, relier, relierStep, trou, vraiFaux } from '../entd_l2/_helpers';
import { chaines, courbe, processus, relation } from './_figures';

const r = String.raw;
const C1 = 'lmd_srit_l2_analyse_3_ch1';
const C2 = 'lmd_srit_l2_analyse_3_ch2';
const SOURCE = 'SRIT L2 — Analyse 3 (suites de fonctions et séries)';

const FIG = {
  // ---- Chapitre 1 ----
  aire: courbe(
    'Une aire infinie peut être finie',
    'L’aire sous e^(−t) de 0 à x vaut 1 − e^(−x) : elle tend vers 1 quand x tend vers +∞.',
    {
      xMin: 0, xMax: 6, yMin: 0, yMax: 1.2, xStep: 1, yStep: 0.2, xLabel: 't', yLabel: 'y',
      curves: [{ label: 'y = e^(−t)', color: 'blue', pieces: [{ expr: 'exp(-x)', from: 0, to: 6 }] }],
      verticalLines: [{ x: 4, label: 'x', color: 'violet' }],
    },
  ),
  bornes: chaines(
    'Où se trouve le problème ?',
    'On repère chaque borne « impropre » : infinie, ou où la fonction n’est pas définie.',
    ['Intégrale', 'Borne à étudier', 'Nature'],
    [
      ['∫ de 0 à +∞ de e^(−t)', '+∞', 'converge, vaut 1'],
      ['∫ de 0 à 1 de 1 / √t', '0', 'converge, vaut 2'],
      ['∫ de −∞ à +∞\nde 1 / (1 + t²)', '−∞ et +∞,\nséparément', 'converge, vaut π'],
      ['∫ de 0 à 1 de t ln t', '0 : prolongeable', 'fausse impropre,\nvaut − 1/4'],
    ],
    ['blue', 'violet', 'green'],
  ),
  riemann: courbe(
    'Les fonctions de Riemann en +∞',
    'Au-delà de 1, 1/t² décroît assez vite (aire finie, égale à 1) ; 1/t trop lentement (aire infinie).',
    {
      xMin: 0, xMax: 8, yMin: 0, yMax: 1.5, xStep: 1, yStep: 0.25, xLabel: 't', yLabel: 'y',
      curves: [
        { label: '1/t (diverge)', color: 'orange', pieces: [{ expr: '1/x', from: 0.67, to: 8 }] },
        { label: '1/t² (converge)', color: 'blue', pieces: [{ expr: '1/x^2', from: 0.82, to: 8 }] },
      ],
      verticalLines: [{ x: 1, color: 'slate' }],
    },
  ),
  reference: relation(
    'Les intégrales de référence',
    'Riemann : tout se joue sur la comparaison de α avec 1, dans un sens différent en 0 et en +∞.',
    ['Intégrale', 'Converge si et seulement si'],
    [
      ['∫ de 1 à +∞ de dt / t^α', 'α > 1'],
      ['∫ de 0 à 1 de dt / t^α', 'α < 1'],
      ['∫ de 0 à +∞ de e^(−at) dt', 'a > 0 (vaut 1/a)'],
      ['∫ de 2 à +∞ de dt / (t^α (ln t)^β)', 'α > 1, ou α = 1 et β > 1'],
    ],
  ),
  methode: processus('Étudier la nature d’une intégrale', 'D’abord les bornes, ensuite la valeur absolue, enfin une comparaison avec une référence.', {
    direction: 'vertical',
    steps: [
      { label: '1. Repérer les bornes impropres (couper avec Chasles)', kind: 'start', color: 'blue' },
      { label: '2. Fausse impropre ? (fonction prolongeable par continuité)', kind: 'process', color: 'violet' },
      { label: '3. Étudier |f| : équivalent, comparaison avec Riemann ou e^(−t)', kind: 'process', color: 'orange' },
      { label: '4. Sinon : intégration par parties (semi-convergence)', kind: 'end', color: 'green' },
    ],
  }),
  sinc: courbe(
    'La fonction sin t / t',
    'Ses arches positives et négatives se compensent : l’intégrale converge (vers π/2 depuis 0) sans converger absolument.',
    {
      xMin: 0, xMax: 20, yMin: -0.4, yMax: 1.1, xStep: 3.14, yStep: 0.2, xLabel: 't', yLabel: 'y',
      curves: [{ label: 'sin t / t', color: 'blue', pieces: [{ expr: 'sin(x)/x', from: 0.05, to: 20 }] }],
    },
  ),

  // ---- Chapitre 2 ----
  partielles: relation(
    'Sommes partielles de deux séries célèbres',
    'La série harmonique croît sans limite (comme ln n) ; la série des 1/n² se stabilise vers π²/6 ≈ 1,6449.',
    ['n', 'Somme des 1/k (k ≤ n)', 'Somme des 1/k² (k ≤ n)'],
    [
      ['10', '2,929', '1,5498'],
      ['100', '5,187', '1,6350'],
      ['1 000', '7,485', '1,6439'],
      ['+∞', 'diverge', 'π²/6 ≈ 1,6449'],
    ],
  ),
  geometrique: chaines(
    'Les séries de référence',
    'Géométriques et de Riemann : les deux familles auxquelles on compare presque tout.',
    ['Série', 'Converge si', 'Somme'],
    [
      ['Géométrique\nΣ qⁿ (n ≥ 0)', '|q| < 1', '1 / (1 − q)'],
      ['Riemann\nΣ 1/n^α (n ≥ 1)', 'α > 1', 'π²/6 pour α = 2'],
      ['Télescopique\nΣ (a(n) − a(n+1))', 'a(n) a une limite L', 'a(0) − L'],
    ],
    ['blue', 'green', 'violet'],
  ),
  serieIntegrale: courbe(
    'Comparer une série et une intégrale',
    'Pour f positive décroissante, la somme des f(k) est encadrée par des intégrales de f : même nature.',
    {
      xMin: 0, xMax: 8, yMin: 0, yMax: 1.2, xStep: 1, yStep: 0.2, xLabel: 't', yLabel: 'y',
      curves: [{ label: 'f(t) = 1/t', color: 'blue', pieces: [{ expr: '1/x', from: 0.85, to: 8 }] }],
      points: [
        { x: 1, y: 1, label: 'f(1)', color: 'orange' },
        { x: 2, y: 0.5, label: 'f(2)', color: 'orange' },
        { x: 3, y: 0.333, label: 'f(3)', color: 'orange' },
        { x: 4, y: 0.25, color: 'orange' },
        { x: 5, y: 0.2, color: 'orange' },
        { x: 6, y: 0.167, color: 'orange' },
        { x: 7, y: 0.143, color: 'orange' },
      ],
    },
  ),
  regles: chaines(
    'Règles de d’Alembert et de Cauchy',
    'On calcule une limite ℓ ; ℓ = 1 ne permet pas de conclure.',
    ['Règle', 'On calcule', 'ℓ < 1', 'ℓ > 1'],
    [
      ['d’Alembert', 'u(n+1) / u(n) → ℓ', 'converge', 'diverge'],
      ['Cauchy', 'racine n-ième\nde u(n) → ℓ', 'converge', 'diverge'],
    ],
    ['slate', 'blue', 'green', 'orange'],
  ),
  alternee: courbe(
    'Les sommes partielles d’une série alternée',
    'Pour la somme des (−1)^(n+1)/n, les sommes partielles oscillent autour de ln 2 ≈ 0,693 en se resserrant.',
    {
      xMin: 0, xMax: 9, yMin: 0.3, yMax: 1.1, xStep: 1, yStep: 0.1, xLabel: 'n', yLabel: 'S(n)',
      curves: [{ label: 'ln 2', color: 'green', pieces: [{ expr: '0.6931', from: 0, to: 9 }] }],
      points: [
        { x: 1, y: 1, label: 'S1 = 1', color: 'blue' },
        { x: 2, y: 0.5, label: 'S2 = 0,5', color: 'blue' },
        { x: 3, y: 0.8333, color: 'blue' },
        { x: 4, y: 0.5833, color: 'blue' },
        { x: 5, y: 0.7833, color: 'blue' },
        { x: 6, y: 0.6167, color: 'blue' },
        { x: 7, y: 0.7595, color: 'blue' },
        { x: 8, y: 0.6345, color: 'blue' },
      ],
    },
  ),
  methodeSeries: processus('Étudier la nature d’une série', 'L’ordre des questions évite la plupart des erreurs.', {
    direction: 'vertical',
    steps: [
      { label: '1. Le terme général tend-il vers 0 ? Sinon : divergence grossière', kind: 'start', color: 'blue' },
      { label: '2. Absolue convergence : équivalent, Riemann, d’Alembert, Cauchy', kind: 'process', color: 'violet' },
      { label: '3. Sinon : série alternée (critère spécial) ou développement limité', kind: 'process', color: 'orange' },
      { label: '4. Pour la somme : géométrique, télescopique, éléments simples', kind: 'end', color: 'green' },
    ],
  }),
};

export const ANALYSE3_CH1: CurriculumChapter = {
  id: C1,
  subjectId: 'lmd_analyse_3',
  gradeLevel: 'lmd_srit_l2',
  order: 1,
  title: 'Chapitre 1 — Les intégrales généralisées',
  summary:
    'Définir la convergence d’une intégrale sur un intervalle non borné ou pour une fonction non bornée, la calculer (primitives, parties, changement de variable), étudier sa nature par comparaison avec les intégrales de référence, et distinguer convergence absolue et semi-convergence.',
  contentVersion: 2,
  source: `${SOURCE}, chapitre 1`,
  points: [
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C1}_p1`,
      order: 1,
      title: 'Définition et premiers exemples',
      summary: 'Définir une intégrale généralisée par une limite, traiter une ou deux bornes impropres et reconnaître une fausse intégrale généralisée.',
      conceptExplanation: r`On sait intégrer une fonction continue sur un segment $[a, b]$. On veut donner un sens à des intégrales comme $\int_0^{+\infty} e^{-t}\,dt$ (intervalle non borné) ou $\int_0^1 \frac{dt}{\sqrt{t}}$ (fonction non bornée près de 0).

Une fonction est **localement intégrable** sur un intervalle si elle est intégrable sur tout segment inclus dedans ; c’est le cas de toute fonction continue. Pour $f$ localement intégrable sur $[a, b[$ (avec $b$ fini ou $+\infty$), on dit que $\int_a^b f(t)\,dt$ **converge** si $\lim_{x \to b} \int_a^x f(t)\,dt$ existe et est **finie** ; cette limite est alors la valeur de l’intégrale. Sinon, l’intégrale **diverge**. Même définition en la borne $a$ pour un intervalle $]a, b]$.

Exemples : $\int_0^x e^{-t}\,dt = 1 - e^{-x} \to 1$, donc $\int_0^{+\infty} e^{-t}\,dt = 1$ ; $\int_x^1 \frac{dt}{\sqrt{t}} = 2 - 2\sqrt{x} \to 2$, donc $\int_0^1 \frac{dt}{\sqrt{t}} = 2$.

Si les **deux** bornes posent problème, on coupe en un point $c$ (relation de Chasles) et on exige que **les deux** morceaux convergent : $\int_{-\infty}^{+\infty} \frac{dt}{1 + t^2} = \frac{\pi}{2} + \frac{\pi}{2} = \pi$. Attention : $\int_{-x}^{x} t\,dt = 0$ pour tout $x$, mais $\int_{-\infty}^{+\infty} t\,dt$ diverge, car $\int_0^{+\infty} t\,dt$ diverge.

Enfin, si $f$ est continue sur $[a, b[$ avec $b$ **fini** et admet une limite finie en $b$, elle se prolonge par continuité : l’intégrale converge, c’est une **fausse intégrale généralisée** (exemple : $\int_0^1 t\ln t\,dt = -\frac{1}{4}$).`,
      keyRule: r`$\int_a^b f$ converge si $\lim_{x \to b}\int_a^x f$ existe et est finie. Deux bornes impropres : couper avec Chasles, les deux morceaux doivent converger séparément.`,
      workedExample: {
        title: 'Une intégrale sur un intervalle non borné',
        statement: r`Étudier la nature de $\int_1^{+\infty} \frac{dt}{t(t+1)}$ et calculer sa valeur.`,
        methodSteps: [
          r`La fonction est continue sur $[1, +\infty[$ : seule la borne $+\infty$ pose problème.`,
          r`Décomposition : $\frac{1}{t(t+1)} = \frac{1}{t} - \frac{1}{t+1}$, d’où $\int_1^x \frac{dt}{t(t+1)} = \left[\ln\frac{t}{t+1}\right]_1^x = \ln\frac{x}{x+1} + \ln 2$.`,
          r`Quand $x \to +\infty$, $\ln\frac{x}{x+1} \to 0$ : la limite vaut $\ln 2$.`,
        ],
        conclusion: r`L’intégrale converge et vaut $\ln 2 \approx 0{,}693$.`,
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Intégrale généralisée',
          stepTitle: 'Une intégrale définie par une limite',
          paragraphText:
            r`Pour $f$ localement intégrable sur $[a, b[$ :` + '\n' +
            r`• $\int_a^b f(t)\,dt$ **converge** si $\lim_{x \to b} \int_a^x f(t)\,dt$ existe et est **finie** ;` + '\n' +
            r`• sinon, elle **diverge**.` + '\n' +
            r`Exemple : $\int_0^x e^{-t}\,dt = 1 - e^{-x} \to 1$, donc $\int_0^{+\infty} e^{-t}\,dt = 1$.`,
          visualSchema: FIG.aire,
          exercise: trou(
            `${C1}_p1_q1`,
            'Une intégrale généralisée converge lorsque la limite de l’intégrale partielle existe et est ___.',
            ['finie', 'nulle', 'positive', 'infinie'],
            0,
            'Il faut une limite finie : si l’intégrale partielle tend vers +∞ ou n’a pas de limite, l’intégrale diverge.',
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'exemple',
          stepBadge: 'Exemple',
          stepTheme: 'Borne infinie',
          stepTitle: 'Calculer une intégrale en +∞',
          paragraphText:
            r`Méthode : calculer $\int_a^x f(t)\,dt$ pour $x$ fixé, puis faire tendre $x$ vers la borne.` + '\n' +
            r`• $\int_0^{+\infty} e^{-t}\,dt = \lim_{x \to +\infty}(1 - e^{-x}) = 1$.` + '\n' +
            r`• $\int_0^{+\infty} \frac{dt}{1 + t^2} = \lim_{x \to +\infty} \arctan x = \frac{\pi}{2}$.`,
          exercise: qcm(
            `${C1}_p1_q2`,
            r`Que vaut $\int_0^{+\infty} e^{-2t}\,dt$ ?`,
            [r`$\frac{1}{2}$`, r`$2$`, r`$1$`, r`Elle diverge`],
            0,
            r`$\int_0^x e^{-2t}\,dt = \frac{1 - e^{-2x}}{2} \to \frac{1}{2}$ quand $x \to +\infty$.`,
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'exemple',
          stepBadge: 'Exemple',
          stepTheme: 'Fonction non bornée',
          stepTitle: 'Une borne finie où la fonction explose',
          paragraphText:
            r`$t \mapsto \frac{1}{\sqrt{t}}$ est continue sur $]0, 1]$ mais tend vers $+\infty$ en 0.` + '\n' +
            r`• $\int_x^1 \frac{dt}{\sqrt{t}} = \left[2\sqrt{t}\right]_x^1 = 2 - 2\sqrt{x} \to 2$ quand $x \to 0^+$.` + '\n' +
            r`• Donc $\int_0^1 \frac{dt}{\sqrt{t}} = 2$ : une fonction non bornée peut avoir une intégrale finie.`,
          visualSchema: FIG.bornes,
          exercise: qcm(
            `${C1}_p1_q3`,
            r`Que vaut $\int_0^4 \frac{dt}{\sqrt{t}}$ ?`,
            [r`$4$`, r`$2$`, r`$8$`, r`Elle diverge`],
            0,
            r`$\int_x^4 \frac{dt}{\sqrt{t}} = 2\sqrt{4} - 2\sqrt{x} = 4 - 2\sqrt{x} \to 4$ quand $x \to 0^+$.`,
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Deux bornes',
          stepTitle: 'Les deux morceaux doivent converger séparément',
          paragraphText:
            r`Sur $]-\infty, +\infty[$, on coupe en $c$ : $\int_{-\infty}^{+\infty} f = \int_{-\infty}^{c} f + \int_{c}^{+\infty} f$, et il faut que **chacune** converge.` + '\n' +
            r`• Calculer $\lim_{x \to +\infty}\int_{-x}^{x} f$ ne suffit **pas** : pour $f(t) = t$, cette limite vaut 0 alors que $\int_0^{+\infty} t\,dt$ diverge.`,
          exercise: vraiFaux(
            `${C1}_p1_q4`,
            r`Vrai ou faux : comme $\int_{-x}^{x} t^3\,dt = 0$ pour tout $x > 0$, l’intégrale $\int_{-\infty}^{+\infty} t^3\,dt$ converge et vaut 0.`,
            false,
            r`Faux : $\int_0^{x} t^3\,dt = \frac{x^4}{4} \to +\infty$, donc $\int_0^{+\infty} t^3\,dt$ diverge, et l’intégrale sur $\mathbb{R}$ diverge. La symétrie ne compense pas une divergence.`,
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Fausse impropre',
          stepTitle: 'Une fonction prolongeable par continuité',
          paragraphText:
            r`Si $f$ est continue sur $[a, b[$, $b$ **fini**, et a une limite finie en $b$, on la prolonge par continuité :` + '\n' +
            r`• l’intégrale converge, c’est une **fausse intégrale généralisée** ;` + '\n' +
            r`• exemple : $t \ln t \to 0$ en $0^+$, donc $\int_0^1 t\ln t\,dt$ converge (elle vaut $-\frac{1}{4}$).`,
          exercise: qcm(
            `${C1}_p1_q5`,
            r`Pourquoi l’intégrale $\int_0^1 \frac{\sin t}{t}\,dt$ converge-t-elle ?`,
            ['Car sin t / t tend vers 1 en 0 : la fonction se prolonge par continuité', 'Car sin t / t tend vers +∞ en 0', 'Car sin t est bornée sur [0, 1]', 'Elle diverge'],
            0,
            r`$\frac{\sin t}{t} \to 1$ quand $t \to 0$ : on prolonge par la valeur 1, la fonction devient continue sur le segment $[0, 1]$. C’est une fausse intégrale généralisée.`,
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Linéarité et Chasles',
          stepTitle: 'Les propriétés de l’intégrale restent vraies',
          paragraphText:
            r`Pour des intégrales **convergentes** :` + '\n' +
            r`• **linéarité** : $\int_a^b (\alpha f + \beta g) = \alpha\int_a^b f + \beta\int_a^b g$ ;` + '\n' +
            r`• **Chasles** : $\int_a^b f = \int_a^c f + \int_c^b f$ ;` + '\n' +
            r`• **positivité** : si $f \geq 0$, alors $\int_a^b f \geq 0$.`,
          exercise: qcm(
            `${C1}_p1_q6`,
            r`Que vaut $\int_2^{+\infty} \frac{dt}{t^2}$ ?`,
            [r`$\frac{1}{2}$`, r`$\frac{1}{4}$`, r`$2$`, r`Elle diverge`],
            0,
            r`$\int_2^x \frac{dt}{t^2} = \left[-\frac{1}{t}\right]_2^x = \frac{1}{2} - \frac{1}{x} \to \frac{1}{2}$.`,
          ),
        },
        relierStep(
          7,
          'les intégrales généralisées',
          'Associe chaque intégrale à sa valeur.',
          relier(
            `${C1}_p1_q7`,
            'Relie chaque intégrale à sa valeur.',
            [
              ['∫ de 0 à +∞ de e^(−t) dt', '1'],
              ['∫ de 0 à 1 de dt / √t', '2'],
              ['∫ de −∞ à +∞ de dt / (1 + t²)', 'π'],
              ['∫ de 0 à 1 de t ln t dt', '− 1/4'],
            ],
            'Chaque valeur s’obtient comme limite d’une intégrale sur un segment.',
          ),
        ),
      ],
    }),
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C1}_p2`,
      order: 2,
      title: 'Calculer une intégrale généralisée',
      summary: 'Utiliser les primitives, l’intégration par parties et le changement de variable sur un intervalle ouvert, en contrôlant les limites.',
      conceptExplanation: r`**Primitives.** Si $F$ est une primitive de $f$ continue sur $]a, b[$, alors $\int_a^b f$ converge si et seulement si $F$ a des limites finies en $a^+$ et en $b^-$, et $\int_a^b f = \lim_{b^-} F - \lim_{a^+} F$. Exemple : $\int_0^1 \frac{2\ln x}{x}\,dx = \left[(\ln x)^2\right]_0^1$ diverge car $(\ln x)^2 \to +\infty$ en $0^+$.

**Intégration par parties.** Pour $u$, $v$ de classe $C^1$ sur $]a, b[$ telles que $uv$ ait des limites **finies** aux bornes, $\int_a^b u v'$ et $\int_a^b u' v$ sont de même nature et $\int_a^b u v' = [uv]_a^b - \int_a^b u' v$. On vérifie toujours les limites du crochet ; en cas de doute, on travaille sur un segment $[a, x]$ puis on passe à la limite. Exemple : $\int_0^{+\infty} t e^{-t}\,dt = \left[-te^{-t}\right]_0^{+\infty} + \int_0^{+\infty} e^{-t}\,dt = 0 + 1 = 1$.

**Changement de variable.** Si $\varphi$ est une bijection de classe $C^1$ strictement monotone de $]\alpha, \beta[$ sur $]a, b[$, alors $\int_a^b f(t)\,dt$ et $\int_\alpha^\beta f(\varphi(u))\varphi'(u)\,du$ sont de même nature et égales. Exemple : avec $t = u^2$, $\int_0^{+\infty} e^{-\sqrt{t}}\,dt = \int_0^{+\infty} 2u e^{-u}\,du = 2$.`,
      keyRule: r`Primitive : limites finies aux deux bornes. Parties : le crochet $[uv]$ doit avoir des limites finies. Changement de variable : bijection $C^1$ strictement monotone, la nature est conservée.`,
      workedExample: {
        title: 'Intégration par parties sur ]0, 1]',
        statement: r`Calculer $\int_0^1 \ln t\,dt$.`,
        methodSteps: [
          r`Sur $[x, 1]$ avec $0 < x < 1$, on pose $u = \ln t$, $v' = 1$ : $u' = \frac{1}{t}$, $v = t$.`,
          r`$\int_x^1 \ln t\,dt = \left[t\ln t\right]_x^1 - \int_x^1 1\,dt = -x\ln x - (1 - x)$.`,
          r`Quand $x \to 0^+$, $x\ln x \to 0$ : la limite vaut $-1$.`,
        ],
        conclusion: r`$\int_0^1 \ln t\,dt = -1$ : l’intégrale converge bien que $\ln t \to -\infty$ en 0.`,
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Primitives',
          stepTitle: 'Utiliser une primitive et ses limites',
          paragraphText:
            r`Si $F' = f$ sur $]a, b[$ :` + '\n' +
            r`• l’intégrale converge si et seulement si $F$ a une limite **finie** en $a^+$ et en $b^-$ ;` + '\n' +
            r`• alors $\int_a^b f = \lim_{b^-} F - \lim_{a^+} F$.` + '\n' +
            r`Exemple : $\int_0^1 \frac{2\ln x}{x}\,dx$ diverge car $(\ln x)^2 \to +\infty$ en $0^+$.`,
          exercise: qcm(
            `${C1}_p2_q1`,
            r`Sachant que $-\frac{1}{4(1 + t^2)^2}$ est une primitive de $\frac{t}{(1 + t^2)^3}$, que vaut $\int_0^{+\infty} \frac{t}{(1 + t^2)^3}\,dt$ ?`,
            [r`$\frac{1}{4}$`, r`$-\frac{1}{4}$`, r`$1$`, r`Elle diverge`],
            0,
            r`La primitive tend vers 0 en $+\infty$ et vaut $-\frac{1}{4}$ en 0 : $0 - \left(-\frac{1}{4}\right) = \frac{1}{4}$.`,
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Intégration par parties',
          stepTitle: 'Parties avec un crochet aux limites finies',
          paragraphText:
            r`$\int_a^b u v' = [uv]_a^b - \int_a^b u' v$, si $uv$ a des limites **finies** aux bornes.` + '\n' +
            r`• Exemple : $\int_0^{+\infty} t e^{-t}\,dt = \left[-te^{-t}\right]_0^{+\infty} + \int_0^{+\infty} e^{-t}\,dt = 0 + 1 = 1$.` + '\n' +
            r`• On utilise $t^k e^{-t} \to 0$ en $+\infty$ (croissances comparées).`,
          formula: { name: 'Intégration par parties', formula: r`\int_a^b u(t)v'(t)\,dt = \Big[u v\Big]_a^b - \int_a^b u'(t)v(t)\,dt` },
          exercise: qcm(
            `${C1}_p2_q2`,
            r`Que vaut $\int_0^{+\infty} t e^{-2t}\,dt$ ?`,
            [r`$\frac{1}{4}$`, r`$\frac{1}{2}$`, r`$1$`, r`$2$`],
            0,
            r`Parties avec $u = t$, $v' = e^{-2t}$ : $\left[-\frac{t e^{-2t}}{2}\right]_0^{+\infty} + \frac{1}{2}\int_0^{+\infty} e^{-2t}\,dt = 0 + \frac{1}{2} \times \frac{1}{2} = \frac{1}{4}$.`,
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Changement de variable',
          stepTitle: 'Changer de variable sans changer la nature',
          paragraphText:
            r`Avec $t = \varphi(u)$, $\varphi$ bijection $C^1$ strictement monotone de $]\alpha, \beta[$ sur $]a, b[$ :` + '\n' +
            r`$\int_a^b f(t)\,dt = \int_\alpha^\beta f(\varphi(u))\,\varphi'(u)\,du$, les deux intégrales ayant la même nature.` + '\n' +
            r`• Exemple : $t = u^2$ transforme $\int_0^{+\infty} \frac{e^{-\sqrt{t}}}{\sqrt{t}}\,dt$ en $\int_0^{+\infty} 2e^{-u}\,du = 2$.`,
          exercise: qcm(
            `${C1}_p2_q3`,
            r`À l’aide du changement de variable $t = u^2$ ($u > 0$), calculer $\int_0^{+\infty} e^{-\sqrt{t}}\,dt$.`,
            [r`$2$`, r`$1$`, r`$\frac{1}{2}$`, r`Elle diverge`],
            0,
            r`$dt = 2u\,du$ : l’intégrale devient $\int_0^{+\infty} 2u e^{-u}\,du = 2 \times 1 = 2$ (en utilisant $\int_0^{+\infty} u e^{-u}\,du = 1$).`,
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Crochets divergents',
          stepTitle: 'Ne pas séparer deux termes divergents',
          paragraphText:
            r`• Écrire $\int_a^b (f - g) = \int_a^b f - \int_a^b g$ suppose que les **deux** intégrales convergent.` + '\n' +
            r`• De même, une intégration par parties avec un crochet infini n’a pas de sens.` + '\n' +
            r`• Méthode sûre : calculer sur un segment $[a, x]$, regrouper, **puis** passer à la limite.`,
          exercise: vraiFaux(
            `${C1}_p2_q4`,
            r`Vrai ou faux : on peut écrire $\int_1^{+\infty}\left(\frac{1}{t} - \frac{1}{t+1}\right)dt = \int_1^{+\infty}\frac{dt}{t} - \int_1^{+\infty}\frac{dt}{t+1}$.`,
            false,
            r`Faux : les deux intégrales de droite divergent, la différence « $\infty - \infty$ » n’a pas de sens. Sur $[1, x]$ on regroupe : $\ln\frac{x}{x+1} + \ln 2 \to \ln 2$, et l’intégrale de gauche converge.`,
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'exemple',
          stepBadge: 'Exemple',
          stepTheme: 'Logarithme',
          stepTitle: 'Intégrer le logarithme près de 0',
          paragraphText:
            r`Une primitive de $\ln t$ est $t\ln t - t$, et $t\ln t \to 0$ en $0^+$.` + '\n' +
            r`• $\int_0^1 \ln t\,dt = (1\ln 1 - 1) - \lim_{x \to 0^+}(x\ln x - x) = -1$.` + '\n' +
            r`• De même $\int_0^1 t\ln t\,dt = -\frac{1}{4}$ (par parties).`,
          exercise: qcm(
            `${C1}_p2_q5`,
            r`Une primitive de $\ln t$ est $t\ln t - t$. Que vaut $\int_0^{e} \ln t\,dt$ ?`,
            [r`$0$`, r`$-1$`, r`$e$`, r`Elle diverge`],
            0,
            r`$(e\ln e - e) - \lim_{x \to 0^+}(x\ln x - x) = (e - e) - 0 = 0$ : les aires négative (sur $]0, 1[$) et positive (sur $]1, e[$) se compensent.`,
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'exemple',
          stepBadge: 'Exemple',
          stepTheme: 'Divergence',
          stepTitle: 'Reconnaître une divergence par la primitive',
          paragraphText:
            r`Si une primitive tend vers $\pm\infty$ en une borne, l’intégrale diverge.` + '\n' +
            r`• $\int_1^{+\infty} \frac{dt}{t} = \lim \ln x = +\infty$ : divergente.` + '\n' +
            r`• $\int_0^{\pi/2} \tan t\,dt = \lim_{x \to \pi/2}(-\ln\cos x) = +\infty$ : divergente.`,
          exercise: qcm(
            `${C1}_p2_q6`,
            r`Une primitive de $\frac{\ln t}{t}$ est $\frac{(\ln t)^2}{2}$. Quelle est la nature de $\int_1^{+\infty} \frac{\ln t}{t}\,dt$ ?`,
            ['Divergente', 'Convergente, de valeur 0', 'Convergente, de valeur 1/2', 'Convergente, de valeur 1'],
            0,
            r`$\frac{(\ln x)^2}{2} \to +\infty$ quand $x \to +\infty$ : l’intégrale diverge.`,
          ),
        },
        relierStep(
          7,
          'les méthodes de calcul',
          'Associe chaque méthode à sa condition.',
          relier(
            `${C1}_p2_q7`,
            'Relie chaque méthode à ce qu’il faut vérifier.',
            [
              ['Primitive', 'limites finies aux deux bornes'],
              ['Intégration par parties', 'crochet uv avec des limites finies'],
              ['Changement de variable', 'bijection C¹ strictement monotone'],
              ['Cas douteux', 'calculer sur [a, x] puis passer à la limite'],
            ],
            'Chaque méthode ramène le calcul à une limite qu’il faut contrôler.',
          ),
        ),
      ],
    }),
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C1}_p3`,
      order: 3,
      title: 'Fonctions positives : critères de comparaison',
      summary: 'Utiliser les intégrales de Riemann et les critères de comparaison, d’équivalence et de négligeabilité pour étudier une intégrale de fonction positive.',
      conceptExplanation: r`Quand on ne sait pas calculer une intégrale, on cherche seulement sa **nature**. Pour une fonction **positive**, l’intégrale partielle $x \mapsto \int_a^x f$ est croissante : elle converge si et seulement si elle est **majorée**.

On en déduit les critères, valables pour des fonctions **positives** au voisinage de la borne étudiée :
• **comparaison** : si $0 \leq f \leq g$ et $\int g$ converge, alors $\int f$ converge ; si $\int f$ diverge, $\int g$ diverge ;
• **équivalence** : si $f \sim g$ au voisinage de la borne, $\int f$ et $\int g$ ont la même nature ;
• **négligeabilité** : si $f = o(g)$ et $\int g$ converge, alors $\int f$ converge.

On compare à des **intégrales de référence**. Riemann en $+\infty$ : $\int_1^{+\infty} \frac{dt}{t^\alpha}$ converge si et seulement si $\alpha > 1$. Riemann en 0 : $\int_0^1 \frac{dt}{t^\alpha}$ converge si et seulement si $\alpha < 1$. Exponentielle : $\int_0^{+\infty} e^{-at}\,dt$ converge si et seulement si $a > 0$. Bertrand : $\int_2^{+\infty} \frac{dt}{t^\alpha(\ln t)^\beta}$ converge si et seulement si $\alpha > 1$, ou $\alpha = 1$ et $\beta > 1$.

Exemples : $\frac{t + 1}{t^3 + 2} \sim \frac{1}{t^2}$ en $+\infty$, donc $\int_1^{+\infty} \frac{t + 1}{t^3 + 2}\,dt$ converge ; $t^5 e^{-t} = o\left(\frac{1}{t^2}\right)$ en $+\infty$ (croissances comparées), donc $\int_1^{+\infty} t^5e^{-t}\,dt$ converge.`,
      keyRule: r`Fonctions positives uniquement : comparaison, équivalence, négligeabilité. Riemann : en $+\infty$ converge ssi $\alpha > 1$ ; en 0 converge ssi $\alpha < 1$.`,
      workedExample: {
        title: 'Une intégrale avec deux bornes à étudier',
        statement: r`Étudier la nature de $\int_0^{+\infty} \frac{dt}{\sqrt{t}\,(1 + t)}$.`,
        methodSteps: [
          r`La fonction est continue et positive sur $]0, +\infty[$ : deux bornes à étudier, on coupe en 1.`,
          r`En $0^+$ : $\frac{1}{\sqrt{t}(1 + t)} \sim \frac{1}{t^{1/2}}$, Riemann en 0 avec $\alpha = \frac{1}{2} < 1$ : $\int_0^1$ converge.`,
          r`En $+\infty$ : $\frac{1}{\sqrt{t}(1 + t)} \sim \frac{1}{t^{3/2}}$, Riemann en $+\infty$ avec $\alpha = \frac{3}{2} > 1$ : $\int_1^{+\infty}$ converge.`,
        ],
        conclusion: r`Les deux morceaux convergent : l’intégrale converge (elle vaut $\pi$, en posant $t = u^2$).`,
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Riemann en +∞',
          stepTitle: 'Les intégrales de Riemann en +∞',
          paragraphText:
            r`$\int_1^{+\infty} \frac{dt}{t^\alpha}$ **converge si et seulement si** $\alpha > 1$.` + '\n' +
            r`• $\alpha = 2$ : converge (vaut 1) ; $\alpha = 1$ : diverge ($\ln x \to +\infty$).` + '\n' +
            r`• Idée : la fonction doit décroître **plus vite** que $\frac{1}{t}$.`,
          visualSchema: FIG.riemann,
          exercise: qcm(
            `${C1}_p3_q1`,
            r`Quelle est la nature de $\int_1^{+\infty} \frac{dt}{t^{0{,}9}}$ ?`,
            ['Divergente', 'Convergente', 'Convergente de valeur 0,9', 'On ne peut pas savoir'],
            0,
            r`Riemann en $+\infty$ avec $\alpha = 0{,}9 \leq 1$ : divergente. La fonction décroît moins vite que $\frac{1}{t}$.`,
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Riemann en 0',
          stepTitle: 'En 0, la condition s’inverse',
          paragraphText:
            r`$\int_0^1 \frac{dt}{t^\alpha}$ **converge si et seulement si** $\alpha < 1$.` + '\n' +
            r`• En 0, il faut que la fonction n’explose **pas trop vite**.` + '\n' +
            r`• Aucune valeur de $\alpha$ ne fait converger $\int_0^{+\infty} \frac{dt}{t^\alpha}$ : il faudrait à la fois $\alpha < 1$ et $\alpha > 1$.`,
          visualSchema: FIG.reference,
          exercise: qcm(
            `${C1}_p3_q2`,
            r`Quelle est la nature de $\int_0^1 \frac{dt}{t^{0{,}9}}$ ?`,
            ['Convergente', 'Divergente', 'Fausse impropre', 'On ne peut pas savoir'],
            0,
            r`Riemann en 0 avec $\alpha = 0{,}9 < 1$ : convergente (elle vaut $\frac{1}{1 - 0{,}9} = 10$). La même puissance diverge en $+\infty$.`,
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Équivalence',
          stepTitle: 'Chercher un équivalent simple',
          paragraphText:
            r`Pour $f$ et $g$ **positives** au voisinage de la borne, si $f \sim g$, les intégrales ont la **même nature**.` + '\n' +
            r`• Une fraction rationnelle en $+\infty$ est équivalente au quotient des termes de plus haut degré.` + '\n' +
            r`• Exemple : $\frac{t^2 + 3}{t^4 + 1} \sim \frac{1}{t^2}$, donc $\int_1^{+\infty} \frac{t^2 + 3}{t^4 + 1}\,dt$ converge.`,
          exercise: qcm(
            `${C1}_p3_q3`,
            r`Quelle est la nature de $\int_1^{+\infty} \frac{t + 1}{t^3 + 2}\,dt$ ?`,
            ['Convergente, car la fonction est équivalente à 1/t²', 'Divergente, car la fonction est équivalente à 1/t', 'Divergente, car le numérateur tend vers +∞', 'Convergente, car la fonction est équivalente à 1/t³'],
            0,
            r`En $+\infty$, $\frac{t + 1}{t^3 + 2} \sim \frac{t}{t^3} = \frac{1}{t^2}$ et la fonction est positive : Riemann avec $\alpha = 2 > 1$, convergente.`,
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Comparaison',
          stepTitle: 'Majorer par une fonction intégrable',
          paragraphText:
            r`Si $0 \leq f \leq g$ et $\int g$ converge, alors $\int f$ converge.` + '\n' +
            r`• Exemple : pour $t \geq 1$, $0 \leq \frac{|\sin t|}{t^2} \leq \frac{1}{t^2}$.` + '\n' +
            r`• Inversement, si $f \geq g \geq 0$ et $\int g$ diverge, alors $\int f$ diverge.`,
          exercise: qcm(
            `${C1}_p3_q4`,
            r`Pour justifier la convergence de $\int_1^{+\infty} e^{-t^2}\,dt$, quelle majoration utiliser ?`,
            [r`$0 \leq e^{-t^2} \leq e^{-t}$ pour $t \geq 1$`, r`$e^{-t^2} \geq \frac{1}{t}$ pour $t \geq 1$`, r`$e^{-t^2} \leq 1$`, r`$e^{-t^2} \leq t^2$`],
            0,
            r`Pour $t \geq 1$, $t^2 \geq t$ donc $e^{-t^2} \leq e^{-t}$, et $\int_1^{+\infty} e^{-t}\,dt$ converge. Majorer par 1 ne prouve rien sur un intervalle infini.`,
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Signe',
          stepTitle: 'Les critères exigent des fonctions positives',
          paragraphText:
            r`• Comparaison, équivalence et négligeabilité ne valent que pour des fonctions de **signe constant** près de la borne.` + '\n' +
            r`• Pour une fonction qui change de signe, on étudie d’abord $|f|$ (convergence absolue).` + '\n' +
            r`• Un équivalent de signe variable ne permet pas de conclure.`,
          exercise: vraiFaux(
            `${C1}_p3_q5`,
            'Vrai ou faux : les critères de comparaison et d’équivalence s’appliquent directement à des fonctions qui changent de signe une infinité de fois.',
            false,
            'Faux : ces critères reposent sur la croissance de l’intégrale partielle, vraie seulement pour une fonction positive. Pour une fonction de signe quelconque, on étudie |f|.',
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Négligeabilité',
          stepTitle: 'Les exponentielles l’emportent',
          paragraphText:
            r`Si $0 \leq f = o(g)$ et $\int g$ converge, alors $\int f$ converge.` + '\n' +
            r`• Croissances comparées : $t^k e^{-t} = o\left(\frac{1}{t^2}\right)$ en $+\infty$, pour tout $k$.` + '\n' +
            r`• Donc $\int_1^{+\infty} t^k e^{-t}\,dt$ converge pour tout entier $k$.`,
          exercise: qcm(
            `${C1}_p3_q6`,
            r`Quelle est la nature de $\int_1^{+\infty} t^{5} e^{-t}\,dt$ ?`,
            ['Convergente', 'Divergente car t⁵ tend vers +∞', 'Divergente car la fonction n’est pas bornée', 'On ne peut pas savoir'],
            0,
            r`$t^2 \times t^5 e^{-t} = t^7 e^{-t} \to 0$, donc $t^5e^{-t} = o\left(\frac{1}{t^2}\right)$ : convergente par négligeabilité.`,
          ),
        },
        relierStep(
          7,
          'les intégrales de référence',
          'Associe chaque intégrale à sa condition de convergence.',
          relier(
            `${C1}_p3_q7`,
            'Relie chaque intégrale à sa condition.',
            [
              ['∫ de 1 à +∞ de dt / t^α', 'α > 1'],
              ['∫ de 0 à 1 de dt / t^α', 'α < 1'],
              ['∫ de 0 à +∞ de e^(−at) dt', 'a > 0'],
              ['Critères de comparaison', 'fonctions positives seulement'],
            ],
            'Presque toutes les études de nature se ramènent à ces références.',
          ),
        ),
      ],
    }),
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C1}_p4`,
      order: 4,
      title: 'Convergence absolue et semi-convergence',
      summary: 'Utiliser la convergence absolue pour les fonctions de signe quelconque, reconnaître une intégrale semi-convergente et appliquer une méthode d’étude complète.',
      conceptExplanation: r`Une intégrale $\int_a^b f$ est **absolument convergente** si $\int_a^b |f|$ converge. Théorème : **absolue convergence entraîne convergence**, et $\left|\int_a^b f\right| \leq \int_a^b |f|$. Comme $|f|$ est positive, on peut lui appliquer tous les critères de comparaison. Exemple : $\left|\frac{\cos t}{t^2}\right| \leq \frac{1}{t^2}$, donc $\int_1^{+\infty} \frac{\cos t}{t^2}\,dt$ converge absolument.

La réciproque est fausse. L’intégrale $\int_1^{+\infty} \frac{\sin t}{t}\,dt$ **converge** : une intégration par parties donne $\int_1^x \frac{\sin t}{t}\,dt = \left[-\frac{\cos t}{t}\right]_1^x - \int_1^x \frac{\cos t}{t^2}\,dt$, où le crochet a une limite et la dernière intégrale converge absolument. Mais $\int_1^{+\infty} \frac{|\sin t|}{t}\,dt$ **diverge** (car $|\sin t| \geq \sin^2 t = \frac{1 - \cos 2t}{2}$). On dit que l’intégrale est **semi-convergente** : les aires positives et négatives se compensent.

Une erreur fréquente : croire qu’une intégrale convergente en $+\infty$ impose $f(t) \to 0$. C’est faux (une fonction faite de pics de plus en plus étroits peut avoir une intégrale finie sans tendre vers 0). En revanche, si $f$ a une limite non nulle en $+\infty$, l’intégrale diverge.

**Méthode générale** : repérer les bornes impropres ; voir si la fonction est prolongeable ; étudier $|f|$ avec un équivalent et une intégrale de référence ; si $|f|$ n’est pas intégrable, tenter une intégration par parties.`,
      keyRule: r`Absolument convergente ($\int |f|$ converge) ⇒ convergente. La réciproque est fausse : $\int_1^{+\infty} \frac{\sin t}{t}\,dt$ est semi-convergente.`,
      workedExample: {
        title: 'Montrer une convergence absolue',
        statement: r`Étudier la nature de $\int_1^{+\infty} \frac{\sin(3t) + \cos t}{t\sqrt{t}}\,dt$.`,
        methodSteps: [
          r`La fonction change de signe : on étudie la valeur absolue.`,
          r`$\left|\frac{\sin(3t) + \cos t}{t\sqrt{t}}\right| \leq \frac{2}{t^{3/2}}$ pour $t \geq 1$.`,
          r`$\int_1^{+\infty} \frac{2}{t^{3/2}}\,dt$ converge (Riemann, $\alpha = \frac{3}{2} > 1$) : par comparaison, l’intégrale de la valeur absolue converge.`,
        ],
        conclusion: 'L’intégrale est absolument convergente, donc convergente.',
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Convergence absolue',
          stepTitle: 'Étudier la valeur absolue',
          paragraphText:
            r`$\int_a^b f$ est **absolument convergente** si $\int_a^b |f|$ converge.` + '\n' +
            r`• $|f|$ est positive : on lui applique les critères de comparaison.` + '\n' +
            r`• Exemple : $\left|\frac{\sin t}{t^2}\right| \leq \frac{1}{t^2}$ sur $[1, +\infty[$.`,
          exercise: qcm(
            `${C1}_p4_q1`,
            r`Que peut-on dire de $\int_1^{+\infty} \frac{\cos t}{t^2}\,dt$ ?`,
            ['Elle est absolument convergente', 'Elle est seulement semi-convergente', 'Elle est divergente', 'On ne peut rien dire car cos change de signe'],
            0,
            r`$\left|\frac{\cos t}{t^2}\right| \leq \frac{1}{t^2}$ et $\int_1^{+\infty} \frac{dt}{t^2}$ converge : l’intégrale converge absolument.`,
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Théorème',
          stepTitle: 'Absolue convergence entraîne convergence',
          paragraphText:
            r`Si $\int_a^b |f|$ converge, alors $\int_a^b f$ converge et $\left|\int_a^b f\right| \leq \int_a^b |f|$.` + '\n' +
            r`• C’est le premier réflexe pour une fonction de signe quelconque.` + '\n' +
            r`• La réciproque est **fausse**.`,
          formula: { name: 'Inégalité triangulaire', formula: r`\left|\int_a^b f(t)\,dt\right| \leq \int_a^b |f(t)|\,dt` },
          exercise: vraiFaux(
            `${C1}_p4_q2`,
            'Vrai ou faux : toute intégrale absolument convergente est convergente.',
            true,
            'Vrai : c’est le théorème fondamental. La réciproque est fausse : une intégrale peut converger sans converger absolument.',
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Semi-convergence',
          stepTitle: 'Converger sans converger absolument',
          paragraphText:
            r`Une intégrale **semi-convergente** converge, mais pas absolument.` + '\n' +
            r`• Exemple type : $\int_1^{+\infty} \frac{\sin t}{t}\,dt$ converge, mais $\int_1^{+\infty} \frac{|\sin t|}{t}\,dt$ diverge.` + '\n' +
            r`• Les arches positives et négatives se compensent.`,
          visualSchema: FIG.sinc,
          exercise: trou(
            `${C1}_p4_q3`,
            r`Une intégrale qui converge alors que l’intégrale de la valeur absolue diverge est dite ___.`,
            ['semi-convergente', 'absolument convergente', 'grossièrement divergente', 'fausse impropre'],
            0,
            'C’est la semi-convergence, comme pour ∫ sin t / t en +∞.',
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Parties',
          stepTitle: 'Prouver une semi-convergence par parties',
          paragraphText:
            r`Pour $\int_1^{+\infty} \frac{\sin t}{t}\,dt$, on intègre $\sin t$ et on dérive $\frac{1}{t}$ :` + '\n' +
            r`$\int_1^x \frac{\sin t}{t}\,dt = \left[-\frac{\cos t}{t}\right]_1^x - \int_1^x \frac{\cos t}{t^2}\,dt$.` + '\n' +
            r`• Le crochet a une limite ($\frac{\cos x}{x} \to 0$) ; la nouvelle intégrale converge absolument.`,
          exercise: qcm(
            `${C1}_p4_q4`,
            r`Pour montrer que $\int_1^{+\infty} \frac{\cos t}{\sqrt{t}}\,dt$ converge, que donne l’intégration par parties (en intégrant $\cos t$) ?`,
            [r`Un crochet qui a une limite et $\frac{1}{2}\int_1^{+\infty} \frac{\sin t}{t^{3/2}}\,dt$, absolument convergente`, r`Une intégrale de $\frac{\cos t}{t}$, divergente`, r`Un crochet infini`, r`L’intégrale de $\sqrt{t}\cos t$`],
            0,
            r`$\int_1^x \frac{\cos t}{\sqrt{t}}\,dt = \left[\frac{\sin t}{\sqrt{t}}\right]_1^x + \frac{1}{2}\int_1^x \frac{\sin t}{t^{3/2}}\,dt$ : le crochet converge et $\left|\frac{\sin t}{t^{3/2}}\right| \leq \frac{1}{t^{3/2}}$.`,
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Limite en +∞',
          stepTitle: 'Convergence n’implique pas f → 0',
          paragraphText:
            r`• Si $f$ a une limite **non nulle** en $+\infty$, $\int^{+\infty} f$ diverge.` + '\n' +
            r`• Mais une intégrale peut converger sans que $f$ tende vers 0 : une suite de pics de hauteur 1 de plus en plus étroits a une aire totale finie.` + '\n' +
            r`À ne pas confondre avec les séries, où le terme général doit tendre vers 0.`,
          exercise: vraiFaux(
            `${C1}_p4_q5`,
            r`Vrai ou faux : si $\int_1^{+\infty} f(t)\,dt$ converge, alors $f(t)$ tend forcément vers 0 quand $t \to +\infty$.`,
            false,
            'Faux : il existe des fonctions positives continues, faites de pics de hauteur 1 de plus en plus étroits, dont l’intégrale converge sans que la fonction tende vers 0.',
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Méthode complète',
          stepTitle: 'L’ordre des questions',
          paragraphText:
            r`1. Repérer les bornes impropres ; couper si besoin.` + '\n' +
            r`2. Fausse impropre ?` + '\n' +
            r`3. Étudier $|f|$ : équivalent, comparaison avec Riemann ou une exponentielle.` + '\n' +
            r`4. Si $|f|$ n’est pas intégrable : intégration par parties.`,
          visualSchema: FIG.methode,
          exercise: qcm(
            `${C1}_p4_q6`,
            r`On étudie $\int_1^{+\infty} \frac{\sin t}{t^3}\,dt$. Quelle est la conclusion la plus directe ?`,
            ['Absolument convergente par comparaison avec 1/t³', 'Semi-convergente seulement', 'Divergente', 'Il faut obligatoirement une intégration par parties'],
            0,
            r`$\left|\frac{\sin t}{t^3}\right| \leq \frac{1}{t^3}$, Riemann avec $\alpha = 3 > 1$ : convergence absolue, inutile d’aller plus loin.`,
          ),
        },
        relierStep(
          7,
          'la convergence absolue',
          'Associe chaque intégrale à sa nature.',
          relier(
            `${C1}_p4_q7`,
            'Relie chaque intégrale (de 1 à +∞) à sa nature.',
            [
              ['∫ sin t / t² dt', 'absolument convergente'],
              ['∫ sin t / t dt', 'semi-convergente'],
              ['∫ dt / t', 'divergente'],
              ['Absolue convergence', 'entraîne la convergence'],
            ],
            'On commence toujours par la valeur absolue ; la semi-convergence demande un autre outil.',
          ),
        ),
      ],
    }),
  ],
};

export const ANALYSE3_CH2: CurriculumChapter = {
  id: C2,
  subjectId: 'lmd_analyse_3',
  gradeLevel: 'lmd_srit_l2',
  order: 2,
  title: 'Chapitre 2 — Les séries numériques',
  summary:
    'Définir la nature et la somme d’une série, utiliser les séries géométriques et télescopiques, étudier les séries à termes positifs (comparaison, Riemann, d’Alembert, Cauchy, comparaison avec une intégrale), puis les séries de signe quelconque (convergence absolue, séries alternées, produit de Cauchy).',
  contentVersion: 2,
  source: `${SOURCE}, chapitre 2`,
  points: [
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C2}_p1`,
      order: 1,
      title: 'Nature et somme d’une série',
      summary: 'Définir sommes partielles, nature, somme et reste d’une série, reconnaître une divergence grossière et calculer les sommes géométriques et télescopiques.',
      conceptExplanation: r`À une suite $(u_n)$ on associe la suite des **sommes partielles** $S_n = \sum_{k=0}^{n} u_k$. La **série** $\sum u_n$ **converge** si $(S_n)$ a une limite finie $S$, appelée **somme** de la série : $S = \sum_{n=0}^{+\infty} u_n$. Sinon elle **diverge**. Le **reste** d’ordre $n$ est $R_n = S - S_n = \sum_{k=n+1}^{+\infty} u_k$ ; il tend vers 0.

**Condition nécessaire** : si $\sum u_n$ converge, alors $u_n \to 0$ (car $u_n = S_n - S_{n-1}$). Si $u_n$ ne tend pas vers 0, la série **diverge grossièrement**. La réciproque est fausse : la **série harmonique** $\sum \frac{1}{n}$ diverge alors que $\frac{1}{n} \to 0$ (ses sommes partielles croissent comme $\ln n$).

**Séries géométriques** : $\sum_{n \geq 0} q^n$ converge si et seulement si $|q| < 1$, et sa somme vaut $\frac{1}{1 - q}$. Exemple : $\sum_{n \geq 0} \frac{1}{2^n} = 2$.

**Séries télescopiques** : si $u_n = a_n - a_{n+1}$, alors $S_n = a_0 - a_{n+1}$ ; la série converge si et seulement si $(a_n)$ converge, de somme $a_0 - \lim a_n$. Exemple : $\frac{1}{n(n+1)} = \frac{1}{n} - \frac{1}{n+1}$, donc $\sum_{n \geq 1} \frac{1}{n(n+1)} = 1$.

Modifier un nombre **fini** de termes ne change pas la nature d’une série (mais change sa somme).`,
      keyRule: r`$\sum u_n$ converge si $S_n$ a une limite finie. Condition nécessaire : $u_n \to 0$ (non suffisante : série harmonique). Géométrique : converge ssi $|q| < 1$, somme $\frac{1}{1 - q}$.`,
      workedExample: {
        title: 'Une somme télescopique',
        statement: r`Étudier la série $\sum_{n \geq 1} \ln\left(1 + \frac{1}{n}\right)$.`,
        methodSteps: [
          r`$\ln\left(1 + \frac{1}{n}\right) = \ln(n + 1) - \ln n$ : la série est télescopique.`,
          r`$S_n = \sum_{k=1}^{n} \left(\ln(k + 1) - \ln k\right) = \ln(n + 1) - \ln 1 = \ln(n + 1)$.`,
          r`$\ln(n + 1) \to +\infty$ : la série diverge, bien que son terme général tende vers 0.`,
        ],
        conclusion: 'Série divergente : c’est un deuxième exemple où u(n) → 0 ne suffit pas.',
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Sommes partielles',
          stepTitle: 'Une série, c’est la suite des sommes partielles',
          paragraphText:
            r`• Sommes partielles : $S_n = \sum_{k=0}^{n} u_k$.` + '\n' +
            r`• $\sum u_n$ **converge** si $(S_n)$ a une limite finie $S$, la **somme**.` + '\n' +
            r`• **Reste** : $R_n = S - S_n = \sum_{k=n+1}^{+\infty} u_k$, qui tend vers 0.`,
          visualSchema: FIG.partielles,
          exercise: trou(
            `${C2}_p1_q1`,
            r`La suite $S_n = u_0 + u_1 + \dots + u_n$ est la suite des sommes ___ de la série.`,
            ['partielles', 'résiduelles', 'alternées', 'géométriques'],
            0,
            'Ce sont les sommes partielles : la série converge si et seulement si elles ont une limite finie.',
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Séries géométriques',
          stepTitle: 'La série géométrique',
          paragraphText:
            r`$\sum_{n \geq 0} q^n$ converge si et seulement si $|q| < 1$, et alors $\sum_{n=0}^{+\infty} q^n = \frac{1}{1 - q}$.` + '\n' +
            r`• Exemple : $\sum_{n \geq 0} \frac{1}{2^n} = \frac{1}{1 - 1/2} = 2$.` + '\n' +
            r`• Si la somme commence à $n = 1$, on retranche le premier terme (1).`,
          formula: { name: 'Série géométrique', formula: r`\sum_{n=0}^{+\infty} q^n = \frac{1}{1 - q} \qquad (|q| < 1)` },
          visualSchema: FIG.geometrique,
          exercise: qcm(
            `${C2}_p1_q2`,
            r`Que vaut $\sum_{n=0}^{+\infty} \left(\frac{1}{3}\right)^n$ ?`,
            [r`$\frac{3}{2}$`, r`$3$`, r`$\frac{1}{2}$`, r`Elle diverge`],
            0,
            r`Série géométrique de raison $\frac{1}{3}$ : $\frac{1}{1 - 1/3} = \frac{3}{2}$.`,
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Divergence grossière',
          stepTitle: 'Regarder d’abord si u(n) tend vers 0',
          paragraphText:
            r`Si $\sum u_n$ converge, alors $u_n \to 0$ (car $u_n = S_n - S_{n-1}$).` + '\n' +
            r`• Donc si $u_n$ ne tend pas vers 0, la série **diverge grossièrement**.` + '\n' +
            r`• Exemple : $\sum (-1)^n$ diverge, son terme général ne tend pas vers 0.`,
          exercise: qcm(
            `${C2}_p1_q3`,
            r`Quelle est la nature de la série $\sum_{n \geq 1} \frac{n}{n + 1}$ ?`,
            ['Divergente grossièrement', 'Convergente de somme 1', 'Convergente de somme ln 2', 'On ne peut pas savoir'],
            0,
            r`$\frac{n}{n + 1} \to 1 \neq 0$ : la série diverge grossièrement.`,
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Série harmonique',
          stepTitle: 'u(n) → 0 ne suffit pas',
          paragraphText:
            r`• La **série harmonique** $\sum \frac{1}{n}$ diverge, bien que $\frac{1}{n} \to 0$.` + '\n' +
            r`• Ses sommes partielles croissent comme $\ln n$ : environ 7,5 après 1 000 termes, mais sans limite.` + '\n' +
            r`• La condition $u_n \to 0$ est **nécessaire**, jamais suffisante.`,
          exercise: vraiFaux(
            `${C2}_p1_q4`,
            r`Vrai ou faux : la série $\sum_{n \geq 1} \frac{1}{\sqrt{n}}$ converge, puisque $\frac{1}{\sqrt{n}} \to 0$.`,
            false,
            r`Faux : $\frac{1}{\sqrt{n}} \geq \frac{1}{n}$ et la série harmonique diverge, donc $\sum \frac{1}{\sqrt{n}}$ diverge. Un terme général qui tend vers 0 ne garantit rien.`,
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'exemple',
          stepBadge: 'Exemple',
          stepTheme: 'Séries télescopiques',
          stepTitle: 'Faire apparaître une différence',
          paragraphText:
            r`Si $u_n = a_n - a_{n+1}$, alors $S_n = a_0 - a_{n+1}$ (les termes se simplifient).` + '\n' +
            r`• Exemple : $\frac{1}{n(n+1)} = \frac{1}{n} - \frac{1}{n+1}$, donc $\sum_{n=1}^{N} \frac{1}{n(n+1)} = 1 - \frac{1}{N + 1} \to 1$.` + '\n' +
            r`• On décompose souvent en éléments simples pour y arriver.`,
          exercise: qcm(
            `${C2}_p1_q5`,
            r`Sachant que $\frac{1}{n(n+2)} = \frac{1}{2}\left(\frac{1}{n} - \frac{1}{n+2}\right)$, que vaut $\sum_{n=1}^{+\infty} \frac{1}{n(n+2)}$ ?`,
            [r`$\frac{3}{4}$`, r`$\frac{1}{2}$`, r`$1$`, r`$\frac{3}{2}$`],
            0,
            r`Les termes se simplifient de deux en deux ; il reste $\frac{1}{2}\left(1 + \frac{1}{2}\right) = \frac{3}{4}$ (les termes restants en $\frac{1}{N+1}$ et $\frac{1}{N+2}$ tendent vers 0).`,
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'exemple',
          stepBadge: 'Exemple',
          stepTheme: 'Reste',
          stepTitle: 'Calculer le reste d’une série géométrique',
          paragraphText:
            r`Pour $|q| < 1$ : $R_n = \sum_{k=n+1}^{+\infty} q^k = \frac{q^{n+1}}{1 - q}$.` + '\n' +
            r`• Le reste mesure l’erreur commise en arrêtant la somme au rang $n$.` + '\n' +
            r`• Exemple : pour $q = \frac{1}{3}$, $R_2 = \frac{(1/3)^3}{2/3} = \frac{1}{18}$.`,
          exercise: qcm(
            `${C2}_p1_q6`,
            r`On approche $\sum_{n=0}^{+\infty} \frac{1}{2^n} = 2$ par la somme partielle $S_3 = 1 + \frac{1}{2} + \frac{1}{4} + \frac{1}{8}$. Quelle erreur commet-on ?`,
            [r`$\frac{1}{8}$`, r`$\frac{1}{16}$`, r`$\frac{1}{4}$`, r`$\frac{15}{8}$`],
            0,
            r`$R_3 = \frac{(1/2)^4}{1 - 1/2} = \frac{1/16}{1/2} = \frac{1}{8}$ ; en effet $S_3 = \frac{15}{8}$ et $2 - \frac{15}{8} = \frac{1}{8}$.`,
          ),
        },
        relierStep(
          7,
          'les premières séries',
          'Associe chaque série à sa nature ou sa somme.',
          relier(
            `${C2}_p1_q7`,
            'Relie chaque série à ce qui lui correspond.',
            [
              ['Somme des qⁿ, |q| < 1', '1 / (1 − q)'],
              ['Somme des 1/n', 'diverge (harmonique)'],
              ['Somme des 1/(n(n+1)), n ≥ 1', '1 (télescopique)'],
              ['u(n) ne tend pas vers 0', 'divergence grossière'],
            ],
            'Géométrique et télescopique sont les deux séries dont on sait calculer la somme directement.',
          ),
        ),
      ],
    }),
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C2}_p2`,
      order: 2,
      title: 'Séries à termes positifs : comparaison',
      summary: 'Utiliser les sommes partielles majorées, les critères de comparaison et d’équivalence, les séries de Riemann et la comparaison avec une intégrale.',
      conceptExplanation: r`Si $u_n \geq 0$, la suite $(S_n)$ est **croissante** : la série converge si et seulement si ses sommes partielles sont **majorées**. On en déduit, pour des séries à termes **positifs** (au moins à partir d’un certain rang) :
• **comparaison** : si $0 \leq u_n \leq v_n$ et $\sum v_n$ converge, alors $\sum u_n$ converge ; si $\sum u_n$ diverge, $\sum v_n$ diverge ;
• **équivalence** : si $u_n \sim v_n$, les deux séries ont la même nature ;
• **négligeabilité** : si $u_n = o(v_n)$ et $\sum v_n$ converge, alors $\sum u_n$ converge.

**Séries de Riemann** : $\sum_{n \geq 1} \frac{1}{n^\alpha}$ converge si et seulement si $\alpha > 1$. Par exemple $\sum \frac{1}{n^2} = \frac{\pi^2}{6}$ ; $\sum \frac{1}{n}$ et $\sum \frac{1}{\sqrt{n}}$ divergent. (Bertrand : $\sum \frac{1}{n^\alpha (\ln n)^\beta}$ converge si et seulement si $\alpha > 1$, ou $\alpha = 1$ et $\beta > 1$.)

**Comparaison avec une intégrale** : si $f$ est positive, continue et **décroissante** sur $[1, +\infty[$, alors $\sum f(n)$ et $\int_1^{+\infty} f(t)\,dt$ ont la même nature, car $\int_n^{n+1} f \leq f(n) \leq \int_{n-1}^{n} f$. On en tire des équivalents : $\sum_{k=1}^{n} \frac{1}{k} \sim \ln n$ (plus précisément $\ln n + \gamma$, avec $\gamma \approx 0{,}577$).

Ces critères sont **faux** pour des séries de signe quelconque.`,
      keyRule: r`Termes positifs : comparaison, équivalence, négligeabilité. Riemann : $\sum \frac{1}{n^\alpha}$ converge ssi $\alpha > 1$. $f$ positive décroissante : $\sum f(n)$ et $\int f$ de même nature.`,
      workedExample: {
        title: 'Un équivalent qui décide',
        statement: r`Étudier la nature de $\sum_{n \geq 1} \left(1 - \cos\frac{1}{n}\right)$.`,
        methodSteps: [
          r`Pour $n \geq 1$, $\frac{1}{n} \in ]0, 1]$, donc $\cos\frac{1}{n} < 1$ : les termes sont positifs.`,
          r`Développement limité : $1 - \cos x \sim \frac{x^2}{2}$ en 0, donc $1 - \cos\frac{1}{n} \sim \frac{1}{2n^2}$.`,
          r`$\sum \frac{1}{2n^2}$ converge (Riemann, $\alpha = 2$) : par équivalence, la série converge.`,
        ],
        conclusion: 'La série converge ; les équivalents usuels (DL) sont l’outil principal pour les termes positifs.',
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Séries de Riemann',
          stepTitle: 'La série de Riemann',
          paragraphText:
            r`$\sum_{n \geq 1} \frac{1}{n^\alpha}$ **converge si et seulement si** $\alpha > 1$.` + '\n' +
            r`• $\alpha = 2$ : converge, somme $\frac{\pi^2}{6}$.` + '\n' +
            r`• $\alpha = 1$ (harmonique) et $\alpha = \frac{1}{2}$ : divergent.`,
          exercise: qcm(
            `${C2}_p2_q1`,
            r`Quelle est la nature de $\sum_{n \geq 1} \frac{1}{n^{0{,}99}}$ ?`,
            ['Divergente', 'Convergente', 'Convergente de somme π²/6', 'Grossièrement divergente'],
            0,
            r`Riemann avec $\alpha = 0{,}99 \leq 1$ : divergente. Elle n’est pas grossièrement divergente car le terme général tend vers 0.`,
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Équivalence',
          stepTitle: 'Remplacer u(n) par un équivalent simple',
          paragraphText:
            r`Pour des termes **positifs**, si $u_n \sim v_n$, $\sum u_n$ et $\sum v_n$ ont même nature.` + '\n' +
            r`• Fraction rationnelle : quotient des termes de plus haut degré.` + '\n' +
            r`• Exemple : $\frac{n + 4}{n^3 + 1} \sim \frac{1}{n^2}$ : convergente.`,
          exercise: qcm(
            `${C2}_p2_q2`,
            r`Quelle est la nature de $\sum_{n \geq 1} \frac{2n + 1}{n^3 + 5}$ ?`,
            ['Convergente, terme équivalent à 2/n²', 'Divergente, terme équivalent à 2/n', 'Divergente car le numérateur tend vers +∞', 'Convergente, terme équivalent à 1/n³'],
            0,
            r`$\frac{2n + 1}{n^3 + 5} \sim \frac{2n}{n^3} = \frac{2}{n^2}$, terme positif : Riemann avec $\alpha = 2$, convergente.`,
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Comparaison',
          stepTitle: 'Majorer par une série convergente',
          paragraphText:
            r`Si $0 \leq u_n \leq v_n$ et $\sum v_n$ converge, alors $\sum u_n$ converge.` + '\n' +
            r`• Exemple : $0 \leq \frac{1}{3^n + 1} \leq \frac{1}{3^n}$, série géométrique convergente.` + '\n' +
            r`• Pour la divergence, on **minore** par une série divergente.`,
          exercise: qcm(
            `${C2}_p2_q3`,
            r`Pour montrer que $\sum_{n \geq 0} \frac{1}{2^n + n}$ converge, quelle majoration utiliser ?`,
            [r`$\frac{1}{2^n + n} \leq \frac{1}{2^n}$`, r`$\frac{1}{2^n + n} \leq \frac{1}{n}$`, r`$\frac{1}{2^n + n} \leq 1$`, r`$\frac{1}{2^n + n} \geq \frac{1}{2^{n+1}}$`],
            0,
            r`$2^n + n \geq 2^n$ donc $\frac{1}{2^n + n} \leq \frac{1}{2^n}$, terme d’une série géométrique convergente. Majorer par $\frac{1}{n}$ (série divergente) ne prouve rien.`,
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Série et intégrale',
          stepTitle: 'Comparer une série et une intégrale',
          paragraphText:
            r`Si $f$ est positive, continue et **décroissante** : $\int_n^{n+1} f \leq f(n) \leq \int_{n-1}^{n} f$.` + '\n' +
            r`• $\sum f(n)$ et $\int_1^{+\infty} f$ ont la **même nature**.` + '\n' +
            r`• On en tire : $\sum_{k=1}^{n} \frac{1}{k} \sim \ln n$ (plus précisément $\ln n + \gamma$, $\gamma \approx 0{,}577$).`,
          visualSchema: FIG.serieIntegrale,
          exercise: qcm(
            `${C2}_p2_q4`,
            r`Environ combien vaut la somme $1 + \frac{1}{2} + \frac{1}{3} + \dots + \frac{1}{10^6}$ (on donne $\ln(10^6) \approx 13{,}8$) ?`,
            ['14,4', '6', '1 000', 'Elle est infinie'],
            0,
            r`$H_n \approx \ln n + \gamma = 13{,}8 + 0{,}58 \approx 14{,}4$ : la série harmonique diverge, mais très lentement.`,
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Signe',
          stepTitle: 'Pas de comparaison sans signe constant',
          paragraphText:
            r`• Comparaison et équivalence supposent des termes **positifs** (au moins à partir d’un rang).` + '\n' +
            r`• Pour une série de signe quelconque, on étudie d’abord $\sum |u_n|$.` + '\n' +
            r`• Les bornes des sommes doivent être écrites avec soin (à partir de $n = 0$ ou de $n = 1$).`,
          exercise: vraiFaux(
            `${C2}_p2_q5`,
            r`Vrai ou faux : pour une série à termes positifs, la série converge si et seulement si ses sommes partielles sont majorées.`,
            true,
            'Vrai : les sommes partielles d’une série à termes positifs sont croissantes ; une suite croissante converge si et seulement si elle est majorée.',
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'exemple',
          stepBadge: 'Exemple',
          stepTheme: 'Équivalents usuels',
          stepTitle: 'Utiliser les équivalents en 0',
          paragraphText:
            r`Quand le terme général est une fonction de $\frac{1}{n}$, on utilise les équivalents en 0 :` + '\n' +
            r`• $\ln(1 + x) \sim x$, $e^x - 1 \sim x$, $\sin x \sim x$, $1 - \cos x \sim \frac{x^2}{2}$.` + '\n' +
            r`• Exemple : $\sin\frac{1}{n^2} \sim \frac{1}{n^2}$ : convergente.`,
          exercise: qcm(
            `${C2}_p2_q6`,
            r`Quelle est la nature de $\sum_{n \geq 1} \ln\left(1 + \frac{1}{n^2}\right)$ ?`,
            ['Convergente', 'Divergente', 'Grossièrement divergente', 'Convergente de somme ln 2'],
            0,
            r`Termes positifs et $\ln\left(1 + \frac{1}{n^2}\right) \sim \frac{1}{n^2}$ : Riemann avec $\alpha = 2$, convergente.`,
          ),
        },
        relierStep(
          7,
          'les séries à termes positifs',
          'Associe chaque série à sa nature.',
          relier(
            `${C2}_p2_q7`,
            'Relie chaque série (n ≥ 1) à sa nature.',
            [
              ['Somme des 1/n²', 'converge vers π²/6'],
              ['Somme des 1/√n', 'diverge'],
              ['Somme des 1/n^α', 'converge si et seulement si α > 1'],
              ['Somme des 1/k pour k ≤ n', 'équivalente à ln n'],
            ],
            'Les séries de Riemann jouent le même rôle que les intégrales de Riemann en +∞.',
          ),
        ),
      ],
    }),
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C2}_p3`,
      order: 3,
      title: 'Règles de d’Alembert et de Cauchy',
      summary: 'Appliquer les règles de d’Alembert, de Cauchy et la règle n^α u(n) aux séries à termes positifs, et savoir quand elles ne concluent pas.',
      conceptExplanation: r`Pour une série à termes **strictement positifs**, on compare à une série géométrique.

**Règle de d’Alembert** : si $\frac{u_{n+1}}{u_n} \to \ell$, alors la série converge si $\ell < 1$ et diverge si $\ell > 1$. Elle convient quand le terme contient des **factorielles** ou des **puissances** $a^n$. Exemple : $u_n = \frac{3^n}{n!}$ donne $\frac{u_{n+1}}{u_n} = \frac{3}{n + 1} \to 0$ : convergente.

**Règle de Cauchy** : si $\sqrt[n]{u_n} \to \ell$, même conclusion. Elle convient quand le terme est une **puissance n-ième** : $u_n = \left(\frac{n}{3n + 1}\right)^n$ donne $\sqrt[n]{u_n} \to \frac{1}{3}$ : convergente.

Si $\ell = 1$, **on ne peut pas conclure** : $\sum \frac{1}{n}$ et $\sum \frac{1}{n^2}$ donnent toutes deux $\ell = 1$, l’une diverge et l’autre converge. On revient alors aux équivalents ou à la **règle $n^\alpha u_n$** : si $n^\alpha u_n \to 0$ avec $\alpha > 1$, alors $u_n = o\left(\frac{1}{n^\alpha}\right)$ et la série converge ; si $n u_n \to +\infty$ (ou une limite non nulle), la série diverge. Exemple : $u_n = \frac{\ln n}{n^2}$, on a $n^{3/2} u_n = \frac{\ln n}{\sqrt{n}} \to 0$ : convergente.

Si $\ell > 1$, le terme général ne tend même pas vers 0 : la divergence est grossière.`,
      keyRule: r`D’Alembert ($\frac{u_{n+1}}{u_n} \to \ell$) ou Cauchy ($\sqrt[n]{u_n} \to \ell$) : $\ell < 1$ converge, $\ell > 1$ diverge, $\ell = 1$ on ne conclut pas.`,
      workedExample: {
        title: 'D’Alembert sur une série avec factorielle',
        statement: r`Étudier la nature de $\sum_{n \geq 1} \frac{n!}{n^n}$.`,
        methodSteps: [
          r`$\frac{u_{n+1}}{u_n} = \frac{(n+1)!}{(n+1)^{n+1}} \times \frac{n^n}{n!} = \frac{n^n}{(n+1)^n} = \left(\frac{n}{n+1}\right)^n$.`,
          r`$\left(1 + \frac{1}{n}\right)^{-n} \to e^{-1}$.`,
          r`$\ell = \frac{1}{e} \approx 0{,}37 < 1$ : la série converge.`,
        ],
        conclusion: 'La série converge ; d’Alembert est l’outil naturel dès qu’une factorielle apparaît.',
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'D’Alembert',
          stepTitle: 'La règle de d’Alembert',
          paragraphText:
            r`Termes strictement positifs, $\frac{u_{n+1}}{u_n} \to \ell$ :` + '\n' +
            r`• $\ell < 1$ : **converge** ; $\ell > 1$ : **diverge**.` + '\n' +
            r`• Idéale avec des factorielles et des puissances $a^n$.` + '\n' +
            r`• Exemple : $\frac{2^n}{n!}$ donne $\frac{2}{n + 1} \to 0$ : convergente.`,
          formula: { name: 'Règle de d’Alembert', formula: r`\lim_{n \to +\infty}\frac{u_{n+1}}{u_n} = \ell < 1 \implies \sum u_n \text{ converge}` },
          visualSchema: FIG.regles,
          exercise: qcm(
            `${C2}_p3_q1`,
            r`Quelle est la nature de $\sum_{n \geq 0} \frac{3^n}{n!}$ ?`,
            ['Convergente, car le rapport u(n+1)/u(n) tend vers 0', 'Divergente, car 3ⁿ tend vers +∞', 'On ne peut pas conclure', 'Divergente, car le rapport tend vers 3'],
            0,
            r`$\frac{u_{n+1}}{u_n} = \frac{3^{n+1}}{(n+1)!} \times \frac{n!}{3^n} = \frac{3}{n + 1} \to 0 < 1$ : convergente (sa somme vaut $e^3$).`,
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'exemple',
          stepBadge: 'Exemple',
          stepTheme: 'Puissance et polynôme',
          stepTitle: 'Un polynôme contre une exponentielle',
          paragraphText:
            r`Pour $u_n = \frac{P(n)}{a^n}$ avec $a > 0$ :` + '\n' +
            r`• $\frac{u_{n+1}}{u_n} = \frac{P(n+1)}{P(n)} \times \frac{1}{a} \to \frac{1}{a}$ ;` + '\n' +
            r`• la série converge si $a > 1$ : l’exponentielle l’emporte sur le polynôme.` + '\n' +
            r`• Exemple : $\frac{n^3}{4^n}$, $\ell = \frac{1}{4}$ : convergente.`,
          exercise: qcm(
            `${C2}_p3_q2`,
            r`Que vaut la limite $\ell$ du rapport $\frac{u_{n+1}}{u_n}$ pour $u_n = \frac{n^2}{2^n}$, et quelle est la nature de la série ?`,
            [r`$\ell = \frac{1}{2}$, convergente`, r`$\ell = 2$, divergente`, r`$\ell = 1$, on ne conclut pas`, r`$\ell = 0$, convergente`],
            0,
            r`$\frac{u_{n+1}}{u_n} = \left(\frac{n+1}{n}\right)^2 \times \frac{1}{2} \to \frac{1}{2} < 1$ : convergente.`,
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Cauchy',
          stepTitle: 'La règle de Cauchy',
          paragraphText:
            r`Termes positifs, $\sqrt[n]{u_n} \to \ell$ : $\ell < 1$ converge, $\ell > 1$ diverge.` + '\n' +
            r`• Idéale quand $u_n$ est une **puissance n-ième**.` + '\n' +
            r`• Exemple : $\left(\frac{2n}{3n + 1}\right)^n$ donne $\sqrt[n]{u_n} \to \frac{2}{3}$ : convergente.`,
          exercise: qcm(
            `${C2}_p3_q3`,
            r`Quelle est la nature de $\sum_{n \geq 1} \left(\frac{n}{2n + 1}\right)^n$ ?`,
            ['Convergente, la racine n-ième tend vers 1/2', 'Divergente, la racine n-ième tend vers 2', 'On ne peut pas conclure', 'Grossièrement divergente'],
            0,
            r`$\sqrt[n]{u_n} = \frac{n}{2n + 1} \to \frac{1}{2} < 1$ : la règle de Cauchy donne la convergence.`,
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Cas ℓ = 1',
          stepTitle: 'Quand la limite vaut 1',
          paragraphText:
            r`Si $\ell = 1$, les règles **ne concluent pas**.` + '\n' +
            r`• $\sum \frac{1}{n}$ (diverge) et $\sum \frac{1}{n^2}$ (converge) donnent toutes deux $\ell = 1$.` + '\n' +
            r`• C’est le cas de toutes les fractions rationnelles : on revient aux équivalents et à Riemann.`,
          exercise: vraiFaux(
            `${C2}_p3_q4`,
            r`Vrai ou faux : pour $u_n = \frac{1}{n^3}$, la règle de d’Alembert donne $\ell = 1$, donc la série diverge.`,
            false,
            r`Faux : $\ell = 1$ ne permet pas de conclure. Ici $\sum \frac{1}{n^3}$ converge (Riemann, $\alpha = 3 > 1$).`,
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'exemple',
          stepBadge: 'Exemple',
          stepTheme: 'Divergence',
          stepTitle: 'ℓ > 1 : le terme général explose',
          paragraphText:
            r`Si $\ell > 1$, alors $u_{n+1} > u_n$ à partir d’un rang : $u_n$ ne tend pas vers 0.` + '\n' +
            r`• La divergence est **grossière**.` + '\n' +
            r`• Exemple : $\frac{3^n}{n^{10}}$ donne $\ell = 3$ : divergente, malgré la grande puissance de $n$.`,
          exercise: qcm(
            `${C2}_p3_q5`,
            r`Quelle est la nature de $\sum_{n \geq 1} \frac{2^n}{n^5}$ ?`,
            ['Divergente', 'Convergente', 'On ne peut pas conclure', 'Convergente de somme 2'],
            0,
            r`$\frac{u_{n+1}}{u_n} = 2\left(\frac{n}{n+1}\right)^5 \to 2 > 1$ : divergente (et même grossièrement : $\frac{2^n}{n^5} \to +\infty$).`,
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Règle n^α u(n)',
          stepTitle: 'Comparer à Riemann quand ℓ = 1',
          paragraphText:
            r`• Si $n^\alpha u_n \to 0$ avec $\alpha > 1$, alors $u_n = o\left(\frac{1}{n^\alpha}\right)$ : **convergente**.` + '\n' +
            r`• Si $n u_n \to +\infty$ (ou une limite non nulle), la série **diverge**.` + '\n' +
            r`• Utile avec des logarithmes : $\frac{\ln n}{n^3}$ donne $n^2 u_n = \frac{\ln n}{n} \to 0$.`,
          exercise: qcm(
            `${C2}_p3_q6`,
            r`On étudie $u_n = \frac{\ln n}{n^2}$. Quel calcul conclut ?`,
            [r`$n^{3/2}u_n = \frac{\ln n}{\sqrt{n}} \to 0$, donc convergente`, r`$n u_n = \frac{\ln n}{n} \to 0$, donc convergente`, r`$\frac{u_{n+1}}{u_n} \to 1$, donc divergente`, r`$n^2 u_n = \ln n \to +\infty$, donc divergente`],
            0,
            r`Avec $\alpha = \frac{3}{2} > 1$ : $n^{3/2}u_n \to 0$ donc $u_n = o\left(\frac{1}{n^{3/2}}\right)$, convergente. $n u_n \to 0$ ne suffit pas ($\alpha = 1$) ; $n^2u_n \to +\infty$ ne prouve rien.`,
          ),
        },
        relierStep(
          7,
          'les règles de convergence',
          'Associe chaque situation à la règle ou à la conclusion.',
          relier(
            `${C2}_p3_q7`,
            'Relie chaque situation à ce qui convient.',
            [
              ['Factorielle dans u(n)', 'règle de d’Alembert'],
              ['u(n) puissance n-ième', 'règle de Cauchy'],
              ['Limite ℓ = 1', 'on ne peut pas conclure'],
              ['ℓ > 1', 'divergence grossière'],
            ],
            'Les deux règles comparent la série à une série géométrique.',
          ),
        ),
      ],
    }),
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C2}_p4`,
      order: 4,
      title: 'Séries de signe quelconque',
      summary: 'Utiliser la convergence absolue, le critère spécial des séries alternées et la majoration du reste, puis le produit de Cauchy et la permutation des termes.',
      conceptExplanation: r`Une série $\sum u_n$ (réelle ou complexe) est **absolument convergente** si $\sum |u_n|$ converge. Comme pour les intégrales, **l’absolue convergence entraîne la convergence**. On étudie donc d’abord $\sum |u_n|$, à termes positifs.

**Critère spécial des séries alternées** (Leibniz) : si $u_n = (-1)^n a_n$ avec $(a_n)$ **positive, décroissante, de limite nulle**, alors $\sum u_n$ converge. De plus, le reste vérifie $|R_n| \leq a_{n+1}$ : l’erreur est plus petite que le premier terme négligé, et elle a le signe de ce terme. Exemple : $\sum_{n \geq 1} \frac{(-1)^{n+1}}{n}$ converge (vers $\ln 2$) mais pas absolument : elle est **semi-convergente**.

Piège : les équivalents ne marchent pas sans signe constant. $u_n = \frac{(-1)^n}{\sqrt{n}}$ et $v_n = \frac{(-1)^n}{\sqrt{n}} + \frac{1}{n}$ sont équivalents, la première converge, la seconde diverge (somme d’une série convergente et de la série harmonique). On utilise alors un **développement limité** pour séparer une partie absolument convergente, une partie alternée et une éventuelle partie divergente.

**Produit de Cauchy** : $c_n = \sum_{k=0}^{n} a_k b_{n-k}$. Si $\sum a_n$ et $\sum b_n$ convergent **absolument**, $\sum c_n$ converge absolument et $\sum c_n = \left(\sum a_n\right)\left(\sum b_n\right)$ (exemple : $e^a e^b = e^{a+b}$).

**Permutation** : une série absolument convergente garde la même somme quel que soit l’ordre des termes ; on dit qu’elle est **commutativement convergente**, et c’est le cas si et seulement si elle converge absolument. Une série semi-convergente peut, par réarrangement, avoir n’importe quelle somme (théorème de Riemann).`,
      keyRule: r`Absolue convergence ⇒ convergence. Série alternée $(-1)^n a_n$, $a_n$ décroissante vers 0 : converge et $|R_n| \leq a_{n+1}$. Pas d’équivalents sans signe constant.`,
      workedExample: {
        title: 'Approcher ln 2 avec une précision garantie',
        statement: r`On veut approcher $\ln 2 = \sum_{n=1}^{+\infty} \frac{(-1)^{n+1}}{n}$ à $10^{-3}$ près par une somme partielle. Combien de termes faut-il ?`,
        methodSteps: [
          r`La série est alternée, avec $a_n = \frac{1}{n}$ positive, décroissante, de limite nulle.`,
          r`Le reste vérifie $|R_N| \leq a_{N+1} = \frac{1}{N + 1}$.`,
          r`$\frac{1}{N + 1} \leq 10^{-3}$ dès que $N \geq 999$.`,
        ],
        conclusion: 'Il faut 999 termes : la série converge très lentement, ce qui est typique d’une série semi-convergente.',
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Convergence absolue',
          stepTitle: 'Étudier la série des valeurs absolues',
          paragraphText:
            r`$\sum u_n$ est **absolument convergente** si $\sum |u_n|$ converge ; elle est alors convergente.` + '\n' +
            r`• $\sum |u_n|$ est à termes positifs : on lui applique tous les critères précédents.` + '\n' +
            r`• Exemple : $\left|\frac{\cos n}{n^2}\right| \leq \frac{1}{n^2}$ : convergence absolue.`,
          exercise: qcm(
            `${C2}_p4_q1`,
            r`Que peut-on dire de la série $\sum_{n \geq 1} \frac{(-1)^n}{n^2}$ ?`,
            ['Elle est absolument convergente', 'Elle est semi-convergente', 'Elle diverge', 'Elle diverge grossièrement'],
            0,
            r`$\left|\frac{(-1)^n}{n^2}\right| = \frac{1}{n^2}$, terme d’une série de Riemann convergente : convergence absolue (sa somme vaut $-\frac{\pi^2}{12}$).`,
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Séries alternées',
          stepTitle: 'Le critère spécial des séries alternées',
          paragraphText:
            r`Si $u_n = (-1)^n a_n$ avec $(a_n)$ **positive, décroissante et de limite nulle**, alors $\sum u_n$ **converge**.` + '\n' +
            r`• Les sommes partielles oscillent autour de la somme en se resserrant.` + '\n' +
            r`• Exemple : $\sum \frac{(-1)^{n+1}}{n} = \ln 2$, semi-convergente.`,
          visualSchema: FIG.alternee,
          exercise: qcm(
            `${C2}_p4_q2`,
            r`Quelle est la nature de $\sum_{n \geq 1} \frac{(-1)^n}{\sqrt{n}}$ ?`,
            ['Semi-convergente', 'Absolument convergente', 'Divergente', 'Grossièrement divergente'],
            0,
            r`$\frac{1}{\sqrt{n}}$ est positive, décroissante, de limite nulle : la série alternée converge. Mais $\sum \frac{1}{\sqrt{n}}$ diverge : la convergence n’est pas absolue.`,
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Reste',
          stepTitle: 'Majorer l’erreur d’une série alternée',
          paragraphText:
            r`Sous les hypothèses du critère : $|R_n| \leq a_{n+1}$.` + '\n' +
            r`• L’erreur est plus petite que le **premier terme négligé**.` + '\n' +
            r`• Exemple : pour $\sum \frac{(-1)^{n+1}}{n}$, s’arrêter à $n = 99$ donne une erreur inférieure à $\frac{1}{100}$.`,
          exercise: qcm(
            `${C2}_p4_q3`,
            r`On approche $\sum_{n=1}^{+\infty} \frac{(-1)^{n+1}}{n^2}$ par la somme de ses 9 premiers termes. Quelle majoration de l’erreur obtient-on ?`,
            [r`$\frac{1}{100}$`, r`$\frac{1}{81}$`, r`$\frac{1}{10}$`, r`$\frac{1}{9}$`],
            0,
            r`Le premier terme négligé est $a_{10} = \frac{1}{10^2} = \frac{1}{100}$ : $|R_9| \leq \frac{1}{100}$.`,
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Équivalents',
          stepTitle: 'Deux séries équivalentes de natures différentes',
          paragraphText:
            r`Sans signe constant, l’équivalence ne conserve pas la nature :` + '\n' +
            r`• $\frac{(-1)^n}{\sqrt{n}}$ et $\frac{(-1)^n}{\sqrt{n}} + \frac{1}{n}$ sont équivalents ;` + '\n' +
            r`• la première série converge, la seconde diverge (on lui ajoute la série harmonique).` + '\n' +
            r`On fait alors un **développement limité** pour séparer les morceaux.`,
          exercise: vraiFaux(
            `${C2}_p4_q4`,
            r`Vrai ou faux : si $u_n \sim v_n$ et si $\sum v_n$ converge, alors $\sum u_n$ converge, même quand $v_n$ change de signe.`,
            false,
            r`Faux : le résultat n’est vrai que pour des termes de signe constant. Contre-exemple : $v_n = \frac{(-1)^n}{\sqrt{n}}$ et $u_n = v_n + \frac{1}{n}$.`,
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Produit de Cauchy',
          stepTitle: 'Multiplier deux séries',
          paragraphText:
            r`Le **produit de Cauchy** de $\sum a_n$ et $\sum b_n$ est la série de terme $c_n = \sum_{k=0}^{n} a_k b_{n-k}$.` + '\n' +
            r`• Si les deux séries convergent **absolument**, $\sum c_n$ converge absolument et $\sum c_n = \left(\sum a_n\right)\left(\sum b_n\right)$.` + '\n' +
            r`• C’est ainsi qu’on prouve $e^a e^b = e^{a+b}$.`,
          formula: { name: 'Produit de Cauchy', formula: r`c_n = \sum_{k=0}^{n} a_k\, b_{n-k}` },
          exercise: qcm(
            `${C2}_p4_q5`,
            r`On prend $a_n = b_n = \frac{1}{2^n}$. Que vaut le terme $c_2$ de leur produit de Cauchy ?`,
            [r`$\frac{3}{4}$`, r`$\frac{1}{16}$`, r`$\frac{1}{4}$`, r`$\frac{1}{2}$`],
            0,
            r`$c_2 = a_0b_2 + a_1b_1 + a_2b_0 = \frac{1}{4} + \frac{1}{4} + \frac{1}{4} = \frac{3}{4}$ (en général $c_n = \frac{n + 1}{2^n}$, de somme $2 \times 2 = 4$).`,
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Permutation',
          stepTitle: 'Peut-on changer l’ordre des termes ?',
          paragraphText:
            r`• Une série **absolument convergente** garde la même somme dans n’importe quel ordre : elle est **commutativement convergente**.` + '\n' +
            r`• Une série **semi-convergente** peut, en réordonnant ses termes, avoir n’importe quelle somme (théorème de Riemann).` + '\n' +
            r`L’ordre des termes compte pour $\sum \frac{(-1)^{n+1}}{n}$.`,
          visualSchema: FIG.methodeSeries,
          exercise: trou(
            `${C2}_p4_q6`,
            'Une série est commutativement convergente si et seulement si elle est ___ convergente.',
            ['absolument', 'semi-', 'grossièrement', 'uniformément'],
            0,
            'Seules les séries absolument convergentes ont une somme indépendante de l’ordre des termes.',
          ),
        },
        relierStep(
          7,
          'les séries de signe quelconque',
          'Associe chaque série à sa nature.',
          relier(
            `${C2}_p4_q7`,
            'Relie chaque série (n ≥ 1) à sa nature.',
            [
              ['Somme des (−1)ⁿ / n²', 'absolument convergente'],
              ['Somme des (−1)ⁿ / n', 'semi-convergente'],
              ['Somme des (−1)ⁿ', 'grossièrement divergente'],
              ['Reste d’une série alternée', 'au plus le premier terme négligé'],
            ],
            'On commence toujours par la valeur absolue, puis on regarde si la série est alternée.',
          ),
        ),
      ],
    }),
  ],
};
