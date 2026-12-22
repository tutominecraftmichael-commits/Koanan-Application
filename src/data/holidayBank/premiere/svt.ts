import { bankQ as q, VF } from '../make';
import type { HolidayBankItem } from '../types';

const r = String.raw;
const A_COND = 'premiere_a1_svt_l01_reflexe_conditionnel';
const A_DRO = 'premiere_a1_svt_l02_effets_drogues_comportement';
const GLOBE = 'premiere_c_svt_l01_structure_interne_globe_terrestre';
const SOL = 'premiere_c_svt_l03_echanges_ions_sol';
const INNE = 'premiere_d_svt_l01_reflexes_innes';
const GON = 'premiere_d_svt_l02_fonctions_gonades';
const GAM = 'premiere_d_svt_l03_gametogenese';

const items: HolidayBankItem[] = [
  // ── Réflexe conditionnel (1re A) ──
  q('1reA_cond_01', A_COND, r`Dans l'expérience de Pavlov, AVANT tout conditionnement, le son de la cloche est :`,
    [r`un stimulus absolu`, r`un stimulus neutre`, r`un stimulus conditionnel`, r`un réflexe inné`], 1,
    r`Au départ, le son seul ne fait pas saliver le chien : il est neutre. Il ne devient conditionnel qu'après avoir été associé plusieurs fois à la nourriture.`),
  q('1reA_cond_02', A_COND, r`Un chien décérébré (sans cerveau) salive quand on lui met de la viande dans la gueule, mais il ne peut pas apprendre à saliver au son. Que montre cette observation ?`,
    [r`Que le réflexe inné et le réflexe conditionnel ont le même centre`, r`Que le réflexe inné n'a pas besoin du cerveau, mais que le réflexe conditionnel exige une liaison dans le cortex`, r`Que le son abîme le cerveau`, r`Que la viande n'est pas un stimulus absolu`], 1,
    r`Le circuit inné (viande, salivation) suffit sans cerveau. L'apprentissage crée une nouvelle liaison corticale, impossible sans cerveau.`),
  q('1reA_cond_03', A_COND, r`Quelles sont les trois conditions pour installer un réflexe conditionnel ?`,
    [r`Associer, répéter, entretenir`, r`Punir, attendre, oublier`, r`Associer une seule fois, puis arrêter`, r`Donner la viande sans le son`], 0,
    r`Le son doit être associé à la nourriture, l'association doit être répétée, et le réflexe doit être entretenu, sinon il s'éteint.`),
  q('1reA_cond_04', A_COND, r`Vrai ou faux : le dressage d'un animal et l'apprentissage de l'écriture chez l'enfant reposent sur des réflexes conditionnels.`,
    VF, 0,
    r`Vrai : le réflexe conditionnel adapte l'individu à son milieu. Chez l'homme, il permet l'éducation et les automatismes ; chez l'animal, le dressage.`),

  // ── Drogues et comportement (1re A) ──
  q('1reA_dro_01', A_DRO, r`Laquelle de ces associations est correcte ?`,
    [r`Cocaïne : psychodépresseur`, r`Opium : psychostimulant`, r`Cannabis : perturbateur`, r`Opium : perturbateur`], 2,
    r`Trois groupes : psychostimulants (cocaïne), psychodépresseurs (opium) et perturbateurs (cannabis).`),
  q('1reA_dro_02', A_DRO, r`Selon le cours, quelle zone de l'encéphale est la cible du cannabis et de l'alcool ?`,
    [r`Le cortex`, r`Le système limbique`, r`Le mésencéphale`, r`Le cervelet`], 3,
    r`Cortex : sédatifs ; système limbique : tranquillisants ; mésencéphale : antidépresseurs ; cervelet : cannabis et alcool (d'où les troubles de l'équilibre).`),
  q('1reA_dro_03', A_DRO, r`Une drogue EMPÊCHE la recapture du neuromédiateur par l'élément présynaptique. Quel est son effet ?`,
    [r`Elle excite : le neuromédiateur reste plus longtemps dans la fente`, r`Elle inhibe : le message ne passe plus`, r`Elle n'a aucun effet`, r`Elle détruit le neurone présynaptique`], 0,
    r`C'est le mécanisme de la cocaïne : le neuromédiateur s'accumule dans la fente synaptique et continue de stimuler. Effet excitateur.`),
  q('1reA_dro_04', A_DRO, r`Qu'appelle-t-on la toxicomanie ?`,
    [r`La prise d'un médicament une seule fois`, r`La dépendance qui s'installe envers une drogue`, r`Le dressage d'un animal`, r`La guérison d'un drogué`], 1,
    r`La toxicomanie est l'état de dépendance (physique et psychique) qui s'installe chez le consommateur : il ne peut plus se passer de la drogue.`),

  // ── Structure interne du globe (1re C) ──
  q('1re_globe_01', GLOBE, r`Dans quel ordre les ondes sismiques arrivent-elles à une station éloignée ?`,
    [r`S, puis P, puis L`, r`P, puis S, puis L`, r`L, puis S, puis P`, r`Toutes en même temps`], 1,
    r`Les ondes P sont les plus rapides, puis viennent les ondes S ; les ondes L, superficielles, sont les plus lentes.`),
  q('1re_globe_02', GLOBE, r`Les ondes S disparaissent à partir de $2\,900$ km de profondeur. Que peut-on en déduire ?`,
    [r`Que le noyau externe est liquide`, r`Que le noyau externe est solide`, r`Que le manteau se termine à $70$ km`, r`Que les ondes S sont trop lentes`], 0,
    r`Les ondes S ne se propagent pas dans les liquides. Leur disparition à la discontinuité de Gutenberg montre que le noyau externe est liquide ; leur réapparition plus bas montre que la graine est solide.`),
  q('1re_globe_03', GLOBE, r`À quelle profondeur environ le cours situe-t-il la discontinuité de Mohorovicic, limite entre la croûte et le manteau ?`,
    [r`$7$ km`, r`$70$ km`, r`$2\,900$ km`, r`$5\,100$ km`], 1,
    r`Selon le cours : à $70$ km, discontinuité de Mohorovicic ; en dessous, le manteau descend jusqu'à $2\,900$ km (discontinuité de Gutenberg).`),
  q('1re_globe_04', GLOBE, r`Vrai ou faux : si la vitesse des ondes sismiques augmente avec la profondeur, c'est que les roches traversées sont de plus en plus denses.`,
    VF, 0,
    r`Vrai : une vitesse constante signale un milieu homogène ; une vitesse qui augmente signale des milieux de plus en plus denses.`),

  // ── Échanges d'ions au niveau du sol (1re C) ──
  q('1re_sol_01', SOL, r`De quoi est formé le complexe argilo-humique ?`,
    [r`D'argile, d'humus et de cations`, r`De sable et d'eau`, r`De calcaire seulement`, r`D'humus et d'anions seulement`], 0,
    r`Argile et humus, chargés négativement, retiennent des cations (comme $\mathrm{Ca^{2+}}$, $\mathrm{K^+}$) : c'est le complexe argilo-humique.`),
  q('1re_sol_02', SOL, r`Quel ion forme le « pont calcique » qui relie l'argile à l'humus et provoque la floculation ?`,
    [r`$\mathrm{Na^+}$`, r`$\mathrm{Ca^{2+}}$`, r`$\mathrm{Cl^-}$`, r`$\mathrm{NO_3^-}$`], 1,
    r`L'ion calcium $\mathrm{Ca^{2+}}$, avec ses deux charges positives, se lie à la fois à l'argile et à l'humus, qui sont négatifs.`),
  q('1re_sol_03', SOL, r`Une plante absorbe beaucoup d'ions potassium : la solution du sol s'appauvrit en $\mathrm{K^+}$. Comment réagit le complexe argilo-humique ?`,
    [r`Il fixe encore plus de $\mathrm{K^+}$`, r`Il libère des ions $\mathrm{K^+}$ dans la solution`, r`Il se détruit`, r`Il ne réagit pas`], 1,
    r`Déficit dans la solution : le complexe libère des ions ; excès dans la solution : il en fixe. C'est un réservoir d'ions échangeables pour la plante.`),
  q('1re_sol_04', SOL, r`Vrai ou faux : un sol pauvre en complexe argilo-humique retient mieux les engrais qu'un sol riche en argile et en humus.`,
    VF, 1,
    r`Faux : c'est le complexe argilo-humique qui retient les cations des engrais et les rend peu à peu aux plantes. Sans lui, les ions sont lessivés par l'eau.`),

  // ── Réflexes innés (1re D) ──
  q('1re_inne_01', INNE, r`Quel est l'ordre des éléments de l'arc réflexe ?`,
    [r`Effecteur, centre nerveux, récepteur`, r`Récepteur, conducteur sensitif, centre nerveux, conducteur moteur, effecteur`, r`Centre nerveux, récepteur, effecteur`, r`Récepteur, conducteur moteur, centre nerveux, conducteur sensitif, effecteur`], 1,
    r`L'influx part du récepteur, suit le conducteur sensitif jusqu'au centre nerveux (moelle épinière), puis le conducteur moteur jusqu'à l'effecteur (muscle).`),
  q('1re_inne_02', INNE, r`Une grenouille décérébrée mais à moelle épinière intacte retire sa patte pincée. Que montre cette expérience ?`,
    [r`Que le réflexe est conscient`, r`Que le centre du réflexe est le cerveau`, r`Que le réflexe ne dépend pas du cerveau et qu'il est inconscient`, r`Que la patte n'a pas de récepteurs`], 2,
    r`Sans cerveau, le réflexe persiste : son centre est la moelle épinière. Il est inconscient et involontaire.`),
  q('1re_inne_03', INNE, r`Chez une grenouille spinale, on détruit la moelle épinière : le réflexe disparaît. Quel organe du réflexe a-t-on mis en évidence ?`,
    [r`Le récepteur`, r`Le conducteur`, r`Le centre nerveux`, r`L'effecteur`], 2,
    r`Éther sur la peau : récepteur ; section du nerf : conducteur ; destruction de la moelle : centre nerveux ; contraction du muscle : effecteur.`),
  q('1re_inne_04', INNE, r`Laquelle de ces caractéristiques N'EST PAS celle d'un réflexe inné ?`,
    [r`Il est rapide et automatique`, r`Il est stéréotypé`, r`Il est présent dès la naissance`, r`Il s'acquiert par un apprentissage`], 3,
    r`Le réflexe inné est rapide, automatique, inéluctable, stéréotypé, présent dès la naissance. S'acquérir par apprentissage, c'est le propre du réflexe conditionnel.`),

  // ── Fonctions des gonades (1re D) ──
  q('1re_gon_01', GON, r`On castre un jeune animal mâle, puis on lui injecte des extraits de testicules. Ses caractères sexuels se maintiennent, mais il reste stérile. Que montre cette expérience ?`,
    [r`Que le testicule n'a qu'un rôle exocrine`, r`Que le testicule a un rôle endocrine (hormone) en plus de la production de gamètes`, r`Que les extraits produisent des spermatozoïdes`, r`Que la castration n'a aucun effet`], 1,
    r`Les extraits remplacent l'hormone (testostérone) : rôle endocrine. Mais ils ne refont pas de gamètes : le rôle exocrine (spermatozoïdes) est perdu.`),
  q('1re_gon_02', GON, r`Dans le testicule, quelles cellules sécrètent la testostérone ?`,
    [r`Les cellules de Sertoli`, r`Les cellules de Leydig, situées entre les tubes séminifères`, r`Les spermatogonies`, r`Les spermatides`], 1,
    r`Les cellules de Leydig (interstitielles), entre les tubes, sécrètent la testostérone. Les cellules de Sertoli, dans les tubes, nourrissent les cellules de la lignée germinale.`),
  q('1re_gon_03', GON, r`Quelle structure de l'ovaire sécrète la progestérone ?`,
    [r`Le follicule primordial`, r`Le corps jaune`, r`Le follicule primaire`, r`L'ovocyte`], 1,
    r`Après la libération de l'ovocyte, le follicule mûr devient le corps jaune, qui sécrète la progestérone. Les œstrogènes viennent des follicules.`),
  q('1re_gon_04', GON, r`Dans un tube séminifère, quel est l'ordre des cellules de la paroi vers la lumière ?`,
    [r`Spermatozoïde, spermatide, spermatocyte, spermatogonie`, r`Spermatogonie, spermatocyte I, spermatocyte II, spermatide, spermatozoïde`, r`Spermatocyte I, spermatogonie, spermatide, spermatozoïde`, r`Spermatide, spermatogonie, spermatozoïde`], 1,
    r`Les cellules mûrissent en allant vers la lumière du tube : spermatogonie, spermatocyte I, spermatocyte II, spermatide, puis spermatozoïde libéré dans la lumière.`),

  // ── Gamétogenèse (1re D) ──
  q('1re_gam_01', GAM, r`Combien de spermatozoïdes donne un spermatocyte I, et combien d'ovules donne un ovocyte I ?`,
    [r`$4$ spermatozoïdes ; $4$ ovules`, r`$4$ spermatozoïdes ; $1$ ovule et des globules polaires`, r`$2$ spermatozoïdes ; $1$ ovule`, r`$1$ spermatozoïde ; $1$ ovule`], 1,
    r`La méiose donne quatre cellules. Chez le mâle, ce sont quatre spermatozoïdes ; chez la femelle, un seul ovule, les autres cellules étant des globules polaires.`),
  q('1re_gam_02', GAM, r`Une cellule humaine a $2n = 46$ chromosomes. Combien en a un spermatozoïde ?`,
    [r`$46$`, r`$23$`, r`$92$`, r`$22$`], 1,
    r`La méiose fait passer du diploïde ($2n = 46$) à l'haploïde ($n = 23$).`),
  q('1re_gam_03', GAM, r`Au cours de quelle division de la méiose les chromosomes homologues se séparent-ils ?`,
    [r`La première division (réductionnelle)`, r`La deuxième division (équationnelle)`, r`La mitose qui précède`, r`La fécondation`], 0,
    r`Première division : les homologues se séparent sans clivage des centromères (division réductionnelle). Deuxième division : les chromatides se séparent après clivage des centromères.`),
  q('1re_gam_04', GAM, r`Le brassage INTRACHROMOSOMIQUE est dû :`,
    [r`à la disposition au hasard des chromosomes à la métaphase I`, r`aux crossing-over, échanges de segments entre chromosomes homologues`, r`à la fécondation`, r`à la mitose`], 1,
    r`Intra : crossing-over entre chromatides de chromosomes homologues (prophase I). Inter : répartition aléatoire des chromosomes entiers à la métaphase I.`),
  q('1re_gam_05', GAM, r`Vrai ou faux : l'ovogenèse, comme la spermatogenèse, se déroule en continu à partir de la puberté.`,
    VF, 1,
    r`Faux : l'ovogenèse commence avant la naissance, s'arrête (repos), puis reprend à la puberté : elle est discontinue. La spermatogenèse, elle, est continue depuis la puberté.`),
  q('1re_gam_06', GAM, r`Une non-disjonction des chromosomes pendant la méiose produit :`,
    [r`des anomalies de structure, comme une délétion`, r`des gamètes au nombre de chromosomes anormal`, r`des gamètes toujours normaux`, r`une mitose`], 1,
    r`Non-disjonction : deux chromosomes partent du même côté, d'où des gamètes avec un chromosome en trop ou en moins (anomalie de nombre). Délétion et translocation sont des anomalies de structure.`),
];

export default items;
