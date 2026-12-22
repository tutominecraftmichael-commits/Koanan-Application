import type { CurriculumChapter } from '../../../../lib/curriculum/types';
import { makePoint, qcm, relier, relierStep, trou, vraiFaux } from '../entd_l2/_helpers';
import { chaines, courbe, relation } from './_figures';

const r = String.raw;
const C5 = 'lmd_srit_l2_thermo_ch5';
const SOURCE = 'SRIT L2 — Thermodynamique';

const FIG = {
  modes: chaines(
    'Les trois modes de transfert de la chaleur',
    'La chaleur va toujours spontanément du plus chaud vers le plus froid.',
    ['Mode', 'Support', 'Loi'],
    [
      ['Conduction', 'matière immobile\n(surtout les solides)', 'Fourier : φ = − λ dT/dx'],
      ['Convection', 'fluide en mouvement\nau contact d’une paroi', 'Newton : Φ = h S ΔT'],
      ['Rayonnement', 'ondes électro-\nmagnétiques, même\ndans le vide', 'Stefan :\nΦ = ε σ S (Ts⁴ − Ta⁴)'],
    ],
    ['blue', 'violet', 'green'],
  ),
  conductivites: relation(
    'Conductivités thermiques usuelles (vers 20 °C)',
    'Plus λ est grande, mieux le matériau conduit la chaleur ; les isolants emprisonnent de l’air immobile.',
    ['Matériau', 'λ (W·m⁻¹·K⁻¹)'],
    [
      ['Cuivre', '390'],
      ['Aluminium', '230'],
      ['Acier', '50'],
      ['Béton plein', '1,75'],
      ['Verre', '1,1'],
      ['Bois', '0,15 à 0,23'],
      ['Liège, laine de verre', '0,04'],
      ['Air immobile', '0,026'],
    ],
  ),
  mur: courbe(
    'Température dans un mur béton + isolant (régime permanent)',
    '20 cm de béton (λ = 1,75) puis 5 cm de laine de verre (λ = 0,038), de 20 °C à 0 °C : presque toute la chute de température a lieu dans l’isolant.',
    {
      xMin: 0, xMax: 0.25, yMin: 0, yMax: 22, xStep: 0.05, yStep: 5, xLabel: 'x (m)', yLabel: 'T (°C)',
      curves: [
        { label: 'béton', color: 'slate', pieces: [{ expr: '20-8*x', from: 0, to: 0.2 }] },
        { label: 'laine de verre', color: 'orange', pieces: [{ expr: '18.4-368*(x-0.2)', from: 0.2, to: 0.25 }] },
      ],
      verticalLines: [{ x: 0.2, label: 'interface', color: 'violet' }],
      points: [{ x: 0.2, y: 18.4, label: '18,4 °C', color: 'violet' }],
    },
  ),
  ohm: chaines(
    'L’analogie électrique',
    'Une résistance thermique se traite comme une résistance électrique : en série, elles s’additionnent.',
    ['Thermique', 'Électrique', 'Loi'],
    [
      ['Écart de\ntempérature ΔT', 'Tension U', 'ΔT = R Φ ↔ U = R I'],
      ['Flux Φ (W)', 'Intensité I (A)', 'conservé en série'],
      ['R = e / (λ S)', 'R = ℓ / (σ S)', 'R totale = Σ Rᵢ'],
    ],
    ['orange', 'blue', 'green'],
  ),
  coeffH: relation(
    'Ordres de grandeur du coefficient de convection h',
    'h dépend du fluide, de sa vitesse et du régime d’écoulement (laminaire ou turbulent).',
    ['Type de convection', 'Fluide', 'h (W·m⁻²·K⁻¹)'],
    [
      ['Naturelle', 'gaz', '2 à 10'],
      ['Naturelle', 'liquide', '100 à 1 000'],
      ['Forcée', 'gaz', '10 à 500'],
      ['Forcée', 'eau', '100 à 15 000'],
      ['Forcée', 'huile', '50 à 1 500'],
    ],
  ),
  stefan: courbe(
    'Le rayonnement croît comme T⁴',
    'Flux émis par un corps noir, φ = σT⁴ : doubler la température absolue multiplie le flux par 16.',
    {
      xMin: 0, xMax: 1000, yMin: 0, yMax: 60, xStep: 200, yStep: 10, xLabel: 'T (K)', yLabel: 'φ (kW/m²)',
      curves: [{ label: 'φ = σ T⁴', color: 'orange', pieces: [{ expr: '5.67*(x/1000)^4*10', from: 0, to: 1000 }] }],
      points: [
        { x: 300, y: 0.459, label: '300 K : 0,46', color: 'blue' },
        { x: 600, y: 7.35, label: '600 K : 7,3', color: 'violet' },
      ],
    },
  ),
  emissivites: relation(
    'Facteurs d’émission ε de quelques surfaces (vers 300 K)',
    'Le corps noir (ε = 1) est l’émetteur idéal ; une surface métallique polie émet peu.',
    ['Surface', 'ε'],
    [
      ['Corps noir (modèle)', '1'],
      ['Ciment', '0,96'],
      ['Peinture à l’huile', '0,94'],
      ['Béton', '0,93'],
      ['Brique', '0,75'],
      ['Acier inoxydable', '0,25'],
    ],
  ),
};

