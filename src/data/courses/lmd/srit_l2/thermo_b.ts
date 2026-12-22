import type { CurriculumChapter } from '../../../../lib/curriculum/types';
import { makePoint, qcm, relier, relierStep, trou, vraiFaux } from '../entd_l2/_helpers';
import { chaines, courbe, processus, relation } from './_figures';

const r = String.raw;
const C3 = 'lmd_srit_l2_thermo_ch3';
const C4 = 'lmd_srit_l2_thermo_ch4';
const SOURCE = 'SRIT L2 — Thermodynamique';

const FIG = {
  // ---- Chapitre 3 ----
  bilanU: chaines(
    'Le premier principe dans les cas particuliers',
    'ΔU = W + Q : selon la transformation, un des termes disparaît.',
    ['Situation', 'Ce qui s’annule', 'Bilan'],
    [
      ['Système isolé', 'W = 0 et Q = 0', 'ΔU = 0'],
      ['Adiabatique', 'Q = 0', 'ΔU = W'],
      ['Isochore', 'W = 0', 'ΔU = Q'],
      ['Cycle', 'ΔU = 0', 'W = − Q'],
    ],
    ['blue', 'violet', 'green'],
  ),
  gamma: relation(
    'Capacités thermiques molaires des gaz parfaits',
    'Cp,m − Cv,m = R (relation de Mayer) et γ = Cp,m / Cv,m.',
    ['Gaz', 'Cv,m', 'Cp,m', 'γ'],
    [
      ['Monoatomique (He, Ar)', '3R/2 ≈ 12,5 J/(mol·K)', '5R/2 ≈ 20,8 J/(mol·K)', '5/3 ≈ 1,67'],
      ['Diatomique (N₂, O₂, air)', '5R/2 ≈ 20,8 J/(mol·K)', '7R/2 ≈ 29,1 J/(mol·K)', '7/5 = 1,4'],
    ],
  ),
  transformations: relation(
    'Bilan des transformations d’un gaz parfait',
    'Pour toutes : ΔU = n Cv,m ΔT et ΔH = n Cp,m ΔT.',
    ['Transformation', 'W', 'Q'],
    [
      ['Isochore', '0', 'n Cv,m ΔT'],
      ['Isobare', '− P ΔV = − n R ΔT', 'n Cp,m ΔT = ΔH'],
      ['Isotherme réversible', '− n R T ln(V₂ / V₁)', '− W'],
      ['Adiabatique réversible', '(P₂V₂ − P₁V₁) / (γ − 1)', '0'],
    ],
  ),
  adiabatique: courbe(
    'Isotherme et adiabatique passant par le même point',
    'L’adiabatique réversible (PV^γ = cte) est plus pentue que l’isotherme (PV = cte) : en détente adiabatique, le gaz se refroidit.',
    {
      xMin: 0, xMax: 3, yMin: 0, yMax: 3, xStep: 0.5, yStep: 0.5, xLabel: 'V', yLabel: 'P',
      curves: [
        { label: 'isotherme PV = cte', color: 'blue', pieces: [{ expr: '1/x', from: 0.34, to: 3 }] },
        { label: 'adiabatique PV^1,4 = cte', color: 'orange', pieces: [{ expr: '1/x^1.4', from: 0.46, to: 3 }] },
      ],
      points: [{ x: 1, y: 1, label: 'A', color: 'violet' }],
    },
  ),

  // ---- Chapitre 4 ----
  enonces: chaines(
    'Les énoncés du second principe',
    'Le premier principe fait le bilan de l’énergie ; le second dit dans quel sens les transformations sont possibles.',
    ['Énoncé', 'Ce qui est impossible', 'Conséquence'],
    [
      ['Clausius', 'chaleur du froid\nvers le chaud, seule','un réfrigérateur\nconsomme du travail'],
      ['Kelvin', 'travail avec une seule\nsource de chaleur', 'un moteur a besoin\nde deux sources'],
      ['Entropie', 'ΔS < 0 pour un\nsystème isolé', 'les évolutions spontanées\ncréent de l’entropie'],
    ],
    ['blue', 'violet', 'green'],
  ),
  carnot: courbe(
    'Le cycle de Carnot dans le diagramme de Clapeyron',
    '1 → 2 détente isotherme à T₁ ; 2 → 3 détente adiabatique ; 3 → 4 compression isotherme à T₂ ; 4 → 1 compression adiabatique. Sens horaire : moteur.',
    {
      xMin: 0, xMax: 4.5, yMin: 0, yMax: 3.5, xStep: 1, yStep: 0.5, xLabel: 'V', yLabel: 'P',
      curves: [
        { label: 'isotherme T₁', color: 'orange', pieces: [{ expr: '3/x', from: 1, to: 2 }] },
        { label: 'adiabatiques', color: 'violet', pieces: [{ expr: '3.958/x^1.4', from: 2, to: 4 }, { expr: '3/x^1.4', from: 1, to: 2 }] },
        { label: 'isotherme T₂ < T₁', color: 'blue', pieces: [{ expr: '2.274/x', from: 2, to: 4 }] },
      ],
      points: [
        { x: 1, y: 3, label: '1', color: 'slate' },
        { x: 2, y: 1.5, label: '2', color: 'slate' },
        { x: 4, y: 0.568, label: '3', color: 'slate' },
        { x: 2, y: 1.137, label: '4', color: 'slate' },
      ],
    },
  ),
  machines: chaines(
    'Les trois machines dithermes',
    'Source chaude T₁, source froide T₂ (T₁ > T₂). Signes vus par le fluide de la machine.',
    ['Machine', 'Échanges', 'Performance'],
    [
      ['Moteur', 'Q₁ > 0, Q₂ < 0, W < 0', 'η = − W / Q₁'],
      ['Réfrigérateur', 'Q₂ > 0, Q₁ < 0, W > 0', 'e = Q₂ / W'],
      ['Pompe à chaleur', 'Q₂ > 0, Q₁ < 0, W > 0', 'e = − Q₁ / W'],
    ],
    ['blue', 'violet', 'green'],
  ),
  rendementsCarnot: relation(
    'Les performances maximales (machines réversibles)',
    'Aucune machine fonctionnant entre les mêmes sources ne peut faire mieux.',
    ['Machine', 'Performance de Carnot'],
    [
      ['Moteur', 'η = 1 − T₂ / T₁'],
      ['Réfrigérateur', 'e = T₂ / (T₁ − T₂)'],
      ['Pompe à chaleur', 'e = T₁ / (T₁ − T₂)'],
    ],
  ),
  entropie: relation(
    'Calculer une variation d’entropie',
    'S est une fonction d’état : on calcule ΔS sur un chemin réversible imaginé entre les mêmes états.',
    ['Transformation', 'ΔS'],
    [
      ['Changement d’état à T constante', 'm L / T'],
      ['Solide ou liquide chauffé de T₁ à T₂', 'm c ln(T₂ / T₁)'],
      ['Gaz parfait isotherme', 'n R ln(V₂ / V₁)'],
      ['Gaz parfait quelconque', 'n Cv,m ln(T₂ / T₁) + n R ln(V₂ / V₁)'],
      ['Adiabatique réversible', '0 (isentropique)'],
    ],
  ),
  quatreTemps: chaines(
    'Le moteur à quatre temps',
    'Un cycle = deux tours de vilebrequin ; un seul temps fournit du travail.',
    ['Temps', 'Piston et soupapes', 'Transformation'],
    [
      ['1. Admission', 'descend,\nadmission ouverte', 'aspiration à P ≈ Patm'],
      ['2. Compression', 'remonte,\nsoupapes fermées', 'compression\nadiabatique'],
      ['3. Combustion-\ndétente', 'redescend\n(temps moteur)', 'apport de chaleur puis\ndétente adiabatique'],
      ['4. Échappement', 'remonte,\néchappement ouvert', 'refroidissement isochore\npuis évacuation'],
    ],
    ['blue', 'violet', 'green'],
  ),
  frigo: processus('Le circuit d’une machine frigorifique', 'Le fluide frigorigène parcourt la boucle en continu.', {
    direction: 'vertical',
    steps: [
      { label: 'Compresseur : la vapeur reçoit le travail w = h₂ − h₁ (P et T montent)', kind: 'start', color: 'orange' },
      { label: 'Condenseur : la vapeur cède de la chaleur à la source chaude et se liquéfie', kind: 'process', color: 'violet' },
      { label: 'Détendeur : détente isenthalpique (h₆ = h₅), P et T chutent', kind: 'process', color: 'blue' },
      { label: 'Évaporateur : le fluide prend q₂ = h₁ − h₆ à la source froide et se vaporise', kind: 'end', color: 'green' },
    ],
  }),
};

