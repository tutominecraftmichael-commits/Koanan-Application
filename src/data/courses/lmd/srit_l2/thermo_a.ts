import type { CurriculumChapter } from '../../../../lib/curriculum/types';
import { makePoint, qcm, relier, relierStep, trou, vraiFaux } from '../entd_l2/_helpers';
import { chaines, courbe, relation } from './_figures';

const r = String.raw;
const C1 = 'lmd_srit_l2_thermo_ch1';
const C2 = 'lmd_srit_l2_thermo_ch2';
const SOURCE = 'SRIT L2 — Thermodynamique';

const FIG = {
  // ---- Chapitre 1 ----
  systemes: chaines(
    'Les trois types de systèmes',
    'On classe un système selon ce qu’il échange avec le milieu extérieur à travers sa frontière.',
    ['Système', 'Matière', 'Énergie (W, Q)'],
    [
      ['Isolé', 'aucun échange', 'aucun échange'],
      ['Fermé', 'aucun échange', 'échanges possibles'],
      ['Ouvert', 'échanges', 'échanges possibles'],
    ],
    ['blue', 'violet', 'green'],
  ),
  grandeurs: relation(
    'Grandeurs intensives et extensives',
    'Une grandeur extensive s’additionne quand on réunit deux parties ; une grandeur intensive non.',
    ['Grandeur', 'Type', 'Unité SI'],
    [
      ['Masse m', 'extensive', 'kg'],
      ['Volume V', 'extensive', 'm³'],
      ['Quantité de matière n', 'extensive', 'mol'],
      ['Température T', 'intensive', 'K'],
      ['Pression P', 'intensive', 'Pa'],
      ['Masse volumique ρ', 'intensive', 'kg/m³'],
    ],
  ),
  profondeur: courbe(
    'La pression dans l’eau en fonction de la profondeur',
    'P = Patm + ρgh : la pression augmente d’environ 1 bar tous les 10 m.',
    {
      xMin: 0, xMax: 40, yMin: 0, yMax: 5, xStep: 10, yStep: 1, xLabel: 'h (m)', yLabel: 'P (bar)',
      curves: [{ label: 'P = 1,013 + 0,0981 h', color: 'blue', pieces: [{ expr: '1.013+0.0981*x', from: 0, to: 40 }] }],
      points: [
        { x: 0, y: 1.013, label: 'Patm', color: 'green' },
        { x: 10, y: 1.994, label: '≈ 2 bar', color: 'orange' },
      ],
    },
  ),
  travail: courbe(
    'Le travail, une aire dans le diagramme de Clapeyron',
    'Lors d’une détente de V₁ à V₂, la valeur absolue du travail est l’aire sous la courbe P(V) ; ici W < 0.',
    {
      xMin: 0, xMax: 5, yMin: 0, yMax: 3, xStep: 1, yStep: 0.5, xLabel: 'V', yLabel: 'P',
      curves: [{ label: 'transformation 1 → 2', color: 'blue', pieces: [{ expr: '2/x', from: 0.8, to: 4.5 }] }],
      verticalLines: [
        { x: 1, label: 'V₁', color: 'violet' },
        { x: 4, label: 'V₂', color: 'violet' },
      ],
      points: [
        { x: 1, y: 2, label: '1', color: 'orange' },
        { x: 4, y: 0.5, label: '2', color: 'orange' },
      ],
    },
  ),
  chaleur: chaines(
    'Calculer une quantité de chaleur',
    'Q > 0 : le corps reçoit de la chaleur ; Q < 0 : il en cède.',
    ['Situation', 'Formule', 'Température'],
    [
      ['Échauffement\nou refroidissement', 'Q = m c (θf − θi)', 'varie'],
      ['Changement d’état', 'Q = ± m L', 'constante'],
      ['Combustion', 'Q = m Pc', 'source de chaleur'],
      ['Calorimètre isolé', 'Σ Q = 0', 'équilibre θe'],
    ],
    ['blue', 'violet', 'green'],
  ),

  // ---- Chapitre 2 ----
  isothermes: courbe(
    'Isothermes d’un gaz parfait',
    'À température constante, PV = nRT est constant : les isothermes sont des hyperboles, d’autant plus hautes que T est grande.',
    {
      xMin: 0, xMax: 6, yMin: 0, yMax: 6, xStep: 1, yStep: 1, xLabel: 'V', yLabel: 'P',
      curves: [
        { label: 'T₁', color: 'slate', pieces: [{ expr: '2/x', from: 0.4, to: 6 }] },
        { label: 'T₂ > T₁', color: 'violet', pieces: [{ expr: '4/x', from: 0.7, to: 6 }] },
        { label: 'T₃ > T₂', color: 'orange', pieces: [{ expr: '7/x', from: 1.2, to: 6 }] },
      ],
      horizontalLines: [{ y: 1.5, label: 'isobare', color: 'blue' }],
      verticalLines: [{ x: 3, label: 'isochore', color: 'green' }],
    },
  ),
  melange: chaines(
    'Un mélange de gaz parfaits',
    'Chaque gaz se comporte comme s’il était seul dans tout le volume.',
    ['Grandeur', 'Définition', 'Relation'],
    [
      ['Fraction molaire', 'xᵢ = nᵢ / n', 'Σ xᵢ = 1'],
      ['Pression partielle', 'Pᵢ V = nᵢ R T', 'Pᵢ = xᵢ P'],
      ['Loi de Dalton', 'P = Σ Pᵢ', 'P V = n R T'],
      ['Masse molaire\napparente', 'M = Σ xᵢ Mᵢ', 'air : 29 g/mol'],
    ],
    ['blue', 'violet', 'green'],
  ),
  vdw: courbe(
    'Isothermes d’un gaz réel (modèle de Van der Waals)',
    'En coordonnées réduites (P/Pc, V/Vc) : au-dessus de Tc pas de liquéfaction ; en dessous, la boucle est remplacée en réalité par un palier de liquéfaction.',
    {
      xMin: 0.4, xMax: 3, yMin: 0, yMax: 2.5, xStep: 0.5, yStep: 0.5, xLabel: 'V / Vc', yLabel: 'P / Pc',
      curves: [
        { label: 'T = 1,1 Tc', color: 'orange', pieces: [{ expr: '8.8/(3*x-1)-3/x^2', from: 0.65, to: 3 }] },
        { label: 'T = Tc', color: 'violet', pieces: [{ expr: '8/(3*x-1)-3/x^2', from: 0.6, to: 3 }] },
        { label: 'T = 0,9 Tc', color: 'blue', pieces: [{ expr: '7.2/(3*x-1)-3/x^2', from: 0.6, to: 3 }] },
      ],
      horizontalLines: [{ y: 0.647, label: 'palier', color: 'green' }],
      points: [{ x: 1, y: 1, label: 'C (critique)', color: 'violet' }],
    },
  ),
  andrews: chaines(
    'Compression isotherme d’un gaz réel (T < Tc)',
    'Lecture de droite à gauche dans le diagramme de Clapeyron, quand on enfonce le piston.',
    ['Étape', 'Ce qui se passe', 'Pression'],
    [
      ['A → B', 'gaz seul (vapeur sèche)', 'augmente'],
      ['B : point de rosée', 'première goutte\nde liquide', 'P sat'],
      ['B → C', 'liquéfaction progressive', 'constante (palier)'],
      ['C → D', 'liquide seul,\npeu compressible', 'augmente très vite'],
    ],
    ['blue', 'violet', 'green'],
  ),
  critiques: relation(
    'Quelques points critiques',
    'Au-dessus de Tc, on ne peut plus liquéfier le gaz par simple compression.',
    ['Corps', 'Tc', 'Pc'],
    [
      ['Hélium He', '5,2 K', '2,3 atm'],
      ['Dihydrogène H₂', '33 K', '12,8 atm'],
      ['Dioxygène O₂', '154 K', '49,7 atm'],
      ['Dioxyde de carbone CO₂', '304 K (31 °C)', '72,8 atm'],
      ['Eau H₂O', '647 K (374 °C)', '218 atm'],
    ],
  ),
};

