import { bankQ as q, bankQs as qs, VF } from '../make';
import type { HolidayBankItem } from '../types';

const r = String.raw;
const ELEM = { a: 'seconde_a_chimie_ch1_element_chimique', c: 'seconde_c_chimie_ch1_element_chimique' };
const ATOME = { a: 'seconde_a_chimie_ch2_structure_de_l_atome', c: 'seconde_c_chimie_ch2_structure_de_l_atome' };
const MVT = { a: 'seconde_a_physique_ch1_le_mouvement', c: 'seconde_c_physique_ch1_le_mouvement' };
const MVT_C = 'seconde_c_physique_ch1_le_mouvement';
const ELEM_C = 'seconde_c_chimie_ch1_element_chimique';
const FORCES = 'seconde_c_physique_ch2_actions_mecaniques_forces';

const items: HolidayBankItem[] = [
  // ── L'élément chimique ──
  ...qs('2de_elem_01', ELEM, r`Lequel de ces corps est un corps pur COMPOSÉ ?`,
    [r`Le dioxygène $\mathrm{O_2}$`, r`Le fer $\mathrm{Fe}$`, r`L'oxyde de cuivre $\mathrm{CuO}$`, r`Le cuivre $\mathrm{Cu}$`], 2,
    r`Un corps composé contient plusieurs sortes d'atomes : $\mathrm{CuO}$ contient du cuivre et de l'oxygène. $\mathrm{O_2}$, $\mathrm{Fe}$ et $\mathrm{Cu}$ sont des corps simples.`),
  ...qs('2de_elem_02', ELEM, r`Que désigne l'écriture $\mathrm{CO}$ ?`,
    [r`L'élément cobalt`, r`Une molécule formée d'un atome de carbone et d'un atome d'oxygène`, r`Le cuivre oxydé`, r`Un ion`], 1,
    r`Un symbole a une majuscule, suivie éventuellement d'une minuscule. $\mathrm{Co}$ est le cobalt ; $\mathrm{CO}$ (deux majuscules) associe carbone et oxygène : le monoxyde de carbone.`),
  ...qs('2de_elem_03', ELEM, r`On plonge un clou de fer dans une solution bleue d'ions $\mathrm{Cu^{2+}}$. Qu'observe-t-on ?`,
    [r`Rien ne change`, r`Un dépôt rouge de cuivre sur le clou, et la solution perd sa couleur bleue`, r`Le clou devient bleu`, r`Un dégagement de dioxygène`], 1,
    r`$\mathrm{Fe + Cu^{2+} \longrightarrow Fe^{2+} + Cu}$ : le cuivre métallique (rouge) se dépose et les ions $\mathrm{Cu^{2+}}$ bleus disparaissent ; l'élément cuivre se conserve.`),
  ...qs('2de_elem_04', ELEM, r`On chauffe de l'oxyde de cuivre avec du carbone : $\mathrm{2\,CuO + C \longrightarrow 2\,Cu + CO_2}$. Comment met-on en évidence le gaz formé ?`,
    [r`Il rallume une allumette incandescente`, r`Il trouble l'eau de chaux`, r`Il détonne à la flamme`, r`Il colore la flamme en vert`], 1,
    r`Le dioxyde de carbone $\mathrm{CO_2}$ trouble l'eau de chaux. (Le dioxygène rallume une allumette incandescente ; le dihydrogène détonne.)`),
  ...qs('2de_elem_05', ELEM, r`Vrai ou faux : au cours d'une réaction chimique, les éléments chimiques se conservent.`,
    VF, 0,
    r`Vrai : les éléments présents dans les réactifs se retrouvent dans les produits. Dans le cycle du cuivre, l'élément cuivre passe d'un corps à l'autre sans disparaître.`),
  q('2deC_elem_06', ELEM_C, r`On verse de la soude (ions $\mathrm{OH^-}$) dans une solution d'ions $\mathrm{Cu^{2+}}$, puis on chauffe le précipité obtenu. Quelles couleurs observe-t-on successivement ?`,
    [r`Précipité bleu, puis solide noir`, r`Précipité blanc, puis solide rouge`, r`Précipité vert, puis solide bleu`, r`Aucun précipité`], 0,
    r`$\mathrm{Cu^{2+} + 2\,OH^- \longrightarrow Cu(OH)_2}$ : précipité bleu. Chauffé, il se déshydrate en oxyde de cuivre $\mathrm{CuO}$, noir.`),
  q('2deC_elem_07', ELEM_C, r`Le cuivre réagit avec l'acide nitrique concentré. Quel gaz se dégage ?`,
    [r`Du dihydrogène, incolore`, r`Du dioxyde d'azote $\mathrm{NO_2}$, roux`, r`Du dioxygène`, r`Du dioxyde de carbone`], 1,
    r`$\mathrm{Cu + 4\,HNO_3 \longrightarrow Cu^{2+} + 2\,NO_3^- + 2\,NO_2 + 2\,H_2O}$ : gaz roux et solution bleue d'ions $\mathrm{Cu^{2+}}$.`),

  // ── Structure de l'atome ──
  ...qs('2de_atome_01', ATOME, r`Combien de neutrons contient le noyau de l'atome de sodium $^{23}_{11}\mathrm{Na}$ ?`,
    [r`$11$`, r`$12$`, r`$23$`, r`$34$`], 1,
    r`$N = A - Z = 23 - 11 = 12$ neutrons. $Z = 11$ est le nombre de protons (et d'électrons de l'atome).`),
  ...qs('2de_atome_02', ATOME, r`Les noyaux $^{12}_{6}\mathrm{C}$ et $^{14}_{6}\mathrm{C}$ sont :`,
    [r`deux éléments différents`, r`des isotopes : même nombre de protons, nombres de neutrons différents`, r`identiques`, r`des ions`], 1,
    r`Même $Z = 6$ : même élément (carbone). $A$ différent : $6$ et $8$ neutrons. Ce sont des isotopes.`),
  ...qs('2de_atome_03', ATOME, r`Quelle est la structure électronique de l'atome de chlore ($Z = 17$) ?`,
    [r`$K^2 L^8 M^7$`, r`$K^2 L^7 M^8$`, r`$K^8 L^8 M^1$`, r`$K^2 L^{15}$`], 0,
    r`On remplit dans l'ordre : $K$ ($2$ au plus), $L$ ($8$ au plus), puis $M$. $2 + 8 + 7 = 17$.`),
  ...qs('2de_atome_04', ATOME, r`Combien d'électrons de valence (sur la couche externe) a l'atome d'oxygène ($Z = 8$) ?`,
    [r`$2$`, r`$6$`, r`$8$`, r`$4$`], 1,
    r`Structure $K^2 L^6$ : la couche externe $L$ porte $6$ électrons.`),
  ...qs('2de_atome_05', ATOME, r`Un atome a pour nombre de masse $A = 27$. Quelle est sa masse approximative ? ($m_p \approx 1{,}67 \times 10^{-27}$ kg)`,
    [r`$27$ kg`, r`Environ $4{,}5 \times 10^{-26}$ kg`, r`Environ $1{,}67 \times 10^{-27}$ kg`, r`Environ $4{,}5 \times 10^{-28}$ kg`], 1,
    r`$m \approx A \times m_p = 27 \times 1{,}67 \times 10^{-27} \approx 45 \times 10^{-27} = 4{,}5 \times 10^{-26}$ kg (la masse des électrons est négligeable).`),
  ...qs('2de_atome_06', ATOME, r`Le rayon d'un atome est environ $100\,000$ fois celui de son noyau. Si le noyau était une bille de $1$ mm de rayon, quel serait le rayon de l'atome ?`,
    [r`$1$ m`, r`$10$ m`, r`$100$ m`, r`$1$ km`], 2,
    r`$1 \text{ mm} \times 100\,000 = 100\,000 \text{ mm} = 100$ m. L'atome est surtout fait de vide : sa structure est lacunaire.`),
  ...qs('2de_atome_07', ATOME, r`Quelle est la charge du noyau d'un atome d'oxygène ($Z = 8$) ? ($e = 1{,}6 \times 10^{-19}$ C)`,
    [r`$0$ C`, r`$1{,}28 \times 10^{-18}$ C`, r`$-1{,}28 \times 10^{-18}$ C`, r`$1{,}6 \times 10^{-19}$ C`], 1,
    r`Le noyau contient $8$ protons : $q = 8 \times 1{,}6 \times 10^{-19} = 1{,}28 \times 10^{-18}$ C. C'est l'atome entier qui est neutre.`),

  // ── Le mouvement ──
  ...qs('2de_mvt_01', MVT, r`Une voiture roule à $72$ km/h. Quelle est sa vitesse en m/s ?`,
    [r`$259{,}2$ m/s`, r`$20$ m/s`, r`$7{,}2$ m/s`, r`$2$ m/s`], 1,
    r`De km/h vers m/s, on divise par $3{,}6$ : $\frac{72}{3{,}6} = 20$ m/s.`),
  ...qs('2de_mvt_02', MVT, r`Un car parcourt $150$ km en $2$ h $30$ min. Quelle est sa vitesse moyenne ?`,
    [r`$75$ km/h`, r`$60$ km/h`, r`$65$ km/h`, r`$50$ km/h`], 1,
    r`$2$ h $30$ min $= 2{,}5$ h (et non $2{,}3$ h). $V_m = \frac{150}{2{,}5} = 60$ km/h.`),
  ...qs('2de_mvt_03', MVT, r`Sur une chronophotographie, la durée entre deux positions est $\tau = 40$ ms et $M_1M_3 = 4{,}8$ cm. Quelle est la vitesse au point $M_2$ ?`,
    [r`$0{,}6$ m/s`, r`$1{,}2$ m/s`, r`$0{,}12$ m/s`, r`$6$ m/s`], 0,
    r`$v_2 = \frac{M_1M_3}{2\tau} = \frac{0{,}048}{0{,}080} = 0{,}6$ m/s. Entre $M_1$ et $M_3$, il s'écoule $2\tau$.`),
  ...qs('2de_mvt_04', MVT, r`Un passager est assis dans un car qui roule. Quelle phrase est correcte ?`,
    [r`Il est en mouvement par rapport au car`, r`Il est au repos par rapport au car et en mouvement par rapport à la route`, r`Il est au repos par rapport à la route`, r`Il est au repos dans tous les référentiels`], 1,
    r`Le mouvement est relatif : il dépend du référentiel. Par rapport au car, sa position ne change pas ; par rapport à la route, si.`),
  ...qs('2de_mvt_05', MVT, r`Pour étudier le mouvement d'un satellite autour de la Terre, quel référentiel choisit-on ?`,
    [r`Le référentiel terrestre`, r`Le référentiel géocentrique`, r`Le référentiel du satellite`, r`Le référentiel d'une voiture`], 1,
    r`Géocentrique : centré sur la Terre, pour les satellites. Terrestre : pour les mouvements au sol. Héliocentrique : pour les planètes.`),
  q('2deC_mvt_06', MVT_C, r`Vrai ou faux : dans un mouvement circulaire uniforme, le vecteur-vitesse est constant.`,
    VF, 1,
    r`Faux : sa valeur est constante, mais sa direction (tangente au cercle) change à chaque instant. Le vecteur-vitesse n'est constant que dans un mouvement rectiligne uniforme.`),
  q('2deC_mvt_07', MVT_C, r`Un point tourne d'un mouvement uniforme sur un cercle de rayon $0{,}5$ m et fait un tour en $2$ s. Quelle est sa vitesse ?`,
    [r`Environ $1{,}57$ m/s`, r`Environ $3{,}14$ m/s`, r`$0{,}25$ m/s`, r`$1$ m/s`], 0,
    r`$v = \frac{2\pi R}{T} = \frac{2\pi \times 0{,}5}{2} = \frac{\pi}{2} \approx 1{,}57$ m/s.`),

  // ── Forces (2nde C) ──
  q('2de_forces_01', FORCES, r`Un ressort de longueur à vide $10$ cm et de raideur $50$ N/m mesure $14$ cm quand on le tire. Quelle est sa tension ?`,
    [r`$200$ N`, r`$2$ N`, r`$7$ N`, r`$0{,}2$ N`], 1,
    r`Allongement $x = 14 - 10 = 4$ cm $= 0{,}04$ m. $T = kx = 50 \times 0{,}04 = 2$ N.`),
  q('2de_forces_02', FORCES, r`On accroche une masse de $200$ g à un ressort de raideur $40$ N/m et de longueur à vide $12$ cm ($g = 10$ N/kg). Quelle est sa longueur à l'équilibre ?`,
    [r`$12{,}5$ cm`, r`$17$ cm`, r`$14$ cm`, r`$20$ cm`], 1,
    r`$T = P = mg = 0{,}2 \times 10 = 2$ N, donc $x = \frac{T}{k} = \frac{2}{40} = 0{,}05$ m $= 5$ cm. Longueur : $12 + 5 = 17$ cm.`),
  q('2de_forces_03', FORCES, r`Un objet pèse $5$ N dans l'air et $3$ N quand il est plongé entièrement dans l'eau. Quelle est la poussée d'Archimède ?`,
    [r`$8$ N`, r`$2$ N`, r`$3$ N`, r`$1{,}67$ N`], 1,
    r`La poussée d'Archimède est la perte de poids apparente : $P_A = P - P_{app}$, soit $P_A = 5 - 3 = 2$ N, dirigée vers le haut.`),
  q('2de_forces_04', FORCES, r`Un objet totalement immergé dans l'eau ($\rho = 1\,000$ kg/m³, $g = 10$ N/kg) subit une poussée d'Archimède de $2$ N. Quel est son volume ?`,
    [r`$2$ m³`, r`$200$ cm³`, r`$20$ cm³`, r`$2\,000$ cm³`], 1,
    r`$V = \frac{P_A}{\rho g} = \frac{2}{1\,000 \times 10} = 2 \times 10^{-4}$ m³ $= 200$ cm³.`),
  q('2de_forces_05', FORCES, r`Deux forces perpendiculaires de $3$ N et $4$ N agissent sur un même point. Quelle est l'intensité de leur résultante ?`,
    [r`$7$ N`, r`$1$ N`, r`$5$ N`, r`$12$ N`], 2,
    r`$F = \sqrt{3^2 + 4^2} = \sqrt{25} = 5$ N. On n'additionne pas simplement des forces de directions différentes.`),
  q('2de_forces_06', FORCES, r`Vrai ou faux : la Terre attire une mangue plus fort que la mangue n'attire la Terre.`,
    VF, 1,
    r`Faux : principe des actions réciproques, $\vec{F}_{T/M}$ et $\vec{F}_{M/T}$ ont même valeur et des sens opposés. Seule la mangue bouge visiblement, car sa masse est minuscule.`),
];

export default items;
