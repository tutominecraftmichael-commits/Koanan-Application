/** « En simple », maths de Terminale C et D. Une image de tous les jours, puis une courbe quand elle aide à voir. */
import type { SimpleBank } from './index';
import { bars, chapter, curve, path, plot, s } from './draw';

const N = 'terminale_c_maths_numerique_';

export const terminaleMaths: SimpleBank = {
  ...chapter(`${N}l01_limites_continuite`, {
    '01': [s`Imagine deux machines l’une derrière l’autre. La première transforme x en u, la deuxième transforme u en résultat.
Pour savoir ce qui sort à la fin, regarde d’abord vers quoi va la première. Donne ensuite ce nombre à la deuxième.`,
      path('Deux machines à la suite', 'La sortie de la première est l’entrée de la deuxième.', [['x s’approche de a', 'le départ'], ['u(x) s’approche de b', 'première machine', 'green'], ['f(u(x)) s’approche de f en b', 'deuxième machine', 'violet']])],
    '02': [s`Une fonction qui monte toujours n’a que deux possibilités : un plafond l’arrête, ou rien ne l’arrête et elle va vers $+\infty$.
Quand elle part à l’infini, on regarde comment : plutôt couchée, comme $\sqrt{x}$, ou plutôt debout, comme $x^2$.`,
      plot('Trois façons de monter', 'Vert : un plafond l’arrête. Bleu : elle monte couchée. Orange : elle monte debout.', [0, 9, 0, 9], [curve('5-5exp(-x/1.5)', 'green', 'plafond'), curve('sqrt(x)', 'blue', '√x'), curve('x^2/2', 'orange', 'x²/2', 0, 4.2)], { horizontalLines: [{ y: 5, color: 'slate' }] })],
    '03': [s`Tu dessines la courbe sans lever le stylo : la fonction est continue.
S’il manque juste un point, c’est comme un trou dans une route : tu peux le boucher avec la bonne valeur. Voilà le prolongement par continuité.`,
      plot('Un seul trou à boucher', 'La droite est complète, sauf en x = 1. On bouche le trou avec la valeur 2.', [-2, 4, -1, 5], [curve('x+1', 'blue')], { points: [{ x: 1, y: 2, label: 'le trou', filled: false, color: 'orange' }] })],
    '04': [s`Une fonction continue ne saute jamais. Si elle passe de 2 à 7, elle prend toutes les valeurs entre 2 et 7.
Comme une voiture qui passe de 0 à 60 km/h : à un moment, elle a roulé à 37.`],
    '05': [s`À 6 h il fait 22 °C, à midi 31 °C. À un moment, il a fait exactement 25 °C : la température ne saute pas.
Et si elle ne fait que monter, ce moment est unique. C’est tout le théorème des valeurs intermédiaires.`,
      plot('Une température qui monte', 'La courbe coupe la ligne des 25 °C une seule fois : il était 8 h.', [6, 12, 20, 32, 1, 2], [curve('22+1.5(x-6)', 'blue')], { xLabel: 'heure', yLabel: '°C', horizontalLines: [{ y: 25, label: '25 °C', color: 'orange' }], points: [{ x: 8, y: 25, label: '8 h', color: 'orange' }] })],
    '06': [s`La racine nième défait la puissance, comme on défait un nœud. $2^3 = 8$, donc la racine troisième de 8 est 2.
L’exposant $\frac{1}{3}$ dit la même chose autrement : $8^{\frac{1}{3}} = 2$.`],
  }),
  ...chapter('terminale_c_maths_probabilites_l02_probabilite', {
    '01': [s`Dans une classe de 40, 10 élèves portent des lunettes, dont 6 filles. On te dit : « l’élève tiré au sort porte des lunettes ».
Tu oublies les 30 autres. Il reste 10 élèves, dont 6 filles : la probabilité que ce soit une fille devient 6 sur 10.
Savoir quelque chose change le groupe qu’on regarde.`,
      bars('On ne regarde plus que les lunettes', 'Sur les 10 élèves à lunettes, 6 sont des filles : 6 sur 10.', [['Toute la classe', 40, 'slate'], ['Lunettes', 10, 'blue'], ['Filles à lunettes', 6, 'green']])],
    '02': [s`Tu lances une pièce, puis un dé. Le dé ne sait pas ce que la pièce a donné : son résultat ne change rien.
Quand une information ne change pas la probabilité de l’autre, on multiplie simplement les deux.`],
    '03': [s`Trois machines fabriquent les mêmes ampoules. Pour connaître la part d’ampoules abîmées de toute l’usine, tu comptes celles de la machine 1, puis de la 2, puis de la 3.
Et tu additionnes : toutes les routes qui mènent au même endroit s’ajoutent.`,
      path('Toutes les routes s’ajoutent', 'Sur chaque route, on multiplie. À la fin, on additionne.', [['Machine 1', 'sa part × ses défauts'], ['Machine 2', 'sa part × ses défauts'], ['Machine 3', 'sa part × ses défauts'], ['On additionne les trois', 'probabilité totale', 'green']])],
    '04': [s`Un jeu te fait gagner 500 F, rien du tout, ou perdre 200 F. La variable aléatoire, c’est ce montant : un nombre qui dépend du hasard.
Sa loi est le tableau qui donne les chances de chaque montant. Toutes ces chances ensemble font 1.`,
      bars('La loi du jeu', '0,5 + 0,3 + 0,2 = 1 : on n’a rien oublié.', [['−200 F', 0.5, 'orange'], ['0 F', 0.3, 'slate'], ['+500 F', 0.2, 'green']])],
    '05': [s`L’espérance, c’est ce que tu gagnes en moyenne si tu joues des centaines de fois.
L’écart type dit si les gains restent près de cette moyenne ou s’éparpillent. Même moyenne, deux jeux : l’un tranquille, l’autre risqué.`,
      plot('Même moyenne, deux jeux', 'Bleu : les gains restent serrés (petit écart type). Orange : ils s’éparpillent (grand écart type).', [-5, 5, 0, 5], [curve('4exp(-(x^2)/0.8)', 'blue', 'tranquille'), curve('1.6exp(-(x^2)/6)', 'orange', 'risqué')])],
    '06': [s`Tu tires 10 penalties, avec 7 chances sur 10 de marquer à chaque fois. Combien de buts ?
C’est la loi binomiale : la même épreuve, répétée, sans qu’un tir influence le suivant. À chaque coup : réussi ou raté, rien d’autre.`,
      bars('Combien de buts sur 10 tirs ?', 'Le plus probable est 7 buts, mais 6 ou 8 ne sont pas rares.', [['4', 0.04], ['5', 0.1], ['6', 0.2], ['7', 0.27, 'green'], ['8', 0.23], ['9', 0.12], ['10', 0.03]])],
  }),
  ...chapter(`${N}l03_derivabilite`, {
    '01': [s`Deux personnes marchent vers le même point d’une montagne, l’une par la gauche, l’autre par la droite.
Si la pente est la même au point, pas de pointe : la fonction est dérivable. Si les pentes sont différentes, il y a une pointe : elle ne l’est pas.`,
      plot('Une pointe', 'À gauche, la pente vaut −1 ; à droite, elle vaut 1. En 0, la fonction n’est pas dérivable.', [-3, 3, -1, 3], [curve('abs(x)', 'blue', '|x|')], { points: [{ x: 0, y: 0, color: 'orange' }] })],
    '02': [s`Pense à deux roues dentées : la première fait tourner la deuxième. La première va 3 fois plus vite, la deuxième double encore : le tout va 6 fois plus vite.
Pour une fonction dans une autre, c’est pareil : les vitesses se multiplient.`],
    '03': [s`La réciproque est la fonction vue dans un miroir : la droite $y = x$. Une pente raide y devient une pente douce.
Si la pente vaut 4 d’un côté, elle vaut $\frac{1}{4}$ de l’autre.`,
      plot('La fonction et son reflet', 'Le miroir est la droite y = x. La montée raide de x² devient la montée douce de √x.', [0, 5, 0, 5], [curve('x^2', 'blue', 'x²', 0, 2.24), curve('sqrt(x)', 'green', '√x', 0, 5), curve('x', 'slate')])],
    '04': [s`Ta moto ne dépasse jamais 80 km/h. En 2 heures, tu n’as donc pas pu faire plus de 160 km.
Si tu connais la plus grande vitesse d’une fonction, tu connais la plus grande distance entre deux de ses valeurs.`],
    '05': [s`Étudier une fonction, c’est préparer sa carte avant de voyager. La dérivée te dit où ça monte et où ça descend.
Les asymptotes sont les routes dont la courbe s’approche, très loin.`,
      plot('Une courbe et sa route', 'Loin à droite, la courbe bleue colle à la droite y = x. Son point le plus bas est (1 ; 2).', [0, 6, 0, 7], [curve('x+1/x', 'blue', 'x + 1/x', 0.17, 6), curve('x', 'slate', 'y = x')], { points: [{ x: 1, y: 2, label: '(1 ; 2)', color: 'orange' }] })],
    '06': [s`Tu vends des jus. Trop bon marché, tu ne gagnes rien ; trop cher, personne n’achète. Entre les deux, il y a le meilleur prix.
C’est le sommet de la courbe. Au sommet, ça ne monte plus et ça ne descend pas encore : la dérivée vaut 0.`,
      plot('Le meilleur prix', 'Au sommet, la tangente est horizontale : la dérivée est nulle.', [0, 10, 0, 18, 1, 2], [curve('16-(x-5)^2', 'blue', 'bénéfice', 1, 9)], { horizontalLines: [{ y: 16, color: 'orange' }], points: [{ x: 5, y: 16, label: 'le sommet', color: 'orange' }] })],
  }),
  ...chapter(`${N}l04_primitives`, {
    '01': [s`Dériver, c’est passer de la distance à la vitesse. Prendre une primitive, c’est le chemin inverse : tu connais la vitesse, tu retrouves la distance.`,
      path('L’aller et le retour', 'La primitive défait ce que la dérivée a fait.', [['Distance F(x)'], ['Vitesse f(x) = F′(x)', 'on dérive', 'green'], ['Distance F(x)', 'on prend une primitive', 'violet']])],
    '02': [s`Ton compteur dit que tu as roulé 10 km. Où es-tu ? Ça dépend de ton point de départ.
Toutes les primitives ont la même forme, décalées vers le haut ou vers le bas. La condition initiale donne le départ : elle en choisit une seule.`,
      plot('Une famille de courbes', 'Même forme, trois hauteurs. Une seule passe par le point orange.', [-3, 3, -2, 6], [curve('x^2/2-1', 'slate'), curve('x^2/2+1', 'blue'), curve('x^2/2+3', 'slate')], { points: [{ x: 0, y: 1, label: 'le départ', color: 'orange' }] })],
    '03': [s`Les primitives usuelles, c’est ton tableau de dérivées lu à l’envers.
Pour vérifier, dérive ta réponse : tu dois retomber sur la fonction de départ.`],
    '04': [s`Une somme se fait morceau par morceau, et un nombre qui multiplie attend dehors.
Attention : un produit de deux fonctions, lui, ne se découpe pas comme ça.`],
    '05': [s`Tu cherches un indice : si tu vois $u'$ à côté de $u$, une dérivée composée est passée par là.
Tu n’as plus qu’à remonter le chemin.`],
    '06': [s`Rouler trop doucement coûte du temps. Rouler trop vite coûte du carburant. Le coût total descend, puis remonte.
Le meilleur choix est au creux de la courbe, là où la dérivée s’annule.`,
      plot('Le creux de la courbe', 'Le coût le plus bas est au point orange.', [0, 10, 0, 18, 1, 2], [curve('x+16/x', 'blue', 'coût', 1, 10)], { points: [{ x: 4, y: 8, label: 'le moins cher', color: 'orange' }] })],
  }),
  ...chapter(`${N}l05_logarithmes`, {
    '01': [s`$\ln x$ mesure la surface sous la courbe de $\frac{1}{t}$, en partant de 1.
En 1, tu n’as pas encore avancé : la surface est nulle, donc $\ln 1 = 0$. Avant 1, tu comptes à reculons : $\ln x$ est négatif.`,
      plot('La surface à partir de 1', 'Entre 1 et e (environ 2,72), la surface sous la courbe vaut exactement 1.', [0, 5, 0, 4], [curve('1/x', 'blue', '1/t', 0.26, 5)], { verticalLines: [{ x: 1, label: '1', color: 'orange' }, { x: 2.718, label: 'e', color: 'orange' }] })],
    '02': [s`$\ln$ change les multiplications en additions. On l’a inventé pour ça : additionner est plus facile que multiplier.
$\ln(2 \times 3) = \ln 2 + \ln 3$. Mais $\ln(2 + 3)$, lui, ne se découpe pas.`],
    '03': [s`Avant d’entrer, montre ta carte : ce qui est dans $\ln$ doit être strictement positif.
Après seulement, tu peux enlever les $\ln$ des deux côtés et résoudre.`,
      path('Toujours dans cet ordre', 'L’étape oubliée est presque toujours la première.', [['Ce qui est dans ln est > 0', 'l’ensemble de validité', 'orange'], ['Enlève les ln et résous', 'une équation ordinaire'], ['Garde les solutions permises', 'compare avec la première étape', 'green']])],
    '04': [s`$\ln$ monte toujours, mais de plus en plus lentement, comme quelqu’un qui se fatigue dans une côte.
Elle finit par dépasser n’importe quel nombre. Pourtant, $x$ la laisse très loin derrière.`,
      plot('ln x contre x', 'ln x continue de monter, mais x va beaucoup plus vite.', [0, 9, -3, 9], [curve('ln(x)', 'blue', 'ln x', 0.06, 9), curve('x', 'orange', 'x', 0, 9)], { points: [{ x: 1, y: 0, label: '(1 ; 0)', color: 'violet' }] })],
    '05': [s`La dérivée de $\ln u$, c’est « la dérivée de dedans, sur dedans » : $\frac{u'}{u}$.
Dans l’autre sens : quand le haut d’une fraction est la dérivée du bas, pense tout de suite à $\ln$.`],
    '06': [s`Le logarithme de base 10 compte les zéros : $\log 1000 = 3$.
C’est comme ça qu’on mesure le pH ou la force d’un séisme : un pas de plus, c’est dix fois plus.`,
      bars('log compte les zéros', 'On multiplie par 10, et log avance d’un seul pas.', [['10', 1], ['100', 2], ['1 000', 3], ['10 000', 4]])],
  }),
  ...chapter(`${N}l06_complexes`, {
    '01': [s`Un nombre complexe est une adresse en deux parties, comme « rue 3, maison 2 » : la partie réelle et la partie imaginaire.
On calcule comme d’habitude, avec une seule règle en plus : $i^2 = -1$.`],
    '02': [s`Le conjugué est le reflet dans l’eau : même partie réelle, partie imaginaire de signe contraire.
Le module est la distance jusqu’à l’origine. On la trouve avec Pythagore.`,
      plot('Un nombre et son reflet', 'L’axe horizontal sert de miroir. Les deux points sont à la même distance de O.', [-1, 5, -3, 3], [curve('2x/3', 'blue', undefined, 0, 3), curve('-2x/3', 'green', undefined, 0, 3)], { points: [{ x: 3, y: 2, label: 'z = 3 + 2i', color: 'blue' }, { x: 3, y: -2, label: 'son conjugué', color: 'green' }] })],
    '03': [s`Chaque nombre complexe est un point du plan : la partie réelle en abscisse, la partie imaginaire en ordonnée.
Faire la différence de deux affixes, c’est aller d’un point à l’autre.`,
      plot('Du nombre au point', '2 + 3i : deux pas vers la droite, trois pas vers le haut.', [-1, 5, -1, 5], [curve('1.5x', 'blue', undefined, 0, 2)], { points: [{ x: 2, y: 3, label: 'A : 2 + 3i', color: 'blue' }] })],
    '04': [s`Pour dire où est un village, il y a deux façons : « 3 km à l’est et 4 km au nord », ou « 5 km dans telle direction ».
La forme trigonométrique est la deuxième : une distance (le module) et une direction (l’argument).`,
      plot('Une distance et une direction', 'Le segment mesure 5 : c’est le module. Son angle avec l’axe est l’argument.', [-1, 6, -1, 5], [curve('4x/3', 'blue', undefined, 0, 3)], { points: [{ x: 3, y: 4, label: '3 + 4i', color: 'blue' }, { x: 0, y: 0, label: 'O', color: 'slate' }] })],
    '05': [s`Avec les réels, $x^2 = -4$ n’a pas de solution. Avec les complexes, elle en a deux : $2i$ et $-2i$.
Même quand le discriminant est négatif, la formule marche encore : il suffit de lui trouver une racine carrée.`],
    '06': [s`Les racines n-ièmes se partagent un cercle en parts égales, comme un gâteau.
Trouve la première, puis tourne chaque fois du même angle : $\frac{2\pi}{n}$.`,
      plot('Trois racines, trois parts égales', 'On passe de l’une à l’autre en tournant de 120°.', [-3, 3, -3, 3], [curve('sqrt(4-x^2)', 'slate', undefined, -2, 2), curve('-sqrt(4-x^2)', 'slate', undefined, -2, 2)], { points: [{ x: 2, y: 0, label: '1re', color: 'blue' }, { x: -1, y: 1.732, label: '2e', color: 'green' }, { x: -1, y: -1.732, label: '3e', color: 'orange' }] })],
  }),
  ...chapter(`${N}l07_exponentielle`, {
    '01': [s`$\exp$ défait $\ln$, comme une fermeture qu’on ferme puis qu’on ouvre.
$\ln$ change les produits en sommes ; $\exp$ fait l’inverse : $e^{a+b} = e^a \times e^b$.`,
      plot('exp et ln, dans un miroir', 'Le miroir est la droite y = x.', [-3, 5, -3, 5], [curve('exp(x)', 'blue', 'exp', -3, 1.6), curve('ln(x)', 'green', 'ln', 0.05, 5), curve('x', 'slate')])],
    '02': [s`$\exp$ ne donne jamais 0 ni un nombre négatif. Donc $e^x = -3$ n’a pas de solution : pas besoin de chercher.
Pour les autres, prends $\ln$ des deux côtés.`],
    '03': [s`Une rumeur : 1 personne, puis 2, puis 4, puis 8… $\exp$ grandit comme ça, de plus en plus vite.
À droite, elle dépasse toutes les puissances. À gauche, elle s’écrase sur l’axe sans jamais le toucher.`,
      plot('L’exponentielle s’envole', 'Elle finit par dépasser x², et toutes les puissances.', [-4, 5, 0, 30, 1, 5], [curve('exp(x)', 'blue', 'exp', -4, 3.4), curve('x^2', 'orange', 'x²')])],
    '04': [s`$e^u$ se dérive presque toute seule : elle reste $e^u$, et la dérivée de dedans vient multiplier devant.
Pour une primitive, fais l’inverse : cherche $u'$ à côté de $e^u$.`],
    '05': [s`Une somme gagne 5 % par an : chaque année, elle est multipliée par 1,05. Au bout de x années, elle est multipliée par $1{,}05^x$.
C’est une exponentielle de base 1,05.`,
      plot('Multiplier par 1,05 chaque année', 'Au bout d’environ 14 ans, la somme a doublé.', [0, 30, 0, 5, 5, 1], [curve('exp(0.0488x)', 'blue')], { points: [{ x: 14.2, y: 2, label: 'doublée', color: 'orange' }] })],
    '06': [s`Un médicament quitte le sang petit à petit : chaque heure, il en reste la même proportion. Ça descend vite au début, puis doucement.
Une population ou une publicité suivent la même idée, souvent avec un plafond.`,
      plot('Le médicament dans le sang', 'La quantité baisse vite, puis de plus en plus lentement.', [0, 10, 0, 5], [curve('4exp(-0.4x)', 'blue')], { xLabel: 'heures', yLabel: 'mg' })],
  }),
  ...chapter('terminale_c_maths_geometrie_l08_complexes_geometrie', {
    '01': [s`Le quotient $\frac{z_C - z_A}{z_B - z_A}$ te dit comment passer de AB à AC.
Son module dit combien de fois c’est plus long. Son argument dit de combien ça tourne.`],
    '02': [s`Traduis en français. $|z - a| = 3$ : « la distance au point A vaut toujours 3 ». Tous les endroits à 3 pas de toi forment un cercle.
$|z - a| = |z - b|$ : « à la même distance de A et de B ». C’est la médiatrice de [AB].`,
      plot('Tous les points à 3 pas de A', 'Le centre est A, le rayon est 3.', [-2, 6, -3, 5], [curve('1+sqrt(9-(x-2)^2)', 'blue', undefined, -1, 5), curve('1-sqrt(9-(x-2)^2)', 'blue', undefined, -1, 5)], { points: [{ x: 2, y: 1, label: 'A', color: 'orange' }] })],
    '03': [s`Pour savoir si trois maisons sont alignées, place-toi devant la première et regarde les deux autres.
Même direction : l’angle vaut 0 ou $\pi$, et le quotient est réel. À angle droit : il est imaginaire pur.`],
    '04': [s`Un triangle équilatéral, c’est la même longueur et un angle de 60°. Un seul quotient te dit les deux.
Son module vaut 1 : deux côtés égaux. Son argument vaut $\frac{\pi}{3}$ : 60°.`],
    '05': [s`Une formule, un mouvement. Ajouter un nombre : tu glisses. Multiplier par $e^{i\theta}$ : tu tournes. Multiplier par un réel : tu agrandis ou tu rapetisses.`],
    '06': [s`Fais une photocopie agrandie, puis tourne la feuille : voilà une similitude directe.
La forme ne change pas. Seules la taille et la direction changent.`],
  }),
  ...chapter(`${N}l09_suites`, {
    '01': [s`Tu mets 1 000 F de côté chaque mois : tu ajoutes toujours la même chose, c’est arithmétique.
Une somme est multipliée par 2 à chaque étape : tu multiplies toujours par la même chose, c’est géométrique.`,
      plot('Ajouter ou multiplier', 'Bleu : on ajoute 1 à chaque pas. Orange : on multiplie par 2.', [0, 5, 0, 18, 1, 2], [], { points: [0, 1, 2, 3, 4].flatMap((n) => [{ x: n, y: n + 1, color: 'blue' as const }, { x: n, y: 2 ** n, color: 'orange' as const }]) })],
    '02': [s`Des dominos debout. Si le premier tombe, et si chaque domino fait tomber le suivant, alors ils tombent tous.
La récurrence, c’est ces deux vérifications. Rien de plus.`,
      path('Les dominos', 'Il faut les deux premières lignes pour écrire la troisième.', [['Le premier tombe', 'initialisation'], ['Chacun fait tomber le suivant', 'hérédité', 'violet'], ['Ils tombent tous', 'conclusion', 'green']])],
    '03': [s`Une suite bornée vit entre un plancher et un plafond. Elle peut monter, descendre, sauter : elle ne sort jamais de la pièce.`,
      plot('Entre plancher et plafond', 'Tous les points restent entre 1 et 3.', [0, 9, 0, 4], [], { horizontalLines: [{ y: 1, label: 'plancher', color: 'green' }, { y: 3, label: 'plafond', color: 'orange' }], points: [1.4, 2.6, 1.8, 2.9, 2.2, 1.3, 2.7, 2].map((y, i) => ({ x: i + 1, y, color: 'blue' as const })) })],
    '04': [s`Chaque jour, tu parcours la moitié du chemin qui reste jusqu’à la porte. Tu t’en approches autant que tu veux, sans jamais la dépasser.
Tu converges vers la porte : c’est ta limite.`,
      plot('La moitié du chemin qui reste', 'Les points se serrent contre la ligne : la limite est 4.', [0, 9, 0, 5], [], { horizontalLines: [{ y: 4, label: 'la porte', color: 'orange' }], points: [1, 2, 3, 4, 5, 6, 7, 8].map((n) => ({ x: n, y: 4 - 4 * 0.5 ** n, color: 'blue' as const })) })],
    '05': [s`Une course. $\ln$ part doucement, les puissances accélèrent, l’exponentielle s’envole.
Regarde assez loin : l’exponentielle gagne toujours.`,
      plot('La course', 'À la fin : exp devant, puis x, puis ln.', [0, 6, 0, 12, 1, 2], [curve('exp(x)', 'orange', 'exp', 0, 2.48), curve('x', 'blue', 'x'), curve('ln(x)', 'green', 'ln', 1, 6)])],
    '06': [s`Deux gendarmes emmènent quelqu’un au poste, un de chaque côté. Si les deux arrivent au même endroit, la personne du milieu y arrive aussi.`,
      plot('Entre les deux gendarmes', 'Les deux courbes orange vont vers 2 : la bleue n’a pas le choix.', [0, 10, 0, 4], [curve('2+1.8/x', 'orange', undefined, 0.9, 10), curve('2-1.8/x', 'orange', undefined, 0.9, 10), curve('2+1.5sin(4x)/x', 'blue', undefined, 0.9, 10)])],
  }),
  ...chapter(`${N}l10_integrale`, {
    '01': [s`L’intégrale est la surface sous la courbe. Découpe-la en bandes fines et additionne leurs surfaces.
Plus les bandes sont fines, plus le total est juste.`,
      plot('Des bandes de plus en plus fines', 'La surface entre 1 et 4, découpée en bandes.', [0, 5, 0, 6], [curve('1+x^2/4', 'blue')], { verticalLines: [1, 1.5, 2, 2.5, 3, 3.5, 4].map((x) => ({ x, color: x === 1 || x === 4 ? 'orange' as const : 'slate' as const })) })],
    '02': [s`Aller d’Abidjan à Bouaké, puis de Bouaké à Korhogo, c’est aller d’Abidjan à Korhogo. Les surfaces se collent pareil : c’est la relation de Chasles.
Si tu fais le chemin à l’envers, le signe change.`],
    '03': [s`La valeur moyenne est la hauteur du rectangle qui a la même surface que la zone sous la courbe.
Comme si tu aplatissais un tas de sable, bien à plat.`,
      plot('Le tas de sable aplati', 'Sous la courbe ou sous la ligne orange, entre 0 et 3 : la même surface.', [0, 4, 0, 4], [curve('x^2/3', 'blue', undefined, 0, 3)], { horizontalLines: [{ y: 1, label: 'moyenne', color: 'orange' }], verticalLines: [{ x: 3, color: 'slate' }] })],
    '04': [s`Tu as trois clés. Tu reconnais une primitive : prends-la. Tu vois un produit de deux fonctions : essaie par parties. La même expression revient partout : change de variable.`,
      path('Quelle clé essayer ?', 'Commence toujours par la première.', [['Une primitive connue ?', 'calcule directement', 'green'], ['Un produit de deux fonctions ?', 'intégration par parties'], ['Une expression qui revient ?', 'changement de variable', 'violet']])],
    '05': [s`Courbe pareille des deux côtés (fonction paire) : calcule une moitié et double.
Courbe opposée (fonction impaire) : les deux moitiés s’annulent, l’intégrale vaut 0.`,
      plot('Les deux moitiés s’annulent', 'À gauche, la surface compte en moins. À droite, en plus.', [-3, 3, -4, 4], [curve('x^3/5', 'blue', 'impaire')], { verticalLines: [{ x: -2, color: 'orange' }, { x: 2, color: 'orange' }] })],
    '06': [s`Tu remplis un seau. $F(x)$, c’est l’eau déjà versée à l’instant $x$. La vitesse à laquelle il se remplit, c’est $f(x)$.
Voilà pourquoi la dérivée de $F$ est $f$.`],
  }),
  ...chapter('terminale_c_maths_statistiques_l11_statistiques', {
    '01': [s`Tu notes deux choses sur chaque personne, par exemple sa taille et son poids : c’est une série double.
Le tableau de contingence range tout le monde dans une grille : une ligne pour l’une, une colonne pour l’autre.`],
    '02': [s`Chaque personne devient un point, et tous ensemble ils font un nuage.
Le point moyen est son centre : si le nuage était un plateau, c’est là que tu le tiendrais en équilibre.`,
      plot('Le centre du nuage', 'Le point orange est le point moyen.', [0, 6, 0, 7], [], { points: [{ x: 1, y: 2 }, { x: 2, y: 2.6 }, { x: 3, y: 4.1 }, { x: 4, y: 4.4 }, { x: 5, y: 5.9 }, { x: 3, y: 3.8, label: 'G', color: 'orange' }] })],
    '03': [s`La corrélation dit si les deux choses bougent ensemble.
Près de 1 : quand l’une monte, l’autre monte. Près de −1 : quand l’une monte, l’autre descend. Près de 0 : elles n’ont pas de lien en ligne droite.`],
    '04': [s`Tu tends un fil à travers le nuage, au plus près de tous les points à la fois. Ce fil est la droite des moindres carrés.
Elle passe toujours par le point moyen.`,
      plot('Le fil au milieu du nuage', 'La droite passe par G, le point moyen.', [0, 6, 0, 7], [curve('0.96x+0.92', 'green')], { points: [{ x: 1, y: 2 }, { x: 2, y: 2.6 }, { x: 3, y: 4.1 }, { x: 4, y: 4.4 }, { x: 5, y: 5.9 }, { x: 3, y: 3.8, label: 'G', color: 'orange' }] })],
    '05': [s`La droite te permet de deviner : tu donnes une valeur de x, elle répond un y probable.
C’est fiable près du nuage. Loin de lui, beaucoup moins.`],
    '06': [s`La variance mesure l’éparpillement. Des notes toutes à 10 : variance nulle. Des 2 et des 18 : grande variance.
La moyenne est la même, mais l’histoire n’est pas du tout la même.`],
  }),
  ...chapter(`${N}l12_equations_differentielles`, {
    '01': [s`D’habitude, tu cherches un nombre. Ici, tu cherches une fonction entière, et l’indice parle de sa vitesse.
« Ma vitesse est le double de ma valeur » : qui suis-je ?`],
    '02': [s`Un café chaud refroidit. Plus il est loin de la température de la pièce, plus il refroidit vite. À la fin, il s’arrête à la température de la pièce.
Toutes les solutions de $y' + ay = b$, avec $a > 0$, ont cette allure.`,
      plot('Le café qui refroidit', 'La courbe se couche sur la température de la pièce.', [0, 8, 0, 7], [curve('2+4exp(-0.6x)', 'blue')], { horizontalLines: [{ y: 2, label: 'la pièce', color: 'orange' }] })],
    '03': [s`Sans point de départ, il y a une infinité de solutions, comme des pistes côte à côte.
La condition initiale dit d’où tu pars : il ne reste qu’une seule piste.`,
      plot('Une seule piste', 'Trois solutions. Une seule part du point orange.', [0, 6, 0, 7], [curve('1+5exp(-0.6x)', 'slate'), curve('1+3exp(-0.6x)', 'blue'), curve('1+exp(-0.6x)', 'slate')], { points: [{ x: 0, y: 4, label: 'le départ', color: 'orange' }] })],
    '04': [s`Un poids au bout d’un ressort : plus il s’éloigne, plus le ressort le ramène. Il va et vient, sans fin.
C’est ce que raconte $y'' + my = 0$ quand $m$ est positif.`,
      plot('Un va-et-vient sans fin', 'La solution est une sinusoïde.', [0, 9, -3, 3], [curve('2cos(1.5x)', 'blue')])],
    '05': [s`Pour prévoir une balançoire, il faut savoir deux choses : d’où elle part, et à quelle vitesse.
Le second ordre demande donc deux conditions.`],
    '06': [s`Une population grandit vite, puis la place et la nourriture manquent : elle ralentit et se stabilise.
L’équation décrit sa vitesse, la solution décrit la population.`,
      plot('Une population qui se stabilise', 'Vite au milieu, puis de plus en plus lentement.', [0, 10, 0, 6], [curve('5/(1+exp(-(x-4)))', 'blue')], { horizontalLines: [{ y: 5, label: 'le plafond', color: 'orange' }] })],
  }),
};
