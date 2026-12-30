/** « En simple », SVT de Terminale C et D. */
import type { SimpleBank } from './index';
import { bars, chapter, curve, cycle, layers, path, plot, s } from './draw';

const D = 'terminale_d_svt_';
const C = 'terminale_c_svt_';
/** Potentiel d'action : la montée, la descente, le petit creux, le retour au repos (mV, ms). */
const SPIKE = '-70+105exp(-((x-2)^2)/0.14)-9exp(-((x-3.3)^2)/0.35)';

export const terminaleSvt: SimpleBank = {
  ...chapter(`${D}l01_reflexe_conditionnel`, {
    '01': [s`Au début, la cloche ne fait rien au chien. On la fait sonner juste avant la viande, plusieurs fois.
À la fin, la cloche toute seule le fait saliver : son cerveau a relié les deux.`,
      path('L’histoire du chien de Pavlov', 'Quatre moments, dans cet ordre.', [['Viande', 'le chien salive', 'green'], ['Cloche seule', 'rien', 'slate'], ['Cloche puis viande, plusieurs fois', 'il apprend', 'violet'], ['Cloche seule', 'le chien salive', 'green']])],
    '02': [s`La viande marche toute seule : c’est le stimulus absolu. La cloche, au début, ne fait rien : stimulus neutre. Après l’entraînement, elle fait saliver : stimulus conditionnel.
C’est la même cloche. Seul le cerveau a changé.`],
    '03': [s`Un nouveau chemin s’ouvre dans le cerveau, entre la zone de l’audition et celle de la salivation.
Comme un sentier : à force d’y passer, il devient une route.`],
    '04': [s`La cloche d’abord, la viande juste après, plusieurs fois, chez un animal réveillé et en bonne santé.
S’il manque une condition, le chemin ne s’ouvre pas.`],
    '05': [s`Si la viande ne vient plus jamais, le chien finit par ne plus saliver : l’herbe repousse sur le sentier.
Un réflexe conditionnel s’apprend, et il s’oublie.`],
  }),
  ...chapter(`${D}l02_fonctionnement_tissu_nerveux`, {
    '01': [s`Un neurone, c’est un corps cellulaire avec un long fil, l’axone. Des centaines de fils rangés dans une gaine, c’est un nerf, comme un câble électrique.`],
    '02': [s`Au repos, l’intérieur de la fibre est négatif, environ −70 mV. Il y a plus de sodium dehors, plus de potassium dedans.
Des pompes travaillent sans arrêt pour garder cette différence.`],
    '03': [s`Un potentiel d’action est un éclair. Le sodium entre d’un coup : l’intérieur devient positif. Puis le potassium sort, et tout revient.
Le tout dure quelques millièmes de seconde.`,
      plot('Un éclair dans la fibre', 'Montée : le sodium entre. Descente : le potassium sort.', [0, 6, -90, 50, 1, 20], [curve(SPIKE, 'blue')], { xLabel: 'ms', yLabel: 'mV', horizontalLines: [{ y: -70, label: 'repos', color: 'slate' }] })],
    '04': [s`La rhéobase est la plus petite intensité qui marche, si on a tout son temps. La chronaxie est le temps nécessaire quand l’intensité vaut le double.
Petite chronaxie : fibre très excitable.`,
      plot('Intensité et durée', 'Le point orange : le double de la rhéobase. En dessous, sur l’axe, on lit la chronaxie.', [0, 6, 0, 6], [curve('1+1/x', 'blue', undefined, 0.2, 6)], { xLabel: 'durée', yLabel: 'intensité', horizontalLines: [{ y: 1, label: 'rhéobase', color: 'green' }], verticalLines: [{ x: 1, label: 'chronaxie', color: 'orange' }], points: [{ x: 1, y: 2, color: 'orange' }] })],
    '05': [s`Pour une seule fibre, c’est tout ou rien : sous le seuil, aucune réponse ; au-dessus, toujours la même. Comme une porte qu’on pousse trop doucement : elle reste fermée.
Un nerf contient beaucoup de fibres : plus on stimule fort, plus il y en a qui répondent.`],
    '06': [s`Avec une gaine de myéline, l’influx saute d’un étranglement à l’autre au lieu de tout parcourir. Il va beaucoup plus vite.`,
      bars('La vitesse de l’influx (en m/s)', 'Ordres de grandeur : la gaine change tout.', [['Sans myéline', 1, 'slate'], ['Avec myéline', 100, 'green']])],
    '07': [s`Entre deux neurones, il y a un vide. Le message électrique s’y change en message chimique : de petites vésicules versent un liquide, et le neurone suivant le reçoit.
C’est pour ça que le message va dans un seul sens.`,
      path('Traverser la synapse', 'Électrique, chimique, puis électrique.', [['L’influx arrive', 'message électrique'], ['Les vésicules s’ouvrent', 'message chimique', 'orange'], ['Les récepteurs captent', 'sur le neurone suivant', 'violet'], ['Un nouvel influx part', 'message électrique', 'green']])],
  }),
  ...chapter(`${D}l03_fonctionnement_muscle_strie`, {
    '01': [s`Un muscle est un paquet de fibres. Chaque fibre est un paquet de myofibrilles. Chaque myofibrille est une file de sarcomères.
Le sarcomère est la petite pièce qui se raccourcit.`,
      layers('Du plus grand au plus petit', 'On ouvre le muscle comme des boîtes emboîtées.', [['Muscle'], ['Fibre musculaire', 'une cellule géante', 'green'], ['Myofibrille', undefined, 'violet'], ['Sarcomère', 'la pièce qui se raccourcit', 'orange']])],
    '02': [s`Les filaments ne rapetissent pas : ils glissent l’un dans l’autre, comme un tiroir qui se ferme.
Les têtes de myosine s’accrochent, tirent, lâchent, et recommencent.`],
    '03': [s`L’électricité d’abord, le mouvement ensuite. Le potentiel d’action passe, et quelques millièmes de seconde plus tard, le muscle se contracte.`],
    '04': [s`Une stimulation : une secousse. Des stimulations de plus en plus rapprochées : les secousses se mélangent. Très rapprochées : le muscle reste contracté, c’est le tétanos parfait.`,
      plot('Des secousses qui se mélangent', 'Bleu : une seule secousse. Vert : tétanos parfait, le muscle ne se relâche plus.', [0, 8, 0, 6], [curve('2.4exp(-((x-1.5)^2)/0.35)', 'blue', 'secousse'), curve('4.6/(1+exp(-3(x-1.2)))', 'green', 'tétanos')], { xLabel: 'temps', yLabel: 'force' })],
    '05': [s`Le muscle ne paie qu’avec une monnaie : l’ATP. Il en a très peu en poche.
Il doit donc en refaire tout de suite. Sa réserve la plus rapide est la phosphocréatine.`],
    '06': [s`Sans oxygène : c’est rapide, mais il y a peu d’ATP, et de l’acide lactique. Avec oxygène : c’est plus lent, mais il y a beaucoup plus d’ATP.
Un sprint utilise la première voie, une longue course la deuxième.`],
  }),
  ...chapter(`${D}l04_fonctionnement_coeur`, {
    '01': [s`Un cœur de grenouille sorti du corps bat encore, tout seul. Il porte en lui son propre chef d’orchestre : le tissu nodal.`],
    '02': [s`La cellule nodale ne sait pas se reposer : son potentiel remonte tout seul jusqu’au seuil, et elle repart. C’est elle qui donne le rythme.`],
    '03': [s`Les oreillettes se contractent, puis les ventricules, puis tout se relâche. Le cœur se remplit, pousse, se repose. Un tour dure environ 0,8 seconde.`,
      bars('Un battement (en secondes)', 'Le cœur se repose pendant la moitié du temps.', [['Oreillettes', 0.1, 'green'], ['Ventricules', 0.3, 'orange'], ['Repos', 0.4]])],
    '04': [s`Le cœur bat seul, mais deux nerfs règlent sa vitesse. Le parasympathique est le frein. L’orthosympathique est l’accélérateur.`],
    '05': [s`Des capteurs surveillent la pression dans les artères. Trop haute : ils préviennent le centre nerveux, qui freine le cœur. Trop basse : il l’accélère.`,
      cycle('La pression se corrige toute seule', 'Quand la pression monte trop.', 'Pression', [['La pression monte', undefined, 'orange'], ['Les capteurs préviennent'], ['Le centre freine', undefined, 'violet'], ['Le cœur ralentit', 'la pression baisse', 'green']])],
    '06': [s`Loewi relie deux cœurs par un liquide. Il freine le premier avec son nerf, et le deuxième ralentit aussi, sans qu’on le touche.
Quelque chose a donc voyagé dans le liquide : un médiateur chimique.`],
  }),
  ...chapter(`${D}l05_constance_milieu_interieur`, {
    '01': [s`Un rein est une usine faite d’environ un million de petits filtres : les néphrons. Chacun a un filtre en haut et un long tube derrière.`],
    '02': [s`Le sang arrive sous pression dans le filtre, comme dans un tamis. L’eau, les sels et le glucose passent. Les cellules et les grosses protéines restent dans le sang.`],
    '03': [s`C’est comme vider son sac, puis ramasser ce qu’on veut garder. Le tube reprend presque toute l’eau et tout le glucose, et laisse partir les déchets.`,
      bars('Par jour, en litres', 'Presque toute l’eau filtrée retourne dans le sang.', [['Filtré', 180], ['Urine', 1.5, 'orange']])],
    '04': [s`Tu manques d’eau : le cerveau envoie l’ADH, le rein garde l’eau, l’urine est rare et foncée.
Tu as beaucoup bu : moins d’ADH, l’urine est claire et abondante.`,
      cycle('Quand l’eau manque', 'La boucle ramène l’eau à la bonne quantité.', 'Eau', [['Il fait chaud, tu transpires', undefined, 'orange'], ['L’ADH augmente', undefined, 'violet'], ['Le rein garde l’eau'], ['L’équilibre revient', undefined, 'green']])],
    '05': [s`L’aldostérone dit au rein : « garde le sodium ». L’eau suit le sel, et la pression remonte.`],
    '06': [s`Ton corps se corrige tout seul, comme un climatiseur qui s’allume quand il fait trop chaud et s’arrête quand c’est bon. C’est ça, l’homéostasie.`],
  }),
  ...chapter(`${D}l06_systeme_defense_organisme`, {
    '01': [s`Ta peau est un mur. Tes larmes et ta salive nettoient. Ton estomac est un bain d’acide. La plupart des microbes s’arrêtent là.`],
    '02': [s`Un microbe est entré : la zone rougit, gonfle, chauffe et fait mal. Ce sont les renforts qui arrivent.
Les phagocytes avalent le microbe et le digèrent.`,
      path('Avaler un microbe', 'Les étapes de la phagocytose, dans l’ordre.', [['Il colle au microbe', 'adhésion'], ['Il l’entoure', 'ingestion', 'violet'], ['Il le détruit', 'digestion', 'orange'], ['Il jette les restes', 'rejet des déchets', 'green']])],
    '03': [s`On injecte un poison désarmé, l’anatoxine : le corps apprend à le reconnaître. Quand le vrai arrive, il est prêt.
Mais seulement contre celui-là : c’est ça, une défense spécifique.`,
      plot('La deuxième fois, le corps va plus vite', 'Après le deuxième contact, il y a beaucoup plus d’anticorps, plus tôt.', [0, 12, 0, 6], [curve('1.2exp(-((x-3)^2)/1.6)+5*exp(-((x-8.5)^2)/2.4)', 'blue', 'anticorps')], { xLabel: 'semaines', yLabel: 'anticorps', verticalLines: [{ x: 0.6, label: '1er contact', color: 'slate' }, { x: 6, label: '2e contact', color: 'orange' }] })],
    '04': [s`Il y a deux équipes. Les lymphocytes B fabriquent des anticorps, comme des menottes qui bloquent l’ennemi. Les lymphocytes T tueurs détruisent les cellules infectées, corps à corps.`],
    '05': [s`Chaque cellule porte une carte d’identité : le CMH. Une greffe avec une carte étrangère est traitée comme un ennemi. C’est le rejet.`],
    '06': [s`D’abord reconnaître, ensuite se multiplier, enfin attaquer. Les lymphocytes T4 donnent les ordres : sans eux, la défense ne se met pas en route.`,
      path('Trois phases', 'Toujours dans cet ordre.', [['Reconnaître', 'induction'], ['Se multiplier et se spécialiser', 'amplification', 'violet'], ['Attaquer', 'phase effectrice', 'orange']])],
  }),
  ...chapter(`${C}l06_infection_vih`, {
    '02': [s`Le virus s’accroche et entre. Il change son ARN en ADN et le cache dans celui de la cellule. Ensuite, la cellule fabrique des virus sans le savoir.`,
      path('Dans la cellule', 'Le virus se sert de la cellule comme d’une usine.', [['Fixation et entrée'], ['Son ARN devient ADN', 'transcriptase inverse', 'violet'], ['L’ADN se cache dans le noyau', 'intégration', 'orange'], ['La cellule fabrique des virus', 'puis ils sortent', 'orange']])],
    '03': [s`Le lymphocyte T4 porte une serrure : le CD4. Le VIH en a la clé.
Il entre donc chez celui qui commande la défense.`],
    '04': [s`Au début, le corps se défend. Viennent ensuite des années sans signe, pendant que les lymphocytes T4 diminuent. Quand il en reste trop peu, le sida commence.`,
      plot('Les lymphocytes T4 au fil des années', 'Sous 200 par mm³, les maladies opportunistes arrivent. Un traitement arrête cette baisse.', [0, 10, 0, 1000, 1, 200], [curve('900-85x', 'blue', 'T4', 0, 10)], { xLabel: 'années', yLabel: 'T4 / mm³', horizontalLines: [{ y: 200, label: '200', color: 'orange' }] })],
    '05': [s`Sans chef, la défense ne répond plus. Des microbes habituellement sans danger deviennent graves : ce sont les maladies opportunistes.`],
  }),
  ...chapter(`${D}l09_fonctionnement_organes_sexuels`, {
    '01': [s`Le cycle dure environ 28 jours. Un follicule grandit, libère l’ovule vers le 14e jour, puis devient un corps jaune.`,
      path('L’ovaire pendant un cycle', 'L’ovulation est au milieu.', [['Un follicule grandit', 'du 1er au 13e jour'], ['L’ovule est libéré', 'vers le 14e jour', 'orange'], ['Le corps jaune travaille', 'du 15e au 28e jour', 'violet']])],
    '02': [s`L’utérus prépare un lit pour l’œuf : sa muqueuse s’épaissit. Pas d’œuf : le lit est défait, ce sont les règles.`],
    '03': [s`On enlève l’hypophyse : les ovaires s’arrêtent. On injecte des extraits d’hypophyse : ils repartent.
C’est donc l’hypophyse qui commande les ovaires.`],
    '04': [s`L’hypophyse commande les ovaires, et les ovaires lui répondent. La plupart du temps, leur réponse la freine.
Juste avant l’ovulation, beaucoup d’œstrogènes la relancent d’un coup : c’est le pic de LH.`,
      plot('Le pic de LH', 'Juste avant l’ovulation, la LH monte d’un coup.', [0, 28, 0, 7, 4, 1], [curve('1+5exp(-((x-13)^2)/1.6)', 'orange', 'LH')], { xLabel: 'jours', verticalLines: [{ x: 14, label: 'ovulation', color: 'violet' }] })],
    '05': [s`Chez l’homme, le réglage est continu. Si la testostérone monte trop, elle freine l’hypophyse, et tout redescend. Comme un thermostat.`],
    '06': [s`La pilule la plus courante fait croire au cerveau que l’ovaire travaille déjà : il n’envoie plus l’ordre, et il n’y a pas d’ovulation.`],
  }),
  ...chapter(`${C}l08_transmission_caractere_hereditaire`, {
    '01': [s`Les deux parents ont la peau pigmentée, mais chacun cache un allèle de l’albinisme. L’enfant est albinos seulement s’il reçoit les deux : une chance sur quatre.`,
      bars('Sur 100 enfants de deux parents porteurs', 'Les porteurs ont la peau pigmentée : l’allèle est caché.', [['Sans l’allèle', 25, 'green'], ['Porteurs', 50], ['Albinos', 25, 'orange']])],
    '02': [s`Dominant : un seul allèle suffit pour que ça se voie. Un enfant atteint a donc au moins un parent atteint.`],
    '03': [s`Il y a trois allèles : A, B et O. Quand A et B sont ensemble, les deux se montrent : groupe AB.
O se cache derrière les autres : il faut deux O pour être du groupe O.`],
    '04': [s`Le gène est sur le chromosome X. Un garçon n’a qu’un X : si l’allèle est dessus, il est daltonien. Une fille en a deux, et le deuxième la protège le plus souvent.`],
    '05': [s`Cherche dans l’arbre un couple de parents sains qui a un enfant malade. Si tu le trouves, la maladie est récessive : les parents la cachaient.`],
    '06': [s`Regarde les pères et leurs fils. Un père donne son Y à son fils, jamais son X.
Si un père atteint transmet à son fils un caractère dominant, le gène n’est pas sur l’X.`],
  }),
  ...chapter(`${D}l12_transmission_deux_caracteres`, {
    '01': [s`On suit deux caractères à la fois : la forme et la couleur des pois. En première génération, tous sont pareils : les allèles dominants cachent les autres.`],
    '02': [s`Quatre combinaisons apparaissent : 9, 3, 3 et 1 sur 16. C’est le signe que les deux caractères se transmettent librement, chacun de son côté.`,
      bars('Sur 16 pois', 'Deux combinaisons nouvelles sont apparues.', [['Lisse et jaune', 9, 'orange'], ['Lisse et vert', 3, 'green'], ['Ridé et jaune', 3, 'orange'], ['Ridé et vert', 1, 'green']])],
    '03': [s`Dans un test-cross, on croise avec un individu qui n’a que des allèles récessifs. Il ne cache rien : les descendants montrent donc exactement les gamètes de l’autre parent.`,
      bars('Test-cross, gènes indépendants', 'Quatre parts égales : les deux gènes sont sur des chromosomes différents.', [['Type 1', 25], ['Type 2', 25], ['Type 3', 25], ['Type 4', 25]], '%')],
    '05': [s`Cette fois, les deux gènes sont sur le même chromosome : ils voyagent ensemble, sauf quand un échange, le crossing-over, les sépare.
On obtient beaucoup de descendants comme les parents, et peu de mélangés.`,
      bars('Test-cross, gènes liés', 'Des parts très inégales : les deux gènes sont liés.', [['Comme les parents', 83, 'green'], ['Mélangés', 17, 'orange']], '%')],
    '06': [s`Plus deux gènes sont loin l’un de l’autre, plus ils se séparent souvent. Le pourcentage de mélangés donne donc la distance : 17 % de recombinés, 17 centimorgans.`],
  }),
};