export const THERMO_CH1: CurriculumChapter = {
  id: C1,
  subjectId: 'lmd_thermodynamique',
  gradeLevel: 'lmd_srit_l2',
  order: 1,
  title: 'Chapitre 1 — Concepts de base de la thermodynamique',
  summary:
    'Définir un système thermodynamique et ses variables d’état, utiliser la relation fondamentale de la statique des fluides, décrire les transformations et calculer le travail des forces de pression, puis calculer les quantités de chaleur échangées et faire un bilan calorimétrique.',
  contentVersion: 2,
  source: `${SOURCE}, chapitre 1`,
  points: [
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C1}_p1`,
      order: 1,
      title: 'Système et variables d’état',
      summary: 'Classer un système (isolé, fermé, ouvert), distinguer grandeurs intensives et extensives, convertir températures et pressions, et définir l’équilibre.',
      conceptExplanation: r`La thermodynamique étudie les échanges d’énergie (travail $W$ et chaleur $Q$) entre un **système** et le **milieu extérieur**. Le système est la partie de l’Univers que l’on étudie ; il est limité par une **frontière** (paroi), réelle ou fictive. Le choisir est la première étape de tout exercice.

On classe les systèmes selon leurs échanges :
• **isolé** : aucun échange de matière ni d’énergie (parois fixes et adiabatiques) ;
• **fermé** : pas d’échange de matière, mais échanges d’énergie possibles (gaz dans un cylindre fermé par un piston) ;
• **ouvert** : échanges de matière et d’énergie (compresseur, radiateur de voiture).

L’état d’un système à l’équilibre est décrit par des **variables d’état** macroscopiques : $P$, $V$, $T$, $n$, $m$… Une variable est **extensive** si elle s’additionne quand on réunit deux parties (masse, volume, quantité de matière) ; elle est **intensive** si elle est définie en chaque point et ne dépend pas de la taille du système (pression, température, masse volumique).

La **température** absolue s’exprime en kelvins : $T(\text{K}) = \theta(°\text{C}) + 273{,}15$. La **pression** est une force par unité de surface, $P = \frac{dF}{dS}$, en pascals ($1\ \text{Pa} = 1\ \text{N/m}^2$) ; $1\ \text{bar} = 10^5\ \text{Pa}$ et $1\ \text{atm} = 1{,}013\ \text{bar} = 760\ \text{mmHg}$.

Les variables d’état sont reliées par une **équation d’état** ($PV = nRT$ pour un gaz parfait). Un système est **en équilibre** si ses variables ne varient plus dans le temps : équilibre **mécanique** (même pression partout), **thermique** (même température partout) et **chimique** (même composition partout).`,
      keyRule: r`Isolé : aucun échange ; fermé : énergie seulement ; ouvert : matière et énergie. Extensive = additive ($m$, $V$, $n$) ; intensive = locale ($P$, $T$, $\rho$). $T(\text{K}) = \theta(°\text{C}) + 273{,}15$ ; $1\ \text{bar} = 10^5\ \text{Pa}$.`,
      workedExample: {
        title: 'Décrire l’état d’un gaz',
        statement: r`Un cylindre fermé par un piston contient de l’air à $25\ °\text{C}$ sous $1{,}5\ \text{bar}$. Classer le système et donner $T$ et $P$ en unités SI.`,
        methodSteps: [
          r`Pas d’échange de matière, mais le piston peut bouger (travail) et les parois laissent passer la chaleur : système **fermé**.`,
          r`$T = 25 + 273{,}15 = 298{,}15\ \text{K}$.`,
          r`$P = 1{,}5 \times 10^5\ \text{Pa} = 150\ 000\ \text{Pa}$.`,
        ],
        conclusion: r`Système fermé, à l’état $(P = 1{,}5 \times 10^5\ \text{Pa},\ T \approx 298\ \text{K})$.`,
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Types de systèmes',
          stepTitle: 'Isolé, fermé ou ouvert',
          paragraphText:
            r`• **Isolé** : aucun échange de matière ni d’énergie.` + '\n' +
            r`• **Fermé** : pas de matière échangée, mais du travail et de la chaleur.` + '\n' +
            r`• **Ouvert** : matière et énergie échangées.` + '\n' +
            r`La frontière du système peut être réelle (paroi) ou fictive.`,
          visualSchema: FIG.systemes,
          exercise: trou(
            `${C1}_p1_q1`,
            'Un système qui échange de l’énergie avec l’extérieur mais pas de matière est un système ___.',
            ['fermé', 'isolé', 'ouvert', 'adiabatique'],
            0,
            'C’est la définition d’un système fermé : sa masse est constante, mais W et Q peuvent traverser la frontière.',
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'exemple',
          stepBadge: 'Exemple',
          stepTheme: 'Classer un système',
          stepTitle: 'Reconnaître les échanges',
          paragraphText:
            r`On se demande : la matière traverse-t-elle la frontière ? Et l’énergie ?` + '\n' +
            r`• Gaz dans un cylindre avec piston : **fermé**.` + '\n' +
            r`• Air qui traverse un ventilateur de serveur : **ouvert**.` + '\n' +
            r`• Thermos idéal, rigide et calorifugé : **isolé**.`,
          exercise: qcm(
            `${C1}_p1_q2`,
            'Le fluide frigorigène qui circule dans tout le circuit fermé d’un climatiseur (on prend tout le circuit comme système) forme un système :',
            ['fermé', 'ouvert', 'isolé', 'adiabatique'],
            0,
            'La même masse de fluide reste dans le circuit (pas d’échange de matière), mais le circuit reçoit du travail du compresseur et échange de la chaleur : système fermé.',
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Intensive ou extensive',
          stepTitle: 'S’additionne ou non',
          paragraphText:
            r`• **Extensive** : proportionnelle à la quantité de matière, additive ($m$, $V$, $n$, $U$).` + '\n' +
            r`• **Intensive** : définie en chaque point, non additive ($P$, $T$, $\rho$).` + '\n' +
            r`Le quotient de deux grandeurs extensives est intensif : $\rho = \frac{m}{V}$.`,
          visualSchema: FIG.grandeurs,
          exercise: vraiFaux(
            `${C1}_p1_q3`,
            'Vrai ou faux : si l’on réunit deux bouteilles d’eau à 30 °C, l’eau obtenue est à 60 °C, car la température est une grandeur extensive.',
            false,
            'Faux : la température est intensive. Deux masses d’eau à 30 °C réunies restent à 30 °C ; ce sont la masse et le volume qui s’additionnent.',
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Température',
          stepTitle: 'Toujours en kelvins dans les formules',
          paragraphText:
            r`$T(\text{K}) = \theta(°\text{C}) + 273{,}15$.` + '\n' +
            r`• Le zéro absolu, $0\ \text{K} = -273{,}15\ °\text{C}$, est la plus basse température possible.` + '\n' +
            r`• Un écart de 1 °C vaut un écart de 1 K.` + '\n' +
            r`• Exemple : $25\ °\text{C} = 298{,}15\ \text{K}$.`,
          formula: { name: 'Conversion', formula: r`T(\text{K}) = \theta(°\text{C}) + 273{,}15` },
          exercise: qcm(
            `${C1}_p1_q4`,
            r`Un processeur fonctionne à $\theta = 77\ °\text{C}$. Quelle est sa température absolue ?`,
            [r`$350{,}15\ \text{K}$`, r`$196{,}15\ \text{K}$`, r`$77\ \text{K}$`, r`$273{,}15\ \text{K}$`],
            0,
            r`$T = 77 + 273{,}15 = 350{,}15\ \text{K}$. On ajoute 273,15, on ne le retranche pas.`,
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Pression',
          stepTitle: 'Une force par unité de surface',
          paragraphText:
            r`$P = \frac{F}{S}$ en pascals : $1\ \text{Pa} = 1\ \text{N/m}^2$.` + '\n' +
            r`• $1\ \text{bar} = 10^5\ \text{Pa}$ ;` + '\n' +
            r`• $1\ \text{atm} = 1{,}013 \times 10^5\ \text{Pa} = 760\ \text{mmHg}$ (ou Torr).`,
          exercise: qcm(
            `${C1}_p1_q5`,
            r`Une force de $500\ \text{N}$ s’exerce uniformément sur une surface de $25\ \text{cm}^2$. Quelle est la pression ?`,
            [r`$2 \times 10^5\ \text{Pa}$`, r`$20\ \text{Pa}$`, r`$2 \times 10^3\ \text{Pa}$`, r`$1{,}25 \times 10^4\ \text{Pa}$`],
            0,
            r`$S = 25 \times 10^{-4}\ \text{m}^2$, donc $P = \frac{500}{25 \times 10^{-4}} = 2 \times 10^5\ \text{Pa} = 2\ \text{bar}$. Il faut convertir les cm² en m².`,
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Équilibre',
          stepTitle: 'Équation d’état et équilibre',
          paragraphText:
            r`• Les variables d’état sont liées par une **équation d’état** : $PV = nRT$ pour un gaz parfait.` + '\n' +
            r`• **Équilibre** : les variables ne varient plus dans le temps.` + '\n' +
            r`• Il est **mécanique** ($P$ uniforme), **thermique** ($T$ uniforme) et **chimique** (composition uniforme).`,
          exercise: qcm(
            `${C1}_p1_q6`,
            'On vient de poser un radiateur chaud contre une paroi d’un local fermé : l’air est plus chaud près du radiateur qu’ailleurs. L’air du local est-il en équilibre ?',
            ['Non, il n’est pas en équilibre thermique', 'Oui, car le local est fermé', 'Oui, car la pression est uniforme', 'Non, car il n’est pas en équilibre chimique'],
            0,
            'La température n’est pas uniforme : il n’y a pas d’équilibre thermique, donc pas d’équilibre thermodynamique.',
          ),
        },
        relierStep(
          7,
          'les variables d’état',
          'Associe chaque notion à sa définition.',
          relier(
            `${C1}_p1_q7`,
            'Relie chaque notion à ce qui la caractérise.',
            [
              ['Système isolé', 'aucun échange avec l’extérieur'],
              ['Système ouvert', 'échange de matière'],
              ['Grandeur extensive', 'additive (m, V, n)'],
              ['Grandeur intensive', 'définie en chaque point (P, T)'],
            ],
            'Classer le système et ses grandeurs est la première étape d’un exercice.',
          ),
        ),
      ],
    }),
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C1}_p2`,
      order: 2,
      title: 'Statique des fluides',
      summary: 'Établir et utiliser la relation fondamentale de la statique des fluides, calculer la pression en profondeur, la pression effective et la hauteur d’un baromètre.',
      conceptExplanation: r`Dans un fluide au repos, soumis à la pesanteur $g$, on fait le bilan des forces sur une tranche horizontale de section $S$ et d’épaisseur $dz$ (axe $Oz$ vers le haut) : le poids $\rho g S\,dz$ vers le bas, la force de pression $P(z)S$ vers le haut sur la face inférieure, et $P(z + dz)S$ vers le bas sur la face supérieure. L’équilibre donne la **relation fondamentale de la statique des fluides** :
$\frac{dP}{dz} = -\rho g$.
La pression **diminue quand on monte** et augmente quand on descend.

Pour un fluide **incompressible** ($\rho$ constant, cas des liquides), on intègre : $P + \rho g z = \text{constante}$, d’où, entre deux points $A$ et $B$ :
$P_B - P_A = \rho g (z_A - z_B)$.
À une profondeur $h$ sous la surface libre (où règne $P_{atm}$) : $P = P_{atm} + \rho g h$. Dans l’eau ($\rho = 1000\ \text{kg/m}^3$), la pression augmente d’environ **1 bar tous les 10 m**. Elle ne dépend que de la profondeur, pas de la forme du récipient.

La **pression effective** (ou relative) est $P_e = P - P_{atm}$ : c’est ce qu’indique un manomètre de pneu.

**Baromètre de Torricelli** : un tube rempli de mercure, retourné sur une cuve, laisse le vide en haut. L’équilibre donne $P_{atm} = \rho_{Hg}\, g\, h$ ; pour $h = 760\ \text{mm}$ : $13\ 600 \times 9{,}81 \times 0{,}760 \approx 1{,}013 \times 10^5\ \text{Pa}$.`,
      keyRule: r`$\frac{dP}{dz} = -\rho g$ ($z$ vers le haut). Liquide : $P_B - P_A = \rho g(z_A - z_B)$, soit $P = P_{atm} + \rho g h$ à la profondeur $h$. Pression effective : $P - P_{atm}$.`,
      workedExample: {
        title: 'La pression sur un plongeur',
        statement: r`Calculer la pression subie par un plongeur à $20\ \text{m}$ sous la surface de la mer ($\rho = 1030\ \text{kg/m}^3$, $g = 9{,}81\ \text{m/s}^2$, $P_{atm} = 1{,}013 \times 10^5\ \text{Pa}$).`,
        methodSteps: [
          r`$\rho g h = 1030 \times 9{,}81 \times 20 \approx 2{,}02 \times 10^5\ \text{Pa}$.`,
          r`$P = P_{atm} + \rho g h = 1{,}013 \times 10^5 + 2{,}02 \times 10^5 \approx 3{,}03 \times 10^5\ \text{Pa}$.`,
          r`Pression effective : $P_e = 2{,}02 \times 10^5\ \text{Pa}$, soit environ 2 bar.`,
        ],
        conclusion: r`À 20 m, la pression vaut environ 3 bar : trois fois la pression atmosphérique.`,
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Relation fondamentale',
          stepTitle: 'La pression diminue quand on monte',
          paragraphText:
            r`Avec l’axe $Oz$ orienté vers le haut : $\frac{dP}{dz} = -\rho g$.` + '\n' +
            r`• Le signe moins : quand $z$ augmente, $P$ diminue.` + '\n' +
            r`• Sous forme vectorielle : $\overrightarrow{\text{grad}}\,P = \rho\,\vec{g}$.`,
          formula: { name: 'Statique des fluides', formula: r`\frac{dP}{dz} = -\rho\, g` },
          exercise: trou(
            `${C1}_p2_q1`,
            'Dans un fluide au repos, quand on monte (z augmente), la pression ___.',
            ['diminue', 'augmente', 'reste constante', 's’annule'],
            0,
            'dP/dz = − ρg < 0 : la pression diminue avec l’altitude, et augmente avec la profondeur.',
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Profondeur',
          stepTitle: 'Calculer la pression sous la surface',
          paragraphText:
            r`Pour un liquide de masse volumique $\rho$, à la profondeur $h$ : $P = P_{atm} + \rho g h$.` + '\n' +
            r`• Dans l’eau douce : $\rho g h \approx 10^4\ \text{Pa}$ par mètre.` + '\n' +
            r`• Soit environ 1 bar de plus tous les 10 m.`,
          visualSchema: FIG.profondeur,
          exercise: qcm(
            `${C1}_p2_q2`,
            r`Quelle est la pression au fond d’une cuve d’eau de $5\ \text{m}$ de profondeur ? ($\rho = 1000\ \text{kg/m}^3$, $g = 9{,}81\ \text{m/s}^2$, $P_{atm} = 1{,}013 \times 10^5\ \text{Pa}$)`,
            [r`$1{,}50 \times 10^5\ \text{Pa}$`, r`$4{,}9 \times 10^4\ \text{Pa}$`, r`$6{,}0 \times 10^5\ \text{Pa}$`, r`$1{,}013 \times 10^5\ \text{Pa}$`],
            0,
            r`$\rho g h = 1000 \times 9{,}81 \times 5 = 49\ 050\ \text{Pa}$ ; $P = 101\ 300 + 49\ 050 \approx 1{,}50 \times 10^5\ \text{Pa}$. Oublier $P_{atm}$ donne la pression effective.`,
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Forme du récipient',
          stepTitle: 'Seule la profondeur compte',
          paragraphText:
            r`• La pression en un point d’un liquide ne dépend que de la **profondeur** sous la surface libre.` + '\n' +
            r`• Deux récipients de formes différentes remplis à la même hauteur ont la même pression au fond.` + '\n' +
            r`• Tous les points d’un même plan horizontal d’un liquide au repos sont à la même pression.`,
          exercise: vraiFaux(
            `${C1}_p2_q3`,
            'Vrai ou faux : au fond d’un vase large rempli d’eau sur 30 cm, la pression est plus grande qu’au fond d’un tube étroit rempli d’eau sur 30 cm, car il y a plus d’eau au-dessus.',
            false,
            'Faux : P = Patm + ρgh ne dépend que de la hauteur de liquide. Le vase contient plus d’eau, mais la force supplémentaire est reprise par ses parois.',
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Pression effective',
          stepTitle: 'Pression absolue et pression relative',
          paragraphText:
            r`• **Pression absolue** $P$ : mesurée par rapport au vide.` + '\n' +
            r`• **Pression effective** (relative) : $P_e = P - P_{atm}$.` + '\n' +
            r`• Un manomètre de pneu affiche la pression effective : « 2 bar » au manomètre correspond à environ 3 bar absolus.`,
          exercise: qcm(
            `${C1}_p2_q4`,
            r`Le manomètre d’une bouteille d’air comprimé indique $6{,}5\ \text{bar}$ (pression effective). Quelle est la pression absolue, avec $P_{atm} = 1\ \text{bar}$ ?`,
            [r`$7{,}5\ \text{bar}$`, r`$6{,}5\ \text{bar}$`, r`$5{,}5\ \text{bar}$`, r`$6{,}5\ \text{Pa}$`],
            0,
            r`$P = P_e + P_{atm} = 6{,}5 + 1 = 7{,}5\ \text{bar}$.`,
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'exemple',
          stepBadge: 'Exemple',
          stepTheme: 'Baromètre',
          stepTitle: 'Le baromètre de Torricelli',
          paragraphText:
            r`Un tube de mercure retourné sur une cuve laisse le vide en haut ($P = 0$).` + '\n' +
            r`• Équilibre : $P_{atm} = \rho_{Hg}\, g\, h$.` + '\n' +
            r`• $13\ 600 \times 9{,}81 \times 0{,}760 \approx 1{,}013 \times 10^5\ \text{Pa}$ : d’où $1\ \text{atm} = 760\ \text{mmHg}$.`,
          exercise: qcm(
            `${C1}_p2_q5`,
            r`Quelle serait la hauteur d’un baromètre à **eau** pour $P_{atm} = 1{,}013 \times 10^5\ \text{Pa}$ ? ($\rho = 1000\ \text{kg/m}^3$, $g = 9{,}81\ \text{m/s}^2$)`,
            [r`environ $10{,}3\ \text{m}$`, r`$76\ \text{cm}$`, r`environ $1\ \text{m}$`, r`environ $103\ \text{m}$`],
            0,
            r`$h = \frac{P_{atm}}{\rho g} = \frac{101\ 300}{1000 \times 9{,}81} \approx 10{,}3\ \text{m}$. L’eau est 13,6 fois moins dense que le mercure : la colonne est 13,6 fois plus haute.`,
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Deux points',
          stepTitle: 'Comparer la pression en deux points',
          paragraphText:
            r`Entre deux points $A$ et $B$ d’un même liquide : $P_B - P_A = \rho g (z_A - z_B)$.` + '\n' +
            r`• Le point le plus bas a la pression la plus forte.` + '\n' +
            r`• Application : un château d’eau fournit de la pression aux robinets situés plus bas.`,
          exercise: qcm(
            `${C1}_p2_q6`,
            r`La surface de l’eau d’un château d’eau est $25\ \text{m}$ au-dessus d’un robinet fermé. De combien la pression au robinet dépasse-t-elle la pression atmosphérique ? ($\rho = 1000\ \text{kg/m}^3$, $g = 9{,}81\ \text{m/s}^2$)`,
            [r`environ $2{,}45 \times 10^5\ \text{Pa}$`, r`environ $2{,}45 \times 10^4\ \text{Pa}$`, r`environ $3{,}46 \times 10^5\ \text{Pa}$`, r`$25\ \text{Pa}$`],
            0,
            r`$\rho g (z_A - z_B) = 1000 \times 9{,}81 \times 25 = 245\ 250\ \text{Pa} \approx 2{,}45\ \text{bar}$ de plus que $P_{atm}$.`,
          ),
        },
        relierStep(
          7,
          'la statique des fluides',
          'Associe chaque situation à sa relation.',
          relier(
            `${C1}_p2_q7`,
            'Relie chaque situation à la relation qui convient.',
            [
              ['Relation fondamentale', 'dP/dz = − ρg'],
              ['Profondeur h sous la surface', 'P = Patm + ρgh'],
              ['Manomètre de pneu', 'P − Patm'],
              ['Baromètre à mercure', 'Patm = ρ g h, h = 760 mm'],
            ],
            'Toutes ces relations viennent de l’équilibre d’une tranche de fluide.',
          ),
        ),
      ],
    }),
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C1}_p3`,
      order: 3,
      title: 'Transformations et travail des forces de pression',
      summary: 'Nommer les transformations particulières, distinguer quasi-statique, réversible et irréversible, appliquer la convention de signe et calculer le travail des forces de pression.',
      conceptExplanation: r`Une **transformation** fait passer un système d’un état d’équilibre initial à un état d’équilibre final. Transformations particulières : **isotherme** ($T$ constante), **isobare** ($P$ constante), **isochore** ($V$ constant), **adiabatique** (pas d’échange de chaleur), **cyclique** (état final = état initial).

Une transformation **quasi-statique** est assez lente pour que le système passe par une suite continue d’états d’équilibre : on peut la tracer dans le **diagramme de Clapeyron** $(V, P)$. Elle est **réversible** si une modification infinitésimale suffit à en inverser le sens ; c’est un cas idéal (pas de frottements, pas de transfert de chaleur sous un écart de température fini). Être quasi-statique est nécessaire, mais pas suffisant. Les transformations réelles sont **irréversibles** (mélange de deux gaz, détente brutale).

**Convention de signe** : $W$ et $Q$ sont **positifs quand le système les reçoit**, négatifs quand il les cède.

**Travail des forces de pression** : un piston de section $S$ soumis à la pression extérieure $P_{ext}$ se déplace de $dx$ ; le volume varie de $dV = S\,dx$ et le travail reçu par le système est
$\delta W = -P_{ext}\,dV$.
Une **détente** ($dV > 0$) donne $W < 0$ : le système fournit du travail. Une **compression** donne $W > 0$.

Cas usuels : **isochore** : $W = 0$ ; **pression extérieure constante** (transformation brutale) : $W = -P_{ext}(V_2 - V_1)$ ; **réversible** : $P_{ext} = P$ à chaque instant, $W = -\int_{V_1}^{V_2} P\,dV$. Dans le diagramme de Clapeyron, $|W|$ est l’**aire** sous la courbe ; pour un cycle parcouru dans le sens horaire, $W < 0$ : c’est un **moteur**.`,
      keyRule: r`Convention : reçu > 0. $\delta W = -P_{ext}\,dV$. Isochore : $W = 0$ ; $P_{ext}$ constante : $W = -P_{ext}(V_2 - V_1)$ ; réversible : $W = -\int P\,dV$. $|W|$ = aire dans le diagramme $(V, P)$.`,
      workedExample: {
        title: 'Détente isobare d’un gaz',
        statement: r`Un gaz se détend de $V_1 = 2\ \text{L}$ à $V_2 = 5\ \text{L}$ sous la pression constante $P = 1{,}0 \times 10^5\ \text{Pa}$. Calculer le travail reçu.`,
        methodSteps: [
          r`Conversion : $V_2 - V_1 = 3\ \text{L} = 3 \times 10^{-3}\ \text{m}^3$.`,
          r`$W = -P(V_2 - V_1) = -1{,}0 \times 10^5 \times 3 \times 10^{-3} = -300\ \text{J}$.`,
          r`Le signe est négatif : le gaz fournit 300 J au milieu extérieur.`,
        ],
        conclusion: r`$W = -300\ \text{J}$ : une détente fournit du travail.`,
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Transformations particulières',
          stepTitle: 'Iso-quoi ?',
          paragraphText:
            r`• **Isotherme** : $T$ constante ; **isobare** : $P$ constante ; **isochore** : $V$ constant.` + '\n' +
            r`• **Adiabatique** : pas d’échange de chaleur ($Q = 0$).` + '\n' +
            r`• **Cyclique** : l’état final est l’état initial.`,
          exercise: trou(
            `${C1}_p3_q1`,
            'Une transformation à volume constant est dite ___.',
            ['isochore', 'isobare', 'isotherme', 'adiabatique'],
            0,
            'Iso-chore : même volume. Isobare : même pression ; isotherme : même température.',
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Réversibilité',
          stepTitle: 'Quasi-statique, réversible, irréversible',
          paragraphText:
            r`• **Quasi-statique** : suite continue d’états d’équilibre (transformation très lente).` + '\n' +
            r`• **Réversible** : quasi-statique, sans frottements ni écart fini de température ; on peut l’inverser à tout instant.` + '\n' +
            r`• **Irréversible** : toutes les transformations réelles (mélange, détente brutale, frottements).`,
          exercise: vraiFaux(
            `${C1}_p3_q2`,
            'Vrai ou faux : une transformation quasi-statique est toujours réversible.',
            false,
            'Faux : le caractère quasi-statique est nécessaire mais pas suffisant. Un piston qui se déplace très lentement avec frottements reste irréversible.',
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Convention de signe',
          stepTitle: 'Positif quand le système reçoit',
          paragraphText:
            r`• $W > 0$ ou $Q > 0$ : le système **reçoit** de l’énergie.` + '\n' +
            r`• $W < 0$ ou $Q < 0$ : le système **cède** de l’énergie.` + '\n' +
            r`• On raisonne toujours du point de vue du système.`,
          exercise: qcm(
            `${C1}_p3_q3`,
            'Un gaz chaud repousse un piston et refroidit au contact des parois froides du cylindre. Quels sont les signes de W et de Q reçus par le gaz ?',
            ['W < 0 et Q < 0', 'W > 0 et Q > 0', 'W < 0 et Q > 0', 'W > 0 et Q < 0'],
            0,
            'Le gaz fournit du travail en repoussant le piston (W < 0) et cède de la chaleur aux parois froides (Q < 0).',
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Travail',
          stepTitle: 'Le travail des forces de pression',
          paragraphText:
            r`$\delta W = -P_{ext}\,dV$.` + '\n' +
            r`• Isochore : $W = 0$.` + '\n' +
            r`• Isobare ($P_{ext} = P$ constante) : $W = -P(V_2 - V_1)$.` + '\n' +
            r`• Toujours convertir les volumes en $\text{m}^3$ ($1\ \text{L} = 10^{-3}\ \text{m}^3$).`,
          formula: { name: 'Travail des forces de pression', formula: r`\delta W = -P_{ext}\,dV \qquad W = -\int_{V_1}^{V_2} P_{ext}\,dV` },
          exercise: qcm(
            `${C1}_p3_q4`,
            r`Un gaz se détend de $1\ \text{L}$ à $4\ \text{L}$ sous la pression constante $P = 2 \times 10^5\ \text{Pa}$. Quel travail reçoit-il ?`,
            [r`$-600\ \text{J}$`, r`$+600\ \text{J}$`, r`$-6 \times 10^5\ \text{J}$`, r`$-800\ \text{J}$`],
            0,
            r`$W = -2 \times 10^5 \times 3 \times 10^{-3} = -600\ \text{J}$. Sans la conversion des litres, on trouverait une valeur 1 000 fois trop grande.`,
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Transformation brutale',
          stepTitle: 'C’est la pression extérieure qui compte',
          paragraphText:
            r`• Pour une transformation **brutale** (irréversible), la pression du gaz n’est pas définie pendant l’évolution.` + '\n' +
            r`• On utilise la pression **extérieure**, souvent constante : $W = -P_{ext}(V_2 - V_1)$.` + '\n' +
            r`• À la fin, l’équilibre mécanique impose $P_{final} = P_{ext}$.`,
          exercise: qcm(
            `${C1}_p3_q5`,
            r`On comprime brutalement un gaz de $6\ \text{L}$ à $2\ \text{L}$ en posant une masse sur le piston : la pression extérieure vaut alors $P_{ext} = 3 \times 10^5\ \text{Pa}$, constante. Quel travail reçoit le gaz ?`,
            [r`$+1\ 200\ \text{J}$`, r`$-1\ 200\ \text{J}$`, r`$+600\ \text{J}$`, r`$+1{,}2 \times 10^6\ \text{J}$`],
            0,
            r`$W = -P_{ext}(V_2 - V_1) = -3 \times 10^5 \times (2 - 6) \times 10^{-3} = +1\ 200\ \text{J}$ : une compression fait recevoir du travail.`,
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Diagramme de Clapeyron',
          stepTitle: 'Le travail se lit comme une aire',
          paragraphText:
            r`• Dans le diagramme $(V, P)$, $|W|$ est l’**aire** sous la courbe de la transformation (réversible).` + '\n' +
            r`• Le travail dépend du **chemin** suivi : ce n’est pas une fonction d’état.` + '\n' +
            r`• Pour un cycle : $|W|$ = aire du cycle ; sens horaire : $W < 0$ (moteur) ; sens trigonométrique : $W > 0$ (récepteur).`,
          visualSchema: FIG.travail,
          exercise: qcm(
            `${C1}_p3_q6`,
            'Un cycle est parcouru dans le sens des aiguilles d’une montre dans le diagramme de Clapeyron (V en abscisse, P en ordonnée). Que peut-on dire ?',
            ['W < 0 : le système fournit du travail, c’est un moteur', 'W > 0 : le système reçoit du travail', 'W = 0, car l’état final est l’état initial', 'On ne peut rien dire sans connaître Q'],
            0,
            'Dans le sens horaire, la détente se fait à pression plus élevée que la compression : le travail fourni l’emporte, W < 0. Sur un cycle, W n’est pas nul en général.',
          ),
        },
        relierStep(
          7,
          'le travail',
          'Associe chaque transformation à son travail.',
          relier(
            `${C1}_p3_q7`,
            'Relie chaque transformation au travail reçu par le gaz.',
            [
              ['Isochore', 'W = 0'],
              ['Isobare', 'W = − P (V₂ − V₁)'],
              ['Réversible quelconque', 'W = − ∫ P dV'],
              ['Cycle moteur (sens horaire)', 'W < 0'],
            ],
            'Le travail dépend du chemin : on le calcule toujours avec la pression extérieure.',
          ),
        ),
      ],
    }),
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C1}_p4`,
      order: 4,
      title: 'Chaleur et calorimétrie',
      summary: 'Calculer une quantité de chaleur avec ou sans changement d’état, utiliser la capacité thermique et le pouvoir calorifique, et faire un bilan dans un calorimètre.',
      conceptExplanation: r`La **chaleur** $Q$ est une énergie qui passe d’un corps à un autre sous l’effet d’une différence de température. Elle se mesure en joules ($1\ \text{cal} \approx 4{,}18\ \text{J}$).

**Sans changement d’état** : $Q = m\,c\,(\theta_f - \theta_i)$, où $c$ est la **chaleur massique** (en $\text{J·kg}^{-1}\text{·K}^{-1}$) : chaleur pour élever de 1 K la température de 1 kg. Pour l’eau liquide, $c = 4\ 185\ \text{J·kg}^{-1}\text{·K}^{-1}$. La **capacité thermique** d’un ensemble est $C = \sum m_i c_i$ (en J/K) : $Q = C\,\Delta\theta$.

**Changement d’état** : il se fait à **température constante** ; la chaleur reçue sert à changer d’état : $Q = m\,L$, avec $L$ la **chaleur latente** (fusion de la glace : $L_f = 334\ \text{kJ/kg}$ ; vaporisation de l’eau : $L_v = 2\ 257\ \text{kJ/kg}$). Signe $+$ pour fusion et vaporisation, $-$ pour solidification et liquéfaction. Ainsi, recevoir de la chaleur ne fait pas toujours monter la température.

**Combustion** : $Q = m\,P_c$, où $P_c$ est le **pouvoir calorifique** (chaleur dégagée par 1 kg de combustible ; gazole ≈ 45 MJ/kg).

**Calorimètre** : enceinte adiabatique. Les corps qu’on y met échangent de la chaleur entre eux seulement : $\sum Q_i = 0$. Le calorimètre participe aux échanges : on le décrit par sa capacité $C_{cal}$ ou sa **valeur en eau** $\mu$ (masse d’eau qui aurait la même capacité). Pour deux corps sans changement d’état, la température d’équilibre est
$\theta_e = \frac{m_1 c_1 \theta_1 + m_2 c_2 \theta_2}{m_1 c_1 + m_2 c_2}$.`,
      keyRule: r`$Q = m c\,\Delta\theta$ (sans changement d’état) ; $Q = \pm m L$ (changement d’état, $T$ constante) ; $Q = m P_c$ (combustion). Calorimètre : $\sum Q_i = 0$.`,
      workedExample: {
        title: 'Température d’équilibre',
        statement: r`On mélange dans un calorimètre de capacité négligeable $1\ \text{kg}$ d’eau à $60\ °\text{C}$ et $1\ \text{kg}$ d’eau à $20\ °\text{C}$. Quelle est la température finale ?`,
        methodSteps: [
          r`Bilan : $m c(\theta_e - 60) + m c(\theta_e - 20) = 0$.`,
          r`Masses et chaleurs massiques égales : $2\theta_e = 80$.`,
          r`$\theta_e = 40\ °\text{C}$ : l’eau chaude cède $Q = -4\ 185 \times 20 = -83\ 700\ \text{J}$, l’eau froide reçoit $+83\ 700\ \text{J}$.`,
        ],
        conclusion: r`$\theta_e = 40\ °\text{C}$ : avec des masses égales, c’est la moyenne des températures.`,
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Chaleur massique',
          stepTitle: 'Chauffer sans changer d’état',
          paragraphText:
            r`$Q = m\,c\,(\theta_f - \theta_i)$, avec $c$ la chaleur massique.` + '\n' +
            r`• Eau liquide : $c = 4\ 185\ \text{J·kg}^{-1}\text{·K}^{-1}$.` + '\n' +
            r`• Exemple : chauffer 1 kg d’eau de 20 °C à 30 °C demande $41\ 850\ \text{J}$.`,
          formula: { name: 'Chaleur sensible', formula: r`Q = m\,c\,(\theta_f - \theta_i)` },
          visualSchema: FIG.chaleur,
          exercise: qcm(
            `${C1}_p4_q1`,
            r`Quelle chaleur faut-il fournir pour chauffer $2\ \text{kg}$ d’eau de $20\ °\text{C}$ à $70\ °\text{C}$ ? ($c = 4\ 185\ \text{J·kg}^{-1}\text{·K}^{-1}$)`,
            [r`environ $419\ \text{kJ}$`, r`environ $209\ \text{kJ}$`, r`environ $586\ \text{kJ}$`, r`$8\ 370\ \text{J}$`],
            0,
            r`$Q = 2 \times 4\ 185 \times 50 = 418\ 500\ \text{J} \approx 419\ \text{kJ}$.`,
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Changement d’état',
          stepTitle: 'La chaleur latente',
          paragraphText:
            r`Pendant un changement d’état, la température reste **constante** : $Q = \pm m\,L$.` + '\n' +
            r`• Fusion de la glace : $L_f = 334\ \text{kJ/kg}$.` + '\n' +
            r`• Vaporisation de l’eau : $L_v = 2\ 257\ \text{kJ/kg}$.` + '\n' +
            r`• $+$ si le corps fond ou se vaporise, $-$ s’il se solidifie ou se liquéfie.`,
          exercise: qcm(
            `${C1}_p4_q2`,
            r`Quelle chaleur faut-il fournir pour faire fondre $0{,}5\ \text{kg}$ de glace à $0\ °\text{C}$ ? ($L_f = 334\ \text{kJ/kg}$)`,
            [r`$167\ \text{kJ}$`, r`$668\ \text{kJ}$`, r`$334\ \text{kJ}$`, r`$0\ \text{J}$, la température ne change pas`],
            0,
            r`$Q = m L_f = 0{,}5 \times 334 = 167\ \text{kJ}$. La température reste à 0 °C, mais il faut bien fournir de la chaleur.`,
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Palier',
          stepTitle: 'Recevoir de la chaleur sans s’échauffer',
          paragraphText:
            r`• Si un corps change de température, il échange de la chaleur.` + '\n' +
            r`• La réciproque est fausse : de l’eau qui bout à 100 °C reçoit de la chaleur sans que sa température change.` + '\n' +
            r`• Chaleur et température sont deux grandeurs différentes.`,
          exercise: vraiFaux(
            `${C1}_p4_q3`,
            'Vrai ou faux : un corps qui reçoit de la chaleur voit toujours sa température augmenter.',
            false,
            'Faux : pendant un changement d’état (fusion, ébullition), la chaleur reçue sert à changer d’état et la température reste constante.',
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Bilan calorimétrique',
          stepTitle: 'Dans un calorimètre, la somme des chaleurs est nulle',
          paragraphText:
            r`Le calorimètre est **adiabatique** : $\sum Q_i = 0$.` + '\n' +
            r`• On écrit chaque $Q_i = m_i c_i (\theta_e - \theta_i)$, avec la **même** température finale $\theta_e$.` + '\n' +
            r`• On résout l’équation en $\theta_e$.`,
          formula: { name: 'Température d’équilibre', formula: r`\theta_e = \frac{m_1 c_1 \theta_1 + m_2 c_2 \theta_2}{m_1 c_1 + m_2 c_2}` },
          exercise: qcm(
            `${C1}_p4_q4`,
            r`On mélange $200\ \text{g}$ d’eau à $80\ °\text{C}$ et $300\ \text{g}$ d’eau à $20\ °\text{C}$ dans un calorimètre de capacité négligeable. Quelle est la température d’équilibre ?`,
            [r`$44\ °\text{C}$`, r`$50\ °\text{C}$`, r`$56\ °\text{C}$`, r`$36\ °\text{C}$`],
            0,
            r`$\theta_e = \frac{0{,}2 \times 80 + 0{,}3 \times 20}{0{,}5} = \frac{16 + 6}{0{,}5} = 44\ °\text{C}$ ($c$ se simplifie). La moyenne simple (50 °C) oublie que les masses sont différentes.`,
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Capacité thermique',
          stepTitle: 'Le calorimètre participe aux échanges',
          paragraphText:
            r`• **Capacité thermique** : $C = \sum m_i c_i$ (en J/K).` + '\n' +
            r`• Le calorimètre a sa propre capacité $C_{cal}$, ou une **valeur en eau** $\mu$ : $C_{cal} = \mu\, c_{eau}$.` + '\n' +
            r`• Plus $C$ est grande, plus il faut de chaleur pour échauffer le système.`,
          exercise: qcm(
            `${C1}_p4_q5`,
            r`Un calorimètre de capacité $C_{cal} = 150\ \text{J/K}$ contient $400\ \text{g}$ d’eau ($c = 4\ 185\ \text{J·kg}^{-1}\text{·K}^{-1}$). Quelle est la capacité thermique de l’ensemble ?`,
            [r`$1\ 824\ \text{J/K}$`, r`$1\ 674\ \text{J/K}$`, r`$550\ \text{J/K}$`, r`$4\ 335\ \text{J/K}$`],
            0,
            r`$C = C_{cal} + m c = 150 + 0{,}4 \times 4\ 185 = 150 + 1\ 674 = 1\ 824\ \text{J/K}$.`,
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'exemple',
          stepBadge: 'Exemple',
          stepTheme: 'Pouvoir calorifique',
          stepTitle: 'La chaleur d’une combustion',
          paragraphText:
            r`La combustion de $m$ kg d’un combustible dégage $Q = m\,P_c$.` + '\n' +
            r`• Gazole : $P_c \approx 45\ \text{MJ/kg}$ ; bois sec : environ $18\ \text{MJ/kg}$.` + '\n' +
            r`• C’est l’énergie qui alimente un groupe électrogène de secours.`,
          exercise: qcm(
            `${C1}_p4_q6`,
            r`Un groupe électrogène brûle $0{,}8\ \text{kg}$ de gazole ($P_c = 45\ \text{MJ/kg}$). Quelle chaleur la combustion dégage-t-elle ?`,
            [r`$36\ \text{MJ}$`, r`$56\ \text{MJ}$`, r`$45\ \text{MJ}$`, r`$3{,}6\ \text{MJ}$`],
            0,
            r`$Q = m P_c = 0{,}8 \times 45 = 36\ \text{MJ}$. Seule une partie sera convertie en travail (voir le second principe).`,
          ),
        },
        relierStep(
          7,
          'les quantités de chaleur',
          'Associe chaque situation à sa formule.',
          relier(
            `${C1}_p4_q7`,
            'Relie chaque situation à sa formule.',
            [
              ['Échauffement d’un corps', 'Q = m c Δθ'],
              ['Fusion d’un solide', 'Q = m Lf'],
              ['Combustion', 'Q = m Pc'],
              ['Calorimètre adiabatique', 'Σ Q = 0'],
            ],
            'Dans un bilan, chaque corps a sa propre formule et la même température finale.',
          ),
        ),
      ],
    }),
  ],
};

export const THERMO_CH2: CurriculumChapter = {
  id: C2,
  subjectId: 'lmd_thermodynamique',
  gradeLevel: 'lmd_srit_l2',
  order: 2,
  title: 'Chapitre 2 — Gaz parfaits et gaz réels',
  summary:
    'Utiliser l’équation d’état des gaz parfaits et ses lois particulières, étudier les mélanges (pressions partielles, fractions molaires, masse molaire apparente, masse volumique, densité), puis décrire le comportement des gaz réels (liquéfaction, point critique, point triple, titre) et le modèle de Van der Waals.',
  contentVersion: 2,
  source: `${SOURCE}, chapitre 2`,
  points: [
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C2}_p1`,
      order: 1,
      title: 'L’équation d’état des gaz parfaits',
      summary: 'Utiliser PV = nRT en unités SI et les lois de Boyle-Mariotte, Gay-Lussac et Charles.',
      conceptExplanation: r`Le **gaz parfait** est un modèle : molécules ponctuelles, sans interactions entre elles. Les gaz réels s’en approchent à **faible pression**. Son équation d’état est
$PV = nRT$,
avec $P$ en **pascals**, $V$ en **mètres cubes**, $T$ en **kelvins**, $n$ en moles et $R = 8{,}314\ \text{J·mol}^{-1}\text{·K}^{-1}$. Au niveau microscopique, $PV = N k_B T$ avec $N$ le nombre de molécules et $k_B = \frac{R}{N_A} = 1{,}38 \times 10^{-23}\ \text{J/K}$ ($N_A = 6{,}02 \times 10^{23}\ \text{mol}^{-1}$).

Volume molaire : à $0\ °\text{C}$ sous $1\ \text{atm}$, une mole de gaz parfait occupe $22{,}4\ \text{L}$ (environ $24\ \text{L}$ à $20\ °\text{C}$).

Pour une quantité de gaz fixée ($n$ constant), $\frac{PV}{T}$ est constant, ce qui contient trois lois :
• **Boyle-Mariotte** ($T$ constante) : $PV = \text{cte}$, donc $P_1V_1 = P_2V_2$ ;
• **Gay-Lussac** ($V$ constant) : $\frac{P}{T} = \text{cte}$ ;
• **Charles** ($P$ constante) : $\frac{V}{T} = \text{cte}$.

Dans le diagramme de Clapeyron, les **isothermes** sont des hyperboles $P = \frac{nRT}{V}$, d’autant plus hautes que $T$ est grande ; les isobares sont des droites horizontales et les isochores des droites verticales.

Erreurs classiques : laisser $V$ en litres ou $T$ en degrés Celsius dans $PV = nRT$. Dans un **rapport** comme $\frac{P_1V_1}{T_1} = \frac{P_2V_2}{T_2}$, les volumes peuvent rester en litres (ils se simplifient), mais les températures doivent **toujours** être en kelvins.`,
      keyRule: r`$PV = nRT$ avec $P$ en Pa, $V$ en m³, $T$ en K, $R = 8{,}314\ \text{J·mol}^{-1}\text{·K}^{-1}$. À $n$ fixé : $\frac{P_1V_1}{T_1} = \frac{P_2V_2}{T_2}$ ($T$ toujours en kelvins).`,
      workedExample: {
        title: 'Retrouver le volume molaire',
        statement: r`Quel volume occupe une mole de gaz parfait à $0\ °\text{C}$ sous $1{,}013 \times 10^5\ \text{Pa}$ ?`,
        methodSteps: [
          r`$T = 273{,}15\ \text{K}$, $n = 1\ \text{mol}$.`,
          r`$V = \frac{nRT}{P} = \frac{1 \times 8{,}314 \times 273{,}15}{1{,}013 \times 10^5} \approx 2{,}24 \times 10^{-2}\ \text{m}^3$.`,
          r`Conversion : $2{,}24 \times 10^{-2}\ \text{m}^3 = 22{,}4\ \text{L}$.`,
        ],
        conclusion: r`On retrouve le volume molaire $V_m = 22{,}4\ \text{L/mol}$ dans les conditions normales.`,
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Équation d’état',
          stepTitle: 'PV = nRT, en unités SI',
          paragraphText:
            r`$PV = nRT$, avec $R = 8{,}314\ \text{J·mol}^{-1}\text{·K}^{-1}$.` + '\n' +
            r`• $P$ en pascals, $V$ en $\text{m}^3$, $T$ en kelvins, $n$ en moles.` + '\n' +
            r`• Modèle valable pour un gaz à faible pression (molécules sans interactions).`,
          formula: { name: 'Gaz parfait', formula: r`P\,V = n\,R\,T` },
          exercise: trou(
            `${C2}_p1_q1`,
            'Dans l’équation PV = nRT, le volume doit être exprimé en ___.',
            ['mètres cubes', 'litres', 'centimètres cubes', 'moles'],
            0,
            'Avec R = 8,314 J·mol⁻¹·K⁻¹, il faut des unités SI : P en Pa, V en m³, T en K.',
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Quantité de matière',
          stepTitle: 'Calculer n, P, V ou T',
          paragraphText:
            r`On isole l’inconnue après avoir tout converti en SI :` + '\n' +
            r`• $n = \frac{PV}{RT}$, $P = \frac{nRT}{V}$, $T = \frac{PV}{nR}$.` + '\n' +
            r`• Exemple : 1 mol à 0 °C sous 1 atm occupe $22{,}4\ \text{L}$.`,
          visualSchema: FIG.isothermes,
          exercise: qcm(
            `${C2}_p1_q2`,
            r`Une bouteille de $10\ \text{L}$ contient un gaz sous $2 \times 10^5\ \text{Pa}$ à $300\ \text{K}$. Quelle quantité de matière contient-elle ? ($R = 8{,}314\ \text{J·mol}^{-1}\text{·K}^{-1}$)`,
            [r`environ $0{,}80\ \text{mol}$`, r`environ $800\ \text{mol}$`, r`environ $8{,}0\ \text{mol}$`, r`environ $0{,}08\ \text{mol}$`],
            0,
            r`$n = \frac{2 \times 10^5 \times 10 \times 10^{-3}}{8{,}314 \times 300} = \frac{2\ 000}{2\ 494} \approx 0{,}80\ \text{mol}$.`,
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Unités',
          stepTitle: 'Les kelvins, toujours',
          paragraphText:
            r`• Dans $PV = nRT$ : tout en SI.` + '\n' +
            r`• Dans un rapport $\frac{P_1V_1}{T_1} = \frac{P_2V_2}{T_2}$ : $P$ et $V$ peuvent garder la même unité des deux côtés, mais $T$ doit **toujours** être en kelvins.` + '\n' +
            r`• Raison : $0\ °\text{C}$ n’est pas une absence d’agitation thermique.`,
          exercise: vraiFaux(
            `${C2}_p1_q3`,
            r`Vrai ou faux : un gaz chauffé à volume constant de $10\ °\text{C}$ à $20\ °\text{C}$ voit sa pression doubler.`,
            false,
            r`Faux : $\frac{P_2}{P_1} = \frac{T_2}{T_1} = \frac{293{,}15}{283{,}15} \approx 1{,}035$. La pression n’augmente que de 3,5 % ; il faut raisonner en kelvins.`,
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Boyle-Mariotte',
          stepTitle: 'À température constante, PV est constant',
          paragraphText:
            r`Pour $n$ et $T$ fixés : $P_1 V_1 = P_2 V_2$.` + '\n' +
            r`• Diviser le volume par 2 double la pression.` + '\n' +
            r`• Les isothermes sont des hyperboles dans le diagramme $(V, P)$.`,
          exercise: qcm(
            `${C2}_p1_q4`,
            r`On comprime lentement, à température constante, $6\ \text{L}$ d’air pris sous $1\ \text{bar}$ jusqu’à $2\ \text{L}$. Quelle est la pression finale ?`,
            [r`$3\ \text{bar}$`, r`$\frac{1}{3}\ \text{bar}$`, r`$4\ \text{bar}$`, r`$12\ \text{bar}$`],
            0,
            r`$P_2 = \frac{P_1V_1}{V_2} = \frac{1 \times 6}{2} = 3\ \text{bar}$ (le volume est divisé par 3).`,
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Gay-Lussac',
          stepTitle: 'À volume constant, P/T est constant',
          paragraphText:
            r`Pour $n$ et $V$ fixés : $\frac{P_1}{T_1} = \frac{P_2}{T_2}$.` + '\n' +
            r`• Un gaz enfermé qu’on chauffe voit sa pression augmenter.` + '\n' +
            r`• C’est pourquoi on ne jette pas un aérosol au feu.`,
          exercise: qcm(
            `${C2}_p1_q5`,
            r`Un pneu contient de l’air sous $2{,}0\ \text{bar}$ (pression absolue) à $27\ °\text{C}$. Au soleil, l’air atteint $57\ °\text{C}$, le volume restant constant. Quelle est la nouvelle pression ?`,
            [r`$2{,}2\ \text{bar}$`, r`$4{,}2\ \text{bar}$`, r`$2{,}0\ \text{bar}$`, r`$1{,}8\ \text{bar}$`],
            0,
            r`$P_2 = P_1 \frac{T_2}{T_1} = 2{,}0 \times \frac{330}{300} = 2{,}2\ \text{bar}$. Le rapport $\frac{57}{27}$ (en °C) donnerait un résultat absurde.`,
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Charles',
          stepTitle: 'À pression constante, V/T est constant',
          paragraphText:
            r`Pour $n$ et $P$ fixés : $\frac{V_1}{T_1} = \frac{V_2}{T_2}$.` + '\n' +
            r`• Un gaz chauffé à pression constante se dilate.` + '\n' +
            r`• Principe de la montgolfière : l’air chaud, dilaté, est moins dense.`,
          exercise: qcm(
            `${C2}_p1_q6`,
            r`Un ballon souple contient $3\ \text{L}$ d’air à $300\ \text{K}$. On le chauffe à $360\ \text{K}$ sous pression constante. Quel est son nouveau volume ?`,
            [r`$3{,}6\ \text{L}$`, r`$2{,}5\ \text{L}$`, r`$3{,}0\ \text{L}$`, r`$6{,}0\ \text{L}$`],
            0,
            r`$V_2 = V_1 \frac{T_2}{T_1} = 3 \times \frac{360}{300} = 3{,}6\ \text{L}$.`,
          ),
        },
        relierStep(
          7,
          'les lois des gaz parfaits',
          'Associe chaque loi à sa condition.',
          relier(
            `${C2}_p1_q7`,
            'Relie chaque loi à la grandeur maintenue constante.',
            [
              ['PV = constante (Boyle-Mariotte)', 'T constante'],
              ['P / T = constante (Gay-Lussac)', 'V constant'],
              ['V / T = constante (Charles)', 'P constante'],
              ['PV / T = constante', 'n constant'],
            ],
            'Les trois lois sont des cas particuliers de PV = nRT.',
          ),
        ),
      ],
    }),
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C2}_p2`,
      order: 2,
      title: 'Mélanges de gaz parfaits',
      summary: 'Utiliser la loi de Dalton, les fractions molaires et les pressions partielles, calculer la masse molaire apparente, la masse volumique et la densité d’un gaz.',
      conceptExplanation: r`Dans un mélange idéal de gaz parfaits, chaque constituant $i$ se comporte **comme s’il était seul** dans tout le volume $V$ à la température $T$.

**Pression partielle** : $P_i$ est la pression qu’aurait le constituant seul : $P_i V = n_i RT$. **Loi de Dalton** : la pression totale est la somme des pressions partielles, $P = \sum P_i$, et le mélange vérifie $PV = nRT$ avec $n = \sum n_i$.

**Fraction molaire** : $x_i = \frac{n_i}{n}$, avec $\sum x_i = 1$. En divisant les deux équations d’état : $P_i = x_i\,P$.

**Masse molaire apparente** : $M = \frac{m}{n} = \sum x_i M_i$. Pour l’air (environ 79 % de diazote et 21 % de dioxygène) : $M \approx 0{,}79 \times 28 + 0{,}21 \times 32 \approx 29\ \text{g/mol}$.

**Masse volumique d’un gaz parfait** : avec $n = \frac{m}{M}$, on obtient $\rho = \frac{m}{V} = \frac{PM}{RT}$. Elle augmente avec la pression et diminue avec la température.

**Densité** d’un gaz par rapport à l’air (mêmes $P$ et $T$) : $d = \frac{\rho_{gaz}}{\rho_{air}} = \frac{M}{29}$, avec $M$ en g/mol. Un gaz de densité supérieure à 1 (butane, $d = 2$) s’accumule près du sol ; un gaz plus léger (dihydrogène, $d \approx 0{,}07$) monte.`,
      keyRule: r`$P_i V = n_i RT$, $P = \sum P_i$ (Dalton), $P_i = x_i P$ avec $x_i = \frac{n_i}{n}$. $M = \sum x_i M_i$ ; $\rho = \frac{PM}{RT}$ ; $d = \frac{M}{29}$.`,
      workedExample: {
        title: 'La masse molaire de l’air',
        statement: r`L’air sec contient en moles environ 78 % de $\text{N}_2$ ($28\ \text{g/mol}$), 21 % de $\text{O}_2$ ($32\ \text{g/mol}$) et 1 % d’argon ($40\ \text{g/mol}$). Calculer sa masse molaire apparente et la pression partielle du dioxygène sous $1\ \text{bar}$.`,
        methodSteps: [
          r`$M = 0{,}78 \times 28 + 0{,}21 \times 32 + 0{,}01 \times 40 = 21{,}84 + 6{,}72 + 0{,}40 \approx 29{,}0\ \text{g/mol}$.`,
          r`$P_{O_2} = x_{O_2}\,P = 0{,}21 \times 1 = 0{,}21\ \text{bar}$.`,
          r`On vérifie que les fractions molaires ont pour somme 1.`,
        ],
        conclusion: r`$M_{air} \approx 29\ \text{g/mol}$ et $P_{O_2} = 0{,}21\ \text{bar}$.`,
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Loi de Dalton',
          stepTitle: 'Chaque gaz fait comme s’il était seul',
          paragraphText:
            r`• **Pression partielle** : $P_i V = n_i R T$ (le constituant seul dans tout le volume).` + '\n' +
            r`• **Loi de Dalton** : $P = \sum P_i$.` + '\n' +
            r`• Le mélange vérifie $PV = nRT$, avec $n = \sum n_i$.`,
          visualSchema: FIG.melange,
          exercise: trou(
            `${C2}_p2_q1`,
            'D’après la loi de Dalton, la pression totale d’un mélange de gaz parfaits est la ___ des pressions partielles.',
            ['somme', 'moyenne', 'plus grande', 'différence'],
            0,
            'P = P₁ + P₂ + … : chaque gaz apporte sa propre pression partielle.',
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Fraction molaire',
          stepTitle: 'Pᵢ = xᵢ P',
          paragraphText:
            r`• Fraction molaire : $x_i = \frac{n_i}{n}$, et $\sum x_i = 1$.` + '\n' +
            r`• Pression partielle : $P_i = x_i\,P$.` + '\n' +
            r`• Exemple : dans l’air sous 1 bar, $P_{O_2} = 0{,}21\ \text{bar}$.`,
          exercise: qcm(
            `${C2}_p2_q2`,
            r`Un mélange contient $3\ \text{mol}$ de $\text{N}_2$ et $1\ \text{mol}$ de $\text{O}_2$ sous une pression totale de $2\ \text{bar}$. Quelle est la pression partielle du dioxygène ?`,
            [r`$0{,}5\ \text{bar}$`, r`$1\ \text{bar}$`, r`$0{,}25\ \text{bar}$`, r`$1{,}5\ \text{bar}$`],
            0,
            r`$x_{O_2} = \frac{1}{4} = 0{,}25$, donc $P_{O_2} = 0{,}25 \times 2 = 0{,}5\ \text{bar}$.`,
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Masse molaire apparente',
          stepTitle: 'La masse molaire d’un mélange',
          paragraphText:
            r`$M = \frac{m_{totale}}{n_{totale}} = \sum x_i M_i$.` + '\n' +
            r`• C’est une moyenne des $M_i$ **pondérée par les fractions molaires**.` + '\n' +
            r`• Air : $M \approx 29\ \text{g/mol}$.`,
          exercise: qcm(
            `${C2}_p2_q3`,
            r`Un mélange équimolaire (autant de moles de chaque) de $\text{H}_2$ ($2\ \text{g/mol}$) et de $\text{CO}_2$ ($44\ \text{g/mol}$) a pour masse molaire apparente :`,
            [r`$23\ \text{g/mol}$`, r`$46\ \text{g/mol}$`, r`$42\ \text{g/mol}$`, r`$29\ \text{g/mol}$`],
            0,
            r`$M = 0{,}5 \times 2 + 0{,}5 \times 44 = 1 + 22 = 23\ \text{g/mol}$.`,
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Masse volumique',
          stepTitle: 'La masse volumique d’un gaz parfait',
          paragraphText:
            r`Avec $n = \frac{m}{M}$ : $\rho = \frac{m}{V} = \frac{PM}{RT}$ ($M$ en kg/mol).` + '\n' +
            r`• $\rho$ augmente avec $P$ et diminue avec $T$.` + '\n' +
            r`• Air à 0 °C sous 1 atm : environ $1{,}29\ \text{kg/m}^3$.`,
          formula: { name: 'Masse volumique', formula: r`\rho = \frac{P\,M}{R\,T}` },
          exercise: qcm(
            `${C2}_p2_q4`,
            r`Quelle est la masse volumique du dioxyde de carbone ($M = 44\ \text{g/mol}$) sous $10^5\ \text{Pa}$ à $300\ \text{K}$ ? ($R = 8{,}314\ \text{J·mol}^{-1}\text{·K}^{-1}$)`,
            [r`environ $1{,}76\ \text{kg/m}^3$`, r`environ $1\ 760\ \text{kg/m}^3$`, r`environ $0{,}57\ \text{kg/m}^3$`, r`environ $17{,}6\ \text{kg/m}^3$`],
            0,
            r`$\rho = \frac{10^5 \times 0{,}044}{8{,}314 \times 300} = \frac{4\ 400}{2\ 494} \approx 1{,}76\ \text{kg/m}^3$ ($M$ converti en kg/mol).`,
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'exemple',
          stepBadge: 'Exemple',
          stepTheme: 'Densité',
          stepTitle: 'Plus lourd ou plus léger que l’air',
          paragraphText:
            r`$d = \frac{M}{29}$ ($M$ en g/mol), à mêmes $P$ et $T$.` + '\n' +
            r`• $d > 1$ : le gaz s’accumule près du sol (fuite dangereuse dans un local en sous-sol).` + '\n' +
            r`• $d < 1$ : le gaz monte (dihydrogène, hélium).`,
          exercise: qcm(
            `${C2}_p2_q5`,
            r`Le butane $\text{C}_4\text{H}_{10}$ a une masse molaire de $58\ \text{g/mol}$. Quelle est sa densité et où s’accumule-t-il en cas de fuite ?`,
            ['d = 2, il s’accumule près du sol', 'd = 0,5, il monte vers le plafond', 'd = 58, il reste au sol', 'd = 1, il se répartit uniformément'],
            0,
            r`$d = \frac{58}{29} = 2$ : deux fois plus dense que l’air, il s’accumule au sol. D’où la ventilation basse des locaux à gaz.`,
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Indépendance',
          stepTitle: 'La densité ne dépend pas de P ni de T',
          paragraphText:
            r`• Comparés dans les mêmes conditions, deux gaz parfaits ont des masses volumiques dans le rapport de leurs masses molaires.` + '\n' +
            r`• $d = \frac{\rho_{gaz}}{\rho_{air}} = \frac{PM/RT}{PM_{air}/RT} = \frac{M}{M_{air}}$ : $P$ et $T$ se simplifient.`,
          exercise: vraiFaux(
            `${C2}_p2_q6`,
            r`Vrai ou faux : pour des gaz parfaits comparés à mêmes $P$ et $T$, la densité $d = \frac{M}{29}$ ne dépend ni de la pression ni de la température.`,
            true,
            r`Vrai : dans le rapport $\frac{\rho_{gaz}}{\rho_{air}}$, le facteur $\frac{P}{RT}$ se simplifie. Seule la masse volumique, elle, dépend de $P$ et de $T$.`,
          ),
        },
        relierStep(
          7,
          'les mélanges de gaz',
          'Associe chaque grandeur à sa formule.',
          relier(
            `${C2}_p2_q7`,
            'Relie chaque grandeur à sa formule.',
            [
              ['Pression partielle', 'Pᵢ = xᵢ P'],
              ['Masse molaire apparente', 'M = Σ xᵢ Mᵢ'],
              ['Masse volumique', 'ρ = PM / (RT)'],
              ['Densité par rapport à l’air', 'd = M / 29'],
            ],
            'Toutes ces formules viennent de PV = nRT appliquée à chaque constituant.',
          ),
        ),
      ],
    }),
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C2}_p3`,
      order: 3,
      title: 'Gaz réels et changements d’état',
      summary: 'Décrire la liquéfaction d’un gaz réel par compression isotherme, le point critique, le point triple, la pression de vapeur saturante et le titre d’un mélange liquide-vapeur.',
      conceptExplanation: r`Les gaz réels s’écartent du modèle parfait à **haute pression** et à **basse température**, et ils peuvent se liquéfier.

**Compression isotherme** ($T < T_c$) d’un gaz dans un cylindre (isothermes d’Andrews) : de $A$ à $B$, le gaz seul (vapeur sèche) se comprime à peu près comme un gaz parfait ; en $B$ (**point de rosée**), la première goutte de liquide apparaît ; de $B$ à $C$, le gaz se liquéfie à **pression constante** : c’est le **palier de liquéfaction**, à la **pression de vapeur saturante** $P_{sat}(T)$ ; en $C$ (**point d’ébullition**), tout est liquide ; au-delà, le liquide, très peu compressible, voit sa pression monter très vite.

La **courbe de saturation** relie les extrémités des paliers ; elle sépare trois zones : liquide, mélange liquide-vapeur saturante, vapeur sèche. Son sommet est le **point critique** $C(T_c, P_c)$ : au-dessus de $T_c$, il n’y a plus de palier ni de distinction entre liquide et gaz (fluide **supercritique**) ; on ne peut plus liquéfier le gaz par simple compression. Pour $T \gg T_c$, les isothermes redeviennent des hyperboles.

La pression de vapeur saturante **croît avec la température**. Un liquide bout quand $P_{sat}(T)$ atteint la pression extérieure : en altitude, l’eau bout en dessous de 100 °C.

**Point triple** : unique couple $(T_3, P_3)$ où solide, liquide et vapeur coexistent ; pour l’eau, $T_3 = 273{,}16\ \text{K}$ et $P_3 = 611\ \text{Pa}$.

**Titre** en vapeur d’un mélange liquide-vapeur : $x = \frac{m_{vapeur}}{m_{totale}}$. Avec les volumes massiques $v_l$ (liquide saturant) et $v_g$ (vapeur saturante) et le volume massique moyen $v$ du mélange : $x = \frac{v - v_l}{v_g - v_l}$ (règle des moments) ; $x = 0$ au point d’ébullition, $x = 1$ au point de rosée.`,
      keyRule: r`Palier de liquéfaction : pression constante $P_{sat}(T)$. Au-dessus de $T_c$ : pas de liquéfaction par compression. Point triple : trois phases en équilibre. Titre : $x = \frac{v - v_l}{v_g - v_l}$.`,
      workedExample: {
        title: 'Lire un palier de liquéfaction',
        statement: r`Pendant la compression isotherme d’une vapeur à $T < T_c$, on observe que la pression reste égale à $P_{sat}$ entre les volumes $V_C$ et $V_B$. Expliquer et situer les états.`,
        methodSteps: [
          r`En $B$ (point de rosée), la première goutte apparaît : $x = 1$.`,
          r`Entre $B$ et $C$, une partie du gaz se liquéfie : liquide et vapeur coexistent à la même pression $P_{sat}$ et à la même température.`,
          r`En $C$ (point d’ébullition), il ne reste que du liquide : $x = 0$.`,
        ],
        conclusion: 'Sur le palier, comprimer ne fait pas monter la pression : on transforme de la vapeur en liquide.',
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'exemple',
          stepBadge: 'Exemple',
          stepTheme: 'Liquéfaction',
          stepTitle: 'Comprimer un gaz réel à température constante',
          paragraphText:
            r`Pour $T < T_c$ :` + '\n' +
            r`• vapeur seule, puis apparition d’une goutte au **point de rosée** ;` + '\n' +
            r`• **palier** de liquéfaction à pression constante $P_{sat}(T)$ ;` + '\n' +
            r`• liquide seul au **point d’ébullition**, puis montée brutale de la pression.`,
          visualSchema: FIG.andrews,
          exercise: trou(
            `${C2}_p3_q1`,
            'Sur le palier de liquéfaction, quand on comprime le mélange liquide-vapeur, la pression reste ___.',
            ['constante', 'nulle', 'proportionnelle au volume', 'infinie'],
            0,
            'La pression reste égale à la pression de vapeur saturante : la compression liquéfie de la vapeur au lieu d’augmenter la pression.',
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Point critique',
          stepTitle: 'Au-dessus de Tc, plus de liquéfaction',
          paragraphText:
            r`• Le **point critique** $(T_c, P_c)$ est le sommet de la courbe de saturation.` + '\n' +
            r`• Au-dessus de $T_c$ : plus de palier, plus de distinction liquide / gaz (fluide supercritique).` + '\n' +
            r`• Exemple : $\text{CO}_2$, $T_c = 304\ \text{K}$ (31 °C).`,
          visualSchema: FIG.vdw,
          exercise: qcm(
            `${C2}_p3_q2`,
            r`Le dioxygène a une température critique $T_c = 154\ \text{K}$ ($-119\ °\text{C}$). Peut-on le liquéfier à $20\ °\text{C}$ en le comprimant fortement ?`,
            ['Non : au-dessus de Tc, la compression seule ne le liquéfie pas', 'Oui, à condition de dépasser 50 atm', 'Oui, à n’importe quelle pression', 'Non, car l’oxygène ne peut jamais être liquide'],
            0,
            'À 20 °C, on est bien au-dessus de Tc : il n’y a plus de palier de liquéfaction. Il faut d’abord refroidir l’oxygène sous 154 K.',
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Point triple',
          stepTitle: 'Trois phases en même temps',
          paragraphText:
            r`• Le **point triple** $(T_3, P_3)$ est le seul état où solide, liquide et vapeur coexistent.` + '\n' +
            r`• Eau : $T_3 = 273{,}16\ \text{K}$ et $P_3 = 611\ \text{Pa}$.` + '\n' +
            r`• Il sert de référence pour définir le kelvin.`,
          visualSchema: FIG.critiques,
          exercise: vraiFaux(
            `${C2}_p3_q3`,
            'Vrai ou faux : pour un corps pur, il existe un seul couple (température, pression) où les phases solide, liquide et vapeur sont en équilibre.',
            true,
            'Vrai : c’est le point triple. Ailleurs, au plus deux phases coexistent (sur les courbes de fusion, de vaporisation ou de sublimation).',
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Ébullition',
          stepTitle: 'La pression de vapeur saturante croît avec T',
          paragraphText:
            r`• Un liquide bout quand $P_{sat}(T)$ atteint la pression extérieure.` + '\n' +
            r`• Eau : $P_{sat} = 1\ \text{atm}$ à 100 °C.` + '\n' +
            r`• Dans un autocuiseur, la pression plus forte fait bouillir l’eau vers 120 °C.`,
          exercise: qcm(
            `${C2}_p3_q4`,
            'Pourquoi l’eau bout-elle vers 90 °C au sommet d’une haute montagne ?',
            ['La pression extérieure est plus faible, donc Psat est atteinte à une température plus basse', 'L’air y est plus froid', 'L’eau y contient moins de sels', 'La gravité y est plus faible'],
            0,
            'En altitude, la pression atmosphérique baisse. Comme Psat croît avec T, l’égalité Psat(T) = Pext est atteinte plus tôt, vers 90 °C.',
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Titre',
          stepTitle: 'La proportion de vapeur dans le mélange',
          paragraphText:
            r`Titre en vapeur : $x = \frac{m_v}{m}$.` + '\n' +
            r`• Avec les volumes massiques : $x = \frac{v - v_l}{v_g - v_l}$ (règle des moments).` + '\n' +
            r`• $x = 0$ : liquide saturant ; $x = 1$ : vapeur saturante.`,
          formula: { name: 'Titre en vapeur', formula: r`x = \frac{m_{vapeur}}{m_{totale}} = \frac{v - v_l}{v_g - v_l}` },
          exercise: qcm(
            `${C2}_p3_q5`,
            r`À une température donnée, $v_l = 0{,}001\ \text{m}^3/\text{kg}$ et $v_g = 0{,}201\ \text{m}^3/\text{kg}$. Un mélange liquide-vapeur a un volume massique $v = 0{,}051\ \text{m}^3/\text{kg}$. Quel est son titre ?`,
            [r`$x = 0{,}25$`, r`$x = 0{,}75$`, r`$x = 0{,}05$`, r`$x = 0{,}5$`],
            0,
            r`$x = \frac{0{,}051 - 0{,}001}{0{,}201 - 0{,}001} = \frac{0{,}050}{0{,}200} = 0{,}25$ : un quart de la masse est sous forme de vapeur.`,
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Limites du modèle',
          stepTitle: 'Quand le modèle parfait ne marche plus',
          paragraphText:
            r`• Le modèle parfait est valable à **faible pression** et loin de la liquéfaction.` + '\n' +
            r`• Près du palier ou à haute pression, $PV = nRT$ donne des résultats faux.` + '\n' +
            r`• Pour $T \gg T_c$, les isothermes redeviennent presque des hyperboles.`,
          exercise: vraiFaux(
            `${C2}_p3_q6`,
            r`Vrai ou faux : l’équation $PV = nRT$ décrit correctement une vapeur d’eau en train de se liquéfier sur le palier.`,
            false,
            r`Faux : sur le palier, la pression reste constante alors que le volume diminue, ce que $PV = nRT$ (à $T$ constante) ne peut pas décrire. Le modèle parfait ne vaut que loin de la liquéfaction.`,
          ),
        },
        relierStep(
          7,
          'les gaz réels',
          'Associe chaque notion à sa description.',
          relier(
            `${C2}_p3_q7`,
            'Relie chaque notion à sa description.',
            [
              ['Point de rosée', 'apparition de la première goutte'],
              ['Point critique', 'au-delà, plus de liquéfaction par compression'],
              ['Point triple', 'solide, liquide et vapeur ensemble'],
              ['Titre x = 0', 'liquide saturant'],
            ],
            'Ces points se lisent tous dans le diagramme de Clapeyron ou de changement d’état.',
          ),
        ),
      ],
    }),
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C2}_p4`,
      order: 4,
      title: 'L’équation de Van der Waals',
      summary: 'Interpréter les deux corrections de Van der Waals (pression interne et covolume), calculer les coordonnées du point critique et le comportement à faible pression.',
      conceptExplanation: r`Van der Waals corrige l’équation des gaz parfaits par deux termes. Pour $n$ moles :
$\left(P + \frac{n^2 a}{V^2}\right)(V - nb) = nRT$, et pour une mole $\left(P + \frac{a}{V^2}\right)(V - b) = RT$.

• Le **covolume** $b$ (en $\text{m}^3/\text{mol}$) tient compte du volume propre des molécules : le volume réellement disponible est $V - nb$.
• La **pression interne** $\frac{n^2 a}{V^2}$ traduit les **attractions** entre molécules : elles freinent les molécules qui vont heurter la paroi, ce qui diminue la pression mesurée.
Si $a$ et $b$ tendent vers 0, on retrouve $PV = nRT$.

**Point critique** : l’isotherme critique présente un point d’inflexion à tangente horizontale : $\left(\frac{\partial P}{\partial V}\right)_{T_c} = 0$ et $\left(\frac{\partial^2 P}{\partial V^2}\right)_{T_c} = 0$. On en déduit
$V_c = 3b$, $T_c = \frac{8a}{27Rb}$, $P_c = \frac{a}{27b^2}$.
Le modèle prévoit alors $\frac{P_c V_c}{R T_c} = \frac{3}{8} = 0{,}375$ pour tous les gaz ; les valeurs mesurées (environ 0,27 à 0,31) montrent que c’est un modèle approché.

En dessous de $T_c$, les isothermes de Van der Waals présentent une boucle ; dans la réalité, elle est remplacée par le palier de liquéfaction.

**Faible pression** (coordonnées d’Amagat) : en développant au premier ordre, $PV \approx RT + \left(b - \frac{a}{RT}\right)P$. Si $T < \frac{a}{Rb}$, le terme est négatif : les attractions dominent et $PV < RT$. Si $T > \frac{a}{Rb}$, le covolume domine et $PV > RT$. La température $T_B = \frac{a}{Rb}$ est la **température de Mariotte** (ou de Boyle) : le gaz y suit au mieux la loi de Boyle-Mariotte.`,
      keyRule: r`$\left(P + \frac{a}{V^2}\right)(V - b) = RT$ (une mole) : $b$ = covolume, $\frac{a}{V^2}$ = pression interne. Point critique : $V_c = 3b$, $T_c = \frac{8a}{27Rb}$, $P_c = \frac{a}{27b^2}$.`,
      workedExample: {
        title: 'Retrouver a et b à partir du point critique',
        statement: r`Exprimer $a$ et $b$ en fonction de $T_c$ et $P_c$, puis calculer $b$ pour le dioxyde de carbone ($T_c = 304\ \text{K}$, $P_c = 7{,}38 \times 10^6\ \text{Pa}$).`,
        methodSteps: [
          r`De $P_c = \frac{a}{27b^2}$ et $T_c = \frac{8a}{27Rb}$ : $\frac{T_c}{P_c} = \frac{8b}{R}$, donc $b = \frac{RT_c}{8P_c}$.`,
          r`Puis $a = 27 b^2 P_c = \frac{27R^2T_c^2}{64P_c}$.`,
          r`$b = \frac{8{,}314 \times 304}{8 \times 7{,}38 \times 10^6} \approx 4{,}3 \times 10^{-5}\ \text{m}^3/\text{mol}$.`,
        ],
        conclusion: r`$b \approx 43\ \text{cm}^3/\text{mol}$ pour le $\text{CO}_2$ : environ un cinq-centième du volume molaire sous 1 atm.`,
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Équation',
          stepTitle: 'Deux corrections au gaz parfait',
          paragraphText:
            r`Pour une mole : $\left(P + \frac{a}{V^2}\right)(V - b) = RT$.` + '\n' +
            r`• $b$ : **covolume**, volume propre des molécules.` + '\n' +
            r`• $\frac{a}{V^2}$ : **pression interne**, due aux attractions entre molécules.`,
          formula: { name: 'Van der Waals (n moles)', formula: r`\left(P + \frac{n^2 a}{V^2}\right)(V - n b) = n R T` },
          exercise: trou(
            `${C2}_p4_q1`,
            r`Dans l’équation de Van der Waals, la constante b, qui représente le volume propre des molécules, s’appelle le ___.`,
            ['covolume', 'volume molaire', 'volume critique', 'volume massique'],
            0,
            'Le covolume b est retranché au volume : c’est le volume que les molécules occupent elles-mêmes.',
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Pression interne',
          stepTitle: 'Les attractions diminuent la pression mesurée',
          paragraphText:
            r`• Une molécule qui va frapper la paroi est retenue par ses voisines.` + '\n' +
            r`• La pression mesurée $P$ est plus faible que celle d’un gaz sans attractions : on ajoute $\frac{a}{V^2}$ pour la corriger.` + '\n' +
            r`• L’effet est plus fort quand le gaz est dense ($V$ petit).`,
          exercise: qcm(
            `${C2}_p4_q2`,
            r`Que traduit le terme $\frac{a}{V^2}$ dans l’équation de Van der Waals ?`,
            ['Les attractions entre les molécules', 'Le volume propre des molécules', 'Les chocs des molécules entre elles', 'L’agitation thermique'],
            0,
            r`C’est la pression interne, due aux forces attractives. Le volume propre des molécules est représenté par $b$.`,
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'exemple',
          stepBadge: 'Exemple',
          stepTheme: 'Retour au gaz parfait',
          stepTitle: 'Quand les corrections deviennent négligeables',
          paragraphText:
            r`• Si $V \gg b$ et $\frac{a}{V^2} \ll P$ (gaz peu dense), l’équation redevient $PV = RT$.` + '\n' +
            r`• C’est pourquoi le modèle parfait marche bien à faible pression.` + '\n' +
            r`• Plus le gaz est dense, plus les deux corrections comptent.`,
          exercise: qcm(
            `${C2}_p4_q3`,
            r`Pour une mole, si l’on fait tendre $a$ et $b$ vers 0 dans $\left(P + \frac{a}{V^2}\right)(V - b) = RT$, quelle équation obtient-on ?`,
            [r`$PV = RT$`, r`$P = RT$`, r`$PV = 0$`, r`$\frac{P}{V} = RT$`],
            0,
            'Les deux corrections disparaissent : on retrouve l’équation du gaz parfait pour une mole.',
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Point critique',
          stepTitle: 'Un point d’inflexion à tangente horizontale',
          paragraphText:
            r`Au point critique : $\frac{\partial P}{\partial V} = 0$ et $\frac{\partial^2 P}{\partial V^2} = 0$ sur l’isotherme $T_c$.` + '\n' +
            r`• On obtient $V_c = 3b$, $T_c = \frac{8a}{27Rb}$, $P_c = \frac{a}{27b^2}$.` + '\n' +
            r`• Inversement : $b = \frac{RT_c}{8P_c}$.`,
          formula: { name: 'Point critique', formula: r`V_c = 3b \qquad T_c = \frac{8a}{27Rb} \qquad P_c = \frac{a}{27b^2}` },
          exercise: qcm(
            `${C2}_p4_q4`,
            r`Pour un gaz, le covolume vaut $b = 3{,}2 \times 10^{-5}\ \text{m}^3/\text{mol}$. Quel volume molaire critique prévoit le modèle de Van der Waals ?`,
            [r`$9{,}6 \times 10^{-5}\ \text{m}^3/\text{mol}$`, r`$3{,}2 \times 10^{-5}\ \text{m}^3/\text{mol}$`, r`$1{,}07 \times 10^{-5}\ \text{m}^3/\text{mol}$`, r`$2{,}56 \times 10^{-4}\ \text{m}^3/\text{mol}$`],
            0,
            r`$V_c = 3b = 3 \times 3{,}2 \times 10^{-5} = 9{,}6 \times 10^{-5}\ \text{m}^3/\text{mol}$, soit $96\ \text{cm}^3/\text{mol}$.`,
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Modèle approché',
          stepTitle: 'Un modèle, pas une loi exacte',
          paragraphText:
            r`• Le modèle prévoit $\frac{P_cV_c}{RT_c} = \frac{3}{8} = 0{,}375$ pour tous les gaz.` + '\n' +
            r`• Les mesures donnent plutôt 0,27 à 0,31.` + '\n' +
            r`• Sous $T_c$, la boucle des isothermes n’existe pas en réalité : elle est remplacée par un palier.`,
          exercise: vraiFaux(
            `${C2}_p4_q5`,
            r`Vrai ou faux : la boucle que présentent les isothermes de Van der Waals sous $T_c$ s’observe telle quelle lors d’une compression réelle.`,
            false,
            r`Faux : en réalité, la pression reste constante pendant la liquéfaction (palier à $P_{sat}$). La boucle est un défaut du modèle.`,
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Faible pression',
          stepTitle: 'Le développement d’Amagat',
          paragraphText:
            r`À faible pression : $PV \approx RT + \left(b - \frac{a}{RT}\right)P$.` + '\n' +
            r`• $T < \frac{a}{Rb}$ : attractions dominantes, $PV < RT$.` + '\n' +
            r`• $T > \frac{a}{Rb}$ : covolume dominant, $PV > RT$.` + '\n' +
            r`• $T_B = \frac{a}{Rb}$ : température de Mariotte.`,
          exercise: qcm(
            `${C2}_p4_q6`,
            r`À faible pression et à une température inférieure à $\frac{a}{Rb}$, comment se compare le produit $PV$ d’une mole de gaz de Van der Waals à $RT$ ?`,
            [r`$PV < RT$ : les attractions dominent`, r`$PV > RT$ : le covolume domine`, r`$PV = RT$ exactement`, r`$PV = 0$`],
            0,
            r`Le coefficient $b - \frac{a}{RT}$ est négatif quand $T < \frac{a}{Rb}$ : $PV$ est inférieur à $RT$.`,
          ),
        },
        relierStep(
          7,
          'le modèle de Van der Waals',
          'Associe chaque grandeur à son expression.',
          relier(
            `${C2}_p4_q7`,
            'Relie chaque grandeur à son expression.',
            [
              ['Volume critique Vc', '3b'],
              ['Température critique Tc', '8a / (27Rb)'],
              ['Pression critique Pc', 'a / (27b²)'],
              ['Température de Mariotte', 'a / (Rb)'],
            ],
            'Les constantes a et b se déduisent du point critique mesuré.',
          ),
        ),
      ],
    }),
  ],
};
