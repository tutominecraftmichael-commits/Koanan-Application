/** Groupes de pays (codes d'aujourd'hui) et tracés qui servent à plusieurs leçons. */
import type { Spot } from './types';

export const TODAY = 'Frontières d’aujourd’hui';

export const URSS = 'RUS UKR BLR LTU LVA EST MDA GEO ARM AZE KAZ UZB TKM KGZ TJK';
/** Démocraties populaires d'Europe (l'Allemagne de l'Est est une zone à part : RDA). */
export const SATELLITES = 'POL CZE SVK HUN ROU BGR';
/** Les 16 pays du plan Marshall. */
export const MARSHALL = 'FRA GBR IRL ISL NOR SWE DNK NLD BEL LUX CHE AUT ITA PRT GRC TUR';
/** Fondateurs de l'OTAN, côté Europe. */
export const OTAN_EUROPE = 'FRA GBR ITA BEL NLD LUX DNK NOR ISL PRT';

/** Limite entre les deux Allemagnes, du nord au sud. */
export const LIMITE_RDA: Spot[] = [[10.95, 53.95], [10.7, 53.3], [11.6, 53.05], [10.75, 52.45], [11, 51.75], [10.05, 51], [10.35, 50.4], [11.6, 50.4], [12.1, 50.32]];
export const RDA: Spot[] = [...LIMITE_RDA, [13.6, 50.72], [14.8, 50.9], [14.7, 52.1], [14.3, 53.7], [12.7, 54.4]];
/** Rideau de fer, de la mer Baltique à la mer Adriatique. */
export const RIDEAU: Spot[] = [...LIMITE_RDA, [13.8, 48.7], [15, 48.95], [17, 48.05], [16.3, 46.9], [13.7, 45.6]];

/** Pour cadrer tout le continent. */
export const TOUTE_AFRIQUE: Spot[] = [[-17.5, 37], [51, -35]];

/** Europe centrale en 1939 : la Pologne, la Prusse-Orientale, l'est de l'Allemagne. */
export const POLOGNE_1939: Spot[] = [[17.9, 54.8], [18.6, 54.7], [18.95, 54.1], [18.95, 53.6], [19.8, 53.2], [21.4, 53.4], [22.7, 53.9], [23.4, 54.2], [24.6, 54.1], [26, 55.4], [26.9, 55.2], [27.5, 53.9], [27.2, 52.5], [27.6, 51.4], [26.2, 50.3], [26.3, 48.6], [24.9, 48], [23, 49], [20.4, 49.3], [19, 49.5], [18.4, 50], [18.9, 50.6], [17.4, 51.4], [16, 51.9], [15.9, 52.9], [17.2, 53.4], [17.3, 54.2]];
export const PRUSSE_ORIENTALE: Spot[] = [[19.4, 54.3], [20, 54.9], [21.1, 55.2], [22.5, 55], [22.8, 54.4], [22.6, 53.95], [21.4, 53.5], [19.8, 53.3], [19.1, 53.7]];
export const ALLEMAGNE_EST: Spot[] = [[14.2, 53.9], [16, 54.3], [17.7, 54.8], [17.2, 54.2], [17.1, 53.4], [15.8, 52.9], [15.9, 51.9], [17.3, 51.3], [18.7, 50.6], [18.2, 50], [17, 50.2], [15.4, 50.8], [14.8, 51], [14.6, 52.2], [14.3, 53.2]];

/** L'Europe de 1914, avec les pays d'aujourd'hui. */
export const AUTRICHE_HONGRIE = 'AUT HUN CZE SVK SVN HRV BIH';
export const RUSSIE_1914 = 'RUS UKR BLR LTU LVA EST FIN POL';
/** Allemagne de 1871 à 1918. */
export const ALSACE_LORRAINE: Spot[] = [[5.9, 49.5], [6.4, 49.45], [7, 49.15], [8.1, 48.95], [7.75, 48.4], [7.55, 47.6], [7.1, 47.5], [7, 48.2], [7, 48.5], [6.5, 48.75], [6, 49]];
export const RHENANIE: Spot[] = [[6.1, 51.8], [7.3, 51.8], [7.7, 51], [8.3, 50.3], [8.6, 49.6], [8.3, 48.7], [7.9, 47.8], [7.65, 48.3], [8.1, 48.9], [7, 49.25], [6.4, 49.7], [6.15, 50.2], [6, 51]];

export const AOF = 'SEN MLI BFA CIV GIN BEN NER MRT';
export const AEF = 'TCD CAF GAB COG';
/** L'Afrique partagée, vers 1914. */
export const COLONIES = {
  bleu: 'SEN MLI BFA CIV GIN BEN NER MRT TCD CAF GAB COG MDG DZA TUN MAR DJI',
  rose: 'EGY SDN SSD NGA GHA SLE GMB KEN UGA ZMB ZWE BWA ZAF MWI SWZ LSO',
  vert: 'AGO MOZ GNB',
  gris: 'TZA NAM CMR TGO RWA BDI',
  jaune: 'COD',
  violet: 'LBY ERI SOM',
  orange: 'ESH GNQ',
} as const;

/** Fleuves, de la source à la mer. */
export const NIGER: Spot[] = [[-10.7, 9.1], [-8, 12.6], [-4.2, 14.5], [-3, 16.8], [0, 16.3], [2.1, 13.5], [3.6, 11.4], [4.8, 9.9], [6.7, 7.8], [6.4, 4.9]];
export const CONGO: Spot[] = [[26.5, -10.5], [26, -5.9], [25.2, 0.5], [22, 2.1], [18.3, 0], [16.2, -2.9], [15.3, -4.3], [13.4, -5.8], [12.4, -6]];
export const COMOE: Spot[] = [[-4.7, 10.2], [-4.2, 9.2], [-3.75, 8.2], [-3.6, 7.2], [-3.45, 6.3], [-3.72, 5.5], [-3.74, 5.22]];