export const THERMO_CH5: CurriculumChapter = {
  id: C5,
  subjectId: 'lmd_thermodynamique',
  gradeLevel: 'lmd_srit_l2',
  order: 5,
  title: 'Chapitre 5 — Les transferts de chaleur',
  summary:
    'Distinguer conduction, convection et rayonnement, définir flux et densité de flux, appliquer la loi de Fourier et la résistance thermique d’une paroi (murs en série, coefficient de transmission), puis la loi de Newton pour la convection et la loi de Stefan pour le rayonnement.',
  contentVersion: 2,
  source: `${SOURCE}, chapitre 5`,
  points: [
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C5}_p1`,
      order: 1,
      title: 'Modes de transfert et conduction',
      summary: 'Reconnaître les trois modes de transfert, définir flux et densité de flux, faire un bilan en régime permanent et appliquer la loi de Fourier.',
      conceptExplanation: r`La thermodynamique donne l’énergie échangée entre deux états d’équilibre ; la **thermique** (ou thermocinétique) décrit **comment** et **à quelle vitesse** la chaleur se propage, à partir du champ de température $T(x, y, z, t)$. Le régime est **permanent** (stationnaire) si $T$ ne dépend pas du temps, **variable** (transitoire) sinon.

Trois modes de transfert :
• **conduction** : transfert de proche en proche dans la matière, **sans déplacement** de celle-ci ; mode principal dans les solides ;
• **convection** : transfert entre une paroi et un **fluide en mouvement** ;
• **rayonnement** : transfert par **ondes électromagnétiques**, sans support matériel, même dans le vide.

Le **flux thermique** est la puissance qui traverse une surface : $\Phi = \frac{dQ}{dt}$, en watts. La **densité de flux** est $\varphi = \frac{\Phi}{S}$, en $\text{W/m}^2$.

**Bilan** sur un système : flux entrant + flux généré = flux stocké + flux sortant. En régime permanent, rien n’est stocké : tout ce qui entre ou est produit ressort (un processeur qui dissipe 65 W en régime établi évacue 65 W).

**Loi de Fourier** (conduction) : la densité de flux est proportionnelle au gradient de température, dans le sens des températures décroissantes :
$\varphi = -\lambda\,\frac{dT}{dx}$, soit $\Phi = -\lambda S \frac{dT}{dx}$.
La **conductivité thermique** $\lambda$ (en $\text{W·m}^{-1}\text{·K}^{-1}$) mesure l’aptitude d’un matériau à conduire la chaleur : environ 390 pour le cuivre, 50 pour l’acier, 1,75 pour le béton, 0,04 pour la laine de verre ou le liège, 0,026 pour l’air immobile. Les bons isolants emprisonnent de l’air immobile. $\lambda$ augmente en général avec l’humidité du matériau.`,
      keyRule: r`Conduction (matière immobile), convection (fluide en mouvement), rayonnement (ondes, même dans le vide). $\Phi = \frac{dQ}{dt}$ (W), $\varphi = \frac{\Phi}{S}$ (W/m²). Fourier : $\varphi = -\lambda\frac{dT}{dx}$.`,
      workedExample: {
        title: 'La conduction dans une plaque d’aluminium',
        statement: r`Une plaque d’aluminium ($\lambda = 230\ \text{W·m}^{-1}\text{·K}^{-1}$) de $5\ \text{mm}$ d’épaisseur sépare un composant à $45\ °\text{C}$ d’un radiateur à $44\ °\text{C}$. Calculer la densité de flux en régime permanent.`,
        methodSteps: [
          r`En régime permanent dans une plaque, la température varie linéairement : $\frac{dT}{dx} = \frac{44 - 45}{0{,}005} = -200\ \text{K/m}$.`,
          r`Fourier : $\varphi = -\lambda\frac{dT}{dx} = -230 \times (-200) = 46\ 000\ \text{W/m}^2$.`,
          r`Le signe positif indique un flux dans le sens de $x$, du chaud vers le froid.`,
        ],
        conclusion: r`$\varphi = 4{,}6 \times 10^4\ \text{W/m}^2$ : un écart de 1 °C suffit, l’aluminium conduit très bien.`,
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Trois modes',
          stepTitle: 'Conduction, convection, rayonnement',
          paragraphText:
            r`• **Conduction** : de proche en proche, sans déplacement de matière.` + '\n' +
            r`• **Convection** : par un fluide en mouvement au contact d’une paroi.` + '\n' +
            r`• **Rayonnement** : par ondes électromagnétiques, même dans le vide.`,
          visualSchema: FIG.modes,
          exercise: trou(
            `${C5}_p1_q1`,
            'Le mode de transfert de la chaleur qui peut se faire dans le vide, comme celle du Soleil vers la Terre, est ___.',
            ['le rayonnement', 'la conduction', 'la convection', 'l’effet Joule'],
            0,
            'Le rayonnement est transporté par des ondes électromagnétiques : il n’a pas besoin de matière.',
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'exemple',
          stepBadge: 'Exemple',
          stepTheme: 'Refroidir un processeur',
          stepTitle: 'Les trois modes dans un ordinateur',
          paragraphText:
            r`• La chaleur du processeur traverse la pâte thermique et le métal du radiateur : **conduction**.` + '\n' +
            r`• L’air soufflé par le ventilateur emporte la chaleur des ailettes : **convection forcée**.` + '\n' +
            r`• Les surfaces chaudes émettent aussi des infrarouges : **rayonnement**.`,
          exercise: qcm(
            `${C5}_p1_q2`,
            'Dans une baie de serveurs, l’air froid soufflé par la climatisation passe entre les machines et ressort chaud. Quel mode de transfert domine entre les machines et cet air ?',
            ['La convection forcée', 'La conduction', 'Le rayonnement', 'La convection naturelle'],
            0,
            'Un fluide (l’air) mis en mouvement par un ventilateur échange de la chaleur avec des parois : c’est la convection forcée.',
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Flux',
          stepTitle: 'Flux et densité de flux',
          paragraphText:
            r`• **Flux** : $\Phi = \frac{dQ}{dt}$, en watts (une puissance).` + '\n' +
            r`• **Densité de flux** : $\varphi = \frac{\Phi}{S}$, en $\text{W/m}^2$.` + '\n' +
            r`• Énergie transférée pendant $\Delta t$ à flux constant : $Q = \Phi\,\Delta t$.`,
          exercise: qcm(
            `${C5}_p1_q3`,
            r`Un flux de $150\ \text{W}$ traverse uniformément une paroi de $3\ \text{m}^2$. Quelle est la densité de flux, et quelle énergie passe en $10\ \text{min}$ ?`,
            [r`$50\ \text{W/m}^2$ et $90\ \text{kJ}$`, r`$450\ \text{W/m}^2$ et $90\ \text{kJ}$`, r`$50\ \text{W/m}^2$ et $1{,}5\ \text{kJ}$`, r`$0{,}02\ \text{W/m}^2$ et $90\ \text{kJ}$`],
            0,
            r`$\varphi = \frac{150}{3} = 50\ \text{W/m}^2$ ; $Q = \Phi\,\Delta t = 150 \times 600 = 90\ 000\ \text{J}$ (10 min = 600 s).`,
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Loi de Fourier',
          stepTitle: 'Le flux suit la pente de la température',
          paragraphText:
            r`$\varphi = -\lambda\,\frac{dT}{dx}$ :` + '\n' +
            r`• le signe moins : la chaleur va vers les températures **décroissantes** ;` + '\n' +
            r`• $\lambda$ : conductivité thermique, en $\text{W·m}^{-1}\text{·K}^{-1}$.` + '\n' +
            r`Exemple : aluminium, gradient $-200\ \text{K/m}$ : $\varphi = 46\ 000\ \text{W/m}^2$.`,
          formula: { name: 'Loi de Fourier', formula: r`\varphi = -\lambda\,\frac{dT}{dx} \qquad \Phi = -\lambda\,S\,\frac{dT}{dx}` },
          exercise: qcm(
            `${C5}_p1_q4`,
            r`Dans une plaque d’acier ($\lambda = 50\ \text{W·m}^{-1}\text{·K}^{-1}$), la température décroît de $300\ \text{K/m}$ dans le sens de $x$. Quelle est la densité de flux ?`,
            [r`$15\ 000\ \text{W/m}^2$, dans le sens de $x$`, r`$15\ 000\ \text{W/m}^2$, dans le sens opposé à $x$`, r`$6\ \text{W/m}^2$`, r`$350\ \text{W/m}^2$`],
            0,
            r`$\frac{dT}{dx} = -300\ \text{K/m}$, donc $\varphi = -50 \times (-300) = +15\ 000\ \text{W/m}^2$ : le flux va dans le sens de $x$, vers le froid.`,
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Conductivités',
          stepTitle: 'Conducteurs et isolants',
          paragraphText:
            r`• Métaux : $\lambda$ élevée (cuivre 390, aluminium 230, acier 50).` + '\n' +
            r`• Matériaux de construction : de l’ordre de 1 (béton 1,75, verre 1,1).` + '\n' +
            r`• Isolants : environ 0,04 (laine de verre, liège) ; ils emprisonnent de l’air immobile (0,026).`,
          visualSchema: FIG.conductivites,
          exercise: vraiFaux(
            `${C5}_p1_q5`,
            'Vrai ou faux : la laine de verre conduit mieux la chaleur que l’acier.',
            false,
            'Faux : λ ≈ 0,04 W·m⁻¹·K⁻¹ pour la laine de verre contre 50 pour l’acier, soit plus de mille fois moins : c’est un isolant.',
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Bilan',
          stepTitle: 'Le bilan en régime permanent',
          paragraphText:
            r`Bilan : $\Phi_{entrant} + \Phi_{généré} = \Phi_{stocké} + \Phi_{sortant}$.` + '\n' +
            r`• Régime **permanent** : $\Phi_{stocké} = 0$, les températures ne varient plus.` + '\n' +
            r`• Tout ce qui entre ou est produit doit ressortir.`,
          exercise: qcm(
            `${C5}_p1_q6`,
            r`Un routeur dissipe $25\ \text{W}$ et reçoit $5\ \text{W}$ du soleil sur son boîtier. Sa température s’est stabilisée. Quel flux évacue-t-il vers l’air ?`,
            [r`$30\ \text{W}$`, r`$20\ \text{W}$`, r`$25\ \text{W}$`, r`$0\ \text{W}$`],
            0,
            r`Régime permanent : rien n’est stocké, donc $\Phi_{sortant} = \Phi_{entrant} + \Phi_{généré} = 5 + 25 = 30\ \text{W}$.`,
          ),
        },
        relierStep(
          7,
          'les modes de transfert',
          'Associe chaque mode ou grandeur à ce qui le caractérise.',
          relier(
            `${C5}_p1_q7`,
            'Relie chaque notion à ce qui la caractérise.',
            [
              ['Conduction', 'matière immobile'],
              ['Convection', 'fluide en mouvement'],
              ['Rayonnement', 'ondes électromagnétiques'],
              ['Loi de Fourier', 'φ = − λ dT/dx'],
            ],
            'Dans un appareil réel, les trois modes agissent souvent ensemble.',
          ),
        ),
      ],
    }),
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C5}_p2`,
      order: 2,
      title: 'Résistance thermique d’une paroi',
      summary: 'Calculer le flux à travers un mur plan, sa résistance thermique, l’effet de couches en série et le coefficient de transmission U.',
      conceptExplanation: r`Considérons un mur plan homogène d’épaisseur $e$, de surface $S$ et de conductivité $\lambda$, dont les faces sont à $T_1$ et $T_2$ ($T_1 > T_2$). En régime permanent, le flux est le même à toutes les profondeurs ; la loi de Fourier impose alors une **température linéaire** dans le mur : $T(x) = T_1 - \frac{T_1 - T_2}{e}\,x$. Le flux vaut
$\Phi = \frac{\lambda S}{e}(T_1 - T_2)$.

On définit la **résistance thermique** $R = \frac{e}{\lambda S}$ (en K/W), si bien que $T_1 - T_2 = R\,\Phi$ : c’est l’analogue de la loi d’Ohm $U = RI$, l’écart de température jouant le rôle de la tension et le flux celui de l’intensité. Pour $1\ \text{m}^2$, on utilise la résistance surfacique $r = \frac{e}{\lambda}$ (en $\text{m}^2\text{·K/W}$). Plus $r$ est grande, plus la paroi est isolante.

**Couches en série** : le même flux traverse toutes les couches, les résistances **s’additionnent** : $r = \sum \frac{e_i}{\lambda_i}$, et $\varphi = \frac{T_1 - T_2}{r}$. L’écart de température se répartit en proportion des résistances : dans un mur béton + isolant, presque toute la chute a lieu dans l’isolant. On calcule la température d’une interface par $T_{int} = T_1 - r_1\varphi$.

**Coefficient de transmission thermique** : $U = \frac{1}{r}$ (en $\text{W·m}^{-2}\text{·K}^{-1}$), d’où $\Phi = U\,S\,(T_1 - T_2)$. Plus $U$ est faible, meilleure est l’isolation.`,
      keyRule: r`Mur plan : $\Phi = \frac{\lambda S}{e}\Delta T$ ; $R = \frac{e}{\lambda S}$ (K/W), $\Delta T = R\Phi$ (analogue de $U = RI$). Couches en série : $r = \sum \frac{e_i}{\lambda_i}$. $U = \frac{1}{r}$, $\Phi = US\,\Delta T$.`,
      workedExample: {
        title: 'Un mur avec isolant',
        statement: r`Un mur est fait de $20\ \text{cm}$ de béton ($\lambda = 1{,}75$) et de $5\ \text{cm}$ de laine de verre ($\lambda = 0{,}038$), avec $20\ °\text{C}$ d’un côté et $0\ °\text{C}$ de l’autre. Calculer la densité de flux et la température de l’interface.`,
        methodSteps: [
          r`$r_1 = \frac{0{,}20}{1{,}75} \approx 0{,}114$ et $r_2 = \frac{0{,}05}{0{,}038} \approx 1{,}316\ \text{m}^2\text{·K/W}$ ; $r = 1{,}43\ \text{m}^2\text{·K/W}$.`,
          r`$\varphi = \frac{20 - 0}{1{,}43} \approx 14\ \text{W/m}^2$.`,
          r`Interface : $T = 20 - r_1\varphi = 20 - 0{,}114 \times 14 \approx 18{,}4\ °\text{C}$.`,
        ],
        conclusion: r`$\varphi \approx 14\ \text{W/m}^2$ ; l’isolant de 5 cm porte 18,4 des 20 degrés d’écart.`,
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Mur plan',
          stepTitle: 'Une température linéaire dans le mur',
          paragraphText:
            r`En régime permanent, dans un mur homogène :` + '\n' +
            r`• $T(x)$ varie **linéairement** de $T_1$ à $T_2$ ;` + '\n' +
            r`• $\Phi = \frac{\lambda S}{e}(T_1 - T_2)$.` + '\n' +
            r`Le flux augmente avec $\lambda$, $S$ et l’écart de température, et diminue avec l’épaisseur.`,
          formula: { name: 'Flux à travers un mur', formula: r`\Phi = \frac{\lambda\,S}{e}\,(T_1 - T_2)` },
          exercise: qcm(
            `${C5}_p2_q1`,
            r`Un mur de béton ($\lambda = 1{,}75\ \text{W·m}^{-1}\text{·K}^{-1}$) de $20\ \text{cm}$ d’épaisseur et de $10\ \text{m}^2$ sépare l’intérieur à $25\ °\text{C}$ de l’extérieur à $5\ °\text{C}$. Quel flux le traverse ?`,
            [r`$1\ 750\ \text{W}$`, r`$17{,}5\ \text{W}$`, r`$175\ \text{W}$`, r`$70\ \text{W}$`],
            0,
            r`$\Phi = \frac{1{,}75 \times 10}{0{,}20} \times 20 = 87{,}5 \times 20 = 1\ 750\ \text{W}$ : un mur de béton nu isole mal.`,
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Résistance thermique',
          stepTitle: 'R = e / (λS)',
          paragraphText:
            r`• Résistance thermique : $R = \frac{e}{\lambda S}$, en K/W, avec $\Delta T = R\,\Phi$.` + '\n' +
            r`• Résistance surfacique : $r = \frac{e}{\lambda}$, en $\text{m}^2\text{·K/W}$.` + '\n' +
            r`• Plus $R$ est grande, plus la paroi isole.`,
          exercise: qcm(
            `${C5}_p2_q2`,
            r`Quelle est la résistance thermique d’une couche de laine de verre ($\lambda = 0{,}04\ \text{W·m}^{-1}\text{·K}^{-1}$) de $10\ \text{cm}$ d’épaisseur et de $2\ \text{m}^2$ ?`,
            [r`$1{,}25\ \text{K/W}$`, r`$2{,}5\ \text{K/W}$`, r`$0{,}8\ \text{K/W}$`, r`$0{,}008\ \text{K/W}$`],
            0,
            r`$R = \frac{e}{\lambda S} = \frac{0{,}10}{0{,}04 \times 2} = 1{,}25\ \text{K/W}$ ; la résistance surfacique vaut $r = 2{,}5\ \text{m}^2\text{·K/W}$.`,
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Analogie électrique',
          stepTitle: 'Une loi d’Ohm thermique',
          paragraphText:
            r`$T_1 - T_2 = R\,\Phi$, comme $U = R\,I$ :` + '\n' +
            r`• l’écart de température joue le rôle de la tension ;` + '\n' +
            r`• le flux joue le rôle de l’intensité ;` + '\n' +
            r`• les résistances en série s’additionnent.`,
          visualSchema: FIG.ohm,
          exercise: trou(
            `${C5}_p2_q3`,
            'Dans l’analogie entre conduction thermique et électricité, le flux thermique joue le rôle de ___.',
            ['l’intensité du courant', 'la tension', 'la résistance', 'la puissance électrique'],
            0,
            'ΔT = RΦ correspond à U = RI : l’écart de température est la « tension », le flux est l’« intensité ».',
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Couches en série',
          stepTitle: 'Additionner les résistances',
          paragraphText:
            r`Plusieurs couches traversées par le **même** flux :` + '\n' +
            r`• $r = \sum \frac{e_i}{\lambda_i}$ et $\varphi = \frac{T_1 - T_2}{r}$ ;` + '\n' +
            r`• température d’une interface : $T_{int} = T_1 - r_1\varphi$.` + '\n' +
            r`L’écart de température se concentre dans la couche la plus résistante.`,
          visualSchema: FIG.mur,
          exercise: qcm(
            `${C5}_p2_q4`,
            r`Une paroi est faite de $20\ \text{cm}$ de brique ($\lambda = 0{,}8$) et de $6\ \text{cm}$ d’isolant ($\lambda = 0{,}04$), avec $21\ °\text{C}$ dedans et $0\ °\text{C}$ dehors. Quelle est la densité de flux ?`,
            [r`$12\ \text{W/m}^2$`, r`$84\ \text{W/m}^2$`, r`$14\ \text{W/m}^2$`, r`$36{,}75\ \text{W/m}^2$`],
            0,
            r`$r = \frac{0{,}20}{0{,}8} + \frac{0{,}06}{0{,}04} = 0{,}25 + 1{,}5 = 1{,}75\ \text{m}^2\text{·K/W}$, donc $\varphi = \frac{21}{1{,}75} = 12\ \text{W/m}^2$.`,
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Coefficient U',
          stepTitle: 'Le coefficient de transmission thermique',
          paragraphText:
            r`• $U = \frac{1}{r}$, en $\text{W·m}^{-2}\text{·K}^{-1}$.` + '\n' +
            r`• $\Phi = U\,S\,(T_1 - T_2)$.` + '\n' +
            r`• Plus $U$ est **faible**, meilleure est l’isolation (c’est la valeur affichée sur les fenêtres et les murs).`,
          formula: { name: 'Coefficient de transmission', formula: r`U = \frac{1}{r} \qquad \Phi = U\,S\,(T_1 - T_2)` },
          exercise: qcm(
            `${C5}_p2_q5`,
            r`Une paroi a une résistance surfacique $r = 2{,}5\ \text{m}^2\text{·K/W}$. Quel flux traverse $20\ \text{m}^2$ de cette paroi pour un écart de $15\ °\text{C}$ ?`,
            [r`$120\ \text{W}$`, r`$750\ \text{W}$`, r`$0{,}4\ \text{W}$`, r`$7{,}5\ \text{W}$`],
            0,
            r`$U = \frac{1}{2{,}5} = 0{,}4\ \text{W·m}^{-2}\text{·K}^{-1}$, donc $\Phi = 0{,}4 \times 20 \times 15 = 120\ \text{W}$.`,
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Épaisseur trompeuse',
          stepTitle: 'Épais ne veut pas dire isolant',
          paragraphText:
            r`• C’est $r = \frac{e}{\lambda}$ qui compte, pas l’épaisseur seule.` + '\n' +
            r`• 20 cm de béton : $r \approx 0{,}11\ \text{m}^2\text{·K/W}$.` + '\n' +
            r`• 5 cm de laine de verre : $r \approx 1{,}3\ \text{m}^2\text{·K/W}$, plus de dix fois mieux.`,
          exercise: vraiFaux(
            `${C5}_p2_q6`,
            r`Vrai ou faux : une plaque de verre ($\lambda = 1{,}1$) de $11\ \text{mm}$ isole mieux qu’une lame d’air immobile ($\lambda = 0{,}026$) de $1\ \text{cm}$.`,
            false,
            r`Faux : $r_{verre} = \frac{0{,}011}{1{,}1} = 0{,}01$ alors que $r_{air} = \frac{0{,}01}{0{,}026} \approx 0{,}38\ \text{m}^2\text{·K/W}$. C’est la lame d’air qui fait l’efficacité d’un double vitrage.`,
          ),
        },
        relierStep(
          7,
          'la résistance thermique',
          'Associe chaque grandeur à son expression.',
          relier(
            `${C5}_p2_q7`,
            'Relie chaque grandeur à son expression.',
            [
              ['Résistance d’un mur', 'R = e / (λS)'],
              ['Couches en série', 'r = Σ eᵢ / λᵢ'],
              ['Coefficient de transmission', 'U = 1 / r'],
              ['Flux à travers la paroi', 'Φ = U S ΔT'],
            ],
            'Comme en électricité, des résistances en série s’additionnent.',
          ),
        ),
      ],
    }),
    // ------------------------------------------------------------------------
    makePoint({
      id: `${C5}_p3`,
      order: 3,
      title: 'Convection et rayonnement',
      summary: 'Distinguer les types de convection, appliquer la loi de Newton, puis la loi de Stefan pour le rayonnement et sa forme linéarisée.',
      conceptExplanation: r`**Convection** : transfert entre une paroi et un fluide en mouvement. Elle est **forcée** si le mouvement est imposé mécaniquement (ventilateur, pompe), **naturelle** (libre) s’il est dû aux différences de masse volumique créées par la température (l’air chaud monte le long d’un radiateur), **mixte** si les deux coexistent. On parle de convection **externe** (écoulement autour d’un objet) ou **interne** (écoulement dans un tube).

**Loi de Newton** : $\Phi = h\,S\,(T_p - T_f)$, où $T_p$ est la température de la paroi, $T_f$ celle du fluide loin de la paroi, et $h$ le **coefficient de convection** (en $\text{W·m}^{-2}\text{·K}^{-1}$). $h$ dépend du type de convection, du fluide et du régime d’écoulement (laminaire ou turbulent) : de 2 à 10 pour un gaz en convection naturelle, jusqu’à plusieurs milliers pour de l’eau en convection forcée. On peut associer une résistance de convection $R = \frac{1}{hS}$, à ajouter en série avec celles des parois.

**Rayonnement** : tout corps au-dessus de 0 K émet un rayonnement électromagnétique aux dépens de son énergie interne. Le rayonnement reçu par une surface peut être **absorbé**, **réfléchi** (ou diffusé) ou **transmis** ; un milieu qui transmet tout est transparent, un milieu qui ne transmet rien est opaque. Le **corps noir** absorbe tout et émet le maximum possible : $\varphi = \sigma T^4$, avec la constante de Stefan-Boltzmann $\sigma = 5{,}67 \times 10^{-8}\ \text{W·m}^{-2}\text{·K}^{-4}$. Une surface réelle a un **facteur d’émission** $\varepsilon \leq 1$.

**Loi de Stefan** (échange d’une surface à $T_s$ avec un milieu ambiant à $T_a$) : $\Phi = \varepsilon\,\sigma\,S\,(T_s^4 - T_a^4)$, températures **en kelvins**. Le rayonnement devient prépondérant aux hautes températures (au-delà de 400 °C environ). Pour des écarts modérés, on linéarise : $\Phi \approx h_r\,S\,(T_s - T_a)$ avec $h_r = 4\varepsilon\sigma T_m^3$ et $T_m = \frac{T_s + T_a}{2}$ ; on peut alors additionner $h_r$ et le coefficient de convection.`,
      keyRule: r`Newton : $\Phi = hS(T_p - T_f)$. Stefan : $\Phi = \varepsilon\sigma S(T_s^4 - T_a^4)$, $\sigma = 5{,}67 \times 10^{-8}\ \text{W·m}^{-2}\text{·K}^{-4}$, $T$ en kelvins. Linéarisation : $h_r = 4\varepsilon\sigma T_m^3$.`,
      workedExample: {
        title: 'Les pertes d’un radiateur',
        statement: r`Un radiateur de $2\ \text{m}^2$ à $60\ °\text{C}$ chauffe l’air d’une pièce à $20\ °\text{C}$ par convection naturelle ($h = 10\ \text{W·m}^{-2}\text{·K}^{-1}$). Calculer le flux par convection.`,
        methodSteps: [
          r`Loi de Newton : $\Phi = hS(T_p - T_f)$.`,
          r`$\Phi = 10 \times 2 \times (60 - 20) = 800\ \text{W}$.`,
          r`Un écart de températures en °C est égal à l’écart en kelvins : pas de conversion nécessaire ici.`,
        ],
        conclusion: r`$\Phi = 800\ \text{W}$ par convection ; le rayonnement ajoute une part comparable.`,
      },
      structuredSteps: [
        {
          stepNumber: 1,
          stepKind: 'definition',
          stepBadge: 'Définition',
          stepTheme: 'Types de convection',
          stepTitle: 'Forcée, naturelle ou mixte',
          paragraphText:
            r`• **Forcée** : le fluide est mis en mouvement par un ventilateur ou une pompe.` + '\n' +
            r`• **Naturelle** : le mouvement vient des écarts de masse volumique (l’air chaud monte).` + '\n' +
            r`• **Mixte** : les deux à la fois.` + '\n' +
            r`On distingue aussi convection externe (autour d’un objet) et interne (dans un tube).`,
          exercise: qcm(
            `${C5}_p3_q1`,
            'Au-dessus d’un amplificateur chaud sans ventilateur, l’air s’élève en emportant de la chaleur. De quel type de convection s’agit-il ?',
            ['Convection naturelle', 'Convection forcée', 'Convection interne', 'Ce n’est pas de la convection mais du rayonnement'],
            0,
            'Aucun ventilateur : le mouvement de l’air vient de ce que l’air chauffé devient moins dense et monte. C’est la convection naturelle.',
          ),
        },
        {
          stepNumber: 2,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Loi de Newton',
          stepTitle: 'Φ = h S (Tp − Tf)',
          paragraphText:
            r`$\Phi = h\,S\,(T_p - T_f)$ :` + '\n' +
            r`• $T_p$ : température de la paroi ; $T_f$ : température du fluide loin de la paroi ;` + '\n' +
            r`• $h$ : coefficient de convection, en $\text{W·m}^{-2}\text{·K}^{-1}$.` + '\n' +
            r`Exemple : radiateur de 2 m² à 60 °C dans l’air à 20 °C, $h = 10$ : 800 W.`,
          formula: { name: 'Loi de Newton', formula: r`\Phi = h\,S\,(T_p - T_f)` },
          exercise: qcm(
            `${C5}_p3_q2`,
            r`Une plaque de $0{,}5\ \text{m}^2$ à $60\ °\text{C}$ est refroidie par un courant d’air à $20\ °\text{C}$ avec $h = 25\ \text{W·m}^{-2}\text{·K}^{-1}$. Quel flux évacue-t-elle par convection ?`,
            [r`$500\ \text{W}$`, r`$1\ 000\ \text{W}$`, r`$750\ \text{W}$`, r`$20\ \text{W}$`],
            0,
            r`$\Phi = 25 \times 0{,}5 \times (60 - 20) = 500\ \text{W}$.`,
          ),
        },
        {
          stepNumber: 3,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Coefficient h',
          stepTitle: 'Les ordres de grandeur de h',
          paragraphText:
            r`• Gaz en convection naturelle : 2 à 10.` + '\n' +
            r`• Gaz en convection forcée : 10 à 500.` + '\n' +
            r`• Eau en convection forcée : jusqu’à 15 000.` + '\n' +
            r`C’est pourquoi le refroidissement à eau est si efficace.`,
          visualSchema: FIG.coeffH,
          exercise: vraiFaux(
            `${C5}_p3_q3`,
            'Vrai ou faux : à surface et écart de température égaux, de l’eau en convection forcée évacue beaucoup plus de chaleur que de l’air en convection naturelle.',
            true,
            'Vrai : h vaut de 100 à 15 000 W·m⁻²·K⁻¹ pour l’eau en convection forcée, contre 2 à 10 pour un gaz en convection naturelle.',
          ),
        },
        {
          stepNumber: 4,
          stepKind: 'propriete',
          stepBadge: 'Propriété',
          stepTheme: 'Loi de Stefan',
          stepTitle: 'Le rayonnement croît comme T⁴',
          paragraphText:
            r`• Corps noir : $\varphi = \sigma T^4$, $\sigma = 5{,}67 \times 10^{-8}\ \text{W·m}^{-2}\text{·K}^{-4}$.` + '\n' +
            r`• Surface réelle à $T_s$ face à un milieu à $T_a$ : $\Phi = \varepsilon\sigma S(T_s^4 - T_a^4)$.` + '\n' +
            r`• $\varepsilon \leq 1$ : facteur d’émission de la surface.`,
          formula: { name: 'Loi de Stefan', formula: r`\Phi = \varepsilon\,\sigma\,S\,(T_s^4 - T_a^4)` },
          visualSchema: FIG.stefan,
          exercise: qcm(
            `${C5}_p3_q4`,
            r`Une surface de $1\ \text{m}^2$ ($\varepsilon = 0{,}9$) à $400\ \text{K}$ rayonne vers un milieu à $300\ \text{K}$. Quel flux net perd-elle ? ($\sigma = 5{,}67 \times 10^{-8}\ \text{W·m}^{-2}\text{·K}^{-4}$)`,
            [r`environ $893\ \text{W}$`, r`environ $5{,}1\ \text{W}$`, r`environ $1\ 306\ \text{W}$`, r`environ $992\ \text{kW}$`],
            0,
            r`$T_s^4 - T_a^4 = 2{,}56 \times 10^{10} - 0{,}81 \times 10^{10} = 1{,}75 \times 10^{10}\ \text{K}^4$ ; $\Phi = 0{,}9 \times 5{,}67 \times 10^{-8} \times 1{,}75 \times 10^{10} \approx 893\ \text{W}$.`,
          ),
        },
        {
          stepNumber: 5,
          stepKind: 'methode',
          stepBadge: 'Méthode',
          stepTheme: 'Linéarisation',
          stepTitle: 'Un coefficient de rayonnement',
          paragraphText:
            r`Pour un écart modéré : $\Phi \approx h_r\,S\,(T_s - T_a)$ avec` + '\n' +
            r`• $h_r = 4\varepsilon\sigma T_m^3$ et $T_m = \frac{T_s + T_a}{2}$ (en kelvins) ;` + '\n' +
            r`• on additionne alors $h_r$ au coefficient de convection : $h_{total} = h + h_r$.`,
          visualSchema: FIG.emissivites,
          exercise: qcm(
            `${C5}_p3_q5`,
            r`Que vaut le coefficient de rayonnement linéarisé $h_r = 4\varepsilon\sigma T_m^3$ pour $\varepsilon = 0{,}9$ et $T_m = 300\ \text{K}$ ? ($\sigma = 5{,}67 \times 10^{-8}\ \text{W·m}^{-2}\text{·K}^{-4}$)`,
            [r`environ $5{,}5\ \text{W·m}^{-2}\text{·K}^{-1}$`, r`environ $1{,}5\ \text{W·m}^{-2}\text{·K}^{-1}$`, r`environ $413\ \text{W·m}^{-2}\text{·K}^{-1}$`, r`environ $0{,}055\ \text{W·m}^{-2}\text{·K}^{-1}$`],
            0,
            r`$T_m^3 = 2{,}7 \times 10^7$ ; $h_r = 4 \times 0{,}9 \times 5{,}67 \times 10^{-8} \times 2{,}7 \times 10^7 \approx 5{,}5\ \text{W·m}^{-2}\text{·K}^{-1}$, du même ordre que la convection naturelle dans l’air.`,
          ),
        },
        {
          stepNumber: 6,
          stepKind: 'piege',
          stepBadge: 'Piège',
          stepTheme: 'Kelvins',
          stepTitle: 'Dans la loi de Stefan, toujours des kelvins',
          paragraphText:
            r`• La loi de Newton n’utilise qu’un **écart** de températures : °C ou K donnent le même résultat.` + '\n' +
            r`• La loi de Stefan utilise des **puissances quatrièmes** : il faut absolument des kelvins.` + '\n' +
            r`• Le rayonnement existe même dans le vide : c’est ainsi que la Terre reçoit l’énergie du Soleil.`,
          exercise: vraiFaux(
            `${C5}_p3_q6`,
            r`Vrai ou faux : dans la loi de Stefan $\Phi = \varepsilon\sigma S(T_s^4 - T_a^4)$, on peut utiliser les températures en degrés Celsius.`,
            false,
            r`Faux : $(T_s^4 - T_a^4)$ n’est pas un simple écart ; avec des °C, le résultat serait faux (par exemple $100^4 - 20^4$ au lieu de $373^4 - 293^4$). Il faut des kelvins.`,
          ),
        },
        relierStep(
          7,
          'la convection et le rayonnement',
          'Associe chaque loi ou grandeur à son expression.',
          relier(
            `${C5}_p3_q7`,
            'Relie chaque notion à son expression ou à sa valeur.',
            [
              ['Loi de Newton', 'Φ = h S (Tp − Tf)'],
              ['Loi de Stefan', 'Φ = ε σ S (Ts⁴ − Ta⁴)'],
              ['Constante σ', '5,67 × 10⁻⁸ W·m⁻²·K⁻⁴'],
              ['Corps noir', 'ε = 1'],
            ],
            'Convection et rayonnement s’ajoutent pour refroidir une surface.',
          ),
        ),
      ],
    }),
  ],
};
