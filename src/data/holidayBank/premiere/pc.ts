import { bankQ as q, VF } from '../make';
import type { HolidayBankItem } from '../types';

const r = String.raw;
const ALCANES = 'premiere_c_chimie_l01_alcanes';
const INSAT = 'premiere_c_chimie_l02_alcenes_alcynes';
const TRAV = 'premiere_c_physique_l01_travail_puissance';
const EPE = 'premiere_c_physique_l02_energie_potentielle_electrostatique';
const ELEC = 'premiere_c_physique_l03_puissance_energie_electrique';

const items: HolidayBankItem[] = [
  // ── Alcanes ──
  q('1re_alcanes_01', ALCANES, r`Combien d'alcanes isomères ont pour formule brute $\mathrm{C_5H_{12}}$ ?`,
    [r`$2$`, r`$3$`, r`$4$`, r`$5$`], 1,
    r`Le pentane (chaîne linéaire), le 2-méthylbutane et le 2,2-diméthylpropane : trois isomères de chaîne.`),
  q('1re_alcanes_02', ALCANES, r`Quel est le nom de $\mathrm{CH_3-CH(CH_3)-CH_2-CH(CH_3)-CH_3}$ ?`,
    [r`2,4-diméthylpentane`, r`Heptane`, r`1,3-diméthylpentane`, r`2-méthylhexane`], 0,
    r`Chaîne la plus longue : $5$ carbones (pentane). Deux méthyles, sur les carbones $2$ et $4$ quel que soit le sens : 2,4-diméthylpentane.`),
  q('1re_alcanes_03', ALCANES, r`Combien de moles de dioxygène faut-il pour la combustion complète d'une mole de propane $\mathrm{C_3H_8}$ ?`,
    [r`$3$ mol`, r`$4$ mol`, r`$5$ mol`, r`$\frac{7}{2}$ mol`], 2,
    r`$\mathrm{C_3H_8 + 5\,O_2 \longrightarrow 3\,CO_2 + 4\,H_2O}$. Formule générale : $\frac{3n + 1}{2} = \frac{10}{2} = 5$ avec $n = 3$.`),
  q('1re_alcanes_04', ALCANES, r`Un alcane a pour masse molaire $72$ g/mol ($M(\mathrm{C}) = 12$, $M(\mathrm{H}) = 1$ g/mol). Quelle est sa formule brute ?`,
    [r`$\mathrm{C_4H_{10}}$`, r`$\mathrm{C_5H_{12}}$`, r`$\mathrm{C_6H_{14}}$`, r`$\mathrm{C_5H_{10}}$`], 1,
    r`$M(\mathrm{C_nH_{2n+2}}) = 12n + 2n + 2 = 14n + 2 = 72$, donc $n = 5$ : $\mathrm{C_5H_{12}}$.`),
  q('1re_alcanes_05', ALCANES, r`À la lumière, le méthane réagit avec le dichlore. Quel est le produit de la DEUXIÈME substitution ?`,
    [r`$\mathrm{CH_3Cl}$`, r`$\mathrm{CH_2Cl_2}$`, r`$\mathrm{CHCl_3}$`, r`$\mathrm{CCl_4}$`], 1,
    r`Chaque substitution remplace un hydrogène par un chlore : $\mathrm{CH_3Cl}$, puis $\mathrm{CH_2Cl_2}$ (dichlorométhane), puis $\mathrm{CHCl_3}$, puis $\mathrm{CCl_4}$.`),
  q('1re_alcanes_06', ALCANES, r`Vrai ou faux : le cyclohexane a la même formule brute que l'hexane, $\mathrm{C_6H_{14}}$.`,
    VF, 1,
    r`Faux : le cycle fait perdre deux hydrogènes. Le cyclohexane est $\mathrm{C_6H_{12}}$ (cyclane $\mathrm{C_nH_{2n}}$), l'hexane est $\mathrm{C_6H_{14}}$.`),
  q('1re_alcanes_07', ALCANES, r`Quelle masse de $\mathrm{CO_2}$ produit la combustion complète d'une mole de butane $\mathrm{C_4H_{10}}$ ? ($M(\mathrm{CO_2}) = 44$ g/mol)`,
    [r`$44$ g`, r`$88$ g`, r`$176$ g`, r`$220$ g`], 2,
    r`$\mathrm{C_4H_{10} + \frac{13}{2}\,O_2 \longrightarrow 4\,CO_2 + 5\,H_2O}$ : $4$ mol de $\mathrm{CO_2}$, soit $4 \times 44 = 176$ g.`),

  // ── Alcènes et alcynes ──
  q('1re_insat_01', INSAT, r`Quel produit obtient-on majoritairement par addition de $\mathrm{HCl}$ sur le propène $\mathrm{CH_2=CH-CH_3}$ ?`,
    [r`Le 1-chloropropane`, r`Le 2-chloropropane`, r`Le 1,2-dichloropropane`, r`Le chloroéthane`], 1,
    r`L'hydrogène se fixe sur le carbone le plus hydrogéné ($\mathrm{CH_2}$) ; le chlore va sur le carbone n° 2 : 2-chloropropane.`),
  q('1re_insat_02', INSAT, r`On hydrogène le but-2-yne avec un catalyseur au palladium désactivé. Que obtient-on ?`,
    [r`Le butane`, r`Le but-2-ène`, r`Le butan-2-ol`, r`Le but-1-yne`], 1,
    r`Le palladium arrête l'hydrogénation à l'alcène : but-2-ène. Avec du nickel ou du platine et deux $\mathrm{H_2}$, on irait jusqu'au butane.`),
  q('1re_insat_03', INSAT, r`Que donne l'hydratation de l'acétylène $\mathrm{HC\equiv CH}$ ?`,
    [r`L'éthanol`, r`L'éthanal $\mathrm{CH_3-CHO}$`, r`L'éthylène`, r`L'acide éthanoïque`], 1,
    r`$\mathrm{HC\equiv CH + H_2O \longrightarrow CH_3-CHO}$ : on obtient l'éthanal.`),
  q('1re_insat_04', INSAT, r`Quel monomère sert à fabriquer le PVC ?`,
    [r`L'éthylène $\mathrm{CH_2=CH_2}$`, r`Le chlorure de vinyle $\mathrm{CH_2=CHCl}$`, r`Le styrène`, r`Le propène`], 1,
    r`$n\,\mathrm{CH_2=CHCl \longrightarrow (CH_2-CHCl)_n}$ : le polychlorure de vinyle (PVC). L'éthylène donne le polyéthylène, le styrène le polystyrène.`),
  q('1re_insat_05', INSAT, r`Lequel de ces alcènes présente une isomérie Z-E ?`,
    [r`L'éthylène`, r`Le propène`, r`Le but-1-ène`, r`Le but-2-ène`], 3,
    r`Il faut que chaque carbone de la double liaison porte deux groupes différents. Dans le but-2-ène $\mathrm{CH_3-CH=CH-CH_3}$, chaque carbone porte $\mathrm{H}$ et $\mathrm{CH_3}$ : isomères Z et E.`),
  q('1re_insat_06', INSAT, r`Un polyéthylène a une masse molaire moyenne de $28\,000$ g/mol ($M(\mathrm{C_2H_4}) = 28$ g/mol). Quel est son degré de polymérisation ?`,
    [r`$100$`, r`$1\,000$`, r`$28$`, r`$10\,000$`], 1,
    r`$n = \frac{M(\text{polymère})}{M(\text{monomère})} = \frac{28\,000}{28} = 1\,000$.`),
  q('1re_insat_07', INSAT, r`Combien de moles d'eau forme la combustion complète d'une mole d'éthyne $\mathrm{C_2H_2}$ ?`,
    [r`$1$ mol`, r`$2$ mol`, r`$3$ mol`, r`$\frac{5}{2}$ mol`], 0,
    r`$\mathrm{C_2H_2 + \frac{5}{2}\,O_2 \longrightarrow 2\,CO_2 + H_2O}$ : alcyne $\mathrm{C_nH_{2n-2}}$, il se forme $n - 1 = 1$ mol d'eau.`),

  // ── Travail et puissance ──
  q('1re_trav_01', TRAV, r`Une force constante de $50$ N tire une caisse sur $10$ m. La force fait un angle de $60°$ avec le déplacement. Quel est son travail ?`,
    [r`$500$ J`, r`$250$ J`, r`$433$ J`, r`$-250$ J`], 1,
    r`$W = F \times AB \times \cos\alpha = 50 \times 10 \times \cos 60° = 500 \times 0{,}5 = 250$ J (travail moteur).`),
  q('1re_trav_02', TRAV, r`Un objet de $2$ kg descend d'une altitude de $5$ m à une altitude de $1$ m ($g = 10$ N/kg). Quel est le travail de son poids ?`,
    [r`$80$ J`, r`$-80$ J`, r`$100$ J`, r`$20$ J`], 0,
    r`$W = mg(z_A - z_B) = 2 \times 10 \times (5 - 1) = 80$ J. Le poids est moteur pendant une descente.`),
  q('1re_trav_03', TRAV, r`Vrai ou faux : le travail du poids entre deux points dépend du chemin suivi.`,
    VF, 1,
    r`Faux : $W = mg(z_A - z_B)$ ne dépend que des altitudes de départ et d'arrivée, jamais du chemin.`),
  q('1re_trav_04', TRAV, r`Le moteur d'une voiture exerce une force de traction de $2\,000$ N quand elle roule à $15$ m/s. Quelle est la puissance de cette force ?`,
    [r`$30$ kW`, r`$133$ W`, r`$3$ kW`, r`$300$ kW`], 0,
    r`$P = F \times v = 2\,000 \times 15 = 30\,000$ W $= 30$ kW (force et vitesse dans le même sens).`),
  q('1re_trav_05', TRAV, r`On allonge un ressort de raideur $k = 100$ N/m de $0$ à $10$ cm. Quel est le travail de la tension du ressort ?`,
    [r`$0{,}5$ J`, r`$-0{,}5$ J`, r`$-5$ J`, r`$-10$ J`], 1,
    r`$W(\vec{T}) = -\frac{1}{2}k(x_2^2 - x_1^2) = -\frac{1}{2} \times 100 \times (0{,}1^2 - 0) = -0{,}5$ J. La tension s'oppose à l'allongement.`),
  q('1re_trav_06', TRAV, r`Une caisse glisse sur un sol horizontal. Quel est le travail de la réaction normale du sol ?`,
    [r`Positif`, r`Négatif`, r`Nul`, r`Égal au travail du poids`], 2,
    r`La réaction normale est perpendiculaire au déplacement : $\cos 90° = 0$, donc son travail est nul.`),

  // ── Énergie potentielle électrostatique ──
  q('1re_epe_01', EPE, r`Une charge $q = 2\ \mu\text{C}$ se déplace de $A$ vers $B$, avec $U_{AB} = 100$ V. Quel est le travail de la force électrostatique ?`,
    [r`$2 \times 10^{-4}$ J`, r`$200$ J`, r`$2 \times 10^{-6}$ J`, r`$50$ J`], 0,
    r`$W = q \times U_{AB} = 2 \times 10^{-6} \times 100 = 2 \times 10^{-4}$ J.`),
  q('1re_epe_02', EPE, r`Un électron, parti du repos, est accéléré par une tension de $1\,000$ V. Quelle énergie cinétique gagne-t-il ? ($1$ eV $= 1{,}6 \times 10^{-19}$ J)`,
    [r`$1\,000$ eV, soit $1{,}6 \times 10^{-16}$ J`, r`$1$ eV`, r`$1{,}6 \times 10^{-19}$ J`, r`$1\,000$ J`], 0,
    r`Une charge $e$ accélérée sous $1\,000$ V gagne $1\,000$ eV $= 1\,000 \times 1{,}6 \times 10^{-19} = 1{,}6 \times 10^{-16}$ J.`),
  q('1re_epe_03', EPE, r`Vrai ou faux : le champ électrique $\vec{E}$ est orienté vers les potentiels décroissants.`,
    VF, 0,
    r`Vrai : $\vec{E}$ va des potentiels élevés vers les potentiels bas, c'est-à-dire de la plaque $+$ vers la plaque $-$.`),
  q('1re_epe_04', EPE, r`Deux plaques parallèles distantes de $5$ cm sont soumises à une tension de $500$ V. Quelle est l'intensité du champ électrique ?`,
    [r`$100$ V/m`, r`$2\,500$ V/m`, r`$10\,000$ V/m`, r`$25$ V/m`], 2,
    r`$E = \frac{U}{d} = \frac{500}{0{,}05} = 10\,000$ V/m.`),
  q('1re_epe_05', EPE, r`Un pendule électrostatique porte une charge $q = 10^{-7}$ C, a une masse de $0{,}1$ g et se trouve dans un champ horizontal $E = 10^4$ V/m ($g = 10$ N/kg). De quel angle le fil s'incline-t-il ?`,
    [r`$30°$`, r`$45°$`, r`$60°$`, r`$0°$`], 1,
    r`$qE = 10^{-7} \times 10^4 = 10^{-3}$ N et $mg = 10^{-4} \times 10 = 10^{-3}$ N. $\tan\alpha = \frac{qE}{mg} = 1$, donc $\alpha = 45°$.`),
  q('1re_epe_06', EPE, r`Une particule chargée se déplace sous la seule action de la force électrostatique, qui fournit un travail positif. Son énergie potentielle électrostatique :`,
    [r`augmente`, r`diminue`, r`reste constante`, r`devient toujours nulle`], 1,
    r`$W_{A \to B} = E_p(A) - E_p(B)$ : un travail positif correspond à une DIMINUTION de l'énergie potentielle, transformée en énergie cinétique.`),

  // ── Puissance et énergie électrique ──
  q('1re_elec_01', ELEC, r`Un résistor de $10\ \Omega$ est traversé par un courant de $2$ A pendant $1$ minute. Quelle énergie reçoit-il ?`,
    [r`$40$ J`, r`$1\,200$ J`, r`$2\,400$ J`, r`$240$ J`], 2,
    r`$E = R \times I^2 \times t = 10 \times 2^2 \times 60 = 2\,400$ J, entièrement transformée en chaleur.`),
  q('1re_elec_02', ELEC, r`Un générateur de f.é.m. $e = 12$ V et de résistance interne $r = 1\ \Omega$ débite $I = 2$ A. Quelle puissance électrique met-il à la disposition du circuit ?`,
    [r`$24$ W`, r`$20$ W`, r`$4$ W`, r`$28$ W`], 1,
    r`$U_{PN} = e - rI = 12 - 2 = 10$ V, donc $P_d = U_{PN} \times I = 20$ W. Les $4$ W restants ($rI^2$) sont perdus par effet Joule.`),
  q('1re_elec_03', ELEC, r`Un circuit série comprend un générateur ($E = 12$ V, $r = 1\ \Omega$), un moteur ($E' = 4$ V, $r' = 2\ \Omega$) et un résistor $R = 5\ \Omega$. Quelle est l'intensité du courant ?`,
    [r`$2$ A`, r`$1$ A`, r`$0{,}5$ A`, r`$1{,}5$ A`], 1,
    r`Loi de Pouillet : $I = \frac{E - E'}{R + r + r'} = \frac{12 - 4}{5 + 1 + 2} = \frac{8}{8} = 1$ A.`),
  q('1re_elec_04', ELEC, r`Un générateur de f.é.m. $12$ V délivre une tension $U_{PN} = 10$ V. Quel est son rendement ?`,
    [r`Environ $83$ %`, r`$120$ %`, r`Environ $17$ %`, r`$100$ %`], 0,
    r`$\eta = \frac{U_{PN}}{E} = \frac{10}{12} \approx 0{,}83$, soit environ $83$ %.`),
  q('1re_elec_05', ELEC, r`Un électrolyseur ($E' = 2$ V, $r' = 0{,}5\ \Omega$) est traversé par $I = 2$ A. Quelle est la tension à ses bornes, et son rendement ?`,
    [r`$U = 3$ V ; rendement d'environ $67$ %`, r`$U = 2$ V ; rendement de $100$ %`, r`$U = 1$ V ; rendement de $50$ %`, r`$U = 3$ V ; rendement d'environ $33$ %`], 0,
    r`$U = E' + r'I = 2 + 0{,}5 \times 2 = 3$ V. $\eta = \frac{E'}{U} = \frac{2}{3} \approx 67$ %.`),
  q('1re_elec_06', ELEC, r`Vrai ou faux : un électrolyseur transforme toute l'énergie électrique qu'il reçoit en chaleur.`,
    VF, 1,
    r`Faux : c'est le cas du résistor. L'électrolyseur est un récepteur actif : une partie ($E'I\Delta t$) devient énergie chimique utile, le reste ($r'I^2\Delta t$) devient chaleur.`),
];

export default items;
