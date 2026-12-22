import { bankQ as q, VF } from '../make';
import type { HolidayBankItem } from '../types';

const r = String.raw;
const ONU = 'terminale_hg_histoire_t1_l01_onu';
const BIP = 'terminale_hg_histoire_t1_l02_bipolarisation';
const ECO = 'terminale_hg_geographie_l01_fondements_developpement_economique';

const items: HolidayBankItem[] = [
  // ── L'ONU ──
  q('tle_onu_01', ONU, r`À quelle date l'ONU commence-t-elle à fonctionner officiellement ?`,
    [r`Le 24 octobre 1945`, r`Le 26 juin 1945`, r`Le 10 décembre 1948`, r`Le 8 mai 1945`], 0,
    r`La Charte est signée à San Francisco en juin 1945, mais l'ONU ne fonctionne officiellement qu'à partir du 24 octobre 1945, une fois la Charte ratifiée.`),
  q('tle_onu_02', ONU, r`Dans quelle ville la conférence de 1945 adopte-t-elle la Charte des Nations unies ?`,
    [r`Yalta`, r`Potsdam`, r`San Francisco`, r`Dumbarton Oaks`], 2,
    r`Ordre des étapes : Dumbarton Oaks (1944), Yalta puis Potsdam (1945), et enfin la conférence de San Francisco, qui adopte la Charte.`),
  q('tle_onu_03', ONU, r`Combien de membres compte le Conseil de sécurité ?`,
    [r`$5$`, r`$10$`, r`$15$`, r`$193$`], 2,
    r`$5$ membres permanents (avec droit de véto) $+ 10$ membres non permanents $= 15$ membres. Les $193$ États sont ceux de l'Assemblée générale.`),
  q('tle_onu_04', ONU, r`Vrai ou faux : les résolutions de l'Assemblée générale de l'ONU sont obligatoires pour tous les États.`,
    VF, 1,
    r`Faux : l'Assemblée générale délibère (une voix par État) mais ses décisions ne sont pas contraignantes. C'est le Conseil de sécurité qui peut prendre des décisions obligatoires.`),
  q('tle_onu_05', ONU, r`Lequel de ces organismes N'EST PAS l'un des six organes principaux de l'ONU ?`,
    [r`La Cour internationale de justice`, r`Le Conseil économique et social`, r`L'UNESCO`, r`Le Conseil de tutelle`], 2,
    r`L'UNESCO est une institution spécialisée, comme la FAO, l'OMS ou le FMI. Les six organes principaux : Assemblée générale, Conseil de sécurité, Secrétariat, Conseil économique et social, Cour internationale de justice, Conseil de tutelle.`),
  q('tle_onu_06', ONU, r`Quelle est la durée du mandat du Secrétaire général de l'ONU ?`,
    [r`$4$ ans`, r`$5$ ans`, r`$7$ ans`, r`À vie`], 1,
    r`Le Secrétaire général est nommé pour un mandat de $5$ ans. Il dirige le Secrétariat, l'organe qui administre l'ONU.`),
  q('tle_onu_07', ONU, r`Quelle est l'une des principales limites de l'ONU citées par le cours ?`,
    [r`Elle n'a jamais envoyé de casques bleus`, r`L'usage abusif du droit de véto par les membres permanents`, r`Elle n'a aucun texte sur les droits de l'homme`, r`Elle n'accepte que les pays européens`], 1,
    r`Le véto d'un seul membre permanent peut bloquer une décision du Conseil de sécurité. C'est pourquoi le cours propose des réformes, notamment du véto.`),
  q('tle_onu_08', ONU, r`En quelle année l'ONU adopte-t-elle la Déclaration universelle des droits de l'homme ?`,
    [r`1945`, r`1948`, r`1960`, r`1989`], 1,
    r`La DUDH est adoptée en 1948. C'est l'un des succès de l'ONU dans le domaine des droits de l'homme.`),

  // ── La bipolarisation ──
  q('tle_bip_01', BIP, r`Quel est l'ordre chronologique de ces trois événements de 1947 ?`,
    [r`Plan Marshall, doctrine Truman, doctrine Jdanov`, r`Doctrine Truman, plan Marshall, doctrine Jdanov`, r`Doctrine Jdanov, doctrine Truman, plan Marshall`, r`Doctrine Truman, doctrine Jdanov, plan Marshall`], 1,
    r`Doctrine Truman (12 mars 1947), plan Marshall (5 juin 1947), puis la réponse soviétique, la doctrine Jdanov (septembre 1947).`),
  q('tle_bip_02', BIP, r`Combien d'années séparent la création de l'OTAN de celle du Pacte de Varsovie ?`,
    [r`$2$ ans`, r`$6$ ans`, r`$10$ ans`, r`$12$ ans`], 1,
    r`OTAN : 4 avril 1949. Pacte de Varsovie : 14 mai 1955. Soit $6$ ans d'écart.`),
  q('tle_bip_03', BIP, r`Le CAEM, créé le 25 janvier 1949, est :`,
    [r`une alliance militaire du bloc de l'Ouest`, r`l'organisation économique du bloc de l'Est`, r`une agence de l'ONU`, r`l'organisation économique du bloc de l'Ouest`], 1,
    r`Le CAEM (Conseil d'assistance économique mutuelle) organise l'économie du bloc soviétique. À l'Ouest, l'organisation économique est l'OCDE (1961).`),
  q('tle_bip_04', BIP, r`Quelle crise de la guerre froide aboutit à la construction d'un mur le 13 août 1961 ?`,
    [r`La crise de Cuba`, r`La deuxième crise de Berlin`, r`La guerre de Corée`, r`La guerre du Vietnam`], 1,
    r`La deuxième crise de Berlin (1958-1961) se termine par la construction du mur de Berlin, le 13 août 1961. La première crise (1948-1949) était celle du blocus et du pont aérien.`),
  q('tle_bip_05', BIP, r`Combien de jours dure la crise de Cuba entre le blocus américain et son règlement ?`,
    [r`$6$ jours`, r`$13$ jours`, r`$30$ jours`, r`$2$ jours`], 0,
    r`Blocus annoncé le 22 octobre 1962, règlement le 28 octobre 1962 : $28 - 22 = 6$ jours d'extrême tension.`),
  q('tle_bip_06', BIP, r`Où et quand l'URSS lance-t-elle l'idée de coexistence pacifique ?`,
    [r`À Yalta, en 1945`, r`Au XXe congrès du PCUS, en février 1956`, r`À Genève, en 1954`, r`À Paris, en 1973`], 1,
    r`La coexistence pacifique est proclamée au XXe congrès du PCUS (février 1956) : les deux camps acceptent l'existence de l'autre et préfèrent négocier.`),
  q('tle_bip_07', BIP, r`Quel est l'ordre chronologique de ces étapes de la guerre du Vietnam ?`,
    [r`Accords de Paris, accords de Genève, chute de Saïgon`, r`Accords de Genève, accords de Paris, chute de Saïgon`, r`Chute de Saïgon, accords de Genève, accords de Paris`, r`Accords de Genève, chute de Saïgon, accords de Paris`], 1,
    r`Accords de Genève (1954, partage au 17e parallèle), accords de Paris (1973, retrait américain), chute de Saïgon (1975).`),
  q('tle_bip_08', BIP, r`Que signifient « perestroïka » et « glasnost », lancées par Gorbatchev ?`,
    [r`Guerre et paix`, r`Restructuration économique et transparence`, r`Armement et désarmement`, r`Collectivisation et planification`], 1,
    r`Perestroïka : restructuration de l'économie. Glasnost : transparence. Lancées pour sauver le communisme, elles conduisent à la disparition de l'URSS en 1991.`),
  q('tle_bip_09', BIP, r`Vrai ou faux : après 1991, le monde devient multipolaire, partagé entre plusieurs grandes puissances égales.`,
    VF, 1,
    r`Faux : selon le cours, la fin de la guerre froide (1947-1991) donne un monde unipolaire, dominé par les États-Unis.`),

  // ── Fondements du développement économique ──
  q('tle_eco_01', ECO, r`Du sud vers le nord du pays étudié, comment évoluent les pluies et les cultures ?`,
    [r`Il pleut plus au nord : le cacao y domine`, r`Il pleut moins : la forêt et le cacao laissent place à la savane, au coton et à l'anacarde`, r`Les pluies sont les mêmes partout`, r`Il pleut moins : le cacao remplace le coton`], 1,
    r`Plus on monte vers le nord, moins il pleut. La forêt dense du sud (cacao, café) cède la place à la savane, propice au coton et à l'anacarde.`),
  q('tle_eco_02', ECO, r`Entre 1960 et 1980, la politique économique du pays est un « libéralisme dirigé ». Cela signifie que :`,
    [r`l'État n'intervient jamais dans l'économie`, r`l'économie est libérale, mais l'État planifie et crée lui-même des entreprises`, r`toutes les entreprises appartiennent à l'État`, r`l'économie est dirigée par des sociétés étrangères seulement`], 1,
    r`Libéralisme : la propriété privée et l'initiative privée sont admises. Dirigé : l'État planifie et entreprend lui-même (sociétés d'État).`),
  q('tle_eco_03', ECO, r`Après la crise des années 1980, comment change le rôle de l'État ?`,
    [r`Il devient entrepreneur de toutes les activités`, r`Il passe d'entrepreneur à arbitre : PAS dès 1981, privatisations dès 1990`, r`Il supprime toutes les entreprises`, r`Il ferme ses frontières au commerce`], 1,
    r`Avec les Programmes d'ajustement structurel (dès 1981) puis les privatisations (dès 1990), l'État se retire de la production et devient arbitre.`),
  q('tle_eco_04', ECO, r`Vrai ou faux : un relief plat et monotone est un handicap pour le développement économique.`,
    VF, 1,
    r`Faux : un relief plat est un atout. Il facilite le peuplement, l'agriculture et la construction des routes et voies ferrées.`),
  q('tle_eco_05', ECO, r`Laquelle de ces ressources NE VIENT PAS du sous-sol ?`,
    [r`L'or`, r`Le manganèse`, r`Le pétrole`, r`Le cacao`], 3,
    r`Le cacao est une production agricole. L'or, le manganèse, le nickel (mines), le pétrole et le gaz (énergie) sont des ressources du sous-sol.`),
  q('tle_eco_06', ECO, r`Sur $87{,}6$ unités d'eaux souterraines, $37{,}7$ se renouvellent chaque année. Quelle part est renouvelable ?`,
    [r`Environ $23$ %`, r`Environ $43$ %`, r`Environ $57$ %`, r`Environ $68$ %`], 1,
    r`$\frac{37{,}7}{87{,}6} \approx 0{,}43$, soit environ $43$ %.`),
  q('tle_eco_07', ECO, r`Pourquoi la grande jeunesse de la population est-elle à la fois un atout et une charge ?`,
    [r`Elle fournit marché et main-d'œuvre, mais l'État doit financer écoles, santé et emplois`, r`Elle fait baisser la production agricole`, r`Elle n'a aucun effet sur l'économie`, r`Elle réduit le marché intérieur`], 0,
    r`Une population jeune offre une main-d'œuvre abondante et un vaste marché. Mais elle coûte cher à l'État : éducation, santé, création d'emplois.`),
];

export default items;
