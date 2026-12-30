/** « En simple », physique-chimie de Terminale C et D. */
import type { SimpleBank } from './index';
import { bars, chapter, curve, layers, path, plot, s } from './draw';

const C = 'terminale_c_chimie_';
const P = 'terminale_c_physique_';

/** pH d'un acide fort, puis d'un acide faible (pKa = 4,8), dosé par une base forte : même concentration 0,1 mol/L, 10 mL. */
const STRONG = { color: 'blue' as const, label: 'acide fort', pieces: [{ expr: '1-ln((10-x)/(10+x))/2.303', from: 0, to: 9.99 }, { expr: '13+ln((x-10)/(x+10))/2.303', from: 10.01, to: 20 }] };
const WEAK = { color: 'violet' as const, label: 'acide faible', pieces: [{ expr: '4.8+ln(x/(10-x))/2.303', from: 0.13, to: 9.98 }, { expr: '13+ln((x-10)/(x+10))/2.303', from: 10.02, to: 20 }] };

export const terminalePc: SimpleBank = {
  // ------------------------------------------------------------ Chimie
  ...chapter(`${C}l01_alcools`, {
    '01': [s`Un alcool, c’est une chaîne de carbones avec une poignée : le groupe –OH. Presque tout ce qu’il sait faire vient de cette poignée.
Son nom finit par « ol », comme éthanol.`],
    '02': [s`Trouve le carbone qui porte –OH, puis compte ses voisins carbone.
Un seul (ou aucun) : alcool primaire. Deux : secondaire. Trois : tertiaire.`,
      path('Compte les voisins', 'On compte autour du carbone qui porte –OH.', [['0 ou 1 voisin carbone', 'alcool primaire'], ['2 voisins', 'alcool secondaire', 'violet'], ['3 voisins', 'alcool tertiaire', 'orange']])],
    '03': [s`Deux routes mènent à un alcool : ajouter de l’eau à un alcène, ou laisser fermenter du sucre, comme pour le vin de palme.`],
    '04': [s`Le sodium arrache l’hydrogène de la poignée. La chaleur et un acide font partir une molécule d’eau. Le feu, lui, brûle tout : il reste du dioxyde de carbone et de l’eau.`],
    '05': [s`« Ménagée » veut dire en douceur : la chaîne de carbones reste entière.
Un alcool primaire devient aldéhyde, puis acide. Un secondaire devient cétone et s’arrête là. Un tertiaire ne bouge pas.`,
      path('Ce que devient chaque alcool', 'Le produit obtenu te donne la classe de l’alcool.', [['Primaire', 'aldéhyde, puis acide carboxylique'], ['Secondaire', 'cétone', 'violet'], ['Tertiaire', 'rien ne se passe', 'orange']])],
    '06': [s`Tu mènes une enquête, et chaque test élimine des suspects. La masse molaire donne la formule, l’oxydation donne la classe. À la fin, il ne reste qu’un nom.`],
  }),
  ...chapter(`${C}l02_carbonyles`, {
    '01': [s`Un carbone et un oxygène tenus par une double liaison : voilà le groupe carbonyle, C=O.
Au bout de la chaîne : c’est un aldéhyde. À l’intérieur : c’est une cétone.`],
    '02': [s`La fin du nom dit tout : « al » pour un aldéhyde, « one » pour une cétone.
Pour la cétone, un chiffre dit où se trouve le C=O.`],
    '03': [s`La 2,4-DNPH est un détecteur : un précipité jaune orangé apparaît dès qu’il y a un C=O.
Elle répond « il y en a un ». Elle ne dit pas si c’est un aldéhyde ou une cétone.`],
    '04': [s`Un aldéhyde s’oxyde facilement, une cétone non. Voilà toute la différence.
Avec un aldéhyde, la liqueur de Fehling donne un précipité rouge brique, et le réactif de Tollens un miroir d’argent. Avec une cétone, rien.`,
      path('Deux questions, dans cet ordre', 'La première dit s’il y a un C=O. La deuxième dit lequel.', [['2,4-DNPH', 'précipité jaune orangé : il y a un C=O'], ['Fehling ou Tollens : ça réagit', 'aldéhyde', 'green'], ['Fehling ou Tollens : rien', 'cétone', 'orange']])],
    '05': [s`Équilibrer, c’est tenir des comptes justes. L’aldéhyde perd des électrons, l’autre réactif les gagne.
Les électrons ne disparaissent pas : autant donnés, autant reçus.`],
    '06': [s`Pose tes questions dans l’ordre : y a-t-il un C=O ? est-ce un aldéhyde ? combien de carbones ?
Chaque réponse raccourcit la liste des suspects.`],
  }),
  ...chapter(`${C}l03_amines`, {
    '01': [s`Prends l’ammoniac, NH₃. Remplace un de ses hydrogènes par une chaîne de carbones : voilà une amine.`],
    '02': [s`Compte combien d’hydrogènes de l’ammoniac ont été remplacés. Un : primaire. Deux : secondaire. Trois : tertiaire.
Attention : ici on compte autour de l’azote, pas autour d’un carbone comme pour les alcools.`],
    '03': [s`Le nom dit la chaîne, puis « amine ». Les petits groupes accrochés à l’azote se placent devant, avec la lettre N.`],
    '04': [s`L’azote garde deux électrons libres, comme une main tendue. Elle attrape un ion H⁺ : l’amine est donc une base.`],
    '05': [s`Cette même main tendue attrape aussi un carbone : on dit que l’amine est nucléophile.
Chaque attaque accroche une chaîne de plus à l’azote.`],
    '06': [s`On fait réagir l’amine avec un acide dont on connaît la quantité. La quantité donne la masse molaire, et la masse molaire donne la formule.`],
  }),
  ...chapter(`${C}l04_acides_carboxyliques`, {
    '01': [s`C’est la famille de l’acide du vinaigre. Son groupe –COOH peut lâcher un ion H⁺ dans l’eau : c’est ce qui le rend acide.`],
    '02': [s`Prends l’acide et remplace son –OH par un chlore. Le chlorure d’acyle est très pressé : il réagit vite et complètement.`],
    '03': [s`Deux molécules d’acide se collent en perdant une molécule d’eau : « anhydride » veut dire « sans eau ».
Il réagit bien, mais moins violemment que le chlorure d’acyle.`],
    '04': [s`Un acide et une amine se donnent la main, et de l’eau s’en va : c’est un amide.
Cette liaison est solide : c’est elle qui tient les protéines de ton corps.`],
    '05': [s`Un acide et un alcool donnent un ester, qui sent souvent le fruit, et de l’eau. Mais l’eau défait l’ester : les deux réactions s’équilibrent avant la fin.
Avec un chlorure d’acyle, pas d’eau : la réaction va jusqu’au bout, et vite.`,
      plot('Deux routes vers l’ester', 'Avec l’acide, on s’arrête vers 67 %. Avec le chlorure d’acyle, on arrive à 100 %.', [0, 8, 0, 110, 1, 20], [curve('67(1-exp(-0.6x))', 'blue', 'avec l’acide'), curve('100(1-exp(-2.5x))', 'green', 'avec le chlorure')], { xLabel: 'temps', yLabel: '%' })],
    '06': [s`Un ester, c’est un acide et un alcool accrochés. Coupe-le avec de l’eau, reconnais les deux morceaux, et tu connais l’ester.`],
  }),
  ...chapter(`${C}l05_savon`, {
    '01': [s`Un ester et de la soude : l’ester se coupe en deux, pour de bon. Il reste un alcool et un sel de l’acide.
Cette réaction est lente, mais totale : elle ne revient pas en arrière.`],
    '02': [s`Une huile ou une graisse est un glycérol avec trois longues chaînes accrochées, comme une fourchette à trois dents.`],
    '03': [s`Trois dents, donc trois soudes pour les couper. On obtient un glycérol et trois molécules de savon.`],
    '04': [s`On chauffe longtemps l’huile et la soude, avec un peu d’alcool pour les mélanger. Puis on verse dans de l’eau très salée.
Le savon ne se dissout pas dans l’eau salée : il se rassemble, et on le récupère.`,
      path('Fabriquer un savon', 'Le sel sert à faire sortir le savon de l’eau.', [['Huile + soude + alcool', 'on mélange'], ['Chauffage à reflux', 'longtemps, sans perdre de vapeur', 'orange'], ['Eau très salée', 'le relargage', 'violet'], ['On filtre', 'le savon est là', 'green']])],
  }),
  ...chapter(`${C}l06_ph`, {
    '01': [s`Même dans l’eau pure, quelques molécules se séparent en H₃O⁺ et OH⁻. Il y en a très peu, et leur produit reste toujours le même.
Quand l’un augmente, l’autre diminue, comme les deux bras d’une balance.`],
    '02': [s`Une concentration, c’est une quantité par litre. Deux sucres dans un verre ou deux sucres dans un seau : même quantité, concentration différente.`],
    '03': [s`Une solution n’est jamais chargée. Compte toutes les charges plus, puis toutes les charges moins : tu trouves le même total.
Attention : un ion 2+ compte deux fois.`],
    '04': [s`Le pH compte les zéros de la concentration en H₃O⁺. pH 3, c’est dix fois plus acide que pH 4, et cent fois plus que pH 5.
Petit pH : très acide.`,
      bars('Le pH de quelques liquides', 'Au milieu, 7 : l’eau pure, à 25 °C.', [['Citron', 2, 'orange'], ['Vinaigre', 3, 'orange'], ['Eau pure', 7, 'green'], ['Eau de savon', 10], ['Soude', 13]])],
    '05': [s`À 25 °C, 7 est la frontière. En dessous : acide. Au-dessus : basique. Pile 7 : neutre.`],
    '06': [s`Quand un sel se dissout, il se sépare en ions. Lis sa formule pour savoir combien : Na₂SO₄ donne deux ions Na⁺ pour un seul SO₄²⁻.`],
  }),
  ...chapter(`${C}l07_acide_fort_base_forte`, {
    '01': [s`Dans l’eau, chaque molécule de HCl donne son H⁺. Il n’en reste plus une seule entière : la réaction est totale.`],
    '02': [s`« Fort » veut dire total. Pas dangereux, pas concentré.
Un acide fort donne tous ses H⁺, même s’il y en a très peu dans la bouteille.`],
    '03': [s`Chaque molécule donne un H₃O⁺ : il y a donc autant de H₃O⁺ que d’acide versé, et $pH = -\log C$.
Avec $C = 10^{-2}$ mol/L, le pH vaut 2.`],
    '04': [s`La soude fait la même chose de l’autre côté : elle lâche tous ses OH⁻ dans l’eau. C’est une base forte.`],
    '05': [s`Il y a autant de OH⁻ que de base versée. Le pH se trouve en partant de 14 : $pH = 14 + \log C$, à 25 °C.`],
    '06': [s`Diluer dix fois un acide fort, c’est ajouter 1 à son pH.
Pour un mélange : additionne les quantités, puis divise par le volume total.`,
      bars('Diluer un acide fort', 'À chaque dilution par 10, le pH monte de 1.', [['Départ', 2, 'orange'], ['Dilué 10 fois', 3], ['Dilué 100 fois', 4], ['Dilué 1 000 fois', 5]])],
  }),
  ...chapter(`${C}l08_acide_faible_base_faible`, {
    '01': [s`L’acide du vinaigre est timide : sur cent molécules, une seule environ donne son H⁺. Les autres restent entières.
À la même concentration, son pH est donc plus grand que celui d’un acide fort.`,
      bars('Combien donnent leur H⁺, sur 100 ?', 'Pour une solution à 0,1 mol/L.', [['Acide fort', 100, 'orange'], ['Acide éthanoïque', 1.3, 'blue']])],
    '02': [s`Le pH te donne H₃O⁺. L’électroneutralité te donne l’ion éthanoate. Ce qui manque pour arriver à C, c’est l’acide resté entier.
Toujours dans cet ordre.`],
    '03': [s`Le coefficient d’ionisation est la part des molécules qui ont réagi.
Plus tu dilues, plus cette part grandit : l’acide faible devient moins timide.`],
    '04': [s`L’ion éthanoate, lui, reprend quelques H⁺ à l’eau et laisse des OH⁻. C’est une base, mais une base timide.`],
    '05': [s`C’est la même enquête, de l’autre côté : le pH te donne OH⁻, puis l’électroneutralité et la conservation te donnent le reste.`],
    '06': [s`L’aller et le retour se font en même temps, à la même vitesse. Rien ne semble changer : c’est l’équilibre.
Comme une salle où il entre autant de monde qu’il en sort.`],
  }),
  ...chapter(`${C}l09_couple_acide_base`, {
    '01': [s`Un acide donne un H⁺, une base le prend. Quand l’acide a donné, il devient une base : les deux forment un couple.`],
    '02': [s`Le $K_a$ mesure combien l’acide lâche facilement son H⁺.
Grand $K_a$, petit $pK_a$ : acide plus fort.`],
    '03': [s`Quand il y a autant d’acide que de base, $pH = pK_a$. C’est un point facile à repérer, et c’est comme ça qu’on mesure le $pK_a$.`],
    '04': [s`En dessous du $pK_a$, l’acide est majoritaire. Au-dessus, c’est la base.
Un indicateur coloré est un couple dont les deux formes n’ont pas la même couleur.`,
      plot('Qui est majoritaire ?', 'Au croisement, pH = pKa : moitié-moitié. Ici, pKa = 4,8.', [0, 10, 0, 100, 1, 20], [curve('100/(1+exp(2.303(x-4.8)))', 'orange', 'acide'), curve('100/(1+exp(-2.303(x-4.8)))', 'blue', 'base')], { xLabel: 'pH', yLabel: '%', verticalLines: [{ x: 4.8, label: 'pKa', color: 'slate' }] })],
    '05': [s`Compare les $pK_a$. Pour un acide : plus il est petit, plus l’acide est fort. Pour une base : plus il est grand, plus la base est forte.`],
    '06': [s`On range tous les couples sur une échelle de $pK_a$.
Un acide réagit bien avec la base d’un couple qui a un $pK_a$ plus grand que le sien.`],
  }),
  ...chapter(`${C}l10_reactions_acidobasiques`, {
    '01': [s`Un H₃O⁺ rencontre un OH⁻ : ensemble, ils font de l’eau. C’est rapide, total, et ça chauffe.`],
    '02': [s`À l’équivalence, il n’y a plus ni trop d’acide ni trop de base : juste ce qu’il faut.
Avec un acide fort et une base forte, le pH vaut alors 7, et la courbe saute d’un coup.`,
      plot('Le saut de pH', 'À 10 mL, tout l’acide a réagi : pH = 7.', [0, 20, 0, 14, 2, 1], [STRONG], { xLabel: 'mL versés', yLabel: 'pH', points: [{ x: 10, y: 7, label: 'E', color: 'orange' }] })],
    '03': [s`Un acide faible résiste : le pH part de plus haut et monte plus doucement. À l’équivalence, il reste une base faible : le pH dépasse 7.`,
      plot('Acide fort, acide faible', 'La courbe violette saute moins haut, et son équivalence est au-dessus de 7.', [0, 20, 0, 14, 2, 1], [STRONG, WEAK], { xLabel: 'mL versés', yLabel: 'pH' })],
    '04': [s`À mi-chemin de l’équivalence, la moitié de l’acide est devenue base : il y a autant de l’un que de l’autre. Donc $pH = pK_a$, sans calcul.`,
      plot('À mi-chemin', 'L’équivalence est à 10 mL. À 5 mL, on lit directement le pKa.', [0, 20, 0, 14, 2, 1], [WEAK], { xLabel: 'mL versés', yLabel: 'pH', points: [{ x: 5, y: 4.8, label: 'pH = pKa', color: 'orange' }] })],
    '05': [s`Un tampon est un amortisseur. Tu verses un peu d’acide ou un peu de base, et le pH bouge à peine : il a de quoi répondre des deux côtés.
Ton sang en contient.`],
    '06': [s`Pour fabriquer un tampon : un acide faible et sa base, à parts égales. Le pH est alors celui du $pK_a$.
On choisit donc un couple dont le $pK_a$ est proche du pH voulu.`],
  }),
  ...chapter(`${C}l11_dosage`, {
    '01': [s`Tu veux savoir combien il y a d’acide dans un verre. Tu ajoutes, goutte à goutte, une base dont tu connais la concentration, jusqu’à ce que tout l’acide ait réagi.
Le volume versé te donne la réponse.`],
    '02': [s`L’indicateur change de couleur quand tout l’acide a réagi. Tu fermes le robinet, tu lis le volume, puis tu écris $C_a V_a = C_b V_b$.`],
    '03': [s`L’indicateur doit changer de couleur pendant le saut de pH. Trop tôt ou trop tard, et ton volume est faux.`],
    '04': [s`À l’équivalence, les quantités sont égales, mais le volume a grandi.
Divise par le volume total, pas par celui du départ.`],
    '05': [s`Au lieu de guetter une couleur, tu mesures le pH à chaque ajout et tu dessines la courbe. Le grand saut, c’est l’équivalence.`,
      plot('Lire la courbe', 'Le saut donne l’équivalence ; à la moitié du volume, on lit le pKa.', [0, 20, 0, 14, 2, 1], [WEAK], { xLabel: 'mL versés', yLabel: 'pH', verticalLines: [{ x: 10, label: 'équivalence', color: 'orange' }, { x: 5, label: 'moitié', color: 'green' }] })],
    '06': [s`Le vinaigre du commerce est trop concentré : on le dilue, on le dose, puis on remonte à la vraie concentration.
N’oublie pas de multiplier par la dilution.`],
  }),
  ...chapter(`${C}l12_acides_alpha_amines`, {
    '01': [s`Un acide α-aminé a deux mains sur le même carbone : une main acide, –COOH, et une main basique, –NH₂.`],
    '02': [s`Ses deux mains se serrent l’une l’autre : l’acide donne son H⁺ à l’amine. La molécule porte alors un plus et un moins : c’est le zwitterion.`],
    '03': [s`La main acide de l’un attrape la main amine de l’autre, une molécule d’eau s’en va : c’est la liaison peptidique.
Une longue file qui se tient la main, c’est une protéine.`],
    '05': [s`Encore une enquête : la masse molaire donne la formule, la formule donne le groupe R, et R donne le nom.`],
    '06': [s`Chaque acide aminé a deux mains, et ils peuvent s’accrocher dans n’importe quel ordre.
On bloque donc les mains dont on ne veut pas, on accroche les autres, puis on libère tout.`],
  }),

  // ------------------------------------------------------------ Physique
  ...chapter(`${P}l01_cinematique`, {
    '01': [s`Dans un car, tu es immobile pour la personne assise à côté, et tu fonces pour quelqu’un au bord de la route.
Avant de parler de mouvement, dis toujours : par rapport à quoi ?`],
    '02': [s`Le vecteur-position dit où tu es. Le vecteur-vitesse dit où tu vas, et à quelle allure.
Il est toujours couché sur la route, dans le sens du mouvement : tangent à la trajectoire.`],
    '03': [s`Accélérer, ce n’est pas seulement aller plus vite. Dans un virage, même à allure constante, il y a une accélération vers l’intérieur du virage.
La base de Frenet sépare les deux : une part le long de la route, une part vers l’intérieur.`],
    '04': [s`Vitesse constante : la même distance à chaque seconde, et la courbe de x est une droite.
Vitesse qui augmente régulièrement : un peu plus de distance à chaque seconde, et la courbe se redresse.`,
      plot('Deux façons d’avancer', 'Bleu : uniforme. Orange : uniformément accéléré.', [0, 6, 0, 14, 1, 2], [curve('2x', 'blue', 'uniforme'), curve('0.4x^2', 'orange', 'accéléré')], { xLabel: 't', yLabel: 'x' })],
    '05': [s`Fais tourner une pierre au bout d’une corde : sa vitesse garde la même valeur, mais change sans cesse de direction.
Il faut donc une accélération, toujours dirigée vers ta main : vers le centre.`],
    '06': [s`La police part en retard mais accélère ; l’autre voiture roule à vitesse constante. Au moment du rattrapage, les deux sont au même endroit.
Écris $x_1 = x_2$ et résous.`,
      plot('Le rattrapage', 'Au croisement des deux courbes, les voitures sont au même endroit au même moment.', [0, 6, 0, 14, 1, 2], [curve('2x', 'blue', 'voiture'), curve('0.5x^2', 'orange', 'police')], { xLabel: 't', yLabel: 'x', points: [{ x: 4, y: 8, label: 'rattrapée', color: 'violet' }] })],
  }),
  ...chapter(`${P}l02_centre_inertie`, {
    '01': [s`Dans un car qui freine, ton corps part en avant alors que personne ne te pousse. Le car qui freine n’est pas un bon endroit pour appliquer les lois de Newton.
Un référentiel galiléen est un endroit où cela n’arrive pas.`],
    '02': [s`Pousse un chariot vide : il part vite. Pousse-le plein, avec la même force : il part lentement.
C’est $\sum \vec F = m \vec a$ : plus la masse est grande, plus il faut de force pour la même accélération.`],
    '03': [s`L’énergie cinétique est un compte. Les forces qui poussent y versent, celles qui freinent y retirent.
Le changement du compte est la somme de tous les travaux.`],
    '04': [s`Sur une pente bien lisse, une partie seulement du poids te fait descendre : $mg\sin\alpha$. Plus c’est raide, plus tu accélères.
Et la masse disparaît du calcul : lourd ou léger, même accélération.`,
      plot('Plus c’est raide, plus ça accélère', 'L’accélération a = g·sin α, pour une pente de 0 à 90°.', [0, 90, 0, 12, 15, 2], [curve('9.8sin(0.01745x)', 'blue')], { xLabel: 'α (°)', yLabel: 'a' })],
    '05': [s`Avec des frottements, c’est comme si quelqu’un te retenait par le maillot pendant la descente.
Tu enlèves cette force à celle qui te fait descendre : tu accélères moins, ou pas du tout.`],
    '06': [s`Découpe la piste en morceaux : la pente, le plat, le demi-cercle. À chaque morceau, écris le bilan d’énergie.
La vitesse à la sortie d’un morceau est la vitesse à l’entrée du suivant.`],
  }),
  ...chapter(`${P}l04_champs_g_e`, {
    '01': [s`Un champ uniforme est comme un vent régulier : partout la même direction, le même sens, la même force.
Près du sol, la pesanteur est comme ça.`],
    '02': [s`Une fois lancé, le ballon n’a plus que son poids. Vers l’avant, rien ne le pousse ni ne le freine : vitesse constante.
Vers le haut, la pesanteur le freine, puis le ramène.`],
    '03': [s`Avancer régulièrement et tomber en même temps : les deux ensemble dessinent une parabole.
Au point le plus haut, la flèche, la vitesse verticale vaut 0. La portée est la distance où le ballon retombe.`,
      plot('Le trajet du ballon', 'Le sommet est exactement au milieu de la portée.', [0, 11, 0, 4], [curve('x-0.1x^2', 'blue', undefined, 0, 10)], { points: [{ x: 5, y: 2.5, label: 'la flèche', color: 'orange' }, { x: 10, y: 0, label: 'la portée', color: 'green' }] })],
    '04': [s`Entre une plaque positive et une plaque négative, une charge est poussée partout pareil.
Une charge positive va dans le sens du champ ; un électron va dans l’autre sens.`],
    '05': [s`C’est le ballon, avec la force électrique à la place du poids. La particule avance à vitesse constante et se fait dévier : encore une parabole.`],
    '06': [s`À la sortie des plaques, plus aucune force : la particule file tout droit jusqu’à l’écran.
Plus la tension est grande, plus le point se déplace. C’est l’oscilloscope.`],
  }),
  ...chapter(`${P}l05_oscillations`, {
    '01': [s`Une balançoire refait toujours le même aller-retour. Sa durée, c’est la période. Le nombre d’allers-retours en une seconde, c’est la fréquence.
L’une est l’inverse de l’autre.`,
      plot('Un aller-retour', 'Entre deux sommets, il s’écoule une période : ici 4 secondes.', [0, 9, -3, 3], [curve('2cos(1.5708x)', 'blue')], { xLabel: 't', verticalLines: [{ x: 4, label: 'T', color: 'orange' }] })],
    '02': [s`Plus tu tires un ressort, plus il te ramène fort. Cette force ramène toujours vers le milieu.
Elle donne l’équation $\ddot x + \frac{k}{m}x = 0$ : un va-et-vient sans fin.`],
    '03': [s`La solution est une sinusoïde avec trois réglages : jusqu’où elle va (l’amplitude), à quelle cadence (la pulsation), et où elle est au départ (la phase).`,
      plot('Changer un réglage', 'Même cadence, deux amplitudes.', [0, 9, -3, 3], [curve('2.5cos(1.5x)', 'blue', 'grande amplitude'), curve('cos(1.5x)', 'orange', 'petite')], { xLabel: 't' })],
    '04': [s`Au milieu, l’objet passe à toute vitesse. Aux extrémités, il s’arrête un instant pour faire demi-tour.
Quand l’écart est le plus grand, la vitesse est nulle.`,
      plot('Position et vitesse', 'Quand la position est au sommet, la vitesse passe par 0.', [0, 9, -3, 3], [curve('2cos(x)', 'blue', 'position'), curve('-2sin(x)', 'orange', 'vitesse')], { xLabel: 't' })],
    '05': [s`Ressort étiré : l’énergie est en réserve. Au milieu : elle est devenue de la vitesse.
Elle passe de l’une à l’autre sans se perdre : le total reste le même.`,
      plot('L’énergie change de poche', 'Quand l’une monte, l’autre descend. Leur somme (en vert) ne bouge pas.', [0, 9, 0, 5], [curve('2+2cos(2x)', 'blue', 'du ressort'), curve('2-2cos(2x)', 'orange', 'de la vitesse')], { xLabel: 't', horizontalLines: [{ y: 4, label: 'total', color: 'green' }] })],
    '06': [s`Dans la vraie vie, les frottements prennent un peu d’énergie à chaque tour : les allers-retours rapetissent.
Une bonne suspension de voiture s’arrête presque tout de suite.`,
      plot('Les allers-retours rapetissent', 'L’amplitude diminue, à cause des frottements.', [0, 9, -3, 3], [curve('2.5exp(-0.35x)cos(3x)', 'blue')], { xLabel: 't' })],
  }),
  ...chapter(`${P}l06_champ_magnetique`, {
    '01': [s`Deux pôles pareils se repoussent, deux pôles différents s’attirent.
Et un courant électrique fait tourner une boussole : il se comporte comme un aimant.`],
    '02': [s`Autour d’un aimant, une boussole tourne : il y a quelque chose dans l’espace, c’est le champ.
La boussole donne sa direction et son sens ; le teslamètre donne sa valeur.`],
    '03': [s`Saupoudre de la limaille de fer : elle dessine des lignes. À l’extérieur de l’aimant, elles vont du Nord vers le Sud.
Là où elles sont serrées, le champ est fort.`],
    '04': [s`Enroule un fil en spirale et fais passer un courant : la bobine devient un aimant droit. À l’intérieur, le champ est partout le même.`],
    '05': [s`Plus de spires par mètre, ou plus de courant : le champ grandit d’autant. Double le courant, tu doubles B.`,
      plot('B suit le courant', 'Une droite qui passe par l’origine : B est proportionnel à I.', [0, 5, 0, 5], [curve('0.9x', 'blue')], { xLabel: 'I (A)', yLabel: 'B (mT)' })],
    '06': [s`Deux champs au même endroit s’ajoutent comme deux forces : avec des flèches, bout à bout. La boussole suit la somme.`],
  }),
  ...chapter(`${P}l08_loi_laplace`, {
    '01': [s`Un fil où passe un courant, posé près d’un aimant : le fil saute. Le champ magnétique pousse les conducteurs traversés par un courant.
C’est ce qui fait tourner les moteurs.`],
    '02': [s`Trois directions, trois doigts de la main droite : le courant, le champ, la force. La force est toujours perpendiculaire aux deux autres.`],
    '03': [s`Plus de courant, un fil plus long, un champ plus fort : la force grandit.
Mais si le fil est couché le long du champ, plus rien : $\sin 0 = 0$.`,
      plot('L’angle compte', 'La force est la plus grande à 90°, et nulle à 0° ou 180°.', [0, 180, 0, 5, 30, 1], [curve('4sin(0.01745x)', 'blue')], { xLabel: 'α (°)', yLabel: 'F', points: [{ x: 90, y: 4, label: 'maximum', color: 'orange' }] })],
    '04': [s`D’un côté de la balance, l’aimant pousse le fil. De l’autre, on pose des masses jusqu’à l’équilibre.
Les masses donnent la force, et la force donne le champ.`],
    '05': [s`Roue de Barlow : la force pousse un disque, qui tourne. Haut-parleur : le courant change de sens sans arrêt, la membrane avance et recule, et tu entends un son.`],
    '06': [s`Un morceau de métal qui bouge dans un champ fabrique lui-même des courants, et ces courants le freinent. C’est le frein des gros camions.`],
  }),
  ...chapter(`${P}l09_induction`, {
    '01': [s`Le flux, c’est la quantité de champ qui traverse un cadre. Comme la pluie dans un seau : debout, il se remplit ; couché, rien n’y entre.`,
      plot('Le cadre tourne', 'Face au champ, le flux est maximal. De profil (90°), il est nul.', [0, 180, -5, 5, 30, 1], [curve('4cos(0.01745x)', 'blue')], { xLabel: 'angle (°)', yLabel: 'flux' })],
    '02': [s`Un aimant immobile dans une bobine : rien. Dès qu’il bouge, un courant apparaît.
Ce n’est pas l’aimant qui compte : c’est le changement.`],
    '03': [s`Lenz : le courant induit s’oppose toujours au changement. Tu approches l’aimant, il le repousse ; tu l’éloignes, il le retient.
Faraday : plus le changement est rapide, plus la tension est forte.`],
    '04': [s`Circuit fermé : la tension induite fait passer un courant. Circuit ouvert : il y a bien une tension, mais aucun courant, comme une pile que rien ne relie.`],
    '05': [s`Deux bobines sur le même fer. La première fait varier le flux, la deuxième le reçoit et fabrique une tension.
Deux fois plus de spires à la sortie : deux fois plus de tension.`],
    '06': [s`Fais tourner un aimant devant une bobine : le flux monte et descend, donc la tension aussi. C’est l’alternateur d’un barrage ou d’une voiture.`,
      plot('La tension d’un alternateur', 'Elle change de signe à chaque demi-tour.', [0, 9, -3, 3], [curve('2.5sin(1.5x)', 'blue')], { xLabel: 't', yLabel: 'e' })],
  }),
  ...chapter(`${P}l10_auto_induction`, {
    '01': [s`Une bobine n’aime pas les changements. Tu fermes l’interrupteur : la lampe placée après la bobine s’allume en retard.`,
      plot('La lampe en retard', 'Sans bobine, le courant est là tout de suite. Avec la bobine, il arrive peu à peu.', [0, 8, 0, 5], [curve('4(1-exp(-0.8x))', 'blue', 'avec bobine')], { xLabel: 't', yLabel: 'i', horizontalLines: [{ y: 4, label: 'sans bobine', color: 'orange' }] })],
    '02': [s`L’inductance L mesure combien la bobine résiste au changement. Beaucoup de spires ou un noyau de fer : grand L, grand retard.`],
    '03': [s`Quand le courant change, la bobine crée une tension qui s’y oppose : $e = -L\frac{di}{dt}$. Courant constant : plus rien.`],
    '04': [s`Aux bornes d’une bobine, il y a deux parts : celle du fil, $ri$, et celle du changement, $L\frac{di}{dt}$. La deuxième n’existe que quand le courant varie.`],
    '05': [s`La bobine garde de l’énergie, comme un volant qui tourne. Double le courant : quatre fois plus d’énergie.`,
      plot('L’énergie suit le carré du courant', 'De 2 A à 4 A, on passe de 2 à 8 : quatre fois plus.', [0, 5, 0, 13, 1, 2], [curve('0.5x^2', 'blue')], { xLabel: 'I (A)', yLabel: 'E', points: [{ x: 2, y: 2, color: 'orange' }, { x: 4, y: 8, color: 'orange' }] })],
    '06': [s`Tu ouvres le circuit d’un coup : le courant doit s’arrêter brutalement. La bobine s’y oppose et crée une énorme tension.
D’où l’étincelle : c’est elle qui allume les moteurs à essence.`],
  }),
  ...chapter(`${P}l11_montages`, {
    '01': [s`L’amplificateur idéal a deux règles : aucun courant n’entre dans ses entrées, et ses deux entrées sont au même potentiel.
Avec ces deux phrases, tu fais tous les calculs.`],
    '02': [s`Ce montage répond à une question : à quelle vitesse la tension d’entrée change-t-elle ? Entrée constante : la sortie est nulle.`],
    '03': [s`Un triangle, c’est une montée régulière puis une descente régulière : deux vitesses constantes.
La sortie prend donc deux valeurs : des créneaux.`,
      plot('Du triangle aux créneaux', 'Quand l’entrée monte, la sortie est en bas ; quand elle descend, en haut (signe moins).', [0, 8, -3, 3], [{ color: 'blue', label: 'entrée', pieces: [{ expr: 'x-1', from: 0, to: 2 }, { expr: '3-x', from: 2, to: 4 }, { expr: 'x-5', from: 4, to: 6 }, { expr: '7-x', from: 6, to: 8 }] }, { color: 'orange', label: 'sortie', pieces: [{ expr: '-2', from: 0, to: 2 }, { expr: '2', from: 2, to: 4 }, { expr: '-2', from: 4, to: 6 }, { expr: '2', from: 6, to: 8 }] }], { xLabel: 't' })],
    '04': [s`Celui-ci additionne : il garde la mémoire de tout ce qui est entré, comme un seau qui se remplit.`],
    '05': [s`Une entrée constante remplit le seau à vitesse régulière : la sortie est une droite.
L’entrée change de signe : la droite repart dans l’autre sens. Voilà un triangle.`],
    '06': [s`Condensateur à l’entrée : dérivateur. Condensateur entre l’entrée et la sortie : intégrateur. Regarde où il est, et tu sais tout.`],
  }),
  ...chapter(`${P}l13_rlc`, {
    '01': [s`La tension de la maison fait 50 allers-retours par seconde. Sa valeur efficace est celle du courant continu qui chaufferait autant.
220 V efficaces, c’est 311 V au sommet.`,
      plot('220 V efficaces, 311 V au sommet', 'La ligne orange est la valeur efficace.', [0, 12, -350, 350, 2, 100], [curve('311sin(x)', 'blue')], { xLabel: 't', yLabel: 'u', horizontalLines: [{ y: 220, label: '220 V', color: 'orange' }] })],
    '02': [s`L’impédance Z est la résistance totale du circuit au courant alternatif. Divise la tension efficace par l’intensité efficace : $Z = \frac{U}{I}$.`],
    '03': [s`Dans un circuit RLC, les trois tensions n’atteignent pas leur sommet en même temps. On ne peut donc pas additionner leurs valeurs.
On les met bout à bout, comme des flèches : c’est la construction de Fresnel.`],
    '04': [s`Z réunit la résistance et la différence entre bobine et condensateur, avec le théorème de Pythagore.
φ dit qui est en avance : la tension ou le courant.`],
    '05': [s`La bobine retarde le courant, le condensateur l’avance. Le plus fort des deux donne la nature du circuit. À égalité, ils s’annulent : c’est la résonance.`],
    '06': [s`Sur l’écran, compte les carreaux. La largeur d’un motif donne la période, la hauteur donne la tension, et l’écart entre les deux courbes donne φ.`,
      plot('L’écart entre deux courbes', 'La courbe orange arrive au sommet après la bleue : elle est en retard.', [0, 9, -3, 3], [curve('2.5sin(1.5x)', 'blue', 'tension'), curve('1.5sin(1.5x-0.8)', 'orange', 'courant')], { xLabel: 't' })],
  }),
  ...chapter(`${P}l14_resonance`, {
    '01': [s`Pousse une balançoire au bon rythme : elle monte très haut. Trop vite ou trop lentement : presque rien.
Le circuit fait pareil : à une seule fréquence, l’intensité devient très grande.`,
      plot('Une seule fréquence gagne', 'Le sommet est à la fréquence de résonance N₀.', [0, 4, 0, 6], [curve('5/sqrt(1+6(x-1/x)^2)', 'blue', undefined, 0.1, 4)], { xLabel: 'N / N₀', yLabel: 'I', points: [{ x: 1, y: 5, label: 'résonance', color: 'orange' }] })],
    '02': [s`Cette fréquence dépend de L et de C, pas de R. Change le condensateur, et tu changes de fréquence : c’est comme ça qu’une radio choisit sa station.`],
    '03': [s`À la résonance, la bobine et le condensateur se neutralisent. Il ne reste que R : l’intensité est maximale, et le courant est en phase avec la tension.`],
    '04': [s`La bande passante est la largeur de la colline, prise à la hauteur $\frac{I_0}{\sqrt 2}$. Colline étroite : circuit précis.`,
      plot('La largeur de la colline', 'On coupe à 0,7 fois le sommet, et on mesure la largeur.', [0, 4, 0, 6], [curve('5/sqrt(1+2(x-1/x)^2)', 'blue', undefined, 0.1, 4)], { xLabel: 'N / N₀', yLabel: 'I', horizontalLines: [{ y: 3.54, label: 'I₀/√2', color: 'orange' }], verticalLines: [{ x: 0.707, color: 'green' }, { x: 1.414, color: 'green' }] })],
    '05': [s`Grand facteur de qualité : la colline est pointue, le circuit choisit une seule fréquence. Petit : la colline est plate, il laisse tout passer.`,
      plot('Pointue ou plate', 'Bleu : circuit sélectif. Orange : circuit peu sélectif.', [0, 4, 0, 6], [curve('5/sqrt(1+20(x-1/x)^2)', 'blue', 'grand Q', 0.1, 4), curve('5/sqrt(1+0.7(x-1/x)^2)', 'orange', 'petit Q', 0.1, 4)], { xLabel: 'N / N₀', yLabel: 'I' })],
    '06': [s`À la résonance, la tension aux bornes du condensateur peut dépasser de beaucoup celle du générateur.
Utile dans une radio, dangereux dans une installation.`],
  }),
  ...chapter(`${P}l15_puissance`, {
    '01': [s`La tension et le courant changent à chaque instant, donc la puissance aussi. Parfois, elle devient négative : le circuit rend un peu d’énergie.`],
    '02': [s`En moyenne, ce qui compte, c’est l’accord entre la tension et le courant : $\cos\varphi$.
En phase, toute la puissance passe. Décalés, une partie ne fait que l’aller-retour.`],
    '03': [s`La bobine et le condensateur empruntent de l’énergie, puis la rendent. Seule la résistance la garde et la change en chaleur.`],
    '04': [s`Un mauvais $\cos\varphi$, c’est un camion à moitié vide : il faut plus de voyages, donc plus de courant et plus de pertes dans les fils.
On le relève avec des condensateurs.`],
    '05': [s`Pour transporter la même puissance, on monte la tension : le courant diminue, et les pertes $rI^2$ s’effondrent.
Dix fois plus de tension : cent fois moins de pertes.`,
      bars('Les pertes dans les fils', 'Même puissance transportée, tension multipliée par 10.', [['Tension U', 100, 'orange'], ['Tension 10 U', 1, 'green']])],
    '06': [s`À la résonance, l’intensité est la plus grande, donc la puissance aussi. Aux deux bords de la bande passante, elle est tombée à la moitié.`],
  }),
  ...chapter(`${P}l16_modele_ondulatoire`, {
    '01': [s`Quand la lumière passe par un trou très fin, elle s’étale au lieu de filer droit, comme une vague qui passe une petite ouverture.
C’est le signe que la lumière est une onde.`],
    '02': [s`Plus la fente est fine, plus la tache est large : le contraire de ce qu’on attend. Et plus l’écran est loin, plus tout s’élargit.`,
      plot('Ce qu’on voit sur l’écran', 'Une grande tache au centre, et des petites de chaque côté.', [-4, 4, 0, 5], [{ color: 'blue', pieces: [{ expr: '4(sin(2.5x)/(2.5x))^2', from: -4, to: -0.01 }, { expr: '4(sin(2.5x)/(2.5x))^2', from: 0.01, to: 4 }] }], { xLabel: 'écran', yLabel: 'lumière' })],
    '03': [s`Deux vagues se rencontrent. Sommet sur sommet : elles s’ajoutent, c’est une frange brillante. Sommet sur creux : elles s’annulent, c’est une frange sombre.
De la lumière ajoutée à de la lumière peut donner du noir.`],
    '04': [s`Pour arriver à un point de l’écran, l’un des deux chemins est un peu plus long : c’est la différence de marche. Si elle vaut un nombre entier de longueurs d’onde, c’est brillant.
L’interfrange est la distance entre deux franges brillantes voisines.`,
      plot('Brillant, sombre, brillant…', 'D’un sommet au suivant : un interfrange i.', [-3, 3, 0, 5], [curve('2+2cos(6.2832x)', 'blue')], { xLabel: 'écran', yLabel: 'lumière', verticalLines: [{ x: 0, label: '0', color: 'orange' }, { x: 1, label: 'i', color: 'orange' }] })],
    '05': [s`La radio, le micro-ondes, la lumière, les rayons X : c’est la même chose, une onde électromagnétique. Seule la longueur d’onde change.`,
      layers('La même famille d’ondes', 'De la plus longue à la plus courte.', [['Radio', 'plusieurs mètres', 'slate'], ['Micro-ondes', 'quelques centimètres', 'green'], ['Lumière visible', 'de 400 à 800 nanomètres', 'orange'], ['Rayons X', 'moins d’un nanomètre environ', 'violet']])],
    '06': [s`Une couleur, c’est une longueur d’onde : vers 400 nm, violet ; vers 800 nm, rouge.
Une lumière d’une seule couleur est monochromatique. La lumière blanche les contient toutes.`],
  }),
  ...chapter(`${P}l17_modele_corpusculaire`, {
    '01': [s`Une lumière violette arrache des électrons au métal. Une lumière rouge n’y arrive pas, même très forte.
Ce qui compte, ce n’est pas la quantité de lumière : c’est sa couleur.`],
    '02': [s`La lumière arrive par petits grains : les photons. Un photon violet porte plus d’énergie qu’un photon rouge.
Un seul grain assez fort suffit ; mille grains trop faibles ne font rien.`,
      bars('L’énergie d’un photon (en eV)', 'Plus la longueur d’onde est courte, plus le photon est énergique.', [['Rouge', 1.6, 'orange'], ['Vert', 2.3, 'green'], ['Violet', 3.1, 'violet']])],
    '03': [s`L’énergie d’un atome est un escalier, pas une pente. Il est sur une marche ou sur une autre, jamais entre les deux.`],
    '04': [s`L’atome descend une marche : il envoie un photon, c’est une raie brillante. Il monte une marche : il absorbe un photon, c’est une raie noire.
Les deux raies sont à la même place.`],
    '05': [s`Pour l’hydrogène, la marche du bas est à −13,6 eV. En haut, à 0 eV, l’électron est parti : l’atome est ionisé.
Il faut donc 13,6 eV pour l’arracher.`,
      plot('L’escalier de l’hydrogène', 'Les marches se serrent en montant vers 0.', [0, 4, -15, 1, 1, 3], [], { yLabel: 'eV', horizontalLines: [{ y: -13.6, label: 'n = 1', color: 'blue' }, { y: -3.4, label: 'n = 2', color: 'violet' }, { y: -1.51, color: 'green' }, { y: 0, color: 'orange' }] })],
    '06': [s`Pour lire un diagramme : choisis deux marches, fais la différence d’énergie, puis calcule la longueur d’onde.
Grand saut : petite longueur d’onde.`],
  }),
  ...chapter(`${P}l18_nucleaires_spontanees`, {
    '01': [s`Si l’atome était un stade, le noyau serait une bille au milieu, et presque tout le poids serait dans la bille.
A compte tous les habitants du noyau. Z compte seulement les protons.`],
    '02': [s`Des isotopes sont des frères : le même nombre de protons, donc le même nom. Mais pas le même nombre de neutrons.`],
    '03': [s`Un noyau instable finit par se transformer tout seul, en lançant une particule. Ni la chaleur ni la pression ne peuvent l’accélérer ou l’arrêter.`],
    '04': [s`Dans l’équation, les comptes sont justes des deux côtés : le total des A, et le total des Z.
Avec ça, tu trouves toujours la particule qui manque.`],
    '05': [s`Tu as 800 noyaux. Après une demi-vie, il en reste 400. Encore une : 200, puis 100.
On divise par deux à chaque fois. On n’enlève jamais la même quantité.`,
      bars('Diviser par deux, encore et encore', 'Une barre par demi-vie.', [['Départ', 800, 'orange'], ['1 demi-vie', 400], ['2', 200], ['3', 100], ['4', 50]])],
    '06': [s`L’activité est le nombre de noyaux qui se transforment chaque seconde.
Un arbre mort ne reçoit plus de carbone 14. En mesurant ce qui reste, on sait depuis quand il est mort.`,
      plot('L’horloge du carbone 14', 'Tous les 5 700 ans environ, il en reste la moitié.', [0, 24, 0, 100, 4, 20], [curve('100exp(-0.1216x)', 'blue')], { xLabel: 'milliers d’années', yLabel: '%', points: [{ x: 5.7, y: 50, label: 'la moitié', color: 'orange' }] })],
  }),
  ...chapter(`${P}l19_nucleaires_provoquees`, {
    '01': [s`Pèse les protons et les neutrons séparés, puis le noyau tout fait : le noyau est plus léger. La masse qui manque est devenue de l’énergie.`],
    '02': [s`Cette énergie est la colle du noyau. Pour comparer deux noyaux, on divise par le nombre de nucléons.
Plus le résultat est grand, plus le noyau est solide. Le fer est parmi les plus solides.`,
      bars('La colle par nucléon (en MeV)', 'Au milieu, le fer. Trop léger ou trop lourd : moins solide.', [['Deutérium', 1.1], ['Hélium 4', 7.1], ['Fer 56', 8.8, 'green'], ['Uranium 235', 7.6, 'orange']])],
    '03': [s`Un gros noyau reçoit un neutron et se casse en deux. Il lâche d’autres neutrons, qui cassent d’autres noyaux : c’est la réaction en chaîne.`,
      path('La réaction en chaîne', 'Un neutron entre, deux ou trois sortent.', [['Un neutron frappe', 'l’uranium 235'], ['Le noyau se casse en deux', 'il libère de l’énergie', 'orange'], ['Deux ou trois neutrons partent', 'et frappent d’autres noyaux', 'violet']])],
    '04': [s`Deux petits noyaux se collent pour en faire un plus gros. Il faut une chaleur énorme pour les rapprocher : c’est ce qui fait briller le Soleil.`],
    '05': [s`Les deux morceaux sont mieux collés que le gros noyau de départ. La différence de colle, c’est l’énergie libérée.`],
  }),
};
