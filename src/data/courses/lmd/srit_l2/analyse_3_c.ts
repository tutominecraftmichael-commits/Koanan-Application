import type { CurriculumChapter } from '../../../../lib/curriculum/types';
import { makePoint, qcm, relier, relierStep, trou, vraiFaux } from '../entd_l2/_helpers';
import { chaines, courbe, processus, relation } from './_figures';

const r = String.raw;
const C5 = 'lmd_srit_l2_analyse_3_ch5';
const SOURCE = 'SRIT L2 — Analyse 3 (suites de fonctions et séries)';

const FIG = {
  zones: chaines(
    'Les trois zones d’une série entière',
    'Le rayon R partage le plan : convergence absolue dans le disque ouvert, divergence grossière à l’extérieur, aucun résultat général sur le cercle.',
    ['Où est z ?', 'Comportement de Σ aₙzⁿ', 'Pourquoi'],
    [
      ['|z| < R', 'converge absolument', 'lemme d’Abel'],
      ['|z| > R', 'diverge grossièrement', '(aₙzⁿ) non bornée'],
      ['|z| = R', 'tout est possible', 'étude au cas par cas'],
    ],
    ['blue', 'violet', 'green'],
  ),
  exemplesR: relation(
    'Quelques rayons de convergence',
    'Le rayon ne dépend que de la vitesse de croissance des coefficients.',
    ['Série entière', 'Rayon R', 'Sur le cercle |z| = R'],
    [
      ['Σ zⁿ', '1', 'diverge partout (terme de module 1)'],
      ['Σ zⁿ / n', '1', 'diverge en z = 1, converge en z = − 1'],
      ['Σ zⁿ / n²', '1', 'converge absolument partout'],
      ['Σ zⁿ / n!', '+∞', 'pas de cercle'],
      ['Σ n! zⁿ', '0', 'converge seulement en z = 0'],
    ],
  ),
  calculR: processus('Calculer un rayon de convergence', 'On essaie les outils dans cet ordre.', {
    direction: 'vertical',
    steps: [
      { label: '1. Coefficients usuels : équivalent ou comparaison avec une série connue', kind: 'start', color: 'blue' },
      { label: '2. d’Alembert sur |aₙ₊₁ / aₙ| → ℓ, alors R = 1/ℓ', kind: 'process', color: 'violet' },
      { label: '3. Série lacunaire (z²ⁿ…) : d’Alembert sur le terme entier |aₙzⁿ|', kind: 'process', color: 'orange' },
      { label: '4. Convergence ou divergence en un point z₀ : encadrer R par |z₀|', kind: 'end', color: 'green' },
    ],
  }),
  exponentielle: courbe(
    'Les sommes partielles de la série de eˣ',
    'Chaque polynôme 1 + x + x²/2 + … colle à eˣ sur un intervalle de plus en plus grand : le rayon est infini.',
    {
      xMin: -3, xMax: 3, yMin: -1, yMax: 10, xStep: 1, yStep: 2, xLabel: 'x', yLabel: 'y',
      curves: [
        { label: 'eˣ', color: 'green', pieces: [{ expr: 'exp(x)', from: -3, to: 2.3 }] },
        { label: '1 + x', color: 'slate', pieces: [{ expr: '1+x', from: -2, to: 3 }] },
        { label: 'degré 2', color: 'violet', pieces: [{ expr: '1+x+x^2/2', from: -3, to: 3 }] },
        { label: 'degré 4', color: 'blue', pieces: [{ expr: '1+x+x^2/2+x^3/6+x^4/24', from: -3, to: 2.75 }] },
      ],
    },
  ),
  operations: chaines(
    'Opérations sur les séries entières',
    'Le rayon se conserve par dérivation et intégration ; pour une somme ou un produit, on a seulement une minoration.',
    ['Opération', 'Nouvelle série', 'Rayon'],
    [
      ['Dérivation', 'Σ n aₙ xⁿ⁻¹', 'R (inchangé)'],
      ['Primitive', 'Σ aₙ xⁿ⁺¹ / (n + 1)', 'R (inchangé)'],
      ['Somme', 'Σ (aₙ + bₙ) xⁿ', '≥ min(Ra, Rb)'],
      ['Produit de Cauchy', 'Σ cₙ xⁿ', '≥ min(Ra, Rb)'],
    ],
    ['blue', 'violet', 'green'],
  ),
  usuels: relation(
    'Les développements en série entière usuels',
    'À connaître par cœur, avec leur intervalle de validité.',
    ['Fonction', 'Développement', 'Rayon'],
    [
      ['eˣ', 'Σ xⁿ / n!', '+∞'],
      ['cos x', 'Σ (−1)ⁿ x²ⁿ / (2n)!', '+∞'],
      ['sin x', 'Σ (−1)ⁿ x²ⁿ⁺¹ / (2n + 1)!', '+∞'],
      ['1 / (1 − x)', 'Σ xⁿ', '1'],
      ['ln(1 + x)', 'Σ (−1)ⁿ⁺¹ xⁿ / n (n ≥ 1)', '1'],
      ['arctan x', 'Σ (−1)ⁿ x²ⁿ⁺¹ / (2n + 1)', '1'],
      ['(1 + x)^α', 'Σ α(α − 1)…(α − n + 1) xⁿ / n!', '1 (α non entier)'],
    ],
  ),
  sinus: courbe(
    'Le sinus et ses premières sommes partielles',
    'x, puis x − x³/6, puis x − x³/6 + x⁵/120 : chaque terme ajouté prolonge la zone où l’approximation est bonne.',
    {
      xMin: -5, xMax: 5, yMin: -2, yMax: 2, xStep: 1, yStep: 0.5, xLabel: 'x', yLabel: 'y',
      curves: [
        { label: 'sin x', color: 'green', pieces: [{ expr: 'sin(x)', from: -5, to: 5 }] },
        { label: 'x', color: 'slate', pieces: [{ expr: 'x', from: -2, to: 2 }] },
        { label: 'x − x³/6', color: 'violet', pieces: [{ expr: 'x-x^3/6', from: -3.2, to: 3.2 }] },
        { label: '+ x⁵/120', color: 'blue', pieces: [{ expr: 'x-x^3/6+x^5/120', from: -4.2, to: 4.2 }] },
      ],
    },
  ),
  methodeDSE: processus('Développer une fonction en série entière', 'On part presque toujours d’un développement usuel.', {
    direction: 'vertical',
    steps: [
      { label: '1. Opérations sur les DSE usuels : substitution, somme, produit', kind: 'start', color: 'blue' },
      { label: '2. Dériver ou intégrer un DSE connu (arctan, ln)', kind: 'process', color: 'violet' },
      { label: '3. Équation différentielle : chercher y = Σ aₙxⁿ, relation entre les aₙ', kind: 'process', color: 'orange' },
      { label: '4. Taylor : montrer que le reste tend vers 0', kind: 'end', color: 'green' },
    ],
  }),
};