export const THERMO_CH3: CurriculumChapter = {
  id: C3,
  subjectId: 'lmd_thermodynamique',
  gradeLevel: 'lmd_srit_l2',
  order: 3,
  title: 'Chapitre 3 — Premier principe et enthalpie',
  summary:
    'Énoncer le premier principe et l’appliquer aux cycles et aux cas particuliers, exprimer l’énergie interne d’un gaz parfait (lois de Joule, relation de Mayer, coefficient γ), calculer W, Q et ΔU pour les transformations isochore, isobare, isotherme, adiabatique et polytropique, puis utiliser l’enthalpie.',
  contentVersion: 2,
  source: `${SOURCE}, chapitre 3`,
  points: [
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C3}_p1`,
      order: 1,
      title: 'Le premier principe',
      summary: 'Énoncer le premier principe, savoir que U est une fonction d’état et l’appliquer aux systèmes isolés, aux transformations adiabatiques et isochores et aux cycles.',
      conceptExplanation: r`Travail et chaleur sont deux formes d’échange d’énergie : l’expérience de Joule montre qu’on obtient le même échauffement d’une masse d’eau en lui fournissant du travail mécanique (agitation) ou de la chaleur, avec l’équivalence $1\ \text{cal} \approx 4{,}18\ \text{J}$.

Tout système possède une **énergie interne** $U$ : la somme des énergies cinétiques (agitation) et potentielles (interactions) de ses constituants à l’échelle microscopique.

**Premier principe** : au cours d’une transformation d’un système fermé de l’état 1 à l’état 2,
$\Delta U = U_2 - U_1 = W + Q$,
et pour une transformation élémentaire $dU = \delta W + \delta Q$.

$U$ est une **fonction d’état** : $\Delta U$ ne dépend que des états initial et final, pas du chemin suivi. Au contraire, $W$ et $Q$ dépendent du chemin (on note $\delta W$ et $\delta Q$, et non $dW$, $dQ$). Pour calculer $\Delta U$, on peut donc choisir le chemin le plus simple entre les deux états.

Cas particuliers :
• **système isolé** ($W = 0$, $Q = 0$) : $\Delta U = 0$, l’énergie interne se conserve ;
• **transformation adiabatique** ($Q = 0$) : $\Delta U = W$ ;
• **transformation isochore** ($W = 0$) : $\Delta U = Q$ ;
• **cycle** (état final = état initial) : $\Delta U = 0$, donc $W = -Q$. Un moteur thermique qui reçoit de la chaleur ($Q > 0$) fournit du travail ($W < 0$). Pour une machine à vapeur qui reçoit $Q_1$ à la chaudière et cède $Q_2$ au condenseur : $W + Q_1 + Q_2 = 0$.`,
      keyRule: r`$\Delta U = W + Q$ ; $U$ est une fonction d’état, $W$ et $Q$ ne le sont pas. Isolé : $\Delta U = 0$ ; adiabatique : $\Delta U = W$ ; isochore : $\Delta U = Q$ ; cycle : $W = -Q$.`,
      workedExample: {
        title: 'Un bilan d’énergie',
        statement: r`Un gaz reçoit $800\ \text{J}$ de chaleur et fournit $300\ \text{J}$ de travail en repoussant un piston. Calculer la variation de son énergie interne.`,
        methodSteps: [
          r`Convention : chaleur reçue $Q = +800\ \text{J}$ ; travail fourni $W = -300\ \text{J}$.`,
          r`$\Delta U = W + Q = -300 + 800 = +500\ \text{J}$.`,
          r`L’énergie interne augmente : pour un gaz parfait, sa température monte.`,
        ],
        conclusion: r`$\Delta U = +500\ \text{J}$ : on a reçu plus d’énergie qu’on n’en a fourni.`,
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Premier principe',
          stepTitle: 'La variation d’énergie interne',
          paragraphText:
            r`$\Delta U = W + Q$, avec la convention « reçu > 0 ».` + '\n' +
            r`• $U$ : énergie microscopique (agitation et interactions des molécules).` + '\n' +
            r`• Le premier principe exprime la **conservation de l’énergie**.`,
          formula: { name: 'Premier principe', formula: r`\Delta U = W + Q \qquad dU = \delta W + \delta Q` },
          visualSchema: FIG.bilanU,
          exercise: qcm(
            `${C3}_p1_q1`,
            r`Un gaz reçoit $500\ \text{J}$ de chaleur et fournit $200\ \text{J}$ de travail. Quelle est la variation de son énergie interne ?`,
            [r`$+300\ \text{J}$`, r`$+700\ \text{J}$`, r`$-300\ \text{J}$`, r`$-700\ \text{J}$`],
            0,
            r`$Q = +500\ \text{J}$ et $W = -200\ \text{J}$ (fourni), donc $\Delta U = -200 + 500 = +300\ \text{J}$.`,
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Fonction d’état',
          stepTitle: 'U ne dépend pas du chemin',
          paragraphText:
            r`• $\Delta U$ ne dépend que de l’état initial et de l’état final.` + '\n' +
            r`• $W$ et $Q$ dépendent du chemin ; seule leur **somme** n’en dépend pas.` + '\n' +
            r`• Pour calculer $\Delta U$, on choisit le chemin le plus simple.`,
          exercise: vraiFaux(
            `${C3}_p1_q2`,
            r`Vrai ou faux : entre deux mêmes états, deux chemins différents peuvent donner des valeurs différentes de $W$ et de $Q$, mais la même valeur de $W + Q$.`,
            true,
            r`Vrai : $W + Q = \Delta U$ ne dépend que des états extrêmes, car $U$ est une fonction d’état. $W$ et $Q$ pris séparément dépendent du chemin.`,
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Cycle',
          stepTitle: 'Sur un cycle, W = − Q',
          paragraphText:
            r`Après un cycle, le système revient à son état initial : $\Delta U = 0$.` + '\n' +
            r`• Donc $W = -Q$ : la chaleur nette reçue est rendue sous forme de travail.` + '\n' +
            r`• Un moteur : $Q > 0$ et $W < 0$.`,
          exercise: qcm(
            `${C3}_p1_q3`,
            r`Au cours d’un cycle, un moteur reçoit au total une chaleur nette $Q = 1\ 500\ \text{J}$. Quel travail reçoit-il sur ce cycle ?`,
            [r`$-1\ 500\ \text{J}$`, r`$+1\ 500\ \text{J}$`, r`$0\ \text{J}$`, r`On ne peut pas savoir`],
            0,
            r`Sur un cycle, $\Delta U = 0$, donc $W = -Q = -1\ 500\ \text{J}$ : le moteur fournit 1 500 J de travail.`,
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Cas particuliers',
          stepTitle: 'Adiabatique et isochore',
          paragraphText:
            r`• **Adiabatique** ($Q = 0$) : $\Delta U = W$ ; comprimer un gaz calorifugé l’échauffe.` + '\n' +
            r`• **Isochore** ($W = 0$) : $\Delta U = Q$ ; toute la chaleur reçue sert à augmenter $U$.`,
          exercise: qcm(
            `${C3}_p1_q4`,
            r`On chauffe un gaz enfermé dans une bouteille rigide en lui fournissant $2\ \text{kJ}$ de chaleur. Quelle est la variation de son énergie interne ?`,
            [r`$+2\ \text{kJ}$`, r`$0\ \text{kJ}$`, r`$-2\ \text{kJ}$`, r`On ne peut pas savoir sans la pression`],
            0,
            r`Parois rigides : $V$ constant, donc $W = 0$ et $\Delta U = Q = +2\ \text{kJ}$.`,
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Système isolé',
          stepTitle: 'L’énergie interne se conserve',
          paragraphText:
            r`• Système **isolé** : $W = 0$ et $Q = 0$, donc $\Delta U = 0$.` + '\n' +
            r`• Les échanges peuvent se faire **à l’intérieur** (un corps chaud réchauffe un corps froid), mais l’énergie totale reste constante.`,
          exercise: trou(
            `${C3}_p1_q5`,
            'Pour un système isolé, la variation d’énergie interne est ___.',
            ['nulle', 'positive', 'négative', 'égale au travail'],
            0,
            'Ni travail ni chaleur ne traversent la frontière : ΔU = 0.',
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'exemple',
          stepBadge: 'Exemple',
          stepTheme: 'Machine à vapeur',
          stepTitle: 'Le bilan d’une machine à vapeur',
          paragraphText:
            r`Le fluide reçoit $Q_1 > 0$ à la chaudière, cède $Q_2 < 0$ au condenseur et fournit $W < 0$ à la turbine.` + '\n' +
            r`• Sur un cycle : $W + Q_1 + Q_2 = 0$.` + '\n' +
            r`• Le travail fourni vaut $|W| = Q_1 - |Q_2|$.`,
          exercise: qcm(
            `${C3}_p1_q6`,
            r`Sur un cycle, le fluide d’une centrale reçoit $Q_1 = 10\ \text{kJ}$ à la chaudière et cède $6\ \text{kJ}$ au condenseur. Quel travail reçoit-il ?`,
            [r`$W = -4\ \text{kJ}$`, r`$W = +4\ \text{kJ}$`, r`$W = -16\ \text{kJ}$`, r`$W = +16\ \text{kJ}$`],
            0,
            r`$Q_2 = -6\ \text{kJ}$ ; $W = -(Q_1 + Q_2) = -(10 - 6) = -4\ \text{kJ}$ : la centrale fournit 4 kJ de travail.`,
          ),
        },
        relierStep(
          7,
          'le premier principe',
          'Associe chaque situation à son bilan.',
          relier(
            `${C3}_p1_q7`,
            'Relie chaque situation au bilan qui convient.',
            [
              ['Système isolé', 'ΔU = 0'],
              ['Transformation adiabatique', 'ΔU = W'],
              ['Transformation isochore', 'ΔU = Q'],
              ['Cycle', 'W = − Q'],
            ],
            'Dans chaque cas, on part de ΔU = W + Q et on annule ce qui doit l’être.',
          ),
        ),
      ],
    }),
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C3}_p2`,
      order: 2,
      title: 'Énergie interne d’un gaz parfait',
      summary: 'Utiliser la première loi de Joule, exprimer ΔU = n Cv,m ΔT, la relation de Mayer et le coefficient γ.',
      conceptExplanation: r`**Détente de Joule** (Gay-Lussac) : un gaz parfait, enfermé dans un récipient $A$ relié à un récipient $B$ vide, l’ensemble étant calorifugé et rigide, se détend dans $B$ quand on ouvre le robinet. Aucun travail n’est échangé (détente dans le vide, parois rigides) et aucune chaleur (parois isolantes) : $\Delta U = 0$. On constate que la température ne change pas, alors que le volume et la pression ont changé. D’où la **première loi de Joule** : l’énergie interne d’un gaz parfait **ne dépend que de sa température**.

En passant par un chemin isochore puis isotherme, on montre que pour **toute** transformation d’un gaz parfait :
$\Delta U = n\,C_{v,m}\,\Delta T$,
où $C_{v,m}$ est la capacité thermique molaire à volume constant. Cette formule vaut même si le volume varie.

**Relation de Mayer** : $C_p - C_v = nR$, soit pour les grandeurs molaires $C_{p,m} - C_{v,m} = R$.

On note $\gamma = \frac{C_{p,m}}{C_{v,m}}$, toujours supérieur à 1. On en déduit
$C_{v,m} = \frac{R}{\gamma - 1}$ et $C_{p,m} = \frac{\gamma R}{\gamma - 1}$.
Gaz **monoatomique** (hélium, argon) : $C_{v,m} = \frac{3}{2}R$, $\gamma = \frac{5}{3}$. Gaz **diatomique** (diazote, dioxygène, donc l’**air**) à température ambiante : $C_{v,m} = \frac{5}{2}R \approx 20{,}8\ \text{J·mol}^{-1}\text{·K}^{-1}$, $C_{p,m} = \frac{7}{2}R \approx 29{,}1\ \text{J·mol}^{-1}\text{·K}^{-1}$ et $\gamma = 1{,}4$.`,
      keyRule: r`Gaz parfait : $U$ ne dépend que de $T$ et $\Delta U = n C_{v,m}\Delta T$ pour toute transformation. Mayer : $C_{p,m} - C_{v,m} = R$ ; $\gamma = \frac{C_{p,m}}{C_{v,m}}$ ; air : $\gamma = 1{,}4$.`,
      workedExample: {
        title: 'Retrouver les capacités de l’air',
        statement: r`Pour l’air, $\gamma = 1{,}4$. Calculer $C_{v,m}$ et $C_{p,m}$ ($R = 8{,}314\ \text{J·mol}^{-1}\text{·K}^{-1}$).`,
        methodSteps: [
          r`$C_{v,m} = \frac{R}{\gamma - 1} = \frac{8{,}314}{0{,}4} \approx 20{,}8\ \text{J·mol}^{-1}\text{·K}^{-1}$.`,
          r`$C_{p,m} = C_{v,m} + R \approx 20{,}8 + 8{,}3 = 29{,}1\ \text{J·mol}^{-1}\text{·K}^{-1}$.`,
          r`Vérification : $\frac{29{,}1}{20{,}8} \approx 1{,}4$.`,
        ],
        conclusion: r`Air : $C_{v,m} = \frac{5}{2}R \approx 20{,}8$ et $C_{p,m} = \frac{7}{2}R \approx 29{,}1\ \text{J·mol}^{-1}\text{·K}^{-1}$.`,
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'exemple',
          stepBadge: 'Exemple',
          stepTheme: 'Détente de Joule',
          stepTitle: 'Une détente dans le vide qui ne change pas T',
          paragraphText:
            r`Gaz parfait qui se détend dans un récipient vide, l’ensemble rigide et calorifugé :` + '\n' +
            r`• $W = 0$ (pas de piston), $Q = 0$ (parois isolantes), donc $\Delta U = 0$ ;` + '\n' +
            r`• la température ne change pas, alors que $V$ et $P$ ont changé.` + '\n' +
            r`**Première loi de Joule** : $U = U(T)$.`,
          exercise: trou(
            `${C3}_p2_q1`,
            'Pour un gaz parfait, l’énergie interne ne dépend que de ___.',
            ['la température', 'la pression', 'le volume', 'la masse volumique'],
            0,
            'La détente de Joule montre que U reste constante quand V et P changent à T constante : U ne dépend que de T.',
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Énergie interne',
          stepTitle: 'ΔU = n Cv,m ΔT',
          paragraphText:
            r`Pour **toute** transformation d’un gaz parfait : $\Delta U = n\,C_{v,m}\,\Delta T$.` + '\n' +
            r`• $C_{v,m}$ : capacité thermique molaire à volume constant (J·mol⁻¹·K⁻¹).` + '\n' +
            r`• Exemple : 1 mol d’hélium ($C_{v,m} = 12{,}5$) chauffée de 50 K : $\Delta U = 625\ \text{J}$.`,
          formula: { name: 'Énergie interne', formula: r`\Delta U = n\,C_{v,m}\,(T_2 - T_1)` },
          exercise: qcm(
            `${C3}_p2_q2`,
            r`On chauffe $2\ \text{mol}$ d’air ($C_{v,m} = 20{,}8\ \text{J·mol}^{-1}\text{·K}^{-1}$) de $300\ \text{K}$ à $400\ \text{K}$. Quelle est la variation de son énergie interne ?`,
            [r`$+4\ 160\ \text{J}$`, r`$+2\ 080\ \text{J}$`, r`$+16\ 640\ \text{J}$`, r`$+5\ 820\ \text{J}$`],
            0,
            r`$\Delta U = n C_{v,m}\Delta T = 2 \times 20{,}8 \times 100 = 4\ 160\ \text{J}$, quel que soit le chemin suivi.`,
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Relation de Mayer',
          stepTitle: 'Cp − Cv = nR',
          paragraphText:
            r`• Relation de Mayer : $C_p - C_v = nR$, soit $C_{p,m} - C_{v,m} = R$.` + '\n' +
            r`• À pression constante, une partie de la chaleur sert à repousser l’extérieur : il en faut plus qu’à volume constant.` + '\n' +
            r`• Donc $C_p > C_v$.`,
          formula: { name: 'Relation de Mayer', formula: r`C_{p,m} - C_{v,m} = R` },
          exercise: qcm(
            `${C3}_p2_q3`,
            r`Un gaz parfait a $C_{v,m} = 28{,}5\ \text{J·mol}^{-1}\text{·K}^{-1}$. Que vaut $C_{p,m}$ ? ($R = 8{,}3\ \text{J·mol}^{-1}\text{·K}^{-1}$)`,
            [r`$36{,}8\ \text{J·mol}^{-1}\text{·K}^{-1}$`, r`$20{,}2\ \text{J·mol}^{-1}\text{·K}^{-1}$`, r`$28{,}5\ \text{J·mol}^{-1}\text{·K}^{-1}$`, r`$236\ \text{J·mol}^{-1}\text{·K}^{-1}$`],
            0,
            r`$C_{p,m} = C_{v,m} + R = 28{,}5 + 8{,}3 = 36{,}8\ \text{J·mol}^{-1}\text{·K}^{-1}$.`,
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Coefficient γ',
          stepTitle: 'Exprimer Cv et Cp avec γ',
          paragraphText:
            r`$\gamma = \frac{C_{p,m}}{C_{v,m}} > 1$ et, avec Mayer :` + '\n' +
            r`• $C_{v,m} = \frac{R}{\gamma - 1}$ ;` + '\n' +
            r`• $C_{p,m} = \frac{\gamma R}{\gamma - 1}$.` + '\n' +
            r`Exemple : pour l’air, $\gamma = 1{,}4$ donne $C_{v,m} \approx 20{,}8\ \text{J·mol}^{-1}\text{·K}^{-1}$.`,
          exercise: qcm(
            `${C3}_p2_q4`,
            r`Pour un gaz parfait de coefficient $\gamma = 1{,}3$, que vaut $C_{v,m}$ ? ($R = 8{,}314\ \text{J·mol}^{-1}\text{·K}^{-1}$)`,
            [r`environ $27{,}7\ \text{J·mol}^{-1}\text{·K}^{-1}$`, r`environ $36{,}0\ \text{J·mol}^{-1}\text{·K}^{-1}$`, r`environ $6{,}4\ \text{J·mol}^{-1}\text{·K}^{-1}$`, r`environ $10{,}8\ \text{J·mol}^{-1}\text{·K}^{-1}$`],
            0,
            r`$C_{v,m} = \frac{R}{\gamma - 1} = \frac{8{,}314}{0{,}3} \approx 27{,}7\ \text{J·mol}^{-1}\text{·K}^{-1}$ (et $C_{p,m} = \gamma C_{v,m} \approx 36{,}0$).`,
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Valeurs usuelles',
          stepTitle: 'Gaz monoatomiques et diatomiques',
          paragraphText:
            r`• Monoatomique (He, Ar) : $C_{v,m} = \frac{3}{2}R$, $\gamma = \frac{5}{3}$.` + '\n' +
            r`• Diatomique (N₂, O₂, air) : $C_{v,m} = \frac{5}{2}R$, $C_{p,m} = \frac{7}{2}R$, $\gamma = 1{,}4$.`,
          visualSchema: FIG.gamma,
          exercise: vraiFaux(
            `${C3}_p2_q5`,
            r`Vrai ou faux : pour l’air à température ambiante, on prend $\gamma = 1{,}4$.`,
            true,
            r`Vrai : l’air est essentiellement diatomique ($\text{N}_2$, $\text{O}_2$), donc $\gamma = \frac{7}{5} = 1{,}4$.`,
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Cv hors isochore',
          stepTitle: 'Cv sert aussi quand le volume varie',
          paragraphText:
            r`• Pour un gaz parfait, $\Delta U = n C_{v,m} \Delta T$ vaut pour **toutes** les transformations, isobares et adiabatiques comprises.` + '\n' +
            r`• Ce qui change avec la transformation, c’est le partage entre $W$ et $Q$.` + '\n' +
            r`• En revanche $Q = n C_{v,m}\Delta T$ ne vaut que si $V$ est constant.`,
          exercise: vraiFaux(
            `${C3}_p2_q6`,
            r`Vrai ou faux : la formule $\Delta U = n C_{v,m} \Delta T$ ne s’applique qu’aux transformations isochores d’un gaz parfait.`,
            false,
            r`Faux : comme $U$ ne dépend que de $T$, $\Delta U = n C_{v,m}\Delta T$ vaut pour toute transformation. C’est l’égalité $Q = n C_{v,m}\Delta T$ qui est réservée aux isochores.`,
          ),
        },
        relierStep(
          7,
          'l’énergie interne d’un gaz parfait',
          'Associe chaque grandeur à son expression.',
          relier(
            `${C3}_p2_q7`,
            'Relie chaque grandeur à son expression.',
            [
              ['ΔU d’un gaz parfait', 'n Cv,m ΔT'],
              ['Relation de Mayer', 'Cp,m − Cv,m = R'],
              ['Cv,m en fonction de γ', 'R / (γ − 1)'],
              ['γ de l’air', '1,4'],
            ],
            'Pour un gaz parfait, tout se ramène à la température et à γ.',
          ),
        ),
      ],
    }),
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C3}_p3`,
      order: 3,
      title: 'Transformations isochore, isobare et isotherme',
      summary: 'Calculer W, Q et ΔU pour un gaz parfait dans les transformations isochore, isobare, isotherme réversible et isotherme irréversible.',
      conceptExplanation: r`Pour un gaz parfait, on calcule toujours $\Delta U = n C_{v,m}\Delta T$, puis $W$ selon la transformation, et enfin $Q = \Delta U - W$.

**Isochore** ($V$ constant) : $W = 0$, $Q = \Delta U = n C_{v,m}\Delta T$.

**Isobare** ($P$ constante) : $W = -P(V_2 - V_1) = -nR(T_2 - T_1)$ ; $Q = n C_{p,m}\Delta T$ (on retrouve Mayer : $Q - \Delta U = nR\Delta T$).

**Isotherme réversible** ($T = T_0$) : $\Delta U = 0$ ; avec $P = \frac{nRT_0}{V}$,
$W = -\int_{V_1}^{V_2} \frac{nRT_0}{V}\,dV = -nRT_0 \ln\frac{V_2}{V_1} = nRT_0 \ln\frac{P_2}{P_1}$,
et $Q = -W$. Une détente isotherme ($V_2 > V_1$) fournit du travail et **reçoit** autant de chaleur : isotherme ne veut pas dire « sans échange de chaleur ».

**Isotherme irréversible** (le gaz, en contact avec un thermostat à $T_0$, est soumis brutalement à une pression extérieure constante $P_2$) : $\Delta U = 0$, $W = -P_2(V_2 - V_1) = nRT_0\left(\frac{P_2}{P_1} - 1\right)$, $Q = -W$. Pour une compression de $P_1$ à $P_2$, ce travail est **plus grand** que le travail réversible $nRT_0\ln\frac{P_2}{P_1}$ : une transformation irréversible coûte plus cher.`,
      keyRule: r`Isochore : $W = 0$, $Q = nC_{v,m}\Delta T$. Isobare : $W = -nR\Delta T$, $Q = nC_{p,m}\Delta T$. Isotherme réversible : $\Delta U = 0$, $W = -nRT\ln\frac{V_2}{V_1}$, $Q = -W$.`,
      workedExample: {
        title: 'Une compression isotherme réversible',
        statement: r`On comprime lentement $2\ \text{mol}$ de gaz parfait à $350\ \text{K}$, en contact avec un thermostat, jusqu’à diviser son volume par 2. Calculer $W$, $Q$ et $\Delta U$.`,
        methodSteps: [
          r`Isotherme : $\Delta U = 0$.`,
          r`$W = -nRT\ln\frac{V_2}{V_1} = -2 \times 8{,}314 \times 350 \times \ln\frac{1}{2} = +2 \times 8{,}314 \times 350 \times 0{,}693 \approx +4{,}03\ \text{kJ}$.`,
          r`$Q = -W \approx -4{,}03\ \text{kJ}$ : le gaz cède au thermostat la chaleur correspondant au travail reçu.`,
        ],
        conclusion: r`$W \approx +4{,}03\ \text{kJ}$, $Q \approx -4{,}03\ \text{kJ}$, $\Delta U = 0$.`,
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Isochore',
          stepTitle: 'À volume constant',
          paragraphText:
            r`• $W = 0$ ;` + '\n' +
            r`• $Q = \Delta U = n C_{v,m}(T_2 - T_1)$.` + '\n' +
            r`Toute la chaleur reçue sert à élever la température.`,
          visualSchema: FIG.transformations,
          exercise: qcm(
            `${C3}_p3_q1`,
            r`On chauffe à volume constant $1\ \text{mol}$ d’air ($C_{v,m} = 20{,}8\ \text{J·mol}^{-1}\text{·K}^{-1}$) de $300\ \text{K}$ à $350\ \text{K}$. Quelle chaleur reçoit-il ?`,
            [r`$1\ 040\ \text{J}$`, r`$1\ 455\ \text{J}$`, r`$0\ \text{J}$`, r`$415\ \text{J}$`],
            0,
            r`Isochore : $Q = n C_{v,m}\Delta T = 1 \times 20{,}8 \times 50 = 1\ 040\ \text{J}$, et $W = 0$.`,
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Isobare',
          stepTitle: 'À pression constante',
          paragraphText:
            r`• $W = -P(V_2 - V_1) = -nR(T_2 - T_1)$ ;` + '\n' +
            r`• $Q = n C_{p,m}(T_2 - T_1)$ ;` + '\n' +
            r`• $\Delta U = n C_{v,m}(T_2 - T_1)$.` + '\n' +
            r`On vérifie $\Delta U = W + Q$ grâce à Mayer.`,
          exercise: qcm(
            `${C3}_p3_q2`,
            r`On chauffe $2\ \text{mol}$ de gaz parfait de $50\ \text{K}$ à pression constante. Quel travail le gaz reçoit-il ? ($R = 8{,}314\ \text{J·mol}^{-1}\text{·K}^{-1}$)`,
            [r`environ $-831\ \text{J}$`, r`environ $+831\ \text{J}$`, r`$0\ \text{J}$`, r`environ $-416\ \text{J}$`],
            0,
            r`$W = -nR\Delta T = -2 \times 8{,}314 \times 50 \approx -831\ \text{J}$ : en se dilatant, le gaz fournit du travail.`,
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Isotherme réversible',
          stepTitle: 'Un logarithme dans le travail',
          paragraphText:
            r`À $T = T_0$ constante : $\Delta U = 0$ et` + '\n' +
            r`$W = -nRT_0 \ln\frac{V_2}{V_1} = nRT_0\ln\frac{P_2}{P_1}$, $Q = -W$.` + '\n' +
            r`Exemple : 2 mol à 350 K dont le volume est divisé par 2 reçoivent $W \approx +4{,}03\ \text{kJ}$.`,
          formula: { name: 'Isotherme réversible', formula: r`W = -n R T_0 \ln\frac{V_2}{V_1} \qquad Q = -W` },
          exercise: qcm(
            `${C3}_p3_q3`,
            r`$1\ \text{mol}$ de gaz parfait se détend de façon isotherme et réversible à $300\ \text{K}$, son volume doublant. Quel travail reçoit-elle ? ($R = 8{,}314\ \text{J·mol}^{-1}\text{·K}^{-1}$, $\ln 2 \approx 0{,}693$)`,
            [r`environ $-1{,}73\ \text{kJ}$`, r`environ $+1{,}73\ \text{kJ}$`, r`environ $-2{,}49\ \text{kJ}$`, r`$0\ \text{J}$, car la température est constante`],
            0,
            r`$W = -1 \times 8{,}314 \times 300 \times \ln 2 \approx -1\ 729\ \text{J}$ ; le gaz reçoit en échange $Q \approx +1{,}73\ \text{kJ}$ de chaleur.`,
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Isotherme ≠ adiabatique',
          stepTitle: 'Température constante ne veut pas dire sans chaleur',
          paragraphText:
            r`• **Isotherme** : $T$ constante, mais $Q = -W \neq 0$.` + '\n' +
            r`• **Adiabatique** : $Q = 0$, mais $T$ varie.` + '\n' +
            r`• Pour rester à $T$ constante pendant une détente, le gaz doit **recevoir** de la chaleur du thermostat.`,
          exercise: vraiFaux(
            `${C3}_p3_q4`,
            'Vrai ou faux : au cours d’une détente isotherme, un gaz parfait n’échange pas de chaleur, puisque sa température ne change pas.',
            false,
            'Faux : ΔU = 0 impose Q = − W. Le gaz fournit du travail, il doit donc recevoir autant de chaleur pour garder sa température.',
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'exemple',
          stepBadge: 'Exemple',
          stepTheme: 'Isotherme irréversible',
          stepTitle: 'Une compression brutale coûte plus cher',
          paragraphText:
            r`Gaz en contact avec un thermostat à $T_0$, soumis d’un coup à $P_{ext} = P_2$ :` + '\n' +
            r`• $W = -P_2(V_2 - V_1) = nRT_0\left(\frac{P_2}{P_1} - 1\right)$ ;` + '\n' +
            r`• $\Delta U = 0$ et $Q = -W$.` + '\n' +
            r`Pour une compression, ce travail dépasse le travail réversible.`,
          exercise: qcm(
            `${C3}_p3_q5`,
            r`On comprime $1\ \text{mol}$ de gaz parfait à $300\ \text{K}$ de $1\ \text{bar}$ à $2\ \text{bar}$, d’un seul coup (pression extérieure constante de 2 bar, thermostat à 300 K). Quel travail reçoit-il ? ($R = 8{,}314\ \text{J·mol}^{-1}\text{·K}^{-1}$)`,
            [r`environ $+2{,}49\ \text{kJ}$`, r`environ $+1{,}73\ \text{kJ}$`, r`environ $-2{,}49\ \text{kJ}$`, r`$0\ \text{J}$`],
            0,
            r`$W = nRT_0\left(\frac{P_2}{P_1} - 1\right) = 8{,}314 \times 300 \times 1 \approx 2\ 494\ \text{J}$, plus que le travail réversible $nRT_0\ln 2 \approx 1\ 729\ \text{J}$.`,
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Ordre des calculs',
          stepTitle: 'ΔU d’abord, W ensuite, Q en dernier',
          paragraphText:
            r`1. $\Delta U = n C_{v,m}\Delta T$ (fonction d’état, toujours vraie).` + '\n' +
            r`2. $W$ selon la transformation (avec la pression extérieure).` + '\n' +
            r`3. $Q = \Delta U - W$.` + '\n' +
            r`On évite ainsi de chercher une formule pour $Q$.`,
          exercise: qcm(
            `${C3}_p3_q6`,
            'Pour quelle transformation d’un gaz parfait a-t-on toujours ΔU = 0 ?',
            ['Isotherme', 'Isobare', 'Isochore', 'Adiabatique'],
            0,
            'U ne dépend que de T : si T ne change pas, ΔU = 0, que la transformation soit réversible ou non.',
          ),
        },
        relierStep(
          7,
          'les transformations du gaz parfait',
          'Associe chaque transformation à la grandeur nulle.',
          relier(
            `${C3}_p3_q7`,
            'Relie chaque transformation à ce qui la caractérise.',
            [
              ['Isochore', 'W = 0'],
              ['Isotherme', 'ΔU = 0'],
              ['Isobare', 'Q = n Cp,m ΔT'],
              ['Isotherme réversible', 'W = − nRT ln(V₂/V₁)'],
            ],
            'On calcule ΔU, puis W, puis Q = ΔU − W.',
          ),
        ),
      ],
    }),
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C3}_p4`,
      order: 4,
      title: 'Adiabatique, polytropique et enthalpie',
      summary: 'Utiliser les lois de Laplace et le travail adiabatique, traiter les transformations polytropiques, définir l’enthalpie et interpréter la détente de Joule-Thomson.',
      conceptExplanation: r`**Adiabatique réversible** d’un gaz parfait : $Q = 0$ et $\delta W = -P\,dV$, donc $n C_{v,m}\,dT = -P\,dV$. En remplaçant $P = \frac{nRT}{V}$ et $R = (\gamma - 1)C_{v,m}$, on obtient $\frac{dT}{T} + (\gamma - 1)\frac{dV}{V} = 0$, d’où les **lois de Laplace** :
$PV^\gamma = \text{cte}$, $TV^{\gamma - 1} = \text{cte}$, $P^{1-\gamma}T^\gamma = \text{cte}$.
Le travail vaut $W = \Delta U = n C_{v,m}(T_2 - T_1) = \frac{P_2V_2 - P_1V_1}{\gamma - 1}$. Dans le diagramme de Clapeyron, l’adiabatique est **plus pentue** que l’isotherme passant par le même point (pente multipliée par $\gamma$) : une compression adiabatique échauffe le gaz, une détente adiabatique le refroidit.

**Adiabatique irréversible** (pression extérieure constante) : les lois de Laplace ne s’appliquent plus ; on écrit $n C_{v,m}(T_2 - T_1) = -P_{ext}(V_2 - V_1)$.

**Polytropique** : les transformations réelles sont entre l’isotherme et l’adiabatique ; on les modélise par $PV^k = \text{cte}$ avec $1 < k < \gamma$ ($k = 1$ : isotherme ; $k = \gamma$ : adiabatique réversible). Les formules adiabatiques restent valables en remplaçant $\gamma$ par $k$ : $W = \frac{P_2V_2 - P_1V_1}{k - 1}$.

**Enthalpie** : $H = U + PV$, fonction d’état. On montre que $dH = \delta Q + V\,dP$ (pour une transformation réversible) ; donc à pression constante, $\Delta H = Q_p$ : l’enthalpie est la chaleur échangée à pression constante. **Deuxième loi de Joule** : l’enthalpie d’un gaz parfait ne dépend que de $T$, et $\Delta H = n C_{p,m}\Delta T$.

**Détente de Joule-Thomson** : un gaz s’écoule lentement en régime permanent dans un tube calorifugé, à travers une paroi poreuse, de $(P_1, T_1)$ à $(P_2, T_2)$. Le bilan $U_2 - U_1 = P_1V_1 - P_2V_2$ donne $H_1 = H_2$ : la détente est **isenthalpique**. Pour un gaz parfait, la température ne change pas ; pour un gaz réel, elle varie (c’est le principe des détendeurs des machines frigorifiques).`,
      keyRule: r`Adiabatique réversible : $PV^\gamma = \text{cte}$, $TV^{\gamma-1} = \text{cte}$, $W = \frac{P_2V_2 - P_1V_1}{\gamma - 1}$. $H = U + PV$, $\Delta H = Q_p$ ; gaz parfait : $\Delta H = nC_{p,m}\Delta T$. Joule-Thomson : $H$ constante.`,
      workedExample: {
        title: 'L’échauffement d’une compression adiabatique',
        statement: r`De l’air ($\gamma = 1{,}4$) à $300\ \text{K}$ est comprimé de façon adiabatique et réversible, son volume étant divisé par 8. Quelle est sa température finale ?`,
        methodSteps: [
          r`Laplace : $T_1V_1^{\gamma - 1} = T_2V_2^{\gamma - 1}$, donc $T_2 = T_1\left(\frac{V_1}{V_2}\right)^{\gamma - 1}$.`,
          r`$T_2 = 300 \times 8^{0{,}4} \approx 300 \times 2{,}30 \approx 689\ \text{K}$.`,
          r`Soit environ $416\ °\text{C}$ : sans échange de chaleur, le travail reçu échauffe fortement le gaz.`,
        ],
        conclusion: r`$T_2 \approx 689\ \text{K}$ : c’est ce qui permet l’auto-inflammation dans un moteur Diesel.`,
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Lois de Laplace',
          stepTitle: 'PV^γ est constant',
          paragraphText:
            r`Pour une adiabatique **réversible** d’un gaz parfait :` + '\n' +
            r`• $PV^\gamma = \text{cte}$ ;` + '\n' +
            r`• $TV^{\gamma - 1} = \text{cte}$ ;` + '\n' +
            r`• $P^{1-\gamma}T^\gamma = \text{cte}$.`,
          formula: { name: 'Lois de Laplace', formula: r`P V^\gamma = \text{cte} \qquad T V^{\gamma - 1} = \text{cte}` },
          exercise: qcm(
            `${C3}_p4_q1`,
            r`De l’air ($\gamma = 1{,}4$) sous $1\ \text{bar}$ est comprimé de façon adiabatique et réversible jusqu’à la moitié de son volume. Quelle est la pression finale ? ($2^{1{,}4} \approx 2{,}64$)`,
            [r`environ $2{,}64\ \text{bar}$`, r`$2\ \text{bar}$`, r`environ $1{,}32\ \text{bar}$`, r`$2{,}8\ \text{bar}$`],
            0,
            r`$P_2 = P_1\left(\frac{V_1}{V_2}\right)^\gamma = 1 \times 2^{1{,}4} \approx 2{,}64\ \text{bar}$, plus que les 2 bar d’une compression isotherme.`,
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Température',
          stepTitle: 'Calculer la température après compression',
          paragraphText:
            r`$T_2 = T_1\left(\frac{V_1}{V_2}\right)^{\gamma - 1}$.` + '\n' +
            r`• Une compression adiabatique **échauffe** le gaz, une détente le **refroidit**.` + '\n' +
            r`• Exemple : air à 300 K, volume divisé par 8 : $T_2 \approx 689\ \text{K}$.`,
          exercise: qcm(
            `${C3}_p4_q2`,
            r`Dans un moteur Diesel, l’air ($\gamma = 1{,}4$) admis à $300\ \text{K}$ est comprimé de façon adiabatique réversible avec un rapport de volumes de 16. Quelle est la température en fin de compression ? ($16^{0{,}4} \approx 3{,}03$)`,
            [r`environ $909\ \text{K}$`, r`$4\ 800\ \text{K}$`, r`environ $689\ \text{K}$`, r`$300\ \text{K}$`],
            0,
            r`$T_2 = 300 \times 16^{0{,}4} \approx 300 \times 3{,}03 \approx 909\ \text{K}$ (environ 636 °C), assez pour enflammer le gazole injecté.`,
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Travail adiabatique',
          stepTitle: 'W = ΔU',
          paragraphText:
            r`$Q = 0$, donc $W = \Delta U = n C_{v,m}(T_2 - T_1)$.` + '\n' +
            r`• Forme équivalente : $W = \frac{P_2V_2 - P_1V_1}{\gamma - 1}$.` + '\n' +
            r`• Valable aussi pour une adiabatique irréversible, à condition de connaître $T_2$.`,
          formula: { name: 'Travail adiabatique', formula: r`W = n C_{v,m}(T_2 - T_1) = \frac{P_2V_2 - P_1V_1}{\gamma - 1}` },
          exercise: qcm(
            `${C3}_p4_q3`,
            r`$0{,}5\ \text{mol}$ d’air ($C_{v,m} = 20{,}8\ \text{J·mol}^{-1}\text{·K}^{-1}$) est comprimée de façon adiabatique de $300\ \text{K}$ à $600\ \text{K}$. Quel travail a-t-elle reçu ?`,
            [r`$+3\ 120\ \text{J}$`, r`$-3\ 120\ \text{J}$`, r`$+6\ 240\ \text{J}$`, r`$0\ \text{J}$`],
            0,
            r`$W = \Delta U = 0{,}5 \times 20{,}8 \times 300 = 3\ 120\ \text{J}$ ; ce travail sert entièrement à échauffer le gaz.`,
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Pente',
          stepTitle: 'L’adiabatique est plus raide que l’isotherme',
          paragraphText:
            r`• Par un même point du diagramme $(V, P)$, l’adiabatique a une pente $\gamma$ fois plus forte que l’isotherme.` + '\n' +
            r`• Les lois de Laplace ne valent **que** pour une adiabatique réversible.` + '\n' +
            r`• Transformations réelles : $PV^k = \text{cte}$ avec $1 < k < \gamma$ (polytropique).`,
          visualSchema: FIG.adiabatique,
          exercise: qcm(
            `${C3}_p4_q4`,
            'Un gaz parfait subit une détente polytropique d’exposant k = 1,2 (entre l’isotherme et l’adiabatique). Quelle formule donne le travail reçu ?',
            ['W = (P₂V₂ − P₁V₁) / (k − 1)', 'W = − nRT ln(V₂ / V₁)', 'W = 0', 'W = − P₁ (V₂ − V₁)'],
            0,
            'Pour une polytropique, on reprend les formules adiabatiques en remplaçant γ par k. La formule logarithmique correspond au cas k = 1 (isotherme).',
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Enthalpie',
          stepTitle: 'La chaleur à pression constante',
          paragraphText:
            r`• **Enthalpie** : $H = U + PV$, fonction d’état.` + '\n' +
            r`• À pression constante : $\Delta H = Q_p$.` + '\n' +
            r`• Gaz parfait (deuxième loi de Joule) : $H$ ne dépend que de $T$, $\Delta H = n C_{p,m}\Delta T$.`,
          formula: { name: 'Enthalpie', formula: r`H = U + PV \qquad \Delta H = Q_p` },
          exercise: qcm(
            `${C3}_p4_q5`,
            r`On chauffe à pression constante $2\ \text{mol}$ d’air ($C_{p,m} = 29{,}1\ \text{J·mol}^{-1}\text{·K}^{-1}$) de $300\ \text{K}$ à $320\ \text{K}$. Quelle chaleur reçoit-il ?`,
            [r`$1\ 164\ \text{J}$`, r`$832\ \text{J}$`, r`$582\ \text{J}$`, r`$18\ 624\ \text{J}$`],
            0,
            r`$Q_p = \Delta H = n C_{p,m}\Delta T = 2 \times 29{,}1 \times 20 = 1\ 164\ \text{J}$.`,
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'exemple',
          stepBadge: 'Exemple',
          stepTheme: 'Joule-Thomson',
          stepTitle: 'Une détente à enthalpie constante',
          paragraphText:
            r`Un gaz traverse lentement une paroi poreuse dans un tube calorifugé, en régime permanent :` + '\n' +
            r`• le bilan donne $U_2 - U_1 = P_1V_1 - P_2V_2$, soit $H_1 = H_2$ ;` + '\n' +
            r`• gaz parfait : $T$ inchangée ; gaz réel : $T$ varie (détendeur de climatiseur).`,
          exercise: trou(
            `${C3}_p4_q6`,
            'La détente de Joule-Thomson d’un gaz à travers une paroi poreuse se fait à ___ constante.',
            ['enthalpie', 'énergie interne', 'pression', 'entropie'],
            0,
            'Le bilan d’énergie donne U₁ + P₁V₁ = U₂ + P₂V₂ : H = U + PV se conserve. On dit que la détente est isenthalpique.',
          ),
        },
        relierStep(
          7,
          'les transformations adiabatiques',
          'Associe chaque notion à sa relation.',
          relier(
            `${C3}_p4_q7`,
            'Relie chaque notion à sa relation.',
            [
              ['Adiabatique réversible', 'PV^γ = cte'],
              ['Polytropique', 'PV^k = cte'],
              ['Enthalpie', 'H = U + PV'],
              ['Détente de Joule-Thomson', 'H₁ = H₂'],
            ],
            'Isotherme (k = 1) et adiabatique (k = γ) sont les deux cas limites de la polytropique.',
          ),
        ),
      ],
    }),
  ],
};

export const THERMO_CH4: CurriculumChapter = {
  id: C4,
  subjectId: 'lmd_thermodynamique',
  gradeLevel: 'lmd_srit_l2',
  order: 4,
  title: 'Chapitre 4 — Second principe, entropie et machines thermiques',
  summary:
    'Énoncer le second principe (Clausius, Kelvin), étudier les machines dithermes et le cycle de Carnot (rendement, efficacités, théorème de Carnot), définir et calculer l’entropie (inégalité de Clausius, entropie créée, troisième principe), puis analyser les moteurs à combustion interne et les machines frigorifiques.',
  contentVersion: 2,
  source: `${SOURCE}, chapitre 4`,
  points: [
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C4}_p1`,
      order: 1,
      title: 'Les énoncés du second principe',
      summary: 'Reconnaître les évolutions spontanées et irréversibles, définir une source de chaleur, énoncer les principes de Clausius et de Kelvin et appliquer le second principe à un cycle monotherme.',
      conceptExplanation: r`Certaines transformations ne se font que **dans un sens** : un corps chaud au contact d’un corps froid se refroidit jusqu’à une température commune ; deux gaz séparés par un robinet se mélangent quand on l’ouvre. La transformation inverse n’est jamais observée spontanément, bien qu’elle respecte le premier principe. Ces évolutions **naturelles** sont irréversibles. Le premier principe fait le bilan de l’énergie mais ne dit rien du **sens** des transformations : c’est le rôle du second principe.

Une **source de chaleur** (ou thermostat) est un corps de capacité thermique si grande que ses échanges de chaleur ne modifient pas sa température (l’océan, l’atmosphère).

**Énoncé de Clausius** : la chaleur ne passe jamais **spontanément** d’un corps froid à un corps chaud. Pour la faire passer, il faut fournir du travail (réfrigérateur).

**Énoncé de Kelvin** : il est impossible de réaliser un moteur qui fonctionne en cycle en échangeant de la chaleur avec **une seule source** : un cycle **monotherme** ne peut pas fournir de travail. On a toujours $W \geq 0$ et donc $Q = -W \leq 0$ ; l’égalité $W = Q = 0$ n’est possible que si le cycle est réversible. Un moteur a donc besoin d’au moins **deux sources**.

Causes d’irréversibilité : frottements, échanges de chaleur sous un écart fini de température, mélange, détente brutale, réactions chimiques, effet Joule.`,
      keyRule: r`Clausius : pas de passage spontané de chaleur du froid vers le chaud. Kelvin : un cycle monotherme ne fournit pas de travail ($W \geq 0$, $Q \leq 0$). Un moteur a besoin de deux sources.`,
      workedExample: {
        title: 'Un moteur impossible',
        statement: 'Un inventeur propose un navire qui puiserait de la chaleur dans l’océan pour faire tourner son hélice, sans rien rejeter et sans autre source. Que répondre ?',
        methodSteps: [
          'Le moteur fonctionnerait en cycle avec une seule source de chaleur : l’océan.',
          'L’énoncé de Kelvin interdit à un cycle monotherme de fournir du travail.',
          'Le premier principe serait respecté (énergie prise à l’océan), mais pas le second.',
        ],
        conclusion: 'Ce moteur est impossible : il lui faudrait aussi une source froide où rejeter une partie de la chaleur.',
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'exemple',
          stepBadge: 'Exemple',
          stepTheme: 'Évolutions naturelles',
          stepTitle: 'Des transformations à sens unique',
          paragraphText:
            r`• Un café chaud se refroidit dans une pièce ; il ne se réchauffe jamais seul.` + '\n' +
            r`• Deux gaz se mélangent ; ils ne se séparent jamais seuls.` + '\n' +
            r`• Le premier principe autoriserait le sens inverse : il faut un **autre** principe.`,
          visualSchema: FIG.enonces,
          exercise: vraiFaux(
            `${C4}_p1_q1`,
            'Vrai ou faux : c’est le premier principe qui interdit à un corps froid de réchauffer spontanément un corps chaud.',
            false,
            'Faux : le premier principe ne fait que le bilan de l’énergie et autoriserait cet échange. C’est le second principe (énoncé de Clausius) qui l’interdit.',
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Source de chaleur',
          stepTitle: 'Un thermostat',
          paragraphText:
            r`• Une **source de chaleur** a une capacité thermique si grande que sa température ne change pas lors des échanges.` + '\n' +
            r`• Exemples : l’océan, l’atmosphère, un grand bain thermostaté.` + '\n' +
            r`• Une machine **monotherme** échange avec une source, une machine **ditherme** avec deux.`,
          exercise: trou(
            `${C4}_p1_q2`,
            'Un corps dont la température ne varie pas quels que soient les échanges de chaleur est appelé source de chaleur ou ___.',
            ['thermostat', 'calorimètre', 'condenseur', 'détendeur'],
            0,
            'C’est un thermostat : sa capacité thermique est pratiquement infinie.',
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Énoncé de Clausius',
          stepTitle: 'La chaleur va du chaud vers le froid',
          paragraphText:
            r`• La chaleur ne passe jamais **spontanément** d’un corps froid vers un corps chaud.` + '\n' +
            r`• Pour l’y obliger, il faut fournir du **travail** : c’est le principe du réfrigérateur et du climatiseur.`,
          exercise: qcm(
            `${C4}_p1_q3`,
            'Un climatiseur sort de la chaleur d’une salle serveur à 22 °C pour la rejeter dehors à 35 °C. Pourquoi a-t-il besoin d’électricité ?',
            ['Parce que la chaleur ne passe pas spontanément du froid vers le chaud : il faut fournir du travail', 'Parce que le premier principe l’exige', 'Pour produire de la chaleur supplémentaire', 'Uniquement pour faire tourner le ventilateur'],
            0,
            'L’énoncé de Clausius interdit le passage spontané de 22 °C vers 35 °C : le compresseur fournit le travail nécessaire.',
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Énoncé de Kelvin',
          stepTitle: 'Pas de moteur avec une seule source',
          paragraphText:
            r`• Un système qui décrit un cycle en échangeant de la chaleur avec **une seule** source ne peut pas fournir de travail.` + '\n' +
            r`• Un moteur thermique a besoin d’une source chaude **et** d’une source froide.`,
          exercise: qcm(
            `${C4}_p1_q4`,
            'Un moteur, fonctionnant en cycle, prendrait de la chaleur à l’air ambiant et la transformerait entièrement en travail, sans autre source. Ce moteur :',
            ['est impossible d’après l’énoncé de Kelvin', 'est possible, car l’énergie est conservée', 'est possible s’il est réversible', 'est impossible d’après le premier principe'],
            0,
            'Le premier principe serait respecté, mais un cycle monotherme ne peut pas fournir de travail : c’est l’énoncé de Kelvin du second principe.',
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Cycle monotherme',
          stepTitle: 'W ≥ 0 et Q ≤ 0',
          paragraphText:
            r`Pour un cycle monotherme : $\Delta U = 0$, donc $Q = -W$, et le second principe impose $W \geq 0$.` + '\n' +
            r`• Le système reçoit du travail et le rend sous forme de chaleur.` + '\n' +
            r`• Égalité $W = Q = 0$ seulement pour un cycle réversible.`,
          exercise: qcm(
            `${C4}_p1_q5`,
            r`Un système décrit un cycle en n’échangeant de la chaleur qu’avec l’atmosphère. Il reçoit un travail $W = 200\ \text{J}$. Quelle chaleur échange-t-il ?`,
            [r`$Q = -200\ \text{J}$ (cédée à l’atmosphère)`, r`$Q = +200\ \text{J}$`, r`$Q = 0\ \text{J}$`, r`$Q = -400\ \text{J}$`],
            0,
            r`Sur un cycle, $Q = -W = -200\ \text{J}$ : le travail reçu est entièrement rendu sous forme de chaleur (c’est ce que fait un radiateur électrique).`,
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Irréversibilités',
          stepTitle: 'Les causes d’irréversibilité',
          paragraphText:
            r`• Frottements, effet Joule.` + '\n' +
            r`• Échange de chaleur sous un **écart fini** de température.` + '\n' +
            r`• Mélange, détente brutale, réaction chimique.` + '\n' +
            r`Une transformation réversible est une limite idéale, jamais atteinte.`,
          exercise: qcm(
            `${C4}_p1_q6`,
            'Laquelle de ces transformations peut être considérée comme réversible (cas idéal) ?',
            ['Compression très lente, sans frottement, d’un gaz en contact avec un thermostat à sa température', 'Mélange de deux gaz quand on ouvre un robinet', 'Refroidissement d’un café chaud dans une pièce', 'Freinage d’une voiture'],
            0,
            'Seule la compression lente, sans frottement et sans écart de température, peut être inversée à tout instant. Les autres exemples sont irréversibles.',
          ),
        },
        relierStep(
          7,
          'le second principe',
          'Associe chaque énoncé à ce qu’il interdit.',
          relier(
            `${C4}_p1_q7`,
            'Relie chaque notion à ce qui la caractérise.',
            [
              ['Énoncé de Clausius', 'pas de chaleur spontanée du froid vers le chaud'],
              ['Énoncé de Kelvin', 'pas de travail avec une seule source'],
              ['Cycle monotherme', 'W ≥ 0 et Q ≤ 0'],
              ['Thermostat', 'température constante'],
            ],
            'Le second principe donne le sens des transformations possibles.',
          ),
        ),
      ],
    }),
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C4}_p2`,
      order: 2,
      title: 'Machines dithermes et cycle de Carnot',
      summary: 'Faire le bilan d’un moteur, d’un réfrigérateur et d’une pompe à chaleur, décrire le cycle de Carnot et utiliser les rendements maximaux et le théorème de Carnot.',
      conceptExplanation: r`Une machine **ditherme** échange de la chaleur avec une source chaude à $T_1$ et une source froide à $T_2 < T_1$. Pour le fluide sur un cycle : $W + Q_1 + Q_2 = 0$. On mesure une machine par le rapport **énergie utile / énergie payée**.

• **Moteur** : il prend $Q_1 > 0$ à la source chaude, fournit $W < 0$, rejette $Q_2 < 0$. Rendement : $\eta = \frac{-W}{Q_1} = 1 + \frac{Q_2}{Q_1}$, toujours inférieur à 1.
• **Réfrigérateur** (ou climatiseur) : il reçoit $W > 0$ pour prendre $Q_2 > 0$ à la source froide et rejeter $Q_1 < 0$ à la source chaude. Efficacité : $e = \frac{Q_2}{W}$, qui peut dépasser 1.
• **Pompe à chaleur** : même fonctionnement, mais l’utile est la chaleur fournie à la source chaude. Efficacité : $e = \frac{-Q_1}{W}$.

**Cycle de Carnot** : deux isothermes (à $T_1$ et à $T_2$) et deux adiabatiques, toutes **réversibles**. Pour un cycle réversible ditherme, on a l’**égalité de Clausius** $\frac{Q_1}{T_1} + \frac{Q_2}{T_2} = 0$, d’où les performances de Carnot :
$\eta_C = 1 - \frac{T_2}{T_1}$, $e_{frigo} = \frac{T_2}{T_1 - T_2}$, $e_{PAC} = \frac{T_1}{T_1 - T_2}$ (températures en kelvins).

**Théorème de Carnot** : toutes les machines dithermes **réversibles** fonctionnant entre les mêmes sources ont la même performance, qui ne dépend que de $T_1$ et $T_2$ ; une machine **irréversible** fait toujours moins bien : $\eta_{irr} < \eta_{rév}$. (Attention : ce ne sont donc pas « toutes les machines dithermes » qui ont le même rendement, mais seulement les réversibles.)`,
      keyRule: r`$W + Q_1 + Q_2 = 0$. Moteur : $\eta = \frac{-W}{Q_1} \leq 1 - \frac{T_2}{T_1}$. Réfrigérateur : $e = \frac{Q_2}{W} \leq \frac{T_2}{T_1 - T_2}$. Pompe à chaleur : $e = \frac{-Q_1}{W} \leq \frac{T_1}{T_1 - T_2}$.`,
      workedExample: {
        title: 'Le rendement d’une centrale',
        statement: r`Une centrale thermique fonctionne entre une vapeur à $800\ \text{K}$ et un fleuve à $300\ \text{K}$. Calculer son rendement maximal. Elle reçoit $Q_1 = 1\ 000\ \text{MJ}$ et rejette $600\ \text{MJ}$ : quel est son rendement réel ?`,
        methodSteps: [
          r`Rendement de Carnot : $\eta_C = 1 - \frac{300}{800} = 0{,}625$.`,
          r`Rendement réel : $W = -(Q_1 + Q_2) = -(1\ 000 - 600) = -400\ \text{MJ}$, donc $\eta = \frac{400}{1\ 000} = 0{,}40$.`,
          r`$0{,}40 < 0{,}625$ : la centrale est irréversible, comme toute machine réelle.`,
        ],
        conclusion: r`Rendement maximal 62,5 %, rendement réel 40 %.`,
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Moteur',
          stepTitle: 'Le rendement d’un moteur',
          paragraphText:
            r`• Bilan sur un cycle : $W + Q_1 + Q_2 = 0$.` + '\n' +
            r`• Rendement : $\eta = \frac{-W}{Q_1} = 1 + \frac{Q_2}{Q_1}$ (avec $Q_2 < 0$).` + '\n' +
            r`• Exemple : $Q_1 = 1\ 000\ \text{MJ}$ et $Q_2 = -600\ \text{MJ}$ donnent $\eta = 0{,}40$.`,
          visualSchema: FIG.machines,
          exercise: qcm(
            `${C4}_p2_q1`,
            r`Sur un cycle, un moteur reçoit $Q_1 = 2\ 000\ \text{J}$ de la source chaude et cède $1\ 400\ \text{J}$ à la source froide. Quel est son rendement ?`,
            [r`$0{,}30$`, r`$0{,}70$`, r`$1{,}43$`, r`$0{,}43$`],
            0,
            r`$-W = Q_1 + Q_2 = 2\ 000 - 1\ 400 = 600\ \text{J}$, donc $\eta = \frac{600}{2\ 000} = 0{,}30$.`,
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Cycle de Carnot',
          stepTitle: 'Deux isothermes et deux adiabatiques',
          paragraphText:
            r`• 1 → 2 : détente isotherme à $T_1$ (le gaz reçoit $Q_1$).` + '\n' +
            r`• 2 → 3 : détente adiabatique, le gaz refroidit jusqu’à $T_2$.` + '\n' +
            r`• 3 → 4 : compression isotherme à $T_2$ (le gaz cède $Q_2$).` + '\n' +
            r`• 4 → 1 : compression adiabatique jusqu’à $T_1$.` + '\n' +
            r`Toutes les étapes sont **réversibles**.`,
          visualSchema: FIG.carnot,
          exercise: trou(
            `${C4}_p2_q2`,
            'Le cycle de Carnot est formé de deux transformations isothermes et de deux transformations ___ réversibles.',
            ['adiabatiques', 'isochores', 'isobares', 'polytropiques'],
            0,
            'Les isothermes assurent les échanges avec les deux sources ; les adiabatiques font passer le gaz d’une température à l’autre sans échange de chaleur.',
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Rendement de Carnot',
          stepTitle: 'Le rendement maximal d’un moteur',
          paragraphText:
            r`Pour un cycle réversible : $\frac{Q_1}{T_1} + \frac{Q_2}{T_2} = 0$, d’où $\eta_C = 1 - \frac{T_2}{T_1}$.` + '\n' +
            r`• Températures **en kelvins**.` + '\n' +
            r`• Plus l’écart entre les sources est grand, meilleur est le rendement.`,
          formula: { name: 'Rendement de Carnot', formula: r`\eta_C = 1 - \frac{T_2}{T_1}` },
          visualSchema: FIG.rendementsCarnot,
          exercise: qcm(
            `${C4}_p2_q3`,
            r`Quel est le rendement maximal d’un moteur fonctionnant entre une source chaude à $327\ °\text{C}$ et une source froide à $27\ °\text{C}$ ?`,
            [r`$0{,}50$`, r`$0{,}92$`, r`$0{,}08$`, r`$0{,}25$`],
            0,
            r`En kelvins : $T_1 = 600\ \text{K}$, $T_2 = 300\ \text{K}$, donc $\eta_C = 1 - \frac{300}{600} = 0{,}50$. Le calcul en °C ($1 - \frac{27}{327} \approx 0{,}92$) est faux.`,
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Théorème de Carnot',
          stepTitle: 'Seules les machines réversibles ont le rendement de Carnot',
          paragraphText:
            r`• Toutes les machines **réversibles** entre les mêmes sources ont le même rendement $\eta_C$.` + '\n' +
            r`• Une machine **irréversible** a un rendement **plus faible**.` + '\n' +
            r`• Aucune machine ne peut dépasser $\eta_C$.`,
          exercise: vraiFaux(
            `${C4}_p2_q4`,
            'Vrai ou faux : tous les moteurs dithermes fonctionnant entre les mêmes sources ont le même rendement, qu’ils soient réversibles ou non.',
            false,
            'Faux : le théorème de Carnot dit que seules les machines réversibles ont toutes le même rendement 1 − T₂/T₁ ; une machine irréversible a un rendement inférieur.',
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Réfrigérateur',
          stepTitle: 'L’efficacité d’un réfrigérateur',
          paragraphText:
            r`• Efficacité : $e = \frac{Q_2}{W}$ (chaleur retirée au froid / travail payé).` + '\n' +
            r`• Maximum (Carnot) : $e = \frac{T_2}{T_1 - T_2}$.` + '\n' +
            r`• Exemple : intérieur à 260 K, cuisine à 300 K : $e_{max} = 6{,}5$.`,
          exercise: qcm(
            `${C4}_p2_q5`,
            r`Un climatiseur maintient une salle serveur à $T_2 = 290\ \text{K}$ alors que l’extérieur est à $T_1 = 310\ \text{K}$. Quelle est son efficacité maximale ?`,
            [r`$14{,}5$`, r`$15{,}5$`, r`$0{,}94$`, r`$0{,}065$`],
            0,
            r`$e_{max} = \frac{T_2}{T_1 - T_2} = \frac{290}{20} = 14{,}5$ : 1 J de travail pourrait extraire jusqu’à 14,5 J de chaleur.`,
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'exemple',
          stepBadge: 'Exemple',
          stepTheme: 'Pompe à chaleur',
          stepTitle: 'Chauffer en pompant la chaleur du froid',
          paragraphText:
            r`• Efficacité : $e = \frac{-Q_1}{W}$ (chaleur fournie au chaud / travail payé).` + '\n' +
            r`• Maximum : $e = \frac{T_1}{T_1 - T_2}$, toujours supérieur à 1.` + '\n' +
            r`• Pour les mêmes sources : $e_{PAC} = e_{frigo} + 1$.`,
          exercise: qcm(
            `${C4}_p2_q6`,
            r`Une pompe à chaleur chauffe une pièce à $T_1 = 293\ \text{K}$ en puisant de la chaleur dans l’air extérieur à $T_2 = 273\ \text{K}$. Quelle est son efficacité maximale ?`,
            [r`environ $14{,}7$`, r`environ $13{,}7$`, r`environ $0{,}07$`, r`$1$`],
            0,
            r`$e_{max} = \frac{T_1}{T_1 - T_2} = \frac{293}{20} \approx 14{,}7$. (La valeur 13,7 serait celle d’un réfrigérateur entre les mêmes sources.)`,
          ),
        },
        relierStep(
          7,
          'les machines dithermes',
          'Associe chaque machine à sa performance maximale.',
          relier(
            `${C4}_p2_q7`,
            'Relie chaque machine à sa performance de Carnot.',
            [
              ['Moteur', '1 − T₂ / T₁'],
              ['Réfrigérateur', 'T₂ / (T₁ − T₂)'],
              ['Pompe à chaleur', 'T₁ / (T₁ − T₂)'],
              ['Machine irréversible', 'performance plus faible'],
            ],
            'Ces valeurs maximales ne dépendent que des températures des sources, en kelvins.',
          ),
        ),
      ],
    }),
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C4}_p3`,
      order: 3,
      title: 'L’entropie',
      summary: 'Définir l’entropie à partir de l’inégalité de Clausius, écrire le bilan d’entropie (échangée et créée) et calculer des variations d’entropie usuelles.',
      conceptExplanation: r`**Inégalité de Clausius** : pour un cycle au cours duquel le système échange les chaleurs $Q_i$ avec des sources aux températures $T_i$, $\sum \frac{Q_i}{T_i} \leq 0$, l’égalité ayant lieu si le cycle est réversible. À la limite d’une infinité de sources : $\oint \frac{\delta Q}{T} \leq 0$.

**Entropie** : pour un chemin **réversible**, $\oint \frac{\delta Q_{rév}}{T} = 0$, donc $\int_A^B \frac{\delta Q_{rév}}{T}$ ne dépend pas du chemin. On définit la fonction d’état **entropie** $S$ par $dS = \frac{\delta Q_{rév}}{T}$, en J/K. Elle est **extensive** (additive).

**Second principe** (forme générale) : pour toute transformation,
$\Delta S = S_e + S_c$, avec l’entropie **échangée** $S_e = \int \frac{\delta Q}{T_{ext}}$ et l’entropie **créée** $S_c \geq 0$ ($S_c = 0$ si et seulement si la transformation est réversible). Pour un système **isolé**, $S_e = 0$ et donc $\Delta S \geq 0$ : l’entropie d’un système isolé ne peut qu’augmenter.

**Calculs** : comme $S$ est une fonction d’état, on calcule $\Delta S$ en imaginant un chemin réversible entre les mêmes états :
• changement d’état à $T$ constante : $\Delta S = \frac{mL}{T}$ ;
• solide ou liquide chauffé de $T_1$ à $T_2$ : $\Delta S = mc\ln\frac{T_2}{T_1}$ ;
• gaz parfait : $\Delta S = nC_{v,m}\ln\frac{T_2}{T_1} + nR\ln\frac{V_2}{V_1}$ ;
• adiabatique réversible : $\Delta S = 0$ (**isentropique**).
Exemple : dans la détente de Joule d’une mole doublant de volume, $Q = 0$ mais $\Delta S = R\ln 2 > 0$ : toute cette entropie est créée.

**Sens physique et troisième principe** : d’après Boltzmann, $S = k_B\ln\Omega$, où $\Omega$ est le nombre d’états microscopiques compatibles avec l’état macroscopique : l’entropie mesure le **désordre**. **Troisième principe** (Nernst) : l’entropie d’un corps pur cristallisé est nulle au zéro absolu, ce qui permet de calculer des entropies absolues (entropies standard à 298 K).`,
      keyRule: r`$dS = \frac{\delta Q_{rév}}{T}$. Bilan : $\Delta S = S_e + S_c$ avec $S_c \geq 0$ ; isolé : $\Delta S \geq 0$. Changement d’état : $\frac{mL}{T}$ ; échauffement : $mc\ln\frac{T_2}{T_1}$ ; gaz parfait isotherme : $nR\ln\frac{V_2}{V_1}$.`,
      workedExample: {
        title: 'L’entropie de la vaporisation',
        statement: r`Calculer la variation d’entropie de $1\ \text{kg}$ d’eau qui se vaporise à $100\ °\text{C}$ sous 1 atm ($L_v = 2\ 257\ \text{kJ/kg}$).`,
        methodSteps: [
          r`Changement d’état réversible à $T = 373\ \text{K}$ constante.`,
          r`$\Delta S = \frac{mL_v}{T} = \frac{1 \times 2\ 257 \times 10^3}{373} \approx 6\ 051\ \text{J/K}$.`,
          r`$\Delta S > 0$ : la vapeur est plus désordonnée que le liquide.`,
        ],
        conclusion: r`$\Delta S \approx 6{,}05\ \text{kJ/K}$.`,
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Entropie',
          stepTitle: 'Une fonction d’état définie sur un chemin réversible',
          paragraphText:
            r`• $dS = \frac{\delta Q_{rév}}{T}$, en J/K.` + '\n' +
            r`• $\Delta S$ ne dépend que des états initial et final.` + '\n' +
            r`• L’entropie est **extensive** : celle d’un ensemble est la somme de celles de ses parties.`,
          formula: { name: 'Entropie', formula: r`dS = \frac{\delta Q_{rév}}{T} \qquad \Delta S = \int_A^B \frac{\delta Q_{rév}}{T}` },
          exercise: trou(
            `${C4}_p3_q1`,
            'Comme l’énergie interne, l’entropie est une fonction ___ : sa variation ne dépend pas du chemin suivi.',
            ['d’état', 'de chemin', 'de transfert', 'de source'],
            0,
            'S est une fonction d’état. On peut donc calculer ΔS sur n’importe quel chemin réversible reliant les mêmes états.',
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Système isolé',
          stepTitle: 'L’entropie d’un système isolé ne diminue pas',
          paragraphText:
            r`• Système isolé : pas d’échange, $S_e = 0$, donc $\Delta S = S_c \geq 0$.` + '\n' +
            r`• Les évolutions spontanées d’un système isolé font **croître** son entropie.` + '\n' +
            r`• L’équilibre est atteint quand l’entropie est maximale.`,
          visualSchema: FIG.entropie,
          exercise: vraiFaux(
            `${C4}_p3_q2`,
            'Vrai ou faux : l’entropie d’un système isolé peut diminuer spontanément.',
            false,
            'Faux : pour un système isolé, ΔS = Sc ≥ 0. Une diminution n’est possible que pour un système non isolé, qui cède de l’entropie à l’extérieur.',
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Bilan d’entropie',
          stepTitle: 'Entropie échangée et entropie créée',
          paragraphText:
            r`$\Delta S = S_e + S_c$ :` + '\n' +
            r`• $S_e = \frac{Q}{T_{ext}}$ pour un échange avec une source à $T_{ext}$ ;` + '\n' +
            r`• $S_c = \Delta S - S_e \geq 0$ ;` + '\n' +
            r`• $S_c = 0$ si et seulement si la transformation est réversible.`,
          formula: { name: 'Bilan d’entropie', formula: r`\Delta S = \underbrace{\int \frac{\delta Q}{T_{ext}}}_{S_e} + \underbrace{S_c}_{\geq\, 0}` },
          exercise: qcm(
            `${C4}_p3_q3`,
            r`Pour une transformation, on calcule $\Delta S = 12\ \text{J/K}$ et une entropie échangée $S_e = 9\ \text{J/K}$. Que peut-on dire ?`,
            [r`$S_c = 3\ \text{J/K}$ : la transformation est irréversible`, r`$S_c = 21\ \text{J/K}$ : elle est irréversible`, r`$S_c = -3\ \text{J/K}$ : elle est impossible`, r`$S_c = 0$ : elle est réversible`],
            0,
            r`$S_c = \Delta S - S_e = 12 - 9 = 3\ \text{J/K} > 0$ : de l’entropie a été créée, la transformation est irréversible.`,
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'exemple',
          stepBadge: 'Exemple',
          stepTheme: 'Changement d’état',
          stepTitle: 'ΔS = mL / T',
          paragraphText:
            r`Un changement d’état à $T$ et $P$ constantes peut être réalisé réversiblement :` + '\n' +
            r`• $\Delta S = \frac{mL}{T}$ ($T$ en kelvins) ;` + '\n' +
            r`• exemple : 1 kg d’eau qui se vaporise à 373 K : $\Delta S \approx 6\ 051\ \text{J/K}$.`,
          exercise: qcm(
            `${C4}_p3_q4`,
            r`Quelle est la variation d’entropie de $1\ \text{kg}$ de glace qui fond à $0\ °\text{C}$ ($L_f = 334\ \text{kJ/kg}$) ?`,
            [r`environ $+1\ 223\ \text{J/K}$`, r`environ $-1\ 223\ \text{J/K}$`, r`environ $+334\ \text{J/K}$`, r`Infinie, car $\theta = 0\ °\text{C}$`],
            0,
            r`$\Delta S = \frac{mL_f}{T} = \frac{334\ 000}{273} \approx 1\ 223\ \text{J/K}$. Il faut la température en kelvins : diviser par 0 °C n’a pas de sens.`,
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Échauffement',
          stepTitle: 'Chauffer un solide ou un liquide',
          paragraphText:
            r`Avec $\delta Q_{rév} = mc\,dT$ : $\Delta S = mc\ln\frac{T_2}{T_1}$.` + '\n' +
            r`• Positif si l’on chauffe, négatif si l’on refroidit.` + '\n' +
            r`• Exemple : 1 kg d’eau de 273 K à 373 K : $\Delta S = 4\ 185 \ln\frac{373}{273} \approx 1\ 306\ \text{J/K}$.`,
          formula: { name: 'Échauffement', formula: r`\Delta S = m\,c\,\ln\frac{T_2}{T_1}` },
          exercise: qcm(
            `${C4}_p3_q5`,
            r`On chauffe $2\ \text{kg}$ d’eau ($c = 4\ 185\ \text{J·kg}^{-1}\text{·K}^{-1}$) de $293\ \text{K}$ à $353\ \text{K}$. Quelle est sa variation d’entropie ? ($\ln\frac{353}{293} \approx 0{,}186$)`,
            [r`environ $1{,}56\ \text{kJ/K}$`, r`environ $502\ \text{kJ/K}$`, r`environ $0{,}78\ \text{kJ/K}$`, r`environ $-1{,}56\ \text{kJ/K}$`],
            0,
            r`$\Delta S = 2 \times 4\ 185 \times 0{,}186 \approx 1\ 557\ \text{J/K}$. Le produit $mc\Delta T$ (502 kJ) est la chaleur reçue, pas l’entropie.`,
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Entropie créée',
          stepTitle: 'Q = 0 ne veut pas dire ΔS = 0',
          paragraphText:
            r`• Seule l’adiabatique **réversible** est isentropique.` + '\n' +
            r`• Détente de Joule d’un gaz parfait : $Q = 0$, mais $\Delta S = nR\ln\frac{V_2}{V_1} > 0$ (calculée sur une isotherme réversible imaginaire).` + '\n' +
            r`• Toute cette entropie est **créée** par l’irréversibilité.`,
          exercise: qcm(
            `${C4}_p3_q6`,
            r`$1\ \text{mol}$ de gaz parfait subit une détente de Joule (dans le vide, calorifugée) qui triple son volume. Quelle est sa variation d’entropie ? ($R = 8{,}314\ \text{J·mol}^{-1}\text{·K}^{-1}$, $\ln 3 \approx 1{,}099$)`,
            [r`environ $+9{,}1\ \text{J/K}$`, r`$0\ \text{J/K}$, car $Q = 0$`, r`environ $-9{,}1\ \text{J/K}$`, r`environ $+24{,}9\ \text{J/K}$`],
            0,
            r`$T$ ne change pas : on calcule sur une isotherme réversible, $\Delta S = R\ln 3 \approx 9{,}1\ \text{J/K}$. Comme $S_e = 0$, toute cette entropie est créée.`,
          ),
        },
        relierStep(
          7,
          'l’entropie',
          'Associe chaque situation à sa variation d’entropie.',
          relier(
            `${C4}_p3_q7`,
            'Relie chaque situation à ce qui convient.',
            [
              ['Changement d’état à T', 'ΔS = m L / T'],
              ['Échauffement de T₁ à T₂', 'ΔS = m c ln(T₂/T₁)'],
              ['Adiabatique réversible', 'ΔS = 0'],
              ['Système isolé', 'ΔS ≥ 0'],
            ],
            'On calcule toujours ΔS sur un chemin réversible, puisque S est une fonction d’état.',
          ),
        ),
      ],
    }),
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C4}_p4`,
      order: 4,
      title: 'Moteurs et machines frigorifiques réels',
      summary: 'Décrire le moteur à quatre temps (essence et Diesel), calculer le rendement théorique d’un cycle d’Otto, puis décrire le cycle d’une machine frigorifique et calculer son efficacité à partir des enthalpies.',
      conceptExplanation: r`**Moteur à quatre temps** (à combustion interne) : 1. **admission** (le piston descend, l’air ou le mélange air-carburant entre) ; 2. **compression** (soupapes fermées, compression quasi adiabatique) ; 3. **combustion-détente** (le seul temps moteur : la combustion apporte de la chaleur, puis les gaz se détendent en repoussant le piston) ; 4. **échappement** (refroidissement quasi isochore à l’ouverture de la soupape, puis évacuation des gaz brûlés).

Deux familles :
• **moteur à essence** (cycle de Beau de Rochas, ou d’Otto) : allumage **commandé** par une bougie ; combustion modélisée à volume constant ; taux de compression $a = \frac{V_{max}}{V_{min}}$ de 8 à 11 ;
• **moteur Diesel** : on comprime de l’air seul, assez pour qu’il dépasse la température d’inflammation du gazole injecté : inflammation **spontanée** ; combustion modélisée à pression constante ; taux de compression de 14 à 22.

Pour le cycle d’Otto idéal (gaz parfait, deux adiabatiques réversibles et deux isochores), on montre que $\eta = 1 - a^{1-\gamma}$ : le rendement augmente avec le taux de compression. Pour le cycle Diesel, avec le rapport de détente préalable $b = \frac{V_3}{V_2}$ : $\eta = 1 - \frac{1}{\gamma}\,\frac{b^\gamma - 1}{a^{\gamma - 1}(b - 1)}$. Les rendements réels restent inférieurs (frottements, pertes thermiques) et toujours inférieurs au rendement de Carnot entre les températures extrêmes.

**Machine frigorifique** : un fluide frigorigène parcourt en boucle quatre organes. Le **compresseur** comprime la vapeur (travail massique $w = h_2 - h_1$) ; le **condenseur** lui fait céder de la chaleur à la source chaude, elle se liquéfie ; le **détendeur** fait chuter la pression par une détente **isenthalpique** ($h_6 = h_5$), le fluide se vaporise en partie et se refroidit ; l’**évaporateur** lui fait prendre la chaleur $q_2 = h_1 - h_6$ à la source froide, il se vaporise. Ces cycles se tracent dans le diagramme $(h, \log P)$. Efficacité : $e = \frac{q_2}{w} = \frac{h_1 - h_6}{h_2 - h_1}$.`,
      keyRule: r`4 temps : admission, compression, combustion-détente (seul temps moteur), échappement. Otto : $\eta = 1 - a^{1-\gamma}$. Frigo : compresseur $w = h_2 - h_1$, détendeur isenthalpique, évaporateur $q_2 = h_1 - h_6$, $e = \frac{q_2}{w}$.`,
      workedExample: {
        title: 'Le rendement théorique d’un moteur à essence',
        statement: r`Calculer le rendement du cycle d’Otto idéal pour un taux de compression $a = 8$ et $\gamma = 1{,}4$.`,
        methodSteps: [
          r`$\eta = 1 - a^{1 - \gamma} = 1 - 8^{-0{,}4}$.`,
          r`$8^{0{,}4} \approx 2{,}30$, donc $8^{-0{,}4} \approx 0{,}435$.`,
          r`$\eta \approx 1 - 0{,}435 = 0{,}565$.`,
        ],
        conclusion: r`Rendement théorique d’environ 56 % ; un moteur réel atteint plutôt 30 à 35 %.`,
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Quatre temps',
          stepTitle: 'Admission, compression, combustion-détente, échappement',
          paragraphText:
            r`• 1. **Admission** : le piston descend, les gaz frais entrent.` + '\n' +
            r`• 2. **Compression** : soupapes fermées, compression quasi adiabatique.` + '\n' +
            r`• 3. **Combustion-détente** : le seul temps moteur.` + '\n' +
            r`• 4. **Échappement** : évacuation des gaz brûlés.`,
          visualSchema: FIG.quatreTemps,
          exercise: trou(
            `${C4}_p4_q1`,
            'Dans un moteur à quatre temps, le seul temps qui fournit du travail est le temps de ___.',
            ['combustion-détente', 'compression', 'admission', 'échappement'],
            0,
            'Les gaz brûlés, à haute pression, repoussent le piston : c’est le seul temps moteur. Les trois autres consomment un peu de travail.',
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Essence ou Diesel',
          stepTitle: 'Allumage commandé ou inflammation spontanée',
          paragraphText:
            r`• **Essence** (Beau de Rochas / Otto) : mélange air-essence comprimé, allumé par une **bougie** ; taux de compression 8 à 11.` + '\n' +
            r`• **Diesel** : air seul comprimé très fort (14 à 22), le gazole injecté s’enflamme **spontanément**.`,
          exercise: qcm(
            `${C4}_p4_q2`,
            'Qu’est-ce qui provoque la combustion dans un moteur Diesel ?',
            ['La température élevée de l’air fortement comprimé, au moment où le gazole est injecté', 'Une étincelle produite par une bougie', 'Le contact du gazole avec le pot d’échappement', 'Un apport de chaleur extérieur au cylindre'],
            0,
            'La compression adiabatique porte l’air au-delà de la température d’inflammation du gazole : la combustion démarre seule, sans bougie.',
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Cycle d’Otto',
          stepTitle: 'Le rendement dépend du taux de compression',
          paragraphText:
            r`Cycle d’Otto idéal (deux adiabatiques réversibles, deux isochores) :` + '\n' +
            r`• taux de compression $a = \frac{V_{max}}{V_{min}}$ ;` + '\n' +
            r`• $\eta = 1 - a^{1 - \gamma}$ ;` + '\n' +
            r`• exemple : $a = 8$, $\gamma = 1{,}4$ : $\eta \approx 0{,}565$.`,
          formula: { name: 'Rendement d’Otto', formula: r`\eta = 1 - a^{1 - \gamma}` },
          exercise: qcm(
            `${C4}_p4_q3`,
            r`Quel est le rendement théorique d’un cycle d’Otto de taux de compression $a = 10$, avec $\gamma = 1{,}4$ ? ($10^{0{,}4} \approx 2{,}51$)`,
            [r`environ $0{,}60$`, r`environ $0{,}40$`, r`environ $0{,}90$`, r`environ $0{,}25$`],
            0,
            r`$\eta = 1 - 10^{-0{,}4} = 1 - \frac{1}{2{,}51} \approx 1 - 0{,}40 = 0{,}60$. Augmenter $a$ améliore le rendement.`,
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Machine frigorifique',
          stepTitle: 'Quatre organes en boucle',
          paragraphText:
            r`• **Compresseur** : reçoit le travail, la vapeur est comprimée.` + '\n' +
            r`• **Condenseur** : le fluide cède de la chaleur au chaud et se liquéfie.` + '\n' +
            r`• **Détendeur** : détente isenthalpique, chute de pression et de température.` + '\n' +
            r`• **Évaporateur** : le fluide prend de la chaleur au froid et se vaporise.`,
          visualSchema: FIG.frigo,
          exercise: qcm(
            `${C4}_p4_q4`,
            'Dans une machine frigorifique, quel organe fait chuter la pression du fluide sans échange de travail ni de chaleur (détente isenthalpique) ?',
            ['Le détendeur', 'Le compresseur', 'Le condenseur', 'L’évaporateur'],
            0,
            'Le détendeur réalise une détente de type Joule-Thomson : l’enthalpie se conserve, la pression et la température chutent.',
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Efficacité par les enthalpies',
          stepTitle: 'Lire le cycle dans le diagramme (h, log P)',
          paragraphText:
            r`On lit les enthalpies massiques aux points du cycle :` + '\n' +
            r`• travail du compresseur : $w = h_2 - h_1$ ;` + '\n' +
            r`• chaleur prise à l’évaporateur : $q_2 = h_1 - h_6$ (avec $h_6 = h_5$) ;` + '\n' +
            r`• efficacité : $e = \frac{q_2}{w}$.`,
          formula: { name: 'Efficacité frigorifique', formula: r`e = \frac{q_2}{w} = \frac{h_1 - h_6}{h_2 - h_1}` },
          exercise: qcm(
            `${C4}_p4_q5`,
            r`Dans un cycle frigorifique, on lit $h_1 = 400\ \text{kJ/kg}$ (sortie évaporateur), $h_2 = 440\ \text{kJ/kg}$ (sortie compresseur) et $h_6 = 250\ \text{kJ/kg}$ (entrée évaporateur). Quelle est l’efficacité ?`,
            [r`$3{,}75$`, r`$0{,}27$`, r`$4{,}75$`, r`$1{,}6$`],
            0,
            r`$q_2 = 400 - 250 = 150\ \text{kJ/kg}$ et $w = 440 - 400 = 40\ \text{kJ/kg}$ : $e = \frac{150}{40} = 3{,}75$.`,
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Limite de Carnot',
          stepTitle: 'Aucun moteur réel ne dépasse Carnot',
          paragraphText:
            r`• Le rendement d’un moteur réel est inférieur au rendement de son cycle idéal (frottements, pertes de chaleur).` + '\n' +
            r`• Et tout rendement reste inférieur à $1 - \frac{T_{min}}{T_{max}}$ entre les températures extrêmes du cycle.` + '\n' +
            r`On vérifie toujours qu’un résultat respecte cette borne.`,
          exercise: vraiFaux(
            `${C4}_p4_q6`,
            r`Vrai ou faux : un moteur dont les gaz atteignent au plus $1\ 800\ \text{K}$ et qui rejette sa chaleur à $300\ \text{K}$ peut avoir un rendement de 90 %.`,
            false,
            r`Faux : le rendement maximal est $1 - \frac{300}{1\ 800} \approx 0{,}83$. Un rendement de 90 % violerait le second principe.`,
          ),
        },
        relierStep(
          7,
          'les machines réelles',
          'Associe chaque organe ou moteur à son rôle.',
          relier(
            `${C4}_p4_q7`,
            'Relie chaque élément à ce qui le caractérise.',
            [
              ['Compresseur', 'w = h₂ − h₁'],
              ['Évaporateur', 'chaleur prise à la source froide'],
              ['Moteur Diesel', 'inflammation spontanée'],
              ['Moteur à essence', 'allumage par bougie'],
            ],
            'Moteurs et machines frigorifiques appliquent les deux principes à des cycles réels.',
          ),
        ),
      ],
    }),
  ],
};
