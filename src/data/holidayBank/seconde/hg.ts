import { bankQ as q, VF } from '../make';
import type { HolidayBankItem } from '../types';

const r = String.raw;
const GEO_OBJ = 'seconde_a_hg_geographie_l01_objet_interet_demarche';
const HIST_CIT = 'seconde_a_hg_histoire_l01_histoire_formation_citoyen';
const TERRE = 'seconde_a_hg_geographie_l02_planete_terre';
const METH = 'seconde_a_hg_histoire_l02_methodes_etude_histoire';

const items: HolidayBankItem[] = [
  // ── La géographie ──
  q('2de_geoobj_01', GEO_OBJ, r`D'où vient le mot « géographie » ?`,
    [r`Du latin « geo » (voyage) et « graphia » (carte)`, r`Du grec « gê » (la terre) et « graphein » (décrire)`, r`De l'arabe « jughrafiya » (pays)`, r`Du grec « historia » (enquête)`], 1,
    r`Géographie : « décrire la terre ». Son objet est l'Homme dans son milieu de vie. « Historia » est l'origine du mot histoire.`),
  q('2de_geoobj_02', GEO_OBJ, r`Laquelle de ces branches appartient à la géographie PHYSIQUE ?`,
    [r`La démographie`, r`La climatologie`, r`La géographie urbaine`, r`La géographie des transports`], 1,
    r`Géographie physique : relief (géomorphologie), climats (climatologie), faune et flore (biogéographie), eaux. La démographie et la géographie urbaine sont humaines ; les transports sont économiques.`),
  q('2de_geoobj_03', GEO_OBJ, r`Quelles étapes forment la phase DESCRIPTIVE de la démarche géographique ?`,
    [r`Observer, localiser, décrire`, r`Expliquer, comparer`, r`Critiquer, interpréter`, r`Collecter, synthétiser`], 0,
    r`Phase descriptive : observer, localiser, décrire. Phase analytique ensuite : expliquer et comparer.`),
  q('2de_geoobj_04', GEO_OBJ, r`Que sont les SIG, outils modernes du géographe ?`,
    [r`Des services d'information de la gendarmerie`, r`Des systèmes d'information géographique, qui croisent cartes et données sur ordinateur`, r`Des instruments de mesure de la pluie`, r`Des cartes dessinées à la main`], 1,
    r`Les SIG, avec les photographies aériennes et les images satellitaires, font de la géographie une science moderne.`),
  q('2de_geoobj_05', GEO_OBJ, r`Vrai ou faux : la géographie économique étudie la population et l'habitat.`,
    VF, 1,
    r`Faux : la population et l'habitat relèvent de la géographie humaine. La géographie économique étudie les activités et les échanges (agriculture, industrie, commerce, transports).`),

  // ── L'histoire et le citoyen ──
  q('2de_histcit_01', HIST_CIT, r`Que signifie le mot grec « historia », à l'origine du mot histoire ?`,
    [r`Le récit inventé`, r`L'enquête, la recherche`, r`Le passé lointain`, r`La guerre`], 1,
    r`L'histoire est une science qui enquête pour connaître et reconstituer le passé des sociétés humaines.`),
  q('2de_histcit_02', HIST_CIT, r`Selon le cours, quel exemple montre que l'histoire peut devenir une arme idéologique DANGEREUSE ?`,
    [r`La Négritude`, r`Le nazisme`, r`L'ère Meiji au Japon`, r`Les travaux de Ki-Zerbo`], 1,
    r`Le nazisme a déformé l'histoire au service de la haine. La Négritude est au contraire un usage utile de l'histoire ; Meiji et Ki-Zerbo illustrent l'histoire comme outil de développement.`),
  q('2de_histcit_03', HIST_CIT, r`Laquelle de ces valeurs l'histoire N'ENSEIGNE-T-ELLE PAS au citoyen ?`,
    [r`La tolérance`, r`L'esprit critique`, r`L'impartialité`, r`Le mépris des autres peuples`], 3,
    r`L'histoire enseigne la tolérance, l'impartialité, la vérité, la solidarité et l'esprit critique ; elle contribue à l'unité nationale.`),
  q('2de_histcit_04', HIST_CIT, r`Vrai ou faux : connaître l'histoire aide à comprendre le présent.`,
    VF, 0,
    r`Vrai : l'histoire transmet un héritage, révèle notre identité, renforce la cohésion sociale et éclaire les problèmes d'aujourd'hui.`),

  // ── La planète Terre ──
  q('2de_terre_01', TERRE, r`Il est $12$ h au méridien de Greenwich. Quelle heure est-il dans une ville située à $45°$ de longitude EST ?`,
    [r`$9$ h`, r`$15$ h`, r`$12$ h`, r`$14$ h`], 1,
    r`La Terre tourne d'ouest en est : $15°$ par heure. $45° \div 15° = 3$ fuseaux. Vers l'est, on ajoute $3$ h : $15$ h.`),
  q('2de_terre_02', TERRE, r`Il est $12$ h au méridien de Greenwich. Quelle heure est-il dans une ville située à $30°$ de longitude OUEST ?`,
    [r`$14$ h`, r`$10$ h`, r`$9$ h`, r`$12$ h`], 1,
    r`$30° \div 15° = 2$ fuseaux. Vers l'ouest, on retire $2$ h : $10$ h.`),
  q('2de_terre_03', TERRE, r`La révolution de la Terre dure $365$ jours et $6$ heures. Pourquoi ajoute-t-on un jour (le 29 février) tous les $4$ ans ?`,
    [r`Parce que $4 \times 6$ h $= 24$ h, soit un jour entier`, r`Parce que la Terre ralentit`, r`Pour respecter les saisons de la Lune`, r`Sans raison scientifique`], 0,
    r`Les $6$ heures de plus par an s'accumulent : en $4$ ans, cela fait $24$ h. On ajoute donc un jour : c'est l'année bissextile.`),
  q('2de_terre_04', TERRE, r`À quelles dates le jour et la nuit durent-ils $12$ heures partout sur Terre ?`,
    [r`Aux solstices, les 21 juin et 21 décembre`, r`Aux équinoxes, les 21 mars et 21 septembre`, r`Le 1er janvier seulement`, r`Jamais`], 1,
    r`Aux équinoxes, le jour égale la nuit partout. Aux solstices, les jours sont le plus inégaux.`),
  q('2de_terre_05', TERRE, r`Quelle part de la surface terrestre est couverte par les eaux ?`,
    [r`$29$ %`, r`$50$ %`, r`$71$ %`, r`$90$ %`], 2,
    r`$71$ % d'eau et $29$ % de terres émergées.`),
  q('2de_terre_06', TERRE, r`Quels savants ont défendu l'héliocentrisme, l'idée que la Terre tourne autour du Soleil ?`,
    [r`Aristote et Ptolémée`, r`Copernic et Galilée`, r`Wegener et Darwin`, r`Newton et Einstein seulement`], 1,
    r`Copernic et Galilée : héliocentrisme. Aristote et Ptolémée défendaient le géocentrisme (la Terre au centre).`),
  q('2de_terre_07', TERRE, r`Que se passe-t-il quand deux plaques tectoniques se rapprochent ?`,
    [r`Un océan se forme`, r`Des montagnes et des volcans apparaissent`, r`Un fossé s'ouvre`, r`Rien`], 1,
    r`Plaques qui se rapprochent : montagnes et volcans. Plaques qui s'éloignent : océans et fossés. Wegener (1912) avait imaginé la Pangée, continent unique d'origine.`),

  // ── Méthodes d'étude de l'histoire ──
  q('2de_meth_01', METH, r`L'historien vérifie l'auteur, la date et l'authenticité d'un document. Comment s'appelle cette étape ?`,
    [r`La critique externe`, r`La critique interne`, r`La synthèse`, r`L'interprétation`], 0,
    r`Critique externe : la forme (auteur, date, origine, authenticité). Critique interne : le fond (exactitude, sincérité, comparaison avec d'autres sources).`),
  q('2de_meth_02', METH, r`Le carbone 14 sert à l'historien pour :`,
    [r`traduire des langues anciennes`, r`dater des vestiges`, r`interroger les griots`, r`dessiner des cartes`], 1,
    r`La datation au carbone 14 est une science auxiliaire de l'histoire, comme la linguistique ou la paléontologie.`),
  q('2de_meth_03', METH, r`Quel est l'ordre de la démarche historique ?`,
    [r`Collecte, thème, synthèse, critique`, r`Thème, collecte, critique, interprétation, synthèse`, r`Synthèse, critique, collecte`, r`Interprétation, thème, collecte`], 1,
    r`On choisit un thème précis, on collecte toutes les sources, on les critique, on les interprète, puis on fait la synthèse dans l'ordre chronologique et logique.`),
  q('2de_meth_04', METH, r`Vrai ou faux : comme on a peu de sources écrites anciennes, on ne peut pas reconstituer l'histoire de l'Afrique.`,
    VF, 1,
    r`Faux : on croise la tradition orale (griots, épopées), les écrits, l'archéologie et les sciences auxiliaires, toutes soumises à la critique.`),
];

export default items;