export const ANALYSE3_CH5: CurriculumChapter = {
  id: C5,
  subjectId: 'lmd_analyse_3',
  gradeLevel: 'lmd_srit_l2',
  order: 5,
  title: 'Chapitre 5 — Les séries entières',
  summary:
    'Définir le rayon de convergence d’une série entière (lemme d’Abel), le calculer (d’Alembert, comparaison, étude en un point), étudier la continuité, la dérivation et l’intégration de la somme, et développer en série entière les fonctions usuelles par opérations, équation différentielle ou formule de Taylor.',
  contentVersion: 2,
  source: `${SOURCE}, chapitre 5`,
  points: [
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C5}_p1`,
      order: 1,
      title: 'Le rayon de convergence',
      summary: 'Définir une série entière, énoncer le lemme d’Abel, définir le rayon de convergence et décrire le comportement dans le disque, à l’extérieur et sur le cercle.',
      conceptExplanation: r`Une **série entière** est une série de fonctions de la forme $\sum a_n z^n$, où les $a_n$ sont des nombres (réels ou complexes) et $z$ une variable réelle ou complexe. Ce sont des « polynômes de degré infini » : $\sum z^n$, $\sum \frac{z^n}{n!}$, $\sum n z^n$…

**Lemme d’Abel** : si la suite $(a_n z_0^n)$ est **bornée**, alors pour tout $z$ tel que $|z| < |z_0|$, la série $\sum a_n z^n$ converge **absolument**. (Idée : $|a_n z^n| = |a_n z_0^n| \left|\frac{z}{z_0}\right|^n \leq M q^n$ avec $q < 1$.)

On en déduit l’existence du **rayon de convergence** $R = \sup\{r \geq 0 : (a_n r^n) \text{ est bornée}\}$, nombre de $[0, +\infty]$, tel que :
• si $|z| < R$, la série converge absolument ;
• si $|z| > R$, la suite $(a_n z^n)$ n’est pas bornée : la série **diverge grossièrement** ;
• si $|z| = R$, on ne peut **rien dire** en général.

Le disque $\{|z| < R\}$ est le **disque ouvert de convergence** ; pour une variable réelle, c’est l’intervalle $]-R, R[$.

Exemples : $\sum z^n$ a pour rayon 1 ; $\sum \frac{z^n}{n!}$ a un rayon infini ; $\sum n!\,z^n$ a un rayon nul. Sur le cercle $|z| = 1$, les trois séries $\sum z^n$ (diverge partout), $\sum \frac{z^n}{n}$ (diverge en 1, converge en $-1$) et $\sum \frac{z^n}{n^2}$ (converge partout) ont le même rayon et trois comportements différents.`,
      keyRule: r`Rayon $R$ : convergence absolue pour $|z| < R$, divergence grossière pour $|z| > R$, rien de général pour $|z| = R$. Lemme d’Abel : $(a_n z_0^n)$ bornée ⇒ CA pour $|z| < |z_0|$.`,
      workedExample: {
        title: 'Étudier le bord de l’intervalle',
        statement: r`La série $\sum_{n \geq 1} \frac{x^n}{\sqrt{n}}$ a pour rayon 1. Étudier sa nature en $x = 1$ et en $x = -1$.`,
        methodSteps: [
          r`En $x = 1$ : $\sum \frac{1}{\sqrt{n}}$ est une série de Riemann avec $\alpha = \frac{1}{2} \leq 1$ : divergente.`,
          r`En $x = -1$ : $\sum \frac{(-1)^n}{\sqrt{n}}$, avec $\frac{1}{\sqrt{n}}$ positive, décroissante, de limite nulle : convergente (série alternée).`,
          r`Domaine de convergence réel : $[-1, 1[$.`,
        ],
        conclusion: 'Sur le bord, on étudie chaque point avec les outils des séries numériques.',
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Série entière',
          stepTitle: 'Une série de puissances',
          paragraphText:
            r`Une **série entière** est une série $\sum a_n z^n$ : des coefficients $a_n$ multipliés par les puissances de $z$.` + '\n' +
            r`• Exemples : $\sum z^n$, $\sum \frac{z^n}{n!}$, $\sum n^2 z^n$.` + '\n' +
            r`• Pour $z$ fixé, on obtient une série numérique.`,
          exercise: qcm(
            `${C5}_p1_q1`,
            r`Laquelle de ces séries de fonctions est une série entière ?`,
            [r`$\sum \frac{x^n}{3^n}$`, r`$\sum \frac{1}{n^x}$`, r`$\sum \sin(nx)$`, r`$\sum e^{-nx}$`],
            0,
            r`Seule $\sum \frac{1}{3^n} x^n$ est de la forme $\sum a_n x^n$, avec $a_n = \frac{1}{3^n}$.`,
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Lemme d’Abel',
          stepTitle: 'Bornée en un point, convergente à l’intérieur',
          paragraphText:
            r`Si $(a_n z_0^n)$ est **bornée**, alors $\sum a_n z^n$ converge **absolument** pour tout $|z| < |z_0|$.` + '\n' +
            r`• Preuve : $|a_n z^n| \leq M q^n$ avec $q = \left|\frac{z}{z_0}\right| < 1$.` + '\n' +
            r`• On compare à une série géométrique convergente.`,
          exercise: qcm(
            `${C5}_p1_q2`,
            r`On sait que la suite $(a_n 5^n)$ est bornée. Que peut-on affirmer ?`,
            [r`$\sum a_n z^n$ converge absolument pour $|z| < 5$`, r`$\sum a_n z^n$ converge pour $|z| > 5$`, r`$\sum a_n 5^n$ converge`, r`$\sum a_n z^n$ diverge pour $|z| < 5$`],
            0,
            r`Lemme d’Abel avec $z_0 = 5$ : convergence absolue pour $|z| < 5$. Rien n’est dit en $|z| = 5$ (une suite bornée peut avoir une série divergente).`,
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Rayon de convergence',
          stepTitle: 'Le rayon partage le plan en trois zones',
          paragraphText:
            r`$R = \sup\{r \geq 0 : (a_n r^n) \text{ bornée}\}$, dans $[0, +\infty]$ :` + '\n' +
            r`• $|z| < R$ : convergence **absolue** ;` + '\n' +
            r`• $|z| > R$ : divergence **grossière** ;` + '\n' +
            r`• $|z| = R$ : **aucun résultat général**.`,
          visualSchema: FIG.zones,
          exercise: trou(
            `${C5}_p1_q3`,
            r`Si $|z| > R$, la série entière diverge ___.`,
            ['grossièrement', 'lentement', 'absolument', 'uniformément'],
            0,
            r`Pour $|z| > R$, la suite $(a_n z^n)$ n’est pas bornée, donc ne tend pas vers 0 : divergence grossière.`,
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Cercle',
          stepTitle: 'Sur le cercle, tout est possible',
          paragraphText:
            r`$\sum z^n$, $\sum \frac{z^n}{n}$ et $\sum \frac{z^n}{n^2}$ ont toutes le rayon 1, mais sur $|z| = 1$ :` + '\n' +
            r`• $\sum z^n$ diverge partout ;` + '\n' +
            r`• $\sum \frac{z^n}{n}$ diverge en 1 et converge en $-1$ ;` + '\n' +
            r`• $\sum \frac{z^n}{n^2}$ converge absolument partout.`,
          visualSchema: FIG.exemplesR,
          exercise: vraiFaux(
            `${C5}_p1_q4`,
            r`Vrai ou faux : une série entière de rayon $R$ converge toujours au point $z = R$.`,
            false,
            r`Faux : sur le cercle $|z| = R$ on ne peut rien dire en général. $\sum z^n$, de rayon 1, diverge en $z = 1$.`,
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'exemple',
          stepBadge: 'Exemple',
          stepTheme: 'Rayons extrêmes',
          stepTitle: 'Rayon infini, rayon nul',
          paragraphText:
            r`• $\sum \frac{z^n}{n!}$ : converge pour tout $z$ (d’Alembert), $R = +\infty$ ; sa somme est $e^z$.` + '\n' +
            r`• $\sum n!\,z^n$ : pour $z \neq 0$, $|n!\,z^n| \to +\infty$, donc $R = 0$.` + '\n' +
            r`• Une série de rayon nul ne converge qu’en $z = 0$.`,
          exercise: qcm(
            `${C5}_p1_q5`,
            r`Quel est le rayon de convergence de $\sum_{n \geq 0} \frac{z^n}{(2n)!}$ ?`,
            [r`$+\infty$`, r`$1$`, r`$2$`, r`$0$`],
            0,
            r`$\left|\frac{a_{n+1}}{a_n}\right| = \frac{(2n)!}{(2n + 2)!} = \frac{1}{(2n + 1)(2n + 2)} \to 0$ : le rayon est infini.`,
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Bord réel',
          stepTitle: 'Étudier les bornes de ]−R, R[',
          paragraphText:
            r`En variable réelle, on étudie séparément $x = R$ et $x = -R$ avec les séries numériques :` + '\n' +
            r`• Riemann, comparaison, séries alternées ;` + '\n' +
            r`• exemple : $\sum \frac{x^n}{n}$ converge sur $[-1, 1[$ exactement.`,
          exercise: qcm(
            `${C5}_p1_q6`,
            r`La série $\sum_{n \geq 1} \frac{x^n}{n^3}$ a pour rayon 1. Quel est son domaine de convergence réel ?`,
            [r`$[-1, 1]$`, r`$]-1, 1[$`, r`$[-1, 1[$`, r`$]-1, 1]$`],
            0,
            r`En $x = \pm 1$, $\left|\frac{(\pm 1)^n}{n^3}\right| = \frac{1}{n^3}$, série de Riemann convergente : convergence absolue aux deux bornes.`,
          ),
        },
        relierStep(
          7,
          'le rayon de convergence',
          'Associe chaque série entière à son rayon.',
          relier(
            `${C5}_p1_q7`,
            'Relie chaque série entière à son rayon de convergence.',
            [
              ['Σ zⁿ / n!', '+∞'],
              ['Σ n! zⁿ', '0'],
              ['Σ zⁿ / n²', '1'],
              ['Σ zⁿ / 4ⁿ', '4'],
            ],
            'Plus les coefficients décroissent vite, plus le rayon est grand.',
          ),
        ),
      ],
    }),
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C5}_p2`,
      order: 2,
      title: 'Calculer un rayon de convergence',
      summary: 'Calculer le rayon par la règle de d’Alembert, par comparaison ou équivalence des coefficients, et par l’étude de la série en un point.',
      conceptExplanation: r`**Règle de d’Alembert** : si $a_n \neq 0$ à partir d’un rang et $\left|\frac{a_{n+1}}{a_n}\right| \to \ell \in [0, +\infty]$, alors $R = \frac{1}{\ell}$ (avec $R = +\infty$ si $\ell = 0$ et $R = 0$ si $\ell = +\infty$). Exemple : $a_n = \frac{2^n}{n}$ donne $\ell = 2$, donc $R = \frac{1}{2}$.

**Série lacunaire** : si seules certaines puissances apparaissent (par exemple $\sum \frac{z^{2n}}{4^n}$), les coefficients $a_n$ sont nuls une fois sur deux et la règle ne s’applique pas aux $a_n$. On applique alors d’Alembert **à la série numérique** $\sum |u_n(z)|$ : $\left|\frac{u_{n+1}}{u_n}\right| = \frac{|z|^2}{4} < 1$ si et seulement si $|z| < 2$, donc $R = 2$.

**Comparaison** : si $|a_n| \leq |b_n|$ (à partir d’un rang), alors $R_a \geq R_b$. Si $a_n \sim b_n$, les deux séries ont **le même rayon**. Conséquence : $\sum n^\alpha z^n$ a pour rayon 1 pour tout réel $\alpha$, et le rayon d’une série à coefficients fractions rationnelles en $n$ (non nulles) vaut 1.

**Étude en un point** $z_0$ : si $\sum a_n z_0^n$ converge, alors $R \geq |z_0|$ ; si elle diverge, $R \leq |z_0|$ ; si elle est **semi-convergente** (converge sans converger absolument), alors $R = |z_0|$ exactement. Exemple : $\sum \frac{(-1)^n}{n}$ est semi-convergente, donc $\sum \frac{z^n}{n}$ a pour rayon 1.`,
      keyRule: r`D’Alembert : $\left|\frac{a_{n+1}}{a_n}\right| \to \ell$ ⇒ $R = \frac{1}{\ell}$. Série lacunaire : d’Alembert sur le terme entier. $a_n \sim b_n$ ⇒ même rayon. Semi-convergence en $z_0$ ⇒ $R = |z_0|$.`,
      workedExample: {
        title: 'Une série lacunaire',
        statement: r`Déterminer le rayon de convergence de $\sum_{n \geq 0} \frac{z^{3n}}{8^n}$.`,
        methodSteps: [
          r`Les coefficients de $z^k$ sont nuls quand $k$ n’est pas multiple de 3 : on travaille sur $u_n = \frac{z^{3n}}{8^n}$.`,
          r`Pour $z \neq 0$ : $\left|\frac{u_{n+1}}{u_n}\right| = \frac{|z|^3}{8}$.`,
          r`La série converge si $\frac{|z|^3}{8} < 1$, soit $|z| < 2$, et diverge si $|z| > 2$.`,
        ],
        conclusion: r`Le rayon de convergence vaut $R = 2$.`,
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'D’Alembert',
          stepTitle: 'La règle de d’Alembert pour le rayon',
          paragraphText:
            r`Si $\left|\frac{a_{n+1}}{a_n}\right| \to \ell$, alors $R = \frac{1}{\ell}$.` + '\n' +
            r`• $\ell = 0$ : $R = +\infty$ ; $\ell = +\infty$ : $R = 0$.` + '\n' +
            r`• Exemple : $a_n = \frac{2^n}{n}$, $\ell = 2$, $R = \frac{1}{2}$.`,
          formula: { name: 'Rayon par d’Alembert', formula: r`\left|\frac{a_{n+1}}{a_n}\right| \longrightarrow \ell \quad\Longrightarrow\quad R = \frac{1}{\ell}` },
          visualSchema: FIG.calculR,
          exercise: qcm(
            `${C5}_p2_q1`,
            r`Quel est le rayon de convergence de $\sum_{n \geq 1} \frac{3^n}{n^2} z^n$ ?`,
            [r`$\frac{1}{3}$`, r`$3$`, r`$1$`, r`$+\infty$`],
            0,
            r`$\left|\frac{a_{n+1}}{a_n}\right| = 3\left(\frac{n}{n+1}\right)^2 \to 3$, donc $R = \frac{1}{3}$.`,
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'exemple',
          stepBadge: 'Exemple',
          stepTheme: 'Factorielles',
          stepTitle: 'Des coefficients avec factorielles',
          paragraphText:
            r`La règle de d’Alembert est efficace avec les factorielles :` + '\n' +
            r`• $a_n = \frac{n!}{n^n}$ : $\frac{a_{n+1}}{a_n} = \left(\frac{n}{n+1}\right)^n \to \frac{1}{e}$, donc $R = e$ ;` + '\n' +
            r`• $a_n = \frac{1}{n!}$ : $\ell = 0$, $R = +\infty$.`,
          exercise: qcm(
            `${C5}_p2_q2`,
            r`Quel est le rayon de convergence de $\sum_{n \geq 0} \frac{(n!)^2}{(2n)!} z^n$ ?`,
            [r`$4$`, r`$\frac{1}{4}$`, r`$2$`, r`$1$`],
            0,
            r`$\frac{a_{n+1}}{a_n} = \frac{(n+1)^2}{(2n+1)(2n+2)} \to \frac{1}{4}$, donc $R = 4$.`,
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Série lacunaire',
          stepTitle: 'Quand une puissance sur deux manque',
          paragraphText:
            r`Pour $\sum \frac{z^{2n}}{4^n}$, les coefficients des puissances impaires sont **nuls** : le quotient $\frac{a_{n+1}}{a_n}$ n’a pas de sens.` + '\n' +
            r`• On applique d’Alembert au **terme entier** : $\left|\frac{u_{n+1}}{u_n}\right| = \frac{|z|^2}{4}$.` + '\n' +
            r`• Convergence si $|z|^2 < 4$ : $R = 2$ (et non $4$).`,
          exercise: qcm(
            `${C5}_p2_q3`,
            r`Quel est le rayon de convergence de $\sum_{n \geq 0} \frac{z^{2n}}{9^n}$ ?`,
            [r`$3$`, r`$9$`, r`$\frac{1}{9}$`, r`$\frac{1}{3}$`],
            0,
            r`$\left|\frac{u_{n+1}}{u_n}\right| = \frac{|z|^2}{9} < 1$ si et seulement si $|z| < 3$ : $R = 3$. Répondre 9 revient à oublier que la puissance est $2n$.`,
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Comparaison',
          stepTitle: 'Comparer les coefficients',
          paragraphText:
            r`• Si $|a_n| \leq |b_n|$ : $R_a \geq R_b$.` + '\n' +
            r`• Si $a_n \sim b_n$ : **même rayon**.` + '\n' +
            r`• Conséquence : $\sum n^\alpha z^n$ a pour rayon 1 pour tout $\alpha$ réel.`,
          exercise: qcm(
            `${C5}_p2_q4`,
            r`Quel est le rayon de convergence de $\sum_{n \geq 1} \frac{n^2 + 1}{n^5 + 3}\, z^n$ ?`,
            [r`$1$`, r`$\frac{1}{3}$`, r`$3$`, r`$+\infty$`],
            0,
            r`$a_n \sim \frac{1}{n^3}$, et $\sum \frac{z^n}{n^3}$ a pour rayon 1 : même rayon, $R = 1$. Le degré des polynômes ne change pas le rayon.`,
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Étude en un point',
          stepTitle: 'Encadrer R par un point connu',
          paragraphText:
            r`Pour un point $z_0$ :` + '\n' +
            r`• $\sum a_n z_0^n$ converge ⇒ $R \geq |z_0|$ ;` + '\n' +
            r`• $\sum a_n z_0^n$ diverge ⇒ $R \leq |z_0|$ ;` + '\n' +
            r`• **semi-convergente** en $z_0$ ⇒ $R = |z_0|$.`,
          exercise: qcm(
            `${C5}_p2_q5`,
            r`On sait que $\sum a_n 2^n$ converge mais que $\sum |a_n| 2^n$ diverge. Que vaut le rayon de $\sum a_n z^n$ ?`,
            [r`$R = 2$`, r`$R > 2$`, r`$R < 2$`, r`On ne peut pas savoir`],
            0,
            r`Convergence en $z_0 = 2$ ⇒ $R \geq 2$. Si l’on avait $R > 2$, la série convergerait absolument en 2. Donc $R = 2$.`,
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'exemple',
          stepBadge: 'Exemple',
          stepTheme: 'Coefficients bornés',
          stepTitle: 'Des coefficients bornés sans limite',
          paragraphText:
            r`Pour $a_n = \cos n$ ou $a_n = (-1)^n$, d’Alembert ne s’applique pas.` + '\n' +
            r`• $|a_n| \leq 1$ ⇒ $R \geq 1$ (comparaison avec $\sum z^n$) ;` + '\n' +
            r`• en $z = 1$, $a_n$ ne tend pas vers 0 : divergence, donc $R \leq 1$.` + '\n' +
            r`Conclusion : $R = 1$.`,
          exercise: vraiFaux(
            `${C5}_p2_q6`,
            r`Vrai ou faux : la série entière $\sum (2 + \sin n)\, z^n$ a pour rayon de convergence 1.`,
            true,
            r`Vrai : $1 \leq 2 + \sin n \leq 3$. Le majorant donne $R \geq 1$ ; en $z = 1$ le terme général, au moins égal à 1, ne tend pas vers 0, donc $R \leq 1$.`,
          ),
        },
        relierStep(
          7,
          'le calcul du rayon',
          'Associe chaque situation à l’outil ou au résultat.',
          relier(
            `${C5}_p2_q7`,
            'Relie chaque situation à ce qui convient.',
            [
              ['|aₙ₊₁ / aₙ| → ℓ', 'R = 1/ℓ'],
              ['Série en z²ⁿ', 'd’Alembert sur le terme entier'],
              ['aₙ ∼ bₙ', 'même rayon'],
              ['Semi-convergence en z₀', 'R = |z₀|'],
            ],
            'Le rayon se calcule presque toujours par l’un de ces quatre arguments.',
          ),
        ),
      ],
    }),
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C5}_p3`,
      order: 3,
      title: 'Propriétés de la somme',
      summary: 'Utiliser la convergence normale sur les disques fermés pour la continuité, dériver et intégrer terme à terme, relier coefficients et dérivées, et opérer sur les séries entières.',
      conceptExplanation: r`Soit $\sum a_n z^n$ de rayon $R > 0$ et de somme $S$.

**Convergence normale** : pour tout $r$ avec $0 < r < R$, la série converge **normalement** sur le disque fermé $\{|z| \leq r\}$, car $|a_n z^n| \leq |a_n| r^n$ et $\sum |a_n| r^n$ converge. On en déduit que $S$ est **continue** sur le disque ouvert. En revanche, la convergence n’est **pas uniforme** sur le disque ouvert en général ($\sum x^n$ sur $]-1, 1[$).

**Série dérivée** : $\sum n a_n z^{n-1}$ a le **même rayon** $R$. Même chose pour la série des primitives $\sum \frac{a_n}{n + 1} z^{n+1}$.

**Variable réelle** : sur $]-R, R[$, $S$ est de classe $C^\infty$ ; on dérive terme à terme autant de fois qu’on veut, et on intègre terme à terme sur tout segment $[0, x] \subset ]-R, R[$ :
$\int_0^x S(t)\,dt = \sum_{n \geq 0} \frac{a_n}{n + 1}x^{n+1}$. En dérivant $n$ fois en 0, on obtient $a_n = \frac{S^{(n)}(0)}{n!}$ : les coefficients sont **uniques**. En particulier, si deux séries entières ont la même somme près de 0, elles ont les mêmes coefficients.

**Opérations** : la somme $\sum (a_n + b_n) z^n$ et le produit de Cauchy $\sum c_n z^n$ (avec $c_n = \sum_{k=0}^n a_k b_{n-k}$) ont un rayon **au moins égal** à $\min(R_a, R_b)$, et leurs sommes sont la somme et le produit des sommes.

Exemple : en dérivant $\sum x^n = \frac{1}{1 - x}$ sur $]-1, 1[$, on obtient $\sum_{n \geq 1} n x^{n-1} = \frac{1}{(1 - x)^2}$ ; en intégrant, $-\ln(1 - x) = \sum_{n \geq 1} \frac{x^n}{n}$.`,
      keyRule: r`CN sur tout disque fermé $|z| \leq r < R$ ⇒ $S$ continue. Dérivée et primitive : même rayon. Sur $]-R, R[$, $S$ est $C^\infty$ et $a_n = \frac{S^{(n)}(0)}{n!}$.`,
      workedExample: {
        title: 'Calculer une somme par dérivation',
        statement: r`Calculer, pour $|x| < 1$, la somme $\sum_{n \geq 0} (n + 1) x^n$, puis la somme $\sum_{n \geq 0} (n + 1)^2 x^n$.`,
        methodSteps: [
          r`$\sum_{n \geq 0} x^{n+1} = \frac{x}{1 - x}$ ; en dérivant terme à terme (rayon 1) : $\sum_{n \geq 0} (n + 1) x^n = \frac{1}{(1 - x)^2}$.`,
          r`On multiplie par $x$ puis on dérive encore : $\sum_{n \geq 0} (n + 1)^2 x^n = \left(\frac{x}{(1 - x)^2}\right)' = \frac{1 + x}{(1 - x)^3}$.`,
          r`Vérification en $x = 0$ : les deux membres valent 1.`,
        ],
        conclusion: r`$\sum_{n \geq 0} (n + 1)^2 x^n = \frac{1 + x}{(1 - x)^3}$ pour $|x| < 1$.`,
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Continuité',
          stepTitle: 'Convergence normale sur les disques fermés',
          paragraphText:
            r`Pour $0 < r < R$, la série converge **normalement** sur $\{|z| \leq r\}$ : $|a_n z^n| \leq |a_n| r^n$.` + '\n' +
            r`• Donc la somme $S$ est **continue** sur le disque ouvert $\{|z| < R\}$.` + '\n' +
            r`• La convergence n’est **pas** uniforme sur tout le disque ouvert en général.`,
          exercise: vraiFaux(
            `${C5}_p3_q1`,
            r`Vrai ou faux : une série entière de rayon $R$ converge toujours uniformément sur tout le disque ouvert $\{|z| < R\}$.`,
            false,
            r`Faux : $\sum x^n$, de rayon 1, ne converge pas uniformément sur $]-1, 1[$ (le reste explose près de 1). La convergence est normale sur chaque disque fermé de rayon $r < R$.`,
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Série dérivée',
          stepTitle: 'Dériver et intégrer sans changer le rayon',
          paragraphText:
            r`• La **série dérivée** $\sum n a_n z^{n-1}$ a le même rayon $R$.` + '\n' +
            r`• La série des **primitives** $\sum \frac{a_n}{n + 1} z^{n+1}$ aussi.` + '\n' +
            r`• Le comportement sur le cercle, lui, peut changer.`,
          visualSchema: FIG.operations,
          exercise: qcm(
            `${C5}_p3_q2`,
            r`La série $\sum a_n x^n$ a pour rayon 5. Quel est le rayon de $\sum n^2 a_n x^n$ ?`,
            [r`$5$`, r`$25$`, r`$\frac{1}{5}$`, r`On ne peut pas savoir`],
            0,
            r`$n^2 a_n$ s’obtient en dérivant deux fois (à des décalages près) : le rayon reste 5. Les facteurs polynomiaux en $n$ ne changent pas le rayon.`,
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Classe C∞',
          stepTitle: 'Les coefficients sont donnés par les dérivées en 0',
          paragraphText:
            r`Sur $]-R, R[$, $S$ est de classe $C^\infty$ et $S^{(k)}(x) = \sum_{n \geq k} \frac{n!}{(n - k)!} a_n x^{n-k}$.` + '\n' +
            r`• En $x = 0$ : $a_n = \frac{S^{(n)}(0)}{n!}$.` + '\n' +
            r`• Les coefficients d’une série entière sont **uniques**.`,
          formula: { name: 'Coefficients', formula: r`a_n = \frac{S^{(n)}(0)}{n!}` },
          exercise: qcm(
            `${C5}_p3_q3`,
            r`On sait que $S(x) = \sum_{n \geq 0} a_n x^n$ avec $a_3 = 2$. Que vaut $S'''(0)$ ?`,
            [r`$12$`, r`$2$`, r`$6$`, r`$\frac{1}{3}$`],
            0,
            r`$S'''(0) = 3!\,a_3 = 6 \times 2 = 12$.`,
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Intégration',
          stepTitle: 'Intégrer terme à terme sur ]−R, R[',
          paragraphText:
            r`Pour $|x| < R$ : $\int_0^x S(t)\,dt = \sum_{n \geq 0} \frac{a_n}{n + 1} x^{n+1}$.` + '\n' +
            r`• Exemple : $\frac{1}{1 + t^2} = \sum (-1)^n t^{2n}$ pour $|t| < 1$ ;` + '\n' +
            r`• en intégrant : $\arctan x = \sum_{n \geq 0} (-1)^n \frac{x^{2n+1}}{2n + 1}$.`,
          exercise: qcm(
            `${C5}_p3_q4`,
            r`En intégrant $\frac{1}{1 - t^2} = \sum_{n \geq 0} t^{2n}$ sur $[0, x]$ ($|x| < 1$), quelle série obtient-on ?`,
            [r`$\sum_{n \geq 0} \frac{x^{2n+1}}{2n + 1}$`, r`$\sum_{n \geq 0} \frac{x^{2n}}{2n}$`, r`$\sum_{n \geq 0} (-1)^n \frac{x^{2n+1}}{2n + 1}$`, r`$\sum_{n \geq 0} 2n\,x^{2n-1}$`],
            0,
            r`$\int_0^x t^{2n}\,dt = \frac{x^{2n+1}}{2n + 1}$. Le résultat est $\frac{1}{2}\ln\frac{1 + x}{1 - x}$ ; sans signe alterné, ce n’est pas $\arctan$.`,
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'exemple',
          stepBadge: 'Exemple',
          stepTheme: 'Calcul de sommes',
          stepTitle: 'Reconnaître une dérivée',
          paragraphText:
            r`Pour sommer $\sum n x^n$, on écrit $n x^n = x \cdot n x^{n-1}$ :` + '\n' +
            r`• $\sum_{n \geq 1} n x^{n-1} = \left(\frac{1}{1 - x}\right)' = \frac{1}{(1 - x)^2}$ ;` + '\n' +
            r`• donc $\sum_{n \geq 1} n x^n = \frac{x}{(1 - x)^2}$ sur $]-1, 1[$.`,
          visualSchema: FIG.exponentielle,
          exercise: qcm(
            `${C5}_p3_q5`,
            r`Avec $\sum_{n \geq 1} n x^{n-1} = \frac{1}{(1 - x)^2}$ pour $|x| < 1$, que vaut $\sum_{n \geq 1} \frac{n}{4^{n-1}}$ ?`,
            [r`$\frac{16}{9}$`, r`$\frac{4}{3}$`, r`$\frac{9}{16}$`, r`$4$`],
            0,
            r`En $x = \frac{1}{4}$ : $\frac{1}{(3/4)^2} = \frac{16}{9}$.`,
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Opérations',
          stepTitle: 'Le rayon d’une somme peut être plus grand',
          paragraphText:
            r`Pour une somme ou un produit : rayon **au moins** $\min(R_a, R_b)$, pas forcément égal.` + '\n' +
            r`• Exemple : $a_n = 1$ et $b_n = -1 + \frac{1}{n!}$ ont chacun le rayon 1.` + '\n' +
            r`• Leur somme $a_n + b_n = \frac{1}{n!}$ a un rayon infini.` + '\n' +
            r`(Si $R_a \neq R_b$, la somme a exactement le rayon $\min(R_a, R_b)$.)`,
          exercise: qcm(
            `${C5}_p3_q6`,
            r`$\sum a_n z^n$ a pour rayon 2 et $\sum b_n z^n$ a pour rayon 5. Quel est le rayon de $\sum (a_n + b_n) z^n$ ?`,
            [r`$2$`, r`$5$`, r`$7$`, r`Au moins 5`],
            0,
            r`Les rayons sont différents : la somme a exactement le rayon $\min(2, 5) = 2$. (Pour $2 < |z| < 5$, l’une converge et l’autre diverge, donc la somme diverge.)`,
          ),
        },
        relierStep(
          7,
          'les propriétés de la somme',
          'Associe chaque propriété à son énoncé.',
          relier(
            `${C5}_p3_q7`,
            'Relie chaque propriété à son énoncé.',
            [
              ['Série dérivée', 'même rayon R'],
              ['Coefficient aₙ', 'S⁽ⁿ⁾(0) / n!'],
              ['Disque fermé de rayon r < R', 'convergence normale'],
              ['Somme de deux séries', 'rayon au moins min(Ra, Rb)'],
            ],
            'Dans le disque ouvert, une série entière se manipule comme un polynôme.',
          ),
        ),
      ],
    }),
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C5}_p4`,
      order: 4,
      title: 'Développements en série entière',
      summary: 'Connaître les développements usuels, développer une fonction par opérations, par équation différentielle ou par la formule de Taylor, et savoir qu’une fonction de classe C∞ n’est pas toujours développable.',
      conceptExplanation: r`Une fonction $f$ est **développable en série entière** (DSE) sur $]-r, r[$ s’il existe une série entière $\sum a_n x^n$ de rayon au moins $r$ telle que $f(x) = \sum_{n=0}^{+\infty} a_n x^n$ sur $]-r, r[$. Alors $f$ est $C^\infty$ et $a_n = \frac{f^{(n)}(0)}{n!}$ : la série est forcément la **série de Taylor** de $f$ en 0.

**Développements usuels** :
• $e^x = \sum \frac{x^n}{n!}$, $\cos x = \sum (-1)^n \frac{x^{2n}}{(2n)!}$, $\sin x = \sum (-1)^n \frac{x^{2n+1}}{(2n + 1)!}$ (rayon infini ; de même $\text{ch}$ et $\text{sh}$ sans les signes) ;
• $\frac{1}{1 - x} = \sum x^n$, $\ln(1 + x) = \sum_{n \geq 1} (-1)^{n+1}\frac{x^n}{n}$, $\arctan x = \sum (-1)^n \frac{x^{2n+1}}{2n + 1}$ (rayon 1) ;
• $(1 + x)^\alpha = 1 + \sum_{n \geq 1} \frac{\alpha(\alpha - 1)\cdots(\alpha - n + 1)}{n!} x^n$ (rayon 1 si $\alpha$ n’est pas un entier naturel ; sinon c’est un polynôme).

**Méthodes** :
1. **Opérations** sur les DSE usuels : substitution ($x \to -x$, $x \to x^2$, $x \to 2x$), combinaison linéaire, produit, décomposition en éléments simples. Exemple : $e^{-x^2} = \sum (-1)^n \frac{x^{2n}}{n!}$.
2. **Dérivation ou intégration** d’un DSE connu ($\arctan$, $\ln$).
3. **Équation différentielle** : si $f$ est solution d’une équation linéaire, on cherche $y = \sum a_n x^n$, on obtient une relation entre les $a_n$, on calcule le rayon, puis on invoque l’unicité de la solution. Exemple : $f(x) = (1 + x)^\alpha$ vérifie $(1 + x) f' = \alpha f$ avec $f(0) = 1$, d’où $a_{n+1} = \frac{\alpha - n}{n + 1} a_n$.
4. **Formule de Taylor** avec reste intégral : on montre que le reste tend vers 0.

**Attention** : une fonction $C^\infty$ n’est **pas toujours** DSE. La fonction $f(x) = e^{-1/x^2}$ (prolongée par $f(0) = 0$) a toutes ses dérivées nulles en 0 : sa série de Taylor est nulle, alors que $f$ ne l’est pas.`,
      keyRule: r`Si $f$ est DSE, $f(x) = \sum \frac{f^{(n)}(0)}{n!} x^n$. Méthodes : opérations sur les DSE usuels, dérivation/intégration, équation différentielle, Taylor. $C^\infty$ ne suffit pas ($e^{-1/x^2}$).`,
      workedExample: {
        title: 'Développer une fraction rationnelle',
        statement: r`Développer en série entière $f(x) = \frac{1}{(1 - x)(1 - 2x)}$ et donner le rayon.`,
        methodSteps: [
          r`Éléments simples : $\frac{1}{(1 - x)(1 - 2x)} = \frac{2}{1 - 2x} - \frac{1}{1 - x}$.`,
          r`$\frac{2}{1 - 2x} = \sum 2^{n+1} x^n$ pour $|x| < \frac{1}{2}$ ; $\frac{1}{1 - x} = \sum x^n$ pour $|x| < 1$.`,
          r`Donc $f(x) = \sum_{n \geq 0} (2^{n+1} - 1) x^n$, avec un rayon $\min\left(\frac{1}{2}, 1\right) = \frac{1}{2}$ (rayons différents).`,
        ],
        conclusion: r`$f(x) = \sum (2^{n+1} - 1) x^n$ pour $|x| < \frac{1}{2}$ ; par exemple $a_2 = 7$.`,
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'DSE',
          stepTitle: 'Une fonction égale à sa série de Taylor',
          paragraphText:
            r`$f$ est **DSE** sur $]-r, r[$ si $f(x) = \sum a_n x^n$ sur cet intervalle.` + '\n' +
            r`• Alors $f$ est $C^\infty$ et $a_n = \frac{f^{(n)}(0)}{n!}$.` + '\n' +
            r`• La série est donc la **série de Taylor** de $f$ en 0 : elle est unique.`,
          visualSchema: FIG.sinus,
          exercise: qcm(
            `${C5}_p4_q1`,
            r`Si $f$ est développable en série entière près de 0, quel est le coefficient de $x^4$ ?`,
            [r`$\frac{f^{(4)}(0)}{24}$`, r`$f^{(4)}(0)$`, r`$\frac{f^{(4)}(0)}{4}$`, r`$\frac{f(0)}{24}$`],
            0,
            r`$a_4 = \frac{f^{(4)}(0)}{4!}$ et $4! = 24$.`,
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'DSE usuels',
          stepTitle: 'Les développements à connaître',
          paragraphText:
            r`• Rayon infini : $e^x$, $\cos x$, $\sin x$, $\text{ch}\,x$, $\text{sh}\,x$.` + '\n' +
            r`• Rayon 1 : $\frac{1}{1 - x}$, $\ln(1 + x)$, $\arctan x$, $(1 + x)^\alpha$ ($\alpha$ non entier).` + '\n' +
            r`• Exemple : $\cos x = 1 - \frac{x^2}{2} + \frac{x^4}{24} - \dots$`,
          visualSchema: FIG.usuels,
          exercise: qcm(
            `${C5}_p4_q2`,
            r`Quel est le coefficient de $x^5$ dans le développement de $\sin x$ ?`,
            [r`$\frac{1}{120}$`, r`$-\frac{1}{120}$`, r`$\frac{1}{5}$`, r`$-\frac{1}{6}$`],
            0,
            r`$\sin x = x - \frac{x^3}{3!} + \frac{x^5}{5!} - \dots$ et $5! = 120$ : le coefficient vaut $+\frac{1}{120}$.`,
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Substitution',
          stepTitle: 'Remplacer x dans un développement connu',
          paragraphText:
            r`On remplace $x$ par $-x$, $x^2$, $ax$… dans un DSE usuel, en adaptant le rayon :` + '\n' +
            r`• $e^{-x^2} = \sum (-1)^n \frac{x^{2n}}{n!}$, rayon infini ;` + '\n' +
            r`• $\frac{1}{1 + 3x} = \sum (-3)^n x^n$, pour $|x| < \frac{1}{3}$.`,
          visualSchema: FIG.methodeDSE,
          exercise: qcm(
            `${C5}_p4_q3`,
            r`Quel est le développement en série entière de $\frac{1}{1 + x^2}$ et son rayon ?`,
            [r`$\sum (-1)^n x^{2n}$, rayon 1`, r`$\sum x^{2n}$, rayon 1`, r`$\sum (-1)^n x^{n}$, rayon 1`, r`$\sum (-1)^n x^{2n}$, rayon infini`],
            0,
            r`On remplace $x$ par $-x^2$ dans $\frac{1}{1 - x} = \sum x^n$ : $\sum (-x^2)^n = \sum (-1)^n x^{2n}$, valable pour $x^2 < 1$, soit $|x| < 1$.`,
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Équation différentielle',
          stepTitle: 'Trouver les coefficients par une équation',
          paragraphText:
            r`Si $f$ vérifie une équation différentielle linéaire :` + '\n' +
            r`• on cherche $y = \sum a_n x^n$, on remplace, on identifie les coefficients ;` + '\n' +
            r`• exemple : $(1 + x) f' = \alpha f$, $f(0) = 1$ donne $a_{n+1} = \frac{\alpha - n}{n + 1}\, a_n$, d’où $(1 + x)^\alpha$.`,
          exercise: qcm(
            `${C5}_p4_q4`,
            r`On cherche $y = \sum a_n x^n$ solution de $y' = 3y$ avec $y(0) = 1$. Quelle relation obtient-on entre les coefficients ?`,
            [r`$(n + 1)\,a_{n+1} = 3\,a_n$`, r`$a_{n+1} = 3\,a_n$`, r`$n\,a_n = 3\,a_{n+1}$`, r`$a_{n+1} = a_n + 3$`],
            0,
            r`$y' = \sum (n + 1) a_{n+1} x^n$ ; en identifiant avec $3\sum a_n x^n$ : $(n + 1)a_{n+1} = 3a_n$, d’où $a_n = \frac{3^n}{n!}$ et $y = e^{3x}$.`,
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'exemple',
          stepBadge: 'Exemple',
          stepTheme: 'Binôme généralisé',
          stepTitle: 'Le développement de (1 + x)^α',
          paragraphText:
            r`$(1 + x)^\alpha = 1 + \alpha x + \frac{\alpha(\alpha - 1)}{2} x^2 + \dots$ pour $|x| < 1$.` + '\n' +
            r`• Exemple : $\alpha = -1$ redonne $\frac{1}{1 + x} = \sum (-1)^n x^n$.` + '\n' +
            r`• Si $\alpha$ est un entier naturel, la série s’arrête : c’est le binôme de Newton.`,
          exercise: qcm(
            `${C5}_p4_q5`,
            r`Quel est le coefficient de $x^2$ dans le développement de $\sqrt{1 + x} = (1 + x)^{1/2}$ ?`,
            [r`$-\frac{1}{8}$`, r`$\frac{1}{8}$`, r`$\frac{1}{4}$`, r`$-\frac{1}{4}$`],
            0,
            r`$\frac{\alpha(\alpha - 1)}{2}$ avec $\alpha = \frac{1}{2}$ : $\frac{\frac{1}{2} \times \left(-\frac{1}{2}\right)}{2} = -\frac{1}{8}$. Ainsi $\sqrt{1 + x} = 1 + \frac{x}{2} - \frac{x^2}{8} + \dots$`,
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'C∞ non DSE',
          stepTitle: 'Une fonction C∞ qui n’est pas DSE',
          paragraphText:
            r`$f(x) = e^{-1/x^2}$ pour $x \neq 0$, $f(0) = 0$ :` + '\n' +
            r`• $f$ est $C^\infty$ et **toutes** ses dérivées en 0 sont nulles ;` + '\n' +
            r`• sa série de Taylor est la série nulle, alors que $f(x) > 0$ pour $x \neq 0$.` + '\n' +
            r`Être $C^\infty$ ne suffit pas : il faut prouver que le reste de Taylor tend vers 0.`,
          exercise: vraiFaux(
            `${C5}_p4_q6`,
            'Vrai ou faux : toute fonction de classe C∞ au voisinage de 0 est égale à sa série de Taylor près de 0.',
            false,
            r`Faux : $e^{-1/x^2}$ (prolongée par 0) est $C^\infty$, de série de Taylor nulle, sans être nulle. Il faut une méthode (opérations, équation différentielle, reste de Taylor) pour prouver un DSE.`,
          ),
        },
        relierStep(
          7,
          'les développements usuels',
          'Associe chaque fonction à son développement.',
          relier(
            `${C5}_p4_q7`,
            'Relie chaque fonction à son développement en série entière.',
            [
              ['eˣ', 'Σ xⁿ / n!'],
              ['1 / (1 − x)', 'Σ xⁿ'],
              ['ln(1 + x)', 'Σ (−1)ⁿ⁺¹ xⁿ / n'],
              ['arctan x', 'Σ (−1)ⁿ x²ⁿ⁺¹ / (2n + 1)'],
            ],
            'Presque tous les développements se déduisent de ces quatre-là.',
          ),
        ),
      ],
    }),
  ],
};
