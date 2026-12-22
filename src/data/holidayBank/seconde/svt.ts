import { bankQ as q, VF } from '../make';
import type { HolidayBankItem } from '../types';

const r = String.raw;
const NERF = 'seconde_a_svt_ch1_transmission_message_nerveux';
const HORM = 'seconde_a_svt_ch2_transmission_message_hormonal';
const GEOL = 'seconde_c_svt_ch1_structure_geologique_cote_ivoire';
const ALT = 'seconde_c_svt_ch2_alteration_chimique_roches_magmatiques';
const SED = 'seconde_c_svt_ch3_formation_roches_sedimentaires';

const items: HolidayBankItem[] = [
  // ── Message nerveux (2nde A) ──
  q('2de_nerf_01', NERF, r`Quel est le trajet du message nerveux dans un réflexe médullaire ?`,
    [r`Muscle, nerf moteur, moelle épinière, nerf sensitif, peau`, r`Peau, nerf sensitif, moelle épinière, nerf moteur, muscle`, r`Peau, cerveau, muscle`, r`Peau, nerf moteur, moelle épinière, nerf sensitif, muscle`], 1,
    r`Récepteur (peau), conducteur sensitif, centre (moelle épinière), conducteur moteur, effecteur (muscle).`),
  q('2de_nerf_02', NERF, r`Chez une grenouille, on sectionne le nerf MOTEUR d'une patte, puis on pince cette patte. Que se passe-t-il ?`,
    [r`La patte se retire normalement`, r`Le message arrive à la moelle, mais l'ordre n'atteint plus le muscle : la patte ne bouge pas`, r`Le message n'arrive pas à la moelle`, r`Toutes les pattes se paralysent`], 1,
    r`Le nerf sensitif est intact : l'influx arrive au centre. Mais le nerf moteur coupé ne transmet plus l'ordre au muscle.`),
  q('2de_nerf_03', NERF, r`Dans quel sens l'influx nerveux parcourt-il un neurone ?`,
    [r`Axone, corps cellulaire, dendrites`, r`Dendrites, corps cellulaire, axone, arborisation terminale`, r`Arborisation terminale, axone, dendrites`, r`Dans les deux sens`], 1,
    r`Les dendrites reçoivent, le corps cellulaire intègre, l'axone conduit, l'arborisation terminale transmet à la synapse.`),
  q('2de_nerf_04', NERF, r`Un poison bloque l'acétylcholinestérase à la jonction nerf-muscle. Quelle en est la conséquence ?`,
    [r`Le muscle ne se contracte plus jamais`, r`L'acétylcholine n'est plus détruite : le muscle reste contracté`, r`Le calcium n'entre plus`, r`Rien ne change`], 1,
    r`L'acétylcholinestérase détruit le médiateur pour arrêter le message. Bloquée, elle laisse l'acétylcholine agir en permanence : contraction permanente.`),
  q('2de_nerf_05', NERF, r`Vrai ou faux : sans entrée d'ions calcium dans le bouton présynaptique, aucun neurotransmetteur n'est libéré.`,
    VF, 0,
    r`Vrai : l'entrée de $\mathrm{Ca^{2+}}$ déclenche l'exocytose des vésicules de neurotransmetteur.`),

  // ── Message hormonal (2nde A) ──
  q('2de_horm_01', HORM, r`Qu'est-ce qui caractérise une glande endocrine ?`,
    [r`Elle a un canal qui conduit sa sécrétion vers l'extérieur`, r`Elle n'a pas de canal excréteur et déverse ses hormones directement dans le sang`, r`Elle produit seulement des gamètes`, r`Elle se trouve toujours dans le cerveau`], 1,
    r`Endocrine : sécrétion interne, dans le sang. Une glande exocrine (comme une glande salivaire) déverse sa sécrétion par un canal.`),
  q('2de_horm_02', HORM, r`On greffe un testicule sous la peau d'un animal castré. Ses caractères sexuels secondaires réapparaissent, mais il reste stérile. Pourquoi ?`,
    [r`Parce que l'hormone passe dans le sang, alors que les spermatozoïdes ne peuvent pas être conduits vers les voies génitales`, r`Parce que la greffe est rejetée`, r`Parce que les hormones ne circulent pas dans le sang`, r`Parce que la castration enlève les caractères pour toujours`], 0,
    r`La fonction endocrine (testostérone par le sang) est rétablie ; la fonction exocrine (spermatozoïdes) ne l'est pas.`),
  q('2de_horm_03', HORM, r`Une hormone circule dans tout le corps. Pourquoi n'agit-elle que sur certaines cellules ?`,
    [r`Parce qu'elle ne passe que dans certains vaisseaux`, r`Parce que seules les cellules cibles possèdent ses récepteurs spécifiques`, r`Parce qu'elle est détruite partout ailleurs`, r`Parce qu'elle agit au hasard`], 1,
    r`L'hormone se fixe sur un récepteur spécifique (complexe hormone-récepteur) : seules les cellules qui en possèdent répondent.`),

  // ── Structure géologique (2nde C) ──
  q('2de_geol_01', GEOL, r`D'après le cours, quelle part du territoire étudié est occupée par le socle cristallin ?`,
    [r`$2{,}5$ %`, r`$50$ %`, r`$97{,}5$ %`, r`$75$ %`], 2,
    r`Socle cristallin : $97{,}5$ % du territoire. Le bassin sédimentaire côtier, au sud, n'en occupe que $2{,}5$ %.`),
  q('2de_geol_02', GEOL, r`Quel accident tectonique sépare le domaine archéen (à l'ouest) du domaine protérozoïque (à l'est) ?`,
    [r`La faille des lagunes`, r`La faille de Sassandra`, r`La discordance de Kokumbo`, r`Un pli synclinal`], 1,
    r`La faille de Sassandra, de direction nord-sud, sépare les deux domaines et guide le fleuve du même nom. La faille des lagunes est est-ouest, dans le bassin côtier.`),
  q('2de_geol_03', GEOL, r`Dans quel domaine géologique se trouve la principale réserve d'or ?`,
    [r`Le domaine archéen de Man`, r`Le Birrimien (domaine protérozoïque)`, r`Le bassin sédimentaire côtier`, r`Aucun`], 1,
    r`Le Birrimien associe ceintures de roches vertes (schistes) et granitoïdes éburnéens : c'est là que se trouvent les gisements d'or.`),
  q('2de_geol_04', GEOL, r`Une faille dont les deux blocs s'écartent, sous l'effet d'une DISTENSION, est :`,
    [r`une faille inverse`, r`une faille normale`, r`un décrochement`, r`un pli anticlinal`], 1,
    r`Faille normale : distension. Faille inverse : compression. Décrochement : les blocs coulissent horizontalement.`),
  q('2de_geol_05', GEOL, r`Au cœur d'un pli anticlinal, que trouve-t-on ?`,
    [r`Les couches les plus récentes`, r`Les couches les plus anciennes`, r`Une faille`, r`Du magma`], 1,
    r`L'anticlinal est bombé vers le haut : ses couches les plus anciennes sont au centre. Dans un synclinal (en creux), ce sont les plus récentes.`),
  q('2de_geol_06', GEOL, r`Quel est l'ordre des événements qui forment une discordance ?`,
    [r`Sédimentation 1, plissement, érosion, nouvelle sédimentation`, r`Érosion, sédimentation, plissement`, r`Plissement, sédimentation 1, sédimentation 2`, r`Sédimentation 2, sédimentation 1, érosion`], 0,
    r`Des couches se déposent, sont plissées, émergent et sont rabotées par l'érosion ; puis la mer revient et dépose des couches horizontales par-dessus.`),

  // ── Altération chimique (2nde C) ──
  q('2de_alt_01', ALT, r`Lors de l'altération chimique d'un granite par l'eau de pluie, que devient le quartz ?`,
    [r`Il se transforme en argile`, r`Il reste intact et donne le sable`, r`Il se dissout complètement`, r`Il devient rouge`], 1,
    r`Règle d'or : le quartz est inaltérable (il donne le sable) ; feldspaths et micas sont altérables (ils donnent l'argile).`),
  q('2de_alt_02', ALT, r`D'où vient la couleur jaune-rouille d'une arène granitique ?`,
    [r`De l'argile`, r`De l'oxydation du fer du mica noir`, r`Du quartz`, r`De l'eau de pluie`], 1,
    r`Le fer libéré par le mica noir s'oxyde en oxyde de fer, de couleur rouille.`),
  q('2de_alt_03', ALT, r`Pourquoi l'eau de pluie est-elle légèrement acide ?`,
    [r`Parce qu'elle contient du sel`, r`Parce qu'elle dissout du dioxyde de carbone : $\mathrm{H_2O + CO_2 \rightleftharpoons H_2CO_3}$`, r`Parce qu'elle contient du calcaire`, r`Elle n'est jamais acide`], 1,
    r`Le $\mathrm{CO_2}$ dissous forme l'acide carbonique, qui fournit les ions $\mathrm{H^+}$ responsables de l'altération.`),
  q('2de_alt_04', ALT, r`Dans l'hydrolyse de l'orthose (feldspath), quel ion remplace l'ion potassium $\mathrm{K^+}$ et déstabilise le minéral ?`,
    [r`$\mathrm{Na^+}$`, r`$\mathrm{H^+}$`, r`$\mathrm{Ca^{2+}}$`, r`$\mathrm{Al^{3+}}$`], 1,
    r`L'ion $\mathrm{H^+}$, bien plus petit, remplace $\mathrm{K^+}$ sans remplir l'espace : le réseau s'effondre et libère $\mathrm{Al^{3+}}$ et $\mathrm{Si^{4+}}$, qui forment l'argile.`),

  // ── Roches sédimentaires (2nde C) ──
  q('2de_sed_01', SED, r`Dans un granoclassement vertical, comment les particules sont-elles rangées ?`,
    [r`Les plus fines au fond, les plus grosses en haut`, r`Les plus grosses et lourdes au fond, les plus fines en haut`, r`Au hasard`, r`Les argiles au fond`], 1,
    r`Les grosses particules se déposent en premier : du fond vers le sommet, graviers, sables, limons, puis argiles.`),
  q('2de_sed_02', SED, r`Quelle roche consolidée provient de la transformation d'un sable ?`,
    [r`Le conglomérat`, r`Le grès`, r`L'argilite`, r`Le granite`], 1,
    r`Sable meuble, puis grès consolidé. Les graviers donnent un conglomérat, la boue argileuse une argilite.`),
  q('2de_sed_03', SED, r`Quel est l'ordre des trois étapes de la diagenèse ?`,
    [r`Cimentation, compaction, déshydratation`, r`Compaction, déshydratation, cimentation`, r`Déshydratation, cimentation, compaction`, r`Érosion, transport, dépôt`], 1,
    r`Sous la pression des couches qui s'accumulent : compaction (moins de vides), déshydratation (l'eau part), puis cimentation (les grains se soudent).`),
  q('2de_sed_04', SED, r`Vrai ou faux : dans un fleuve, les argiles très légères se déposent en amont et les gros galets voyagent jusqu'en aval.`,
    VF, 1,
    r`Faux : c'est l'inverse. Les gros galets restent en amont ; les argiles légères sont transportées loin, jusqu'en aval.`),
];

export default items;
