import { bankQ as q, VF } from '../make';
import type { HolidayBankItem } from '../types';

const r = String.raw;
const DEMO_CI = 'premiere_hg_geographie_t1_l01_dynamisme_demographique_ci';
const DEMO_MONDE = 'premiere_hg_geographie_t1_l02_croissance_demographique_mondiale';
const CAPI = 'premiere_hg_histoire_t1_l01_essor_capitalisme';
const REVO = 'premiere_hg_histoire_t1_l02_revolutions_industrielles';

const items: HolidayBankItem[] = [
  // ── Dynamisme démographique (Côte d'Ivoire) ──
  q('1re_democi_01', DEMO_CI, r`Selon le cours, quels sont les deux moteurs de la croissance de la population ivoirienne ?`,
    [r`Un accroissement naturel élevé et une forte immigration`, r`Une forte émigration et une natalité faible`, r`Le vieillissement et l'exode rural`, r`La baisse de la natalité et de l'immigration`], 0,
    r`L'accroissement naturel est élevé (environ $2{,}6$ % par an) et le pays reçoit une forte immigration.`),
  q('1re_democi_02', DEMO_CI, r`Une pyramide des âges a une base large, des flancs concaves et un sommet effilé. Elle indique une population :`,
    [r`vieillissante`, r`jeune`, r`stable sans enfants`, r`composée surtout d'adultes`], 1,
    r`Base large : jeunes nombreux ; sommet effilé : vieillards rares. C'est la pyramide d'une population jeune.`),
  q('1re_democi_03', DEMO_CI, r`Un pays a une densité moyenne de $71{,}32$ habitants au km². Que peut-on dire de la répartition de sa population ?`,
    [r`Chaque km² compte exactement $71$ habitants`, r`Ce chiffre est une moyenne qui peut cacher des zones très denses et d'autres presque vides`, r`La population est forcément répartie de façon égale`, r`Le pays est surpeuplé partout`], 1,
    r`Une densité moyenne ne dit rien de la répartition réelle. Le cours oppose un sud forestier dense à un Centre et un Nord peu denses.`),
  q('1re_democi_04', DEMO_CI, r`Vrai ou faux : quand la population croît plus vite que les investissements, l'éducation, la santé, le logement et l'emploi se dégradent.`,
    VF, 0,
    r`Vrai : c'est l'impact de l'explosion démographique. Les besoins augmentent plus vite que les écoles, hôpitaux, logements et emplois disponibles.`),
  q('1re_democi_05', DEMO_CI, r`Quelles sont les deux grandes familles de solutions pour améliorer la qualité de la vie ?`,
    [r`Freiner les naissances et faire correspondre la croissance aux ressources disponibles`, r`Fermer les écoles et les hôpitaux`, r`Encourager toutes les naissances sans limite`, r`Interdire l'agriculture`], 0,
    r`Le cours propose de maîtriser la natalité (planning familial) et d'adapter la croissance aux ressources (investissements, emplois).`),

  // ── Croissance démographique mondiale ──
  q('1re_demomonde_01', DEMO_MONDE, r`Dans un groupe de pays, la natalité est de $28{,}2$ pour mille et la mortalité de $8{,}4$ pour mille. Quel est le taux d'accroissement naturel ?`,
    [r`$36{,}6$ pour mille`, r`$19{,}8$ pour mille`, r`$3{,}36$ pour mille`, r`$8{,}4$ pour mille`], 1,
    r`Accroissement naturel $=$ natalité $-$ mortalité $= 28{,}2 - 8{,}4 = 19{,}8$ pour mille, soit près de $2$ % par an : c'est l'explosion démographique.`),
  q('1re_demomonde_02', DEMO_MONDE, r`Une pyramide des âges a une base rétrécie et un sommet large. Elle correspond plutôt :`,
    [r`à un pays en développement`, r`à un pays développé, à population vieillissante`, r`à un pays en pleine explosion démographique`, r`à une population très jeune`], 1,
    r`Peu de naissances (base étroite) et beaucoup de personnes âgées (sommet large) : c'est le vieillissement des pays développés.`),
  q('1re_demomonde_03', DEMO_MONDE, r`De qui s'inspirent les politiques ANTINATALISTES ?`,
    [r`De Malthus`, r`De Karl Marx`, r`De Adam Smith`, r`De Taylor`], 0,
    r`Malthus pensait que la population croît plus vite que les ressources. Les politiques antinatalistes peuvent être souples (sensibilisation) ou radicales (contrainte).`),
  q('1re_demomonde_04', DEMO_MONDE, r`Lequel de ces espaces est presque VIDE d'hommes ?`,
    [r`L'Asie de l'Est`, r`L'Europe`, r`Les déserts chauds`, r`L'Asie du Sud`], 2,
    r`Trois foyers majeurs (Asie de l'Est, Asie du Sud, Europe) réunissent $61$ % de l'humanité. Pôles, déserts chauds et forêts denses restent presque vides.`),
  q('1re_demomonde_05', DEMO_MONDE, r`Vrai ou faux : les pays développés mènent tous des politiques antinatalistes pour réduire leur population.`,
    VF, 1,
    r`Faux : face au vieillissement et au manque de main-d'œuvre, beaucoup encouragent au contraire les naissances (anti-malthusianisme, politique nataliste maîtrisée).`),

  // ── Essor du capitalisme ──
  q('1re_capi_01', CAPI, r`Lequel de ces principes N'EST PAS un fondement du capitalisme ?`,
    [r`La liberté d'entreprise`, r`La propriété privée des moyens de production`, r`La recherche du profit`, r`La propriété collective des usines par l'État`], 3,
    r`Le capitalisme repose sur la liberté d'entreprise, la libre concurrence, la recherche du profit et la propriété PRIVÉE des moyens de production.`),
  q('1re_capi_02', CAPI, r`Dans quel ordre le capitalisme a-t-il évolué ?`,
    [r`Financier, industriel, mercantile`, r`Mercantile, industriel, financier`, r`Industriel, mercantile, financier`, r`Mercantile, financier, industriel`], 1,
    r`D'abord le capitalisme mercantile (commerce), puis industriel (machinisme), puis financier (banques et bourses).`),
  q('1re_capi_03', CAPI, r`Quelle est la différence entre une action et une obligation ?`,
    [r`L'action est un emprunt à intérêt fixe ; l'obligation est une part du capital`, r`L'action est une part du capital au dividende variable ; l'obligation est un emprunt au revenu fixe`, r`Les deux sont des billets de banque`, r`Il n'y a aucune différence`], 1,
    r`L'actionnaire possède une part de l'entreprise et touche un dividende qui varie avec les bénéfices. L'obligataire a prêté de l'argent et touche un intérêt fixe.`),
  q('1re_capi_04', CAPI, r`Des entreprises d'un MÊME secteur s'entendent sur les prix tout en restant indépendantes. C'est :`,
    [r`un trust`, r`un cartel`, r`une bourse`, r`une banque de dépôt`], 1,
    r`Le cartel réunit des entreprises du même secteur (entente). Le trust regroupe des entreprises aux activités complémentaires sous une même direction.`),
  q('1re_capi_05', CAPI, r`Le chèque et le virement sont des formes de monnaie :`,
    [r`métallique`, r`fiduciaire`, r`scripturale`, r`marchandise`], 2,
    r`Monnaie métallique : pièces ; fiduciaire : billets ; scripturale : jeux d'écriture sur des comptes (chèque, virement).`),

  // ── Révolutions industrielles ──
  q('1re_revo_01', REVO, r`Dans quel pays et à quelle époque commence la première révolution industrielle ?`,
    [r`En Allemagne, à la fin du XIXe siècle`, r`En Angleterre, dans le dernier tiers du XVIIIe siècle`, r`Aux États-Unis, au XXe siècle`, r`En France, au XVIe siècle`], 1,
    r`La première révolution industrielle naît en Angleterre, dans le dernier tiers du XVIIIe siècle, avec le charbon, la vapeur et d'abord le textile.`),
  q('1re_revo_02', REVO, r`Quelles sont les énergies de la DEUXIÈME révolution industrielle ?`,
    [r`Le charbon et la vapeur`, r`Le pétrole et l'électricité`, r`Le vent et l'eau`, r`Le bois seulement`], 1,
    r`Deuxième moitié du XIXe siècle, en Amérique du Nord et en Allemagne surtout : pétrole, électricité et moteur à explosion.`),
  q('1re_revo_03', REVO, r`À qui le cours attribue-t-il le perfectionnement de la machine à vapeur en 1769 ?`,
    [r`Ampère`, r`Pasteur`, r`James Watt`, r`Becquerel`], 2,
    r`Watt (1769) pour la machine à vapeur ; Ampère (1820) pour l'électricité ; Pasteur (1867, 1885) ; Becquerel (1896) pour la radioactivité.`),
  q('1re_revo_04', REVO, r`Qu'est-ce que le taylorisme ?`,
    [r`La fabrication artisanale à la main`, r`L'organisation scientifique du travail : chaque ouvrier fait une tâche précise pour un rendement maximum`, r`Le travail à domicile`, r`La suppression des machines`], 1,
    r`Taylor découpe le travail en tâches simples et chronométrées. La standardisation, elle, fabrique des objets identiques en grand nombre.`),
  q('1re_revo_05', REVO, r`Vrai ou faux : la révolution industrielle a divisé la société en deux classes principales, la bourgeoisie et le prolétariat.`,
    VF, 0,
    r`Vrai : la bourgeoisie possède les usines et les capitaux, le prolétariat ne vit que de son salaire. Leurs oppositions donnent naissance au socialisme et au syndicalisme.`),
];

export default items;
