import { bankQ as q, VF } from '../make';
import type { HolidayBankItem } from '../types';

const r = String.raw;
const EMO = 'terminale_a1_svt_l01_reactions_emotionnelles';
const COM = 'terminale_c_svt_l01_communication_nerveuse';
const DRO = 'terminale_c_svt_l02_drogues_systeme_nerveux';
const COND = 'terminale_d_svt_l01_reflexe_conditionnel';
const TISSU = 'terminale_d_svt_l02_fonctionnement_tissu_nerveux';
const MUSCLE = 'terminale_d_svt_l03_fonctionnement_muscle_strie';

const items: HolidayBankItem[] = [
  // ── Réactions émotionnelles (Tle A) ──
  q('tle_emo_01', EMO, r`Pendant la phase d'alarme d'une émotion forte, quelle glande libère l'adrénaline et la noradrénaline ?`,
    [r`La corticosurrénale`, r`La médullosurrénale`, r`L'hypophyse antérieure`, r`La thyroïde`], 1,
    r`Les catécholamines (adrénaline, noradrénaline) viennent de la partie centrale de la glande surrénale, la médullosurrénale. La corticosurrénale, elle, libère les glucocorticoïdes.`),
  q('tle_emo_02', EMO, r`Quel est l'ordre de la chaîne hormonale du stress ?`,
    [r`Hypophyse (CRH), hypothalamus (ACTH), corticosurrénale`, r`Corticosurrénale, hypophyse (ACTH), hypothalamus (CRH)`, r`Hypothalamus (CRH), hypophyse antérieure (ACTH), corticosurrénale (glucocorticoïdes)`, r`Hypothalamus (ACTH), médullosurrénale (CRH), cœur`], 2,
    r`L'hypothalamus sécrète la CRH, qui stimule l'hypophyse antérieure ; celle-ci libère l'ACTH, qui fait sécréter les glucocorticoïdes par la corticosurrénale.`),
  q('tle_emo_03', EMO, r`Quand le taux de glucocorticoïdes dans le sang devient trop élevé, que se passe-t-il ?`,
    [r`Ils stimulent encore plus l'hypothalamus`, r`Ils freinent le complexe hypothalamo-hypophysaire (rétrocontrôle)`, r`Ils détruisent la corticosurrénale`, r`Ils n'ont plus aucun effet`], 1,
    r`Les glucocorticoïdes exercent un rétrocontrôle sur l'hypothalamus et l'hypophyse : la sécrétion de CRH et d'ACTH diminue, et le taux revient à la normale.`),
  q('tle_emo_04', EMO, r`Lequel de ces effets N'EST PAS produit par l'adrénaline pendant la phase d'alarme ?`,
    [r`L'accélération du rythme cardiaque`, r`La dilatation des bronches`, r`L'augmentation du glucose dans le sang`, r`Le ralentissement du cœur pour économiser l'énergie`], 3,
    r`L'adrénaline prépare à lutter ou à fuir : le cœur accélère, les bronches se dilatent, le glucose est libéré pour les muscles. Elle ne ralentit pas le cœur.`),
  q('tle_emo_05', EMO, r`Dans le trajet nerveux d'une émotion, quelle structure vient juste après le système limbique ?`,
    [r`L'hypothalamus`, r`Les aires corticales sensorielles`, r`La moelle épinière directement`, r`Le cervelet`], 0,
    r`Trajet : aires corticales sensorielles, puis système limbique, puis hypothalamus, puis zones bulbo-médullaires orthosympathiques, puis réponse.`),
  q('tle_emo_06', EMO, r`Vrai ou faux : une réaction émotionnelle est commandée uniquement par le système nerveux, sans intervention d'hormones.`,
    VF, 1,
    r`Faux : le système nerveux et les hormones (catécholamines, glucocorticoïdes) agissent ensemble. Le système limbique et l'hypothalamus les coordonnent : c'est l'intégration neuro-hormonale.`),

  // ── Communication nerveuse (Tle C) ──
  q('tle_com_01', COM, r`Au repos, comment les ions sont-ils répartis de part et d'autre de la membrane d'un axone ?`,
    [r`$\mathrm{K^+}$ plus concentré à l'intérieur, $\mathrm{Na^+}$ plus concentré à l'extérieur`, r`$\mathrm{Na^+}$ plus concentré à l'intérieur, $\mathrm{K^+}$ plus concentré à l'extérieur`, r`Les deux ions ont la même concentration des deux côtés`, r`Il n'y a aucun ion à l'intérieur`], 0,
    r`La pompe $\mathrm{Na^+/K^+}$ fait sortir le sodium et rentrer le potassium : l'intérieur est riche en $\mathrm{K^+}$, l'extérieur riche en $\mathrm{Na^+}$. D'où un potentiel de repos d'environ $-70$ mV.`),
  q('tle_com_02', COM, r`Pendant la phase de DÉPOLARISATION du potentiel d'action, que se passe-t-il ?`,
    [r`Une sortie massive d'ions $\mathrm{K^+}$`, r`Une entrée massive d'ions $\mathrm{Na^+}$`, r`Une entrée d'ions $\mathrm{Cl^-}$`, r`L'arrêt de toute circulation d'ions`], 1,
    r`Les canaux sodium s'ouvrent : le $\mathrm{Na^+}$ entre en masse et l'intérieur devient positif. La repolarisation, ensuite, est due à la sortie de $\mathrm{K^+}$.`),
  q('tle_com_03', COM, r`Dans une synapse chimique, qu'est-ce qui déclenche la libération du neurotransmetteur par exocytose ?`,
    [r`L'entrée d'ions calcium $\mathrm{Ca^{2+}}$ dans le bouton présynaptique`, r`La fixation du neurotransmetteur sur ses récepteurs`, r`L'hydrolyse du neurotransmetteur`, r`La sortie d'ions $\mathrm{Na^+}$ du bouton présynaptique`], 0,
    r`L'arrivée du potentiel d'action ouvre des canaux calcium : le $\mathrm{Ca^{2+}}$ entre et provoque la fusion des vésicules avec la membrane (exocytose).`),
  q('tle_com_04', COM, r`On pose deux électrodes réceptrices à la SURFACE d'un axone, à quelques millimètres l'une de l'autre, et on le stimule. Qu'enregistre-t-on ?`,
    [r`Un potentiel de repos constant`, r`Un potentiel d'action monophasique`, r`Un potentiel d'action diphasique`, r`Aucun signal`], 2,
    r`L'onde de négativité passe d'abord sous la première électrode, puis sous la seconde : le tracé a deux phases de sens opposés, c'est un potentiel d'action diphasique.`),
  q('tle_com_05', COM, r`Vrai ou faux : une synapse chimique peut transmettre le message nerveux dans les deux sens.`,
    VF, 1,
    r`Faux : le neurotransmetteur est stocké dans les vésicules de l'élément présynaptique seulement, et les récepteurs sont sur l'élément postsynaptique. Le message passe dans un seul sens.`),
  q('tle_com_06', COM, r`Vrai ou faux : si le neurotransmetteur n'est plus dégradé dans la fente synaptique, la stimulation du neurone postsynaptique se prolonge.`,
    VF, 0,
    r`Vrai : normalement, l'hydrolyse du médiateur arrête le message. S'il reste fixé ou présent dans la fente, il continue d'agir sur les récepteurs.`),

  // ── Drogues et système nerveux (Tle C) ──
  q('tle_dro_01', DRO, r`Comment la cocaïne augmente-t-elle l'activité d'une synapse ?`,
    [r`Elle fait libérer plus de neurotransmetteur`, r`Elle bloque la recapture du neurotransmetteur, qui reste plus longtemps dans la fente`, r`Elle détruit les récepteurs postsynaptiques`, r`Elle remplace le calcium`], 1,
    r`La cocaïne empêche la recapture : le neurotransmetteur s'accumule dans la fente et stimule plus longtemps. L'amphétamine, elle, fait libérer davantage de neurotransmetteur.`),
  q('tle_dro_02', DRO, r`Après la prise d'une substance, les potentiels d'action enregistrés sur le neurone postsynaptique ont une fréquence et une amplitude plus faibles. Cette substance est :`,
    [r`un psychostimulant, comme la nicotine`, r`un psychodépresseur, comme le diazépam`, r`sans effet sur le système nerveux`, r`un neurotransmetteur naturel`], 1,
    r`Moins de potentiels d'action, plus faibles : le message est freiné. C'est l'effet d'une drogue inhibitrice (psychodépressive), comme le diazépam.`),
  q('tle_dro_03', DRO, r`Une drogue se fixe sur les récepteurs postsynaptiques à la place du neurotransmetteur, SANS les activer. Quel est son effet ?`,
    [r`Elle excite fortement le neurone postsynaptique`, r`Elle bloque la transmission du message : effet inhibiteur`, r`Elle augmente la libération de calcium`, r`Elle accélère la recapture`], 1,
    r`Les récepteurs occupés ne peuvent plus recevoir le neurotransmetteur : le message ne passe plus. C'est un mode d'action postsynaptique des drogues inhibitrices.`),
  q('tle_dro_04', DRO, r`Vrai ou faux : l'amphétamine et la cocaïne ont le même effet psychostimulant et le même mécanisme d'action.`,
    VF, 1,
    r`Faux : l'effet est le même (excitation), mais le mécanisme diffère. L'amphétamine augmente la libération du neurotransmetteur ; la cocaïne bloque sa recapture.`),
  q('tle_dro_05', DRO, r`Selon le cours, quelles sont les conséquences de la drogue sur l'organisme du consommateur ?`,
    [r`Une meilleure mémoire et une prise de poids`, r`La dégénérescence des neurones et l'amaigrissement`, r`Aucune conséquence si la prise est régulière`, r`La création de nouveaux neurones`], 1,
    r`La drogue détruit progressivement des neurones et le sujet maigrit. Il faut y ajouter les conséquences sociales (violence, rupture familiale, délinquance).`),

  // ── Réflexe conditionnel (Tle D) ──
  q('tle_cond_01', COND, r`Dans l'expérience de Pavlov, APRÈS le conditionnement, le son de la cloche est devenu :`,
    [r`un stimulus absolu`, r`un stimulus neutre`, r`un stimulus conditionnel`, r`un réflexe inné`], 2,
    r`Au départ, le son est neutre (pas de salivation). Associé plusieurs fois à la viande (stimulus absolu), il finit par déclencher seul la salivation : c'est un stimulus conditionnel.`),
  q('tle_cond_02', COND, r`Vrai ou faux : on peut conditionner un chien en faisant entendre le son APRÈS lui avoir présenté la viande.`,
    VF, 1,
    r`Faux : l'ordre compte. Le stimulus neutre (le son) doit précéder de peu le stimulus absolu (la viande), sinon le conditionnement ne s'installe pas.`),
  q('tle_cond_03', COND, r`Un chien conditionné salive au son de la cloche. Pendant plusieurs semaines, on fait sonner la cloche sans jamais donner de viande. Que se passe-t-il ?`,
    [r`La salivation au son devient plus forte`, r`Le réflexe conditionnel s'éteint progressivement`, r`Le chien salive désormais à tous les sons`, r`Le réflexe devient inné`], 1,
    r`Un réflexe conditionnel non entretenu s'éteint : il est temporaire. C'est l'extinction.`),
  q('tle_cond_04', COND, r`Laquelle de ces caractéristiques N'EST PAS celle d'un réflexe conditionnel ?`,
    [r`Il est acquis par apprentissage`, r`Il est temporaire`, r`Il est inné et identique chez tous les individus de l'espèce`, r`Il n'est pas stéréotypé`], 2,
    r`Inné et identique chez tous : c'est le réflexe absolu (inné). Le réflexe conditionnel est acquis, individuel, temporaire et non stéréotypé.`),
  q('tle_cond_05', COND, r`Où se forme la nouvelle liaison nerveuse responsable du réflexe conditionnel ?`,
    [r`Dans la moelle épinière`, r`Dans les hémisphères cérébraux, entre l'aire du stimulus neutre et l'aire du stimulus absolu`, r`Dans les glandes salivaires`, r`Dans le nerf auditif`], 1,
    r`Le conditionnement crée une liaison entre deux aires du cortex des hémisphères cérébraux. Un animal privé de cortex ne peut pas être conditionné.`),

  // ── Tissu nerveux (Tle D) ──
  q('tle_tissu_01', TISSU, r`Pour une fibre nerveuse, la rhéobase vaut $1$ V. Pour mesurer la chronaxie, on cherche la durée de stimulation minimale qui déclenche une réponse avec une intensité de :`,
    [r`$0{,}5$ V`, r`$1$ V`, r`$2$ V`, r`$10$ V`], 2,
    r`La chronaxie est la durée minimale efficace pour une intensité égale à deux fois la rhéobase, soit $2 \times 1 = 2$ V.`),
  q('tle_tissu_02', TISSU, r`On stimule un nerf. Une électrode à $2$ cm du point de stimulation enregistre la réponse après $1$ ms, une autre à $6$ cm l'enregistre après $3$ ms. Quelle est la vitesse de l'influx ?`,
    [r`$2$ m/s`, r`$20$ m/s`, r`$200$ m/s`, r`$0{,}2$ m/s`], 1,
    r`$v = \frac{\Delta d}{\Delta t} = \frac{6 - 2 \text{ cm}}{3 - 1 \text{ ms}} = \frac{0{,}04 \text{ m}}{0{,}002 \text{ s}} = 20$ m/s.`),
  q('tle_tissu_03', TISSU, r`On augmente peu à peu l'intensité de stimulation d'une FIBRE nerveuse isolée, au-dessus du seuil. L'amplitude de son potentiel d'action :`,
    [r`augmente avec l'intensité`, r`reste la même`, r`diminue`, r`devient nulle`], 1,
    r`La fibre obéit à la loi du tout ou rien : sous le seuil, rien ; au-dessus, toujours la même réponse. C'est le NERF qui répond de plus en plus fort, par recrutement de fibres.`),
  q('tle_tissu_04', TISSU, r`Juste après un potentiel d'action, une fibre ne répond à AUCUNE stimulation, même très forte. Comment s'appelle cette période ?`,
    [r`La période réfractaire relative`, r`La période réfractaire absolue`, r`La chronaxie`, r`Le temps de latence`], 1,
    r`Pendant la période réfractaire absolue, aucune réponse n'est possible. Pendant la période relative qui suit, il faut une stimulation plus forte que d'habitude.`),
  q('tle_tissu_05', TISSU, r`Pourquoi l'influx nerveux est-il plus rapide dans une fibre à myéline ?`,
    [r`Parce que la myéline produit de l'énergie`, r`Parce que l'influx saute d'un nœud de Ranvier au suivant (conduction saltatoire)`, r`Parce que la fibre à myéline est toujours plus courte`, r`Parce que la myéline remplace la pompe sodium-potassium`], 1,
    r`La myéline isole la fibre ; les échanges d'ions n'ont lieu qu'aux nœuds de Ranvier. L'influx saute de nœud en nœud : conduction saltatoire, rapide. Sans myéline, elle est continue et lente.`),

  // ── Muscle strié (Tle D) ──
  q('tle_muscle_01', MUSCLE, r`Pendant la contraction d'un muscle strié, quelle bande du sarcomère garde la même longueur ?`,
    [r`La bande claire I`, r`La zone H`, r`La bande sombre A`, r`Le sarcomère entier`], 2,
    r`Les filaments ne raccourcissent pas : l'actine glisse entre la myosine. La bande A, qui correspond à la longueur des filaments de myosine, reste constante ; la bande I et la zone H raccourcissent.`),
  q('tle_muscle_02', MUSCLE, r`Après la mort, il n'y a plus d'ATP dans les muscles et ils deviennent raides. Pourquoi ?`,
    [r`Les têtes de myosine restent attachées à l'actine, faute d'ATP pour les détacher`, r`Le calcium disparaît des fibres`, r`Les filaments d'actine fondent`, r`Les muscles se remplissent d'eau`], 0,
    r`C'est la fixation d'une nouvelle molécule d'ATP qui détache la tête de myosine de l'actine. Sans ATP, les ponts restent fixés : c'est la rigidité cadavérique.`),
  q('tle_muscle_03', MUSCLE, r`On stimule un muscle à une fréquence très élevée : les secousses fusionnent en un PLATEAU. On obtient :`,
    [r`des secousses isolées`, r`un tétanos imparfait`, r`un tétanos parfait`, r`la fatigue musculaire immédiate`], 2,
    r`Plateau régulier : tétanos parfait. À fréquence moyenne, les secousses se fusionnent incomplètement (« dents de scie ») : tétanos imparfait.`),
  q('tle_muscle_04', MUSCLE, r`Vrai ou faux : dans un muscle stimulé, l'électromyogramme (phénomène électrique) apparaît avant le myogramme (contraction).`,
    VF, 0,
    r`Vrai : le potentiel d'action musculaire déclenche la contraction. Le phénomène électrique précède toujours le phénomène mécanique.`),
  q('tle_muscle_05', MUSCLE, r`Dans un muscle au travail, le taux d'ATP reste presque constant. Pourquoi ?`,
    [r`Parce que le muscle n'utilise pas d'ATP`, r`Parce que l'ATP hydrolysée est aussitôt régénérée`, r`Parce que l'ATP vient directement du sang`, r`Parce que le muscle fabrique de l'ATP sans rien consommer`], 1,
    r`L'ATP est bien utilisée (hydrolysée) pendant la contraction, mais elle est régénérée tout de suite, d'abord par les voies rapides (comme la phosphocréatine), puis par les voies lentes.`),
  q('tle_muscle_06', MUSCLE, r`D'après le cours, une molécule de glucose donne $2$ ATP par fermentation lactique et $38$ ATP par respiration cellulaire. Combien de fois la respiration est-elle plus rentable ?`,
    [r`$2$ fois`, r`$19$ fois`, r`$36$ fois`, r`$76$ fois`], 1,
    r`$\frac{38}{2} = 19$ : la respiration cellulaire produit $19$ fois plus d'ATP par molécule de glucose que la fermentation lactique.`),
];

export default items;
